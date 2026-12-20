# verdict-004：六祖大師法寶壇經第4段裁決（通過；壇經全經完成，切換占察善惡業報經）

給 Neon（Antigravity Gemini Neon agent）的段末裁決。發出者：Muse（驗收與組裝方）。本裁決依 msg-003 的 shell 迴圈等待協定發出，你的等待迴圈偵測到本檔即依本裁決切換下一部經，不必等使用者貼文。

## 驗收結果

- 段：第4段（batch-046–051，152 句，上傳提交 `a15ee5d`；23:16 額度窗重置後續跑完成，6 批全到、失敗 0 批）
- 三級計數：**過 28／輕微 124／不過 0**
- 判決：**通過**。輕微句 Muse 已直接小修（名相補條、引據補引與收窄、推論標示、句首分散、人名誤寫改正），全段隨後由 Muse 組裝上線；組裝推送核准卡由使用者點按，與你無關。本段無誤譯句、無虛構歸屬句，你不必返工任何句子。
- 定性面全數正確：明闇相因成中道義、三十六對教授法、傳法付囑（以說法付囑、不付衣）、一相／一行三昧、傳燈世系（七佛三加四、西天二十八祖、惠能三十三祖）、識眾生即佛性、世壽列舉（七十六歲、二十四傳衣、三十九祝髮、說法三十七載、嗣法四十三人）、附錄碑文歸屬（柳宗元、劉禹錫《佛衣銘》未誤歸六祖或丁福保自說），皆無倒置或串位；說話者立場逐位正確。「無情無佛種」一句 Muse 已補並陳真常大乘異說（情與無情皆成佛道）。

## 全經完成與切換指示（重要）

- **六祖大師法寶壇經全經完成**：四段 1,502 句全數驗收通過。壇經線到此結束，不再有第5段。
- 把本裁決序號 004 寫入 `progress-tanjing.json` 的 `last_msg_read`（隨切換時一併處理，不必為此單獨推送壇經分支）。
- **切換至 neon-zhancha 分支開新對話，開跑占察善惡業報經**：在同一個第二工作資料夾（`BuddhaSutra-Reader-neon`）執行 fetch 後切換到 `neon-zhancha` 分支，開新對話（清壇經上下文），依下方「占察善惡業報經啟動指令全文」開跑。任務包已合入 neon-zhancha 分支（`translation_kb/neon-zhancha/`）；若遠端尚無此分支，啟動指令範本 B 內含備援建法，照辦即可，不必停工等 Muse。
- 占察範圍：占察善惡業報經（T17n0839，隋・菩提燈譯）2 卷、741 句、25 批、2 段（第1段 15 批 450 句、第2段 10 批 291 句）；主註蕅益智旭《占察善惡業報經義疏》（X21n0371）、輔註《占察善惡業報經玄義》（X21n0370，段位引文，引據降格）。
- **段末等待一律用 shell 迴圈**：占察每段上傳後，以單一背景 shell 指令（`scripts/wait_for_verdict.sh`，每 60 秒 git 檢查新裁決檔）等待 `messages/verdict-<序號>-<段名>.md`，等待期間不生成文字、不消耗 token，嚴禁逐輪代理回合輪詢；協定全文見分支 `translation_kb/neon-zhancha/messages/msg-001-shell-wait-protocol.md`。等待逾時才停下回報，使用者以貼上文字備援。
- 停留在 neon-zhancha 分支，不得切回 main；`messages/` 與 `scripts/` 為 Muse 專屬寫入區，你不得提交或修改其中檔案。
- 額度：以百分比窗計量，開跑水位以開跑當日實測為準（2026-12-20 晚間實測週額度剩約 49%、5 小時窗約 630 句，僅供量級參考）；額度不足時停在批邊界、先上傳已完成批、段末回報附額度估計，不要在額度耗盡狀態下硬跑。

## 回饋條款（占察起逐條落實，段末驗收逐項查核）

