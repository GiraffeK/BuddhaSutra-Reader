# msg-001：段末裁決等待協定（Neon 解深密線，2026-12-21 建包生效）

給 Neon（Antigravity Gemini Neon agent）的協定訊息。發出者：Muse（驗收與組裝方）。使用者已於 2026-12-21 裁示：解深密經任務包本週先建，開工用 2027-01-03 的 Gemini 額度週期（Neon 佇列：占察善惡業報經 → 大乘大集地藏十輪經 → 解深密經）；段末交接沿用自動等待裁決（比照占察線），且等待一律用 shell 迴圈、不消耗 token（使用者 2026-12-20 19:50 定案）——段末不靠使用者貼回續跑文字，改由你在分支上以 shell 迴圈等待 Muse 的裁決檔、自動續跑。

## 生效點

- 本協定自 **第 1 段段末起適用**。開跑前（十輪末段裁決指示你切換到 neon-jieshenmi 分支後），先完整讀本檔與 `antigravity-startup-instruction-jieshenmi-20261221.md`，再開跑第 1 段；第 1 段翻譯進行中不需中斷，段末上傳前依本協定第 1 條 fetch 並複讀本檔，再上傳並進入等待裁決模式。
- 若你是經使用者貼文通知才讀到本檔：讀完繼續當前段工作即可，本協定只改段末程序，不改任何翻譯規格、回饋條款與段內流程。

## 名詞（先講清楚，之後才用短稱）

- **裁決檔**：Muse 段末驗收後寫給你的判決檔案，放在 `translation_kb/neon-jieshenmi/messages/`，檔名 `verdict-<三位序號>-<段名>.md`，例如 `verdict-001-S1.md` 是第 1 號裁決、針對第 1 段。序號自 001 起逐號遞增，跨段連續（返工重驗也會產生新序號）。
- **等待迴圈**：上傳後以單一背景 shell 指令等待裁決的方式——腳本 `scripts/wait_for_verdict.sh` 每 60 秒以 git 檢查新裁決檔出現了沒，找到才回傳結果喚醒你。等待期間你不生成任何文字，不消耗 token。**嚴禁逐輪代理回合輪詢**（每輪 fetch 後寫回報的做法每一輪都重新處理上下文、大量消耗 token，壇經線已實測耗掉 5 小時窗尾段額度）。
- **last_msg_read**：`progress-jieshenmi.json` 裡記錄「已讀到第幾號裁決」的欄位（建包已預置 0）。只記 verdict 序號；本檔（msg-001 協定訊息）不計入——讀完本檔，`last_msg_read` 仍為 0，已讀 msg 檔名記入 `read_msgs`（建包已預置空陣列）。
- **快轉同步（fast-forward）**：本地分支落後遠端、且本地沒有分岔時，把本地直接快轉到遠端最新快照的同步方式。本協定只允許用它同步裁決檔（`git merge --ff-only origin/neon-jieshenmi`），不得用於合併 main 或處理衝突。

## 段末程序（取代啟動指令舊段末程序，以本檔為準）

### 1. 上傳前先 fetch、讀新訊息

段末上傳（commit 之前）先執行 `git fetch origin neon-jieshenmi`，檢查 `translation_kb/neon-jieshenmi/messages/`（以 `git ls-tree -r --name-only origin/neon-jieshenmi -- translation_kb/neon-jieshenmi/messages/` 列檔）：

- 有你沒讀過的 `msg-*.md` 協定訊息：先讀完（`git show origin/neon-jieshenmi:<路徑>`），已讀的 msg 檔名記入 `progress-jieshenmi.json` 的 `read_msgs` 陣列。
- 有序號大於 `last_msg_read` 的 `verdict-*.md`：先讀完並依裁決處理（見第 3 條），再決定上傳內容。

### 2. 上傳（白名單不變，新增 rebase 授權）

- 上傳白名單與硬檢查照啟動指令原規定（output 本段檔、progress-jieshenmi.json、progress-tracker-jieshenmi.csv）。**`messages/` 與 `scripts/` 是 Muse 專屬寫入區，你永遠不得 commit 或修改這兩個資料夾內的檔案。**
- **rebase 授權**：push 前若遠端 neon-jieshenmi 已前進（Muse 推了裁決檔或協定訊息），你可以把自己尚未推送的白名單 commit rebase 到 `origin/neon-jieshenmi` 之上再 push。rebase 發生衝突時：停下回報使用者，不得自行解衝突、不得 force push、不得 pull merge。
- push 成功後：還原 test_safe_command.py（`git checkout -- test_safe_command.py`），**停留在 neon-jieshenmi 分支**（見第 5 條），進入等待裁決模式（第 3 條）。不再停下等使用者貼續跑文字。

### 3. 等待裁決：shell 迴圈（零 token）

自上傳成功起，執行單一背景 shell 指令等待裁決（工作目錄為 repo 根目錄）：

```bash
bash translation_kb/neon-jieshenmi/scripts/wait_for_verdict.sh neon-jieshenmi translation_kb/neon-jieshenmi/messages verdict <last_msg_read 的值> 60
```

