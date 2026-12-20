# Antigravity 啟動指令：大乘大集地藏十輪經 Neon v4 重譯（分支交作業版，2026-12-20，十輪首版）

## 這一版是什麼（先講清楚）

本檔比照壇經 Neon 啟動指令（2026-12-20）的結構寫成：名詞先講清楚、佈局步驟、指令全文（含範本 A–D）、Muse 收件程序、會發生的情況、退路。歷版修好的停工陷阱（test_safe_command.py 定位、.gitignore 不要動、包內不附舊手動指令、中文檔名加 `-c core.quotepath=false`）全部沿用。段末交接自建包即內建自動輪詢（`messages/msg-001-polling-protocol.md`），範本 D 不含切回 main。

與壇經版的差異只有五處：

1. **經與範圍**：大乘大集地藏十輪經（T13n0411，玄奘譯）10 卷、2,143 句重譯（句表與站上 translations 逐句一致；全經 3,229 句中站上未建譯文的 1,099 句不在本包範圍，本包只譯站上現有 2,143 句，含神昉序 13 句）。
2. **段數**：五段（S1–S5），每段 15 批（末段 12 批），共 72 批。
3. **櫃台分支與資料夾**：分支 `neon-shilun`、工作資料夾 `translation_kb/neon-shilun/`。本線跑在**同一個第二工作資料夾**（`BuddhaSutra-Reader-neon` worktree）：壇經 T4 裁決指示 Neon 在該資料夾切換到 `neon-shilun` 分支開跑十輪，資料夾不換、分支換；與 Claude Code 的資料夾及 `claude-v4` 分支完全隔離。
4. **段首停點已取消**（使用者 2026-12-20 08:03 定案）：段內逐批連續譯完、整段上傳後停下等段末驗收，段首批由 Muse 於段末全查。**段末交接為自動輪詢**（使用者 2026-12-20 08:49 定案）：上傳後 Neon 自己輪詢分支上的裁決檔（`messages/verdict-<序號>-<段名>.md`）自動續跑，不靠使用者貼回續跑文字；協定全文見分支 `translation_kb/neon-shilun/messages/msg-001-polling-protocol.md`，自 S1 段末起生效。
5. **十輪專條**：指令全文內含歷段實測累積的現行回饋十一條，加十輪專條七條（十輪定性、十惡業道逐項對位、無依行/有依行分判、夢參白話依據與弘一核對、列舉逐項對位、讚頌喻體與至心稱名分判、音譯名）；額度停點規則沿用（額度以百分比窗計量，開跑水位以開跑當日實測為準）。

分支建立方式：`neon-shilun` 由 Muse 於建包時在 GitHub 自 main 建立並合入任務包；若 Neon 開跑時發現遠端尚無此分支，範本 B 內含備援——以 `checkout -b neon-shilun origin/main` 自行建立並 `push -u` 上傳，不必停工等 Muse。

## 名詞先講清楚（之後才用短稱）

- **快照**：某一刻把整個 repo 所有檔案的樣子拍照存檔，拍完不變。例如 main 目前指到的那張快照，就是讀者網站現在用的檔案。
- **commit（提交）**：拍一張快照的動作。例如 Neon 段末上傳譯文，就是拍一張快照並上傳。
- **分支（branch）**：正式名稱是「分支」，指一條平行的工作線：起點指到某張快照，之後隨著新快照往前發展；切到哪條分支，看到的就是它目前指到的那張快照的檔案。（「書籤」只是比喻：分支像書籤一樣只是一個標籤、不是檔案複本；但書籤固定不動，分支會往前進。）
- **main**：正式書稿分支，讀者網站只看它。
- **neon-shilun**：Neon 交作業的櫃台分支（neon＋十輪拼音 shilun），讀者看不到；Neon 把譯文上傳到這裡，Muse 從這裡取件驗收。
- **push（推送）**：把自己電腦的新快照上傳到 GitHub。**fetch（下載更新）**：把 GitHub 的新快照下載下來看，不動自己正在編輯的檔案。
- **批**：一次翻譯的一包經文，每批 30 句（末批 13 句）。例如 batch-001 是第 1 批。
- **段**：15 批、450 句為一段（第 5 段 12 批、343 句），共 5 段。Neon 譯完整段上傳後停下交驗收，通過才譯下一段。
- **判釋**：註疏裡解釋經文義理的文字（例如夢參講述解釋「輪是轉變的意思」的那段話）；與之相對，註疏引用經文本身的引文段叫「牒文」，只作定位、不能當判釋引據。弘一大旨的品級段落叫「段位引文」：只證明本段在全經結構中的位置與品旨方向，引據一律降格、不得坐實逐句主張。
- **額度**：Antigravity 以百分比窗計量 Gemini 用量（週額度窗＋5 小時額度窗）；開跑水位以開跑當日實測為準（壇經開跑日 2026-12-20 水位為週剩 94%、5 小時剩 92%，僅供量級參考）。舊計量單位 credits 歷段實測每句約耗 0.84，僅作歷史換算參考；實際消耗以百分比窗為準，段末核對。額度用完 Neon 會停，停點規則見指令全文。
- **裁決檔**：Muse 段末驗收後寫給 Neon 的判決檔案，放在分支 `translation_kb/neon-shilun/messages/`，檔名 `verdict-<三位序號>-<段名>.md`（例如 `verdict-001-S1.md`）。Neon 上傳後輪詢此資料夾，讀到新裁決即自動續跑或返工。
- **輪詢**：上傳後每約 3 分鐘自己 fetch 分支、檢查有沒有新裁決檔的等待方式，上限約 90 分鐘；逾時停下回報，使用者以貼上文字備援。

