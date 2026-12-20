#!/usr/bin/env python3
"""Neon 匯入機械門（A1–A13）：外部 AI 重譯輸出（out-batch-*.json）的機械驗收。

分工：本模組只做機械可判定的檢查——硬門（hard_fail）不過即退回，
標記（flags）交語意層複核（名相門裁決、流暢度複核、引據支持門、呼告句全審）。
語意判斷不在此模組。SQA T91 與 validate_segment.py 共用本模組，單一實作。

檢查對照（2026-12-18 乾跑 A1–A13＋G5 精修）：
- A1 頂層欄位與批號/經號對齊（硬）
- A2 句集對齊：輸出句 id 集合＝輸入句集，skipped_preface 恰為 translate=false 者（硬）
- A3 逐句欄位：version_id、content 四欄非空、terms 格式、self_check 六問非空、
  引據至少 1 條（insufficient_excerpt 除外）（硬）
- A4 法義字數落入 char_band（硬）
- A5 引據：quote 須為判釋段完整句（單句或連續多句逐字相同）、paragraph_ref 相符；
  僅牒文、未命中、截斷皆硬失敗（硬）
- A6 referenced_masters＝引據 master 集合（硬）；法義點名未列大師/著作 → 標記（A6b，SQA T43 同型前置）
- A7 直譯≠經文原文（硬）；A8 直譯≠口語（硬）
- A9 名相門（scan_v35 逐句術語承載）→ 標記
- A10 流暢掃描（scan_v34 非術語規則）→ 標記
- A11 self_check 實質：q5 專名清單與 terms 逐句一致（硬，G5 精修取代尾句雷同檢）；
  q3 未提段落/大師 → 標記
- A12 判別詞洩漏（有據/契心/達意/法義通達入譯文）（硬）
- A13 流程詞＋簡體字（硬）
"""
import collections
import re

LEGIT_DENG = ['等等', '等同', '平等', '等覺', '等持', '等流', '等無間', '次等', '上等', '下等', '中等', '高等', '初等', '一等', '等閒', '等於', '等候', '等到', '等待', '何等', '等正覺', '等一下', '等著', '不等', '同等', '對等', '等量', '等分', '等身', '等高']

JARGON = ['阿耨多羅三藐三菩提', '須陀洹', '斯陀含', '阿那含', '阿羅漢', '波羅蜜', '般若波羅蜜', '涅槃', '薩埵', '羯磨', '陀羅尼', '摩訶薩', '菩提薩埵', '優婆塞', '優婆夷', '比丘尼', '阿僧祇', '恒河沙', '須彌山', '三千大千世界', '四果', '四向', '五眼', '六通', '三明', '十八不共法', '三十二相', '八十種好', '四無所畏', '四攝', '六度', '十地', '等覺', '妙覺', '法身', '報身', '化身', '三身', '四智', '八識', '阿賴耶識', '末那識', '種子識', '二空', '人空', '法空', '真空', '妙有', '實相', '無相', '無住', '無念', '無相戒', '四相', '三心', '二邊', '中道', '第一義諦', '世俗諦', '勝義諦', '二諦', '三諦', '蘊', '五蘊', '十二處', '十八界', '十二因緣', '無明', '行蘊', '識蘊', '受蘊', '想蘊', '色蘊', '六根', '六塵', '六識', '三受', '四諦', '八正道', '三十七道品', '四念處', '四正勤', '五根', '五力', '七菩提分', '三學', '六波羅蜜', '十波羅蜜', '四無量心', '慈悲喜捨', '三毒', '貪瞋癡', '煩惱障', '所知障', '二障', '三惑', '見惑', '思惑', '塵沙惑', '無明惑', '三觀', '空假中', '一心三觀', '圓教', '別教', '通教', '藏教', '化法四教', '化儀四教', '五時', '八教', '判教', '科判', '銷歸自性', '銷文', '會歸', '直指', '頓悟', '漸修', '參話頭', '看話頭', '疑情', '話頭', '公案', '機鋒', '棒喝', '拈提', '頌古', '評唱']


