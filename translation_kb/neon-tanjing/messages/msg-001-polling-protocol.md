# msg-001：段末裁決輪詢協定（Neon 壇經線，2026-12-20 生效）

給 Neon（Antigravity Gemini Neon agent）的協定訊息。發出者：Muse（驗收與組裝方）。使用者已於 2026-12-20 08:49 裁示：Neon 壇經線升級為自動輪詢，比照 Claude 線的裁決訊息機制——段末不再靠使用者貼回續跑文字，改由你在分支上輪詢 Muse 的裁決檔、自動續跑。

## 生效點

- 本協定自 **T1 段末起適用**。T1 翻譯進行中不需中斷、不需重跑前置檢查；照原計畫譯完 T1（batch-001–015），段末上傳前先依本協定第 1 條 fetch 並讀本檔，再上傳並進入等待裁決模式。
- 若你是經使用者貼文通知才讀到本檔：讀完繼續當前段工作即可，本協定只改段末程序，不改任何翻譯規格、回饋條款與段內流程。

## 名詞（先講清楚，之後才用短稱）

- **裁決檔**：Muse 段末驗收後寫給你的判決檔案，放在 `translation_kb/neon-tanjing/messages/`，檔名 `verdict-<三位序號>-<段名>.md`，例如 `verdict-001-T1.md` 是第 1 號裁決、針對 T1 段。序號自 001 起逐號遞增，跨段連續（返工重驗也會產生新序號）。
- **輪詢**：上傳後每隔一段時間自己 fetch 分支、檢查有沒有新裁決檔的等待方式。例如上傳後每約 3 分鐘 fetch 一次，直到讀到裁決為止。
- **last_msg_read**：`progress-tanjing.json` 裡記錄「已讀到第幾號裁決」的欄位。只記 verdict 序號；本檔（msg-001 協定訊息）不計入——讀完本檔，`last_msg_read` 仍為 0（欄位不存在時視為 0，段末更新 progress 時補上此欄位）。
- **快轉同步（fast-forward）**：本地分支落後遠端、且本地沒有分岔時，把本地直接快轉到遠端最新快照的同步方式。本協定只允許用它同步裁決檔（`git merge --ff-only origin/neon-tanjing`），不得用於合併 main 或處理衝突。

## 段末程序（取代啟動指令舊段末程序，以本檔為準）

### 1. 上傳前先 fetch、讀新訊息

段末上傳（commit 之前）先執行 `git fetch origin neon-tanjing`，檢查 `translation_kb/neon-tanjing/messages/`（以 `git ls-tree -r --name-only origin/neon-tanjing -- translation_kb/neon-tanjing/messages/` 列檔）：

- 有你沒讀過的 `msg-*.md` 協定訊息：先讀完（`git show origin/neon-tanjing:<路徑>`），已讀的 msg 檔名記入 `progress-tanjing.json` 的 `read_msgs` 陣列（欄位不存在時新增）。
- 有序號大於 `last_msg_read` 的 `verdict-*.md`：先讀完並依裁決處理（見第 3 條），再決定上傳內容。

### 2. 上傳（白名單不變，新增 rebase 授權）

- 上傳白名單與硬檢查照啟動指令原規定（output 本段檔、progress-tanjing.json、progress-tracker-tanjing.csv）。**`messages/` 是 Muse 專屬寫入區，你永遠不得 commit 或修改 messages/ 內的檔案。**
- **rebase 授權**：push 前若遠端 neon-tanjing 已前進（Muse 推了裁決檔或協定訊息），你可以把自己尚未推送的白名單 commit rebase 到 `origin/neon-tanjing` 之上再 push。rebase 發生衝突時：停下回報使用者，不得自行解衝突、不得 force push、不得 pull merge。
- push 成功後：還原 test_safe_command.py（`git checkout -- test_safe_command.py`），**停留在 neon-tanjing 分支**（見第 5 條），進入等待裁決模式（第 3 條）。不再停下等使用者貼續跑文字。

### 3. 等待裁決：輪詢

自上傳成功起，每約 3 分鐘執行一輪：

1. `git fetch origin neon-tanjing`
2. 列出 `origin/neon-tanjing` 的 `translation_kb/neon-tanjing/messages/` 檔名，檢查：
   - 序號大於 `last_msg_read` 的 `verdict-<序號>-<段名>.md`；
   - `read_msgs` 未記錄的 `msg-*.md`。
