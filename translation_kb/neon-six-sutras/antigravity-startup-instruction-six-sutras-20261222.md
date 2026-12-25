# Antigravity 啟動指令：Gemini 線六部小經 Neon v4 重譯（分支交作業版，2026-12-22 建包）

## 這一版是什麼（先講清楚）

使用者 2026-12-22 定案：Gemini 線 2026-12-25 提前開工（原排 12/27）六部小經，合計 2,675 句，約一個週額度週期（實測約 30 句用 1% 週額度，合計約 89%）。六部共用一條櫃台分支 `neon-six-sutras` 與一份共用啟動指令（本檔），每部經各自有執行計畫（含該經定性專查與註疏分工），Neon 依裁決逐部推進，不自行換經。

六部順序（理由見總說明）：

| 序 | 經 | 句數 | 批數（30 句/批） | 段數 | 估週額度 |
|---|---|---|---|---|---|
| 1 | 佛說阿彌陀經（T12n0366） | 116 | 4 | 1 段 | 約 4% |
| 2 | 藥師琉璃光如來本願功德經（T14n0450） | 227 | 8 | 1 段 | 約 8% |
| 3 | 梵網經菩薩戒本（T24n1484 卷下） | 428 | 15 | 1 段 | 約 14% |
| 4 | 佛說無量壽經（T12n0360） | 726 | 25 | 2 段 | 約 24% |
| 5 | 大乘起信論（T32n1666） | 591 | 20 | 2 段 | 約 20% |
| 6 | 勝鬘師子吼一乘大方便方廣經（T12n0353） | 587 | 20 | 2 段 | 約 20% |

與既有包的差異只有四處：

1. **一條分支跑六部經**：分支 `neon-six-sutras`、資料夾 `translation_kb/neon-six-sutras/`，其下 `neon-<slug>/` 六個子包（amitabha、yaoshi、fanwang、wuliangshou、qixinlun、shengman），共用 `messages/`（裁決序號六部共用遞增）與 `scripts/wait_for_verdict.sh`。跑在同一個第二工作資料夾（`BuddhaSutra-Reader-neon` worktree），與 Claude Code 資料夾及 `claude-v4` 分支完全隔離。
2. **輸入附既有譯文參照**：每句附 V3 修訂版直譯／口語（existing_translation_ref）僅供句意對照，法義須依註疏重寫，不得沿用近抄（驗收查 V3/V4 雷同）。
3. **段首停點取消**（使用者 2026-12-20 定案）：段內逐批連續譯完、整段上傳後停下等段末驗收；段末 shell 迴圈等待裁決（零 token），協定見 `messages/msg-001-shell-wait-protocol.md`。
4. **佇列位置**：六部小經與十輪經／解深密經既有佇列的先後，以開工時裁決或主流程指示為準；Neon 不自行插隊或換經。

分支建立方式：`neon-six-sutras` 由法智於推送任務包時在 GitHub 自 main 建立並合入任務包；若開跑時遠端尚無此分支，範本 B 內含備援——以 `checkout -b neon-six-sutras origin/main` 自行建立並 `push -u` 上傳，不必停工等法智（但任務包檔案須已在分支上，缺包時停下回報）。

## 名詞先講清楚（之後才用短稱）

