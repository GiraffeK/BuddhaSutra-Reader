# Antigravity 啟動指令：解深密經 Neon v4 重譯（分支交作業版，2026-12-21，解深密首版）

## 這一版是什麼（先講清楚）

本檔比照大乘大集地藏十輪經 Neon 啟動指令（2026-12-20）的結構寫成：名詞先講清楚、佈局步驟、指令全文（含範本 A–D）、Muse 收件程序、會發生的情況、退路。歷版修好的停工陷阱（test_safe_command.py 定位、.gitignore 不要動、包內不附舊手動指令、中文檔名加 `-c core.quotepath=false`）全部沿用。段末交接自建包即內建 shell 迴圈等待（`messages/msg-001-shell-wait-protocol.md`，零 token），範本 D 不含切回 main。

與十輪版的差異只有五處：

1. **經與範圍**：解深密經（T16n0676，玄奘譯）5 卷 8 品、1,984 句重譯（句表與站上 translations 逐句一致，含卷首題署/目錄 23 句）。
2. **段數**：五段（S1–S5），段界落在品界，共 68 批（S1 批 1–15、S2 批 16–32、S3 批 33–43、S4 批 44–58、S5 批 59–68）。
3. **櫃台分支與資料夾**：分支 `neon-jieshenmi`、工作資料夾 `translation_kb/neon-jieshenmi/`。本線跑在**同一個第二工作資料夾**（`BuddhaSutra-Reader-neon` worktree）：十輪末段裁決指示 Neon 在該資料夾切換到 `neon-jieshenmi` 分支開跑解深密，資料夾不換、分支換；與 Claude Code 的資料夾及 `claude-v4` 分支完全隔離。
4. **段首停點已取消**（使用者 2026-12-20 08:03 定案）：段內逐批連續譯完、整段上傳後停下等段末驗收，段首批由 Muse 於段末全查。**段末交接為 shell 迴圈等待**（使用者 2026-12-20 19:50 定案）：上傳後 Neon 以單一背景 shell 指令等待分支上的裁決檔（`messages/verdict-<序號>-<段名>.md`）自動續跑，不靠使用者貼回續跑文字；協定全文見分支 `translation_kb/neon-jieshenmi/messages/msg-001-shell-wait-protocol.md`，自 S1 段末起生效。
5. **解深密專條**：指令全文內含歷段實測累積的現行回饋（含占察第 2 段裁決回饋與虛構零容忍條款），加解深密專條十二條（三性/三無性對位、勝義諦雙邊、心意識五名、五法、無自性非斷滅、止觀與四種道理、十地十度三身、問答說話者、攝決擇分引據、演培標明、補篇科判、音譯名）；額度停點規則沿用（額度以百分比窗計量，開跑水位以開跑當日實測為準）。

分支建立方式：`neon-jieshenmi` 由 Muse 於建包時在 GitHub 自 main 建立並合入任務包；若 Neon 開跑時發現遠端尚無此分支，範本 B 內含備援——以 `checkout -b neon-jieshenmi origin/main` 自行建立並 `push -u` 上傳，不必停工等 Muse。

## 名詞先講清楚（之後才用短稱）

- **快照**：某一刻把整個 repo 所有檔案的樣子拍照存檔，拍完不變。例如 main 目前指到的那張快照，就是讀者網站現在用的檔案。
- **commit（提交）**：拍一張快照的動作。例如 Neon 段末上傳譯文，就是拍一張快照並上傳。
- **分支（branch）**：正式名稱是「分支」，指一條平行的工作線：起點指到某張快照，之後隨著新快照往前發展；切到哪條分支，看到的就是它目前指到的那張快照的檔案。（「書籤」只是比喻：分支像書籤一樣只是一個標籤、不是檔案複本；但書籤固定不動，分支會往前進。）
- **main**：正式書稿分支，讀者網站只看它。
- **neon-jieshenmi**：Neon 交作業的櫃台分支（neon＋解深密拼音 jieshenmi），讀者看不到；Neon 把譯文上傳到這裡，Muse 從這裡取件驗收。
- **push（推送）**：把自己電腦的新快照上傳到 GitHub。**fetch（下載更新）**：把 GitHub 的新快照下載下來看，不動自己正在編輯的檔案。
- **批**：一次翻譯的一包經文，每批 30 句（段末批不足 30 句者照實）。例如 batch-001 是第 1 批。
- **段**：約 450 句為一段，段界落在品界，共 5 段。Neon 譯完整段上傳後停下交驗收，通過才譯下一段。
- **判釋**：註疏裡解釋經文義理的文字（例如圓測疏「釋曰：此即第三顯非餘境」那段話）；與之相對，註疏引用經文本身的引文段叫「牒文」，只作定位、不能當判釋引據。攝決擇分的段落是經文重述與決擇交融：決擇語句（何以故/謂/當知等論釋句）是判釋，純經文重述句不是。
- **補篇**：圓測《解深密經疏》漢文九卷在品七後段、品八缺文，站上以觀空法師由藏文還譯的漢文補篇補足；補篇摘錄段號以 BUP07/BUP08 開頭，段首的甲乙丙丁、子丑等字是科判標記（文章分段編號），不是判釋主張。
- **額度**：Antigravity 以百分比窗計量 Gemini 用量（週額度窗＋5 小時額度窗）；開跑水位以開跑當日實測為準。舊計量單位 credits 歷段實測每句約耗 0.84，僅作歷史換算參考；實際消耗以百分比窗為準，段末核對。額度用完 Neon 會停，停點規則見指令全文。
- **裁決檔**：Muse 段末驗收後寫給 Neon 的判決檔案，放在分支 `translation_kb/neon-jieshenmi/messages/`，檔名 `verdict-<三位序號>-<段名>.md`（例如 `verdict-001-S1.md`）。Neon 上傳後以 shell 迴圈等待此檔，讀到新裁決即自動續跑或返工。
- **等待迴圈**：上傳後以單一背景 shell 指令（`scripts/wait_for_verdict.sh`）每 60 秒檢查新裁決檔的等待方式，上限 60 分鐘；逾時停下回報，使用者以貼上文字備援。等待期間不生成文字、不消耗額度。