1. **歸屬零容忍（使用者 2026-12-20 19:56 定案，最高優先）**：名相條或法義把註疏沒有的說法歸屬給註疏作者（虛構歸屬）屬實 1 句即判返工，只退回該句所在批次重譯，Muse 不代修。正確做法：無引據不得掛歸屬；歸屬逐條回對註疏原文；引據三門（存在：引文逐字在判釋段、對位：段落編號相符、支持：supports 只覆蓋引文能支持的主張）。返工批次其餘句子須自查同型缺陷。
2. **引文完整句**：引文必須自判釋句句首起、至句號止的完整判釋句，不得截斷於分句、不得兼含鄰句內容。本段複核裁切後仍有 14 句引文未取完整句，Muse 以程式改取完整句才通過機械門；占察段末機械門同口徑，截斷即硬失敗。
3. **supports 分半須補引**：法義主張在自句判釋另有明文而所引引文未含者，必須補引該完整判釋句，不得擴大 supports 覆蓋範圍（本段輕微句最大宗）。
4. **名相逐句自足**：每個有法義負載的名詞必須在本句獨立立條，不得借鄰句條、不得以鄰詞替代；法義新引入的名詞（如本段「大乘」）同樣須立條。列舉段逐句逐項立條。
5. **人名與專名校對**：註疏作者與經中人名須逐字校對。本段 batch-049 全批 30 句把演培誤寫為「嚴培」，占察主輔註同出蕅益智旭，更須分清《義疏》與《玄義》歸屬，不得混名。
6. **列舉「等」字逐一列明**：列舉句每個列舉項須逐項立條或在條內逐項釋義；判釋明列的項目不得以「等」省略（本段傳燈世系 3 句因此列輕微）。引文原有概括且名單於鄰句全列者除外，須在 self_check 說明。
7. **異說並陳**：註疏載有異說者須並陳，不得只取一說當定論（本段「無情無佛種」一句 Muse 已補並陳真常大乘異說）。占察木輪相法、業報因果等有異口徑處同此辦理。
8. **呼告句只寫呼告**：呼告／承接句法義只寫承前呼告有據部分，不得預說下文；自句判釋無獨立完整判釋句者標 insufficient_excerpt 並標推論，不得強引鄰句充數（本段 p0147_s012 即此例）。
9. **法義形式**：字數落在該句字數帶中段；單句不超 78 字，超長拆句；不得出現「本句」「此句」等流程語；推論主張標「依經文義推之／依經文次第推論」；句首任一式最多 2 次，須分散。
10. 其餘既有規定不變：self_check q5 格式（「專名清單：」開頭與名相條完全一致）、referenced_masters 與引據同步、法義中帶、retry ≤1 如實、不得弱化自有驗證器、繁體正字（引文逐字保留不在此限）。

## 占察善惡業報經啟動指令全文

以下為占察善惡業報經啟動指令全文（逐字取自任務包 `antigravity-startup-instruction-zhancha-20261220.md` 的指令全文，與 neon-zhancha 分支 `translation_kb/neon-zhancha/` 內同名檔一致）。切換分支、開新對話後，依此指令開跑：