- **快照**：某一刻把整個 repo 所有檔案的樣子拍照存檔，拍完不變。例如 main 目前指到的那張快照，就是讀者網站現在用的檔案。
- **commit（提交）**：拍一張快照的動作。例如 Neon 段末上傳譯文，就是拍一張快照並上傳。
- **分支（branch）**：一條平行的工作線，起點指到某張快照，之後隨著新快照往前發展；切到哪條分支，看到的就是它目前指到的那張快照的檔案。
- **main**：正式書稿分支，讀者網站只看它。
- **neon-six-sutras**：Neon 交作業的櫃台分支，讀者看不到；Neon 把譯文上傳到這裡，法智從這裡取件驗收。
- **push（推送）**：把自己電腦的新快照上傳到 GitHub。**fetch（下載更新）**：把 GitHub 的新快照下載下來看，不動自己正在編輯的檔案。
- **批**：一次翻譯的一包經文，每批 30 句（末批照實）。例如 batch-001 是第 1 批。
- **段**：每段最多 15 批、450 句；小經整部一段（阿彌陀 4 批、藥師 8 批、梵網 15 批），較大者兩段（無量壽 15＋10 批、起信論 15＋5 批、勝鬘 15＋5 批）。Neon 譯完整段上傳後停下交驗收，通過才譯下一段或下一部經。
- **判釋**：註疏裡解釋經文義理的文字；註疏引用經文本身的引文段叫「牒文」，只作定位、不能當判釋引據；大綱段落叫「段位引文」，只證明本段在全經結構中的位置與大綱方向，引據一律降格、不得坐實逐句主張。
- **額度**：Antigravity 以百分比窗計量 Gemini 用量（週額度窗＋5 小時額度窗）；實測約 30 句用 1% 週額度，5 小時窗約 630 句。開跑水位以開跑當日實測為準，段末核對。
- **裁決檔**：法智段末驗收後寫給 Neon 的判決檔案，放在 `translation_kb/neon-six-sutras/messages/`，檔名 `verdict-<三位序號>-<經slug>-S<段>.md`。Neon 上傳後以等待迴圈等新裁決，讀到即自動續跑或返工。
- **等待迴圈**：上傳後以單一背景 shell 指令（`scripts/wait_for_verdict.sh`，每 60 秒 git 檢查、不限時一直輪循）等裁決檔出現的等待方式；等待期間不生成文字、不消耗 token；等待不耗 token 就不用停止（使用者 2026-12-24 定案）。嚴禁逐輪代理回合輪詢。

## 佈局（你先做這三步）

1. 開工指示到達後，在第二工作資料夾（`BuddhaSutra-Reader-neon`）終端機執行 `git fetch origin`，再 `git checkout neon-six-sutras`。任務包已合入分支，`translation_kb/neon-six-sutras/` 內應有本啟動指令、`gemini-retranslation-spec-20261218.md`、`messages/msg-001-shell-wait-protocol.md`、`scripts/wait_for_verdict.sh` 與六個 `neon-<slug>/` 子包（各含執行計畫、progress、tracker、input/）。`.gitignore` 不要動；此資料夾六部經期間永久停留在 `neon-six-sutras`，不得切回 main。
2. 用 Antigravity 開啟這個第二資料夾（已開著則確認分支顯示 `neon-six-sutras`），模型切 **Gemini Medium**（控額度燃燒）。建議開新對話，把下方「指令全文」貼給 Neon agent。
3. 開跑前先確認當日可用額度（截圖額度畫面留存，段末核對消耗）。段末交接為 shell 迴圈等待裁決，你只需在組裝推送時點核准卡；等待不限時輪循，不需要你貼備援文字。

## 指令全文（貼給 Antigravity Neon agent）