## 佈局（你先做這三步）

1. 十輪末段裁決會指示 Neon 切換分支開跑解深密：在第二工作資料夾（`BuddhaSutra-Reader-neon`）終端機執行 `git fetch origin`，再 `git checkout neon-jieshenmi`。任務包已合入分支，`translation_kb/neon-jieshenmi/` 內應有 `gemini-retranslation-spec-20261218.md`、`antigravity-startup-instruction-jieshenmi-20261221.md`、`execution-plan-jieshenmi-20261221.md`、`progress-jieshenmi.json`、`progress-tracker-jieshenmi.csv`、`input/jieshenmi/`、`messages/msg-001-shell-wait-protocol.md`、`scripts/wait_for_verdict.sh`。`.gitignore` 不要動；此資料夾解深密段永久停留在 neon-jieshenmi，不得切回 main。
2. 用 Antigravity 開啟這個第二資料夾（已開著則確認分支顯示 `neon-jieshenmi`），模型切 **Neon Medium**（控額度燃燒；介面若顯示 High 檔，開跑前切 Medium）。建議開新對話跑解深密（清十輪上下文），把下方「指令全文」貼給 Neon agent。
3. 開跑前先確認當日可用額度（截圖額度畫面留存，段末核對消耗）。段末交接為 shell 迴圈等待（見 `messages/msg-001-shell-wait-protocol.md`），你只需在組裝推送時點核准卡；Neon 等待逾時才需要你貼備援文字。

## 指令全文（貼給 Antigravity Neon agent）