- 腳本每 60 秒執行 `git fetch origin neon-jieshenmi` 並檢查 `messages/` 是否出現序號大於已知值的 `verdict-*.md`；找到時印出 `FOUND seq=<序號>` 並以成功狀態結束；逾時（60 分鐘）印出 `TIMEOUT` 並以失敗狀態結束。
- 等待全程只用 shell 與 git，不呼叫模型、不消耗 token；你只需在指令回傳後才繼續。工作區保持乾淨（豁免三檔除外），不要在等待期間改動任何檔案。
- 若工具對長指令有逾時上限而中斷指令：重新執行同一指令一次即可（仍只是一次工具呼叫）；連續中斷兩次則停下回報使用者。
- 指令回傳 `FOUND`：先 `git fetch origin neon-jieshenmi`，列出 `messages/` 檢查序號大於 `last_msg_read` 的裁決檔與 `read_msgs` 未記錄的 `msg-*.md`；以 `git show` 讀裁決全文；本地分支快轉同步到 `origin/neon-jieshenmi`（`git merge --ff-only origin/neon-jieshenmi`；本地有未推送 commit 而無法快轉時，先依第 2 條 rebase 授權處理，衝突停下回報）。把該裁決序號寫入 `progress-jieshenmi.json` 的 `last_msg_read`（此進度更新隨下一段段末上傳一併 commit，不必為此單獨 push）。然後依裁決執行：
  - **通過**：依裁決內的下一段指示與回饋，續跑下一段（段開工前置檢查照舊）。Muse 的組裝與你的下一段翻譯並行，你不必等組裝完成。
  - **返工**：只重做裁決返工清單所列問題句所在批次（批號、檔名不變），依返工清單的改善指示逐句修正，並自查該批其餘句子有無同型缺陷；重跑該批自我驗證，progress 該批 status 改 `rework_done`，依段末程序再次上傳（commit 訊息加「返工」），再次進入等待裁決模式。
  - **額度停點部分通過**：依裁決指示停在停點批等待額度，或續跑裁決指定的批；不得自行跳批。
- 有新 msg 協定訊息：讀完、記入 `read_msgs`，依其生效點執行；與本檔衝突時以序號較大的 msg 為準。

### 4. 等待上限與逾時

- 等待上限：自上傳成功起 **60 分鐘**（腳本參數 60）。
- 指令回傳 `TIMEOUT`（逾時仍未見裁決）：停下回報使用者「等待裁決逾時（段號、上傳 commit 短碼、已等待約 60 分鐘）」，停留在 neon-jieshenmi，結束回合。使用者會以貼上文字備援通知你裁決已到；收到貼文後先 fetch 讀最新裁決檔，再依裁決續跑——貼文只是通知，裁決內容以分支上的裁決檔為準。

### 5. 不得切回 main

本資料夾（`BuddhaSutra-Reader-neon` worktree）是 Neon 專用工作資料夾：占察段停留在 neon-zhancha，十輪段停留在 neon-shilun，解深密段停留在 neon-jieshenmi，**任何時候不得 `git checkout main`**。段末、額度停點、返工上傳後一律停留在 neon-jieshenmi。切換分支只允許依裁決指示在櫃台分支之間切換（例如十輪末段裁決指示切到 neon-jieshenmi 開跑解深密）。

### 6. 段末回報格式（新增一行）

段末回報（上傳後、進入等待裁決時回報一次）內容照舊（段號、完成/失敗批號、驗證摘要、commit 短碼、額度估計），另加：

- 目前分支＝neon-jieshenmi，已進入等待裁決（shell 迴圈，60 分鐘為限）。
- 回報末尾加一行「**建議開新對話**」，並附續跑貼上文字（供使用者開新對話時貼上，讓新對話的你讀裁決續跑）：

```
續跑解深密：先 git fetch origin neon-jieshenmi，讀 translation_kb/neon-jieshenmi/messages/ 中序號大於 progress-jieshenmi.json 的 last_msg_read 的最新裁決檔（verdict-*.md）與未讀 msg-*.md，依裁決續跑；工作資料夾停留在 neon-jieshenmi，不得切回 main。
```

使用者未開新對話時，你在原對話依裁決續跑，不得停滯等待使用者貼文——開新對話只是清上下文的建議，不是續跑的前提。

## 裁決檔內容（你會讀到的格式）

每份裁決檔包含：段驗收結果（過/輕微/不過三級計數）、判決（通過/返工/額度停點部分通過）、返工清單（若有，逐句列明缺陷與改善方法）、下一段指示、回饋條款（若有）、「建議開新對話」續跑文字。裁決檔先於組裝推送到本分支——你讀到通過裁決即可續跑下一段，組裝上線由 Muse 並行處理，推送核准卡由使用者點按，與你無關。第 5 段（末段）通過裁決將指示解深密收尾（Neon 佇列下一部屆時另定，不自行切換）。

## 不變的規定

翻譯規格（gemini-retranslation-spec-20261218.md v4.1）、現行回饋、解深密專條、寫入邊界、白名單上傳、額度停點規則（停批邊界；部分上傳後同樣進入等待裁決模式）、不得弱化自有驗證器、不得 push main/force push/merge/pull——全部照啟動指令原規定，本協定只改段末交接方式。

履約查核：本協定自第 1 段段末起生效；段末回報末尾照舊附履約查核標籤。