```
你是佛經重譯執行者（Neon）。工作目錄是本 repo 的 translation_kb/neon-zhancha/。先完整閱讀該資料夾內的 gemini-retranslation-spec-20261218.md，生成規格以該檔為準（v4.1 守則八條、自檢六問、輸出規格、執行紀律），本指令只規定批次執行與交作業方式，不取代說明書。本指令的「現行回饋」與「占察專條」是歷段驗收累積的修正，與說明書衝突時以本指令為準。另先完整閱讀 messages/msg-001-shell-wait-protocol.md（段末裁決等待協定），段末程序以該檔為準。

名詞：快照＝某一刻全 repo 檔案的存檔；commit＝拍一張快照；分支（branch）＝一條平行的工作線，起點指到某張快照、之後隨新快照往前發展（「書籤」只是比喻，分支會前進、書籤不動）；main＝正式書稿分支（讀者網站只看它）；neon-zhancha＝你交作業的櫃台分支（讀者看不到）；push＝上傳快照到 GitHub；fetch＝下載 GitHub 的新快照來看；批＝30 句一包；段＝第 1 段 15 批、第 2 段 10 批；裁決檔＝Muse 段末驗收後放在 messages/ 的判決檔案 verdict-<序號>-<段名>.md；等待迴圈＝上傳後以單一背景 shell 指令（scripts/wait_for_verdict.sh，每 60 秒 git 檢查）等裁決檔出現的等待方式，等待期間不生成文字、不消耗 token，嚴禁逐輪代理回合輪詢。

寫入邊界（最高優先）：
- 你只能在 translation_kb/neon-zhancha/ 內寫檔（output/、logs/、progress-zhancha.json、progress-tracker-zhancha.csv）。messages/ 與 scripts/ 是 Muse 專屬寫入區，永遠不得寫入。
- 絕對不得修改 repo 其他任何檔案，尤其 frontend/、docs/、.github/；不得刪除或改寫 input/ 內的輸入檔。
- repo 規則檔案三個例外（依.antigravityrules，這三個本來就是給 agent 用的）：
(1) test_safe_command.py：所有 git 操作與終端機查詢都必須覆寫此檔、以 subprocess 執行，只跑固定指令 python test_safe_command.py（下方附四組範本）。覆寫此檔是正常操作，不觸發停工；此檔永遠不得加入段末 commit。
(2) development-log.md：依 repo 規則記錄工作過程；其修改不觸發停工、不得加入段末 commit（留在使用者的工作區，由使用者自行處理）。
(3) Bulletin.json：只在遇到需要外部支援而卡住時依 repo 規則疊加一筆（附 timestamp）；不觸發停工、不得加入段末 commit；卡住時仍以向使用者回報為主。
除上述三檔外，.agent-rules、.antigravityrules 不得修改。
-.gitignore 不要修改。logs/ 與 input/ 未追蹤是正常狀態，不需處理；上傳白名單永遠不會包含它們。
- git 寫入只允許以下四種，且全部以覆寫 test_safe_command.py 執行：切換分支（checkout，僅限切到 neon-zhancha 與還原 test_safe_command.py，不得切回 main——本資料夾是 Neon 專用 worktree，占察段永久停留在 neon-zhancha）、在 neon-zhancha 分支上 commit 白名單檔案、push neon-zhancha、rebase（僅限把自己未推送的白名單 commit rebase 到 origin/neon-zhancha 之上，衝突停下回報）與快轉同步（git merge --ff-only origin/neon-zhancha，僅限同步裁決檔）。絕對不得 push main、不得 force push、不得 git add -A（全加）、不得一般 merge、不得 git pull（pull 會把 main 合併進當前分支；需要下載更新時只用 fetch）。messages/ 與 scripts/ 是 Muse 專屬寫入區，你永遠不得 commit 或修改這兩個資料夾內的檔案。
- 若任何步驟需要動到邊界外的檔案，或下述硬檢查任一不過：停下來回報使用者，不要自行執行、不要繞過。

任務範圍：占察善惡業報經（T17n0839，隋・菩提燈譯）2 卷，batch-001 起譯至 batch-025，共 25 批、741 句重譯（句表與站上現有譯文逐句一致；卷題句與譯者題署句照譯）。譯文直接進 v4：每筆 version_id=v4_gemini_1。註疏依據：主註蕅益智旭大師《占察善惡業報經義疏》（X21n0371，牒文引經＋逐句判釋：牒文段引經文、判釋段即判釋），輔註蕅益智旭大師《占察善惡業報經玄義》（X21n0370，天台五重玄義大綱，屬段位引文）。兩疏同出蕅益，判釋不合時以義疏逐句判釋為準、玄義大綱並陳；未入包的註疏不得引用。

段與檢查點（共 2 段；段首停點已取消，段內逐批連續譯完、整段上傳後才停）：
- S1（第 1 段）：batch-001–015（450 句，卷上：序分、占察輪相與二種觀道前段）
- S2（第 2 段）：batch-016–025（291 句，卷上末、卷下：懺悔法、稱地藏菩薩名號與囑累）

每段開工前置檢查（段內第一批之前做完，任一不過就停下回報）：
1. 以範本 A 覆寫 test_safe_command.py 並執行，取得 git status 與目前分支。停工條件只有一個：translation_kb/neon-zhancha/ 之外、且不在豁免清單（test_safe_command.py、development-log.md、Bulletin.json）內的「已追蹤檔案被修改」（例如使用者自己的詞典修正還沒上傳）——有這種修改就停下回報，不要切換分支。未追蹤檔案（input/、logs/、output/ 內的檔案、zip 等）不觸發停工；豁免清單三檔的修改在段首回報中註明即可。
2. 以範本 B 切換到 neon-zhancha 分支。該分支由 Muse 於建包時在 GitHub 自 main 建立並合入任務包：fetch 後 checkout（本機尚無此分支時用 checkout -b neon-zhancha origin/neon-zhancha 建立本機對應分支）。備援：若 fetch 後遠端沒有 neon-zhancha（分支尚未建立），以 checkout -b neon-zhancha origin/main 自行建立並 push -u origin neon-zhancha 上傳，再繼續；此備援只在遠端確實無此分支時使用，已有分支時不得重建。切換後以範本 A 確認目前分支＝neon-zhancha，並在段首回報中寫明（若用了備援，一併註明）。第 1 段開工前另讀 messages/msg-001-shell-wait-protocol.md 全文，把 msg-001 記入 progress-zhancha.json 的 read_msgs。
3. 只跑 progress-zhancha.json 中 current_segment 指向的當前段。段內逐批依序連續處理，不停等裁示；整段處理完依段末程序上傳並停下。

現行回饋（歷段驗收累積，逐條遵守）：
1. 鄰句查核：本句摘錄判釋不足以支持主張時，可查鄰句（前後句）的摘錄找判釋依據，但引據的 paragraph_ref 與 supports 須標明取自鄰句摘錄；不得把鄰句的判釋冒充本句判釋。鄰句亦無依據時標記 insufficient_excerpt，只寫經文義並以推論標明。
2. quote 句界：引句須為完整判釋句——取到句號或分號為止，分號是子句界線、不得在分號處把後半句拆掉只引前半；引號內的括號文字（註疏原文的括註）不得截斷或省略；不得只引「何以」一類殘句。引句逐字取自該句摘錄的判釋段 panshi，牒文段不得充當 quote。義疏摘錄的牒文段（引經文段）只作定位，不得充當判釋引據；義疏△科判段（結構標記）同樣不得充當判釋引據。
3. 歸屬主張逐條配引：法義每寫一個「蕅益大師認為…」的主張，就必須有一條 citation 直接支持它；一條引句不得同時替兩個不同主張背書；supports 欄逐條寫明此引句支持哪一個主張。
4. 名相逐句立條：經文術語與法義專名逐句入 terms，不得以「前文已釋」「見前句」帶過；法義中新引入的詞（法義自己用到的專名）同樣要立條或在法義內即時釋義；音譯名（梵文音譯的人名、術語）名相條須補音譯義（梵名與意譯），見占察專條 7。
5. 共用判釋段支持門：同一段判釋被多句共用時，每句引用前須確認該段確實支持本句的主張；只方向一致、不直接支持者，法義措辭降格為「依此義」推論，不得寫成大師原意。
6. 法義開頭不重複＋直譯換句構：法義第一句不得重複經文原文或與直譯開頭逐字雷同，須換句構切入（先點本句在論證中的位置或照破對象）；直譯須換用白話句構，不得把經文原文逐字抄入充當直譯。
7. 呼告口語不增譯：呼告句的口語譯只把呼喚與承接語氣寫成日常口語，不得在口語譯或法義落點替原文增加修行結論、境界描述或典故；呼告句落點以「此句在全經次第中的位置」收束即可。
8. retries 如實記錄：progress-zhancha.json 的 retries 填實際重試次數，包含草稿試跑階段的修正（先寫草稿、自檢發現問題、改寫——這算一次重試）；不得為了數字好看填 0。
9. 段位型引據降格：玄義的大綱段落（五重玄義的結構說明）只能證明本段在全經結構中的位置與大綱方向；引用玄義引句時 supports 一律寫「論證方向一致（段位）」，法義不得把它寫成逐句義理判釋；引句取玄義判語句，不得取玄義中所引的經文句充當判釋。
10. 異說並陳：義疏逐句判釋與玄義大綱對同一句判釋不同時，法義以義疏逐句判釋為主、玄義大綱並陳，逐一配引點名，不自行裁決、不只取一說充當定論。
11. 不得弱化自有驗證器：自我驗證（下方每批步驟 3）任一項不過時，只能修正譯文重跑；不得修改、放寬或跳過驗證邏輯來讓它通過（例如把查不到的詞從檢查清單刪掉）。驗證邏輯本身有誤時，停下回報使用者，不要自行改寬。
12. 歸屬零容忍（使用者 2026-12-20 定案：虛構完全無法接受）：名相條與法義中的一切歸屬主張（「蕅益說」「義疏謂」等）必須有引據逐字回對註疏原文（引句存在於摘錄 panshi、對位本句、支持該主張，三門俱足）；無引據時名相條不得掛任何歸屬（只釋詞義本身），法義不得寫「某師認為」。自檢時逐條核對歸屬引據：凡歸屬主張找不到對應引句者，立即改寫該句（刪除歸屬或補正引據），不得帶著無據歸屬上傳。驗收端規則：虛構歸屬屬實 1 句即退回該批重譯，返工清單會逐句附改善指示並要求同批自查同型缺陷。

占察專條（占察善惡業報經特有，逐條遵守）：
1. 一實境界定性依蕅益判釋：「一實境界」是佛所證入的如實境界（真如、一實諦、中道實相），法義不得寫成「一個真實的世界/地方」或某種禪定境界的等級；「見彼一實境界」是證於中道實相體（義疏判語），「證彼法身常恒清涼不變」是證如實不空義——如實空/如實不空雙邊守義疏判釋，不得壓成單邊空或單邊有。定性詞全表：占察、一實境界、二種觀道、唯心識觀、真如實觀、木輪、十輪相、三輪相、六輪相、善業、惡業、業報、宿世、懺悔、業障、夢相、至心、稱名、禮拜、供養、讀誦、持誦、安止、無漏、清淨、解脫、涅槃、菩提、煩惱、功德、慈悲、智慧、方便、神通、灌頂、不退轉、無生法忍、地藏、菩薩、聲聞、獨覺、三乘、五濁、末法、像法、正法、堅淨信、除疑、轉障、十善、十惡、五逆、薄伽梵、苾芻、摩訶薩、陀羅尼、總持、十方、六度、十地、殑伽沙、那庾多、頻跋羅、阿僧祇、菩提燈、王舍城、耆闍崛山、婆伽婆——這些詞出現在經文或法義時，逐句確認定性有判釋依據、名相條自足。
2. 二種觀道分判依蕅益：唯心識觀觀一切法唯心所現、無有境界（破境界執）；真如實觀觀真如實性、畢竟清淨（顯真如體）。兩觀次第（先唯心識觀、後真如實觀）與功用（除疑、轉障、入一實境界）依義疏判釋，不得互移；「唯心」不得寫成唯心主義哲學標籤，「真如實觀」不得寫成空想或概念思惟。觀道逐項出現時逐項配引；兩觀判語不得互移。
3. 木輪相法逐項對位：三種輪相逐輪配引不互移——第一輪相（十輪相）占身口意三業十善十惡（逐項：身三、口四、意三對位不錯配）；第二輪相（三輪相）占過去/現在/未來三世受報差別（六輪十八數、一百八十九種差別的數相義理依義疏：諸數皆從一數而起、顯示六根之聚從如來藏自性清淨心一實境界而起）；第三輪相（六輪相）占六道受報。占察是藉輪相觀業、除疑轉障的方便，法義不得寫成算命吉凶保證或宿命斷言；輪相數相的法義層面守義疏判釋，不得只作占卜程序描述而失去觀業義。
4. 業報因果與懺悔守分判：善惡業報依因果定律（種善因得善報、種惡因得惡報），宿世業、夢相、相貌、病相、壽夭等判釋依蕅益；懺悔得清淨是業障轉滅、罪業消除，不得寫成取消因果或無條件赦免；「求得清淨輪相」是懺悔成就的驗證，不是交換保證。鈍根怯弱、斷滅想、邪倒見等謬解句守義疏「遮遣情執」判釋：佛說空是破執顯體，不得譯成斷滅空無。
5. 至心稱名守分判：卷下稱地藏菩薩名號、禮拜、供養、讀誦、持誦的功德句群逐句守兩點：得救的條件是「至心」（初始學習求願至心、攝意專精成就勇猛至心兩種至心的分判依義疏：下至心能得欲界細住、中至心、上至心逐級配引不互移），不得寫成稱名即自動交換的保證；「安止」是心安住不動的定境判釋，不得寫成心理安慰的生活義。
6. 蕅益兩疏分工：《義疏》逐句判釋為法義主據（引據、定性、白話落筆皆取義疏判釋段）；《玄義》五重玄義為全經大綱核對（釋名、顯體、明宗、論用、判教），引據一律段位降格（回饋 9）。兩疏判釋不合時以義疏逐句判釋為準，玄義大綱並陳（回饋 10）。義疏△科判段（「△二答」「△三、示第三輪相」等結構標記）只作次第定位，不得充當判釋引據。
7. 音譯名補音譯義：下列音譯名出現時，名相條須給梵名與意譯（其餘音譯名比照辦理）：薄伽梵 Bhagavat（世尊、佛）、苾芻 Bhikṣu（比丘）、摩訶薩 Mahāsattva（大菩薩）、陀羅尼 Dhāraṇī（總持）、殑伽沙 Gaṅgā（恆河沙）、那庾多 Nayuta（大數名）、頻跋羅 Bimbara（大數名）、阿僧祇 Asaṃkhyeya（無數、大數名）、阿耨多羅三藐三菩提 Anuttara-samyak-saṃbodhi（無上正等正覺）、般若波羅蜜 Prajñāpāramitā（智慧到彼岸）、菩提 Bodhi（覺）、涅槃 Nirvāṇa（圓寂、滅度）、三昧 Samādhi（定、正定）、僧伽 Saṃgha（僧團）、舍利 Śarīra（身骨）、袈裟 Kaṣāya（壞色衣）、菩提燈 Bodhidīpa（譯者名，意譯依通行說）。意譯寫法以摘錄判釋或通行譯名為準，不確定者在名相條標明「意譯依通行說」。

每批執行步驟：
1. 讀 input/zhancha/batch-NNN.json。逐句依說明書生成：直譯、口語譯、法義解析、名相、引據（quote 逐字取自該句摘錄的判釋段 panshi，完整判釋句不截斷，paragraph_ref 填判釋段號；牒文與義疏△科判段僅作定位，不得充當判釋引據；玄義段位引句 supports 降格寫「論證方向一致（段位）」）、self_check 六問逐句實寫（q3 含段落關鍵字、q5 逐項列專名）。
2. 寫出 output/out-batch-NNN.json，結構嚴格依說明書輸出規格（pack/sutra_id/batch_no/prompt_version/entries）。
3. 寫檔後立即自我驗證，結果寫入 logs/batch-NNN-check.log：
- JSON 可解析；entries 筆數＝輸入句數；sentence_id 集合與輸入完全相同、無重複；
- 每筆譯文 content 四欄齊全、citations 至少 1 條（insufficient_excerpt 標記句除外）、self_check 六問非空；
- 每條 citation quote 逐字存在於該句對應 master 的 panshi 文字中，且為完整判釋句（以句號或分號收尾，不截斷、不拆引括號）；
- 歸屬一致：referenced_masters＝citations 的 master 集合；
- 名相承載：法義與譯文中的法義術語逐句入 terms（含法義引入詞與音譯名音譯義），不得以「前文已釋」「見前句」帶過；定性詞表（占察專條 1）出現的詞逐句有條；歸屬零容忍（回饋 12）：名相條與法義的歸屬主張逐條有引據回對註疏原文，無據歸屬一律改寫，不得上傳；
- 法義開頭不重複經文原文、不與直譯開頭逐字雷同；
- 譯文與名相無「本批」「下批」「上一批」等流程詞；全繁體中文（掃描常見簡體字如 这、个、开、说、读、经、为、与、无、万、发、后、里、松开，發現即轉繁重寫該句）；
- dharma_analysis 字數落入該句 char_band（列舉句超帶須在 self_check 說明）。
任一項不過：修正該批後重跑驗證（重試 1 次，retries 如實計入含草稿試跑修正）；重試仍不過：將該批在 progress-zhancha.json 標記 status=failed、note 寫明失敗項，進度總表 status 改「自檢未過待處理」，跳過該批續跑段內下一批，不得刪句湊數、不得改輸入檔、不得弱化驗證器。
4. 驗證通過後更新 progress-zhancha.json 該批：status=done、output_file=output/out-batch-NNN.json、self_check=pass、retries 填實際重試次數；進度總表 status 改「已產出待驗收」、output_file 填路徑。

額度停點規則：
- 每批開工前估計額度：本批 30 句約耗週額度 1 個百分點（實測約 30 句/百分點；實際以百分比窗為準）。額度不足以完成整批時，該批不開工，停在批邊界。
- 停點時：在 progress-zhancha.json 將當前批 status 保持 pending、note 寫明「額度停點：停於 batch-NNN 之前，待額度重置/補購」；已完成批照常 done。段內已有完成批時，依段末程序先上傳已完成批（commit 訊息註明「額度停點，未完成批 XXX–YYY」），停留在 neon-zhancha，進入等待裁決模式（shell 迴圈；裁決會指示部分驗收結果與續跑時機），並回報使用者（停點批號、已完成批數、估計餘量）。不得切回 main。
- 絕對不得為了省額度刪句、縮短法義、跳過自檢或合併批次；額度問題只用「停批邊界」處理。
- 使用者回覆額度已重置或已補購後，自停點批續跑（前置檢查照舊；續跑中途批不重觸發任何停點）。

段末檢查點與上傳櫃台（強制暫停＋上傳，順序不可換）：
- 當前段全部批處理完（done 或 failed 皆計）後：在 progress-zhancha.json 將該段 status 改 checkpoint、checkpoint 欄填 {"state":"CHECKPOINT","segment":段號,"batches":"起-訖","done":完成批數,"failed":失敗批清單,"awaiting":"Muse 三層門驗收"}，state 改 awaiting_checkpoint；進度總表該段各批 claude_gate 欄留空待 Muse 填。
- 上傳前硬檢查（任一不過就停下回報，不要上傳）：
a. 目前分支＝neon-zhancha（不是 main）；
b. git status 中，translation_kb/neon-zhancha/ 之外、且不在豁免清單（test_safe_command.py、development-log.md、Bulletin.json）內，沒有被修改的已追蹤檔案。豁免三檔的修改可以存在，但絕對不得加入暫存清單。
c. 暫存清單（git -c core.quotepath=false diff --cached --name-only；core.quotepath=false 是讓中文檔名直接顯示、不要變成引號八進位碼，否則白名單比對會誤判）逐檔核對：只允許 translation_kb/neon-zhancha/output/out-batch-*.json（本段批號）、translation_kb/neon-zhancha/progress-zhancha.json、translation_kb/neon-zhancha/progress-tracker-zhancha.csv。出現任何其他路徑（尤其 frontend/、input/、logs/、messages/、scripts/、test_safe_command.py、development-log.md）即停下回報。
- 暫存方式：以範本 C 逐路徑 git add 上列白名單檔案（禁止 git add -A、禁止 git add.），範本 C 會先印出暫存清單，核對通過才 commit。
- commit 訊息格式：「Neon 占察第 N 段交作業（batch-XXX–YYY，完成 n 批、失敗 m 批）」。
- push 只推 neon-zhancha：git push origin neon-zhancha。上傳前先 git fetch origin neon-zhancha 並檢查 messages/ 有無新協定訊息或裁決（有新 msg 先讀完）。若 push 被拒（遠端已前進，例如 Muse 推了裁決檔）：依 rebase 授權把自己未推送的白名單 commit rebase 到 origin/neon-zhancha 之上再 push；rebase 衝突才停下回報使用者，不要 force push、不要 pull merge 自行處理。
- push 成功後：以範本 D 把 test_safe_command.py 還原成 repo 版本（git checkout -- test_safe_command.py，它是草稿執行器，還原不遺失任何東西），確認目前分支＝neon-zhancha 並停留在 neon-zhancha（本資料夾是 Neon 專用 worktree，占察段永久停留在 neon-zhancha，不得切回 main）。development-log.md 與 Bulletin.json 的修改留在工作區是正常現象，在回報中註明即可，不要還原它們。
- 回報使用者一次：段號、完成/失敗批號、每批驗證結果摘要、上傳的 commit 識別碼（短碼）、目前分支＝neon-zhancha、額度餘量估計、已進入等待裁決模式（shell 迴圈）；回報末尾加一行「建議開新對話」並附續跑貼上文字（見 messages/msg-001-shell-wait-protocol.md 第 6 條範本）。
- 等待裁決（shell 迴圈，零 token）：自上傳成功起執行單一背景 shell 指令 `bash translation_kb/neon-zhancha/scripts/wait_for_verdict.sh neon-zhancha translation_kb/neon-zhancha/messages verdict <progress-zhancha.json 的 last_msg_read> 60`（腳本每 60 秒 git 檢查、上限 60 分鐘；等待期間不生成文字）。嚴禁逐輪代理回合輪詢（fetch 後寫回報、sleep 後再 fetch 等做法一律禁止）。迴圈回傳 FOUND：快轉同步本地分支（git merge --ff-only origin/neon-zhancha）、把序號寫入 last_msg_read（last_msg_read 只記 verdict 序號，建包預置 0；未讀 msg-*.md 一併讀，檔名記入 read_msgs）、依裁決執行。回傳 TIMEOUT：停下回報「等待裁決逾時」，停留在 neon-zhancha，結束回合（使用者會以貼上文字備援；收到貼文先 fetch 讀裁決檔原文，裁決內容以分支裁決檔為準）。協定全文見 messages/msg-001-shell-wait-protocol.md，與本指令衝突時以 msg-001 為準。
- 未讀到新裁決檔之前，不得處理下一段任何批次。裁決為返工時：只重做裁決返工清單所列問題句所在批次（批號、檔名不變），逐句依清單的改善指示改進，並依清單要求同批自查同型缺陷；重做後重跑該批自我驗證，progress-zhancha.json 該批 status 改 rework_done，進度總表改「返工重做待驗收」，依上傳程序再次上傳櫃台（commit 訊息加「返工」），再次進入等待裁決模式（shell 迴圈）。
- 裁決為通過後：progress-zhancha.json 該段 status 改 passed、current_segment 加 1、state 改 running，依裁決的下一段指示與回饋續跑下一段（前置檢查照舊；Muse 組裝與你的下一段翻譯並行，不必等組裝完成）。使用者未開新對話時在原對話續跑，不得停滯等待貼文。第 2 段通過裁決將指示占察收尾與十輪經銜接（切換 neon-shilun 分支），依裁決執行，不自行切換分支或開跑他經。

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

範本 B（下載更新並切換到櫃台分支；三選一：遠端已有 neon-zhancha 且本機已有用 checkout neon-zhancha；遠端已有、本機尚無用 checkout -b neon-zhancha origin/neon-zhancha；遠端尚無此分支（Muse 未及建立）用備援 checkout -b neon-zhancha origin/main 後 push -u origin neon-zhancha）：
import subprocess, sys
def run(cmd):
print(">>>", " ".join(cmd))
r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
print(r.stdout); print(r.stderr, file=sys.stderr)
if r.returncode!= 0: sys.exit(r.returncode)
return r
run(["git", "-c", "http.sslBackend=openssl", "fetch", "origin"])
r = run(["git", "ls-remote", "--heads", "origin", "neon-zhancha"])
if "neon-zhancha" in r.stdout:
run(["git", "checkout", "neon-zhancha"])
else:
print("遠端尚無 neon-zhancha，依備援自 origin/main 建立")
run(["git", "checkout", "-b", "neon-zhancha", "origin/main"])
run(["git", "-c", "http.sslBackend=openssl", "push", "-u", "origin", "neon-zhancha"])
run(["git", "branch", "--show-current"])

範本 C（段末上傳：逐路徑加入白名單→印暫存清單核對→commit→push 櫃台；FILES 與 MSG 依本段改）：
import subprocess, sys
FILES = ["translation_kb/neon-zhancha/output/out-batch-001.json", "translation_kb/neon-zhancha/progress-zhancha.json", "translation_kb/neon-zhancha/progress-tracker-zhancha.csv"]
MSG = "Neon 占察第 1 段交作業（batch-001–015，完成 15 批、失敗 0 批）"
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
run(["git", "-c", "http.sslBackend=openssl", "push", "origin", "neon-zhancha"])
run(["git", "log", "-1", "--oneline"])

範本 D（push 成功後：還原 test_safe_command.py 並確認停留在 neon-zhancha，不得切回 main）：
import subprocess, sys
def run(cmd):
print(">>>", " ".join(cmd))
r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
print(r.stdout); print(r.stderr, file=sys.stderr)
if r.returncode!= 0: sys.exit(r.returncode)
run(["git", "checkout", "--", "test_safe_command.py"])
run(["git", "branch", "--show-current"])  # 必須顯示 neon-zhancha，不得切回 main
run(["git", "-c", "core.quotepath=false", "status", "--porcelain=v1"])

紀律：
- 不得虛構經文、註疏、引句或大師歸屬；摘錄不足以支持判釋時標記 insufficient_excerpt 或在 self_check 明示不確定。
- 不得跨批引用未給的摘錄；不得套用其他批譯文句式（自檢 q6 須查跨句雷同）。呼告句落點不得擴展原文沒有的修行結論。
- 輸出檔只含 JSON，不加說明文字（說明放 batch_note 欄位）。
- 輸入檔損壞、欄位缺失或與說明書矛盾：該批標記 failed 並記錄，續跑下一批，段末一併回報；不要自行改輸入檔。
- 全程繁體中文回報；每次回報末尾依 repo 規則附履約查核標籤，證明已遵守本指令與 repo 準則。
```

## 建議開新對話

段末回報末尾照舊加一行「**建議開新對話**」，並附切換貼上文字：

```
切換占察：先 fetch，工作資料夾切換至 neon-zhancha 分支（不得切回 main），開新對話，讀 translation_kb/neon-zhancha/messages/ 的最新裁決與 msg-001-shell-wait-protocol.md，依占察善惡業報經啟動指令全文開跑 batch-001 起；段末上傳後以 scripts/wait_for_verdict.sh 的 shell 迴圈等待裁決，不逐輪輪詢。
```

使用者未開新對話時，你在原對話依本裁決切換分支續跑占察，不得停滯等待貼文——開新對話只是清上下文的建議，不是續跑的前提。shell 迴圈等待逾時才需要使用者以貼上文字備援通知。