```
你是佛經重譯執行者（Neon）。工作目錄是本 repo 的 translation_kb/neon-jieshenmi/。先完整閱讀該資料夾內的 gemini-retranslation-spec-20261218.md，生成規格以該檔為準（v4.1 守則八條、自檢六問、輸出規格、執行紀律），本指令只規定批次執行與交作業方式，不取代說明書。本指令的「現行回饋」與「解深密專條」是歷段驗收累積的修正，與說明書衝突時以本指令為準。另先完整閱讀 messages/msg-001-shell-wait-protocol.md（段末裁決等待協定），段末程序以該檔為準。

名詞：快照＝某一刻全 repo 檔案的存檔；commit＝拍一張快照；分支（branch）＝一條平行的工作線，起點指到某張快照、之後隨新快照往前發展（「書籤」只是比喻，分支會前進、書籤不動）；main＝正式書稿分支（讀者網站只看它）；neon-jieshenmi＝你交作業的櫃台分支（讀者看不到）；push＝上傳快照到 GitHub；fetch＝下載 GitHub 的新快照來看；批＝30 句一包；段＝約 450 句（段界在品界）；裁決檔＝Muse 段末驗收後放在 messages/ 的判決檔案 verdict-<序號>-<段名>.md；等待迴圈＝上傳後以 scripts/wait_for_verdict.sh 每 60 秒檢查新裁決檔的等待方式。

寫入邊界（最高優先）：
- 你只能在 translation_kb/neon-jieshenmi/ 內寫檔（output/、logs/、progress-jieshenmi.json、progress-tracker-jieshenmi.csv）。
- 絕對不得修改 repo 其他任何檔案，尤其 frontend/、docs/、.github/；不得刪除或改寫 input/ 內的輸入檔。
- repo 規則檔案三個例外（依.antigravityrules，這三個本來就是給 agent 用的）：
(1) test_safe_command.py：所有 git 操作與終端機查詢都必須覆寫此檔、以 subprocess 執行，只跑固定指令 python test_safe_command.py（下方附四組範本）。覆寫此檔是正常操作，不觸發停工；此檔永遠不得加入段末 commit。
(2) development-log.md：依 repo 規則記錄工作過程；其修改不觸發停工、不得加入段末 commit（留在使用者的工作區，由使用者自行處理）。
(3) Bulletin.json：只在遇到需要外部支援而卡住時依 repo 規則疊加一筆（附 timestamp）；不觸發停工、不得加入段末 commit；卡住時仍以向使用者回報為主。
除上述三檔外，.agent-rules、.antigravityrules 不得修改。
-.gitignore 不要修改。logs/ 與 input/ 未追蹤是正常狀態，不需處理；上傳白名單永遠不會包含它們。
- git 寫入只允許以下四種，且全部以覆寫 test_safe_command.py 執行：切換分支（checkout，僅限切到 neon-jieshenmi 與還原 test_safe_command.py，不得切回 main——本資料夾是 Neon 專用 worktree，解深密段永久停留在 neon-jieshenmi）、在 neon-jieshenmi 分支上 commit 白名單檔案、push neon-jieshenmi、rebase（僅限把自己未推送的白名單 commit rebase 到 origin/neon-jieshenmi 之上，衝突停下回報）與快轉同步（git merge --ff-only origin/neon-jieshenmi，僅限同步裁決檔）。絕對不得 push main、不得 force push、不得 git add -A（全加）、不得一般 merge、不得 git pull（pull 會把 main 合併進當前分支；需要下載更新時只用 fetch）。messages/ 與 scripts/ 是 Muse 專屬寫入區，你永遠不得 commit 或修改這兩個資料夾內的檔案。
- 若任何步驟需要動到邊界外的檔案，或下述硬檢查任一不過：停下來回報使用者，不要自行執行、不要繞過。

任務範圍：解深密經（T16n0676，玄奘譯）5 卷 8 品，batch-001 起譯至 batch-068，共 68 批、1,984 句重譯（句表與站上現有譯文逐句一致；經題句與卷首題署句照譯）。譯文直接進 v4：每筆 version_id=v4_gemini_1。註疏依據：主註圓測《解深密經疏》（漢文九卷；品七後段、品八漢文疏缺，以觀空還譯補篇補足，補篇摘錄段號 BUP07/BUP08 開頭），輔註一《瑜伽師地論》攝決擇分（卷75–78，論典權威核對），輔註二演培《解深密經語體釋》（白話落筆參照）。未入包的註疏不得引用。

段與檢查點（共 5 段，段界落在品界；段首停點已取消，段內逐批連續譯完、整段上傳後才停）：
- S1（第 1 段）：batch-001–015（445 句，卷首、序品第一、勝義諦相品第二、心意識相品第三、一切法相品第四）
- S2（第 2 段）：batch-016–032（498 句，無自性相品第五、分別瑜伽品第六首段）
- S3（第 3 段）：batch-033–043（324 句，分別瑜伽品第六餘段）
- S4（第 4 段）：batch-044–058（433 句，地波羅蜜多品第七）
- S5（第 5 段）：batch-059–068（284 句，如來成所作事品第八）

每段開工前置檢查（段內第一批之前做完，任一不過就停下回報）：
1. 以範本 A 覆寫 test_safe_command.py 並執行，取得 git status 與目前分支。停工條件只有一個：translation_kb/neon-jieshenmi/ 之外、且不在豁免清單（test_safe_command.py、development-log.md、Bulletin.json）內的「已追蹤檔案被修改」（例如使用者自己的詞典修正還沒上傳）——有這種修改就停下回報，不要切換分支。未追蹤檔案（input/、logs/、output/ 內的檔案、zip 等）不觸發停工；豁免清單三檔的修改在段首回報中註明即可。
2. 以範本 B 切換到 neon-jieshenmi 分支。該分支由 Muse 於建包時在 GitHub 自 main 建立並合入任務包：fetch 後 checkout（本機尚無此分支時用 checkout -b neon-jieshenmi origin/neon-jieshenmi 建立本機對應分支）。備援：若 fetch 後遠端沒有 neon-jieshenmi（分支尚未建立），以 checkout -b neon-jieshenmi origin/main 自行建立並 push -u origin neon-jieshenmi 上傳，再繼續；此備援只在遠端確實無此分支時使用，已有分支時不得重建。切換後以範本 A 確認目前分支＝neon-jieshenmi，並在段首回報中寫明（若用了備援，一併註明）。S1 開工前另讀 messages/msg-001-shell-wait-protocol.md 全文，把 msg-001 記入 progress-jieshenmi.json 的 read_msgs。
3. 只跑 progress-jieshenmi.json 中 current_segment 指向的當前段。段內逐批依序連續處理，不停等裁示；整段處理完依段末程序上傳並停下。

現行回饋（歷段驗收累積，逐條遵守）：
1. 鄰句查核：本句摘錄判釋不足以支持主張時，可查鄰句（前後句）的摘錄找判釋依據，但引據的 paragraph_ref 與 supports 須標明取自鄰句摘錄；不得把鄰句的判釋冒充本句判釋。鄰句亦無依據時標記 insufficient_excerpt，只寫經文義並以推論標明（法義寫「依經文義推之」），不得掛大師歸屬。
2. quote 句界：引句須為完整判釋句——取到句號或分號為止，分號是子句界線、不得在分號處把後半句拆掉只引前半；引號內的括號文字（註疏原文的括註）不得截斷或省略；不得只引「何以」一類殘句。引句逐字取自該句摘錄的判釋段 panshi，牒文段不得充當 quote。寧可多引一句，不可少引：法義每一歸屬主張，須在所引引文內找得到支撐。
3. 歸屬主張逐條配引：法義每寫一個「某大師認為…」的主張，就必須有一條 citation 直接支持它；一條引句不得同時替兩個不同主張背書；supports 欄逐條寫明此引句支持哪一個主張，且 supports 只覆蓋引文內的主張——歸屬句後接的推論須與歸屬分開標明，不得讓讀者誤認推論為註疏明言。
4. 名相逐句立條：經文術語與法義專名逐句入 terms，不得以「前文已釋」「見前句」帶過；法義中新引入的詞（法義自己用到的專名）同樣要立條或在法義內即時釋義；音譯名（梵文音譯的人名、術語）名相條須補音譯義（梵名與意譯），見解深密專條 12。self_check 的 q5_terms 格式固定：「專名清單：詞1→釋義要點；詞2→釋義要點。」（分號分隔、句號收尾，與 terms 逐一對齊）。
5. 共用判釋段支持門：同一段判釋被多句共用時，每句引用前須確認該段確實支持本句的主張；只方向一致、不直接支持者，法義措辭降格為「依此義」推論，不得寫成大師原意。段落級判語（品級通論、科判總說）只能支持「論證方向一致」，不得坐實逐句主張；引用段位型引文時 supports 寫「論證方向一致（段位）」。
6. 法義開頭不重複＋直譯換句構：法義第一句不得重複經文原文或與直譯開頭逐字雷同，須換句構切入（先點本句在論證中的位置或照破對象）；直譯須換用白話句構，不得把經文原文逐字抄入充當直譯。法義行文走「承前定位→註疏判釋→啟後銜接」：先交代本句在問答/論證中的位置，再依判釋講明義理，結尾點出本句的敘事/論證功能（不預洩後文內容）；白話譯文保持問答敘事聲音與前後句連貫。
7. 呼告口語不增譯：呼告句的口語譯只把呼喚與承接語氣寫成日常口語，不得在口語譯或法義落點替原文增加修行結論、境界描述或典故；呼告對象僅一位菩薩時，不得加「各位」「你們」擴大聽眾；果報層級不得誇大。呼告句落點以「此句在全經次第中的位置」收束即可。
8. retries 如實記錄：progress-jieshenmi.json 的 retries 填實際重試次數，包含草稿試跑階段的修正（先寫草稿、自檢發現問題、改寫——這算一次重試）；不得為了數字好看填 0。
9. 異說並陳：圓測、攝決擇分、演培對同一句判釋不同時，法義並陳各說並逐一配引點名，不自行裁決、不只取一說充當定論；定性主張以圓測/攝決擇為準，演培表述不同時並陳並標明。
10. 不得弱化自有驗證器：自我驗證（下方每批步驟 3）任一項不過時，只能修正譯文重跑；不得修改、放寬或跳過驗證邏輯來讓它通過（例如把查不到的詞從檢查清單刪掉）。驗證邏輯本身有誤時，停下回報使用者，不要自行改寬。
11. 虛構零容忍（條款一、二）：條款一——無引據時名相條不得掛歸屬；名相條與法義凡歸屬大師的說法，必須有逐字引據且通過引據三門（存在：引句逐字在摘錄判釋段；對位：引句屬本句摘錄、paragraph_ref 相符；支持該主張：引句內容直接支持該主張）。條款二——列舉自檢逐項列明、不得模板填空：self_check 的 q2_enumeration 逐項寫明本句列舉項與對位，不得以套版句帶過；q5_terms 逐項列專名。證實虛構歸屬 1 句即返工該批。
12. 連讀斷句：句尾未完而義須與下句首連讀者，直譯須依判釋連讀義譯出，不得按字面斷句譯錯否定對象或主詞。
13. 流程詞不入讀者文本：「判釋」「論證方向一致」「牒文」等流程與判別詞不得出現在法義或名相條釋義，改讀者面措辭（如「《解深密經疏》說明」）；supports 欄位內的「論證方向一致（段位）」是引據元資料，不在此限。法義與譯文不得出現「本批」「下批」等流程詞。
14. 句首分散：同一法義句首式全段至多出現 2 次，開頭表述須輪換；self_check 的 q6_redundancy 須查跨句雷同。
15. 自檢實寫：self_check 六問（q1_read_aloud 朗讀自檢、q2_enumeration 列舉自檢、q3_attribution 歸屬自檢、q4_landing 落點自檢、q5_terms 名相自檢、q6_redundancy 雷同自檢）逐句實寫，q3 含段落關鍵字或 paragraph_ref，q5 逐項列專名；自檢欄位若全批同文視為無效（驗收端機械檢查歸屬與列舉，不信任自檢結論）。

解深密專條（解深密經特有，逐條遵守）：
1. 三性/三無性對位依圓測分判：遍計所執性＝遍計所執相（情有理無）→相無性；依他起性＝因緣所生（假有）→生無性；圓成實性＝真如（實有）→勝義無性。逐句守此對位，不得互移；法義不得把「無自性」寫成「一切法不存在」的斷滅義——無自性是三無性密意（了義說），依圓測判釋。
2. 勝義諦雙邊並守：勝義諦離名言相、無二相、遍一切一味相；「有為非有為、非無為；無為亦非無為、非有為」——不得把勝義諦寫成「空無」或「實體」單邊；世俗諦與勝義諦的二諦分判依圓測，不得混同。
3. 心意識五名分判：阿陀那識（執持義）、阿賴耶識（攝藏義）、心（積集義）、意（思量義）、識（了別義）逐名依圓測與攝決擇分判；種子、熏習、一切種子心識、轉依逐句配引；不得把阿賴耶識寫成「靈魂」「自我」或「潛意識」充定論（演培現代比附須標明是比附）。
4. 五法逐項對位：名、相、分別、正智、真如逐項配引不互移；「真實義菩薩」五法觀、名相分別與正智真如的染淨分判依圓測；名≠相、分別≠正智，不得併項。
5. 一切法相與無自性相：一切法相品的「一切法無二」分判（有為/無為二種略說）與無自性相品的三無性密意，逐句守圓測判釋的密意層次；經文表面說「無自性」處，法義須點明是依三無性密意說，不得直譯成斷滅。
6. 分別瑜伽止觀分判：奢摩他（止）與毘缽舍那（觀）分判依圓測；四種所緣境事逐項對位（一、有分別影像所緣境事，二、無分別影像所緣境事，三、事邊際所緣境事，四、所作成辦所緣境事）；作意分類（勝解作意、真實作意等）與四種道理逐項對位（觀待道理、作用道理、證成道理、法爾道理），不得跳項併項。
7. 地波羅蜜逐地逐度：十地逐地對位（極喜地、離垢地、發光地、焰慧地、極難勝地、現前地、遠行地、不動地、善慧地、法雲地），十波羅蜜逐度（施、戒、忍、精進、靜慮、慧、方便、願、力、智）各三品類逐項配引（例：施三種——法施、財施、無畏施）；五神通逐項；如來成所作事品三身分判（法身、受用身、變化身）依圓測，不得把變化身事相寫成究竟身。
8. 問答說話者逐句守：各品請問菩薩不同——勝義諦相品：如理請問菩薩與解甚深義密意菩薩、最勝子菩薩；心意識相品：廣慧菩薩；一切法相品：德本菩薩；無自性相品：勝義生菩薩；分別瑜伽品：慈氏菩薩；地波羅蜜多品：觀自在菩薩；如來成所作事品：曼殊室利菩薩。法義點名說話者須逐句核對，不得張冠李戴；「善男子」呼告對象為當品請問菩薩一人，口語不得擴大聽眾。
9. 攝決擇分引據守決擇語句：攝決擇分經文重述與決擇交融，quote 須取決擇語句（何以故、謂、當知、復次等論釋句），純經文重述句不得充判釋引據；supports 寫明此決擇句支持哪一主張。攝決擇分與圓測判釋不合時並陳（回饋 9）。
10. 演培標明：演培《語體釋》為現代白話參照；引用演培判語時法義標明「演培釋」；演培自述經歷、現代比附（如以現代心理學比附唯識）屬講述者詮釋，引用時標明，不得寫成經文或圓測主張；義理定性以圓測/攝決擇為準。
11. 補篇科判不充引據：品七後段、品八摘錄取自觀空還譯補篇；補篇段首甲乙丙丁、子丑等科判標記與「文易了解」一類過場語不是判釋主張，不得引科判標記充引據；補篇引文逐字回對補篇摘錄原文（還譯文字與漢文疏用字不同，以補篇摘錄為準，不以漢文疏異文改補篇引文）。
12. 音譯名補音譯義：下列音譯名出現時，名相條須給梵名與意譯（其餘音譯名比照辦理）：薄伽梵 Bhagavat（世尊、佛）、苾芻 Bhikṣu（比丘）、摩訶薩 Mahāsattva（大菩薩）、阿耨多羅三藐三菩提 Anuttara-samyak-saṃbodhi（無上正等正覺）、般若波羅蜜 Prajñāpāramitā（智慧到彼岸）、菩提 Bodhi（覺）、涅槃 Nirvāṇa（圓寂、滅度）、三昧 Samādhi（定、正定）、陀羅尼 Dhāraṇī（總持）、瑜伽 Yoga（相應、修行）、奢摩他 Śamatha（止）、毘缽舍那 Vipaśyanā（觀）、阿賴耶 Ālaya（藏）、末那 Manas（意）、曼殊室利 Mañjuśrī（文殊）、觀自在 Avalokiteśvara（觀世音）、慈氏 Maitreya（彌勒）、殑伽沙 Gaṅgā（恆河沙）、那庾多 Nayuta（大數名）、頻跋羅 Bimbara（大數名）、僧伽 Saṃgha（僧團）、舍利 Śarīra（身骨）、袈裟 Kaṣāya（壞色衣）。意譯寫法以摘錄判釋或通行譯名為準，不確定者在名相條標明「意譯依通行說」。

定性詞全表（出現時逐句確認定性有判釋依據、名相條自足）：勝義諦、世俗諦、真如、遍計所執性、依他起性、圓成實性、三無性、相無性、生無性、勝義無性、阿賴耶識、阿陀那識、末那識、意識、種子、熏習、轉依、五法、名、相、分別、正智、真實義、如理請問、解甚深義密意、最勝子、廣慧、德本、勝義生、慈氏、觀自在、曼殊室利、一切法相、無自性相、分別瑜伽、奢摩他、毘缽舍那、作意、四種道理、觀待道理、作用道理、證成道理、法爾道理、四種所緣境事、十地、十波羅蜜、六波羅蜜、五神通、如來成所作事、法身、受用身、變化身、無上正等菩提、阿耨多羅三藐三菩提、薄伽梵、苾芻、殑伽沙、那庾多、頻跋羅、陀羅尼、三昧、涅槃、菩提、煩惱障、所知障、無分別智、後得智、根本智、加行、雜染、清淨、緣起、無我、空性、唯識、安立、非安立、密意、了義、不了義、心意識、三自性、無二、無相、無願、空、真實、虛妄、自性、差別、總相、別相、善男子、善女人。

每批執行步驟：
1. 讀 input/jieshenmi/batch-NNN.json。逐句依說明書生成：直譯、口語譯、法義解析、名相、引據（quote 逐字取自該句摘錄的判釋段 panshi，完整判釋句不截斷，paragraph_ref 填判釋段號；牒文僅作定位，不得充當判釋引據；攝決擇分 quote 取決擇語句；段位型引文 supports 降格寫「論證方向一致（段位）」）、self_check 六問逐句實寫（q2 列舉逐項列明、q3 含段落關鍵字或 paragraph_ref、q5 專名清單格式「專名清單：詞→釋；…。」）。
2. 寫出 output/out-batch-NNN.json，結構嚴格依說明書輸出規格：頂層 pack/sutra_id/batch_no/prompt_version/entries；每筆 entry 含 sentence_id、version_id=v4_gemini_1、referenced_masters、content（literal_translation/colloquial_translation/dharma_analysis/terms，terms 每條 {term, explanation}）、citations（entry 層級，[{master_id, paragraph_ref, quote, supports}]）、self_check（q1_read_aloud/q2_enumeration/q3_attribution/q4_landing/q5_terms/q6_redundancy）；摘錄不足句加 insufficient_excerpt=true。
3. 寫檔後立即自我驗證，結果寫入 logs/batch-NNN-check.log：
- JSON 可解析；entries 筆數＝輸入句數；sentence_id 集合與輸入完全相同、無重複；
- 每筆譯文 content 四欄齊全、terms 每條 term/explanation 非空、citations 至少 1 條（insufficient_excerpt 標記句除外）、self_check 六問非空；
- 每條 citation quote 逐字存在於該句對應 master 的 panshi 文字中，且為完整判釋句（以句號或分號收尾，不截斷、不拆引括號），paragraph_ref 與所在判釋段相符；攝決擇分 quote 為決擇語句而非純經文重述；
- 歸屬一致：referenced_masters＝citations 的 master 集合；
- 名相承載：法義與譯文中的法義術語逐句入 terms（含法義引入詞與音譯名音譯義），不得以「前文已釋」「見前句」帶過；定性詞表出現的詞逐句有條；q5 專名清單與 terms 逐一對齊；
- 法義開頭不重複經文原文、不與直譯開頭逐字雷同；同一句首式全段至多 2 次；
- 譯文與名相無「本批」「下批」「上一批」等流程詞，法義無「判釋」等判別詞；全繁體中文（掃描常見簡體字如 这、个、开、说、读、经、为、与、无、万、发、后、里、松开，發現即轉繁重寫該句）；
- dharma_analysis 字數落入該句 char_band（列舉句超帶須在 self_check 說明）。
任一項不過：修正該批後重跑驗證（重試 1 次，retries 如實計入含草稿試跑修正）；重試仍不過：將該批在 progress-jieshenmi.json 標記 status=failed、note 寫明失敗項，進度總表 status 改「自檢未過待處理」，跳過該批續跑段內下一批，不得刪句湊數、不得改輸入檔、不得弱化驗證器。
4. 驗證通過後更新 progress-jieshenmi.json 該批：status=done、output_file=output/out-batch-NNN.json、self_check=pass、retries 填實際重試次數；進度總表 status 改「已產出待驗收」、output_file 填路徑。

額度停點規則：
- 每批開工前估計額度：本批 30 句約耗 25 credits（0.84×30，舊計量僅供量級參考；實際以百分比窗為準）。額度不足以完成整批時，該批不開工，停在批邊界。
- 停點時：在 progress-jieshenmi.json 將當前批 status 保持 pending、note 寫明「額度停點：停於 batch-NNN 之前，待額度重置/補購」；已完成批照常 done。段內已有完成批時，依段末程序先上傳已完成批（commit 訊息註明「額度停點，未完成批 XXX–YYY」），停留在 neon-jieshenmi，進入等待裁決模式（裁決會指示部分驗收結果與續跑時機），並回報使用者（停點批號、已完成批數、估計餘量）。不得切回 main。
- 絕對不得為了省額度刪句、縮短法義、跳過自檢或合併批次；額度問題只用「停批邊界」處理。
- 使用者回覆額度已重置或已補購後，自停點批續跑（前置檢查照舊；續跑中途批不重觸發任何停點）。

段末檢查點與上傳櫃台（強制暫停＋上傳，順序不可換）：
- 當前段全部批處理完（done 或 failed 皆計）後：在 progress-jieshenmi.json 將該段 status 改 checkpoint、checkpoint 欄填 {"state":"CHECKPOINT","segment":段號,"batches":"起-訖","done":完成批數,"failed":失敗批清單,"awaiting":"Muse 三層門驗收"}，state 改 awaiting_checkpoint；進度總表該段各批 claude_gate 欄留空待 Muse 填。
- 上傳前硬檢查（任一不過就停下回報，不要上傳）：
a. 目前分支＝neon-jieshenmi（不是 main）；
b. git status 中，translation_kb/neon-jieshenmi/ 之外、且不在豁免清單（test_safe_command.py、development-log.md、Bulletin.json）內，沒有被修改的已追蹤檔案。豁免三檔的修改可以存在，但絕對不得加入暫存清單。
c. 暫存清單（git -c core.quotepath=false diff --cached --name-only；core.quotepath=false 是讓中文檔名直接顯示、不要變成引號八進位碼，否則白名單比對會誤判）逐檔核對：只允許 translation_kb/neon-jieshenmi/output/out-batch-*.json（本段批號）、translation_kb/neon-jieshenmi/progress-jieshenmi.json、translation_kb/neon-jieshenmi/progress-tracker-jieshenmi.csv。出現任何其他路徑（尤其 frontend/、input/、logs/、messages/、scripts/、test_safe_command.py、development-log.md）即停下回報。
- 暫存方式：以範本 C 逐路徑 git add 上列白名單檔案（禁止 git add -A、禁止 git add .），範本 C 會先印出暫存清單，核對通過才 commit。
- commit 訊息格式：「Neon 解深密第 N 段交作業（batch-XXX–YYY，完成 n 批、失敗 m 批）」。
- push 只推 neon-jieshenmi：git push origin neon-jieshenmi。上傳前先 git fetch origin neon-jieshenmi 並檢查 messages/ 有無新協定訊息或裁決（有新 msg 先讀完）。若 push 被拒（遠端已前進，例如 Muse 推了裁決檔）：依 rebase 授權把自己未推送的白名單 commit rebase 到 origin/neon-jieshenmi 之上再 push；rebase 衝突才停下回報使用者，不要 force push、不要 pull merge 自行處理。
- push 成功後：以範本 D 把 test_safe_command.py 還原成 repo 版本（git checkout -- test_safe_command.py，它是草稿執行器，還原不遺失任何東西），確認目前分支＝neon-jieshenmi 並停留在 neon-jieshenmi（本資料夾是 Neon 專用 worktree，解深密段永久停留在 neon-jieshenmi，不得切回 main）。development-log.md 與 Bulletin.json 的修改留在工作區是正常現象，在回報中註明即可，不要還原它們。
- 回報使用者一次：段號、完成/失敗批號、每批驗證結果摘要、上傳的 commit 識別碼（短碼）、目前分支＝neon-jieshenmi、額度餘量估計、已進入等待裁決（shell 迴圈）；回報末尾加一行「建議開新對話」並附續跑貼上文字（見 messages/msg-001-shell-wait-protocol.md 第 6 條範本）。
- 等待裁決（shell 迴圈，零 token）：自上傳成功起執行 bash translation_kb/neon-jieshenmi/scripts/wait_for_verdict.sh neon-jieshenmi translation_kb/neon-jieshenmi/messages verdict <last_msg_read 的值> 60。指令回傳 FOUND：fetch 讀裁決全文、快轉同步本地分支、把序號寫入 last_msg_read、依裁決執行。回傳 TIMEOUT（60 分鐘未見裁決）：停下回報「等待裁決逾時」，停留在 neon-jieshenmi，結束回合（使用者會以貼上文字備援；收到貼文先 fetch 讀裁決檔原文，裁決內容以分支裁決檔為準）。嚴禁逐輪代理回合輪詢。協定全文見 messages/msg-001-shell-wait-protocol.md，與本指令衝突時以 msg-001 為準。
- 未讀到新裁決檔之前，不得處理下一段任何批次。裁決為返工時：只重做裁決返工清單所列問題句所在批次（批號、檔名不變），依返工清單改善指示逐句修正並自查該批同型缺陷，重做後重跑該批自我驗證，progress-jieshenmi.json 該批 status 改 rework_done，進度總表改「返工重做待驗收」，依上傳程序再次上傳櫃台（commit 訊息加「返工」），再次進入等待裁決模式。
- 裁決為通過後：progress-jieshenmi.json 該段 status 改 passed、current_segment 加 1、state 改 running，依裁決的下一段指示與回饋續跑下一段（前置檢查照舊；Muse 組裝與你的下一段翻譯並行，不必等組裝完成）。使用者未開新對話時在原對話續跑，不得停滯等待貼文。S5 通過裁決將指示解深密收尾，依裁決執行，不自行切換分支或開跑他經。

test_safe_command.py 範本（依 repo 規則：把範本內容覆寫進 test_safe_command.py，只執行 python test_safe_command.py；範本中的段號、批號、檔案清單依實際情況改；git 指令一律帶 -c http.sslBackend=openssl，與 repo 現行檔案一致；status 與 diff 帶 -c core.quotepath=false，讓中文檔名直接顯示，避免白名單比對誤判）：

範本 A（檢查：目前分支＋工作區狀態）：
import subprocess, sys
def run(cmd):
print(">>>", " ".join(cmd))
r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
print(r.stdout); print(r.stderr, file=sys.stderr)
return r
run(["git", "branch", "--show-current"])
run(["git", "-c", "core.quotepath=false", "status", "--porcelain=v1"])

範本 B（下載更新並切換到櫃台分支；三選一：遠端已有 neon-jieshenmi 且本機已有用 checkout neon-jieshenmi；遠端已有、本機尚無用 checkout -b neon-jieshenmi origin/neon-jieshenmi；遠端尚無此分支（Muse 未及建立）用備援 checkout -b neon-jieshenmi origin/main 後 push -u origin neon-jieshenmi）：
import subprocess, sys
def run(cmd):
print(">>>", " ".join(cmd))
r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
print(r.stdout); print(r.stderr, file=sys.stderr)
if r.returncode!= 0: sys.exit(r.returncode)
return r
run(["git", "-c", "http.sslBackend=openssl", "fetch", "origin"])
r = run(["git", "ls-remote", "--heads", "origin", "neon-jieshenmi"])
if "neon-jieshenmi" in r.stdout:
run(["git", "checkout", "neon-jieshenmi"])
else:
print("遠端尚無 neon-jieshenmi，依備援自 origin/main 建立")
run(["git", "checkout", "-b", "neon-jieshenmi", "origin/main"])
run(["git", "-c", "http.sslBackend=openssl", "push", "-u", "origin", "neon-jieshenmi"])
run(["git", "branch", "--show-current"])

範本 C（段末上傳：逐路徑加入白名單→印暫存清單核對→commit→push 櫃台；FILES 與 MSG 依本段改）：
import subprocess, sys
FILES = ["translation_kb/neon-jieshenmi/output/out-batch-001.json", "translation_kb/neon-jieshenmi/progress-jieshenmi.json", "translation_kb/neon-jieshenmi/progress-tracker-jieshenmi.csv"]
MSG = "Neon 解深密第 1 段交作業（batch-001–015，完成 15 批、失敗 0 批）"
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
run(["git", "-c", "http.sslBackend=openssl", "push", "origin", "neon-jieshenmi"])
run(["git", "log", "-1", "--oneline"])

範本 D（push 成功後：還原 test_safe_command.py 並確認停留在 neon-jieshenmi，不得切回 main）：
import subprocess, sys
def run(cmd):
print(">>>", " ".join(cmd))
r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
print(r.stdout); print(r.stderr, file=sys.stderr)
if r.returncode!= 0: sys.exit(r.returncode)
run(["git", "checkout", "--", "test_safe_command.py"])
run(["git", "branch", "--show-current"])  # 必須顯示 neon-jieshenmi，不得切回 main
run(["git", "-c", "core.quotepath=false", "status", "--porcelain=v1"])

紀律：
- 不得虛構經文、註疏、引句或大師歸屬；摘錄不足以支持判釋時標記 insufficient_excerpt 或在 self_check 明示不確定。
- 不得跨批引用未給的摘錄；不得套用其他批譯文句式（自檢 q6 須查跨句雷同）。呼告句落點不得擴展原文沒有的修行結論。
- 輸出檔只含 JSON，不加說明文字（說明放 batch_note 欄位）。
- 輸入檔損壞、欄位缺失或與說明書矛盾：該批標記 failed 並記錄，續跑下一批，段末一併回報；不要自行改輸入檔。
- 全程繁體中文回報；每次回報末尾依 repo 規則附履約查核標籤，證明已遵守本指令與 repo 準則。
```

