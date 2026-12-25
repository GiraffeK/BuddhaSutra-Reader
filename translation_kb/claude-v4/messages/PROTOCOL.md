# Muse ⇄ Claude Code 訊息交換方法（2026-12-19 起）

目的：驗收裁決與續跑指令改由 Muse 直接寫入本資料夾，Claude Code 自行讀取，不再經使用者轉貼。

## 資料夾與檔案

- 本資料夾：`translation_kb/claude-v4/messages/`
- Muse 寫入：`msg-<序號三位數>-<主題>.md`（序號遞增，例：msg-001-protocol.md、msg-002-lengyan-C8-verdict.md）
- 每則訊息含：裁決（通過／返工）、計數、續跑指令或返工清單、下一段回饋。

## Claude Code 行為（每段固定流程）

1. **段開始前**：先 `git fetch origin claude-v4`，再把遠端 messages 資料夾的新訊息同步到本地（`git checkout origin/claude-v4 -- translation_kb/claude-v4/messages` 或等效方式），讀序號最大的 msg 檔。
2. **讀過的序號**記入當前經 progress 檔的 `last_msg_read` 欄位（楞嚴 `progress-lengyan.json`、圓覺 `progress-yuanjue.json`、維摩詰 `progress-vimo.json`、楞伽 `progress-lengqie.json`），避免重讀；只執行比 last_msg_read 新的訊息。
3. **訊息為「驗收通過，續跑」**：依訊息內的回饋譯下一段（整段連續、段末上傳，照既有白名單上傳規則）。
4. **訊息為「返工」**：依清單修訂該段輸出後重新上傳該段，並在 progress 標記 rework_done。
5. **段末上傳後停下**，等下一則訊息；不要自行譯下一段（續跑指令只認本資料夾訊息）。停下期間可定期 fetch 檢查新訊息。
6. 本方法檔（PROTOCOL.md）由 Muse 維護，Claude Code 只讀不改。

## Muse 行為

1. 分支監視偵測段上傳 → 自動驗收（機械門＋語意全查，口徑照歷段）。
2. 驗收後寫入裁決訊息（通過含續跑＋回饋；不過含返工清單）並推送至 claude-v4 分支。
3. 通過後組裝推送 main（核准卡仍由使用者點按），結果通知使用者。

## 修訂（2026-12-19，msg-005）

- **push 被拒（non-fast-forward）固定做法**：Muse 的訊息 commit 會使遠端領先。Claude Code 上傳前先 `git fetch origin claude-v4`；本地未推送 commit 只動白名單路徑時，允許 `git rebase origin/claude-v4` 後 push（只動自己的未推送 commit，不改遠端歷史、不碰 messages/）。rebase 衝突 → 停下回報，禁止 force-push、禁止自行解衝突。
- **讀 messages**：用 `git show origin/claude-v4:<路徑>` 讀，或 `git restore --source=origin/claude-v4 --worktree -- translation_kb/claude-v4/messages` 只同步工作區；不要用會入暫存區的 checkout 方式。
- **等待裁決不限時輪循（使用者 2026-12-24 定案，取代先前 2 分鐘輪詢與各裁決訊息的 3 小時上限）**：段末上傳後不要被動停等使用者喊話——以單一背景 shell 迴圈等待：`bash translation_kb/claude-v4/scripts/wait_for_verdict.sh claude-v4 translation_kb/claude-v4/messages msg <last_msg_read>`，每 60 秒 `git fetch origin claude-v4` 比對 messages 最新序號與 last_msg_read；等待不耗 token，就一直輪循、不用停止，不設上限、不逾時停下；迴圈回傳 FOUND 後才讀取新裁決執行。等待期間不生成文字、嚴禁逐輪模型輪詢。session 結束前把 last_msg_read 與等待狀態寫入 progress 檔並 commit（隨下次上傳一併推送即可，本地先存）。

## 修訂（2026-12-20，佇列擴充）

- **佇列**：圓覺經 → 維摩詰所說經 → 楞伽阿跋多羅寶經（使用者 2026-12-20 07:50 定；Neon 維摩不開跑）。維摩詰、楞伽兩包已合入本分支待命（`input/vimo/` 125 批、`input/lengqie/` 224 批、各經 progress 檔、執行計畫與增補指令）。
- **開工觸發**：維摩詰開工 msg 由 Muse 在圓覺經第 3 段組裝完成後發出；楞伽開工 msg 由 Muse 在維摩詰全經組裝完成後發出。開工 msg 未到前，Claude 不得處理該經任何批次；包在分支上只是待命，不構成開工許可。
- **段首停點取消**（使用者 2026-12-20 08:03 定案）：段首停點即日起全面取消。所有段一律整段（20 批）譯完段末上傳、段末驗收，段首批於段末全查（比照楞嚴經 C8 起口徑）。開工 msg 與續跑 msg 將載明此規則。
- **段上傳判定**：Muse 的包合入 commit（只動 input/、progress-*.json 新增、執行計畫、增補指令、CLAUDE.md、本檔）不是段上傳，不觸發驗收；段上傳只認 Claude 的 output/ 白名單 commit。

## 狀態檔溝通協議（2026-12-25 使用者定案，第96號訊息啟用）

教訓：華嚴第2–11段譯完第21–200批，因第201–220批輸入未上分支整輪交不了，只在 Visual Studio Code 畫面提問，主流程直到使用者截圖才知道。畫面不是溝通管道；分支才是。

1. 遇到阻塞、提問、額度停點、等待輸入、等待裁決時，必須把狀態寫入 `translation_kb/claude-v4/progress-<經>.json`（華嚴為 `progress-huayan.json`）的 `status` 欄位並提交推送到 claude-v4 分支，不得只顯示在畫面。
2. 每完成一段/一輪、開始等待裁決、狀態改變時，同步更新 `status` 後再等待。
3. `status` 格式（JSON 物件）：`state`（`working`／`waiting_verdict`／`blocked`／`question`／`quota_stop`／`waiting_input`／`done_waiting_kickoff` 之一）、`segment`（目前段別）、`batches_done`（已譯批號範圍）、`waiting_for`（等待什麼）、`question`（state=question/blocked 時必填，一句話寫明問題與需要的處置）、`updated_at`（台北時間 ISO 格式）、`model_report`（實際模型與強度）。
4. 提問後照常以零額度 shell 迴圈不限時等待裁決/新訊息，不得停在畫面等使用者看見。主流程監視每 5 分鐘讀 `status`，發現 question/blocked 立即處理並雙邊通知使用者；同一狀態只通知一次。