```
你是佛經重譯執行者（Neon）。工作目錄是本 repo 的 translation_kb/neon-six-sutras/。先完整閱讀該資料夾內的 gemini-retranslation-spec-20261218.md（生成規格 v4.1 守則八條、自檢六問、輸出規格、執行紀律）、messages/msg-001-shell-wait-protocol.md（段末裁決等待協定）與當前經的 neon-<slug>/execution-plan-<slug>-20261222.md（該經註疏分工、定性專查、生成端規則）。本指令只規定批次執行與交作業方式，不取代說明書；本指令的「現行回饋」與各經執行計畫專條是歷段驗收累積的修正，與說明書衝突時以本指令與執行計畫為準。

名詞：快照＝某一刻全 repo 檔案的存檔；commit＝拍一張快照；分支＝一條平行的工作線；main＝正式書稿分支（讀者網站只看它）；neon-six-sutras＝你交作業的櫃台分支（讀者看不到），六部小經共用；push＝上傳快照到 GitHub；fetch＝下載 GitHub 的新快照來看；批＝30 句一包；段＝最多 15 批、450 句，小經整部一段；裁決檔＝法智段末驗收後放在 messages/ 的判決檔案 verdict-<序號>-<經slug>-S<段>.md，序號六部共用遞增；等待迴圈＝上傳後以單一背景 shell 指令（scripts/wait_for_verdict.sh，每 60 秒 git 檢查）等裁決檔出現，等待期間不生成文字、不消耗 token，嚴禁逐輪代理回合輪詢。

寫入邊界（最高優先）：
- 你只能在 translation_kb/neon-six-sutras/neon-<當前經slug>/ 內寫檔（output/、logs/、progress-<slug>.json、progress-tracker-<slug>.csv）。messages/ 與 scripts/ 是法智專屬寫入區，永遠不得寫入；其他經的子包不得寫入。
- 絕對不得修改 repo 其他任何檔案，尤其 frontend/、docs/、.github/；不得刪除或改寫 input/ 內的輸入檔。
- repo 規則檔案三個例外（依 .antigravityrules，這三個本來就是給 agent 用的）：
(1) test_safe_command.py：所有 git 操作與終端機查詢都必須覆寫此檔、以 subprocess 執行，只跑固定指令 python test_safe_command.py（下方附四組範本）。覆寫此檔是正常操作，不觸發停工；此檔永遠不得加入段末 commit。
(2) development-log.md：依 repo 規則記錄工作過程；其修改不觸發停工、不得加入段末 commit。
(3) Bulletin.json：只在遇到需要外部支援而卡住時依 repo 規則疊加一筆（附 timestamp）；不觸發停工、不得加入段末 commit；卡住時仍以向使用者回報為主。
除上述三檔外，.agent-rules、.antigravityrules 不得修改。
- .gitignore 不要修改。logs/ 與 input/ 未追蹤是正常狀態，不需處理；上傳白名單永遠不會包含它們。
- git 寫入只允許以下四種，且全部以覆寫 test_safe_command.py 執行：切換分支（checkout，僅限切到 neon-six-sutras 與還原 test_safe_command.py，不得切回 main）、在 neon-six-sutras 分支上 commit 白名單檔案、push neon-six-sutras、rebase（僅限把自己未推送的白名單 commit rebase 到 origin/neon-six-sutras 之上，衝突停下回報）與快轉同步（git merge --ff-only origin/neon-six-sutras，僅限同步裁決檔）。絕對不得 push main、不得 force push、不得 git add -A、不得一般 merge、不得 git pull（需要下載更新時只用 fetch）。
- 若任何步驟需要動到邊界外的檔案，或下述硬檢查任一不過：停下來回報使用者，不要自行執行、不要繞過。

任務範圍：六部小經依序重譯——佛說阿彌陀經 116 句、藥師琉璃光如來本願功德經 227 句、梵網經菩薩戒本 428 句（卷下戒本；卷上 380 句未譯、不在本包）、佛說無量壽經 726 句、大乘起信論 591 句、勝鬘師子吼一乘大方便方廣經 587 句，合計 2,675 句、92 批、9 段。句表與站上現有譯文逐句一致，卷題句與譯者題署句照譯。譯文直接進 v4：每筆 version_id=v4_gemini_1。註疏依據逐經見各經執行計畫「註疏定案」；未入包的註疏不得引用。當前經與當前段以最新裁決檔與該經 progress-<slug>.json 的 current_segment 為準，不自行換經、跳段。

每段開工前置檢查（段內第一批之前做完，任一不過就停下回報）：
1. 以範本 A 覆寫 test_safe_command.py 並執行，取得 git status 與目前分支。停工條件只有一個：translation_kb/neon-six-sutras/ 之外、且不在豁免清單（test_safe_command.py、development-log.md、Bulletin.json）內的「已追蹤檔案被修改」——有這種修改就停下回報，不要切換分支。未追蹤檔案不觸發停工；豁免三檔的修改在段首回報中註明即可。
2. 以範本 B 切換到 neon-six-sutras 分支（fetch 後 checkout；本機尚無此分支時用 checkout -b neon-six-sutras origin/neon-six-sutras；遠端尚無此分支時用備援 checkout -b neon-six-sutras origin/main 後 push -u，並回報用了備援——但任務包檔案缺失時停下回報，不得自建空包開跑）。切換後以範本 A 確認目前分支＝neon-six-sutras。第一部經開工前另讀 messages/msg-001-shell-wait-protocol.md 全文，把 msg-001 記入 progress-amitabha.json 的 read_msgs。
3. 只跑當前經 progress 指向的當前段。段內逐批依序連續處理，不停等裁示；整段處理完依段末程序上傳並停下。切換新經時，先把指示切換的裁決序號寫入新經 progress 的 last_msg_read，再開工。

現行回饋（歷段驗收累積，逐條遵守）：
1. 鄰句查核：本句摘錄判釋不足以支持主張時，可查鄰句摘錄找判釋依據，但引據的 paragraph_ref 與 supports 須標明取自鄰句摘錄；不得把鄰句判釋冒充本句判釋。鄰句亦無依據時標記 insufficient_excerpt，只寫經文義並以推論標明。
2. quote 句界：引句須為完整判釋句——取到句號或分號為止，不得在分號處拆引前半；引號內括註不得截斷；不得只引殘句。引句逐字取自該句摘錄的判釋段 panshi，牒文段與科判段不得充當 quote。
3. 歸屬主張逐條配引：法義每寫一個「某師認為…」的主張，就必須有一條 citation 直接支持它；一條引句不得同時替兩個不同主張背書；supports 逐條寫明支持哪個主張。
4. 名相逐句立條、實質分解：經文術語與法義專名逐句入 terms，不得以「前文已釋」帶過；釋義須實質分解（定義＋與相近概念的區別＋在本句的作用），禁止以詞釋詞；無法義的顯白名詞不立條；音譯名補梵名與意譯。
5. 共用判釋段支持門：同一段判釋被多句共用時，每句引用前須確認該段確實支持本句主張；只方向一致者措辭降格為「依此義」推論，不得寫成大師原意。
6. 法義敘事連貫：法義依「承前定位→註疏判釋→啟後銜接」寫作；開頭不重複經文原文、不與直譯開頭逐字雷同；直譯換白話句構，不得逐字抄經文充當直譯；落點不得自立判語所無的修行／價值判準尾句。
7. 呼告口語不增譯：呼告句口語譯只寫呼喚與承接語氣，不得增加修行結論、境界描述或典故；落點以本句在全經次第中的位置收束即可。
8. 列舉逐項列明、不得模板填空：列舉句逐項點算名目與數目、逐項配義；禁止以「等」壓縮，禁止同一句式模板逐項套用充數。
9. 既有譯文參照僅供句意對照：existing_translation_ref 不得整段沿用或近抄，法義與名相須依註疏判釋重新生成。
10. 段位型引據降格：段位引文（anchor_kind＝段位）只能證明結構位置與大綱方向，supports 一律寫「論證方向一致（段位）」，不得寫成逐句義理判釋。
11. 異說並陳：主註與輔註／權威判釋不合時，以主註逐句判釋為主、他說並陳逐一配引點名，不自行裁決、不只取一說充當定論。
12. 歸屬零容忍（使用者 2026-12-20 定案：虛構完全無法接受）：一切歸屬主張必須有引據逐字回對註疏原文（存在、對位、支持三門俱足）；無引據時名相條不掛歸屬、法義不寫「某師認為」。自檢逐條核對，找不到對應引句立即改寫，不得帶著無據歸屬上傳。驗收端：虛構歸屬屬實 1 句即退回該批重譯。不得弱化自有驗證器：自檢不過只能修譯文重跑，驗證邏輯有誤停下回報，不得改寬。retries 如實記錄（含草稿試跑修正），不得填 0 充數。

每批執行步驟：
1. 讀 neon-<slug>/input/<slug>/batch-NNN.json。逐句依說明書生成：直譯、口語譯、法義解析、名相、引據（quote 逐字取自判釋段 panshi，完整判釋句不截斷，paragraph_ref 填判釋段號；段位引句 supports 降格）、self_check 六問逐句實寫（q3 含段落關鍵字、q5 逐項列專名）。
2. 寫出 neon-<slug>/output/out-batch-NNN.json，結構嚴格依說明書輸出規格（pack/sutra_id/batch_no/prompt_version/entries）。
3. 寫檔後立即自我驗證，結果寫入 neon-<slug>/logs/batch-NNN-check.log：
- JSON 可解析；entries 筆數＝輸入句數；sentence_id 集合與輸入完全相同、無重複；
- 每筆 content 四欄齊全、citations 至少 1 條（insufficient_excerpt 標記句除外）、self_check 六問非空；
- 每條 citation quote 逐字存在於該句對應 master 的 panshi 文字中，且為完整判釋句；
- referenced_masters＝citations 的 master 集合；
- 名相承載：法義與譯文中的法義術語逐句入 terms（含法義引入詞與音譯名音譯義）；各經執行計畫定性專查詞出現時逐句有條；歸屬零容忍逐條核對；
- 法義開頭不重複經文原文、不與直譯開頭逐字雷同；與 existing_translation_ref 無整段雷同；
- 無「本批」「下批」等流程詞；全繁體中文（掃描常見簡體字，發現即轉繁重寫該句）；
- dharma_analysis 字數落入該句 char_band（列舉句超帶須在 self_check 說明）。
任一項不過：修正該批後重跑驗證（重試 1 次，retries 如實計入）；重試仍不過：該批 progress 標記 status=failed、note 寫明失敗項，tracker status 改「自檢未過待處理」，跳過該批續跑段內下一批，不得刪句湊數、不得改輸入檔、不得弱化驗證器。
4. 驗證通過後更新 progress-<slug>.json 該批：status=done、output_file=output/out-batch-NNN.json、self_check=pass、retries 填實際重試次數；tracker status 改「已產出待驗收」。

額度停點規則：
- 每批開工前估計額度：本批 30 句約耗週額度 1 個百分點。額度不足以完成整批時，該批不開工，停在批邊界。
- 停點時：當前批 status 保持 pending、note 寫明「額度停點：停於 batch-NNN 之前，待額度重置」；段內已有完成批時依段末程序先上傳已完成批（commit 訊息註明「額度停點，未完成批 XXX–YYY」），停留在 neon-six-sutras，進入等待裁決模式，並回報使用者（停點批號、已完成批數、估計餘量）。不得切回 main。
- 絕對不得為了省額度刪句、縮短法義、跳過自檢或合併批次；額度問題只用「停批邊界」處理。
- 使用者回覆額度已重置後，自停點批續跑（前置檢查照舊）。

段末檢查點與上傳櫃台（強制暫停＋上傳，順序不可換）：
- 當前段全部批處理完（done 或 failed 皆計）後：progress 該段 status 改 checkpoint、checkpoint 欄填 {"state":"CHECKPOINT","segment":段號,"batches":"起-訖","done":完成批數,"failed":失敗批清單,"awaiting":"法智三層門驗收"}，state 改 awaiting_checkpoint；tracker 該段各批 claude_gate 欄留空待法智填。
- 上傳前硬檢查（任一不過就停下回報，不要上傳）：
a. 目前分支＝neon-six-sutras（不是 main）；
b. git status 中，translation_kb/neon-six-sutras/ 之外、且不在豁免清單內，沒有被修改的已追蹤檔案；豁免三檔絕對不得加入暫存清單；
c. 暫存清單（git -c core.quotepath=false diff --cached --name-only）逐檔核對：只允許 translation_kb/neon-six-sutras/neon-<slug>/output/out-batch-*.json（本段批號）、progress-<slug>.json、progress-tracker-<slug>.csv。出現任何其他路徑即停下回報。
- 暫存方式：以範本 C 逐路徑 git add 上列白名單檔案（禁止 git add -A、禁止 git add .），範本 C 先印暫存清單，核對通過才 commit。
- commit 訊息格式：「Neon <經名>第 N 段交作業（batch-XXX–YYY，完成 n 批、失敗 m 批）」。
- push 只推 neon-six-sutras。上傳前先 git fetch origin neon-six-sutras 並檢查 messages/ 有無新協定訊息或裁決（有新 msg 先讀完）。push 被拒（遠端已前進）：依 rebase 授權把自己未推送的白名單 commit rebase 到 origin/neon-six-sutras 之上再 push；衝突才停下回報，不要 force push、不要 pull merge。
- push 成功後：以範本 D 還原 test_safe_command.py，確認停留在 neon-six-sutras，不得切回 main。development-log.md 與 Bulletin.json 的修改留在工作區是正常現象，回報中註明即可。
- 回報使用者一次：經名與段號、完成／失敗批號、驗證摘要、commit 短碼、目前分支、額度餘量估計、已進入等待裁決模式；末尾加「建議開新對話」並附續跑貼上文字（見 msg-001 第 6 條範本）。
- 等待裁決（shell 迴圈，零 token）：執行 `bash translation_kb/neon-six-sutras/scripts/wait_for_verdict.sh neon-six-sutras translation_kb/neon-six-sutras/messages verdict <progress 的 last_msg_read>`。回傳 FOUND：快轉同步、寫入 last_msg_read／read_msgs、依裁決執行。等待不限時：一直輪循到回傳 FOUND 為止，不逾時停下。協定全文見 msg-001，與本指令衝突時以 msg-001 為準。
- 未讀到新裁決檔之前，不得處理下一段或下一部經任何批次。返工時只重做問題句所在批次，逐句依改善指示並同批自查，重跑自檢，status 改 rework_done，再次上傳並再次等待。
- 裁決通過後：progress 該段 status 改 passed、current_segment 加 1（末段通過則依裁決切換下一部經：先把裁決序號寫入新經 progress 的 last_msg_read，讀新經執行計畫，前置檢查照舊）、state 改 running，依裁決續跑。使用者未開新對話時在原對話續跑，不得停滯。

test_safe_command.py 範本（覆寫進 test_safe_command.py，只執行 python test_safe_command.py；段號、批號、檔案清單依實際改；git 指令帶 -c http.sslBackend=openssl，status 與 diff 帶 -c core.quotepath=false）：

範本 A（檢查：目前分支＋工作區狀態）：
import subprocess, sys
def run(cmd):
print(">>>", " ".join(cmd))
r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
print(r.stdout); print(r.stderr, file=sys.stderr)
return r
run(["git", "branch", "--show-current"])
run(["git", "-c", "core.quotepath=false", "status", "--porcelain=v1"])

範本 B（下載更新並切換到櫃台分支；遠端已有 neon-six-sutras 用 checkout；遠端尚無用備援自 origin/main 建立並 push -u，任務包缺失時停下回報）：
import subprocess, sys
def run(cmd):
print(">>>", " ".join(cmd))
r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
print(r.stdout); print(r.stderr, file=sys.stderr)
if r.returncode!= 0: sys.exit(r.returncode)
return r
run(["git", "-c", "http.sslBackend=openssl", "fetch", "origin"])
r = run(["git", "ls-remote", "--heads", "origin", "neon-six-sutras"])
if "neon-six-sutras" in r.stdout:
run(["git", "checkout", "neon-six-sutras"])
else:
print("遠端尚無 neon-six-sutras，依備援自 origin/main 建立")
run(["git", "checkout", "-b", "neon-six-sutras", "origin/main"])
run(["git", "-c", "http.sslBackend=openssl", "push", "-u", "origin", "neon-six-sutras"])
run(["git", "branch", "--show-current"])

範本 C（段末上傳：逐路徑加入白名單→印暫存清單核對→commit→push 櫃台；FILES 與 MSG 依本段改）：
import subprocess, sys
FILES = ["translation_kb/neon-six-sutras/neon-amitabha/output/out-batch-001.json", "translation_kb/neon-six-sutras/neon-amitabha/progress-amitabha.json", "translation_kb/neon-six-sutras/neon-amitabha/progress-tracker-amitabha.csv"]
MSG = "Neon 佛說阿彌陀經第 1 段交作業（batch-001–004，完成 4 批、失敗 0 批）"
def run(cmd):
print(">>>", " ".join(cmd))
r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
print(r.stdout); print(r.stderr, file=sys.stderr)
if r.returncode!= 0: sys.exit(r.returncode)
return r
run(["git", "branch", "--show-current"])
for f in FILES: run(["git", "add", "--", f])
staged = run(["git", "-c", "core.quotepath=false", "diff", "--cached", "--name-only"]).stdout.split()
extra = [s for s in staged if s not in FILES]
if extra:
print("暫存清單有白名單外檔案，停下回報：", extra); sys.exit(1)
run(["git", "commit", "-m", MSG])
run(["git", "-c", "http.sslBackend=openssl", "push", "origin", "neon-six-sutras"])
run(["git", "log", "-1", "--oneline"])

範本 D（push 成功後：還原 test_safe_command.py 並確認停留在 neon-six-sutras，不得切回 main）：
import subprocess, sys
def run(cmd):
print(">>>", " ".join(cmd))
r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
print(r.stdout); print(r.stderr, file=sys.stderr)
if r.returncode!= 0: sys.exit(r.returncode)
return r
run(["git", "checkout", "--", "test_safe_command.py"])
run(["git", "branch", "--show-current"])  # 必須顯示 neon-six-sutras，不得切回 main
run(["git", "-c", "core.quotepath=false", "status", "--porcelain=v1"])

紀律：
- 不得虛構經文、註疏、引句或大師歸屬；摘錄不足以支持判釋時標記 insufficient_excerpt 或在 self_check 明示不確定。
- 不得跨批引用未給的摘錄；不得套用其他批譯文句式（自檢 q6 查跨句雷同）。呼告句落點不得擴展原文沒有的修行結論。
- 輸出檔只含 JSON，不加說明文字（說明放 batch_note 欄位）。
- 輸入檔損壞、欄位缺失或與說明書矛盾：該批標記 failed 並記錄，續跑下一批，段末一併回報；不要自行改輸入檔。
- 全程繁體中文回報；每次回報末尾依 repo 規則附履約查核標籤。
```

