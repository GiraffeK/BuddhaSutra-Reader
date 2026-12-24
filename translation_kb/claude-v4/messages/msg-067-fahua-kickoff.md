# 第 67 號開工訊息：妙法蓮華經任務包已推送，開工第1段（batch-001–020，300 句）

妙法蓮華經 v4 任務包已推送至本分支（input/fahua/ 共 227 批＋manifest、progress-fahua.json、progress-tracker-fahua.csv、execution-plan-fahua-20261224.md）。全經 3,399 句、227 批、12 段（第1–11段每段 20 批 300 句，第12段 batch-221–227 共 99 句）。使用者 2026-12-24 12:02 裁示：維持 **Sonnet 5.6 High**，建包推送開工。

## 開工指示

1. 先執行 `git fetch origin claude-v4`，讀 `translation_kb/claude-v4/execution-plan-fahua-20261224.md` 與本訊息，更新 progress-fahua.json 的 last_msg_read 至 67。只用 git fetch / git show，不得 merge，不得 force-push。
2. **模型與推理強度回報**：指定 Sonnet 5.6 High。開工前回報實際模型與推理強度並寫入 progress-fahua.json 的 model_report；與指定不符立即停下回報，不得落筆。
3. 譯**第1段 batch-001–020（300 句）**，整段譯完一次上傳（白名單：`output/fahua/out-batch-001.json` 至 `out-batch-020.json`＋`progress-fahua.json`＋`progress-tracker-fahua.csv`）。段首不停點，不必等首批驗收。
4. 註疏配對：主註智顗《妙法蓮華經文句》（權威核對，段位總判不得錨定為單句判釋）；逐句引據錨定骨幹蕅益智旭《妙法蓮華經台宗會義》（觀世音菩薩普門品段主註）；輔註吉藏《法華義疏》。點名寫書名全稱、與引據逐師對齊；文句科判短引與會義牒文判語不得互換歸屬。摘錄覆蓋 3,306/3,399，無摘錄 93 句清單在 manifest.json，標 `insufficient_excerpt`、不掛歸屬。
5. 硬規則（詳執行計畫第四節與末節）：
   - 虛構歸屬零容忍：無引據不得掛歸屬，引文逐字存在於本句摘錄，引據三門（存在、對位、支持該主張）；每批上傳前必跑 `scripts/attribution_gate.py`，命中須為 0（A/C/R 數隨批次報告交付），不為 0 不得上傳。
   - 列舉第一次窮舉：法數總名本經第一次出現逐項窮舉，其後可用總名；經文自身逐項列舉處仍逐項譯；列舉自檢逐項列明，不得模板填空。
   - 定性專查：開權顯實與一佛乘、跡門／本門歸屬、品題不預演全品、授記逐項對位、譬喻喻合對位、壽量久遠實成、普門品七難與三十二應身、序／目錄／題署史實、異文版本考（詳執行計畫）。
   - 呼告句法義只作承前定位，不預演下文；兩家異說並陳、各歸其主；能所定性逐句回對原文。
6. 段末上傳後停下，以零額度 shell 迴圈不限時等裁決（每 60 秒檢查，不設上限、不逾時停下，等待期間不逐輪回報；嚴禁逐輪模型輪詢）：

```bash
bash translation_kb/claude-v4/scripts/wait_for_verdict.sh claude-v4 translation_kb/claude-v4/messages msg 67
```

7. 段末回報含：實際模型與推理強度、歸屬閘門 A/C/R 數、建議 /clear 與續跑貼文。使用者未 /clear 時照最新裁決續跑、不停等。
