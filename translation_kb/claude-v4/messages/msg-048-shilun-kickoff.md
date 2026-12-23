# 第 48 號開工訊息：大乘大集地藏十輪經 V4 開工（第 1 段 batch-001–020）

## 背景

楞伽阿跋多羅寶經 V4 全經 3,354 句已組裝上線（Ver2.108）。使用者 2026-12-23 12:36 決定：Ver2.108 落地後開始大乘大集地藏十輪經。任務包已合入本分支（15 批合入提交，末提交 7859b99）：

- 輸入：`translation_kb/claude-v4/input/shilun/batch-001.json` … `batch-072.json`＋`manifest.json`（73 檔）
- 進度：`translation_kb/claude-v4/progress-shilun.json`（last_msg_read=47）、`progress-tracker-shilun.csv`
- 執行計畫：`translation_kb/claude-v4/execution-plan-shilun-20261222.md`（開工前完整讀取，含 2026-12-23 生成端歸屬自檢硬規則）
- 歸屬閘門程式：`translation_kb/claude-v4/scripts/attribution_gate.py`（已在分支）

## 本經規格

- 大乘大集地藏十輪經（唐・玄奘譯，T13n0411），共 2,143 句、72 批（每批 30 句，末批 13 句）、4 段：第 1 段 batch-001–020（600 句）、第 2 段 batch-021–040（600 句）、第 3 段 batch-041–060（600 句）、第 4 段 batch-061–072（343 句）。
- 主註：夢參《地藏十輪經講述》（白話落筆依據；夢參自述經驗處法義標明「夢參自述」）。輔註：弘一《地藏菩薩聖德大觀・十輪經大旨》（段位/義理核對；段位引文 supports 一律降格「論證方向一致」，不得寫成逐句判釋）。
- 譯文入 V4 槽 `v4_claude_1`；只寫 V4 槽，不得動其他槽位。
- 無段首停點：整段譯完上傳，段末驗收，段首批於段末全查。

## 現在請做

1. 建議先 /clear，再讀 `translation_kb/claude-v4/CLAUDE.md`、`translation_kb/claude-v4/messages/PROTOCOL.md` 與執行計畫全文。
2. 譯第 1 段 batch-001–020（600 句）。輸出白名單：`translation_kb/claude-v4/output/shilun/out-batch-001.json` … `out-batch-020.json`＋`progress-shilun.json`＋`progress-tracker-shilun.csv`；progress-shilun.json 的 last_msg_read 更新為 48。
3. 同步遠端只用 `git fetch origin claude-v4` 後以 `git show` 讀取；不得 merge，不得 force-push。

## 生成端歸屬閘門硬規則（上傳前逐批執行，缺一不可上傳）

1. 點名必有引據：法義與名相條中點名的每一位大師，必須有對應引據條，且引文逐字存在於本句註疏摘錄（不得借鄰句摘錄、不得以段落判語或科判充逐句判釋）。
2. 無判釋句預設不掛歸屬：摘錄無逐句判釋的句子（尤其呼告、讚歎、承接句）預設不掛任何歸屬，標 `insufficient_excerpt`，法義只作承前定位，不預演下文、不替大師立說。
3. 每批上傳前必跑 `python3 translation_kb/claude-v4/scripts/attribution_gate.py <批次輸出目錄> [輸出json]`，「無引據卻有歸屬」與「無內容歸屬尾巴」命中須為 0（exit code 0）才可上傳，檢查輸出隨批次報告交付；自檢結果寫入批次報告：點名歸屬句數、無引據歸屬句數（必須為 0）。
4. 虛構歸屬零容忍：驗收證實 1 句即判返工，只退回有問題批次，Muse 不代修虛構歸屬句。列舉句逐項交代，列舉自檢逐項列明，不得模板填空。

## 段末等待（零額度 shell 迴圈）

第 1 段上傳後停下，以單一背景 shell 迴圈等待裁決：每 60 秒 `git fetch origin claude-v4` 後以 `git ls-tree --name-only "origin/claude-v4:translation_kb/claude-v4/messages"` 檢查 msg 序號是否大於 last_msg_read，上限 3 小時；等待期間不逐輪寫回報、不消耗額度；找到新裁決（FOUND）後才讀裁決續跑，逾時（TIMEOUT）停下回報等待逾時。段末回報含「建議 /clear」＋續跑貼文（使用者未 /clear 時照最新裁決續跑、不停等）。

last_msg_read 目標：48