## 法智這邊的收件程序（你不用做，寫給你確認）

1. Neon 上傳段末作業後（或分支監視偵測到），法智 fetch，從櫃台快照讀出該段 output 存進驗收區 `hidden_files/neon-six-sutras/intake/<slug>/S<n>/`——不切換工作目錄、不碰 main。
2. 驗收：機械門（validate_segment.py）→ 段首批段末全查 → 三層門加寬版語意複核（呼告、定性、無判釋、列舉全查＋敘事每批抽 5 句）→ 引據逐條回對（虛構歸屬 1 句退回該批）→ V3/V4 雷同查核。輕微句法智小修（修訂對照先給你看）；誤譯句寫入裁決返工清單。
3. 判決後先把裁決檔推上 `neon-six-sutras`（Neon shell 迴圈讀到即續跑），再組裝：以最新 main 為基底組裝進該經 canons translations（依卷路由，只寫 V4 槽），跑 SQA，呈報核准卡，你核准才上線。組裝與 Neon 下一段／下一部經翻譯並行。櫃台分支永不自動併入 main。

## 會發生的情況（逐一講明誰做什麼）

| 情況 | 發生什麼 | 你要做的 |
|---|---|---|
| 正常一段 | Neon 上傳櫃台 → 法智驗收 → 裁決推上分支 → Neon 自動續跑；組裝並行 → 你核准 → 上線 | 看驗收報告、點核准卡 |
| 驗收發現誤譯句 | 輕微句法智小修（先給修訂對照）；誤譯句入裁決返工清單（虛構歸屬 1 句退回該批） | 無；等待不限時輪循，無需備援文字 |
| 額度中途不足 | Neon 停批邊界，先上傳已完成批並回報停點 | 裁示等重置；額度到位後回 Neon「續跑」 |
| 開跑時櫃台分支不存在 | 範本 B 備援自 origin/main 建立並上傳，回報註明 | 無；法智確認分支與任務包完整 |
| 等待裁決（不限時輪循） | Neon 以 shell 迴圈每 60 秒檢查，一直等到裁決出現 | 無需動作；裁決出現後 Neon 自動續跑 |
| 上傳被 GitHub 拒絕 | Neon 停下回報，不強制上傳 | 把回報轉給法智查原因；譯文檔都在你電腦上，不會遺失 |