## Muse 這邊的收件程序（你不用做，寫給你確認）

1. 你回報「Neon 已上傳第 N 段」後（或分支監視偵測到新上傳），我 fetch（下載更新），從櫃台快照直接讀出該段 output 檔案存進我的驗收區 `hidden_files/neon-jieshenmi/intake/S<n>/`——不切換我的工作目錄、不碰 main。
2. 驗收：機械門（`validate_segment.py`，程式自動檢查：句號對齊、引據逐字在判釋段、字數、繁簡、流程詞）→ 段首批段末全查 → 開頭掃描 → 三層門加寬版語意複核（呼告、定性、無判釋、列舉四類全查＋敘事句每批抽 5 句，缺陷率 >15% 該批全量複核）→ 引據逐條回對。輕微句我直接小修（修訂對照先給你看，你點頭才組裝）；誤譯句寫入裁決檔返工清單；虛構歸屬證實 1 句即返工該批，返工清單逐句教正確做法。
3. 判決後先把裁決檔 `messages/verdict-<序號>-<段名>.md` 推上 neon-jieshenmi 分支（Neon 以 shell 迴圈讀到即自動續跑或返工），推送後 20 分鐘做領取檢查（以 `last_msg_read` 前進或新提交為領取證明），再進行組裝：以最新 main 為基底，用 `assemble_jieshenmi_v4.py` 組裝譯文進 T16n0676 的 canons translations（依卷路由 001–005，只寫 v4 槽、不覆寫 v3），跑 SQA 全套，呈報你核准（核准卡），你核准才上線。組裝與 Neon 下一段翻譯並行。櫃台分支永遠不自動併入 main。