JARGON_EXT = JARGON + [
    # 金剛/心經抽樣裁決未收（scan_v35_gate 擴充清單，2026-12-18）
    "無生法忍", "依正二報", "正報", "依報", "三空", "二乘", "大乘", "小乘", "儱侗", "顢頇", "行布",
    "空生", "校顯", "內財", "外財", "三障", "如來藏", "性相", "體用", "相即", "空假", "即假", "即空",
    # 楞嚴抽樣裁決未收
    "眚", "同分", "鄰虛", "風空性隔", "無戲論法", "戲論", "欣厭", "伏惑", "二妄", "想陰", "見精", "四住",
    "權實", "安立", "八還", "還歸", "圓自在慧", "圓根", "乖角", "見量", "現量", "比量", "非量", "洞視",
    "色究竟", "無色界", "色界", "欲界", "聲聞", "緣覺", "獨覺", "十習因", "習因", "魔事", "五十陰魔",
    "陰魔", "五陰", "六入", "十二入", "十八界", "七大", "地大", "水大", "火大", "風大", "空大", "見大", "識大",
    "如來藏心", "妙真如性", "首楞嚴", "大定", "三摩地", "奢摩他", "三摩", "禪那", "空如來藏", "不空如來藏", "空不空如來藏",
]

LEGIT_DENG3 = LEGIT_DENG + ["此等", "均等", "相等"]
COMMON = set("的了是在不我有和人這中大為上個以要他時來用們生到作地於出就分對成會可主發年動同工也能下過子說種面而方後多定行學法所民得經之進著等部度家電力裡如水化高自二理起小物現實加量都兩體制機當使點從業本去把性好應開它合還因由其些然前外天政四日那社義事平形相全表間樣與關各重新線內數正心反你明看原又麼利比或但質氣第向道命此變條只沒結解問意建月公無系軍很情者最立代想已通並提直題黨程展五果料象員革位入常文總次品式活設及管特件長求老頭基資邊流路級少圖山統接知較長將組見計別她手角期根論運農指幾九區強放決西被幹做必戰先回則任取據處隊南給色光門即保治北造百規熱領七海口東導器壓志世金增爭濟階油思術極交受聯什認六共權收證改清己美再採轉更單風切打白教速花帶安場身車例真務具萬每目至達走積示議聲報鬥完類八離華名確才科張信馬節話米整空元況今集溫傳土許步群廣石記需段研界拉林律叫且究觀越織裝影算低持音眾書布復容兒須際商非驗連斷深難近礦千周委素技備半辦青省列習響約支般史感勞便團往酸歷市克何除消構府稱太準精值號率族維劃選標寫存候毛親快效斯院查江型眼王按格養易置派層片始卻專狀育廠京識適屬圓包火住調滿縣局照參紅細引聽該鐵價嚴首底液官德隨病蘇失爾死講配女黃推顯談罪神藝呢席含企望密批營項防舉球英氧勢告李台落木幫輪破亞師圍注遠字材排供河態封另施減樹溶怎止案言士均武固葉魚波視僅費緊愛左章早朝害續輕服誌捕取證飛")

LEAK_WORDS = ["有據", "契心", "達意", "法義通達"]
PROCESS_WORDS = ["判釋段", "牒文", "excerpt", "paragraph_ref", "self_check",
                 "q1_", "q2_", "q3_", "q4_", "q5_", "q6_", "本批", "下批", "上一批", "前批"]
SIMPLIFIED = set("国这来时过还进远运达选适遗邮邓郑郎郁学经义书长门问间关开闭闻阅队阶际陆陈险随隐难灵显风飞饭饮馆马驱验骤骨高鱼鸟鸡麦黄黑点党齐齿龙龟"
                 "个们么为于与万亿厂广庆应张当归录彦彻径征忆忧怀态总恋恒恳恶恼悦悬惧惨惩惫惬惭惮惯惰愧愤愿慑慷")
# 繁簡同形字豁免（2026-12-20 壇經 T1 驗收）：高/骨/黑/愧/慷 繁簡同形，比照 Claude gate 不得判疑似簡體。
# 惰 2026-12-21 占察 S1 增列：懶惰/怠惰 繁簡同形，不得判疑似簡體。
SIMPLIFIED -= set("高骨黑愧慷惰")
SC_KEYS = ["q1_read_aloud", "q2_enumeration", "q3_attribution", "q4_landing", "q5_terms", "q6_redundancy"]


def _norm(s):
    return re.sub(r"[\s，。；：、？！「」『』《》…—·\-]", "", s or "")


def _clen(s):
    return len(re.sub(r"\s", "", s or ""))


def _ws(s):
    return re.sub(r"\s", "", s or "")


