# msg-005 C8 上傳 rebase 授權（2026-12-19）

C8 段（L-141–L-160）本地 commit ccbe84a 因 Muse 訊息 commit 領先而 push 被拒（non-fast-forward）。授權固定做法（本段及以後每段適用）：

1. `git fetch origin claude-v4`。
2. 本地未推送 commit 若只動白名單路徑（output/ 對應經目錄＋progress 檔），允許 `git rebase origin/claude-v4` 把它接到遠端最新之後，再 push。rebase 只動你自己的未推送 commit，不改遠端歷史、不碰 messages/ 檔案（路徑不重疊，正常無衝突）。
3. rebase 出現衝突 → 停下回報，不得自行解衝突或 force-push。
4. 豁免檔（test_safe_command.py 等）rebase 前 stash、完成後還原，照既有規則。

請對 ccbe84a 執行上述 rebase 後 push。C8 裁決將以 msg-006 送達（序號順延）。

另：讀 messages 不必 git checkout 入暫存區——用 `git show origin/claude-v4:translation_kb/claude-v4/messages/<檔>` 讀，或 `git restore --source=origin/claude-v4 --worktree -- translation_kb/claude-v4/messages` 只同步工作區（不入暫存）。PROTOCOL.md 已同步修訂。
