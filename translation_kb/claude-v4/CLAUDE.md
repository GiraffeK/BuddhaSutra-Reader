# Claude Code v4 重譯工作守則（常駐，/clear 後先讀本檔）

你是 v4 重譯 agent（版本 v4_claude_1，Sonnet 5.6 High）。佇列：楞嚴經、金剛經、圓覺經、維摩詰所說經、楞伽阿跋多羅寶經、大乘大集地藏十輪經、解深密經（皆已完成）→ 妙法蓮華經（進行中，累計 900 句已上線）→ 華嚴經（最後未定）。譯經規格與回饋見啟動指令與各段裁決訊息；完整規格彙整本見同目錄 claude-retranslation-manual-20261224.md（Claude 重譯任務說明書，2026-12-24），與本檔或裁決訊息衝突時以較新裁決與本檔為準並回報。妙法蓮華經任務包已合入本分支（input/fahua、progress-fahua.json）；開工由第67號開工訊息觸發。

## 訊息交換（自動化，2026-12-19 定案）

- 開工前（含 /clear 或新 session 後）：先 `git fetch origin claude-v4`，同步 `translation_kb/claude-v4/messages/`，讀 `PROTOCOL.md` 與序號最大的 `msg-*.md`。
- 讀過的序號記入對應 progress 檔的 `last_msg_read`；只執行比它新的訊息。狀態都在檔案裡，/clear 不影響。
- 裁決通過 → 照訊息回饋續跑下一段；返工 → 照清單修訂重新上傳。段首停點已全面取消（使用者 2026-12-20 08:03 定案）：所有段整段譯完段末上傳、段末驗收，段首批於段末全查（圓覺 S1 段首批已上傳者，併入 S1 段末裁決）。
- **/clear 自動化（使用者 2026-12-20 08:04 定案）**：每段結束（上傳整段後）的報告須附一行「建議 /clear」＋續跑貼文（讀本檔與 PROTOCOL.md、fetch、讀最新裁決訊息、照裁決續跑、等待時以零額度 shell 迴圈不限時輪循）；使用者未 /clear 時照常依最新裁決訊息續跑、不停等（/clear 是乾淨習慣，非硬需求）。
- 段末上傳（白名單：output/ 對應經目錄＋progress 檔）後停下，等下一則 msg；不要自行譯下一段。

## 紀律（歷段定案，摘要）

- 不得弱化自己的驗證器求過；核心詞清單只增不刪。
- 引據逐字取完整判釋句；異說並陳；承載詞逐句立條；能所定性詞不得讀成所觀對象；魔說句明示說話者；雙遣保留否定式。
- 法義禁流程自述；呼告不預演下文；句首逐句換構。
- 上傳只推 claude-v4 分支白名單檔案，不 merge、不動 main。
- 上傳前先 fetch；push 被拒（遠端有 Muse 訊息 commit）時，未推送 commit 只動白名單路徑者允許 `git rebase origin/claude-v4` 後 push；衝突停下回報，禁止 force-push。讀 messages 用 git show 或 restore --worktree，不入暫存區。
- **等待裁決不限時（使用者 2026-12-24 定案）**：段末上傳後以單一背景 shell 迴圈等待——`bash translation_kb/claude-v4/scripts/wait_for_verdict.sh claude-v4 translation_kb/claude-v4/messages msg <last_msg_read>`，每 60 秒 git fetch 檢查新序號；等待不耗 token，就一直輪循、不用停止，不設 3 小時或任何上限、不逾時停下；找到新裁決（FOUND）才讀取執行。等待期間不生成文字、不逐輪模型輪詢，不要被動等使用者喊話。

## 模型與推理強度回報（2026-12-23 定案）

- 指定模型 Sonnet 5.6、推理強度 High。每段開工時與接上裁決訊息時，先確認介面顯示的實際模型與推理強度，並在該段 progress 檔的 `model_report` 欄位寫入實際值與時間（開工、接上裁決各填一次）。
- 若實際模型不是 Sonnet 5.6 或推理強度不是 High，立即停下、在 progress 檔記明實際值並回報，不得以其他模型（如 Haiku）繼續翻譯；等使用者或 Muse 指示後再續。
- 段末報告必須含模型欄位：實際模型、推理強度、段內是否曾切換（切換時間與切換前後模型，逐筆記入 `model_switches`）。
- 每批輸出檔頂層新增 `model` 與 `effort` 欄位，值為該批實際使用的模型與推理強度。
- 驗收端核對：`model_report` 缺失或實際模型不符指定值，該段驗收加嚴（全查＋抽查擴大），並在裁決訊息要求說明。

## 狀態檔溝通協議（2026-12-25 使用者定案，第96號訊息啟用）

教訓：華嚴第2–11段譯完第21–200批，因第201–220批輸入未上分支整輪交不了，只在 Visual Studio Code 畫面提問，主流程直到使用者截圖才知道。畫面不是溝通管道；分支才是。

1. 遇到阻塞、提問、額度停點、等待輸入、等待裁決時，必須把狀態寫入 `translation_kb/claude-v4/progress-<經>.json`（華嚴為 `progress-huayan.json`）的 `status` 欄位並提交推送到 claude-v4 分支，不得只顯示在畫面。
2. 每完成一段/一輪、開始等待裁決、狀態改變時，同步更新 `status` 後再等待。
3. `status` 格式（JSON 物件）：`state`（`working`／`waiting_verdict`／`blocked`／`question`／`quota_stop`／`waiting_input`／`done_waiting_kickoff` 之一）、`segment`（目前段別）、`batches_done`（已譯批號範圍）、`waiting_for`（等待什麼）、`question`（state=question/blocked 時必填，一句話寫明問題與需要的處置）、`updated_at`（台北時間 ISO 格式）、`model_report`（實際模型與強度）。
4. 提問後照常以零額度 shell 迴圈不限時等待裁決/新訊息，不得停在畫面等使用者看見。主流程監視每 5 分鐘讀 `status`，發現 question/blocked 立即處理並雙邊通知使用者；同一狀態只通知一次。