def _sentences(text):
    return [s for s in re.split(r"(?<=[。！？])", text) if s.strip()]


def _strip_cquotes(s):
    return re.sub(r"「[^」]*」|『[^』]*』", "", s)


def scan_v34(rows):
    """流暢度機械標記（v3.4 規則移植）：rows = [{id, sutra, src, dharma, terms}]。"""
    flags = []
    seen_jargon = set()
    for r in rows:
        d = r["dharma"]; src = r["src"]; own = set(r["terms"])
        if not d:
            flags.append((r["id"], "法義缺失", "dharma_analysis 為空")); continue
        sents = _sentences(d)
        d_nq = _strip_cquotes(d)
        quote_spans = [(m.start(), m.end()) for m in re.finditer(r"「[^」]*」|『[^』]*』|《[^》]*》", d)]
        def in_quote(i):
            return any(a <= i < b for a, b in quote_spans)
        for m in re.finditer(r"等", d):
            i = m.start()
            if any(w in d[max(0, i - 2):i + 3] for w in LEGIT_DENG3): continue
            if re.search(r"(不必|不用|不要|別|莫|要|須|需|得|肯|願)等$", d[max(0, i - 3):i + 1]): continue
            if re.match(r"等(著|到|候|一下)", d[i:i + 4]): continue
            if re.match(r"等[一二三四五六七八九十百千萬\d]+[種類項法門條]", d[i:i + 5]): continue
            if i >= 1 and d[i - 1:i + 2] in src: continue
            seg_start = max(d.rfind("。", 0, i), d.rfind("；", 0, i)) + 1
            if d[seg_start:i].count("、") >= 2: continue
            if in_quote(i): continue
            flags.append((r["id"], "等省略", f"…{d[max(0, i - 8):i]}等{d[i + 1:i + 3]}…"))
        for s in sents:
            body = re.sub(r"[。！？]$", "", s)
            if len(body) > 78:
                flags.append((r["id"], "超長句", f"{len(body)}字：{body[:36]}…"))
            for clause in re.split(r"[，；：、]|——", body):
                if len(clause) > 34:
                    flags.append((r["id"], "無停頓長分句", f"{len(clause)}字：{clause[:36]}…"))
        for n in (2, 3, 4):
            for m in re.finditer(r"([\u4e00-\u9fff]{%d})\1" % n, d_nq):
                w = m.group(1); phrase = w + w
                if w in ("看看", "想想", "念念", "心心", "生生", "世世", "處處", "時時", "日日", "重重", "層層", "念念相續", "頭頭", "法法", "塵塵", "念念不忘"): continue
                if phrase in src: continue
                if len(phrase) == 4 and phrase[0] == "一" and phrase[2] == "一" and phrase[1] == phrase[3]: continue
                if len(phrase) == 4 and phrase[1] == "著" and phrase[3] == "著": continue
                if len(phrase) == 3 and phrase[1] == "不" and phrase[0] == phrase[2]: continue
                pre = d_nq[max(0, m.start() - 2):m.start()]
                if re.search(r"(住|在|到|去|來|往)$", pre): continue
                flags.append((r["id"], "重複疊用", f"「{phrase}」"))
        for s in sents:
            sq = _strip_cquotes(s)
            grams = collections.Counter(sq[i:i + 2] for i in range(len(sq) - 1))
            for g, cnt in grams.items():
                if cnt >= 4 and all("\u4e00" <= ch <= "\u9fff" for ch in g) and g not in ("菩薩", "如來", "世尊", "眾生", "佛說", "是名", "即非", "江味", "味農"):
                    flags.append((r["id"], "同詞高頻", f"「{g}」x{cnt}"))
        if sents:
            s0 = sents[0].lstrip("「『")
            exempt = re.match(r"這(一句|一段|一品|一偈|一經|一問|一答|一節|一層|一重|一義|一理|一心|一法|一念|一相|一見|一著|一刀|一關|一門|一聲|一呼|句|段|一)", s0)
            colon_early = "：" in s0[:14]
            if re.match(r"(這是|此即|此乃|這就是|其|彼|它|他所|此所)", s0) and not colon_early:
                flags.append((r["id"], "指代開頭", f"首句「{s0[:10]}…」"))
            elif s0.startswith("這") and not exempt and not colon_early:
                flags.append((r["id"], "指代開頭", f"首句「{s0[:10]}…」"))
        for s in sents:
            sq = re.sub(r"「[^」]*」|『[^』]*』|《[^》]*》", "", s)
            classical = len(re.findall(r"[之者也矣焉哉乎]", sq))
            colloq = len(re.findall(r"(就是|所以|因為|但是|如果|我們|把|讓|給|的)", sq))
            if classical >= 5 and colloq >= 2:
                flags.append((r["id"], "文白夾雜", f"文言{classical}＋白話{colloq}：{s[:32]}…"))
            if s.count("的") >= 5:
                flags.append((r["id"], "的字連環", f"「的」x{s.count('的')}：{s[:32]}…"))
        for term in JARGON:
            if len(term) < 2: continue
            if term in d and term not in own:
                key = (r["sutra"], term)
                if key in seen_jargon: continue
                seen_jargon.add(key)
                if term in src: continue
                if any(term in t for t in own): continue
                idx = d.find(term)
                after = d[idx + len(term):idx + len(term) + 10]
                if re.search(r"(即|謂|就是|是指|意為|稱為|叫做|便是|即是|名為)", after): continue
                if d[max(0, idx - 2):idx] == "所謂": continue
                if term == "話頭" and re.search(r"(答|說|問|接|回)話", d[max(0, idx - 8):idx + 4]): continue
                flags.append((r["id"], "術語未釋(首次)", f"「{term}」"))
        for j, s in enumerate(sents):
            if s.startswith("落點") and j > 0:
                prev = sents[j - 1]; prev_all = "".join(sents[:j])
                gp = {prev[i:i + 2] for i in range(len(prev) - 1)}
                gc = {s[i:i + 2] for i in range(len(s) - 1)}
                shared = {g for g in gp & gc if all("\u4e00" <= c <= "\u9fff" for c in g)} - {"江味", "味農", "憨山", "說此", "此非", "落點"}
                if not shared:
                    cur_chars = {c for c in s if "\u4e00" <= c <= "\u9fff" and c not in COMMON}
                    prev_chars = {c for c in prev_all if "\u4e00" <= c <= "\u9fff"}
                    ratio = len(cur_chars & prev_chars) / max(len(cur_chars), 1)
                    if ratio < 0.6:
                        flags.append((r["id"], "落點跳躍候選", f"落點句與前句無共同詞（字元重疊{ratio:.0%}）：{s[:30]}…"))
                sbody = re.sub(r"^落點[^：:]*[：:]", "", s); sbody = re.sub(r"[。！？]$", "", sbody)
                dup = None
                for L in range(min(len(sbody), 40), 9, -1):
                    hit = False
                    for k in range(len(sbody) - L + 1):
                        frag = sbody[k:k + L]
                        if frag in prev_all and not re.fullmatch(r"[，。；：、？！「」『』《》…—\s]+", frag):
                            dup = frag; hit = True; break
                    if hit: break
                if dup:
                    flags.append((r["id"], "落點重複贅字", f"落點逐字重複前文「{dup}」"))
        def _norm2(x):
            return re.sub(r"[，。；：、？！「」『』《》…—\s]", "", _strip_cquotes(x))
        src_n = _norm2(src)
        for j in range(1, len(sents)):
            cur = _norm2(re.sub(r"[。！？]$", "", sents[j]))
            prev = _norm2(re.sub(r"[。！？]$", "", sents[j - 1]))
            dup = None
            for L in range(min(len(cur), 40), 8, -1):
                hit = False
                for k in range(len(cur) - L + 1):
                    frag = cur[k:k + L]
                    if frag in prev and frag not in src_n:
                        dup = frag; hit = True; break
                if hit: break
            if dup:
                flags.append((r["id"], "逐字重複贅字", f"與前句逐字重複「{dup}」"))
        zhe = len(re.findall(r"[\u4e00-\u9fff]{1,4}者[，、]", re.sub(r"「[^」]*」|『[^』]*』|《[^》]*》", "", d)))
        zhe_src = len(re.findall(r"[\u4e00-\u9fff]{1,4}者[，、]", src))
        if zhe >= 4 and zhe_src < 3:
            flags.append((r["id"], "者字連排", f"「X者」x{zhe}"))
    return flags