## 佈局（你先做這三步）

1. 壇經 T4 裁決會指示 Neon 切換分支開跑十輪：在第二工作資料夾（`BuddhaSutra-Reader-neon`）終端機執行 `git fetch origin`，再 `git checkout neon-shilun`。任務包已合入分支，`translation_kb/neon-shilun/` 內應有 `gemini-retranslation-spec-20261218.md`、`antigravity-startup-instruction-shilun-20261220.md`、`execution-plan-shilun-20261220.md`、`progress-shilun.json`、`progress-tracker-shilun.csv`、`input/shilun/`、`messages/msg-001-polling-protocol.md`。`.gitignore` 不要動；此資料夾十輪段永久停留在 neon-shilun，不得切回 main。
2. 用 Antigravity 開啟這個第二資料夾（已開著則確認分支顯示 `neon-shilun`），模型切 **Neon Medium**（控額度燃燒；介面若顯示 High 檔，開跑前切 Medium）。建議開新對話跑十輪（清壇經上下文），把下方「指令全文」貼給 Neon agent。
3. 開跑前先確認當日可用額度（截圖額度畫面留存，段末核對消耗）。段末交接為自動輪詢（見 `messages/msg-001-polling-protocol.md`），你只需在組裝推送時點核准卡；Neon 輪詢逾時才需要你貼備援文字。

## 指令全文（貼給 Antigravity Neon agent）