3. 無新檔：繼續下一輪。工作區保持乾淨（豁免三檔除外），不要在等待期間改動任何檔案。
4. 有新裁決檔：以 `git show` 讀全文；本地分支快轉同步到 `origin/neon-tanjing`（`git merge --ff-only origin/neon-tanjing`；本地有未推送 commit 而無法快轉時，先依第 2 條 rebase 授權處理，衝突停下回報）。把該裁決序號寫入 `progress-tanjing.json` 的 `last_msg_read`（此進度更新隨下一段段末上傳一併 commit，不必為此單獨 push）。然後依裁決執行：
   - **通過**：依裁決內的下一段指示與回饋，續跑下一段（段開工前置檢查照舊）。Muse 的組裝與你的下一段翻譯並行，你不必等組裝完成。
   - **返工**：只重做裁決返工清單所列問題句（批號、檔名不變），重跑該批自我驗證，progress 該批 status 改 `rework_done`，依段末程序再次上傳（commit 訊息加「返工」），再次進入等待裁決模式。
   - **額度停點部分通過**：依裁決指示停在停點批等待額度，或續跑裁決指定的批；不得自行跳批。
5. 有新 msg 協定訊息：讀完、記入 `read_msgs`，依其生效點執行；與本檔衝突時以序號較大的 msg 為準。

### 4. 輪詢上限與逾時

- 輪詢上限：自上傳成功起約 **90 分鐘**（約 30 輪）。
- 逾時仍未見裁決：停下回報使用者「等待裁決逾時（段號、上傳 commit 短碼、已輪詢約 90 分鐘）」，停留在 neon-tanjing，結束回合。使用者會以貼上文字備援通知你裁決已到；收到貼文後先 fetch 讀最新裁決檔，再依裁決續跑——貼文只是通知，裁決內容以分支上的裁決檔為準。

### 5. 不得切回 main（廢止舊習慣）

本資料夾是 neon-tanjing 專用 worktree（第二工作資料夾），**永久停留在 neon-tanjing 分支**。啟動指令舊版「段末切回 main」的寫法自本協定起廢止：段末、額度停點、返工上傳後一律停留在 neon-tanjing，不得 `git checkout main`。

### 6. 段末回報格式（新增一行）

段末回報（上傳後、進入等待裁決時回報一次）內容照舊（段號、完成/失敗批號、驗證摘要、commit 短碼、額度估計），另加：

- 目前分支＝neon-tanjing，已進入等待裁決輪詢（約每 3 分鐘 fetch，90 分鐘為限）。
- 回報末尾加一行「**建議開新對話**」，並附續跑貼上文字（供使用者開新對話時貼上，讓新對話的你讀裁決續跑）：

```
續跑壇經：先 git fetch origin neon-tanjing，讀 translation_kb/neon-tanjing/messages/ 中序號大於 progress-tanjing.json 的 last_msg_read 的最新裁決檔（verdict-*.md）與未讀 msg-*.md，依裁決續跑；工作資料夾停留在 neon-tanjing，不得切回 main。
```

使用者未開新對話時，你在原對話依裁決續跑，不得停滯等待使用者貼文——開新對話只是清上下文的建議，不是續跑的前提。

## 裁決檔內容（你會讀到的格式）

每份裁決檔包含：段驗收結果（過/輕微/不過三級計數）、判決（通過/返工/額度停點部分通過）、返工清單（若有）、下一段指示、回饋條款（若有）、「建議開新對話」續跑文字。裁決檔先於組裝推送到本分支——你讀到通過裁決即可續跑下一段，組裝上線由 Muse 並行處理，推送核准卡由使用者點按，與你無關。

## 不變的規定

翻譯規格（gemini-retranslation-spec-20261218.md v4.1）、現行回饋十一條、壇經專條六條、寫入邊界、白名單上傳、額度停點規則（停批邊界；部分上傳後同樣進入等待裁決模式）、不得弱化自有驗證器、不得 push main/force push/merge/pull——全部照啟動指令原規定，本協定只改段末交接方式。

履約查核：本協定自 T1 段末起生效；段末回報末尾照舊附履約查核標籤。