def scan_term_gate(rows):
    """第一層名相門（scan_v35 逐句模式）：法義專名須入本句名相，不用首次豁免。"""
    flags = []
    for r in rows:
        d = r["dharma"]; own = set(r["terms"])
        if not d: continue
        for term in JARGON_EXT:
            if len(term) < 2: continue
            if term in d and term not in own and not any(term in t for t in own):
                idx = d.find(term)
                after = d[idx + len(term):idx + len(term) + 10]
                if re.search(r"(即|謂|就是|是指|意為|稱為|叫做|便是|即是|名為)", after): continue
                if d[max(0, idx - 2):idx] == "所謂": continue
                if term == "話頭" and re.search(r"(答|說|問|接|回)話", d[max(0, idx - 8):idx + 4]): continue
                flags.append((r["id"], "術語未釋(逐句)", f"「{term}」"))
    return flags


def _split_panshi_sents(text):
    parts = [p for p in re.split(r"(?<=[。！？；])", _ws(text)) if p]
    # 句末標點後的閉引號/括號屬前句（如 故。」又云），併回前句，否則完整引文永遠對不上切句
    merged = []
    for p in parts:
        m = re.match(r"^[」』）)]+", p)
        if m and merged:
            merged[-1] += m.group(0)
            p = p[m.end():]
            if not p:
                continue
        merged.append(p)
    return merged