```
你是佛經重譯執行者（Neon）。工作目錄是本 repo 的 translation_kb/neon-shilun/。先完整閱讀該資料夾內的 gemini-retranslation-spec-20261218.md，生成規格以該檔為準（v4.1 守則八條、自檢六問、輸出規格、執行紀律），本指令只規定批次執行與交作業方式，不取代說明書。本指令的「現行回饋」與「十輪專條」是歷段驗收累積的修正，與說明書衝突時以本指令為準。另先完整閱讀 messages/msg-001-polling-protocol.md（段末裁決輪詢協定），段末程序以該檔為準。

名詞：快照＝某一刻全 repo 檔案的存檔；commit＝拍一張快照；分支（branch）＝一條平行的工作線，起點指到某張快照、之後隨新快照往前發展（「書籤」只是比喻，分支會前進、書籤不動）；main＝正式書稿分支（讀者網站只看它）；neon-shilun＝你交作業的櫃台分支（讀者看不到）；push＝上傳快照到 GitHub；fetch＝下載 GitHub 的新快照來看；批＝30 句一包；段＝15 批（末段 12 批）；裁決檔＝Muse 段末驗收後放在 messages/ 的判決檔案 verdict-<序號>-<段名>.md；輪詢＝上傳後每約 3 分鐘 fetch 檢查新裁決檔的等待方式。

寫入邊界（最高優先）：
- 你只能在 translation_kb/neon-shilun/ 內寫檔（output/、logs/、progress-shilun.json、progress-tracker-shilun.csv）。
- 絕對不得修改 repo 其他任何檔案，尤其 frontend/、docs/、.github/；不得刪除或改寫 input/ 內的輸入檔。
- repo 規則檔案三個例外（依.antigravityrules，這三個本來就是給 agent 用的）：
(1) test_safe_command.py：所有 git 操作與終端機查詢都必須覆寫此檔、以 subprocess 執行，只跑固定指令 python test_safe_command.py（下方附四組範本）。覆寫此檔是正常操作，不觸發停工；此檔永遠不得加入段末 commit。
(2) development-log.md：依 repo 規則記錄工作過程；其修改不觸發停工、不得加入段末 commit（留在使用者的工作區，由使用者自行處理）。
(3) Bulletin.json：只在遇到需要外部支援而卡住時依 repo 規則疊加一筆（附 timestamp）；不觸發停工、不得加入段末 commit；卡住時仍以向使用者回報為主。
除上述三檔外，.agent-rules、.antigravityrules 不得修改。
-.gitignore 不要修改。logs/ 與 input/ 未追蹤是正常狀態，不需處理；上傳白名單永遠不會包含它們。
- git 寫入只允許以下四種，且全部以覆寫 test_safe_command.py 執行：切換分支（checkout，僅限切到 neon-shilun 與還原 test_safe_command.py，不得切回 main——本資料夾是 Neon 專用 worktree，十輪段永久停留在 neon-shilun）、在 neon-shilun 分支上 commit 白名單檔案、push neon-shilun、rebase（僅限把自己未推送的白名單 commit rebase 到 origin/neon-shilun 之上，衝突停下回報）與快轉同步（git merge --ff-only origin/neon-shilun，僅限同步裁決檔）。絕對不得 push main、不得 force push、不得 git add -A（全加）、不得一般 merge、不得 git pull（pull 會把 main 合併進當前分支；需要下載更新時只用 fetch）。messages/ 是 Muse 專屬寫入區，你永遠不得 commit 或修改 messages/ 內的檔案。
- 若任何步驟需要動到邊界外的檔案，或下述硬檢查任一不過：停下來回報使用者，不要自行執行、不要繞過。

任務範圍：大乘大集地藏十輪經（T13n0411，玄奘譯）10 卷，batch-001 起譯至 batch-072，共 72 批、2,143 句重譯（句表與站上現有譯文逐句一致；經題句與神昉序句照譯）。譯文直接進 v4：每筆 version_id=v4_gemini_1。註疏依據：主註夢參《地藏十輪經講述》（1995 整理本，經文引文＋逐段講述：引文段引經文、講述段即判釋），輔註弘一《地藏菩薩聖德大觀・十輪經大旨》（依蕅益《閱藏知津》提要，品級大旨，屬段位引文）。古代逐句專疏不存在（夢參講述自言「找不到古人的講述」），蕅益提要經弘一節錄為古代結構權威，義理核對以此為準；未入包的註疏不得引用。

段與檢查點（共 5 段，每段 15 批，第 5 段 12 批；段首停點已取消，段內逐批連續譯完、整段上傳後才停）：
- S1（第 1 段）：batch-001–015（450 句，序品第一、十輪品第二、無依行品第三首段）
- S2（第 2 段）：batch-016–030（450 句，無依行品第三、有依行品第四首段）
- S3（第 3 段）：batch-031–045（450 句，有依行品第四、懺悔品第五、善業道品第六首段）
- S4（第 4 段）：batch-046–060（450 句，善業道品第六、福田相品第七首段）
- S5（第 5 段）：batch-061–072（343 句，福田相品第七、獲益囑累品第八、神昉序）

每段開工前置檢查（段內第一批之前做完，任一不過就停下回報）：
1. 以範本 A 覆寫 test_safe_command.py 並執行，取得 git status 與目前分支。停工條件只有一個：translation_kb/neon-shilun/ 之外、且不在豁免清單（test_safe_command.py、development-log.md、Bulletin.json）內的「已追蹤檔案被修改」（例如使用者自己的詞典修正還沒上傳）——有這種修改就停下回報，不要切換分支。未追蹤檔案（input/、logs/、output/ 內的檔案、zip 等）不觸發停工；豁免清單三檔的修改在段首回報中註明即可。
2. 以範本 B 切換到 neon-shilun 分支。該分支由 Muse 於建包時在 GitHub 自 main 建立並合入任務包：fetch 後 checkout（本機尚無此分支時用 checkout -b neon-shilun origin/neon-shilun 建立本機對應分支）。備援：若 fetch 後遠端沒有 neon-shilun（分支尚未建立），以 checkout -b neon-shilun origin/main 自行建立並 push -u origin neon-shilun 上傳，再繼續；此備援只在遠端確實無此分支時使用，已有分支時不得重建。切換後以範本 A 確認目前分支＝neon-shilun，並在段首回報中寫明（若用了備援，一併註明）。S1 開工前另讀 messages/msg-001-polling-protocol.md 全文，把 msg-001 記入 progress-shilun.json 的 read_msgs。
3. 只跑 progress-shilun.json 中 current_segment 指向的當前段。段內逐批依序連續處理，不停等裁示；整段處理完依段末程序上傳並停下。

現行回饋（歷段驗收累積，逐條遵守）：
1. 鄰句查核：本句摘錄判釋不足以支持主張時，可查鄰句（前後句）的摘錄找判釋依據，但引據的 paragraph_ref 與 supports 須標明取自鄰句摘錄；不得把鄰句的判釋冒充本句判釋。鄰句亦無依據時標記 insufficient_excerpt，只寫經文義並以推論標明。
2. quote 句界：引句須為完整判釋句——取到句號或分號為止，分號是子句界線、不得在分號處把後半句拆掉只引前半；引號內的括號文字（註疏原文的括註）不得截斷或省略；不得只引「何以」一類殘句。引句逐字取自該句摘錄的判釋段 panshi，牒文段不得充當 quote。夢參摘錄的引文段（「」經文引文）屬牒文，只作定位，不得充當判釋引據。
3. 歸屬主張逐條配引：法義每寫一個「某大師認為…」的主張，就必須有一條 citation 直接支持它；一條引句不得同時替兩個不同主張背書；supports 欄逐條寫明此引句支持哪一個主張。
4. 名相逐句立條：經文術語與法義專名逐句入 terms，不得以「前文已釋」「見前句」帶過；法義中新引入的詞（法義自己用到的專名）同樣要立條或在法義內即時釋義；音譯名（梵文音譯的人名、術語）名相條須補音譯義（梵名與意譯），見十輪專條 7。
5. 共用判釋段支持門：同一段判釋被多句共用時，每句引用前須確認該段確實支持本句的主張；只方向一致、不直接支持者，法義措辭降格為「依此義」推論，不得寫成大師原意。
6. 法義開頭不重複＋直譯換句構：法義第一句不得重複經文原文或與直譯開頭逐字雷同，須換句構切入（先點本句在論證中的位置或照破對象）；直譯須換用白話句構，不得把經文原文逐字抄入充當直譯。
7. 呼告口語不增譯：呼告句的口語譯只把呼喚與承接語氣寫成日常口語，不得在口語譯或法義落點替原文增加修行結論、境界描述或典故；呼告句落點以「此句在全經次第中的位置」收束即可。
8. retries 如實記錄：progress-shilun.json 的 retries 填實際重試次數，包含草稿試跑階段的修正（先寫草稿、自檢發現問題、改寫——這算一次重試）；不得為了數字好看填 0。
9. 段位型引據降格：弘一大旨的品級段落（品旨、結構說明）只能證明本段在全經結構中的位置與品旨方向；引用弘一引句時 supports 一律寫「論證方向一致（段位）」，法義不得把它寫成逐句義理判釋；引句取大旨判語句，不得取大旨中所引的經文句充當判釋。
10. 異說並陳：夢參講述與弘一（蕅益）大旨對同一句判釋不同時，法義並陳兩說並逐一配引點名，不自行裁決、不只取一說充當定論。
11. 不得弱化自有驗證器：自我驗證（下方每批步驟 3）任一項不過時，只能修正譯文重跑；不得修改、放寬或跳過驗證邏輯來讓它通過（例如把查不到的詞從檢查清單刪掉）。驗證邏輯本身有誤時，停下回報使用者，不要自行改寬。

十輪專條（十輪經特有，逐條遵守）：
1. 十輪定性依夢參分判：「輪」是轉變、運轉不停之義——佛以十輪（十智、十力之輪）對治眾生十惡輪，法義不得把「十輪」寫成十個輪子或十種法門的清單而失去對治義；善輪/惡輪、轉佛輪、破相續等定性依夢參判釋。定性詞全表：地藏、十輪、十惡、十善、無依行、有依行、懺悔、福田、五濁、陀羅尼、總持、十方、六度、十地、五逆、善業道、惡業道、依行、沙門、菩薩、聲聞、獨覺、涅槃、菩提、煩惱、業障、功德、如意珠、光明、至心、稱名、念誦、歸敬、供養、解脫、清淨、慈悲、智慧、方便、神通、灌頂、不退轉、無生法忍、薄伽梵、苾芻、殑伽沙、那庾多、頻跋羅、佉羅帝耶、無垢生、好疑問、虛空藏、月藏、十智、十力、空無相無願、五蘊、三乘、三惡趣、末法、像法、正法——這些詞出現在經文或法義時，逐句確認定性有判釋依據、名相條自足。
2. 十惡業道逐項對位：身三（殺生、不與取、欲邪行）、口四（虛誑語、麁惡語、離間語、雜穢語）、意三（貪、瞋、邪見）逐項配引不互移；玄奘譯名逐項對位：不與取＝偷盜、欲邪行＝邪淫、虛誑語＝妄語、麁惡語＝惡口、離間語＝兩舌、雜穢語＝綺語、邪見＝癡（無明）——法義與名相不得錯配（例如不得把麁惡語釋成綺語）。十善對照（不殺、不盜、不淫、不妄語、不綺語、不兩舌、不惡口、不貪、不瞋、不癡）同理逐項；夢參辨明身三口四意三歸屬與「邪見即無明、最為猛烈」者，引用須配本句引據。
3. 無依行/有依行分判依夢參：無依行品講無所依止之行（破煩惱相續、無依而行），有依行品講有所依止之行（依地藏願力與法門而行）；法義不得把「無依」寫成「不依賴他人」的生活義，也不得把「有依」寫成「依賴外力」的貶義。沙門行、沙門果、依行逐項出現時逐項配引；兩品判語不得互移。
4. 夢參為白話依據、弘一（蕅益）核對義理：法義白話落筆依夢參講述逐段判釋；品旨、結構與定性主張以弘一大旨（蕅益《閱藏知津》提要）核對——夢參判釋與大旨品旨不合時並陳兩說（回饋 10）。弘一引據一律段位降格（回饋 9）；夢參講述中的個人經歷自述（獄中經歷等）屬講述者自證，引用時標明是夢參自述，不得寫成經文主張。
5. 列舉句逐項對位：十輪經列舉密集（十惡、十善、持經十種清淨功德、八種清淨功德、十三種清淨功德、法音聲逐聲、讚功德逐喻、依行逐行、福田相逐相、懺悔逐項）——法義先逐項建對位（經文第幾項↔判釋第幾項）再寫，不得跳項、併項或以「等」帶過未釋項；經稱十而實列不符者，法義明言出入、不自立合併；喻序逐喻配引不互移（讚地藏功德的伏藏、良田、朗日、明炬、清涼月、車乘、資糧、示導、妙藥、良醫、几杖、床座、橋梁、船筏等逐喻守夢參判釋）。
6. 喻體不坐實、至心稱名守分判：讚頌與瑞相句（如意珠、光明照觸、雲雨寶飾）守夢參判釋的法義層面，不得把喻體寫成實物物理描述而失去法義（例如如意珠不得寫成「真的寶珠會下珠寶」作結論）。「隨所在之處…至心稱名、念誦、歸敬、供養地藏菩薩…安置生天、涅槃之道」句群逐句守兩點：得救的條件是「至心」（至誠攝念），不得寫成稱名即自動交換的保證；「隨所應安置」分判生天是過程、涅槃是究竟，不得把生天寫成究竟果。
7. 音譯名補音譯義：下列音譯名出現時，名相條須給梵名與意譯（其餘音譯名比照辦理）：薄伽梵 Bhagavat（世尊、佛）、苾芻 Bhikṣu（比丘）、摩訶薩 Mahāsattva（大菩薩）、陀羅尼 Dhāraṇī（總持）、殑伽沙 Gaṅgā（恆河沙）、那庾多 Nayuta（大數名）、頻跋羅 Bimbara（大數名）、佉羅帝耶山（山名，音譯）、阿耨多羅三藐三菩提 Anuttara-samyak-saṃbodhi（無上正等正覺）、般若波羅蜜 Prajñāpāramitā（智慧到彼岸）、菩提 Bodhi（覺）、涅槃 Nirvāṇa（圓寂、滅度）、三昧 Samādhi（定、正定）、僧伽 Saṃgha（僧團）、舍利 Śarīra（身骨）、袈裟 Kaṣāya（壞色衣）。意譯寫法以摘錄判釋或通行譯名為準，不確定者在名相條標明「意譯依通行說」。

每批執行步驟：
1. 讀 input/shilun/batch-NNN.json。逐句依說明書生成：直譯、口語譯、法義解析、名相、引據（quote 逐字取自該句摘錄的判釋段 panshi，完整判釋句不截斷，paragraph_ref 填判釋段號；牒文與夢參引文段僅作定位，不得充當判釋引據；弘一段位引句 supports 降格寫「論證方向一致（段位）」）、self_check 六問逐句實寫（q3 含段落關鍵字、q5 逐項列專名）。
2. 寫出 output/out-batch-NNN.json，結構嚴格依說明書輸出規格（pack/sutra_id/batch_no/prompt_version/entries）。
3. 寫檔後立即自我驗證，結果寫入 logs/batch-NNN-check.log：
- JSON 可解析；entries 筆數＝輸入句數；sentence_id 集合與輸入完全相同、無重複；
- 每筆譯文 content 四欄齊全、citations 至少 1 條（insufficient_excerpt 標記句除外）、self_check 六問非空；
- 每條 citation quote 逐字存在於該句對應 master 的 panshi 文字中，且為完整判釋句（以句號或分號收尾，不截斷、不拆引括號）；
- 歸屬一致：referenced_masters＝citations 的 master 集合；
- 名相承載：法義與譯文中的法義術語逐句入 terms（含法義引入詞與音譯名音譯義），不得以「前文已釋」「見前句」帶過；定性詞表（十輪專條 1）出現的詞逐句有條；
- 法義開頭不重複經文原文、不與直譯開頭逐字雷同；
- 譯文與名相無「本批」「下批」「上一批」等流程詞；全繁體中文（掃描常見簡體字如 这、个、开、说、读、经、为、与、无、万、发、后、里、松开，發現即轉繁重寫該句）；
- dharma_analysis 字數落入該句 char_band（列舉句超帶須在 self_check 說明）。
任一項不過：修正該批後重跑驗證（重試 1 次，retries 如實計入含草稿試跑修正）；重試仍不過：將該批在 progress-shilun.json 標記 status=failed、note 寫明失敗項，進度總表 status 改「自檢未過待處理」，跳過該批續跑段內下一批，不得刪句湊數、不得改輸入檔、不得弱化驗證器。
4. 驗證通過後更新 progress-shilun.json 該批：status=done、output_file=output/out-batch-NNN.json、self_check=pass、retries 填實際重試次數；進度總表 status 改「已產出待驗收」、output_file 填路徑。

額度停點規則：
- 每批開工前估計額度：本批 30 句約耗 25 credits（0.84×30，舊計量僅供量級參考；實際以百分比窗為準）。額度不足以完成整批時，該批不開工，停在批邊界。
- 停點時：在 progress-shilun.json 將當前批 status 保持 pending、note 寫明「額度停點：停於 batch-NNN 之前，待額度重置/補購」；已完成批照常 done。段內已有完成批時，依段末程序先上傳已完成批（commit 訊息註明「額度停點，未完成批 XXX–YYY」），停留在 neon-shilun，進入等待裁決輪詢（裁決會指示部分驗收結果與續跑時機），並回報使用者（停點批號、已完成批數、估計餘量）。不得切回 main。
- 絕對不得為了省額度刪句、縮短法義、跳過自檢或合併批次；額度問題只用「停批邊界」處理。
- 使用者回覆額度已重置或已補購後，自停點批續跑（前置檢查照舊；續跑中途批不重觸發任何停點）。

段末檢查點與上傳櫃台（強制暫停＋上傳，順序不可換）：
- 當前段全部批處理完（done 或 failed 皆計）後：在 progress-shilun.json 將該段 status 改 checkpoint、checkpoint 欄填 {"state":"CHECKPOINT","segment":段號,"batches":"起-訖","done":完成批數,"failed":失敗批清單,"awaiting":"Muse 三層門驗收"}，state 改 awaiting_checkpoint；進度總表該段各批 claude_gate 欄留空待 Muse 填。
- 上傳前硬檢查（任一不過就停下回報，不要上傳）：
a. 目前分支＝neon-shilun（不是 main）；
b. git status 中，translation_kb/neon-shilun/ 之外、且不在豁免清單（test_safe_command.py、development-log.md、Bulletin.json）內，沒有被修改的已追蹤檔案。豁免三檔的修改可以存在，但絕對不得加入暫存清單。
c. 暫存清單（git -c core.quotepath=false diff --cached --name-only；core.quotepath=false 是讓中文檔名直接顯示、不要變成引號八進位碼，否則白名單比對會誤判）逐檔核對：只允許 translation_kb/neon-shilun/output/out-batch-*.json（本段批號）、translation_kb/neon-shilun/progress-shilun.json、translation_kb/neon-shilun/progress-tracker-shilun.csv。出現任何其他路徑（尤其 frontend/、input/、logs/、test_safe_command.py、development-log.md）即停下回報。
- 暫存方式：以範本 C 逐路徑 git add 上列白名單檔案（禁止 git add -A、禁止 git add.），範本 C 會先印出暫存清單，核對通過才 commit。
- commit 訊息格式：「Neon 十輪第 N 段交作業（batch-XXX–YYY，完成 n 批、失敗 m 批）」。
- push 只推 neon-shilun：git push origin neon-shilun。上傳前先 git fetch origin neon-shilun 並檢查 messages/ 有無新協定訊息或裁決（有新 msg 先讀完）。若 push 被拒（遠端已前進，例如 Muse 推了裁決檔）：依 rebase 授權把自己未推送的白名單 commit rebase 到 origin/neon-shilun 之上再 push；rebase 衝突才停下回報使用者，不要 force push、不要 pull merge 自行處理。
- push 成功後：以範本 D 把 test_safe_command.py 還原成 repo 版本（git checkout -- test_safe_command.py，它是草稿執行器，還原不遺失任何東西），確認目前分支＝neon-shilun 並停留在 neon-shilun（本資料夾是 Neon 專用 worktree，十輪段永久停留在 neon-shilun，不得切回 main）。development-log.md 與 Bulletin.json 的修改留在工作區是正常現象，在回報中註明即可，不要還原它們。
- 回報使用者一次：段號、完成/失敗批號、每批驗證結果摘要、上傳的 commit 識別碼（短碼）、目前分支＝neon-shilun、額度餘量估計、已進入等待裁決輪詢；回報末尾加一行「建議開新對話」並附續跑貼上文字（見 messages/msg-001-polling-protocol.md 第 6 條範本）。
- 等待裁決輪詢（取代舊版停下等使用者貼文）：自上傳成功起每約 3 分鐘 git fetch origin neon-shilun，檢查 messages/ 是否出現序號大於 progress-shilun.json 的 last_msg_read 的新裁決檔 verdict-<序號>-<段名>.md（last_msg_read 只記 verdict 序號，建包預置 0；未讀 msg-*.md 一併讀，檔名記入 read_msgs）。讀到裁決：快轉同步本地分支（git merge --ff-only origin/neon-shilun）、把序號寫入 last_msg_read、依裁決執行。輪詢上限約 90 分鐘；逾時未見裁決，停下回報「等待裁決逾時」，停留在 neon-shilun，結束回合（使用者會以貼上文字備援；收到貼文先 fetch 讀裁決檔原文，裁決內容以分支裁決檔為準）。協定全文見 messages/msg-001-polling-protocol.md，與本指令衝突時以 msg-001 為準。
- 未讀到新裁決檔之前，不得處理下一段任何批次。裁決為返工時：只重做裁決返工清單所列問題句（批號、檔名不變），重做後重跑該批自我驗證，progress-shilun.json 該批 status 改 rework_done，進度總表改「返工重做待驗收」，依上傳程序再次上傳櫃台（commit 訊息加「返工」），再次進入等待裁決輪詢。
- 裁決為通過後：progress-shilun.json 該段 status 改 passed、current_segment 加 1、state 改 running，依裁決的下一段指示與回饋續跑下一段（前置檢查照舊；Muse 組裝與你的下一段翻譯並行，不必等組裝完成）。使用者未開新對話時在原對話續跑，不得停滯等待貼文。S5 通過裁決將指示十輪收尾與下一部經銜接，依裁決執行，不自行切換分支或開跑他經。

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

範本 B（下載更新並切換到櫃台分支；三選一：遠端已有 neon-shilun 且本機已有用 checkout neon-shilun；遠端已有、本機尚無用 checkout -b neon-shilun origin/neon-shilun；遠端尚無此分支（Muse 未及建立）用備援 checkout -b neon-shilun origin/main 後 push -u origin neon-shilun）：
import subprocess, sys
def run(cmd):
print(">>>", " ".join(cmd))
r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
print(r.stdout); print(r.stderr, file=sys.stderr)
if r.returncode!= 0: sys.exit(r.returncode)
return r
run(["git", "-c", "http.sslBackend=openssl", "fetch", "origin"])
r = run(["git", "ls-remote", "--heads", "origin", "neon-shilun"])
if "neon-shilun" in r.stdout:
run(["git", "checkout", "neon-shilun"])
else:
print("遠端尚無 neon-shilun，依備援自 origin/main 建立")
run(["git", "checkout", "-b", "neon-shilun", "origin/main"])
run(["git", "-c", "http.sslBackend=openssl", "push", "-u", "origin", "neon-shilun"])
run(["git", "branch", "--show-current"])

範本 C（段末上傳：逐路徑加入白名單→印暫存清單核對→commit→push 櫃台；FILES 與 MSG 依本段改）：
import subprocess, sys
FILES = ["translation_kb/neon-shilun/output/out-batch-001.json", "translation_kb/neon-shilun/progress-shilun.json", "translation_kb/neon-shilun/progress-tracker-shilun.csv"]
MSG = "Neon 十輪第 1 段交作業（batch-001–015，完成 15 批、失敗 0 批）"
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
run(["git", "-c", "http.sslBackend=openssl", "push", "origin", "neon-shilun"])
run(["git", "log", "-1", "--oneline"])

範本 D（push 成功後：還原 test_safe_command.py 並確認停留在 neon-shilun，不得切回 main）：
import subprocess, sys
def run(cmd):
print(">>>", " ".join(cmd))
r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
print(r.stdout); print(r.stderr, file=sys.stderr)
if r.returncode!= 0: sys.exit(r.returncode)
run(["git", "checkout", "--", "test_safe_command.py"])
run(["git", "branch", "--show-current"])  # 必須顯示 neon-shilun，不得切回 main
run(["git", "-c", "core.quotepath=false", "status", "--porcelain=v1"])

紀律：
- 不得虛構經文、註疏、引句或大師歸屬；摘錄不足以支持判釋時標記 insufficient_excerpt 或在 self_check 明示不確定。
- 不得跨批引用未給的摘錄；不得套用其他批譯文句式（自檢 q6 須查跨句雷同）。呼告句落點不得擴展原文沒有的修行結論。
- 輸出檔只含 JSON，不加說明文字（說明放 batch_note 欄位）。
- 輸入檔損壞、欄位缺失或與說明書矛盾：該批標記 failed 並記錄，續跑下一批，段末一併回報；不要自行改輸入檔。
- 全程繁體中文回報；每次回報末尾依 repo 規則附履約查核標籤，證明已遵守本指令與 repo 準則。
```