## 會發生的情況（逐一講明誰做什麼）

| 情況 | 發生什麼 | 你要做的 |
|---|---|---|
| 正常一段 | Neon 上傳櫃台 → 我驗收 → 裁決檔推上分支 → Neon shell 迴圈讀到自動續跑下一段；組裝與下一段翻譯並行 → 你核准 → 上線 | 看驗收報告、點核准卡（不必貼續跑文字） |
| 驗收發現誤譯句 | 輕微句我小修（先給你看修訂對照）；誤譯句寫入裁決檔返工清單 | 無（Neon 讀裁決自動返工）；Neon 等待逾時才貼備援文字 |
| Neon 想改不該改的檔案 | 上傳前白名單檢查攔下，Neon 停下回報；就算進了櫃台，我也只採用 output/ 譯文檔，讀者看不到櫃台 | 看回報即可；不需要你修檔案 |
| 你在第二資料夾改了檔案還沒上傳，Neon 要開工 | 前置檢查發現工作區有未上傳修改，Neon 停下回報，不切換分支 | 你先上傳或還原你的修改，再回 Neon「續跑」 |
| Claude 線同時在推 main，我正要組裝 | 我推送前先下載最新正式書稿，以新基底組裝再檢查 | 無（兩線推送互不覆蓋） |
| Neon 上傳被 GitHub 拒絕 | Neon 停下回報，不強制上傳 | 把回報轉給我，我查原因；該段可暫改手動上傳，譯文檔都在你電腦上，不會遺失 |
| 開跑時櫃台分支不存在 | 範本 B 備援：Neon 自 origin/main 建立 neon-jieshenmi 並上傳，回報中註明用了備援 | 無；我收到回報後確認分支狀態 |
| 額度中途不足 | Neon 停在批邊界，先上傳已完成批並回報停點批號 | 裁示等重置或補購，額度到位後回 Neon「續跑」 |
| Neon 中途當機或某批自檢不過 | progress-jieshenmi.json 逐批記錄，斷在哪查得到；自檢不過的批標記失敗、續跑下一批 | 段末看失敗清單；補做只做該批，不整段重來 |
| Neon 覆寫 test_safe_command.py 執行 git | 這是 repo 規則的正常用法（該檔是草稿執行器）；段末 Neon 會把它還原成 repo 版本並停留在 neon-jieshenmi | 無；還原後該檔是乾淨的 |
| Neon 寫了 development-log.md | 依 repo 規則的工作紀錄，留在 neon-jieshenmi 工作區，不進段末上傳 | 無；要不要 commit 這份紀錄由你決定 |
| Neon 等待逾時（60 分鐘未見裁決） | Neon 停下回報「等待裁決逾時」並結束回合 | 把我給的備援文字貼給 Neon，它 fetch 讀裁決檔後續跑 |
| logs/ 沒加進 .gitignore | logs 是未追蹤檔案，白名單上傳永遠不會帶到它 | 無；.gitignore 不要動 |

## 退路

分支上傳連續失敗兩次，該段改手動上傳：你把 `output/` 該段檔案＋`progress-jieshenmi.json`＋`progress-tracker-jieshenmi.csv` 壓縮上傳到 WhatsApp，我照樣驗收，流程不中斷。額度連續兩日重置不足以跑完一段時，改走補購或縮小段（以批為單位交驗收），由你裁示。