def _check_citation(cit, excerpts):
    """A5 單條引據：回傳 (ok, detail)。quote 須為判釋段完整句（單句或連續多句），
    且 paragraph_ref 與所在判釋段相符。"""
    mid = cit.get("master_id"); q = _ws(cit.get("quote", "") or "")
    pref = cit.get("paragraph_ref", "")
    if not q:
        return False, "quote 為空"
    found_in_panshi_text = False
    found_in_diewen = False
    for ex in excerpts:
        if ex.get("master_id") != mid: continue
        if ex.get("panshi_text") and q in _ws(ex["panshi_text"]):
            found_in_panshi_text = True
        if ex.get("diewen_text") and q in _ws(ex["diewen_text"]):
            found_in_diewen = True
        for p in ex.get("panshi", []) or []:
            sents = _split_panshi_sents(p.get("text", ""))
            for i in range(len(sents)):
                acc = ""
                for j in range(i, len(sents)):
                    acc += sents[j]
                    if acc == q:
                        if p.get("paragraph_ref") == pref:
                            return True, ""
                        return False, f"paragraph_ref 不符（引據填 {pref}，判釋段為 {p.get('paragraph_ref')}）"
                    if len(acc) >= len(q): break
    if found_in_panshi_text:
        return False, "quote 在判釋段內但非完整判釋句（截斷或跨句拼接）"
    if found_in_diewen:
        return False, "quote 僅見於牒文段，未取判釋"
    return False, "quote 未見於該大師摘錄（判釋與牒文皆無）"


def _q5_terms(q5):
    m = re.match(r"[^：:]*[：:](.*?)。", q5 or "", re.S)
    out = []
    if m:
        for part in re.split(r"[；;]", m.group(1)):
            part = part.strip()
            if "→" in part:
                out.append(part.split("→")[0].strip())
            elif part:
                out.append(part)
    return [t for t in out if t]