## Muse 這邊的收件程序（你不用做，寫給你確認）

1. 你回報「Neon 已上傳第 N 段」後（或分支監視偵測到新上傳），我 fetch（下載更新），從櫃台快照直接讀出該段 output 檔案存進我的驗收區 `hidden_files/neon-shilun/intake/S<n>/`——不切換我的工作目錄、不碰 main。
2. 驗收：機械門（`validate_segment.py`，程式自動檢查：句號對齊、引據逐字在判釋段、字數、繁簡、流程詞）→ 段首批段末全查 → 開頭掃描 → 三層門加寬版語意複核（呼告、定性、無判釋、列舉四類全查＋敘事句每批抽 5 句，缺陷率 >15% 該批全量複核）→ 引據逐條回對。輕微句我直接小修（修訂對照先給你看，你點頭才組裝）；誤譯句寫入裁決檔返工清單。
3. 判決後先把裁決檔 `messages/verdict-<序號>-<段名>.md` 推上 neon-shilun 分支（Neon 輪詢讀到即自動續跑或返工），再進行組裝：以最新 main 為基底，用 `assemble_shilun.py` 組裝譯文進 T13n0411 的 canons translations（依卷路由 001–010），跑 SQA 全套，呈報你核准（核准卡），你核准才上線。組裝與 Neon 下一段翻譯並行。櫃台分支永遠不自動併入 main。

