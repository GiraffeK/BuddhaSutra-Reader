#!/usr/bin/env python3
"""生成端歸屬閘門（2026-12-23 建，源於楞伽阿跋多羅寶經第 2、3、5、6 段
初驗皆因虛構歸屬返工：歸屬檢查過去只在驗收端跑，生成端上傳前無同型自檢）。

每批上傳前必跑；A 或 C 命中不為 0 不得上傳（exit code 非 0）。
規則：
A 無引據卻有歸屬：citations 為空，但名相條或法義出現「某師說/曰/云/謂」。
C 無內容歸屬尾巴：說通說、說常說等空轉歸屬。
R 同一歸屬尾巴重複 >=3 句：模板複製跡象（僅列出，不擋上傳）。

用法：python3 attribution_gate.py <批次輸出目錄> [輸出json]
目錄含 out-batch-*.json。檢查輸出隨批次報告交付。
"""
import json, glob, re, sys, os
from collections import defaultdict

MASTERS = ('憨山|德清|宗泐|如玘|函是|智旭|蕅益|夢參|弘一|圓測|演培|智顗|吉藏|'
           '僧肇|宗密|江味農|法藏|慧遠|勝莊|太賢|靈耀|璟興|窺基|子璿|蓮池|傳燈|'
           '通潤|交光|真鑑|智者|道生|鳩摩羅什|聖德太子|伯亭|觀空')
ATTR = re.compile(r'(' + MASTERS + r')(說|曰|云|謂)')
EMPTY_TAIL = re.compile(r'(說|曰)(通說|常說|皆說|如是說|總說|概說|泛說)')

def check_entry(e, tails):
    flags = []
    sid = e.get('sentence_id', '?')
    content = e.get('content', {})
    cites = e.get('citations', []) or []
    texts = [('名相條:' + t.get('term', ''), t.get('explanation', ''))
             for t in content.get('terms', []) or []]
    texts.append(('法義', content.get('dharma_analysis', '')))
    for where, txt in texts:
        if not txt:
            continue
        for m in ATTR.finditer(txt):
            tails[re.split(r'[。；]', txt[m.start():])[0]].add(sid)
        if EMPTY_TAIL.search(txt):
            flags.append({'sentence_id': sid, 'rule': 'C無內容歸屬尾巴', 'where': where, 'text': txt})
        elif ATTR.search(txt) and not cites:
            flags.append({'sentence_id': sid, 'rule': 'A無引據卻有歸屬', 'where': where, 'text': txt,
                          'insufficient_excerpt': bool(e.get('insufficient_excerpt'))})
    return flags

def main():
    intake = sys.argv[1]
    out_path = sys.argv[2] if len(sys.argv) > 2 else None
    flags, tails, total = [], defaultdict(set), 0
    for f in sorted(glob.glob(os.path.join(intake, 'out-batch-*.json'))):
        for e in json.load(open(f)).get('entries', []):
            total += 1
            flags.extend(check_entry(e, tails))
    repeated = {t: sorted(s) for t, s in tails.items() if len(s) >= 3}
    c = sorted(set(x['sentence_id'] for x in flags if x['rule'].startswith('C')))
    a = sorted(set(x['sentence_id'] for x in flags if x['rule'].startswith('A')))
    print(f'掃描 {total} 句')
    print(f'C 無內容歸屬尾巴：{len(c)} 句 → {c}')
    print(f'A 無引據卻有歸屬：{len(a)} 句 → {a}')
    print(f'R 重複歸屬尾巴（>=3 句）：{len(repeated)} 種')
    if out_path:
        json.dump({'flags': flags, 'repeated_tails': repeated},
                  open(out_path, 'w'), ensure_ascii=False, indent=1)
        print('已寫入', out_path)
    if a or c:
        print('閘門未過：A/C 命中須為 0 才可上傳。刪無引據歸屬或補實引據後重跑。')
        sys.exit(1)
    print('閘門通過：無引據歸屬 0 句。')

if __name__ == '__main__':
    main()