def validate_batch(inp, out):
    """對單批（input pack 物件、Neon 輸出物件）跑 A1–A13。
    回傳 verdict：{batch_no, hard_fail: [...], flags: [...], per_sentence: {...}, summary: {...}}。
    hard_fail 非空 = 該批機械門不過；flags = 交語意層複核的標記清單。"""
    hard = []
    flags = []
    per = {}
    def hf(check, sid, detail):
        hard.append({"check": check, "sentence_id": sid, "detail": detail})
        if sid:
            per.setdefault(sid, {"hard_fail": [], "flags": []})["hard_fail"].append({"check": check, "detail": detail})
    def fl(check, sid, typ, detail):
        flags.append({"check": check, "sentence_id": sid, "type": typ, "detail": detail})
        if sid:
            per.setdefault(sid, {"hard_fail": [], "flags": []})["flags"].append({"check": check, "type": typ, "detail": detail})

    in_sents = inp.get("sentences", []) or []
    inmap = {s.get("sentence_id"): s for s in in_sents}
    entries = out.get("entries", []) or []
    outmap = {}
    for e in entries:
        sid = e.get("sentence_id")
        if sid in outmap:
            hf("A2", sid, "輸出句 id 重複")
        outmap[sid] = e

    # A1 頂層
    for k in ("pack", "sutra_id", "batch_no", "prompt_version", "entries"):
        if k not in out:
            hf("A1", None, f"頂層缺欄位 {k}")
    if out.get("batch_no") != inp.get("batch_no"):
        hf("A1", None, f"batch_no 不符（輸出 {out.get('batch_no')}，輸入 {inp.get('batch_no')}）")
    if out.get("sutra_id") != inp.get("sutra_id"):
        hf("A1", None, f"sutra_id 不符（輸出 {out.get('sutra_id')}，輸入 {inp.get('sutra_id')}）")

    # A2 句集對齊
    skip_expected = {sid for sid, s in inmap.items() if s.get("translate") is False}
    skip_actual = {sid for sid, e in outmap.items() if e.get("status") == "skipped_preface"}
    if set(inmap) != set(outmap):
        hf("A2", None, f"句集不齊：缺 {sorted(set(inmap) - set(outmap))[:5]} 多 {sorted(set(outmap) - set(inmap))[:5]}")
    if skip_expected != skip_actual:
        hf("A2", None, f"skipped_preface 集合不符：應跳 {sorted(skip_expected)[:5]} 實跳 {sorted(skip_actual)[:5]}")

    rows = []
    for sid, s in inmap.items():
        e = outmap.get(sid)
        if e is None: continue
        per.setdefault(sid, {"hard_fail": [], "flags": []})
        per[sid]["sentence_type"] = s.get("sentence_type")
        if sid in skip_expected:
            continue
        c = e.get("content", {}) or {}
        lit = c.get("literal_translation", "") or ""
        col = c.get("colloquial_translation", "") or ""
        dharma = c.get("dharma_analysis", "") or ""
        terms = c.get("terms", []) or []
        insufficient = bool(e.get("insufficient_excerpt"))
        per[sid]["insufficient_excerpt"] = insufficient
        # A3 逐句欄位
        if e.get("version_id") != "v4_gemini_1":
            hf("A3", sid, f"version_id={e.get('version_id')}，須為 v4_gemini_1")
        for k in ("literal_translation", "colloquial_translation", "dharma_analysis", "terms"):
            if k not in c:
                hf("A3", sid, f"content 缺欄位 {k}")
        if not lit.strip() or not col.strip() or not dharma.strip():
            hf("A3", sid, "直譯/口語/法義有空欄")
        if not all(isinstance(t, dict) and (t.get("term") or "").strip() and (t.get("explanation") or "").strip() for t in terms):
            hf("A3", sid, "terms 格式不全（term/explanation 須非空）")
        sc = e.get("self_check", {}) or {}
        for k in SC_KEYS:
            if not (sc.get(k) or "").strip():
                hf("A3", sid, f"self_check 缺 {k}")
        cits = e.get("citations", []) or []
        if not cits and not insufficient:
            hf("A3", sid, "無引據且未標 insufficient_excerpt")
        # A4 字數帶
        band = s.get("char_band", [0, 9999])
        if not (band[0] <= _clen(dharma) <= band[1]):
            hf("A4", sid, f"法義 {_clen(dharma)} 字不在 char_band {band}")
        # A5 引據
        for cit in cits:
            ok, detail = _check_citation(cit, s.get("commentary_excerpts", []) or [])
            if not ok:
                hf("A5", sid, f"{cit.get('master_id')} {cit.get('paragraph_ref')}：{detail}（quote：{(cit.get('quote') or '')[:30]}）")
        # A6 歸屬一致
        cit_masters = {cit.get("master_id") for cit in cits}
        ref_masters = set(e.get("referenced_masters", []) or [])
        if cit_masters != ref_masters:
            hf("A6", sid, f"referenced_masters {sorted(ref_masters)} ≠ 引據大師 {sorted(cit_masters)}")
        # A6b 點名未列候選（法義點名某大師/著作但 referenced_masters 未列，SQA T43 同型前置標記）
        _ex_names = {}
        for _ex in s.get("commentary_excerpts", []) or []:
            _ex_names[_ex.get("master_id")] = _ex.get("master_name", "") or ""
        _tok_counts = {}
        for _mn0 in _ex_names.values():
            _tok_counts[_mn0[:2]] = _tok_counts.get(_mn0[:2], 0) + 1
        for _mid, _mn in _ex_names.items():
            if _mid in ref_masters:
                continue
            _tok = _mn[:2]
            _work_m = re.search(r"《([^》]+)》", _mn)
            _work = _work_m.group(1) if _work_m else ""
            # 同作者多部著作（如蕅益《義疏》/《玄義》）時，作者名 token 不能區分著作，
            # 只認法義中《…》書名與該著作名相符（全名或尾綴短名，如《玄義》）
            if _tok_counts.get(_tok, 0) > 1:
                _named = False
                for _wm in re.finditer(r"《([^》]+)》", dharma):
                    _short = _wm.group(1)
                    if _work and (_short == _work or _work.endswith(_short)):
                        _named = True
                if _named:
                    fl("A6", sid, "點名未列候選", f"法義點名 {_mn} 但 referenced_masters 未列 {_mid}")
                continue
            if (_tok and _tok in dharma) or (_work and _work in dharma):
                fl("A6", sid, "點名未列候選", f"法義點名 {_mn} 但 referenced_masters 未列 {_mid}")
        # A7/A8（純呼告句豁免 A7：經文僅「善男子！」等稱呼時，直譯保留稱呼即忠實譯法，非未譯）
        _vocative_only = _norm(s.get("source_text", "")) in {"善男子", "善女子", "諸善男子", "諸善女人", "善男子善女子"}
        if _norm(lit) == _norm(s.get("source_text", "")) and not _vocative_only:
            hf("A7", sid, "直譯與經文原文正規化相同（未譯）")
        if _norm(lit) == _norm(col):
            hf("A8", sid, "直譯與口語正規化相同")
        # A11 q5↔terms 一致性（G5 精修）
        q5_list = _q5_terms(sc.get("q5_terms", ""))
        term_names = [t.get("term", "") for t in terms if isinstance(t, dict)]
        def _covered(t, pool):
            return any(t == x or t in x or x in t for x in pool)
        q5_missing = [t for t in q5_list if not _covered(t, term_names)]
        terms_extra = [x for x in term_names if not _covered(x, q5_list)]
        if q5_missing or terms_extra:
            hf("A11", sid, f"q5 專名清單與 terms 不一致：q5 有而 terms 無 {q5_missing}；terms 有而 q5 無 {terms_extra}")
        q3 = sc.get("q3_attribution", "") or ""
        q3_hit = ("段" in q3) or any((cit.get("paragraph_ref") or "") in q3 for cit in cits if cit.get("paragraph_ref"))
        if cits and not q3_hit:
            fl("A11", sid, "q3未提段落", "q3 未提判釋段落或 paragraph_ref，歸屬實質待複核")
        # A12 判別詞洩漏
        leaks = [w for w in LEAK_WORDS if w in (lit + col + dharma)]
        if leaks:
            hf("A12", sid, f"譯文含判別詞 {leaks}")
        # A13 流程詞＋簡體
        proc = [w for w in PROCESS_WORDS if w in (lit + col + dharma)]
        if proc:
            hf("A13", sid, f"譯文含流程詞 {proc}")
        alltext = lit + col + dharma + "".join((t.get("term", "") + t.get("explanation", "")) for t in terms if isinstance(t, dict))
        simp = sorted(set(ch for ch in alltext if ch in SIMPLIFIED))
        if simp:
            hf("A13", sid, f"疑似簡體字 {simp}")
        rows.append({"id": sid, "sutra": inp.get("sutra_id", ""), "src": s.get("source_text", ""),
                     "dharma": dharma, "terms": term_names})

    # A9 名相門（標記）
    for sid, typ, det in scan_term_gate(rows):
        fl("A9", sid, typ, det)
    # A10 流暢掃描（標記，非術語部分）
    for sid, typ, det in scan_v34(rows):
        if typ.startswith("術語未釋"):
            continue
        fl("A10", sid, typ, det)

    summary = {
        "sentences_in": len(inmap),
        "entries_out": len(entries),
        "translated": len(rows),
        "skipped_preface": len(skip_actual),
        "hard_fail_count": len(hard),
        "hard_fail_sentences": len({h["sentence_id"] for h in hard if h["sentence_id"]}),
        "flag_count": len(flags),
        "flag_sentences": len({f["sentence_id"] for f in flags}),
        "flag_types": dict(collections.Counter(f["type"] for f in flags)),
        "hard_checks_failed": sorted({h["check"] for h in hard}),
    }
    return {"batch_no": inp.get("batch_no"), "sutra_id": inp.get("sutra_id"),
            "pass": not hard, "hard_fail": hard, "flags": flags,
            "per_sentence": per, "summary": summary}