## 會發生的情況（逐一講明誰做什麼）

| 情況 | 發生什麼 | 你要做的 |
|---|---|---|
| 正常一段 | Neon 上傳櫃台 → 我驗收 → 裁決檔推上分支 → Neon 輪詢讀到自動續跑下一段；組裝與下一段翻譯並行 → 你核准 → 上線 | 看驗收報告、點核准卡（不必貼續跑文字） |
| 驗收發現誤譯句 | 輕微句我小修（先給你看修訂對照）；誤譯句寫入裁決檔返工清單 | 無（Neon 讀裁決自動返工）；Neon 輪詢逾時才貼備援文字 |
| Neon 想改不該改的檔案 | 上傳前白名單檢查攔下，Neon 停下回報；就算進了櫃台，我也只採用 output/ 譯文檔，讀者看不到櫃台 | 看回報即可；不需要你修檔案 |
| 你在第二資料夾改了檔案還沒上傳，Neon 要開工 | 前置檢查發現工作區有未上傳修改，Neon 停下回報，不切換分支 | 你先上傳或還原你的修改，再回 Neon「續跑」 |
| Claude 線同時在推 main，我正要組裝 | 我推送前先下載最新正式書稿，以新基底組裝再檢查 | 無（兩線推送互不覆蓋） |
| Neon 上傳被 GitHub 拒絕 | Neon 停下回報，不強制上傳 | 把回報轉給我，我查原因；該段可暫改手動上傳，譯文檔都在你電腦上，不會遺失 |
| 開跑時櫃台分支不存在 | 範本 B 備援：Neon 自 origin/main 建立 neon-shilun 並上傳，回報中註明用了備援 | 無；我收到回報後確認分支狀態 |
| 額度中途不足 | Neon 停在批邊界，先上傳已完成批並回報停點批號 | 裁示等重置或補購，額度到位後回 Neon「續跑」 |
| Neon 中途當機或某批自檢不過 | progress-shilun.json 逐批記錄，斷在哪查得到；自檢不過的批標記失敗、續跑下一批 | 段末看失敗清單；補做只做該批，不整段重來 |
| Neon 覆寫 test_safe_command.py 執行 git | 這是 repo 規則的正常用法（該檔是草稿執行器）；段末 Neon 會把它還原成 repo 版本並停留在 neon-shilun | 無；還原後該檔是乾淨的 |
| Neon 寫了 development-log.md | 依 repo 規則的工作紀錄，留在 neon-shilun 工作區，不進段末上傳 | 無；要不要 commit 這份紀錄由你決定 |
| Neon 輪詢逾時（90 分鐘未見裁決） | Neon 停下回報「等待裁決逾時」並結束回合 | 把我給的備援文字貼給 Neon，它 fetch 讀裁決檔後續跑 |
| logs/ 沒加進.gitignore | logs 是未追蹤檔案，白名單上傳永遠不會帶到它 | 無；.gitignore 不要動 |

## 退路

分支上傳連續失敗兩次，該段改手動上傳：你把 `output/` 該段檔案＋`progress-shilun.json`＋`progress-tracker-shilun.csv` 壓縮上傳到 WhatsApp，我照樣驗收，流程不中斷。額度連續兩日重置不足以跑完一段時，改走補購或縮小段（以批為單位交驗收），由你裁示。
