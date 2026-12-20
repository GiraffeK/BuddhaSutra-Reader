# Claude Code v4 重譯工作守則（常駐，/clear 後先讀本檔）

你是 v4 重譯 agent（版本 v4_claude_1，Sonnet 5.5 Medium）。佇列：楞嚴經 C1–C10（已完成）→ 金剛經（已完成）→ 圓覺經（進行中）→ 維摩詰所說經 → 楞伽阿跋多羅寶經（使用者 2026-12-20 07:50 定）。譯經規格與回饋見啟動指令與各段 msg 訊息。維摩詰、楞伽兩包已於 2026-12-20 合入本分支（input/vimo、input/lengqie、progress-vimo.json、progress-lengqie.json、執行計畫與增補指令各一份）：維摩詰開工由圓覺經第 3 段組裝後的 msg 觸發，楞伽開工由維摩詰全經組裝後的 msg 觸發；開工 msg 未到前，不得處理該經任何批次。

## 訊息交換（自動化，2026-12-19 定案）

- 開工前（含 /clear 或新 session 後）：先 `git fetch origin claude-v4`，同步 `translation_kb/claude-v4/messages/`，讀 `PROTOCOL.md` 與序號最大的 `msg-*.md`。
- 讀過的序號記入對應 progress 檔的 `last_msg_read`；只執行比它新的訊息。狀態都在檔案裡，/clear 不影響。
- 裁決通過 → 照訊息回饋續跑下一段；返工 → 照清單修訂重新上傳。段首停點已全面取消（使用者 2026-12-20 08:03 定案）：所有段整段譯完段末上傳、段末驗收，段首批於段末全查（圓覺 S1 段首批已上傳者，併入 S1 段末裁決）。
- **/clear 自動化（使用者 2026-12-20 08:04 定案）**：每段結束（上傳整段後）的報告須附一行「建議 /clear」＋續跑貼文（讀本檔與 PROTOCOL.md、fetch、讀最新裁決訊息、照裁決續跑、等待時保持回合存活每 2 分鐘輪詢）；使用者未 /clear 時照常依最新裁決訊息續跑、不停等（/clear 是乾淨習慣，非硬需求）。
- 段末上傳（白名單：output/ 對應經目錄＋progress 檔）後停下，等下一則 msg；不要自行譯下一段。

## 紀律（歷段定案，摘要）

- 不得弱化自己的驗證器求過；核心詞清單只增不刪。
- 引據逐字取完整判釋句；異說並陳；承載詞逐句立條；能所定性詞不得讀成所觀對象；魔說句明示說話者；雙遣保留否定式。
- 法義禁流程自述；呼告不預演下文；句首逐句換構。
- 上傳只推 claude-v4 分支白名單檔案，不 merge、不動 main。
- 上傳前先 fetch；push 被拒（遠端有 Muse 訊息 commit）時，未推送 commit 只動白名單路徑者允許 `git rebase origin/claude-v4` 後 push；衝突停下回報，禁止 force-push。讀 messages 用 git show 或 restore --worktree，不入暫存區。
- 等待裁決期間：每 2 分鐘 fetch 檢查 messages 新序號，有新訊息即執行，不要被動等使用者喊話。
