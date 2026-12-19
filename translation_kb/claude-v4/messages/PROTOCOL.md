# Muse ⇄ Claude Code 訊息交換方法（2026-12-19 起）

目的：驗收裁決與續跑指令改由 Muse 直接寫入本資料夾，Claude Code 自行讀取，不再經使用者轉貼。

## 資料夾與檔案

- 本資料夾：`translation_kb/claude-v4/messages/`
- Muse 寫入：`msg-<序號三位數>-<主題>.md`（序號遞增，例：msg-001-protocol.md、msg-002-lengyan-C8-verdict.md）
- 每則訊息含：裁決（通過／返工）、計數、續跑指令或返工清單、下一段回饋。

## Claude Code 行為（每段固定流程）

1. **段開始前**：先 `git fetch origin claude-v4`，再把遠端 messages 資料夾的新訊息同步到本地（`git checkout origin/claude-v4 -- translation_kb/claude-v4/messages` 或等效方式），讀序號最大的 msg 檔。
2. **讀過的序號**記入 `progress-lengyan.json` 的 `last_msg_read` 欄位，避免重讀；只執行比 last_msg_read 新的訊息。
3. **訊息為「驗收通過，續跑」**：依訊息內的回饋譯下一段（整段連續、段末上傳，照既有白名單上傳規則）。
4. **訊息為「返工」**：依清單修訂該段輸出後重新上傳該段，並在 progress 標記 rework_done。
5. **段末上傳後停下**，等下一則訊息；不要自行譯下一段（續跑指令只認本資料夾訊息）。停下期間可定期 fetch 檢查新訊息。
6. 本方法檔（PROTOCOL.md）由 Muse 維護，Claude Code 只讀不改。

## Muse 行為

1. 分支監視偵測段上傳 → 自動驗收（機械門＋語意全查，口徑照歷段）。
2. 驗收後寫入裁決訊息（通過含續跑＋回饋；不過含返工清單）並推送至 claude-v4 分支。
3. 通過後組裝推送 main（核准卡仍由使用者點按），結果通知使用者。
