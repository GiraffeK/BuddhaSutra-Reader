# 第 1 號訊息：段末裁決等待協定（shell 迴圈版，六部小經共用）

適用：`neon-six-sutras` 櫃台分支六部小經（佛說阿彌陀經、藥師琉璃光如來本願功德經、梵網經菩薩戒本、佛說無量壽經、大乘起信論、勝鬘師子吼一乘大方便方廣經）全部段末交接。自第一部經第 1 段段末起生效；與啟動指令衝突時以本檔為準。

## 名詞（先講清楚）

- **等待迴圈**：段末上傳後，以單一背景 shell 指令等待裁決檔出現的等待方式。腳本每 60 秒以 git 檢查一次，找到才回傳喚醒 Neon；等待期間 Neon 不生成文字、不呼叫模型、不消耗 token。例如上傳後執行等待指令，法智 20 分鐘後推上裁決檔，迴圈在下一次 60 秒檢查時回傳 FOUND，Neon 讀裁決自動續跑。
- **裁決檔**：法智段末驗收後放在 `translation_kb/neon-six-sutras/messages/` 的判決檔案，檔名 `verdict-<三位序號>-<經slug>-S<段>.md`（例如 `verdict-001-amitabha-S1.md`）。序號六部共用遞增，不因換經重編。
- **已知序號**：Neon 目前已讀到的最大裁決序號，記在當前經 `progress-<slug>.json` 的 `last_msg_read`（建包預置 0）。切換到下一部經時，先把指示切換的裁決序號寫入新經 progress 的 `last_msg_read` 再開工。

## 協定

1. 段末上傳（push `neon-six-sutras`）成功後，立即執行單一背景 shell 指令等待裁決，不得逐輪代理回合輪詢（每輪 fetch 後寫回報、sleep 後再 fetch 等做法大量消耗 token，一律禁止）：

```
bash translation_kb/neon-six-sutras/scripts/wait_for_verdict.sh neon-six-sutras translation_kb/neon-six-sutras/messages verdict <last_msg_read>
```

腳本每 60 秒 `git fetch origin neon-six-sutras` 檢查 `messages/` 有無序號大於已知值的新裁決檔，不限時一直輪循（使用者 2026-12-24 定案：等待不耗 token 就不用停止），找到新裁決才結束。

2. 迴圈回傳 `FOUND seq=<n>`：快轉同步本地分支（`git merge --ff-only origin/neon-six-sutras`，經 test_safe_command.py 範本執行），讀序號大於已知值的最新裁決檔與未讀 `msg-*.md`，把序號寫入當前經 progress 的 `last_msg_read`、msg 檔名記入 `read_msgs`，依裁決執行（續跑下一段／返工問題批次／切換下一部經／額度停點待續）。
3. 等待不限時（使用者 2026-12-24 定案）：等待不耗 token，就一直輪循、不用停止；不設上限、不逾時停下、不必等使用者貼備援文字。迴圈只在找到新裁決（`FOUND`）時結束。
4. 未讀到新裁決檔之前，不得處理下一段或下一部經任何批次，不得自行切換經目或分支。
5. 返工裁決：只重做裁決返工清單所列問題句所在批次（批號、檔名不變），逐句依改善指示改進並同批自查同型缺陷；重做後重跑該批自我驗證，progress 該批 status 改 `rework_done`，再次上傳並再次進入等待迴圈。
6. 段末回報（上傳後回報一次）內容：經名與段號、完成／失敗批號、驗證摘要、commit 短碼、額度估計、目前分支＝`neon-six-sutras`、已進入等待裁決（shell 迴圈，60 分鐘為限）。回報末尾加一行「**建議開新對話**」，並附續跑貼上文字：

```
續跑六部小經：先 git fetch origin neon-six-sutras，讀 translation_kb/neon-six-sutras/messages/ 中序號大於當前經 progress-<slug>.json 的 last_msg_read 的最新裁決檔（verdict-*.md）與未讀 msg-*.md，依裁決續跑；工作資料夾停留在 neon-six-sutras，不得切回 main。
```

使用者未開新對話時，在原對話依裁決續跑，不得停滯等待貼文——開新對話只是清上下文的建議，不是續跑的前提。

## 裁決檔內容（Neon 會讀到的格式）

每份裁決檔包含：經名與段驗收結果（過／輕微／不過三級計數）、判決（通過／返工／額度停點部分通過）、返工清單（若有，逐句列明缺陷與改善方法）、下一段或下一部經指示、回饋條款（若有）、「建議開新對話」續跑文字。裁決檔先於組裝推送到本分支——讀到通過裁決即可續跑，組裝上線由法智並行處理，推送核准卡由使用者點按，與 Neon 無關。最後一部經末段通過裁決將指示收尾與後續佇列銜接，依裁決執行，不自行切換。

## 不變的規定

翻譯規格（gemini-retranslation-spec-20261218.md v4.1）、現行回饋十二條（含歸屬零容忍）、各經執行計畫專條、寫入邊界、白名單上傳、額度停點規則（停批邊界；部分上傳後同樣進入等待裁決模式）、不得弱化自有驗證器、不得 push main／force push／merge／pull——全部照啟動指令原規定，本協定只改段末交接方式。

履約查核：本協定自第一部經第 1 段段末起生效；段末回報末尾照舊附履約查核標籤。