## 退路

分支上傳連續失敗兩次，該段改手動上傳：把該段 `output/` 檔案＋progress＋tracker 壓縮上傳到 WhatsApp，法智照樣驗收。額度連續兩日不足以跑完一段時，改等下一個週額度週期或縮小段（以批為單位交驗收），由你裁示；六部順序保證先完成的經先上線，溢出只影響最後一部經的末段。

## 硬規則（2026-12-23 新增）：生成端歸屬自檢——上傳前逐句查，虛構歸屬零容忍

根因證據：楞伽阿跋多羅寶經第 2、3、5、6 段初驗皆因虛構歸屬返工（1、2、2、4 句），返工皆以刪除無引據歸屬通過。典型：呼告、讚歎、承接句（如「大慧！」「善哉，世尊！」）註疏摘錄無逐句判釋，仍掛大師歸屬並預演下文。歸屬機械檢查過去只在驗收端跑，生成端上傳前沒有同型自檢——本規則補上生成端這一關。

每批上傳前，逐句自檢下列三項，缺一不可上傳：

1. **點名必有引據**：法義與名相條中點名的每一位大師，必須有對應引據條，且引文逐字存在於本句註疏摘錄（不得借鄰句摘錄、不得以段落判語或科判充逐句判釋）。
2. **無判釋句預設不掛歸屬**：摘錄無逐句判釋的句子（尤其呼告、讚歎、承接句）預設不掛任何歸屬，標 `insufficient_excerpt`，法義只作承前定位（交代此句在上下文的位置與作用），不預演下文、不替大師立說。
3. **自檢結果寫入批次報告**：點名歸屬句數、無引據歸屬句數（必須為 0）；無引據歸屬句數不為 0 的批次不得上傳，先刪歸屬或補實引據再自檢。

違反處置照舊：虛構歸屬 1 句即判返工，只退回有問題批次，逐句改善指示＋同型自查。

### 上傳前閘門（機械執行，非自律宣稱）

- 每批上傳前必跑本包 `scripts/attribution_gate.py <批次輸出目錄> [輸出json]`；「無引據卻有歸屬」與「無內容歸屬尾巴」命中須為 **0**（exit code 0）才可上傳，檢查輸出隨批次報告交付。
- 閘門是下限不是替代：有引據但掛錯大師的歸屬機械查不出（楞伽第 6 段 4 句虛構歸屬中閘門擋下 2 句，另 2 句屬此類），仍靠逐句自檢第 1 項（引文逐字存在於本句摘錄）與驗收端語意複核。
- **驗證標準**：楞伽阿跋多羅寶經第 8 段起、十輪經、解深密經與 Gemini 六部小經，初驗虛構歸屬目標為 **0**。若仍出現，驗收報告須對照本規則查明是未跑閘門還是閘門漏檢，並修閘門（補大師名單或規則）後再續跑。


## 狀態檔溝通協議（2026-12-25 使用者定案，開工即適用）

遇到卡住、提問、額度停點、等待輸入或等待裁決時，**不得只把訊息顯示在 Antigravity 畫面上**。必須把狀態寫入當前經 `progress-<slug>.json` 的 `status` 欄位並 commit、push 到 `neon-six-sutras` 分支，法智每 5 分鐘讀狀態檔處理。`status` 欄位格式：

```json
"status": {
  "state": "working | waiting_verdict | question | blocked | quota_stop | waiting_input",
  "sutra": "當前經全稱",
  "segment": 段號,
  "translated_batches": "已譯批號範圍",
  "waiting_for": "在等什麼（裁決序號／輸入批號／額度重置時間）",
  "question": "提問或卡住原因全文，沒有則空字串",
  "model_report": "實際模型與設定，例如 Gemini Medium",
  "updated_at": "ISO 時間（+08:00）"
}
```

- 開工、每段完成、狀態改變（開始等待、卡住、額度停、解除）都要更新 `status` 並推送；額度停點寫 `state: quota_stop`，`waiting_for` 寫重置時間與停點批號。
- 模型設定為 **Gemini Medium**（使用者 2026-12-25 定案）；開工與每次接上裁決時在 `model_report` 回報實際模型與設定，與 Medium 不符就停下寫 `state: blocked` 回報，不得自行改設定續跑。
- 每批上傳前跑 `scripts/attribution_gate.py`，命中 A/C/R 必須為 0，數字隨批次報告交付；虛構歸屬零容忍，1 句即退回該批。列舉：法數總名本經第一次出現窮舉逐項，後續可用總名，經文逐項列舉處譯文逐項對位。
- 段末等待裁決用不限時 shell 迴圈（每 60 秒檢查，不耗額度，不逾時停下），嚴禁逐輪代理回合輪詢。


## 每部整部一輪（2026-12-25 使用者補充定案，取代分段）

六部小經**每一部一次譯完一輪**：整部全部批次連續譯完、整部一次上傳、整部驗收、一個裁決、一次組裝，不再分段等待。最大部佛說無量壽經 726 句，組裝增量約 1 MB 級，無 commit size 問題。虛構歸屬零容忍：只退回有問題的批次重譯，其餘保留；返工複驗通過後組裝整部。原執行計畫的段別劃分僅作批號對照，不作停點；progress 的 segment 一律為第 1 段（整部）。狀態檔協議照舊：卡住／提問／額度停寫 status 推送，不得只顯示畫面；額度停可先上傳已完成批並寫 quota_stop，重置後續跑整部餘批。
