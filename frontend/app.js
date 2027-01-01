// 大正新脩大藏經｜AI 翻譯與古大德註疏全文同步對齊 前端主邏輯
// 支援雙模運作：本機後端模式 (FastAPI) 與 雲端純前端模式 (Firebase Hosting + BYOK Gemini + IndexedDB)
const APP_VERSION = "Ver2.310";
// Ver2.191：首頁風格偏好（原始風格／藏經閣水彩風格），設定偏好可選、本機儲存、切換即時生效（使用者2026-12-28指定）。
// Ver2.187：首頁已譯經典卡片移除新手／進階／深入標籤，不分新手進階（使用者2026-12-28指定）。// Ver2.186：說明文字拿掉固定部數，改站上已譯好的經典直接讀、不需金鑰，自譯尚未翻譯的佛經需用自己的 API 金鑰（使用者2026-12-28指定）。// Ver2.185：說明欄用詞區分站上26部已有譯文與讀者自譯（進階功能說明、使用說明書、目錄與未譯經提示；已譯好的9部更正為26部；使用者2026-12-28指定避免誤會）。// Ver2.184：大乘大集地藏十輪經補譯開頭5句（卷1序品香雲花雨段 p0005_s001–s005 入V3／V4槽，依夢參講述；全經2,143→2,148句，統計26部67,675句；使用者2026-12-28指定只補譯開頭5句）。// Ver2.183：目錄頁說明文字改為使用者2026-12-28指定文（雲端點入下載原文、已入庫未譯用自己API金鑰逐句譯經）。// Ver2.183：目錄頁說明文字改為標「雲端」佛經點入可下載原文、「已入庫」未譯經能用自己API金鑰逐句譯經（使用者2026-12-28指定）。
// Ver2.182：方向相反33句錯版法義修正（地藏十輪經11句V3錯7/V4錯4、華嚴經22句V4錯16/V3錯6；HyTang666比對、使用者2026-12-28核對同意無誤判）。// Ver2.181：方向相反13句V4法義修正（圓覺3、維摩詰所說經3、楞嚴1、楞伽1、解深密經1、妙法蓮華經4；HyTang666比對、使用者2026-12-28核對同意）＋僧叡序2句V3補強不著功用與果位。// Ver2.180：佛說無量壽經V3五惡五痛五燒句歸屬修正（璟興正以五惡造因、五痛現世花報、五燒來世果報判釋，刪「所破之說，不作正解」誤表述；使用者2026-12-28判定）。// Ver2.179：SQA 已知失敗11項排修（頂欄簡稱觀無量壽經、慧遠觀無量壽經義疏總卷數正為1卷、缺字對照補8字、大般涅槃經北本第四版直譯近抄4句改寫）；// Ver2.178：大般涅槃經北本第53段組裝上線，全經完成（法智自譯第四版277句破例入第四版槽，version_id v4_fazhi_1、provider fazhi 如實標示；HyTang666審核過188／輕微82／不過7，不過7句逐句核對原文與註疏摘錄後修正、流程詞清理16句，引據100條逐字回查全過、歸屬閘門命中0；累計大般涅槃經北本第四版15,877句全經完成（前40段Claude、第41至52段Gemini、第53段法智）；只寫第四版槽；主註灌頂《大般涅槃經疏》、輔註慧遠《大般涅槃經義記》；統計26部67,670句）；// Ver2.177：大般涅槃經北本第51、52段組裝上線（Gemini Medium 第四版600句，卷39後段至卷40前段：驗收複核428句過404／輕微23／不過1，虛構歸屬0、列舉漏釋0、定性倒置1，未達返工門檻，輕微與不過句組裝端修正、流程詞清理0句，引據284條，累計大般涅槃經北本第四版15,600句；只寫第四版槽；主註灌頂《大般涅槃經疏》、輔註慧遠《大般涅槃經義記》；第53段277句停下等派工指示（第28號裁決）；統計26部67,393句）；// Ver2.176：大般涅槃經北本第一輪第41–50段組裝上線（Gemini Medium 第四版3,000句，卷31–39：驗收過1,975／輕微149／不過32，虛構歸屬27句返工複驗32句全過（第26號裁決），輕微有清單84句組裝端修復、刪歸屬同步移除引據0處、流程詞清理6句，引據1005條，累計大般涅槃經北本第四版15,000句；只寫第四版槽，無第三版槽；主註灌頂《大般涅槃經疏》、輔註慧遠《大般涅槃經義記》；第51–53段停下等使用者指示；統計26部66,793句）；// Ver2.175：拿掉八十華嚴目錄「善財見普賢菩薩」章節捷徑（使用者2026-12-27定案），保留卷第81（普賢行願品）虛擬卷入口。// Ver2.174：大方廣佛華嚴經（八十華嚴）目錄卷80後加「卷第 81（普賢行願品）」虛擬卷入口，點入跨經讀四十華嚴卷40普賢行願品全文（十大願王，使用者2026-12-27定案）；卷80章節捷徑更名「善財見普賢菩薩」避與卷81混淆。// Ver2.173：大方廣佛華嚴經（八十華嚴）已入庫目錄加「普賢菩薩行願品」章節捷徑（比照法華經普門品，卷80善財見普賢段，錨點「觀察普賢解脫境界」）；// Ver2.172：大般涅槃經北本第31–40段組裝上線（Claude 第四版3,000句十段一輪第四輪，卷24–31：驗收過1,652／輕微1,345／不過3，虛構歸屬0、列舉漏釋1、定性倒置2，組裝端修復稿套用1,348句、刪歸屬同步移除引據372處、句首改寫53句，引據467條，累計大般涅槃經北本第四版12,000句；只寫第四版槽，無第三版槽；主註灌頂《大般涅槃經疏》、輔註慧遠《大般涅槃經義記》；統計26部63,793句）；// Ver2.171：大般涅槃經北本第21–30段組裝上線（Claude 第四版3,000句十段一輪第三輪，卷16–24：初驗過2,045／輕微937／不過18，虛構歸屬6判返工6批，返工改動10句複驗過8／輕微2／不過0，虛構歸屬0、列舉漏釋0、定性倒置0，組裝端修復稿套用946句，引據640條，累計大般涅槃經北本第四版9,000句；只寫第四版槽，無第三版槽；主註灌頂《大般涅槃經疏》、輔註慧遠《大般涅槃經義記》；統計26部60,793句）；// Ver2.170：大般涅槃經北本第11–20段組裝上線（Claude 第四版3,000句十段一輪第二輪，卷8–16：初驗過2,067／輕微837／不過96，虛構歸屬67判返工51批，返工改動151句複驗過132／輕微19／不過0，虛構歸屬0、列舉漏釋0、定性倒置0，組裝端修復稿套用未返工批句子與兩句列舉例外，引據812條，累計大般涅槃經北本第四版6,000句；只寫第四版槽，無第三版槽；主註灌頂《大般涅槃經疏》、輔註慧遠《大般涅槃經義記》；統計26部57,793句）；// Ver2.169：新增 Groq 免費引擎（gsk_ 金鑰、qwen/qwen3.8-27b 預設，瀏覽器直連免代理；使用者 2026-12-27 定案先放 Groq 測試）。
// Ver2.168：金鑰導引 Gemini/NVIDIA 狀態各自獨立，切換頁籤不帶另一家金鑰與驗證訊息；儲存前驗前綴防誤存（使用者 2026-12-27 截圖回報）。
// Ver2.166：大般涅槃經北本第1–10段組裝新建登錄（Claude v4 3,000句十段一輪第一輪，卷1–8：初驗過2,075／輕微769／不過156，虛構歸屬112判返工77批，返工改動495句複驗過452／輕微38／不過5，虛構歸屬1在第55批再返工複驗通過，組裝端修復稿套用初驗未返工批499句與返工42句，引據2499條，累計大般涅槃經北本 V4 3,000句，站上第26部；只寫V4槽，無V3槽；主註灌頂《大般涅槃經疏》、輔註慧遠《大般涅槃經義記》新登記；統計26部54,793句）；// Ver2.165：無量壽經優婆提舍願生偈整部組裝新建登錄（Gemini v4 171句整部一輪：初驗過140／輕微29／不過2，虛構歸屬2判返工第3批，返工2句複驗全修正、虛構歸屬0、列舉漏釋0、定性倒置0，引據209條逐字回對全過，組裝端輕微29句修正，累計無量壽經優婆提舍願生偈 V4 171句全論完成，站上第25部；只寫V4槽，無V3槽；統計25部51,793句）；// Ver2.164：大方廣佛華嚴經第82–92段組裝資料補齊落地（Claude v4 3,195句最後一輪全經完成：卷074–078資料批補推，累計華嚴 V4 27,495句全經完成；只寫V4槽，V3槽不動；統計24部51,622句）；// Ver2.163：佛說觀無量壽佛經整部組裝新建登錄（Gemini v4 449句整部一輪：驗收過410／輕微39／不過0，虛構歸屬0、列舉漏釋計門檻2、定性倒置0，引據198條逐字回對全過，組裝端輕微39句修正，累計佛說觀無量壽佛經 V4 449句全經完成，站上第24部；只寫V4槽，無V3槽；大方廣佛華嚴經 Ver2.162 第82–92段累計27,495句全經完成同步在先，本版接續同步，統計24部51,622句）；// Ver2.161：大方廣佛華嚴經第72–81段組裝（Claude v4 3,000句十段一輪第八輪：驗收過1,959／輕微1,009／不過32，虛構歸屬0、列舉漏釋不過0、定性倒置11，修復1,041句套用，累計華嚴 V4 24,300句；只寫V4槽，V3槽不動）；// Ver2.160：佛說彌勒下生成佛經整部組裝新建登錄（Gemini v4 128句整部一輪：驗收過106／輕微22／不過0，虛構歸屬0、列舉漏釋輕微級分散組裝端補齊、定性倒置0，引據21條逐字回對全過，組裝端輕微22句修正，累計佛說彌勒下生成佛經 V4 128句全經完成，站上第23部；只寫V4槽，無V3槽）；// Ver2.159：佛說觀彌勒菩薩上生兜率天經整部組裝新建登錄（Gemini v4 108句整部一輪：驗收過86／輕微20／不過2，虛構歸屬0、列舉漏釋輕微級分散、定性倒置0，引據167條逐字回對全過，組裝端不過2句與輕微修正、窺基與憬興登記編號對應，累計佛說觀彌勒菩薩上生兜率天經 V4 108句全經完成，站上第22部；只寫V4槽，無V3槽）；// Ver2.158：地藏菩薩本願經整部組裝新建登錄（Gemini v4 781句整部一輪：初驗過684／輕微87／不過10，虛構歸屬1判返工第5、6、10、11批，返工10句複驗全修正、虛構歸屬0、列舉漏釋0、定性倒置0，引據983條，累計地藏菩薩本願經 V4 781句全經完成，站上第21部；只寫V4槽，無V3槽）；// Ver2.157：大方廣佛華嚴經第62–71段組裝（Claude v4 3,000句十段一輪第七輪：驗收過2,474／輕微504／不過22，虛構歸屬1返工第1310批複驗通過＋144核實虛構1返工第1261批複驗通過，修復525句＋補引據138＋刪歸屬4，組裝端名相循環335條就本句法義擴寫、直譯白話近抄6句改寫，累計華嚴 V4 21,300句；只寫V4槽，V3槽不動）；Ver2.156：永嘉證道歌整部組裝新建登錄（Gemini v4 68句整部一輪：驗收過61／輕微7／不過0，虛構歸屬0、列舉漏釋4、定性倒置0，引據123條逐字回對全過，組裝端修正列舉窮舉等5處，累計永嘉證道歌 V4 68句全篇完成，站上第20部；只寫V4槽，無V3槽）；Ver2.155：信心銘整部組裝新建登錄（Gemini v4 37句整部一輪：驗收過22／輕微15／不過0，虛構歸屬0、列舉漏釋0、定性倒置0，引據55條逐字回對全過，組裝端修正3處，累計信心銘 V4 37句全篇完成，站上第19部；只寫V4槽，無V3槽）；Ver2.154：勝鬘師子吼一乘大方便方廣經整部組裝（Gemini v4 587句整部一輪：驗收過334／輕微249／不過4，虛構歸屬0、列舉漏釋1、定性倒置1、誤譯2未達返工門檻，引據237條逐字回對全過，組裝端不過4句依吉藏判釋方向改寫、法義不足60字119句補足，累計勝鬘 V4 587句全經完成，六部小經全數完成；只寫V4槽，V3槽不動）；Ver2.153：大乘起信論整部組裝（Gemini v4 591句整部一輪：初驗過345／輕微232／不過14，虛構歸屬11、列舉漏釋1、誤譯2判返工第11、12、13、15、16、17、18、19批，返工14句複驗全修正、虛構歸屬0、列舉漏釋0、定性倒置0，引據968條逐字回對全過，組裝端法義流程詞「本句」改述、「判釋」改釋之，累計大乘起信論 V4 591句全經完成；只寫V4槽，V3槽不動）；Ver2.152：大方廣佛華嚴經第52–61段組裝（Claude v4 3,000句十段一輪第六輪：驗收過2,791／輕微206／不過3，虛構歸屬0、列舉漏釋不過0、定性倒置0，輕微與不過209句Muse端修；併補正第42–51段157句修復稿未套入content之缺陷，150句修復正確套入並補足24句法義字數帶，累計華嚴 V4 18,300句；只寫V4槽，V3槽不動）；Ver2.151：鎖屏朗讀靜態封面蓮花換水彩粉紅蓮花圖（圓形金邊徽章、256x256 JPEG內嵌、圖未載入前蓮花emoji後備；使用者2026-12-26指定）；Ver2.150：佛說無量壽經整部組裝（Gemini v4 726句整部一輪：初驗過648／輕微71／不過7，虛構歸屬3、列舉漏釋5判返工第1、5、7、10、12、21、22批，返工9句複驗全修正、虛構歸屬0、列舉漏釋0、定性倒置0，引據613條逐字回對全過，組裝端「憬興」統一登記名「璟興」82處、法義流程詞379句刪尾修（判釋250／論證方向一致129，刪尾後不足60字32句補結語）、第十八願等樞紐句4句補璟興引據（引文逐字回對）與義理補述、十二光號直譯框架轉換，累計佛說無量壽經 V4 726句全經完成；只寫V4槽，V3槽不動）；Ver2.149：祈請籤池擴充573句全數入池（18部已譯經挖掘內觀句、拼接節錄12句接受，總籤數380→953；使用者2026-12-26裁示）；Ver2.148：祈請籤池新增四部短經內觀句34支（佛遺教經8、四十二章經8、八大人覺經6、法句經12，總籤數346→380；原文不上架首頁目錄、不翻譯，讀者點經句由既有 CBETA 下載機制載入原文定位；使用者2026-12-26裁示）；Ver2.147：祈請句換句14支（候選照單換、第128籤保留通行節錄；分號/引號例外名單隨換句更新）；Ver2.146：祈請句通行節錄顯示（乙案：19籤籤池加 display_text 通行節錄、祈請頁與首頁祈請卡顯示節錄、受持段保持原文、點句進該經閱讀改點經句進該經閱讀；提示不貼切10籤換報告新提示；籤等降級10籤（第13籤問句待裁示未降）；使用者2026-12-26裁示）；Ver2.145：祈請句不成對引號顯示修飾（法義完整37籤拿掉不成對引號不補、獨立不完整7籤保留原貌；與分號修飾疊加，籤池與原文不動；使用者2026-12-26裁示）；Ver2.144：祈請句結尾分號顯示修飾（法義完整65籤結尾分號直接拿掉不補標點、獨立不完整9籤保留原貌等逐項裁示；籤池與原文不動，僅顯示層；使用者2026-12-26裁示；跨來源遮蔽型 Script error 只記錄不跳紅框、站內真錯誤照常顯示）；Ver2.143：經末附文標示與朗讀完畢提示（佛說阿彌陀經附文自 p0024 起標示「經末附文・往生咒」，朗讀完畢提示帶經名全稱；網站桌面圖示換光頭小和尚抱經卷圖（manifest 與 apple-touch-icon）；使用者 2026-12-26 核准，讀者回報經末附文誤認跳經）；Ver2.142：大方廣佛華嚴經第42–51段組裝（Claude v4 3,000句十段一輪第五輪：驗收過2,843／輕微154／不過3，虛構歸屬0、列舉漏釋不過0、定性倒置0，輕微與不過Muse端修，累計華嚴 V4 15,300句；只寫V4槽，V3槽不動）；Ver2.141：大方廣佛華嚴經第32–41段組裝（Claude v4 3,000句十段一輪第四輪：驗收過2,625／輕微358／不過17，虛構歸屬1返工第754批複驗通過、列舉漏釋不過10、定性倒置3，輕微與非虛構不過Muse端修，累計華嚴 V4 12,300句；只寫V4槽，V3槽不動）；Ver2.140：梵網經菩薩戒本整部組裝（Gemini v4 428句整部一輪：初驗過272／輕微152／不過4，虛構歸屬1、列舉漏釋12判返工第1、2、3、5、6批，返工複驗13項全修正、虛構歸屬0、列舉漏釋0、定性倒置0，引據434條逐字回對全過，輕微與保留批版本考流程語147句Muse端修，累計梵網 V4 428句全經完成；只寫V4槽，V3槽不動）；Ver2.139：藥師琉璃光如來本願功德經整部組裝（Gemini v4 227句整部一輪：驗收過167／輕微58／不過2，虛構歸屬0、列舉漏釋1、定性倒置1未達返工門檻，輕微58句與不過2句Muse端修，累計藥師 V4 227句全經完成；只寫V4槽，V3槽不動）；Ver2.138：大方廣佛華嚴經第22–31段組裝（Claude v4 3,000句十段一輪第三輪：驗收過2,912／輕微88／不過0，虛構歸屬0、列舉漏釋不過0、定性倒置0，輕微88句Muse端修，累計華嚴 V4 9,300句；只寫V4槽，V3槽不動）；Ver2.134：大方廣佛華嚴經第12–21段組裝（Claude v4 3,000句十段一輪第二輪：驗收過2,926／輕微73／不過1虛構1返工第243批複驗通過，輕微73句Muse端修，累計華嚴 V4 6,300句；只寫V4槽，V3槽不動）；Ver2.133：大方廣佛華嚴經第1–11段組裝（Claude v4 3,300句十段一輪首輪：第1段初驗過236／輕微62／不過2虛構2返工第003、009批複驗通過；第2–11段初驗過2,677／輕微315／不過8虛構1返工第89批複驗過14／輕微1／不過0虛構0，輕微與非虛構不過7句Muse端修，名相循環擴寫、套式句首5句改寫、p0010_s006依報補釋、p0027_s001王是超勝光慧即幢體判釋核補，累計華嚴 V4 3,300句；只寫V4槽，V3槽不動）；Ver2.131：妙法蓮華經第12段組裝（Claude v4 99句，段末驗收過58／輕微41／不過0，虛構歸屬0、列舉漏釋0、定性倒置0，輕微41句Muse端修，累計法華 V4 3,399句全經完成；只寫V4槽，V3槽不動）；Ver2.130：妙法蓮華經第11段組裝（Claude v4 300句，初驗過212／輕微79／不過9，虛構歸屬1、定性倒置1判返工六批，返工複驗90句過71／輕微19／不過0，虛構歸屬0，未退批抽查210句不過14句無據補句與輕微85句Muse端刪改，名相循環94條改寫，舊批修復12處一併上線，累計法華 V4 3,300句；只寫V4槽，V3槽不動）；Ver2.129：妙法蓮華經第10段組裝（Claude v4 300句，初驗過229／輕微66／不過5，虛構歸屬2、列舉漏釋1、定性倒置1判返工五批，返工複驗75句過52／輕微23／不過0，虛構歸屬0，有效輕微71句Muse端修，累計法華 V4 3,000句；只寫V4槽，V3槽不動）；Ver2.128：妙法蓮華經第9段組裝（Claude v4 300句，初驗過242／輕微50／不過8，虛構歸屬2、列舉漏釋2、其他4判返工四批，返工複驗60句過51／輕微9／不過0，虛構歸屬0，有效輕微56句與名相循環133條Muse端修，累計法華 V4 2,700句；只寫V4槽，V3槽不動）；Ver2.127：妙法蓮華經第8段組裝（Claude v4 300句，初驗聯集不過6，虛構歸屬1、列舉漏釋1、定性倒置3判返工五批，返工複驗75句過60／輕微14／不過1列舉，虛構歸屬0，有效輕微35句與不過1句、名相循環123條Muse端修，累計法華 V4 2,400句；只寫V4槽，V3槽不動）；Ver2.126：妙法蓮華經第7段組裝（Claude v4 300句，初驗過231／輕微63／不過6，虛構歸屬3、誤譯3判返工五批，返工複驗75句過67／輕微8／不過0，虛構歸屬0，有效輕微55句Muse端修，累計法華 V4 2,100句；只寫V4槽，V3槽不動）；Ver2.125：妙法蓮華經第6段組裝（Claude v4 300句，初驗過220／輕微79／不過1，虛構歸屬1判返工第113批，返工複驗15句過12／輕微3／不過0，虛構歸屬0，輕微79句Muse端修，累計法華 V4 1,800句；只寫V4槽，V3槽不動）；Ver2.124：妙法蓮華經第5段組裝（Claude v4 300句，初驗過243／輕微47／不過10，虛構歸屬5、列舉漏釋1判返工九批，返工複驗135句過118／輕微17／不過0，虛構歸屬0，有效輕微39句Muse端修，累計法華 V4 1,500句；只寫V4槽，V3槽不動）；Ver2.123：妙法蓮華經第4段組裝（Claude v4 300句，初驗過189／輕微108／不過3，虛構歸屬2、列舉漏釋1判返工三批，返工複驗45句過44／輕微1／不過0，虛構歸屬0，有效輕微109句Muse端修，累計法華 V4 1,200句；只寫V4槽，V3槽不動）；Ver2.122：妙法蓮華經第3段組裝（Claude v4 300句，初驗過178／輕微116／不過6，虛構歸屬5、列舉漏釋1判返工四批，返工複驗60句過28／輕微31／不過1，虛構歸屬0、列舉1句組裝端補十二入十八界逐項釋義，有效輕微121句與名相循環41條Muse端修，累計法華 V4 900句；只寫V4槽，V3槽不動）；Ver2.121：妙法蓮華經第2段組裝（Claude v4 300句，初驗過165／輕微128／不過7，虛構歸屬4、列舉漏釋3判返工五批，返工複驗75句過51／輕微24／不過0，虛構歸屬0、列舉漏釋0、定性倒置0，有效輕微107句與名相循環116條、白話相似24句Muse端修，累計法華 V4 600句；只寫V4槽，V3槽不動）；Ver2.120：妙法蓮華經第1段組裝（Claude v4 300句，初驗過133／輕微148／不過19判返工七批，返工複驗不過2再返工第013、018批，第二次複驗過26／輕微4／不過0，虛構歸屬0、列舉漏釋0、定性倒置0，有效輕微132句Muse端修，累計法華 V4 300句；只寫V4槽，V3槽不動）；Ver2.119：解深密經第4段組裝（Claude v4 224句，段末驗收 過151／輕微72／不過1，虛構歸屬0、列舉漏釋0、定性倒置1未達返工門檻，輕微72句與不過1句Muse端修，累計解深密 V4 1,984句全經完成；只寫V4槽，V3槽不動）；Ver2.118：解深密經第3段組裝（Claude v4 577句，初驗過301／輕微272／不過4判返工第053批，返工複驗過21／輕微9／不過0虛構歸屬0，其餘不過3句與「惰」字形2句Muse端修，累計解深密 V4 1,760句；只寫V4槽，V3槽不動）；Ver2.117：解深密經第2段組裝（Claude v4 588句，初驗過309／輕微278／不過1判返工第036批，返工複驗通過虛構歸屬0，卷題2句Muse端修，累計解深密 V4 1,183句；只寫V4槽，V3槽不動）；Ver2.116：大乘大集地藏十輪經第二次抽查修復（列舉口徑依使用者2026-12-23裁決改為本經第一次出現窮舉即可：41句不過重裁降級22、維持19，全經87總名首次未窮舉21個，V4槽修復46句含定性2、其他1、輕微25，待核2句不臆造未改；SQA T98守衛改第一次出現窮舉口徑；V3槽不動）；Ver2.115：解深密經第1段組裝（Claude v4 595句，初驗過300／輕微273／不過22判返工九批，返工複驗270句過127／輕微143／不過0，虛構歸屬0、列舉漏釋0、定性倒置0，卷題4句與SQA T13/T14處置Muse端修，累計解深密 V4 595句；列舉新口徑：法數總名本經第一次出現窮舉，後續只用總名）；Ver2.113：大乘大集地藏十輪經擴大全查修復組裝（抽查240句不過15句觸發第1、3、4段擴大全查：缺陷55句＋輕微70項、第2段不過1句＋輕微13句、十三垢同型4句、列舉守衛全掃補齊30句，V4槽共修復166句，虛構歸屬0；新增SQA T98列舉守衛，法數總名逐項展開全掃2,143句；V3槽不動）；Ver2.112：大乘大集地藏十輪經第4段組裝（Claude v4 343句，段末驗收 過207/輕微121/不過15，虛構歸屬0、列舉漏釋12、定性倒置3判返工六批、返工複驗改動16句 過11/輕微3/不過2再返工第065批、再複驗改動2句 過2/輕微0/不過0，Muse修復組裝，累計十輪 V4 2,143句全經完成）；Ver2.111：大乘大集地藏十輪經第3段組裝（Claude v4 600句，段末驗收 過294/輕微295/不過11，虛構歸屬2、定性倒置5判返工七批、返工複驗改動16句 過6/輕微10/不過0，Muse修復組裝，累計十輪 V4 1,800句）；Ver2.110：大乘大集地藏十輪經第2段組裝（Claude v4 600句，段末驗收 過456/輕微142/不過2，虛構歸屬0、列舉漏釋2、定性倒置0，Muse修復組裝，累計十輪 V4 1,200句）；Ver2.109：大乘大集地藏十輪經第1段組裝（Claude v4 600句，段末驗收 過370/輕微218/不過12，虛構歸屬4、列舉漏釋6、定性倒置2判返工六批、返工複驗改動89句 過36/輕微53/不過0，Muse修復組裝，累計十輪 V4 600句）；Ver2.108：楞伽阿跋多羅寶經第12段組裝（Claude v4 54句，段末驗收 過23/輕微31/不過0，虛構歸屬0，Muse修復組裝，累計楞伽 V4 3,354句全經完成）；Ver2.107：楞伽阿跋多羅寶經第11段組裝（Claude v4 300句，段末驗收 過103/輕微196/不過1，虛構歸屬0，Muse修復組裝，累計楞伽 V4 3,300句）；Ver2.106：楞伽阿跋多羅寶經第10段組裝（Claude v4 300句，段末驗收 過100/輕微194/不過6，虛構歸屬0、定性倒置6判返工四批、返工複驗 過5/輕微13/不過0，Muse修復組裝，累計楞伽 V4 3,000句）；Ver2.105：楞伽阿跋多羅寶經第9段組裝（Claude v4 300句，段末驗收 過163/輕微137/不過0，虛構歸屬0，Muse修復組裝，累計楞伽 V4 2,700句）；Ver2.104：楞伽阿跋多羅寶經第8段組裝（Claude v4 300句，段末驗收 過81/輕微216/不過3，虛構歸屬3判返工三批、返工複驗 過4/輕微11/不過0，Muse修復組裝，累計楞伽 V4 2,400句）；Ver2.103：楞伽阿跋多羅寶經第7段組裝（Claude v4 300句，段末驗收 過93/輕微205/不過2，虛構歸屬2判返工二批、返工複驗 過11/輕微16/不過0，Muse修復組裝，累計楞伽 V4 2,100句）；Ver2.102：解深密經 V3 修訂全經完成合併推送（1,984 句全數修訂；T16n0676 加入 SUTRA_REVISION_DONE 與 SUTRA_V3_REVISION_DONE，V3 標籤顯示「V3」）；Ver2.101：金剛般若波羅蜜經 V3 修訂完成合併推送（459/460 句修訂、1 句判過未改；T08n0235 移出 SUTRA_REVISION_ACTIVE、加入 SUTRA_REVISION_DONE 與 SUTRA_V3_REVISION_DONE，V3 標籤顯示「V3」，ACTIVE 集合為空）；Ver2.100：大佛頂首楞嚴經 V3 修訂完成合併推送（序文 54＋輕微 1,301 句修訂，過 535 句判過未改；T19n0945 移出 SUTRA_REVISION_ACTIVE、加入 SUTRA_REVISION_DONE 與 SUTRA_V3_REVISION_DONE，V3 標籤顯示「V3」）；Ver2.99：大乘大集地藏十輪經 V3 修訂全經完成合併推送（2,139 句修訂、4 句判過未改；T13n0411 加入 SUTRA_REVISION_DONE 與 SUTRA_V3_REVISION_DONE，V3 標籤顯示「V3」）；Ver2.98：楞伽阿跋多羅寶經第6段組裝（Claude v4 300句，段末驗收 過45/輕微251/不過4，虛構歸屬4判返工四批、返工複驗 過5/輕微33/不過0，Muse修復組裝）；Ver2.97：楞伽阿跋多羅寶經第5段組裝（Claude v4 300句，段末驗收 過32/輕微259/不過9，虛構歸屬2判返工二批、返工複驗通過，Muse修復組裝）；Ver2.96：楞伽阿跋多羅寶經第4段組裝（Claude v4 300句，段末驗收 過88/輕微211/不過1，虛構歸屬0，Muse修復組裝）；Ver2.95：楞伽阿跋多羅寶經第3段組裝（Claude v4 300句，段末驗收 過78/輕微219/不過3，虛構歸屬2判返工一批、返工複驗通過，Muse修復組裝）；Ver2.94：楞伽阿跋多羅寶經第2段組裝（Claude v4 300句，段末驗收 過185/輕微107/不過8，虛構歸屬1＋定性倒置2判返工三批、返工複驗通過，Muse修復組裝）；Ver2.93：楞伽阿跋多羅寶經第1段組裝（Claude v4 300句，段末驗收 過185/輕微111/不過4，虛構歸屬0，Muse修復組裝）；Ver2.92：楞伽阿跋多羅寶經 V3 修訂全經完成合併推送（第 1–12 批 hold 累積 3,321 句修訂、33 句判過未改；T16n0670 加入 SUTRA_REVISION_DONE 與 SUTRA_V3_REVISION_DONE，V3 標籤顯示「V3」）；Ver2.91：梵網經菩薩戒本 V3 修訂全經完成合併推送（第 1–2 批 hold 累積 411 句修訂、17 句判過未改；T24n1484 加入 SUTRA_REVISION_DONE 與 SUTRA_V3_REVISION_DONE，V3 標籤顯示「V3」）；Ver2.90：大乘起信論 V3 修訂全經完成合併推送（第 1–2 批 hold 累積 591 句全數修訂；T32n1666 加入 SUTRA_REVISION_DONE 與 SUTRA_V3_REVISION_DONE，V3 標籤顯示「V3」）；Ver2.89：勝鬘師子吼一乘大方便方廣經 V3 修訂全經完成合併推送（第 1–2 批 hold 累積 587 句全數修訂；T12n0353 加入 SUTRA_REVISION_DONE 與 SUTRA_V3_REVISION_DONE，V3 標籤顯示「V3」）；Ver2.88：藥師琉璃光如來本願功德經 V3 修訂全經完成合併推送（220 句修訂、7 句判過未改；T14n0450 加入 SUTRA_REVISION_DONE 與 SUTRA_V3_REVISION_DONE，V3 標籤顯示「V3」）；Ver2.87：佛說阿彌陀經 V3 修訂全經完成合併推送（116 句全數修訂；T12n0366 加入 SUTRA_REVISION_DONE 與 SUTRA_V3_REVISION_DONE，V3 標籤顯示「V3」）；Ver2.86：佛說無量壽經 V3 修訂全經完成合併推送（第 1–3 批 hold 累積 717 句修訂、9 句判過未改；T12n0360 加入 SUTRA_REVISION_DONE 與 SUTRA_V3_REVISION_DONE，V3 標籤顯示「V3」）；Ver2.85：AI 翻譯標頭列新增「‹ 上一句」（下一句左邊，不跨卷、卷首停用，朗讀接續對稱下一句；手機標題短稱改「譯文」＋按鈕內距收緊維持單列；使用者 2026-12-22 11:40 截圖交代）；Ver2.84：法華經 V3 修訂全經完成合併推送（第 1–12 批 hold 累積 3,399 句全數修訂；T09n0262 移出 SUTRA_REVISION_ACTIVE、加入 SUTRA_REVISION_DONE 與 SUTRA_V3_REVISION_DONE，V3 標籤顯示「V3」）；Ver2.83：版本標籤依各經修訂狀態（使用者 2026-12-21 15:35 回報華嚴經誤標「V3 舊版・修訂中」；15:39–15:40 裁示：V3 已用新品質譯好覆蓋舊版者直接標「V3」、V4 直接標「V4」）；新增 SUTRA_V3_REVISION_DONE 名單（初值華嚴經 T10n0279，與含心經的 SUTRA_REVISION_DONE 語意不同）；Ver2.82：法華經 V3 修訂開始（SUTRA_REVISION_ACTIVE 加入 T09n0262）；譯文提示行改全經顯示同一原句「譯文依古註譯出，修訂中，僅供參考，請以原文為準」（使用者 2026-12-21 15:09＋15:16：提醒讀者 AI 譯文未經大和尚驗證、難以保證 100% 正確、讀者須小心謹慎；不分狀態）；Ver2.81：華嚴經 V3 修訂全經完成合併推送（第 9–92 批 hold 累積 25,081 句；全經 27,495 句位中 27,482 句修訂、13 句判過未改；SUTRA_REVISION T10n0279 翻 DONE，修訂中提示撤下）；Ver2.80：舊版 Safari 相容修復（splitTextForTts 移除 lookbehind、隨讀勾選高亮改 class 切換；阿護 2026-12-21 巡檢發現）；Ver2.79：譯文提示文案改版（使用者 2026-12-21 核准：依古大德註疏譯出、持續修訂中、僅供參考、義理以經文與註疏原文為準）；Ver2.78：占察善惡業報經第2段組裝（Neon Gemini v4 291句，全經741句完成，段末驗收 過162/輕微128/不過1）；Ver2.77：占察善惡業報經第1段組裝（Neon Gemini v4 450句，段末驗收 過272/輕微177/不過1）；Ver2.76：六祖大師法寶壇經第4段組裝（Neon Gemini v4 152句，全經1,502句完成，段末驗收 過28/輕微124/不過0）；Ver2.75：維摩詰所說經第7段對帳修正（第27號補充對帳取嚴 3 句重寫：p0093_s007 三毒實相定性＋能入其中立條、p0096_s003 如斯之惡四項涵蓋、p0100_s001 迹本兩層；計數定案 過13/輕微42/不過7）；Ver2.74：維摩詰所說經第7段組裝（Claude v4 62句，全經1,862句完成，段末驗收 過19/輕微39/不過4，Muse修復組裝）；Ver2.73：維摩詰所說經第6段組裝（Claude v4 300句，返工複驗 過4/輕微12/不過0，Muse修復組裝）；Ver2.72：維摩詰所說經 S5 組裝（Claude v4 300 句，返工複驗 過3/輕微287/不過10，Muse 修復組裝）；Ver2.71：六祖壇經第3段組裝（Neon Gemini v4 450 句，段末驗收 過218/輕微232/不過0）；Ver2.69：六祖壇經 T2 組裝（Neon Gemini v4 450 句，段末驗收 過217/輕微233/不過0）；Ver2.68：受持經句效果改版（撤三重光暈，改金字流光掃過出處行文字；使用者 2026-12-20 18:43 定案）；Ver2.67：維摩詰所說經 S4 組裝（Claude v4 300 句，段末驗收 過0/輕微280/不過20）；Ver2.66：受持經句呼吸光暈第二次加強（背光暈＋字光三層 28px＋字色呼吸，opacity 0.85↔1；使用者 2026-12-20 18:04 回報 Ver2.65「還是不明顯」）；Ver2.65：受持經句呼吸光暈加強（峰值雙層 20px、低點微光、opacity 0.88↔1）；Ver2.64：維摩詰所說經 S3 組裝（Claude v4 300 句，段末驗收 過1/輕微295/不過4）；Ver2.64：祈請受持經句呼吸光暈（prayerBreathe 3 秒明暗往返，祈請頁＋首頁祈請卡共用，reduced-motion 停用；使用者 2026-12-20 截圖要求）
// Ver2.62：維摩詰所說經 S2 組裝（Claude v4 300 句：p0040_s003–p0058_s035；段末驗收 過0/輕微290/不過10 修訂套用；維摩 v4 累計 600 句，S3 維持 v2 待續譯；組裝只寫 V4 槽，V3 槽不動；自動化模式 2026-12-20）
// Ver2.58：版本切換器標籤修復（槽位身分改以 version_id 世代為準 slotGeneration；v3 槽內容修訂至 v4 標準後 prompt_version 如實標 v4.1，舊邏輯誤標「V4 修訂版」致楞嚴 2,455 句雙 V4 按鈕；SQA 新增 T94 標籤唯一性守衛）
// Ver2.61：版本槽內容模型修正（使用者 2026-12-20 裁示）——V3 槽回歸 Muse 修訂線（楞嚴 3,665 句＋金剛 397 句還原 Muse 版 v3，含楞嚴批1 修訂 65 句），V4 槽維持 Claude/Gemini v4；組裝不再以 v4 覆寫 v3 槽；SQA T95 守衛
// Ver2.57：圓覺經 S2 組裝（Claude v4 300 句：p0043_s001–p0109_s002；段末驗收 過20/輕微278/不過2 修訂套用；圓覺 v4 累計 600 句，S3 維持 v2 待續譯；自動化模式 2026-12-20）
// Ver2.56：六祖壇經 T1 組裝（Neon Gemini v4 450 句：p0001_s001–p0055_s002；段末驗收 過219/輕微229/不過2 修訂套用；自動化模式 2026-12-20）
// Ver2.54：金剛經 S2 組裝（Claude v4 10 句：p0123_s001–p0127_s001；驗收 過4/輕微6/不過0 修訂套用；金剛 v4 全經完成 397 句 v4_claude_1＋63 句 v4_muse_1 保留；自動化模式 2026-12-20）
// Ver2.52：楞嚴經 C10 組裝（Claude v4 97 句：卷十 p0025_s004–p0039_s001；識陰第九第十執至全經結尾，C1–C10 全經完成；驗收 過59/輕微37/不過1 修訂套用，v4 累計 3,673 句；自動化模式 2026-12-19）；Ver2.52 修正 p0034_s012 法義引句重複（「又何三界之可戀哉？」連寫兩次，線上驗證發現）
// Ver2.45：楞嚴 C6 組裝（300 句 v4_claude_1：卷七 p0013_s003–卷八 p0020_s012；v4 累計 2,676 句；B 類覆寫 C6 v3 槽；使用者 2026-12-19 核准）
// Ver2.39：楞嚴 C5 組裝（300 句 v4_claude_1，累計 2,376 句）＋C5 句 V3 槽覆寫＋v4 法義流程詞清除 288 句＋SQA T93 流程詞守衛（使用者 2026-12-19 核准）
// Ver2.34：華嚴 V3 修訂第 0 批（26 句誤譯級就地修訂，乙案；使用者 2026-12-19 核准）
// Ver2.32：楞嚴 C2 段 300 句 v4_claude_1 組裝（Claude Code 接手第二段，三層門驗收過149/輕微151/不過0）
// Ver2.28：心經 v4（v4_claude_1）16 句組裝上線（Claude Code 重譯、三層門驗收通過；前端接線認 v4_claude_，SQA T90 擴守衛）
// Ver2.27：楞嚴經 v4（v4_gemini_1）第 2 段 450 句組裝上線（Neon 重譯、三層門驗收通過；同分定性重做 1 句）
// Ver2.25：前端 v4 版本接線修復（builtinVersionRank v4→4、V4 標籤×3、isBuiltinVersion 認 v4_muse_/v4_gemini_），回訪使用者可見 v4；Neon 匯入機械門 T90/T91＋scripts/neon_import 隨附（不進站）
// Ver2.24：「見」字讀音全量盤點修訂（顯見/八還顯見改 jiàn、見在移除 xiàn 鎖定、捉襟見肘等 xiàn 成語鎖定）＋TTS 分段標點回溯切分；Ver2.23 法義 MP3 管線與 Ver2.22 手勢解鎖不變
// Ver2.19：註疏標題列兩列分工（第一列大師選單＋卷次導覽；第二列對齊徽章縮短格式＋ⓘ 圖示鈕；徽章文字完整不截斷）
// ＋鎖屏預設改 10 行封面、鎖屏設定移入偏好分頁（設定分頁六減為五）、鎖屏媒體資訊進度單位改「段」。
// Ver2.18：設定彈窗固定高度＋文字框透明度偏好＋法義朗讀順序改原文→法義並新增「下一句」鈕
// ＋朗讀控制列（主鈕膠囊＋下一句＋隨讀翻譯 switch）＋讀經背景擴及首頁＋首頁目錄鈕 ≡ 圖示＋目錄抽屜純覆蓋層開啟。
// Ver2.17：梵網 F03 S3 訂正輪（捨請三問並陳擴充、傳奧貧不能置應作面註記、claim 原詞與分筆）。
// Ver2.16：註疏對齊說明（註疏框標題列「ⓘ 對齊說明」浮層＋說明書新節：科判式註疏無法逐句對齊的限制說明）。
// Ver2.15：對齊地圖第2批（心經/金剛/圓覺/占察，逐註疏門檻判定；地圖檔見 data/align_maps/）
// ＋手機搜尋「本卷／全經」範圍切換（全經逐卷搜尋＋結果清單跳轉，generation token 防過期結果覆蓋）
// ＋聲紋自製選單（TTS 加註鎖屏無聲音）＋法義解析朗讀按鈕（設定開關，預設隱藏）。
// Ver2.14：頂欄經名簡稱（手機頂欄寬度有限，全名如「大方廣佛華嚴經（八十華嚴）」
// 會擠壓右側圖示群；頂欄改顯示站上通用簡稱，全名保留於目錄/經卡/註疏標題不變）
const SUTRA_SHORT_TITLES = {
  T10n0279: "華嚴經",
  T19n0945: "楞嚴經",
  T08n0235: "金剛經",
  T08n0251: "心經",
  T17n0842: "圓覺經",
  T14n0475: "維摩詰經",
  T13n0411: "地藏十輪經",
  T48n2008: "六祖壇經",
  T16n0670: "楞伽經",
  T17n0839: "占察經",
  T12n0366: "阿彌陀經",
  T32n1666: "起信論",
  T09n0262: "法華經",
  T16n0676: "解深密經",
  T12n0353: "勝鬘經",
  T14n0450: "藥師經",
  T12n0360: "無量壽經",
  T24n1484: "梵網戒本",
  T48n2010: "信心銘",
  T48n2014: "證道歌",
  T13n0412: "地藏本願經",
  T14n0452: "彌勒上生經",
  T14n0454: "彌勒下生經",
  T12n0365: "觀無量壽經",
  T26n1524: "往生論",
  T12n0374: "大般涅槃經",
};
function topbarSutraShortTitle(bundle) {
  const sid = bundle?.sutra?.sutra_id || state.currentSutraId || "";
  return SUTRA_SHORT_TITLES[sid] || bundle?.sutra?.sutra_title || "大正新脩大藏經";
}
// 經末附文標示登記表：正文結束後附錄的咒文/功德文等，讀者易誤以為跳到別部經，
// 於附文第一段之前插入分隔標示。只登記已逐段查證邊界者；fromPara 為附文起段號
// （sentence_id 的 p 編號）。佛說阿彌陀經：正文止於 p0022「作禮而去」，
// p0023 經題重出，p0024 起為往生咒附文（2026-12-26 查證）。
const APPENDIX_MARKERS = {
  T12n0366: [{ fascicle: 1, fromPara: 24, label: "經末附文・往生咒" }],
};
function appendixMarkerForParagraph(sutraId, fascicle, para) {
  const markers = APPENDIX_MARKERS[sutraId] || [];
  const firstSid = para?.sentences?.[0]?.sentence_id || "";
  const m = firstSid.match(/_(\d{3})_p(\d{4})_/);
  if (!m) return null;
  const paraFascicle = Number(m[1]);
  const paraNum = Number(m[2]);
  return markers.find((mk) => mk.fascicle === paraFascicle && mk.fromPara === paraNum && Number(fascicle) === paraFascicle) || null;
}
// Ver1.81：統一實心 SVG 圖示（深棕 #5d3c1a；容器米白 #fdf6e3），與 index.html 同一套路徑
const UICO = {
  // Ver2.07：設定圖示齒輪改法輪（八輻線條，與頂欄其他圖示同尺寸同線寬）
  wheel: '<svg class="uico uico-stroke" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.4"/><path d="M12 3v6.6M12 14.4V21M3 12h6.6M14.4 12H21M5.6 5.6l4.7 4.7M13.7 13.7l4.7 4.7M18.4 5.6l-4.7 4.7M10.3 13.7l-4.7 4.7"/></svg>',
  speaker: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4.5v-15L8 9H4zm12.5-.8a4.6 4.6 0 0 1 0 7.6l-1.3-1.5a2.8 2.8 0 0 0 0-4.6l1.3-1.5zm2.5-2.7a8.4 8.4 0 0 1 0 13l-1.3-1.5a6.6 6.6 0 0 0 0-10L19 5.5z"/></svg>',
  play: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
  stop: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/></svg>',
  refresh: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.65 6.35A7.95 7.95 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>',
  skip: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l8.5 6L6 18V6zm9.5 0H18v12h-2.5z"/></svg>',
  repeat: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>',
  search: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3a7.5 7.5 0 1 0 4.6 13.5l4.7 4.7a1.8 1.8 0 0 0 2.5-2.5l-4.7-4.7A7.5 7.5 0 0 0 10.5 3zm0 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z"/></svg>',
  trash: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>',
  key: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>',
  sparkle: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/></svg>',
  book: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/></svg>',
  lotus: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4c1.3 1.9 2 3.9 2 5.9 0 2.5-.8 4.8-2 6.8-1.2-2-2-4.3-2-6.8C10 7.9 10.7 5.9 12 4zm-7.2 3.2c2.2.6 4 1.7 5.3 3.3 1.5 1.9 2.3 4.1 2.5 6.5-2.3-.3-4.4-1.2-6-2.8C5.1 12.7 4.3 10.2 4.8 7.2zm14.4 0c.5 3-.3 5.5-1.8 7-1.6 1.6-3.7 2.5-6 2.8.2-2.4 1-4.6 2.5-6.5 1.3-1.6 3.1-2.7 5.3-3.3zM4 18.5c2.5 1.2 5.2 1.8 8 1.8s5.5-.6 8-1.8c-.8 1.6-2 2.7-3.6 3.4-1.3.5-2.8.8-4.4.8s-3.1-.3-4.4-.8C6 21.2 4.8 20.1 4 18.5z"/></svg>',
  article: '<svg class="uico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>',
};

const FOLLOW_TTS_TRANS_KEY = "buddhasutra_follow_tts_trans";

// 安全讀取 localStorage：舊裝置或封鎖 Cookie 時存取可能直接拋錯，
// 若發生在腳本載入期（下方 state 等物件初始化）會讓整支程式停擺，故一律經此函式。
function safeLocalGet(key) {
  try {
    return localStorage.getItem(key) || "";
  } catch {
    return "";
  }
}

function safeLocalSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

function safeLocalRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch {}
}

const state = {
  isBackendAvailable: false,
  userApiKey: safeLocalGet("buddhasutra_gemini_api_key"),
  userModel: safeLocalGet("buddhasutra_gemini_model") || "gemini-3.5-flash-lite",
  lastUsedModel: "",
  modelProbeResults: {}, // model -> { ok, status, http_status, latency_ms, message }
  modelProbeRunning: false,
  modelProbeRunId: 0,
  nvidiaApiKey: safeLocalGet("buddhasutra_nvidia_api_key"),
  nvidiaProxyUrl: (
    safeLocalGet("buddhasutra_nvidia_proxy_url") ||
    "https://nvidia-nim-proxy.seantang-mal.workers.dev"
  ).replace(/\/+$/, ""),
  nvidiaModel: safeLocalGet("buddhasutra_nvidia_model") || "nvidia/nemotron-3-ultra-550b-a55b",
  lastUsedNvidiaModel: "",
  nvidiaProbeResults: {},
  nvidiaProbeRunning: false,
  nvidiaProbeRunId: 0,
  groqApiKey: safeLocalGet("buddhasutra_groq_api_key"),
  groqModel: safeLocalGet("buddhasutra_groq_model") || "qwen/qwen3.8-27b",
  lastUsedGroqModel: "",
  activeApiTab: "gemini",
  catalog: null,
  currentSutraId: "T10n0279",
  currentFascicle: 1,
  expandedFascicleSutraId: null,
  bundle: null, // { sutra, masters, commentaries, translations, fascicle_count, local_fascicles }
  selectedMasterId: null,
  masterSelectionManual: false, // 使用者手動切換註疏後為 true，品級預設覆寫不再自動改選（切經重置）
  commFull: null, // { master, juan, total_juans, paragraphs, local_juans, fetched_from_cbeta }
  commLoadToken: 0, // Ver2.13：註疏載入世代序號（世代守衛：舊載入完成後不得套用，防外來句 id 污染譯文面板）
  alignMap: null, // Ver2.11：譯文 citations 靜態對齊地圖 { sutra_id, map }（確定性對齊優先）
  alignMapSutraId: null,
  alignMapAttempted: false,
  commCursorIdx: 0,
  commAlignedIdx: null,
  commMatchedPhrase: null,
  commAlignMode: "", // "forward" | "global" | "hold" | ""
  activeSentenceId: null,
  lockedSentenceId: null,
  followTtsTranslation: safeLocalGet(FOLLOW_TTS_TRANS_KEY) !== "0",
  translatingSet: new Set(),
  commentaryGuides: {}, // para_id -> record
  kbSearchTimer: null,
  llmStatus: null,
};

const els = {
  catalogTree: document.getElementById("catalogTree"),
  kbStatsBadge: document.getElementById("kbStatsBadge"),
  prevFascicleBtn: document.getElementById("prevFascicleBtn"),
  fascicleSelect: document.getElementById("fascicleSelect"),
  nextFascicleBtn: document.getElementById("nextFascicleBtn"),
  cbetaToast: document.getElementById("cbetaToast"),
  masterPickerAnchor: document.getElementById("masterPickerAnchor"),
  masterPickerBtn: document.getElementById("masterPickerBtn"),
  masterPopupMenu: document.getElementById("masterPopupMenu"),
  mastersChips: document.getElementById("mastersChips"),
  sutraContent: document.getElementById("sutraContent"),
  aiPanelWrap: document.getElementById("aiPanelWrap"),
  toggleAiCollapseBtn: document.getElementById("toggleAiCollapseBtn"),
  followTtsTransChk: document.getElementById("followTtsTransChk"),
  analysisPanel: document.getElementById("analysisPanel"),
  commMasterTitle: document.getElementById("commMasterTitle"),
  commAlignBadge: document.getElementById("commAlignBadge"),
  prevCommJuanBtn: document.getElementById("prevCommJuanBtn"),
  commJuanSelect: document.getElementById("commJuanSelect"),
  nextCommJuanBtn: document.getElementById("nextCommJuanBtn"),
  commFullBody: document.getElementById("commFullBody"),
  providerSelect: document.getElementById("providerSelect"),
  llmStatusBadge: document.getElementById("llmStatusBadge"),
  searchBoxWrap: document.getElementById("searchBoxWrap"),
  searchInput: document.getElementById("searchInput"),
  kbSearchDropdown: document.getElementById("kbSearchDropdown"),
  jumpParaInput: document.getElementById("jumpParaInput"),
  jumpParaBtn: document.getElementById("jumpParaBtn"),
  // 佛經原文朗讀（Web Speech API）
  ttsBar: document.getElementById("ttsBar"),
  ttsPlayBtn: document.getElementById("ttsPlayBtn"),
  ttsStopBtn: document.getElementById("ttsStopBtn"),
  ttsRateSelect: document.getElementById("ttsRateSelect"),
  ttsRateLabel: document.getElementById("ttsRateLabel"),
  ttsGenderToggle: document.getElementById("ttsGenderToggle"),
  ttsVoiceSelect: document.getElementById("ttsVoiceSelect"),
  ttsLoopModeSelect: document.getElementById("ttsLoopModeSelect"),
  ttsLoopModeLabel: document.getElementById("ttsLoopModeLabel"),
  openTtsDictBtn: document.getElementById("openTtsDictBtn"),
  bopomofoToggleBtn: document.getElementById("bopomofoToggleBtn"),
  tabTtsDictBtn: document.getElementById("tabTtsDictBtn"),
  ttsDictSettingsPane: document.getElementById("ttsDictSettingsPane"),
  ttsDictSrcInput: document.getElementById("ttsDictSrcInput"),
  ttsDictReadInput: document.getElementById("ttsDictReadInput"),
  ttsDictAddBtn: document.getElementById("ttsDictAddBtn"),
  ttsDictTestBtn: document.getElementById("ttsDictTestBtn"),
  ttsDictStatusMsg: document.getElementById("ttsDictStatusMsg"),
  ttsDictCustomList: document.getElementById("ttsDictCustomList"),
  ttsDictBuiltinSummary: document.getElementById("ttsDictBuiltinSummary"),
  // BYOK
  byokBtn: document.getElementById("byokBtn"),
  byokModal: document.getElementById("byokModal"),
  closeByokModalBtn: document.getElementById("closeByokModalBtn"),
  appModeLabel: document.getElementById("appModeLabel"),
  tabGeminiBtn: document.getElementById("tabGeminiBtn"),
  tabNvidiaBtn: document.getElementById("tabNvidiaBtn"),
  tabGroqBtn: document.getElementById("tabGroqBtn"),
  geminiSettingsPane: document.getElementById("geminiSettingsPane"),
  nvidiaSettingsPane: document.getElementById("nvidiaSettingsPane"),
  groqSettingsPane: document.getElementById("groqSettingsPane"),
  byokApiKeyInput: document.getElementById("byokApiKeyInput"),
  toggleKeyVisibilityBtn: document.getElementById("toggleKeyVisibilityBtn"),
  byokModelSelect: document.getElementById("byokModelSelect"),
  byokCustomModelInput: document.getElementById("byokCustomModelInput"),
  modelProbeSummary: document.getElementById("modelProbeSummary"),
  reprobeModelsBtn: document.getElementById("reprobeModelsBtn"),
  saveByokKeyBtn: document.getElementById("saveByokKeyBtn"),
  testByokKeyBtn: document.getElementById("testByokKeyBtn"),
  clearByokKeyBtn: document.getElementById("clearByokKeyBtn"),
  byokStatusMsg: document.getElementById("byokStatusMsg"),
  // NVIDIA NIM
  nvidiaApiKeyInput: document.getElementById("nvidiaApiKeyInput"),
  nvidiaProxyUrlInput: document.getElementById("nvidiaProxyUrlInput"),
  toggleNvidiaKeyVisibilityBtn: document.getElementById("toggleNvidiaKeyVisibilityBtn"),
  nvidiaModelSelect: document.getElementById("nvidiaModelSelect"),
  nvidiaCustomModelInput: document.getElementById("nvidiaCustomModelInput"),
  nvidiaProbeSummary: document.getElementById("nvidiaProbeSummary"),
  reprobeNvidiaModelsBtn: document.getElementById("reprobeNvidiaModelsBtn"),
  saveNvidiaKeyBtn: document.getElementById("saveNvidiaKeyBtn"),
  testNvidiaKeyBtn: document.getElementById("testNvidiaKeyBtn"),
  clearNvidiaKeyBtn: document.getElementById("clearNvidiaKeyBtn"),
  nvidiaStatusMsg: document.getElementById("nvidiaStatusMsg"),
  // Groq（Ver2.169）
  groqApiKeyInput: document.getElementById("groqApiKeyInput"),
  toggleGroqKeyVisibilityBtn: document.getElementById("toggleGroqKeyVisibilityBtn"),
  groqModelSelect: document.getElementById("groqModelSelect"),
  groqCustomModelInput: document.getElementById("groqCustomModelInput"),
  saveGroqKeyBtn: document.getElementById("saveGroqKeyBtn"),
  testGroqKeyBtn: document.getElementById("testGroqKeyBtn"),
  clearGroqKeyBtn: document.getElementById("clearGroqKeyBtn"),
  groqStatusMsg: document.getElementById("groqStatusMsg"),
  exportKbBtn: document.getElementById("exportKbBtn"),
  importKbInput: document.getElementById("importKbInput"),
  kbStorageStats: document.getElementById("kbStorageStats"),
  translateGroupModeSelect: document.getElementById("translateGroupModeSelect"),
  translateGroupModeHint: document.getElementById("translateGroupModeHint"),
  batchModalGroupModeSelect: document.getElementById("batchModalGroupModeSelect"),
  // 手機版 UI 元件（Ver2.05：頂欄 ☰ 目錄鈕移除，目錄由底部「目錄」分頁開啟抽屜）
  mobileSidebarCloseBtn: document.getElementById("mobileSidebarCloseBtn"),
  mobileDrawerBackdrop: document.getElementById("mobileDrawerBackdrop"),
  mobileBottomNav: document.getElementById("mobileBottomNav"),
  mobileNavMenuBtn: document.getElementById("mobileNavMenuBtn"),
  mobileSentenceBar: document.getElementById("mobileSentenceBar"),
  mobileSentencePreview: document.getElementById("mobileSentencePreview"),
  mobileSentenceCloseBtn: document.getElementById("mobileSentenceCloseBtn"),
  mobileGoAiBtn: document.getElementById("mobileGoAiBtn"),
  mobileReadFromBtn: document.getElementById("mobileReadFromBtn"),
  readFromSentenceBtn: document.getElementById("readFromSentenceBtn"),
  ttsPrevSentenceBtn: document.getElementById("ttsPrevSentenceBtn"),
  ttsNextSentenceBtn: document.getElementById("ttsNextSentenceBtn"),
  mobileBatchTranslateBtn: document.getElementById("mobileBatchTranslateBtn"),
  desktopBatchTranslateBtn: document.getElementById("desktopBatchTranslateBtn"),
  mobileGoCommBtn: document.getElementById("mobileGoCommBtn"),
  batchTranslateBanner: document.getElementById("batchTranslateBanner"),
  batchTranslateBannerText: document.getElementById("batchTranslateBannerText"),
  batchTranslateSkipBtn: document.getElementById("batchTranslateSkipBtn"),
  batchTranslateStopBtn: document.getElementById("batchTranslateStopBtn"),
  batchTranslateModal: document.getElementById("batchTranslateModal"),
  closeBatchModalBtn: document.getElementById("closeBatchModalBtn"),
  batchModalDesc: document.getElementById("batchModalDesc"),
  batchModalModelHint: document.getElementById("batchModalModelHint"),
  batchStartSkipBtn: document.getElementById("batchStartSkipBtn"),
  batchStartRetranslateBtn: document.getElementById("batchStartRetranslateBtn"),
  batchCancelBtn: document.getElementById("batchCancelBtn"),
};

const STOP_PHRASES = new Set([
  "爾時", "一時", "如是我聞", "復次", "佛言", "白佛言", "所謂", "何以故",
  "阿難", "世尊", "佛告", "爾時世尊", "是故", "云何",
]);

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ==================== Ver1.93 缺字顯示正規化（tofu □ 修復） ====================
// iPhone 系統字型（PingFang TC / Songti TC）缺 CJK 擴展 B 以上與私用區字形，
// CBETA 原文與站內譯文中的生僻字會顯示為 □。此處於「渲染時」把缺字換成通行字，
// 不改原始資料與 sentence_id 對齊；朗讀（normalizeSutraPronunciation）、搜尋與
// 註疏對齊（applyGlyphMapForMatch）同步套用同一對照。
// 對照分級：1 = 異體/有據代字（靜默替換）；2 = 同音/推定代字（虛線底線＋原字提示）；
// 3 = 讀音未明（以 ◈ 標示缺字位置，提示保留原字與碼位）。
// 對照表證據：Unihan 異體、CBETA rdg 異文、譯文對照、Unihan 讀音同音代字（詳 QA 總表）。
const GLYPH_DISPLAY_MAP = {
  "䗶": ["蠟",1,"酥蠟，異體字"],
  "㧌": ["撈",2,"以手㧌之，南本異文校讀作撈"],
  "𦶇": ["茸",1,"兜羅茸，異體字"],
  "𪎭": ["糜",1,"粟糜，異體字"],
  "𣫘": ["殼",1,"無明殼，異體字"],
  "𪉖": ["鹵",1,"沙鹵，組字式[鹵/土]"],
  "𠲿": ["吮",1,"吮乳、吮角，異體字"],
  "󰐶": ["漁",2,"羅網漁捕，私用區缺字依南本作漁"],
  "󰖊": ["隸",2,"陀羅尼音譯私用區缺字，依同呪異譯作隸"],
  "󰐂": ["低",2,"菴摩賴低，私用區缺字依同呪異譯作低"],
  "𥼝": ["◈",3],
  "𮜑": ["◈",3],
  "𨄔": ["◈",3],
  "𭉨": ["◈",3],
  "𣚦": ["◈",3],
  "𦭽": ["◈",3],
  "𤬪": ["◈",3],
  "𡃧": ["◈",3],
  "𤊟": ["◈",3],
  "𢴤": ["掁",1],
  "𠻬": ["羅",1],
  "𠪩": ["里",1],
  "󰉓": ["麨",1],
  "𠷐": ["◈",3],
  "𣰽": ["◈",3],
  "𣰆": ["◈",3],
  "𦀟": ["◈",3],
  "𱶐": ["◈",3],
  "󱶐": ["◈",3],
  "󰸛": ["◈",3],
  "𨍮": ["輻",1],
  "𤴲": ["疳",2],
  "󰐈": ["灮",2],
  "󰊉": ["◈",3],
  "𠫤": ["惜",1],
  "㐀": ["丘",1],
  "㐅": ["五",1],
  "㐫": ["凶",1],
  "㐮": ["襄",1],
  "㐯": ["庸",1],
  "㐱": ["鬒",1],
  "㐴": ["攀",1],
  "㐵": ["儒",1],
  "㐷": ["傌",1],
  "㐽": ["偑",1],
  "㑄": ["侮",1],
  "㑩": ["儸",1],
  "㒋": ["廝",1],
  "㒚": ["穩",1],
  "㒰": ["全",1],
  "㒲": ["財",1],
  "㒷": ["興",1],
  "㓁": ["网",1],
  "㓓": ["湳",1],
  "㓖": ["滭",1],
  "㓗": ["潔",1],
  "㓟": ["披",1],
  "㓮": ["彫",1],
  "㓷": ["劓",1],
  "㓸": ["斲",1],
  "㔱": ["斞",1],
  "㔾": ["節",2],
  "㕑": ["廚",2],
  "㕚": ["爪",1],
  "㕞": ["刷",1],
  "㖊": ["噚",1],
  "㖞": ["喎",1],
  "㗁": ["顎",2,"如來口上㗁有大人相"],
  "㗌": ["至",2,"咒語音譯字"],
  "㗖": ["啖",1],
  "㗚": ["哩",2,"咒語音譯字"],
  "㗳": ["嗒",1],
  "㘁": ["嘷",2],
  "㘅": ["銜",1],
  "㘑": ["哩",2,"咒語音譯字"],
  "㘕": ["懵",2],
  "㙮": ["塔",1],
  "㙳": ["轗",1],
  "㚝": ["奎",1],
  "㚣": ["姣",1],
  "㛀": ["媰",1],
  "㛛": ["娠",1],
  "㛤": ["孋",1],
  "㜑": ["婆",2,"犍闥㜑城即乾闥婆城"],
  "㜸": ["孽",2,"心魔自起深㜸"],
  "㝃": ["娩",1],
  "㝛": ["宿",1],
  "㝦": ["寯",1],
  "㝵": ["礙",1],
  "㝹": ["耨",2,"阿㝹樓馱（Aniruddha）之音譯字"],
  "㞐": ["居",1],
  "㟗": ["邠",1],
  "㟢": ["埼",1],
  "㟥": ["嵾",1],
  "㠊": ["嶇",1],
  "㠯": ["以",1],
  "㠶": ["帆",1],
  "㡎": ["幓",1],
  "㡘": ["簾",2],
  "㡿": ["斥",1],
  "㢡": ["將",2,"提㢡阿難"],
  "㣶": ["邅",1],
  "㣺": ["心",1],
  "㣼": ["忍",1],
  "㤒": ["笨",1],
  "㤖": ["懧",1],
  "㤭": ["憍",1],
  "㤵": ["慈",1],
  "㤽": ["懤",1],
  "㥃": ["悶",1],
  "㥒": ["才",2,"我之不㥒無窮"],
  "㥪": ["慺",1],
  "㥲": ["瞋",1],
  "㥵": ["慁",1],
  "㦧": ["憯",1],
  "㧃": ["收",1],
  "㧑": ["撝",1],
  "㧖": ["扼",1],
  "㧛": ["攬",2],
  "㧜": ["擸",1],
  "㧣": ["秼",2],
  "㧰": ["擽",1],
  "㨉": ["抿",1],
  "㨗": ["捷",1],
  "㨝": ["楔",2],
  "㨫": ["攬",2],
  "㨼": ["撂",1],
  "㩁": ["搉",1],
  "㩜": ["攬",1],
  "㪅": ["更",1],
  "㪯": ["舉",1],
  "㫃": ["偃",1],
  "㫋": ["旃",1],
  "㫚": ["曶",1],
  "㬅": ["曼",1],
  "㬱": ["朁",1],
  "㬵": ["膠",2],
  "㭊": ["析",1],
  "㭎": ["棡",1],
  "㭏": ["椲",1],
  "㭑": ["枺",1],
  "㭒": ["耜",1],
  "㭨": ["椰",1],
  "㮈": ["捺",2],
  "㮣": ["概",2],
  "㯃": ["漆",1],
  "㯭": ["櫓",1],
  "㯶": ["棕",1],
  "㯽": ["檳",1],
  "㰍": ["櫳",1],
  "㱩": ["殰",1],
  "㱿": ["殼",1],
  "㲉": ["卵",2],
  "㲒": ["菢",2],
  "㲓": ["毧",1],
  "㲲": ["氎",2,"白氎（棉布）；異文作疊"],
  "㲿": ["瀇",1],
  "㳄": ["涎",1],
  "㳔": ["濧",1],
  "㳕": ["灡",1],
  "㳡": ["濄",1],
  "㳷": ["泯",2],
  "㳽": ["瀰",1],
  "㴋": ["潚",1],
  "㴑": ["溯",1],
  "㴔": ["潝",1],
  "㵎": ["澗",1],
  "㵒": ["沸",1],
  "㵱": ["漂",1],
  "㶉": ["鸂",1],
  "㶿": ["勃",2],
  "㷉": ["熨",1],
  "㷠": ["燐",1],
  "㷪": ["臇",2],
  "㻅": ["璯",1],
  "㻛": ["湯",1],
  "㼼": ["甄",2],
  "㽣": ["域",1],
  "㽽": ["痼",1],
  "㿟": ["皦",1],
  "㿷": ["糙",1],
  "䀋": ["鹽",1],
  "䀠": ["瞿",1],
  "䀢": ["瞬",1],
  "䀹": ["睫",1],
  "䁖": ["瞜",1],
  "䂓": ["規",1],
  "䂫": ["夯",1],
  "䃅": ["磾",1],
  "䃘": ["硜",1],
  "䄃": ["殃",1],
  "䄍": ["蜡",1],
  "䄺": ["稊",1],
  "䅟": ["穇",1],
  "䅶": ["耨",2],
  "䆋": ["秋",1],
  "䆫": ["窗",1],
  "䇲": ["筴",1],
  "䇿": ["策",1],
  "䈇": ["罩",1],
  "䉤": ["籔",1],
  "䉵": ["饌",1],
  "䊜": ["糰",1],
  "䋲": ["繩",1],
  "䌥": ["縯",1],
  "䌫": ["纜",1],
  "䌷": ["紬",1],
  "䌸": ["縳",1],
  "䌹": ["絅",1],
  "䌽": ["綵",1],
  "䍁": ["繸",1],
  "䏓": ["朊",1],
  "䏕": ["飪",1],
  "䏝": ["膞",1],
  "䐪": ["臇",1],
  "䐰": ["饈",1],
  "䑃": ["朦",1],
  "䑛": ["舐",2,"以舌抵物曰䑛，舐之義"],
  "䒒": ["苕",1],
  "䓓": ["薵",1],
  "䓕": ["薳",1],
  "䓖": ["藭",1],
  "䓨": ["罃",1],
  "䓾": ["莎",1],
  "䔉": ["蒜",2,"五辛：蔥、韭、䔉、薤、興渠"],
  "䕌": ["稚",1],
  "䕭": ["蕁",1],
  "䖈": ["虐",1],
  "䖍": ["虔",1],
  "䖏": ["處",1],
  "䖣": ["蚤",1],
  "䖧": ["蛆",1],
  "䗍": ["螺",1],
  "䗖": ["螮",1],
  "䘑": ["脈",2],
  "䘚": ["卒",1],
  "䘠": ["袚",1],
  "䘺": ["綻",1],
  "䙓": ["襬",1],
  "䙝": ["褻",1],
  "䚶": ["訞",1],
  "䛡": ["話",1],
  "䛷": ["該",2],
  "䛻": ["誘",1],
  "䛼": ["譭",1],
  "䜊": ["嘈",1],
  "䜣": ["訢",1],
  "䜩": ["讌",1],
  "䜶": ["豇",1],
  "䝋": ["豵",1],
  "䝙": ["貙",1],
  "䝜": ["狻",1],
  "䝤": ["獠",1],
  "䞐": ["賰",1],
  "䞓": ["赬",1],
  "䟢": ["躎",1],
  "䟦": ["跋",1],
  "䟽": ["疏",1],
  "䠊": ["剕",1],
  "䠱": ["躅",1],
  "䢙": ["敗",1],
  "䣩": ["醇",1],
  "䤠": ["鍺",1],
  "䥀": ["捵",1],
  "䥐": ["牟",1],
  "䥨": ["鑢",1],
  "䥽": ["鏺",1],
  "䦆": ["钁",1],
  "䦓": ["覘",1],
  "䨘": ["霰",1],
  "䨱": ["覆",1],
  "䩄": ["靦",1],
  "䪿": ["囟",1],
  "䬒": ["颼",1],
  "䬡": ["翥",1],
  "䭾": ["陀",1],
  "䮚": ["楞",2,"䮚伽城即楞伽城"],
  "䯄": ["騧",1],
  "䯊": ["珂",2],
  "䯌": ["尻",1],
  "䰗": ["鬮",1],
  "䰞": ["煮",1],
  "䱅": ["鮇",1],
  "䱇": ["鱔",2],
  "䱷": ["漁",1],
  "䱽": ["鯧",1],
  "䲝": ["鯧",2],
  "䲠": ["鰆",1],
  "䲡": ["魷",2],
  "䲣": ["漁",2],
  "䳘": ["鵝",1],
  "䴔": ["鵁",1],
  "䴕": ["鴷",1],
  "䴖": ["鶄",1],
  "䴗": ["鶪",1],
  "䴘": ["鷈",1],
  "䴙": ["鷿",2],
  "䴸": ["麩",1],
  "䶏": ["涕",1],
  "䶩": ["嚌",2],
  "䶮": ["龑",1],
  "𠃊": ["尹",2,"音譯/罕用字，同音代字"],
  "𠃔": ["允",2,"義亦𠃔當"],
  "𠇍": ["今",2],
  "𠊷": ["至",2,"音譯/罕用字，同音代字"],
  "𠍴": ["除",2,"疑盡悔𠍴"],
  "𠎝": ["愆",2,"不染於𠎝尤"],
  "𠐻": ["囝",2,"音譯/罕用字，同音代字"],
  "𠒎": ["洪",2,"長𠒎短；平行文本作纖洪長短"],
  "𠔃": ["兮",1],
  "𠕋": ["冊",1],
  "𠗂": ["賀",2,"音譯/罕用字，同音代字"],
  "𠗉": ["協",2,"音譯/罕用字，同音代字"],
  "𠗦": ["憑",1],
  "𠗨": ["渫",1],
  "𠘕": ["西",2,"音譯/罕用字，同音代字"],
  "𠜳": ["崩",2,"音譯/罕用字，同音代字"],
  "𠠪": ["剜",2,"音譯/罕用字，同音代字"],
  "𠢕": ["務",1],
  "𠩋": ["斥",1],
  "𠮳": ["滿",2],
  "𠯗": ["咂",1],
  "𠱚": ["哢",2,"音譯/罕用字，同音代字"],
  "𠴊": ["◈",3,"悉曇字母音節，讀音未明"],
  "𠻱": ["伶",2,"音譯/罕用字，同音代字"],
  "𠻳": ["嚦",2,"舌自絞𠻳；即組字式[口*隸]"],
  "𠼐": ["哩",2,"咒語音譯字"],
  "𠼝": ["哩",2,"咒語音譯字"],
  "𠽱": ["噻",2],
  "𠾆": ["哩",2,"咒語音譯字"],
  "𠿒": ["◈",3,"地獄聲響擬聲字，讀音未明"],
  "𠿘": ["嘴",2,"音譯/罕用字，同音代字"],
  "𡀍": ["愈",1],
  "𡀔": ["路",2],
  "𡂡": ["樹",2,"音譯/罕用字，同音代字"],
  "𡃤": ["喇",2],
  "𡄣": ["迷",2,"音譯/罕用字，同音代字"],
  "𡇪": ["藏",2,"T20n1159A 經題「密藏大道心驅策法」之藏"],
  "𡋯": ["勃",2,"欝𡋯之象；異文作燉"],
  "𡍫": ["冊",2,"音譯/罕用字，同音代字"],
  "𡎰": ["哋",2,"法華陀羅尼「涅隷𡎰柅」音譯字"],
  "𡎺": ["竹",2,"音譯/罕用字，同音代字"],
  "𡕏": ["嗓",2,"音譯/罕用字，同音代字"],
  "𡟎": ["醜",2,"妍𡟎狀貌"],
  "𡱁": ["糞",1],
  "𡱈": ["局",1],
  "𡷨": ["峌",1],
  "𡸠": ["壓",2,"以石𡸠之、𡸠山地獄"],
  "𡺲": ["峻",2,"高𡺲"],
  "𢄶": ["化",2,"音譯/罕用字，同音代字"],
  "𢆯": ["糸",2,"音譯/罕用字，同音代字"],
  "𢇛": ["坼",2,"音譯/罕用字，同音代字"],
  "𢇲": ["迷",2,"音譯/罕用字，同音代字"],
  "𢌞": ["◈",3,"評林「𢌞根者，鳥知涅槃」讀音未明"],
  "𢍉": ["鄙",2,"𢍉陋"],
  "𢔌": ["令",2,"譯文作使/令"],
  "𢕘": ["崔",2,"音譯/罕用字，同音代字"],
  "𢖲": ["忙",2],
  "𢘋": ["特",2,"音譯/罕用字，同音代字"],
  "𢙼": ["杏",2,"音譯/罕用字，同音代字"],
  "𢛡": ["囉",2,"咒語「畔陀那𢛡乞叉那」：rakṣaṇa 之囉"],
  "𢠺": ["博",2,"音譯/罕用字，同音代字"],
  "𢤱": ["壟",2,"維摩「象馬𢤱悷不調」"],
  "𢬵": ["姘",2,"音譯/罕用字，同音代字"],
  "𢭀": ["旋",2],
  "𢯫": ["段",2,"音譯/罕用字，同音代字"],
  "𢱍": ["抓",2,"譯文作抓撮"],
  "𢹂": ["攜",2,"垂手提𢹂、不𢹂一文"],
  "𣃆": ["刳",2,"若鑿若𣃆若斫"],
  "𣇲": ["昏",1],
  "𣍧": ["明",1],
  "𣐬": ["杻",2],
  "𣗥": ["棘",2,"松直𣗥曲"],
  "𣝕": ["尖",2,"音譯/罕用字，同音代字"],
  "𣡩": ["剜",2,"音譯/罕用字，同音代字"],
  "𣢁": ["西",2,"音譯/罕用字，同音代字"],
  "𣣋": ["陵",1],
  "𣧩": ["終",2,"命將𣧩、命𣧩"],
  "𣩠": ["盡",2,"譯文作不減少"],
  "𣯛": ["釐",2],
  "𣲽": ["冗",2,"音譯/罕用字，同音代字"],
  "𣵀": ["涅",1],
  "𣵡": ["汗",2],
  "𣷽": ["浸",1],
  "𣽈": ["如",2,"音譯/罕用字，同音代字"],
  "𤊹": ["勃",2,"音蒲沒反，大也盛也"],
  "𤍜": ["灶",2,"音譯/罕用字，同音代字"],
  "𤏙": ["煖",1],
  "𤑫": ["蓬",2,"𤑫𤊹音薄紅反"],
  "𤗯": ["崔",2,"音譯/罕用字，同音代字"],
  "𤘽": ["鉤",1],
  "𤙖": ["吽",1],
  "𤚲": ["搆",1],
  "𤚼": ["垢",2,"音譯/罕用字，同音代字"],
  "𤛆": ["牦",2,"𤛆牛愛尾"],
  "𤛓": ["擠",2,"𤛓於牛角得幾升乳、牛𤛓乳"],
  "𤛗": ["克",2,"音譯/罕用字，同音代字"],
  "𤟑": ["力",2,"音譯/罕用字，同音代字"],
  "𤥭": ["車",2,"音譯/罕用字，同音代字"],
  "𣍿": ["睞",1],
  "𤦲": ["磲",1],
  "𨁂": ["躍",1],
  "𤧑": ["鈴",2,"𤧑鐸"],
  "𤨏": ["瑣",2,"𤨏末"],
  "𤱶": ["畎",2,"舜發於𤱶畝之中"],
  "𤳖": ["扳",2,"音譯/罕用字，同音代字"],
  "𤴯": ["幻",2,"音譯/罕用字，同音代字"],
  "𤴻": ["桃",2,"音譯/罕用字，同音代字"],
  "𤴽": ["病",2,"舌𤴽；譯文作舌病"],
  "𤻲": ["療",2,"𤻲治"],
  "𤼣": ["攣",1],
  "𤿺": ["簸",1],
  "𥄝": ["面",2,"音譯/罕用字，同音代字"],
  "𥅟": ["狡",2,"音譯/罕用字，同音代字"],
  "𥇒": ["潔",2,"音譯/罕用字，同音代字"],
  "𥈇": ["堧",2,"音譯/罕用字，同音代字"],
  "𥈑": ["猴",2,"音譯/罕用字，同音代字"],
  "𥌊": ["盼",1],
  "𥎞": ["盾",1],
  "𥏹": ["狡",2,"音譯/罕用字，同音代字"],
  "𥢶": ["快",2,"音譯/罕用字，同音代字"],
  "𥣪": ["攪",2,"以山為𥣪、𥣪乳海"],
  "𥧌": ["寐",1],
  "𥨊": ["息",2,"抱持𥨊臥、不可停𥨊"],
  "𥯤": ["葦",2,"竹𥯤；讀音 wěi"],
  "𦓷": ["耘",1],
  "𦕈": ["微",2,"幽𦕈；譯文作幽微"],
  "𦘕": ["畫",1],
  "𦙆": ["尺",2,"音譯/罕用字，同音代字"],
  "𦝣": ["恰",2,"音譯/罕用字，同音代字"],
  "𦝨": ["接",2,"音譯/罕用字，同音代字"],
  "𦟛": ["充",2,"雙臂𦟛長、纖𦟛齊等"],
  "𦢊": ["雹",2,"音譯/罕用字，同音代字"],
  "𦦨": ["纓",2,"華嚴「寶𦦨華網」：華纓之纓"],
  "𦵔": ["肴",1],
  "𦼮": ["稈",1],
  "𦾨": ["溺",2,"沈𦾨；他處作沈溺"],
  "𦾵": ["穹",2,"音譯/罕用字，同音代字"],
  "𦿔": ["蔽",2,"如衣之𦿔醜"],
  "𧂐": ["薪",1],
  "𧄼": ["凳",2,"音譯/罕用字，同音代字"],
  "𧈻": ["蚊",2],
  "𧉑": ["太",2,"音譯/罕用字，同音代字"],
  "𧋐": ["昔",2,"音譯/罕用字，同音代字"],
  "𧌃": ["匝",2,"音譯/罕用字，同音代字"],
  "𧌘": ["吠",2,"音譯/罕用字，同音代字"],
  "𧏙": ["螳",2,"𧏙蜋化蟬"],
  "𧔥": ["未",2,"音譯/罕用字，同音代字"],
  "𧞽": ["遲",1],
  "𧢻": ["觸",2,"熏藥烟𧢻、隨𧢻有緣眾生"],
  "𧣦": ["交",2,"音譯/罕用字，同音代字"],
  "𧤩": ["鰥",1],
  "𧦹": ["鉢",2],
  "𧧌": ["◈",3,"X35n0652 作者「清 𧧌震述」之人名用字，讀音未明"],
  "𧧸": ["別",2,"音譯/罕用字，同音代字"],
  "𧪠": ["愱",1],
  "𧮂": ["讒",2,"聽次妃之𧮂、為嫡所𧮂"],
  "𧮡": ["斗",2,"音譯/罕用字，同音代字"],
  "𧷤": ["賾",2,"見天下之𧷤"],
  "𧹞": ["赧",2,"咒語音譯字"],
  "𧿽": ["頗",2,"音譯/罕用字，同音代字"],
  "𨁟": ["哦",1],
  "𨂫": ["拓",2,"音譯/罕用字，同音代字"],
  "𨂲": ["乒",2,"音譯/罕用字，同音代字"],
  "𨅊": ["哲",2,"音譯/罕用字，同音代字"],
  "𨈛": ["肢",1],
  "𨒬": ["吃",2,"音譯/罕用字，同音代字"],
  "𨓏": ["陟",2,"昇𨓏"],
  "𨗉": ["超",2,"𨗉軼百宗之外"],
  "𨜶": ["意",2,"音譯/罕用字，同音代字"],
  "𨤤": ["咧",2,"音譯/罕用字，同音代字"],
  "𨤲": ["釐",1],
  "𨥨": ["矛",2],
  "𨧧": ["灼",2,"音譯/罕用字，同音代字"],
  "𨪏": ["及",2,"音譯/罕用字，同音代字"],
  "𨫼": ["鑊",2,"天形如𨫼"],
  "𨳝": ["挺",2,"音譯/罕用字，同音代字"],
  "𨵃": ["瓜",2,"音譯/罕用字，同音代字"],
  "𨵦": ["窬",2,"闚𨵦之徒"],
  "𨶒": ["閻",2,"𨶒老子、𨶒浮檀色"],
  "𨶳": ["闚",2,"𨶳覘，伺視也"],
  "𨷂": ["開",2],
  "𨷲": ["鑰",2,"關𨷲世界之名用字"],
  "𨹔": ["佗",2,"音譯/罕用字，同音代字"],
  "𨽻": ["力",2,"音譯/罕用字，同音代字"],
  "𩀟": ["鑴",2],
  "𩃰": ["佗",2,"音譯/罕用字，同音代字"],
  "𩃱": ["佗",2,"音譯/罕用字，同音代字"],
  "𩅮": ["岑",2,"音譯/罕用字，同音代字"],
  "𩇯": ["肥",2,"音譯/罕用字，同音代字"],
  "𩉪": ["毯",2,"氈𩉪"],
  "𩑔": ["枯",2,"形𩑔瘦；讀音 kū"],
  "𩑶": ["囫",2,"音譯/罕用字，同音代字"],
  "𩒙": ["類",1],
  "𩕐": ["料",2,"音譯/罕用字，同音代字"],
  "𩕳": ["橣",2,"音譯/罕用字，同音代字"],
  "𩛞": ["保",2,"音譯/罕用字，同音代字"],
  "𩜁": ["伶",2,"音譯/罕用字，同音代字"],
  "𩜶": ["妵",2,"音譯/罕用字，同音代字"],
  "𩢍": ["瓜",2,"音譯/罕用字，同音代字"],
  "𩣺": ["奔",2,"音譯/罕用字，同音代字"],
  "𩥇": ["站",2,"音譯/罕用字，同音代字"],
  "𩬊": ["髮",1],
  "𩭄": ["髮",1],
  "𩯭": ["鬢",2],
  "𩰭": ["郭",2,"音譯/罕用字，同音代字"],
  "𩲓": ["妖",1],
  "𪄲": ["商",2,"音譯/罕用字，同音代字"],
  "𪏭": ["梨",1],
  "𪐴": ["◈",3,"咒語音節，讀音未明"],
  "𪗇": ["髻",2,"金剛𪗇菩薩、輪𪗇天王之名用字"],
  "𪘨": ["齋",2,"阿麼𪘨法；讀音 zhāi"],
  "𪙁": ["摣",2],
  "𪻱": ["嬛",2,"琅𪻱"],
  "𪾼": ["翳",1],
  "𭌚": ["◈",3,"咒語「閉𭌚多」音節未明"],
  "𭬥": ["◈",3,"正脈疏引「𭬥李曰」之人名用字，讀音未明"],
  "𮗿": ["淨",2,"義𮗿諷誦文：義淨"],
  "灰": ["灰",1],
  "󳴹": ["權",2,"江味農講義私用區缺字，依文義作權（權巧方便）"],
  "䥫": ["鐵",1],
  "𨞬": ["廛",1],
};
const GLYPH_COMPOSITION_MAP = {
  "[口*隸]": ["嚦",2,"即𠻳，舌自絞嚦"],
  "[魚*暴]": ["曝",1],
  "[厄*殳]": ["臣",2,"遼道𢱍之人名用字"],
  "[峚-大+(企-止)]": ["密",2,"T20n1159A 經題首字，校讀作密（密藏）"],
};
const CB_GAIJI_MAP = {
  "CB00047": ["喙", 2, "[口*(隹/乃)]鳥喙如銕生"],
  "CB00104": ["嫓", 2, "CBETA gaiji 通用字 U+5AD3，組字式[女*((奐-大)/比)]"],
  "CB00142": ["臣", 2, "組字式[厄*殳]"],
  "CB00144": ["㝹", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB00155": ["冐", 2, "CBETA gaiji 通用字 U+5190，組字式[曰/月]"],
  "CB00215": ["玘", 2, "CBETA gaiji 通用字 U+7398，組字式[王*巳]"],
  "CB00224": ["琍", 2, "Big5 通用字，組字式[王*梨]"],
  "CB00416": ["箒", 1, "組字式[竺-二+帚]即箒"],
  "CB00477": ["痕", 2, "Big5 通用字，組字式[病-丙+(一/艮)]"],
  "CB00551": ["窻", 2, "CBETA gaiji 通用字 U+7ABB，組字式[窗/心]"],
  "CB00567": ["踹", 2, "[跳-兆+專]讀shuàn"],
  "CB00584": ["颰", 2, "CBETA gaiji 通用字 U+98B0，組字式[颱-台+犮]"],
  "CB00595": ["麨", 2, "CBETA gaiji 通用字 U+9EA8，組字式[麩-夫+少]"],
  "CB00597": ["麥", 2, "塵量名[麩-夫+黃]"],
  "CB00618": ["隷", 2, "CBETA gaiji 通用字 U+96B7，組字式[隸-木+土]"],
  "CB00647": ["盋", 2, "CBETA gaiji 通用字 U+76CB，組字式[犮/皿]"],
  "CB00649": ["覇", 2, "CBETA gaiji 通用字 U+8987，組字式[襾/(革*月)]"],
  "CB00651": ["覊", 2, "CBETA gaiji 通用字 U+898A，組字式[襾/(革*馬)]"],
  "CB00706": ["捺", 2, "Big5 通用字，組字式[打-丁+柰]"],
  "CB00746": ["罩", 2, "Big5 通用字，組字式[(ㄇ@人)/卓]"],
  "CB00754": ["櫱", 2, "Big5 通用字，組字式[卄/(阿-可+辛)/木]"],
  "CB00849": ["䟦", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB00854": ["覺", 2, "覺寤[寤-吾+告]"],
  "CB00931": ["麥", 2, "塵量名[麩-夫+廣]"],
  "CB00941": ["嗅", 2, "Big5 通用字，組字式[口*(自/死)]"],
  "CB00950": ["幀", 2, "Big5 通用字，組字式[巾*((宋-木)/登)]"],
  "CB01001": ["臍", 2, "Big5 通用字，組字式[〦/(刀*了*(留-刀-田))/肉]"],
  "CB01026": ["坻", 2, "Big5 通用字，組字式[土*(系-小)]"],
  "CB01040": ["嘴", 2, "鐵嘴啄[此/束]"],
  "CB01080": ["魅", 2, "魁魅[魅-未+會]"],
  "CB01081": ["麴", 2, "酒麴[麩-夫+戈]"],
  "CB01101": ["哆", 2, "梵語音譯[甲*葉]"],
  "CB01140": ["禆", 2, "CBETA gaiji 通用字 U+7986，組字式[示*卑]"],
  "CB01142": ["禝", 2, "CBETA gaiji 通用字 U+799D，組字式[示*畟]"],
  "CB01184": ["瘧", 2, "Big5 通用字，組字式[瘧-虍+雨]"],
  "CB01186": ["麯", 2, "CBETA gaiji 通用字 U+9EAF，組字式[麩-夫+曲]"],
  "CB01194": ["徧", 1, "異文（rdg）還原"],
  "CB01199": ["肇", 2, "僧肇[(丰*力)/石]"],
  "CB01222": ["底", 1, "異文（rdg）還原"],
  "CB01230": ["菴", 2, "咒語音譯字[口*菴]"],
  "CB01233": ["履", 2, "咒語音譯字[口*履]"],
  "CB01237": ["嚦", 2, "組字式[口*隸]"],
  "CB01239": ["呵", 1, "組字式[口/可]即呵"],
  "CB01354": ["也", 2, "咒語音譯[帝*也]"],
  "CB01366": ["飰", 2, "CBETA gaiji 通用字 U+98F0，組字式[飢-几+(〡/下)]"],
  "CB01411": ["丘", 2, "丘壟[嶙-山+土]"],
  "CB01417": ["隸", 2, "Big5 通用字，組字式[肄-聿+(入/米)]"],
  "CB01418": ["隸", 2, "Big5 通用字，組字式[(匕/示)*(入/米)]"],
  "CB01463": ["凌", 2, "恃己凌他[麩-夫+欠]"],
  "CB01471": ["膨", 2, "膨脹[月*逄]"],
  "CB01475": ["礠", 1, "CBETA gaiji unicode U+7920"],
  "CB01500": ["磲", 2, "Big5 通用字，組字式[(石*巨)/木]"],
  "CB01567": ["諮", 2, "諮求[言*恣]"],
  "CB01804": ["繕", 2, "踰繕那[跳-兆+善]"],
  "CB01830": ["涅", 1, "異文（rdg）還原"],
  "CB01896": ["錍", 2, "Big5 通用字，組字式[金*畀]"],
  "CB01899": ["皴", 2, "Big5 通用字，組字式[峻-山+皮]"],
  "CB01919": ["糓", 2, "CBETA gaiji 通用字 U+7CD3，組字式[穀-(一/禾)+釆]"],
  "CB01926": ["灰", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB01941": ["盡", 2, "攝盡四番[卄/執/衣]"],
  "CB01998": ["靺", 2, "Big5 通用字，組字式[革*未]"],
  "CB02048": ["禇", 2, "CBETA gaiji 通用字 U+7987，組字式[示*者]"],
  "CB02122": ["秫", 2, "Big5 通用字，組字式[禾*(尤-尢+木)]"],
  "CB02133": ["絲", 2, "藕絲懸須彌[糸*系]"],
  "CB02213": ["爆", 2, "Big5 通用字，組字式[火*(十/甲/寸)]"],
  "CB02234": ["魘", 2, "宋本作魘"],
  "CB02256": ["致", 2, "咒語音譯字[口*致]"],
  "CB02284": ["揚", 2, "智辯宣揚[改-己+易]"],
  "CB02334": ["肞", 2, "Unihan 異體（unihan:kSpoofingVariant:d1），組字式[月*叉]"],
  "CB02370": ["裔", 2, "Big5 通用字，組字式[(嫡-女)/衣]"],
  "CB02378": ["哶", 2, "CBETA gaiji 通用字 U+54F6，組字式[口*(卄/干)]"],
  "CB02426": ["冥", 2, "Big5 通用字，組字式[穴/具]"],
  "CB02439": ["佞", 2, "Big5 通用字，組字式[佞-二+〦]"],
  "CB02469": ["剜", 2, "Big5 通用字，組字式[剜-夗+死]"],
  "CB02578": ["躁", 2, "無輕躁故[跳-兆+參]"],
  "CB02617": ["睺", 2, "羅睺阿修羅[目*候]"],
  "CB02659": ["莵", 2, "CBETA gaiji 通用字 U+83B5，組字式[菟-(色-巴)+(〦-一)]"],
  "CB02735": ["𡃤", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB02736": ["哩", 2, "[口*李]彌哩"],
  "CB02823": ["頥", 2, "CBETA gaiji 通用字 U+9825，組字式[(厂-一)*臣*頁]"],
  "CB02939": ["鐄", 2, "CBETA gaiji 通用字 U+9404，組字式[金*(廿/由/八)]"],
  "CB03046": ["窪", 2, "不窪不凸[穴/爪]"],
  "CB03094": ["難", 2, "音那闇反"],
  "CB03151": ["窬", 2, "窺窬者瞻視也"],
  "CB03165": ["呵", 2, "咒語音譯[咒-几+阿]"],
  "CB03265": ["蒲", 2, "昌蒲[卄/補]"],
  "CB03273": ["隸", 1, "異文（rdg）還原"],
  "CB03275": ["𭌚", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB03278": ["但", 2, "咒語音譯字[口*但]"],
  "CB03290": ["憐", 2, "咒語音譯字[口*憐]"],
  "CB03329": ["驃", 2, "咒語音譯字[口*驃]"],
  "CB03330": ["體", 2, "咒語音譯字[口*體]"],
  "CB03340": ["銜", 2, "Big5 通用字，組字式[啣-止+山]"],
  "CB03342": ["唨", 2, "[嗨-每+(臼/工)]"],
  "CB03511": ["捺", 2, "咒語音譯字[口*捺]"],
  "CB03602": ["弱", 2, "麁重薄弱[苟*苟]"],
  "CB03611": ["◈", 3, "梵音字母[黑*(企-止+ㄎ)]"],
  "CB03742": ["媲", 2, "Big5 通用字，組字式[女*((向-口+人)/比)]"],
  "CB03746": ["酪", 2, "蘇酪為地"],
  "CB03942": ["隸", 2, "Big5 通用字，組字式[(上/矢)*(入/米)]"],
  "CB04165": ["懶", 2, "Big5 通用字，組字式[娕*頁]"],
  "CB04210": ["拚", 2, "拚捨身心"],
  "CB04280": ["剛", 2, "金剛譬涅槃教"],
  "CB04450": ["無", 2, "依甲本作無"],
  "CB04456": ["臾", 2, "Big5 通用字，組字式[更-一]"],
  "CB04464": ["皰", 2, "黑脹皰起[爾*皮]"],
  "CB04466": ["而", 2, "索乳而來[豸*童]"],
  "CB04467": ["怵", 2, "Big5 通用字，組字式[惏-木]"],
  "CB04484": ["麩", 2, "[麩-夫+弋]"],
  "CB04487": ["斵", 2, "CBETA gaiji 通用字 U+65B5，組字式[(卯/亞)*斤]"],
  "CB04495": ["喜", 2, "喜鵲鳴"],
  "CB04503": ["埋", 1, "異文（rdg）還原"],
  "CB04504": ["嘇", 2, "[口*熬]龍母嘇之"],
  "CB04505": ["抺", 1, "異文（rdg）還原"],
  "CB04506": ["墜", 2, "永無墜落[土*帝]"],
  "CB04508": ["娥", 2, "曹娥[女*戒]"],
  "CB04512": ["脂", 2, "散脂大將[日*旨]"],
  "CB04514": ["肴", 2, "[月*肴]"],
  "CB04524": ["陶", 1, "異文（rdg）還原"],
  "CB04529": ["鈔", 1, "異文（rdg）還原"],
  "CB04531": ["泔", 2, "飯泔汁[米*定]"],
  "CB04532": ["頹", 2, "[自*貴]"],
  "CB04539": ["悟", 2, "醒悟[酉*吾]"],
  "CB04540": ["柱", 2, "竪柱[林*犬]"],
  "CB04547": ["𩣺", 1, "異文還原，渲染層正規化"],
  "CB04549": ["麨", 2, "[麥*酋]讀chǎo"],
  "CB04550": ["嬤", 2, "鬼作魔尼作嬤"],
  "CB04555": ["思", 2, "反切上字[口/└/日]"],
  "CB04557": ["附", 2, "附著於人[仁-二+付]"],
  "CB04563": ["帙", 2, "部帙[衣-〦+矢]"],
  "CB04566": ["跡", 2, "奇跡[狂-王+復]"],
  "CB04567": ["推", 2, "音尺隹反"],
  "CB04574": ["蚖", 1, "組字式[虺-兀+元]即蚖"],
  "CB04577": ["匹", 2, "Big5 通用字，組字式[這-言+兀]"],
  "CB04582": ["抹", 2, "手抹摩"],
  "CB04585": ["蛹", 2, "虫+酉[鼬-由+虫]"],
  "CB04586": ["貌", 2, "Big5 通用字，組字式[狔-尸+白]"],
  "CB04587": ["懽", 1, "異文（rdg）還原"],
  "CB04588": ["貁", 2, "Big5 通用字，組字式[貁-八+儿]"],
  "CB04589": ["唼", 2, "鳥食曰唼，音所甲反"],
  "CB04590": ["罤", 2, "CBETA gaiji 通用字 U+7F64，組字式[(ㄇ@(企-止))/弟]"],
  "CB04592": ["𦙆", 1, "異文還原，渲染層正規化"],
  "CB04593": ["蜓", 2, "蝘蜓[虫*(不/見)]"],
  "CB04594": ["暴", 2, "古作暴字"],
  "CB04595": ["◈", 3, "梵語音譯[厂@(失/衣)]"],
  "CB04597": ["蹙", 2, "亦作蹙"],
  "CB04598": ["泥", 2, "阿泥律陀"],
  "CB04599": ["崩", 2, "廣雅崩也"],
  "CB04600": ["罃", 2, "荀罃"],
  "CB04604": ["瘨", 2, "病作瘨"],
  "CB04605": ["摩", 2, "娜摩，名也"],
  "CB04608": ["玻", 2, "玻璃為地[王*頗]"],
  "CB04609": ["矛", 2, "弓箭矛矟[矛*牟]"],
  "CB04611": ["那", 2, "那忙，名也"],
  "CB04621": ["∵", 1, "異文（rdg）還原"],
  "CB04622": ["廛", 2, "Big5 通用字，組字式[邱-丘+(厂@墨)]"],
  "CB04623": ["哆", 2, "悉曇字"],
  "CB04624": ["哆", 2, "悉曇字"],
  "CB04627": ["禊", 1, "異文（rdg）還原"],
  "CB04629": ["僧", 2, "師子為僧詞孕多"],
  "CB04633": ["條", 2, "Big5 通用字，組字式[條-(仁-二)+彳]"],
  "CB04634": ["師", 2, "師子形字"],
  "CB04635": ["廛", 2, "Big5 通用字，組字式[邱-丘+(序-予+墨)]"],
  "CB04636": ["璿", 2, "Big5 通用字，組字式[王*(虍-七+(一/八/八/目))]"],
  "CB04640": ["沮", 2, "咒語音譯字[口*沮]"],
  "CB04643": ["夢", 2, "咒語音譯字[口*夢]"],
  "CB04652": ["◈", 3, "咒語音譯[歹*(勇-用+田)]"],
  "CB04654": ["竭", 1, "異文（rdg）還原"],
  "CB04656": ["尹", 2, "咒語音譯[目*尹]"],
  "CB04668": ["來", 2, "[鹵*來]"],
  "CB04673": ["磨", 2, "[髟/石]"],
  "CB04677": ["葛", 2, "咒語音譯字[口*月*葛]"],
  "CB04679": ["杓", 2, "異文作杓[打-丁+夕]"],
  "CB04682": ["鑑", 2, "著鑑餅[飢-几+監]"],
  "CB04687": ["箅", 2, "Big5 通用字，組字式[箅-丌+廾]"],
  "CB04688": ["鐫", 1, "異文（rdg）還原"],
  "CB04690": ["親", 2, "不親近善知識"],
  "CB04691": ["剛", 2, "加持金剛"],
  "CB04695": ["嬭", 2, "Big5 通用字，組字式[嬭-不+(采-木)]"],
  "CB04718": ["穀", 2, "穀殼[米*舀]"],
  "CB04721": ["觸", 2, "依原校觸之"],
  "CB04729": ["𤛓", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB04734": ["娶", 1, "異文（rdg）還原"],
  "CB04744": ["謂", 2, "大士何謂"],
  "CB04755": ["嵐", 2, "從嵐省從圭聲"],
  "CB04758": ["褋", 1, "異文（rdg）還原"],
  "CB04760": ["◈", 3, "六位種子字[八/(卑-(白-日))]"],
  "CB04764": ["爽", 2, "爽塏"],
  "CB04775": ["櫈", 2, "CBETA gaiji 通用字 U+6AC8，組字式[柷-口+登]"],
  "CB04848": ["考", 2, "艸+考[卄/考]"],
  "CB04865": ["眄", 2, "Big5 通用字，組字式[目*丐]"],
  "CB04907": ["銜", 2, "赤鳥銜來[衛-韋+含]"],
  "CB04915": ["怛", 2, "阿怛摩"],
  "CB04939": ["謬", 1, "異文（rdg）還原"],
  "CB04940": ["輪", 2, "車輪[車*閏]"],
  "CB04947": ["咸", 2, "沙門咸感"],
  "CB04958": ["漸", 2, "Big5 通用字，組字式[潮-月+亍]"],
  "CB04963": ["吳", 2, "咒語音譯字[口*(吳-人+八)]"],
  "CB04964": ["浩", 2, "因果浩曠"],
  "CB04967": ["𢌞", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB04974": ["麤", 2, "Big5 通用字，組字式[夕/鹿]"],
  "CB04988": ["鞅", 2, "[革*付]"],
  "CB04989": ["傷", 2, "感傷佛出"],
  "CB04998": ["悉", 2, "悉素諳練"],
  "CB05021": ["幽", 2, "湛幽章[泳-永+幽]"],
  "CB05064": ["緬", 2, "緬惟奧義[糸*丐]"],
  "CB05137": ["燬", 2, "Big5 通用字，組字式[(燬-臼+白)-土+工]"],
  "CB05320": ["罟", 2, "Big5 通用字，組字式[(ㄇ@︿)/古]"],
  "CB05496": ["◈", 3, "[虫*末]讀音未明"],
  "CB05577": ["胸", 2, "Big5 通用字，組字式[(曷-曰)/月]"],
  "CB05682": ["滯", 2, "停滯[穴/侵]"],
  "CB05698": ["仇", 2, "Big5 通用字，組字式[仁-二+丸]"],
  "CB05860": ["𭬥", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB05908": ["滻", 2, "Big5 通用字，組字式[滻-文+(立-一)]"],
  "CB05976": ["𪻱", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB06065": ["䰗", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB06171": ["遞", 2, "Big5 通用字，組字式[逅-口+巾]"],
  "CB06224": ["藁", 2, "CBETA gaiji 通用字 U+85C1，組字式[葶-丁+呆]"],
  "CB06324": ["鬢", 2, "Big5 通用字，組字式[髟/丐]"],
  "CB07140": ["蚩", 2, "蚩尤[山/虫]"],
  "CB07416": ["蚩", 2, "Big5 通用字，組字式[山/一/虫]"],
  "CB07663": ["坑", 2, "Big5 通用字，組字式[塚-豖+凡]"],
  "CB07799": ["熙", 2, "Big5 通用字，組字式[烈-列+((冰-水)*臣*巳)]"],
  "CB07896": ["祅", 2, "Big5 通用字，組字式[示*芺]"],
  "CB08762": ["宂", 2, "CBETA gaiji 通用字 U+5B82，組字式[宋-木+儿]"],
  "CB09022": ["歧", 2, "Big5 通用字，組字式[敲-高+止]"],
  "CB09738": ["擾", 2, "萬姓擾亂"],
  "CB10215": ["蹷", 2, "CBETA gaiji 通用字 U+8E77，組字式[厥/足]"],
  "CB10281": ["錤", 2, "音忌[總-囪+巳]"],
  "CB10437": ["啄", 2, "Big5 通用字，組字式[口*豕]"],
  "CB10563": ["熬", 2, "Big5 通用字，組字式[火*敖]"],
  "CB11237": ["墟", 2, "Big5 通用字，組字式[壉-豕+丘]"],
  "CB11981": ["蝪", 2, "虫+苪"],
  "CB12332": ["缶", 2, "Big5 通用字，組字式[卸-ㄗ+瓦]"],
  "CB12427": ["噓", 2, "Big5 通用字，組字式[唬-儿+丘]"],
  "CB13413": ["矇", 2, "Big5 通用字，組字式[矇-卄+((並-(前-刖))-一)]"],
  "CB13704": ["契", 2, "天然契合[淴-心+口]"],
  "CB14133": ["螫", 2, "咒語音譯字[口*螫]"],
  "CB14466": ["杌", 2, "Big5 通用字，組字式[桓-旦+几]"],
  "CB14569": ["㊈", 1, "CBETA gaiji unicode U+3288"],
  "CB14574": ["法", 2, "音弗八反"],
  "CB14591": ["○", 2, "科判符號[○@(內-入+人)]"],
  "CB14618": ["將", 2, "必將心置冰冷"],
  "CB15002": ["◉", 1, "CBETA gaiji unicode U+25C9"],
  "CB15072": ["拔", 2, "Big5 通用字，組字式[托-七+友]"],
  "CB15090": ["爆", 2, "Big5 通用字，組字式[焊-干+恭]"],
  "CB15092": ["晷", 2, "Big5 通用字，組字式[晷-人+卜]"],
  "CB15097": ["麫", 2, "CBETA gaiji 通用字 U+9EAB，組字式[麩-夫+丐]"],
  "CB15106": ["鬱", 2, "Big5 通用字，組字式[鬱-山+止]"],
  "CB15111": ["覷", 2, "Big5 通用字，組字式[覤-儿+丘]"],
  "CB15112": ["鶴", 2, "Big5 通用字，組字式[鴳-女+隹]"],
  "CB15131": ["邦", 2, "Big5 通用字，組字式[邱-丘+(看-目)]"],
  "CB15141": ["邂", 2, "Big5 通用字，組字式[邂-(刀/牛)+羊]"],
  "CB15143": ["鷂", 2, "Big5 通用字，組字式[鷂-缶+(工/山)]"],
  "CB15145": ["罣", 2, "Big5 通用字，組字式[(ㄇ@(企-止))/圭]"],
  "CB15154": ["鷂", 2, "Big5 通用字，組字式[(采-木+(工/山))*鳥]"],
  "CB15156": ["碑", 2, "Big5 通用字，組字式[石*((白-日+田)/廾)]"],
  "CB15158": ["蠃", 2, "Big5 通用字，組字式[虫*(羸-口+(罩-卓))]"],
  "CB15161": ["滾", 2, "Big5 通用字，組字式[(滾-口+(白-日))-〦+二]"],
  "CB15164": ["夫", 2, "依文義，夫此法"],
  "CB15166": ["蒙", 2, "Big5 通用字，組字式[蒙-卄+((並-(前-刖))-一)]"],
  "CB15167": ["朦", 2, "Big5 通用字，組字式[朦-卄+((並-(前-刖))-一)]"],
  "CB15168": ["鬣", 2, "Big5 通用字，組字式[髟/(鼠-臼+(ㄇ@(企-止)))]"],
  "CB15179": ["雀", 2, "Big5 通用字，組字式[少/隹]"],
  "CB15210": ["恢", 2, "Big5 通用字，組字式[懨-猒+火]"],
  "CB15274": ["䌫", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB15325": ["遞", 2, "Big5 通用字，組字式[逅-口+巿]"],
  "CB15354": ["媸", 2, "Big5 通用字，組字式[媏-而+(一/虫)]"],
  "CB15364": ["苾", 2, "Big5 通用字，組字式[禾*(爾-不+(采-木))]"],
  "CB15365": ["○", 2, "科判符號[○@、]"],
  "CB15432": ["疾", 2, "Big5 通用字，組字式[病-丙+失]"],
  "CB15439": ["靂", 2, "Big5 通用字，組字式[靂-秝+林]"],
  "CB15444": ["蔴", 2, "CBETA gaiji 通用字 U+8534，組字式[菧-氐+林]"],
  "CB15450": ["拚", 2, "Big5 通用字，組字式[擛-卄+ㄊ]"],
  "CB15469": ["○", 2, "科判符號[○@(、/(、*、))]"],
  "CB15470": ["粵", 2, "Big5 通用字，組字式[(奧-釆+米)-大+ㄎ]"],
  "CB15471": ["杰", 2, "Big5 通用字，組字式[烈-列+(尤-尢+木)]"],
  "CB15525": ["媸", 2, "Big5 通用字，組字式[媏-而+(乏-之+虫)]"],
  "CB15527": ["睺", 2, "羅睺羅"],
  "CB15588": ["濬", 2, "Big5 通用字，組字式[濾-思+(一/八/八/目)]"],
  "CB15673": ["窾", 2, "Big5 通用字，組字式[窾-士+上]"],
  "CB15685": ["首", 2, "Big5 通用字，組字式[巢-果+(一/目)]"],
  "CB15802": ["氎", 1, "CBETA gaiji unicode U+6C0E"],
  "CB15845": ["伇", 2, "CBETA gaiji 通用字 U+4F07，組字式[仁-二+(儿/又)]"],
  "CB16014": ["鞞", 2, "Big5 通用字，組字式[鞥-合+(白-日+田)]"],
  "CB16229": ["贅", 2, "Big5 通用字，組字式[病-丙+贅]"],
  "CB16336": ["罩", 2, "Big5 通用字，組字式[(ㄇ@(企-止))/卓]"],
  "CB16540": ["○", 2, "科判符號[○@△]"],
  "CB16582": ["嗤", 2, "Big5 通用字，組字式[強-弓+口]"],
  "CB16600": ["諐", 2, "CBETA gaiji 通用字 U+8AD0，組字式[(保-木+(巢-果))/言]"],
  "CB16612": ["礴", 2, "CBETA gaiji 通用字 U+7934，組字式[礡-莆+蒲]"],
  "CB16910": ["肇", 2, "僧肇"],
  "CB16913": ["椔", 2, "Big5 通用字，組字式[橎-釆+(十-〡+(巢-果))]"],
  "CB16915": ["蠓", 2, "Big5 通用字，組字式[蠓-卄+((並-(前-刖))-一)]"],
  "CB17086": ["願", 2, "願力"],
  "CB17161": ["攬", 2, "俯攬不肖"],
  "CB17199": ["懼", 2, "Big5 通用字，組字式[怡-台+(目/大)]"],
  "CB17231": ["濫", 2, "恐濫總園"],
  "CB17285": ["○", 2, "科判符號[○@叩]"],
  "CB17327": ["遮", 2, "Big5 通用字，組字式[這-言+(庴-日+(人*人))]"],
  "CB17451": ["肌", 2, "肌膚潤澤[勝-力+天]"],
  "CB17476": ["△", 2, "科判符號[△@、]"],
  "CB17477": ["△", 2, "科判符號[△@○]"],
  "CB17478": ["●", 2, "科判符號[△@●]"],
  "CB17479": ["△", 2, "科判符號[△@△]"],
  "CB17480": ["⊙", 2, "科判符號[△@⊙]"],
  "CB17484": ["鼓", 2, "Big5 通用字，組字式[壴*ㄆ]"],
  "CB17485": ["◈", 3, "十四音字母[衣-〦+可]"],
  "CB17488": ["續", 2, "膠續之"],
  "CB17489": ["環", 2, "迴環字"],
  "CB17502": ["舌", 2, "谷喻喉舌"],
  "CB17520": ["輪", 2, "輪轉相[車*胃]"],
  "CB17522": ["錙", 2, "錙銖[金*四]"],
  "CB17530": ["劙", 2, "Big5 通用字，組字式[劙-彖+豕]"],
  "CB17548": ["◈", 3, "[墩-享+孛]"],
  "CB17554": ["遘", 2, "Big5 通用字，組字式[這-言+(世/冉)]"],
  "CB17555": ["𠼐", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB17562": ["╳", 2, "科判符號[?╳]"],
  "CB17587": ["瓣", 2, "蓮之瓣[卄/辦]"],
  "CB17588": ["化", 2, "天地為化爐[日/析]"],
  "CB17590": ["𧤩", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB17593": ["曝", 1, "組字式[魚*暴]"],
  "CB17594": ["鵳", 2, "[鳥*畢]"],
  "CB17595": ["鵝", 2, "[鳥*羅]"],
  "CB17598": ["◈", 3, "[(暇-日)/卵]"],
  "CB17599": ["◈", 3, "咒語音譯[日*(隸-木+上)]"],
  "CB17600": ["失", 2, "交臂失疑"],
  "CB17601": ["濬", 2, "Big5 通用字，組字式[渻-少+(止/(脊-月))]"],
  "CB17602": ["〰", 2, "科判符號[?︽]"],
  "CB17603": ["卍", 2, "科判符號[??卍]"],
  "CB17604": ["◇", 2, "科判符號[□@◇]"],
  "CB17605": ["○", 2, "科判符號[□@○]"],
  "CB17606": ["○", 2, "科判符號[○@◇]"],
  "CB17607": ["╳", 2, "科判符號[□@(?╳)]"],
  "CB17608": ["◇", 2, "科判符號[?(◇*◇)]"],
  "CB17609": ["○", 2, "科判符號[?(○/(○*○))]"],
  "CB17610": ["●", 2, "科判符號[?(●/(○*○))]"],
  "CB17611": ["◇", 2, "科判符號[□@(?(○/(○*○)))]"],
  "CB17616": ["脹", 2, "胖脹觀[月*張]"],
  "CB17618": ["術", 2, "全真之術[白*方]"],
  "CB17624": ["務", 2, "寺務事了[彳*多]"],
  "CB17629": ["範", 2, "模範[墓-旲+汜]"],
  "CB17632": ["鬱", 2, "Big5 通用字，組字式[爵-(采-木)+(木*夕*木)]"],
  "CB17641": ["縠", 2, "Big5 通用字，組字式[縠-一]"],
  "CB17643": ["斥", 2, "斥鷃[斤*鳥]"],
  "CB17647": ["蠃", 2, "蜾蠃[虫*臝]"],
  "CB17659": ["蛇", 2, "Big5 通用字，組字式[施-方+(乏-之+虫)]"],
  "CB17660": ["羅", 2, "娑羅那村"],
  "CB17663": ["妬", 2, "[女*圣]"],
  "CB17664": ["螫", 2, "蝎螫於人[虫*煞]"],
  "CB17740": ["心", 2, "从心己"],
  "CB17741": ["△", 2, "科判符號[△/△]"],
  "CB17745": ["棟", 2, "棟極為棟[尸@干]"],
  "CB17746": ["悖", 2, "古悖字[出/子]"],
  "CB17756": ["亇", 2, "CBETA gaiji 通用字 U+4E87，組字式[乞-乙+〡]"],
  "CB17759": ["擻", 2, "空觀㪷擻"],
  "CB17763": ["疾", 2, "疾速之辭"],
  "CB17765": ["宗", 2, "疋宗切"],
  "CB17770": ["○", 2, "科判符號[伉-几+○]"],
  "CB17772": ["晝", 2, "Big5 通用字，組字式[凵@(一/日)]"],
  "CB17773": ["豆", 2, "从豆孚容切"],
  "CB17777": ["昏", 2, "明入地中"],
  "CB18602": ["妳", 2, "咒語音譯字[口*妳]"],
  "CB18603": ["毗", 2, "咒語音譯字[口*毗]"],
  "CB18606": ["掖", 2, "誘掖行人[禾*夜]"],
  "CB18607": ["窕", 2, "窈窕[穴/眇]"],
  "CB18608": ["詁", 2, "訓詁之家"],
  "CB18609": ["暖", 2, "乃喚切"],
  "CB18611": ["復", 2, "[齒*复]"],
  "CB18612": ["◈", 3, "byline殘字[冰-水+杗]"],
  "CB18615": ["迤", 2, "Big5 通用字，組字式[這-言+色]"],
  "CB18616": ["井", 2, "井中頗梨"],
  "CB18617": ["鹿", 2, "咒語音譯[嗹-車+鹿]"],
  "CB18618": ["釐", 2, "毫釐"],
  "CB18619": ["進", 2, "精進胡光"],
  "CB18620": ["冰", 2, "音氷"],
  "CB18621": ["◈", 3, "咒語音譯字[口*弓*王*弓]讀音未明"],
  "CB18622": ["◈", 3, "[宇-丁+(天/心)]"],
  "CB18623": ["牽", 2, "音去言反"],
  "CB18624": ["囓", 2, "CBETA gaiji 通用字 U+56D3，組字式[(口*(契-大))/齒]"],
  "CB18625": ["鼾", 2, "Big5 通用字，組字式[口*弓*(乞-乙+小)]"],
  "CB18626": ["偏", 2, "腰端直無偏曲故"],
  "CB18627": ["◈", 3, "[(傘-(企-止+十))/月]"],
  "CB18628": ["曲", 2, "腰端直無偏曲故"],
  "CB18630": ["𣣋", 1, "CBETA gaiji 本字，渲染層正規化"],
  "CB18631": ["◈", 3, "咒語音譯"],
  "CB24588": ["要", 2, "[要/日]"],
  "CB32848": ["湼", 2, "CBETA gaiji 通用字 U+6E7C，組字式[淣-儿+土]"],
  "CB34760": ["事", 2, "Big5 通用字，組字式[山/〦/中/又]"],
  "CB35005": ["鿾", 1, "CBETA gaiji unicode U+9FFE"],
  "CB35006": ["拶", 2, "Big5 通用字，組字式[拶-夕+歹]"],
  "CB35007": ["廠", 2, "槽廠[木*(厂@敞)]"],
  "CB35008": ["鬥", 2, "Big5 通用字，組字式[鬥@((留-田+亞)*斤)]"],
};
// Ver1.94：CB 缺字 Tier2/3 以私用區哨兵字元（U+100000+CB 碼號；避開 CBETA pua 慣例區 U+F0000+，
// 該區已有既有條目 U+F3D39 權巧方便之權，哨兵若同區會撞號覆寫）
// 註冊進 GLYPH_DISPLAY_MAP，使渲染標註、TTS 正音、搜尋與對齊正規化沿用既有路徑；
// 哨兵由碼號決定，跨版本穩定，IndexedDB 快取中的哨兵不會失效。
const CB_GAIJI_SENTINELS = {};
for (const [cbCode, cbEntry] of Object.entries(CB_GAIJI_MAP)) {
  if (cbEntry[1] >= 2) {
    const sentinel = String.fromCodePoint(0x100000 + parseInt(cbCode.slice(2), 10));
    CB_GAIJI_SENTINELS[cbCode] = sentinel;
    GLYPH_DISPLAY_MAP[sentinel] = cbEntry;
  }
}
const CB_SENTINEL_TO_CODE = {};
for (const [cbCode, sentinel] of Object.entries(CB_GAIJI_SENTINELS)) {
  CB_SENTINEL_TO_CODE[sentinel] = cbCode;
}

const GLYPH_COMPOSITION_ENTRIES = Object.entries(GLYPH_COMPOSITION_MAP);

function glyphCodePointLabel(ch) {
return "U+" + ch.codePointAt(0).toString(16).toUpperCase();
}

function glyphEntryTitle(entry, orig) {
const to = entry[0];
const tier = entry[1];
const note = entry[2] || "";
const isComp = orig.startsWith("[");
const cbCode = CB_SENTINEL_TO_CODE[orig];
const origLabel = cbCode? `原缺字：${cbCode}`: (isComp? `原組字式：${orig}`: `原字：${orig} ${glyphCodePointLabel(orig)}`);
if (tier === 3) {
return `${origLabel}（系統字型未收，暫以 ◈ 標示）${note? "；" + note: ""}`;
}
return `${origLabel}，顯示作「${to}」${note? "（" + note + "）": ""}`;
}

function glyphEntryHtml(entry, orig) {
const to = entry[0];
const tier = entry[1];
if (tier === 1) return escapeHtml(to);
const cls = tier === 3? "glyph-unknown": "glyph-sub";
return `<span class="${cls}" title="${escapeHtml(glyphEntryTitle(entry, orig))}">${escapeHtml(to)}</span>`;
}

function normalizeDisplayGlyphs(text) {
let out = String(text?? "");
if (!out) return out;
for (const [k, v] of GLYPH_COMPOSITION_ENTRIES) {
if (out.includes(k)) out = out.split(k).join(v[0]);
}
// 未收錄的 CBETA 組字式（含 * 或 +）以 ◈ 標示；[*] 為校勘標記，保留不動
out = out.replace(/\[[^\]\[]*[*+][^\]\[]*\]/g, (m) => (m === "[*]" || m === "[＊]")? m: "◈");
let res = "";
for (const ch of out) {
const e = GLYPH_DISPLAY_MAP[ch];
res += e? e[0]: ch;
}
return res;
}

function buildDisplayGlyphHtml(text) {
const raw = String(text?? "");
if (!raw) return "";
let html = "";
let idx = 0;
while (idx < raw.length) {
if (raw[idx] === "[") {
let matched = false;
for (const [k, v] of GLYPH_COMPOSITION_ENTRIES) {
if (raw.startsWith(k, idx)) {
html += glyphEntryHtml(v, k);
idx += k.length;
matched = true;
break;
}
}
if (matched) continue;
const gm = /^\[[^\]\[]*[*+][^\]\[]*\]/.exec(raw.slice(idx));
if (gm && gm[0]!== "[*]" && gm[0]!== "[＊]") {
html += `<span class="glyph-unknown" title="${escapeHtml("原組字式：" + gm[0] + "（系統字型未收，暫以 ◈ 標示）")}">◈</span>`;
idx += gm[0].length;
continue;
}
}
const ch = String.fromCodePoint(raw.codePointAt(idx));
const e = GLYPH_DISPLAY_MAP[ch];
html += e? glyphEntryHtml(e, ch): escapeHtml(ch);
idx += ch.length;
}
return html;
}

// 比對用正規化：顯示代字套用後再濾除 ◈ 缺字標記，使經文/註疏/搜尋詞三方一致
function applyGlyphMapForMatch(text) {
return normalizeDisplayGlyphs(text).replace(/◈/g, "");
}

// 建立「顯示字元 → 原文字元區間」索引，供註疏引文標色在正規化座標命中後回映原文
function buildGlyphDisplayIndex(origText) {
const origChars = Array.from(String(origText?? ""));
const display = [];
const map = [];
let i = 0;
while (i < origChars.length) {
if (origChars[i] === "[") {
let matched = false;
for (const [k, v] of GLYPH_COMPOSITION_ENTRIES) {
const kChars = Array.from(k);
if (origChars.slice(i, i + kChars.length).join("") === k) {
display.push(v[0]);
map.push({ origStart: i, origEnd: i + kChars.length});
i += kChars.length;
matched = true;
break;
}
}
if (matched) continue;
const rest = origChars.slice(i).join("");
const gm = /^\[[^\]\[]*[*+][^\]\[]*\]/.exec(rest);
if (gm && gm[0]!== "[*]" && gm[0]!== "[＊]") {
const gLen = Array.from(gm[0]).length;
display.push("◈");
map.push({ origStart: i, origEnd: i + gLen});
i += gLen;
continue;
}
}
const ch = origChars[i];
const e = GLYPH_DISPLAY_MAP[ch];
display.push(e? e[0]: ch);
map.push({ origStart: i, origEnd: i + 1});
i += 1;
}
return { displayText: display.join(""), displayChars: display, map, origChars};
}

function isLocalhostOrigin() {
  const hostname = typeof window === "undefined" ? "" : String(window.location.hostname || "").toLowerCase();
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1" || hostname === "[::1]";
}

async function apiJson(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.detail || `HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return data;
}

function markBackendUnavailable(err) {
  if (Number.isInteger(err?.status)) return;
  state.isBackendAvailable = false;
  if (els.appModeLabel) {
    els.appModeLabel.textContent = isLocalhostOrigin()
      ? "本機後端未連線（不使用 Cloudflare）"
      : "雲端純前端模式 (Firebase Hosting / Client-Only)";
    els.appModeLabel.style.color = "#8c5a2b";
  }
}

// ==================== 本地 IndexedDB 知識庫管理 ====================
const dbHelper = {
  _db: null,
  async open() {
    if (this._db) {
      // 連線可能已被瀏覽器關閉（closing）：探測失敗就清快取重開，
      // 避免之後 db.transaction() 丟「The database connection is closing」
      try {
        this._db.transaction("translations", "readonly").abort();
        return this._db;
      } catch (_) {
        this._db = null;
      }
    }
    return new Promise((resolve, reject) => {
      // v2：確保既有瀏覽器升級時自動建立 custom_fascicles 資料表（修正重新整理後須重抓的問題）
      const req = indexedDB.open("BuddhaSutraReaderDB", 2);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains("translations")) {
          db.createObjectStore("translations", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("commentary_guides")) {
          db.createObjectStore("commentary_guides", { keyPath: "id" });
        }
        if (!db.objectStoreNames.contains("custom_fascicles")) {
          db.createObjectStore("custom_fascicles", { keyPath: "id" });
        }
      };
      req.onsuccess = (e) => {
        const db = e.target.result;
        // 連線被關閉或他頁要求升級時清快取，下次 open() 重新建立
        db.onclose = () => { if (this._db === db) this._db = null; };
        db.onversionchange = () => {
          try { db.close(); } catch (_) {}
          if (this._db === db) this._db = null;
        };
        this._db = db;
        resolve(this._db);
      };
      req.onerror = (e) => reject(e.target.error);
    });
  },

  async saveTranslation(sutraId, fascicle, sentenceId, entry) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("translations", "readwrite");
      const store = tx.objectStore("translations");
      const id = `${sutraId}:${fascicle}:${sentenceId}`;
      store.put({ id, sutra_id: sutraId, fascicle, sentence_id: sentenceId, entry, updated_at: new Date().toISOString() });
      tx.oncomplete = () => resolve();
      tx.onerror = (e) => reject(e.target.error);
    });
  },

  async getTranslationsForFascicle(sutraId, fascicle) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("translations", "readonly");
      const store = tx.objectStore("translations");
      const req = store.getAll();
      req.onsuccess = () => {
        const result = {};
        for (const item of req.result || []) {
          if (item.sutra_id === sutraId && item.fascicle === fascicle) {
            result[item.sentence_id] = item.entry;
          }
        }
        resolve(result);
      };
      req.onerror = (e) => reject(e.target.error);
    });
  },

  async saveCommentaryGuide(masterId, juan, paraId, record) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("commentary_guides", "readwrite");
      const store = tx.objectStore("commentary_guides");
      const id = `${masterId}:${juan}:${paraId}`;
      store.put({ id, master_id: masterId, juan, para_id: paraId, record, updated_at: new Date().toISOString() });
      tx.oncomplete = () => resolve();
      tx.onerror = (e) => reject(e.target.error);
    });
  },

  async getCommentaryGuides(masterId, juan) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("commentary_guides", "readonly");
      const store = tx.objectStore("commentary_guides");
      const req = store.getAll();
      req.onsuccess = () => {
        const result = {};
        for (const item of req.result || []) {
          if (item.master_id === masterId && item.juan === juan) {
            result[item.para_id] = item.record;
          }
        }
        resolve(result);
      };
      req.onerror = (e) => reject(e.target.error);
    });
  },

  async exportAll() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(["translations", "commentary_guides"], "readonly");
      const transReq = tx.objectStore("translations").getAll();
      const commReq = tx.objectStore("commentary_guides").getAll();
      tx.oncomplete = () => {
        resolve({
          version: "1.0",
          exported_at: new Date().toISOString(),
          translations: transReq.result || [],
          commentary_guides: commReq.result || [],
        });
      };
      tx.onerror = (e) => reject(e.target.error);
    });
  },

  async importAll(data) {
    if (!data || typeof data !== "object") throw new Error("無效的備份檔案格式");

    // 同時支援兩種格式：
    // 1) 個人知識庫備份：{ translations: [{ id, sutra_id, fascicle, sentence_id, entry }] }
    // 2) 內建種子譯文：{ sutra_id, fascicle, entries: { [sentence_id]: entry } }
    // 過去只讀 translations 陣列，餵入第 2 種格式時會寫入 0 筆卻仍顯示成功，
    // 現在改為辨識並轉換；若兩種都辨識不到，直接報錯，不再假成功。
    const normalizeEntry = (raw) => {
      if (!raw || typeof raw !== "object") return null;
      if (Array.isArray(raw.versions) && raw.versions.length) return raw;
      if (raw.literal_translation || raw.colloquial_translation || raw.dharma_analysis) {
        return {
          sentence_id: raw.sentence_id,
          source_text: raw.source_text || "",
          active_version_id: "v_import_1",
          versions: [
            {
              version_id: "v_import_1",
              provider: "import",
              model: "imported",
              content: {
                literal_translation: raw.literal_translation || "",
                colloquial_translation: raw.colloquial_translation || "",
                dharma_analysis: raw.dharma_analysis || "",
                terms: Array.isArray(raw.terms) ? raw.terms : [],
              },
            },
          ],
        };
      }
      return null;
    };

    const translations = [];
    let skipped = 0;
    const pushTranslation = (t) => {
      if (!t || typeof t !== "object") {
        skipped++;
        return;
      }
      const entry = normalizeEntry(t.entry || (t.versions ? t : null));
      const sutraId = t.sutra_id || data.sutra_id;
      const fascicle = t.fascicle ?? data.fascicle;
      const sentenceId = t.sentence_id || entry?.sentence_id;
      if (!entry || !sutraId || fascicle == null || !sentenceId) {
        skipped++;
        return;
      }
      translations.push({
        id: t.id || `${sutraId}:${fascicle}:${sentenceId}`,
        sutra_id: sutraId,
        fascicle: Number(fascicle),
        sentence_id: sentenceId,
        entry,
        updated_at: t.updated_at || new Date().toISOString(),
      });
    };

    if (Array.isArray(data.translations)) data.translations.forEach(pushTranslation);
    if (data.entries && typeof data.entries === "object") {
      Object.values(data.entries).forEach((entry) => pushTranslation({ entry }));
    }

    const rawGuides = Array.isArray(data.commentary_guides) ? data.commentary_guides : [];
    const commentaryGuides = rawGuides.filter((c) => c && typeof c === "object" && c.id);
    skipped += rawGuides.length - commentaryGuides.length;

    if (!translations.length && !commentaryGuides.length) {
      throw new Error(
        "檔案中沒有可辨識的譯文或導讀資料，沒有寫入任何內容。請確認這是知識庫備份 JSON（translations 陣列）或內建譯文 JSON（entries 物件）。"
      );
    }

    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(["translations", "commentary_guides"], "readwrite");
      const transStore = tx.objectStore("translations");
      const commStore = tx.objectStore("commentary_guides");
      translations.forEach((t) => transStore.put(t));
      commentaryGuides.forEach((c) => commStore.put(c));
      tx.oncomplete = () =>
        resolve({ translations: translations.length, commentary_guides: commentaryGuides.length, skipped });
      tx.onerror = (e) => reject(e.target.error);
    });
  },

  async getStats() {
    const db = await this.open();
    const stores = ["translations", "commentary_guides"];
    if (db.objectStoreNames.contains("custom_fascicles")) stores.push("custom_fascicles");
    return new Promise((resolve) => {
      const tx = db.transaction(stores, "readonly");
      const transReq = tx.objectStore("translations").getAll();
      const commReq = tx.objectStore("commentary_guides").getAll();
      const fascReq = stores.includes("custom_fascicles") ? tx.objectStore("custom_fascicles").getAll() : null;
      tx.oncomplete = () => {
        const transArr = transReq.result || [];
        const commArr = commReq.result || [];
        const fascArr = fascReq?.result || [];
        const byteLen = (obj) => new Blob([JSON.stringify(obj)]).size;
        const transBytes = byteLen(transArr);
        const commBytes = byteLen(commArr);
        const fascBytes = byteLen(fascArr);
        resolve({
          translations: transArr.length,
          translations_bytes: transBytes,
          commentary_guides: commArr.length,
          commentary_guides_bytes: commBytes,
          custom_fascicles: fascArr.length,
          custom_fascicles_bytes: fascBytes,
          total_bytes: transBytes + commBytes + fascBytes,
        });
      };
      tx.onerror = () =>
        resolve({
          translations: 0,
          translations_bytes: 0,
          commentary_guides: 0,
          commentary_guides_bytes: 0,
          custom_fascicles: 0,
          custom_fascicles_bytes: 0,
          total_bytes: 0,
        });
    });
  },

  async clearStores(storeNames) {
    const db = await this.open();
    const valid = storeNames.filter((s) => db.objectStoreNames.contains(s));
    if (!valid.length) return;
    return new Promise((resolve, reject) => {
      const tx = db.transaction(valid, "readwrite");
      valid.forEach((name) => tx.objectStore(name).clear());
      tx.oncomplete = () => resolve();
      tx.onerror = (e) => reject(e.target.error);
    });
  },

  // 本機資料管理盤點（2026-12-16 使用者要求刪除舊資料由他選擇；同日整合修復）：
  // 讀原始 translations store 全量分組，盤點路徑不過濾 AI V1（看得到才刪得到）；
  // 顯示/合併路徑維持 isAiV1Version 過濾（T17），兩者分明。
  // 形狀無關盤點：無 version_id 的舊版版本、無 versions 陣列的舊格式單版紀錄、
  // 空紀錄一律分組列出（舊版盤點會跳過這些形態，導致 V1 看不到也刪不到）；
  // BYOK 時間戳版本（v_byok_*）依經＋provider＋model 合併分組，避免清單被逐句群組淹沒。
  // 回傳 { groups, totals }：totals 供 UI 與儲存統計（紀錄數）對帳。
  async listTranslationVersionInventory() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("translations", "readonly");
      const req = tx.objectStore("translations").getAll();
      req.onsuccess = () => {
        const groups = {};
        const totals = {
          records: 0,
          records_with_versions: 0,
          version_instances: 0,
          legacy_records: 0,
          empty_records: 0,
          user_instances: 0,
        };
        const byteLen = (obj) => {
          try {
            return new Blob([JSON.stringify(obj)]).size;
          } catch (_) {
            return 0;
          }
        };
        const addGroup = (key, init) => {
          if (!groups[key]) {
            groups[key] = { ...init, sentences: 0, records: 0, bytes: 0, delete_keys: [] };
          }
          return groups[key];
        };
        for (const item of req.result || []) {
          totals.records += 1;
          const entry = item && item.entry;
          const sutraId = (item && item.sutra_id) || (entry && entry.sutra_id) || "（未知經）";
          const rawVersions = entry && Array.isArray(entry.versions) ? entry.versions : [];
          const objVersions = rawVersions
            .map((ver, vIdx) => ({ ver, vIdx }))
            .filter((x) => x.ver && typeof x.ver === "object");
          if (objVersions.length) {
            totals.records_with_versions += 1;
            const seenGroups = new Set();
            for (const { ver, vIdx } of objVersions) {
              totals.version_instances += 1;
              const builtin = isBuiltinVersion(ver);
              const aiOld = isAiV1Version(ver);
              if (!builtin) totals.user_instances += 1;
              const versionId = ver.version_id || "";
              let kind;
              let key;
              if (versionId && versionId.startsWith("v_byok_")) {
                kind = "byok_family";
                key = `${sutraId}|byok|${ver.provider || ""}|${ver.model || ""}`;
              } else if (versionId) {
                kind = "version";
                key = `${sutraId}|${versionId}`;
              } else {
                kind = "legacy_version";
                key = `${sutraId}|legacyver|${ver.provider || ""}|${ver.model || ""}|${ver.prompt_version || ""}`;
              }
              const g = addGroup(key, {
                sutra_id: sutraId,
                kind,
                version_id: versionId,
                provider: ver.provider || "",
                model: ver.model || "",
                prompt_version: ver.prompt_version || "",
                is_builtin: builtin,
                // AI 舊版預譯 = AI V1 世代（現行 V2/V3 內建不算舊版）
                is_ai_old: aiOld,
              });
              g.sentences += 1;
              g.bytes += byteLen(ver);
              if (!seenGroups.has(key)) {
                g.records += 1;
                seenGroups.add(key);
              }
              g.delete_keys.push({ record_id: item.id, version_index: vIdx });
            }
          } else if (
            entry &&
            (entry.literal_translation || entry.colloquial_translation || entry.dharma_analysis || entry.content)
          ) {
            // 舊格式單版紀錄：entry 本身即譯文內容、無 versions 陣列，整筆刪除
            totals.legacy_records += 1;
            const g = addGroup(`${sutraId}|legacyentry`, {
              sutra_id: sutraId,
              kind: "legacy_entry",
              version_id: "",
              provider: entry.provider || "",
              model: entry.model || "",
              prompt_version: entry.prompt_version || "",
              is_builtin: false,
              is_ai_old: false,
            });
            g.sentences += 1;
            g.records += 1;
            g.bytes += byteLen(entry);
            g.delete_keys.push({ record_id: item.id, version_index: null });
          } else {
            // 空紀錄：無可用譯文內容，仍須列出以便清理並與統計對帳
            totals.empty_records += 1;
            const g = addGroup(`${sutraId}|empty`, {
              sutra_id: sutraId,
              kind: "empty",
              version_id: "",
              provider: "",
              model: "",
              prompt_version: "",
              is_builtin: false,
              is_ai_old: false,
            });
            g.sentences += 1;
            g.records += 1;
            g.bytes += byteLen(item);
            g.delete_keys.push({ record_id: item.id, version_index: null });
          }
        }
        resolve({ groups: Object.values(groups), totals });
      };
      req.onerror = (e) => reject(e.target.error);
    });
  },

  // 以盤點產生的 delete_keys（record_id＋version_index；version_index 為 null 表整筆刪除）
  // 精確刪除勾選項目；同經其他版本不受影響。
  // 某句版本刪光則刪整筆紀錄；active 被刪時改以 builtinVersionRank 最高者為 active。
  // 回傳對帳數字：刪前/刪後版本實例與紀錄數、實際刪除數。
  async deleteTranslationVersions(deleteKeys) {
    const byRecord = new Map();
    for (const k of deleteKeys || []) {
      if (!k || !k.record_id) continue;
      if (!byRecord.has(k.record_id)) byRecord.set(k.record_id, { whole: false, indices: new Set() });
      const slot = byRecord.get(k.record_id);
      if (k.version_index == null) slot.whole = true;
      else slot.indices.add(k.version_index);
    }
    const emptyResult = {
      deleted_instances: 0,
      deleted_records: 0,
      before_instances: 0,
      after_instances: 0,
      before_records: 0,
      after_records: 0,
    };
    if (!byRecord.size) return emptyResult;
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("translations", "readwrite");
      const store = tx.objectStore("translations");
      const req = store.getAll();
      let beforeInstances = 0;
      let deletedInstances = 0;
      let deletedRecords = 0;
      let beforeRecords = 0;
      req.onsuccess = () => {
        const items = req.result || [];
        beforeRecords = items.length;
        for (const item of items) {
          const entry = item && item.entry;
          const versions = entry && Array.isArray(entry.versions) ? entry.versions : [];
          const objCount = versions.filter((v) => v && typeof v === "object").length;
          beforeInstances += objCount;
          const slot = byRecord.get(item.id);
          if (!slot) continue;
          if (slot.whole) {
            store.delete(item.id);
            deletedRecords += 1;
            deletedInstances += objCount;
            continue;
          }
          const kept = versions.filter((v, i) => !slot.indices.has(i));
          if (kept.length === versions.length) continue;
          deletedInstances += versions.length - kept.length;
          if (!kept.length) {
            store.delete(item.id);
            deletedRecords += 1;
            continue;
          }
          let activeId = entry.active_version_id;
          if (!kept.some((v) => v && v.version_id === activeId)) {
            const best = [...kept]
              .filter((v) => v && typeof v === "object")
              .sort((a, b) => builtinVersionRank(b) - builtinVersionRank(a))[0];
            activeId = best ? best.version_id : activeId;
          }
          store.put({
            ...item,
            entry: { ...entry, versions: kept, active_version_id: activeId },
            updated_at: new Date().toISOString(),
          });
        }
      };
      tx.oncomplete = () =>
        resolve({
          deleted_instances: deletedInstances,
          deleted_records: deletedRecords,
          before_instances: beforeInstances,
          after_instances: beforeInstances - deletedInstances,
          before_records: beforeRecords,
          after_records: beforeRecords - deletedRecords,
        });
      tx.onerror = (e) => reject(e.target.error);
    });
  },

  async saveCustomFascicle(sutraId, fascicle, sutraObj) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("custom_fascicles", "readwrite");
      const store = tx.objectStore("custom_fascicles");
      const id = `${sutraId}:${fascicle}`;
      store.put({ id, sutra_id: sutraId, fascicle, sutra: sutraObj, updated_at: new Date().toISOString() });
      tx.oncomplete = () => resolve();
      tx.onerror = (e) => reject(e.target.error);
    });
  },

  async getCustomFascicle(sutraId, fascicle) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("custom_fascicles", "readonly");
      const req = tx.objectStore("custom_fascicles").get(`${sutraId}:${fascicle}`);
      req.onsuccess = () => resolve(req.result?.sutra || null);
      req.onerror = (e) => reject(e.target.error);
    });
  },

  async listCustomFascicles(sutraId) {
    const db = await this.open();
    return new Promise((resolve) => {
      const tx = db.transaction("custom_fascicles", "readonly");
      const req = tx.objectStore("custom_fascicles").getAll();
      req.onsuccess = () => {
        const nums = (req.result || [])
          .filter((item) => item.sutra_id === sutraId && Number.isInteger(item.fascicle))
          .map((item) => item.fascicle);
        resolve(Array.from(new Set(nums)).sort((a, b) => a - b));
      };
      req.onerror = () => resolve([]);
    });
  },

  async listAllCustomFascicles() {
    const db = await this.open();
    return new Promise((resolve) => {
      try {
        const tx = db.transaction("custom_fascicles", "readonly");
        const req = tx.objectStore("custom_fascicles").getAll();
        req.onsuccess = () => {
          const map = {};
          for (const item of req.result || []) {
            if (!item?.sutra_id || !Number.isInteger(item.fascicle)) continue;
            if (!map[item.sutra_id]) map[item.sutra_id] = new Set();
            map[item.sutra_id].add(item.fascicle);
          }
          const out = {};
          for (const [sid, set] of Object.entries(map)) {
            out[sid] = Array.from(set).sort((a, b) => a - b);
          }
          resolve(out);
        };
        req.onerror = () => resolve({});
      } catch {
        resolve({});
      }
    });
  },

  async deleteSutraData(sutraId) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const stores = [];
      if (db.objectStoreNames.contains("custom_fascicles")) stores.push("custom_fascicles");
      if (db.objectStoreNames.contains("translations")) stores.push("translations");
      if (!stores.length) {
        resolve();
        return;
      }
      const tx = db.transaction(stores, "readwrite");
      for (const storeName of stores) {
        const store = tx.objectStore(storeName);
        const req = store.getAll();
        req.onsuccess = () => {
          for (const item of req.result || []) {
            if (item?.sutra_id === sutraId) {
              store.delete(item.id);
            }
          }
        };
      }
      tx.oncomplete = () => resolve();
      tx.onerror = (e) => reject(e.target.error);
    });
  },
};

const HIDDEN_PRELOADED_KEY = "buddhasutra_hidden_preloaded_sutras";

function getHiddenPreloadedSet() {
  try {
    const raw = localStorage.getItem(HIDDEN_PRELOADED_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function addHiddenPreloaded(sutraId) {
  const s = getHiddenPreloadedSet();
  s.add(sutraId);
  try {
    localStorage.setItem(HIDDEN_PRELOADED_KEY, JSON.stringify(Array.from(s)));
  } catch {}
}

function removeHiddenPreloaded(sutraId) {
  const s = getHiddenPreloadedSet();
  if (!s.has(sutraId)) return;
  s.delete(sutraId);
  try {
    localStorage.setItem(HIDDEN_PRELOADED_KEY, JSON.stringify(Array.from(s)));
  } catch {}
}

// ==================== 純前端 BYOK Gemini 呼叫器 ====================
function buildSentencePrompt(sutraTitle, edition, targetText, prevSentences, nextSentences, commentaries) {
  let commBlock = "（本句目前無對應古大德註疏節錄，請依佛學正統義理謹慎翻譯）";
  if (commentaries && commentaries.length) {
    commBlock = commentaries
      .map(
        (c) => {
          const orig = String(c.original_commentary || "");
          const clipped = orig.length > 700 ? `${orig.slice(0, 700)}…` : orig;
          return `- 【${c.dynasty || ""}・${c.master_name || ""} ${c.work_title || ""}】（${c.section_heading || ""}）：${clipped}`;
        }
      )
      .join("\n");
  }

  const prevStr = prevSentences.length ? prevSentences.join(" ") : "（段首）";
  const nextStr = nextSentences.length ? nextSentences.join(" ") : "（段末）";

  return `你是一位精通漢傳佛教典籍與歷代祖師註疏的佛學專家。請將以下《${sutraTitle}》（${edition}）中的指定句子翻譯並解析，輸出為**繁體中文純 JSON**（不要加額外說明文字）。

【上文脈絡】
${prevStr}

【待翻譯目標句】
${targetText}

【下文脈絡】
${nextStr}

【參考古大德註疏（請以此為法義核心依據，避免望文生義）】
${commBlock}

請嚴格輸出以下 JSON 結構：
{
  "literal_translation": "緊貼原文逐字對照之白話直譯（繁體中文）",
  "colloquial_translation": "流暢自然、現代人易懂的白話口語化新譯（繁體中文）",
  "dharma_analysis": "結合上述古大德註疏的法義解析（2~4句，準確深刻）",
  "terms": [
    {"term": "句中關鍵佛學名相", "explanation": "簡明精準的佛學解釋"}
  ]
}`;
}

function buildBatchSentencesPrompt(
  sutraTitle,
  edition,
  targetItems,
  prevSentences,
  nextSentences,
  commentaries,
  commentariesBySentence = null
) {
  let commBlock = "（本批經句目前無對應古大德註疏節錄，請依佛學正統義理謹慎翻譯）";
  if (commentariesBySentence) {
    // 相鄰經句常對到同一段註疏：每段只列一次，並標明對應哪幾句 ID
    const grouped = new Map();
    const noCommIds = [];
    for (const item of targetItems) {
      const sentenceCommentaries = commentariesBySentence[item.sentence_id] || [];
      if (!sentenceCommentaries.length) {
        noCommIds.push(item.sentence_id);
        continue;
      }
      for (const c of sentenceCommentaries) {
        const key = JSON.stringify([c.dynasty, c.master_name, c.work_title, c.section_heading, c.original_commentary]);
        if (!grouped.has(key)) grouped.set(key, { c, ids: [] });
        grouped.get(key).ids.push(item.sentence_id);
      }
    }
    const lines = [];
    for (const { c, ids } of grouped.values()) {
      const orig = String(c.original_commentary || "");
      const clipped = orig.length > 700 ? `${orig.slice(0, 700)}…` : orig;
      lines.push(
        `- [ID: ${ids.join(", ")}] 【${c.dynasty || ""}・${c.master_name || ""} ${c.work_title || ""}】（${c.section_heading || ""}）：${clipped}`
      );
    }
    if (noCommIds.length) lines.push(`- [ID: ${noCommIds.join(", ")}] 無對應註疏節錄`);
    commBlock = lines.join("\n");
  } else if (commentaries && commentaries.length) {
    commBlock = commentaries
      .map((c) => {
        const orig = String(c.original_commentary || "");
        const clipped = orig.length > 700 ? `${orig.slice(0, 700)}…` : orig;
        return `- 【${c.dynasty || ""}・${c.master_name || ""} ${c.work_title || ""}】（${c.section_heading || ""}）：${clipped}`;
      })
      .join("\n");
  }

  const prevStr = prevSentences.length ? prevSentences.join(" ") : "（段首）";
  const nextStr = nextSentences.length ? nextSentences.join(" ") : "（段末）";
  const targetsStr = targetItems
    .map((it, idx) => `${idx + 1}. [ID: ${it.sentence_id}] ${it.text}`)
    .join("\n");

  return `你是一位精通漢傳佛教典籍與歷代祖師註疏的佛學專家。請將以下《${sutraTitle}》（${edition}）中連續的 ${targetItems.length} 句經文，結合前後文脈與祖師註疏**逐句對應**翻譯並解析，輸出為**繁體中文純 JSON**（不要加額外說明文字）。

【上文脈絡】
${prevStr}

【待翻譯經句組（請依序為每一句產生對應項目，並原樣保留 sentence_id，不可遺漏或合併項目）】
${targetsStr}

【下文脈絡】
${nextStr}

【參考古大德註疏（請以此為法義核心依據，避免望文生義）】
${commBlock}

請嚴格輸出以下 JSON 結構（items 陣列長度必須等於 ${targetItems.length}）：
{
  "items": [
    {
      "sentence_id": "原樣填入對應句之 ID",
      "literal_translation": "緊貼該句原文之白話直譯（繁體中文）",
      "colloquial_translation": "流暢自然、前後文語氣連貫的白話口語化新譯（繁體中文）",
      "dharma_analysis": "結合前後文與上述古大德註疏的法義解析（1~3句，簡明深刻；若與相鄰短句同屬一組問答，可點明承接關係）",
      "terms": [
        {"term": "該句關鍵佛學名相（無則留空陣列）", "explanation": "簡明精準的佛學解釋"}
      ]
    }
  ]
}`;
}

function buildCommentaryPrompt(masterName, workTitle, originalCommentary) {
  return `你是一位精通漢傳佛學、古漢語文言文與祖師註疏的佛學專家。
請為以下【${masterName}《${workTitle}》】的文言註疏段落撰寫一份「現代白話法義導讀」。

【古大德註疏原文】
${originalCommentary}

請以繁體中文撰寫，約 200~450 字（若原文篇幅較長可條理分段說明），完整闡述此段註疏的核心意旨、祖師立意剖析、以及對修持經文的關鍵啟發。請務必完整收尾、切勿中斷，直接輸出純文字導讀即可。`;
}

const GEMINI_FALLBACK_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3.1-flash-lite-preview",
  "gemini-3-flash-preview",
  "gemini-3.8-flash",
  "gemini-3.7-flash",
  "gemini-3.5-flash",
  "gemini-4-neon",
  "gemini-4-hydrogen",
];

async function _callSingleGeminiModel(apiKey, model, prompt, isJson, signal = null) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens: 8192,
      ...(isJson ? { responseMimeType: "application/json" } : {}),
    },
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    ...(signal ? { signal } : {}),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const rawMsg = data.error?.message || `HTTP ${res.status}`;
    const err = new Error(rawMsg);
    err.status = res.status;
    err.model = model;
    throw err;
  }

  const candidate = data.candidates?.[0];
  const parts = candidate?.content?.parts || [];
  const rawText = parts
    .filter((p) => !p.thought && typeof p.text === "string")
    .map((p) => p.text)
    .join("");
  if (!rawText) throw new Error("Gemini 未回傳有效內容");

  if (!isJson) return rawText.trim();

  // JSON 解析與防護（支援 {...} 與 [...]）
  let text = rawText.trim();
  const fence = text.match(/```(?:json)?\s*([\{\[][\s\S]*?[\}\]])\s*```/);
  if (fence) {
    text = fence[1];
  } else {
    const os = text.indexOf("{");
    const oe = text.lastIndexOf("}");
    const as = text.indexOf("[");
    const ae = text.lastIndexOf("]");
    if (as !== -1 && (os === -1 || as < os) && ae > as) {
      text = text.slice(as, ae + 1);
    } else if (os !== -1 && oe > os) {
      text = text.slice(os, oe + 1);
    }
  }
  return JSON.parse(text);
}

async function callDirectGeminiApi(prompt, isJson = true, allowFallback = true, signal = null) {
  const apiKey = state.userApiKey.trim();
  if (!apiKey) {
    throw new Error("尚未設定 Gemini API Key，請點擊頂部「🔑 API 設定」填入個人金鑰。");
  }
  const primaryModel = state.userModel || "gemini-3.5-flash-lite";
  let candidates = allowFallback
    ? [primaryModel, ...GEMINI_FALLBACK_MODELS.filter((m) => m !== primaryModel)]
    : [primaryModel];

  // 若背景檢測已有結果，優先嘗試確認可連線(ok)的模型，並略過已知 404 模型
  if (allowFallback && Object.keys(state.modelProbeResults || {}).length > 0) {
    const probes = state.modelProbeResults;
    const filtered = candidates.filter((m) => probes[m]?.status !== "not_found");
    if (filtered.length > 0) candidates = filtered;
    const rank = (m) => {
      const st = probes[m]?.status;
      if (st === "ok") return m === primaryModel ? 0 : 1;
      if (!st || st === "checking") return m === primaryModel ? 2 : 3;
      if (st === "quota") return 4;
      return 5;
    };
    candidates = [...candidates].sort((a, b) => rank(a) - rank(b));
  }

  let lastErr = null;
  const triedQuotaModels = [];

  for (const model of candidates) {
    if (signal?.aborted) {
      const abortErr = new Error("Aborted");
      abortErr.name = "AbortError";
      throw abortErr;
    }
    try {
      const result = await _callSingleGeminiModel(apiKey, model, prompt, isJson, signal);
      state.lastUsedModel = model;
      return result;
    } catch (err) {
      if (err?.name === "AbortError" || signal?.aborted) throw err;
      lastErr = err;
      const isQuota = err.status === 429 || /quota|rate.?limit/i.test(err.message || "");
      const isNotFound = err.status === 404;
      if (allowFallback && (isQuota || isNotFound)) {
        if (isQuota) triedQuotaModels.push(model);
        continue;
      }
      throw err;
    }
  }

  if (triedQuotaModels.length) {
    const retryMatch = (lastErr?.message || "").match(/retry in ([0-9a-zA-Z.]+)/i);
    const retryHint = retryMatch ? `（Google 建議等候：${retryMatch[1]}）` : "";
    throw new Error(
      `此 API Key 的免費層配額已達上限（已自動嘗試 ${triedQuotaModels.join("、")} 皆回傳 429）${retryHint}。建議至 Google AI Studio 綁定計費，或稍候配額重置後再試。`
    );
  }
  throw lastErr || new Error("Gemini API 呼叫失敗");
}

// ==================== 純前端 NVIDIA NIM 呼叫器 ====================
const NVIDIA_BASE_URL = "https://integrate.api.nvidia.com/v1";
const NVIDIA_FALLBACK_MODELS = [
  "nvidia/nemotron-3-ultra-550b-a55b",
  "moonshotai/kimi-k3.1-pro",
  "stepfun-ai/step-5-preview",
  "z-ai/glm-5.3-flash",
];

function stripThinkTags(text) {
  let out = String(text || "").replace(/<think>[\s\S]*?<\/think>/g, "");
  // 部分模型樣板省略開頭 <think>，只留結尾 </think>：其前方全為思考內容
  if (out.includes("</think>")) out = out.split("</think>").pop();
  return out.trim();
}

// 取出推理模型的思考內容（僅供畫面顯示，不存檔）
function extractThinkText(text) {
  const raw = String(text || "");
  const parts = [...raw.matchAll(/<think>([\s\S]*?)<\/think>/g)].map((m) => m[1].trim());
  const remainder = raw.replace(/<think>[\s\S]*?<\/think>/g, "");
  if (remainder.includes("</think>")) {
    parts.push(remainder.split("</think>")[0].replace("<think>", "").trim());
  }
  return parts.filter(Boolean).join("\n\n");
}

// 最近一次瀏覽器直連 NVIDIA 回覆之思考內容（呼叫端於 await 後立即取用）
let lastNvidiaReasoning = "";

// ---------- AI 思考過程（推理模型 <think>）：只存在本次瀏覽記憶體，不寫入知識庫 ----------
const AI_REASONING_MAX_ENTRIES = 300;
const aiReasoningCache = new Map(); // `${sutraId}:${fascicle}:${sid}` → { text, batchSize }
let aiReasoningOpen = false;

function setSentenceReasoning(sutraId, fascicle, sid, text, batchSize = 1) {
  const key = `${sutraId}:${fascicle}:${sid}`;
  aiReasoningCache.delete(key);
  const clean = String(text || "").trim();
  if (!clean) return;
  aiReasoningCache.set(key, { text: clean, batchSize });
  while (aiReasoningCache.size > AI_REASONING_MAX_ENTRIES) {
    aiReasoningCache.delete(aiReasoningCache.keys().next().value);
  }
}

function getSentenceReasoning(sid) {
  return aiReasoningCache.get(`${state.currentSutraId}:${state.currentFascicle}:${sid}`) || null;
}

function parseNvidiaJson(rawText) {
  let text = rawText;
  const fence = text.match(/```(?:json)?\s*([\{\[][\s\S]*?[\}\]])\s*```/);
  if (fence) {
    text = fence[1];
  } else {
    const os = text.indexOf("{");
    const oe = text.lastIndexOf("}");
    const as = text.indexOf("[");
    const ae = text.lastIndexOf("]");
    if (as !== -1 && (os === -1 || as < os) && ae > as) {
      text = text.slice(as, ae + 1);
    } else if (os !== -1 && oe > os) {
      text = text.slice(os, oe + 1);
    }
  }
  return JSON.parse(text);
}

function buildNvidiaJsonRepairPrompt(prompt) {
  return `${prompt}\n\n【自動格式修復重試】前一次回覆不是完整有效的 JSON，或輸出遭截斷。請根據原始要求重新生成，只輸出完整、合法的 JSON，不要附加說明或 Markdown；請縮短解析內容並最多列出 3 個名相，確保 JSON 完整閉合。`;
}

function getNvidiaChatEndpoint(proxyOverride = null) {
  const raw = proxyOverride !== null ? proxyOverride : state.nvidiaProxyUrl;
  const cleaned = String(raw || "").trim().replace(/\/+$/, "");
  if (cleaned) {
    return cleaned.endsWith("/v1/chat/completions") ? cleaned : `${cleaned}/v1/chat/completions`;
  }
  return `${NVIDIA_BASE_URL}/chat/completions`;
}

async function _callSingleNvidiaModel(apiKey, model, prompt, isJson, signal = null, maxTokens = 4096) {
  if (isLocalhostOrigin()) {
    throw new Error("localhost 模式只使用本機 FastAPI 連接 NVIDIA，不會呼叫 Cloudflare Worker。");
  }
  const url = getNvidiaChatEndpoint();
  let requestPrompt = prompt;
  for (let attempt = 0; attempt < (isJson ? 2 : 1); attempt++) {
    let res;
    try {
      res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          model,
          messages: [{ role: "user", content: requestPrompt }],
          temperature: 0.2,
          top_p: 0.9,
          max_tokens: maxTokens,
          stream: false,
        }),
        ...(signal ? { signal } : {}),
      });
    } catch (netErr) {
      if (netErr?.name === "AbortError" || signal?.aborted) throw netErr;
      const hint = state.nvidiaProxyUrl
        ? `無法連線至 NVIDIA 代理網址（${state.nvidiaProxyUrl}），請確認 Cloudflare Worker 是否已部署且網址正確。`
        : "無法由瀏覽器直連 NVIDIA NIM API（瀏覽器 CORS 限制）。請於「🔑 API 設定 → NVIDIA」填入 Cloudflare Worker 代理網址，或改用本機後端模式（python run_app.py）。";
      const err = new Error(hint);
      err.status = 0;
      err.model = model;
      throw err;
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const rawMsg = data.detail || data.error?.message || `HTTP ${res.status}`;
      const err = new Error(rawMsg);
      err.status = res.status;
      err.model = model;
      throw err;
    }

    const choice = data.choices?.[0] || {};
    const rawContent = choice.message?.content || "";
    lastNvidiaReasoning =
      extractThinkText(rawContent) ||
      String(choice.message?.reasoning_content || choice.message?.reasoning || "").trim();
    const rawText = stripThinkTags(rawContent);
    if (!isJson) {
      if (!rawText) throw new Error("NVIDIA NIM 未回傳有效內容");
      return rawText;
    }

    try {
      if (choice.finish_reason === "length" || choice.finish_reason === "max_tokens") {
        throw new Error("輸出達 token 上限，JSON 可能遭截斷");
      }
      if (!rawText) throw new Error("NVIDIA NIM 未回傳有效內容");
      return parseNvidiaJson(rawText);
    } catch (formatErr) {
      if (attempt === 0) {
        requestPrompt = buildNvidiaJsonRepairPrompt(prompt);
        continue;
      }
      throw new Error(`NVIDIA NIM 回應格式無效；已自動重試一次仍失敗：${formatErr?.message || formatErr}`);
    }
  }
  throw new Error("NVIDIA NIM 回應格式無效；已自動重試一次仍失敗。");
}

async function callDirectNvidiaApi(prompt, isJson = true, allowFallback = true, signal = null, maxTokens = 4096) {
  if (isLocalhostOrigin()) {
    throw new Error("localhost 模式只使用本機 FastAPI 連接 NVIDIA，不會呼叫 Cloudflare Worker。");
  }
  const apiKey = state.nvidiaApiKey.trim();
  if (!apiKey) {
    throw new Error("尚未設定 NVIDIA API Key，請點擊頂部「🔑 API 設定」→「🟢 NVIDIA NIM API」填入個人金鑰。");
  }
  lastNvidiaReasoning = "";
  const primaryModel = state.nvidiaModel || "nvidia/nemotron-3-ultra-550b-a55b";
  let candidates = allowFallback
    ? [primaryModel, ...NVIDIA_FALLBACK_MODELS.filter((m) => m !== primaryModel)]
    : [primaryModel];

  if (allowFallback && Object.keys(state.nvidiaProbeResults || {}).length > 0) {
    const probes = state.nvidiaProbeResults;
    const filtered = candidates.filter((m) => probes[m]?.status !== "not_found");
    if (filtered.length > 0) candidates = filtered;
    const rank = (m) => {
      const st = probes[m]?.status;
      if (st === "ok") return m === primaryModel ? 0 : 1;
      if (!st || st === "checking") return m === primaryModel ? 2 : 3;
      if (st === "quota") return 4;
      return 5;
    };
    candidates = [...candidates].sort((a, b) => rank(a) - rank(b));
  }

  let lastErr = null;
  for (const model of candidates) {
    if (signal?.aborted) {
      const abortErr = new Error("Aborted");
      abortErr.name = "AbortError";
      throw abortErr;
    }
    try {
      const result = await _callSingleNvidiaModel(apiKey, model, prompt, isJson, signal, maxTokens);
      state.lastUsedNvidiaModel = model;
      return result;
    } catch (err) {
      if (err?.name === "AbortError" || signal?.aborted) throw err;
      lastErr = err;
      const isRetryable = err.status === 429 || err.status === 404;
      if (allowFallback && isRetryable) continue;
      throw err;
    }
  }
  throw lastErr || new Error("NVIDIA NIM API 呼叫失敗");
}

// ==================== 純前端 Groq 呼叫器（Ver2.169） ====================
// Groq 免費方案免信用卡；端點 OpenAI 相容且開放瀏覽器直連（CORS 實測通過），免代理。
const GROQ_CHAT_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_FALLBACK_MODELS = ["qwen/qwen3.8-27b", "openai/gpt-oss-120b", "openai/gpt-oss-20b"];
let lastGroqReasoning = "";

async function _callSingleGroqModel(apiKey, model, prompt, isJson, signal = null, maxTokens = 4096) {
  let requestPrompt = prompt;
  for (let attempt = 0; attempt < (isJson ? 2 : 1); attempt++) {
    let res;
    try {
      res = await fetch(GROQ_CHAT_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          model,
          messages: [{ role: "user", content: requestPrompt }],
          temperature: 0.2,
          top_p: 0.9,
          max_tokens: maxTokens,
          stream: false,
        }),
        ...(signal ? { signal } : {}),
      });
    } catch (netErr) {
      if (netErr?.name === "AbortError" || signal?.aborted) throw netErr;
      const err = new Error("無法連線至 Groq API，請檢查網路後重試。");
      err.status = 0;
      err.model = model;
      throw err;
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const rawMsg = data.error?.message || data.detail || `HTTP ${res.status}`;
      const err = new Error(res.status === 429 ? `Groq 免費配額已達上限（429）：${rawMsg}` : rawMsg);
      err.status = res.status;
      err.model = model;
      throw err;
    }
    const choice = data.choices?.[0] || {};
    const rawContent = choice.message?.content || "";
    lastGroqReasoning =
      extractThinkText(rawContent) ||
      String(choice.message?.reasoning_content || choice.message?.reasoning || "").trim();
    const rawText = stripThinkTags(rawContent);
    if (!isJson) {
      if (!rawText) throw new Error("Groq 未回傳有效內容");
      return rawText;
    }
    try {
      if (choice.finish_reason === "length" || choice.finish_reason === "max_tokens") {
        throw new Error("輸出達 token 上限，JSON 可能遭截斷");
      }
      if (!rawText) throw new Error("Groq 未回傳有效內容");
      return parseNvidiaJson(rawText);
    } catch (formatErr) {
      if (attempt === 0) {
        requestPrompt = buildNvidiaJsonRepairPrompt(prompt);
        continue;
      }
      throw new Error(`Groq 回應格式無效；已自動重試一次仍失敗：${formatErr?.message || formatErr}`);
    }
  }
  throw new Error("Groq 回應格式無效；已自動重試一次仍失敗。");
}

async function callDirectGroqApi(prompt, isJson = true, allowFallback = true, signal = null, maxTokens = 4096) {
  const apiKey = state.groqApiKey.trim();
  if (!apiKey) {
    throw new Error("尚未設定 Groq API Key，請點擊頂部「設定」→「Groq」填入個人金鑰。");
  }
  lastGroqReasoning = "";
  const primaryModel = state.groqModel || "qwen/qwen3.8-27b";
  const candidates = allowFallback
    ? [primaryModel, ...GROQ_FALLBACK_MODELS.filter((m) => m !== primaryModel)]
    : [primaryModel];
  let lastErr = null;
  for (const model of candidates) {
    if (signal?.aborted) {
      const abortErr = new Error("Aborted");
      abortErr.name = "AbortError";
      throw abortErr;
    }
    try {
      const result = await _callSingleGroqModel(apiKey, model, prompt, isJson, signal, maxTokens);
      state.lastUsedGroqModel = model;
      return result;
    } catch (err) {
      if (err?.name === "AbortError" || signal?.aborted) throw err;
      lastErr = err;
      if (allowFallback && (err.status === 429 || err.status === 404)) continue;
      throw err;
    }
  }
  throw lastErr || new Error("Groq API 呼叫失敗");
}

async function probeSingleGroqModel(model, apiKeyOverride = "") {
  const key = (apiKeyOverride || state.groqApiKey || "").trim();
  if (!key) {
    return { model, ok: false, status: "no_key", http_status: null, latency_ms: 0, message: "尚未設定金鑰" };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  const t0 = performance.now();
  try {
    const res = await fetch(GROQ_CHAT_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: "ok" }],
        max_tokens: 1,
        temperature: 0,
        stream: false,
      }),
      signal: controller.signal,
    });
    const latency_ms = Math.round(performance.now() - t0);
    if (res.ok) {
      return { model, ok: true, status: "ok", http_status: 200, latency_ms, message: "可連線" };
    }
    const data = await res.json().catch(() => ({}));
    const rawMsg = data.error?.message || data.detail || `HTTP ${res.status}`;
    const low = rawMsg.toLowerCase();
    let status = "error";
    if (res.status === 429 || /rate.?limit|quota/.test(low)) status = "quota";
    else if (res.status === 404 || low.includes("not found")) status = "not_found";
    else if (res.status === 401 || (res.status === 400 && (low.includes("api key") || low.includes("invalid api key") || low.includes("unauthorized"))) || low.includes("unauthorized") || low.includes("invalid api key")) status = "auth_error";
    else if (res.status === 403) status = "forbidden";
    return { model, ok: false, status, http_status: res.status, latency_ms, message: rawMsg };
  } catch (err) {
    const latency_ms = Math.round(performance.now() - t0);
    const isAbort = err?.name === "AbortError";
    return {
      model,
      ok: false,
      status: isAbort ? "timeout" : "error",
      http_status: null,
      latency_ms,
      message: isAbort ? "連線逾時" : "無法連線至 Groq API，請檢查網路",
    };
  } finally {
    clearTimeout(timer);
  }
}

// ==================== 背景逐一檢測 Gemini 模型連線狀態 ====================
const MODEL_PROBE_CACHE_TTL_MS = 10 * 60 * 1000;

function getPresetGeminiModels() {
  if (!els.byokModelSelect) return [];
  return Array.from(els.byokModelSelect.options)
    .map((o) => o.value)
    .filter((v) => v && v !== "custom");
}

function getProbeCacheKey(apiKeyOverride = "") {
  const key = (apiKeyOverride || state.userApiKey || "").trim();
  if (key) return `buddhasutra_model_probes_v1:key_${key.slice(-6)}`;
  if (state.isBackendAvailable && state.llmStatus?.gemini?.configured) {
    return "buddhasutra_model_probes_v1:backend_env";
  }
  return null;
}

function formatProbeSuffix(res) {
  if (!res) return { icon: "", suffix: "" };
  switch (res.status) {
    case "checking":
      return { icon: "⏳ ", suffix: " — 檢測中..." };
    case "ok":
      return { icon: "🟢 ", suffix: res.latency_ms ? ` [可連線 ${res.latency_ms}ms]` : " [可連線]" };
    case "quota":
      return { icon: "🟡 ", suffix: " [配額已滿 429]" };
    case "not_found":
      return { icon: "🔴 ", suffix: " [不支援 404]" };
    case "forbidden":
      return { icon: "🔴 ", suffix: " [無權限 403]" };
    case "auth_error":
      return { icon: "🔴 ", suffix: " [金鑰無效]" };
    case "timeout":
      return { icon: "⚪ ", suffix: " [連線逾時]" };
    default:
      return { icon: "🔴 ", suffix: res.http_status ? ` [失敗 ${res.http_status}]` : " [無法連線]" };
  }
}

function applyModelProbeOptionLabels() {
  if (!els.byokModelSelect) return;
  for (const opt of els.byokModelSelect.options) {
    if (!opt.value || opt.value === "custom") continue;
    if (!opt.dataset.baseLabel) opt.dataset.baseLabel = opt.textContent;
    const base = opt.dataset.baseLabel;
    const res = state.modelProbeResults[opt.value];
    if (!res) {
      opt.textContent = base;
    } else {
      const { icon, suffix } = formatProbeSuffix(res);
      opt.textContent = `${icon}${base}${suffix}`;
    }
  }
}

function updateModelProbeSummary(customText = null, tone = "") {
  if (!els.modelProbeSummary) return;
  if (customText !== null) {
    els.modelProbeSummary.textContent = customText;
    els.modelProbeSummary.className = `model-probe-summary ${tone}`.trim();
    return;
  }

  const models = getPresetGeminiModels();
  const total = models.length;
  let done = 0;
  let okCount = 0;
  let quotaCount = 0;
  let failCount = 0;

  for (const m of models) {
    const r = state.modelProbeResults[m];
    if (!r || r.status === "checking") continue;
    done++;
    if (r.status === "ok") okCount++;
    else if (r.status === "quota") quotaCount++;
    else failCount++;
  }

  if (state.modelProbeRunning) {
    els.modelProbeSummary.textContent = `🔄 背景檢測中 (${done}/${total})… 目前 ${okCount} 個可連線`;
    els.modelProbeSummary.className = "model-probe-summary";
  } else if (done > 0) {
    const parts = [`${okCount}/${total} 個模型可連線`];
    if (quotaCount > 0) parts.push(`${quotaCount} 個配額滿`);
    if (failCount > 0) parts.push(`${failCount} 個不可用`);
    els.modelProbeSummary.textContent = `✓ 背景檢測完成：${parts.join("、")}`;
    els.modelProbeSummary.className = `model-probe-summary ${okCount > 0 ? "ok" : "warn"}`;
  }
}

async function probeSingleGeminiModelDirect(apiKey, model) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  const t0 = performance.now();
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "ok" }] }],
        generationConfig: { maxOutputTokens: 1, temperature: 0 },
      }),
      signal: controller.signal,
    });
    const latency_ms = Math.round(performance.now() - t0);
    if (res.ok) {
      return { model, ok: true, status: "ok", http_status: 200, latency_ms, message: "可連線" };
    }
    const data = await res.json().catch(() => ({}));
    const rawMsg = data.error?.message || `HTTP ${res.status}`;
    const low = rawMsg.toLowerCase();
    let status = "error";
    if (res.status === 429 || /quota|rate.?limit/.test(low)) status = "quota";
    else if (res.status === 404 || low.includes("not found")) status = "not_found";
    else if (res.status === 401 || (res.status === 400 && (low.includes("api key") || low.includes("api_key_invalid") || low.includes("invalid api key")))) status = "auth_error";
    else if (res.status === 403) status = low.includes("api key") ? "auth_error" : "forbidden";
    return { model, ok: false, status, http_status: res.status, latency_ms, message: rawMsg };
  } catch (err) {
    const latency_ms = Math.round(performance.now() - t0);
    const isAbort = err?.name === "AbortError";
    return {
      model,
      ok: false,
      status: isAbort ? "timeout" : "error",
      http_status: null,
      latency_ms,
      message: isAbort ? "連線逾時" : (err?.message || "網路錯誤"),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function probeSingleGeminiModel(model, apiKeyOverride = "") {
  const key = (apiKeyOverride || state.userApiKey || "").trim();
  if (key) {
    return probeSingleGeminiModelDirect(key, model);
  }
  if (state.isBackendAvailable && state.llmStatus?.gemini?.configured) {
    try {
      return await apiJson("/api/llm/probe-model", {
        method: "POST",
        body: JSON.stringify({ model }),
      });
    } catch (err) {
      return { model, ok: false, status: "error", http_status: null, latency_ms: 0, message: err.message };
    }
  }
  return { model, ok: false, status: "no_key", http_status: null, latency_ms: 0, message: "尚未設定金鑰" };
}

async function probeAllGeminiModelsInBackground({ force = false, apiKeyOverride = "" } = {}) {
  const models = getPresetGeminiModels();
  if (!models.length) return;

  const cacheKey = getProbeCacheKey(apiKeyOverride);
  if (!cacheKey) {
    state.modelProbeResults = {};
    state.modelProbeRunning = false;
    applyModelProbeOptionLabels();
    updateModelProbeSummary("尚未設定 Gemini API Key，設定後將自動背景檢測全部模型", "warn");
    return;
  }

  // 優先讀取本分頁 10 分鐘內快取，避免重整頁面重複消耗配額
  if (!force) {
    try {
      const cachedRaw = sessionStorage.getItem(cacheKey);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Date.now() - (cached.ts || 0) < MODEL_PROBE_CACHE_TTL_MS && cached.results) {
          state.modelProbeResults = cached.results;
          state.modelProbeRunning = false;
          applyModelProbeOptionLabels();
          updateModelProbeSummary();
          return;
        }
      }
    } catch {
      // ignore storage errors
    }
  }

  const runId = ++state.modelProbeRunId;
  state.modelProbeRunning = true;
  state.modelProbeResults = {};
  for (const m of models) {
    state.modelProbeResults[m] = { model: m, ok: false, status: "checking", latency_ms: 0 };
  }
  if (els.reprobeModelsBtn) els.reprobeModelsBtn.disabled = true;
  applyModelProbeOptionLabels();
  updateModelProbeSummary();

  let abortedByAuth = false;
  let cursor = 0;
  const concurrency = 2;

  async function worker() {
    while (cursor < models.length && !abortedByAuth && state.modelProbeRunId === runId) {
      const m = models[cursor++];
      const res = await probeSingleGeminiModel(m, apiKeyOverride);
      if (state.modelProbeRunId !== runId) return;
      state.modelProbeResults[m] = res;
      if (res.status === "auth_error") {
        abortedByAuth = true;
        for (const rem of models) {
          if (state.modelProbeResults[rem]?.status === "checking") {
            state.modelProbeResults[rem] = { model: rem, ok: false, status: "auth_error", message: "金鑰無效" };
          }
        }
      }
      applyModelProbeOptionLabels();
      updateModelProbeSummary();
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  if (state.modelProbeRunId !== runId) return;

  state.modelProbeRunning = false;
  if (els.reprobeModelsBtn) els.reprobeModelsBtn.disabled = false;

  if (abortedByAuth) {
    updateModelProbeSummary("❌ API Key 無效或無存取權限，已停止背景檢測", "err");
  } else {
    updateModelProbeSummary();
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), results: state.modelProbeResults }));
    } catch {
      // ignore
    }
  }
}

// ==================== 背景逐一檢測 NVIDIA NIM 模型連線狀態 ====================
function getPresetNvidiaModels() {
  if (!els.nvidiaModelSelect) return [];
  return Array.from(els.nvidiaModelSelect.options)
    .map((o) => o.value)
    .filter((v) => v && v !== "custom");
}

function getNvidiaProbeCacheKey(apiKeyOverride = "") {
  const key = (apiKeyOverride || state.nvidiaApiKey || "").trim();
  const proxyTag = state.nvidiaProxyUrl ? `_p${state.nvidiaProxyUrl.slice(-8)}` : "_direct";
  if (key) return `buddhasutra_nvidia_probes_v2:key_${key.slice(-6)}${proxyTag}`;
  if (state.isBackendAvailable && state.llmStatus?.nvidia?.configured) {
    return "buddhasutra_nvidia_probes_v2:backend_env";
  }
  return null;
}

function applyNvidiaProbeOptionLabels() {
  if (!els.nvidiaModelSelect) return;
  for (const opt of els.nvidiaModelSelect.options) {
    if (!opt.value || opt.value === "custom") continue;
    if (!opt.dataset.baseLabel) opt.dataset.baseLabel = opt.textContent;
    const base = opt.dataset.baseLabel;
    const res = state.nvidiaProbeResults[opt.value];
    if (!res) {
      opt.textContent = base;
    } else {
      const { icon, suffix } = formatProbeSuffix(res);
      opt.textContent = `${icon}${base}${suffix}`;
    }
  }
}

function updateNvidiaProbeSummary(customText = null, tone = "") {
  if (!els.nvidiaProbeSummary) return;
  if (customText !== null) {
    els.nvidiaProbeSummary.textContent = customText;
    els.nvidiaProbeSummary.className = `model-probe-summary ${tone}`.trim();
    return;
  }

  const models = getPresetNvidiaModels();
  const total = models.length;
  let done = 0;
  let okCount = 0;
  let quotaCount = 0;
  let failCount = 0;

  for (const m of models) {
    const r = state.nvidiaProbeResults[m];
    if (!r || r.status === "checking") continue;
    done++;
    if (r.status === "ok") okCount++;
    else if (r.status === "quota") quotaCount++;
    else failCount++;
  }

  if (state.nvidiaProbeRunning) {
    els.nvidiaProbeSummary.textContent = `🔄 NVIDIA 背景檢測中 (${done}/${total})… 目前 ${okCount} 個可連線`;
    els.nvidiaProbeSummary.className = "model-probe-summary";
  } else if (done > 0) {
    const parts = [`${okCount}/${total} 個模型可連線`];
    if (quotaCount > 0) parts.push(`${quotaCount} 個限流`);
    if (failCount > 0) parts.push(`${failCount} 個不可用`);
    els.nvidiaProbeSummary.textContent = `✓ NVIDIA 背景檢測完成：${parts.join("、")}`;
    els.nvidiaProbeSummary.className = `model-probe-summary ${okCount > 0 ? "ok" : "warn"}`;
  }
}

async function probeSingleNvidiaModel(model, apiKeyOverride = "") {
  const key = (apiKeyOverride || state.nvidiaApiKey || "").trim();
  // 本機後端模式優先由 FastAPI 代理探測（完全避開瀏覽器 CORS 限制）
  if (state.isBackendAvailable) {
    if (!key && !state.llmStatus?.nvidia?.configured) {
      return { model, ok: false, status: "no_key", http_status: null, latency_ms: 0, message: "尚未設定金鑰" };
    }
    try {
      return await apiJson("/api/llm/probe-model", {
        method: "POST",
        body: JSON.stringify({ model, provider: "nvidia", api_key: key || undefined }),
      });
    } catch (err) {
      return { model, ok: false, status: "error", http_status: null, latency_ms: 0, message: err.message };
    }
  }

  if (isLocalhostOrigin()) {
    return {
      model,
      ok: false,
      status: "backend_unavailable",
      http_status: null,
      latency_ms: 0,
      message: "localhost 模式只使用本機 FastAPI 連接 NVIDIA，不會呼叫 Cloudflare Worker。",
    };
  }

  if (!key) {
    return { model, ok: false, status: "no_key", http_status: null, latency_ms: 0, message: "尚未設定金鑰" };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  const t0 = performance.now();
  try {
    const res = await fetch(getNvidiaChatEndpoint(), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: "ok" }],
        max_tokens: 1,
        temperature: 0,
        stream: false,
      }),
      signal: controller.signal,
    });
    const latency_ms = Math.round(performance.now() - t0);
    if (res.ok) {
      return { model, ok: true, status: "ok", http_status: 200, latency_ms, message: "可連線" };
    }
    const data = await res.json().catch(() => ({}));
    const rawMsg = data.detail || data.error?.message || `HTTP ${res.status}`;
    const low = rawMsg.toLowerCase();
    let status = "error";
    if (res.status === 429 || /rate.?limit|quota/.test(low)) status = "quota";
    else if (res.status === 404 || low.includes("not found")) status = "not_found";
    else if (res.status === 401 || (res.status === 400 && (low.includes("api key") || low.includes("invalid api key") || low.includes("unauthorized"))) || low.includes("unauthorized") || low.includes("invalid api key")) status = "auth_error";
    else if (res.status === 403) status = "forbidden";
    return { model, ok: false, status, http_status: res.status, latency_ms, message: rawMsg };
  } catch (err) {
    const latency_ms = Math.round(performance.now() - t0);
    const isAbort = err?.name === "AbortError";
    return {
      model,
      ok: false,
      status: isAbort ? "timeout" : state.nvidiaProxyUrl ? "error" : "cors",
      http_status: null,
      latency_ms,
      message: isAbort
        ? "連線逾時"
        : state.nvidiaProxyUrl
          ? "代理網址連線失敗，請檢查 Cloudflare Worker"
          : "瀏覽器 CORS 限制（請填入 Cloudflare Worker 代理網址）",
    };
  } finally {
    clearTimeout(timer);
  }
}

async function probeAllNvidiaModelsInBackground({ force = false, apiKeyOverride = "" } = {}) {
  const models = getPresetNvidiaModels();
  if (!models.length) return;

  const cacheKey = getNvidiaProbeCacheKey(apiKeyOverride);
  if (!cacheKey) {
    state.nvidiaProbeResults = {};
    state.nvidiaProbeRunning = false;
    applyNvidiaProbeOptionLabels();
    updateNvidiaProbeSummary("尚未設定 NVIDIA API Key，設定後將自動背景檢測全部模型", "warn");
    return;
  }

  if (!force) {
    try {
      const cachedRaw = sessionStorage.getItem(cacheKey);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Date.now() - (cached.ts || 0) < MODEL_PROBE_CACHE_TTL_MS && cached.results) {
          state.nvidiaProbeResults = cached.results;
          state.nvidiaProbeRunning = false;
          applyNvidiaProbeOptionLabels();
          updateNvidiaProbeSummary();
          return;
        }
      }
    } catch {
      // ignore
    }
  }

  if (!state.isBackendAvailable && !state.nvidiaProxyUrl) {
    state.nvidiaProbeResults = {};
    state.nvidiaProbeRunning = false;
    applyNvidiaProbeOptionLabels();
    updateNvidiaProbeSummary("⚠️ 雲端純前端模式需先填入 Cloudflare Worker 代理網址才能繞過 NVIDIA CORS 限制", "warn");
    return;
  }

  const runId = ++state.nvidiaProbeRunId;
  state.nvidiaProbeRunning = true;
  state.nvidiaProbeResults = {};
  for (const m of models) {
    state.nvidiaProbeResults[m] = { model: m, ok: false, status: "checking", latency_ms: 0 };
  }
  if (els.reprobeNvidiaModelsBtn) els.reprobeNvidiaModelsBtn.disabled = true;
  applyNvidiaProbeOptionLabels();
  updateNvidiaProbeSummary();

  let abortedByAuth = false;
  let cursor = 0;
  const concurrency = 2;

  async function worker() {
    while (cursor < models.length && !abortedByAuth && state.nvidiaProbeRunId === runId) {
      const m = models[cursor++];
      const res = await probeSingleNvidiaModel(m, apiKeyOverride);
      if (state.nvidiaProbeRunId !== runId) return;
      state.nvidiaProbeResults[m] = res;
      if (res.status === "auth_error") {
        abortedByAuth = true;
        for (const rem of models) {
          if (state.nvidiaProbeResults[rem]?.status === "checking") {
            state.nvidiaProbeResults[rem] = { model: rem, ok: false, status: "auth_error", message: "金鑰無效" };
          }
        }
      }
      applyNvidiaProbeOptionLabels();
      updateNvidiaProbeSummary();
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  if (state.nvidiaProbeRunId !== runId) return;

  state.nvidiaProbeRunning = false;
  if (els.reprobeNvidiaModelsBtn) els.reprobeNvidiaModelsBtn.disabled = false;

  if (abortedByAuth) {
    updateNvidiaProbeSummary("❌ NVIDIA API Key 無效或無存取權限，已停止背景檢測", "err");
  } else {
    updateNvidiaProbeSummary();
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), results: state.nvidiaProbeResults }));
    } catch {
      // ignore
    }
  }
}

// ==================== 佛經原文朗讀（方案 A：Web Speech API + 佛經正音） ====================
const CUSTOM_PRONUNCIATION_KEY = "buddhasutra_custom_pronunciations";

// 內建佛經高頻破音詞組正音表：改由 frontend/data/佛經高頻破音詞典-設定.lst 載入（格式：原詞 = 改唸為）
const BUILTIN_PRONUNCIATION_FILE = "./data/佛經高頻破音詞典-設定.lst";
let BUDDHIST_PRONUNCIATION_MAP = []; // [[原詞, 讀音], ...]，已依原詞長度由長到短排序

function parsePronunciationLst(text) {
  const rules = [];
  for (const rawLine of String(text || "").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const m = line.match(/^(.+?)\s*(?:=|→)\s*(.+)$/);
    if (!m) continue;
    const src = m[1].trim();
    const read = m[2].trim();
    if (src && read) rules.push([src, read]);
  }
  return rules.sort((a, b) => b[0].length - a[0].length);
}

async function loadBuiltinPronunciationDict() {
  try {
    const res = await fetch(`${encodeURI(BUILTIN_PRONUNCIATION_FILE)}?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    BUDDHIST_PRONUNCIATION_MAP = parsePronunciationLst(await res.text());
    if (bopomofoState.dict) {
      rebuildBopomofoPhraseIndex();
      if (bopomofoState.mode !== "off" && state.bundle?.sutra) {
        rerenderSutraPreservingScroll();
      }
    }
  } catch (err) {
    console.warn("載入佛經高頻破音詞典失敗：", err);
  }
  renderTtsCustomDictList();
}

function loadCustomPronunciations() {
  try {
    const raw = localStorage.getItem(CUSTOM_PRONUNCIATION_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((x) => x && typeof x.src === "string" && x.src.trim() && typeof x.read === "string")
      : [];
  } catch {
    return [];
  }
}

function saveCustomPronunciations(list) {
  try {
    localStorage.setItem(CUSTOM_PRONUNCIATION_KEY, JSON.stringify(list));
  } catch {}
}

function normalizeSutraPronunciation(text) {
  const origClean = String(text || "").replace(/\[\*\]|\[＊\]/g, "");
 // Ver1.93：缺字先換通行字再正音（𤦲→磲 等），g2pW 覆寫仍以原句雜湊查表
 const clean = normalizeDisplayGlyphs(origClean);
  // 以區段陣列保留「已正音」標記與原句字元位移，避免第 1、2 層規則被第 3 層 g2pW／注音反查覆寫
  let segs = [{ text: clean, locked: false, origStart: 0 }];

  const applyRules = (rules) => {
    for (const [src, read] of rules) {
      if (!src) continue;
      const next = [];
      for (const seg of segs) {
        if (seg.locked || !seg.text.includes(src)) {
          next.push(seg);
          continue;
        }
        const parts = seg.text.split(src);
        let offset = seg.origStart;
        for (let p = 0; p < parts.length; p++) {
          if (parts[p]) {
            next.push({ text: parts[p], locked: false, origStart: offset });
            offset += Array.from(parts[p]).length;
          }
          if (p < parts.length - 1) {
            next.push({ text: read, locked: true, origStart: offset });
            offset += Array.from(src).length;
          }
        }
      }
      segs = next;
    }
  };

  // 1. 使用者自訂正音優先（依原詞長度由長到短套用）
  const custom = loadCustomPronunciations()
    .sort((a, b) => b.src.length - a.src.length)
    .map(({ src, read }) => [src, read]);
  applyRules(custom);

  // 2. 內建佛經破音詞組表（來自 佛經高頻破音詞典-設定.lst，已長詞組優先排序）
  applyRules(BUDDHIST_PRONUNCIATION_MAP);

  // 3. g2pW 離線上下文破音表 + 注音字典聯動：
  //    - 若本句有本機 g2pW 離線產出的上下文破音修正，即使關閉視覺注音也直接套用
  //    - 開啟「注音:難字」或「注音:全字」時，依與畫面相同的注音規則將破音字／難字轉為無歧義同音常用字
  //    - 關閉注音時，仍自動將難字／生僻字（rareSet）依注音轉為同音常用字發聲
  const dict = bopomofoState.dict;
  if (!dict || !dict.bopoToCommon) {
    return segs.map((s) => s.text).join("");
  }

  const mode = bopomofoState.mode || "off";
  const sentOv = getG2pwSentenceOverrides(origClean);
  const convertSegmentByBopomofo = (str, origStart) => {
    const chars = Array.from(str);
    const out = [];
    let i = 0;
    while (i < chars.length) {
      if (mode !== "off" && dict.sortedPhrases?.length) {
        let matchedPhrase = null;
        const rem = chars.slice(i, i + 10).join("");
        for (const ph of dict.sortedPhrases) {
          if (rem.startsWith(ph)) {
            matchedPhrase = ph;
            break;
          }
        }
        if (matchedPhrase) {
          const bopos = dict.phrases[matchedPhrase] || [];
          const phChars = Array.from(matchedPhrase);
          for (let k = 0; k < phChars.length; k++) {
            const ch = phChars[k];
            const defaultBp = dict.chars[ch] || "";
            const bp = bopos[k] || defaultBp;
            const isPolyChar = Boolean(bp && defaultBp && bp !== defaultBp);
            const isRareChar = dict.rareSet.has(ch);
            const isShown = Boolean(bp && (mode === "all" || isPolyChar || isRareChar));
            const shouldMap = isRareChar || dict.ttsForceSet?.has(ch) || (isShown && (isPolyChar || dict.polySet?.has(ch)));
            out.push((shouldMap && bp && dict.bopoToCommon[bp]) || ch);
          }
          i += phChars.length;
          continue;
        }
      }

      const ch = chars[i];
      const g2pwBp = sentOv?.[String(origStart + i)] || "";
      if (g2pwBp && dict.bopoToCommon[g2pwBp]) {
        out.push(dict.bopoToCommon[g2pwBp]);
        i += 1;
        continue;
      }
      const bp = dict.chars[ch];
      const isRareChar = dict.rareSet.has(ch);
      const shouldMap = isRareChar || dict.ttsForceSet?.has(ch) || (mode === "all" && dict.polySet?.has(ch));
      out.push((shouldMap && bp && dict.bopoToCommon[bp]) || ch);
      i += 1;
    }
    return out.join("");
  };

  const mapRareOnly = (str) =>
    Array.from(str)
      .map((ch) => {
        if (!dict.rareSet.has(ch)) return ch;
        const bp = dict.chars[ch];
        return (bp && dict.bopoToCommon[bp]) || ch;
      })
      .join("");

  return segs
    .map((s) => (s.locked ? mapRareOnly(s.text) : convertSegmentByBopomofo(s.text, s.origStart)))
    .join("");
}

function showTtsDictStatus(msg, type = "ok") {
  if (!els.ttsDictStatusMsg) return;
  els.ttsDictStatusMsg.textContent = msg;
  els.ttsDictStatusMsg.className = `byok-status-msg ${type}`;
  els.ttsDictStatusMsg.style.display = "block";
}

function renderTtsCustomDictList() {
  if (els.ttsDictBuiltinSummary) {
    els.ttsDictBuiltinSummary.textContent = `內建佛經破音正音詞典（佛經高頻破音詞典-設定.lst）：共 ${BUDDHIST_PRONUNCIATION_MAP.length} 條。`;
  }
  if (!els.ttsDictCustomList) return;
  const list = loadCustomPronunciations();
  if (!list.length) {
    els.ttsDictCustomList.innerHTML = `<div class="tts-dict-empty">尚未新增自訂正音；聽經時若遇到唸錯的字詞，可隨時在上方新增。</div>`;
    return;
  }
  els.ttsDictCustomList.innerHTML = "";
  list.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "tts-dict-item";
    row.innerHTML = `
      <span class="tts-dict-item-pair"><strong>${escapeHtml(item.src)}</strong> → ${escapeHtml(item.read)}</span>
      <button type="button" class="mini-btn" data-del-idx="${idx}">刪除</button>
    `;
    row.querySelector("button")?.addEventListener("click", () => {
      const next = loadCustomPronunciations().filter((_, i) => i !== idx);
      saveCustomPronunciations(next);
      renderTtsCustomDictList();
      showTtsDictStatus(`已刪除「${item.src}」正音規則。`, "ok");
    });
    els.ttsDictCustomList.appendChild(row);
  });
}

function openTtsDictModal() {
  const modal = document.getElementById("ttsDictModal");
  if (!modal) return;
  renderTtsCustomDictList();
  if (els.ttsDictStatusMsg) els.ttsDictStatusMsg.style.display = "none";
  modal.style.display = "flex";
}

function closeTtsDictModal() {
  const modal = document.getElementById("ttsDictModal");
  if (modal) modal.style.display = "none";
}

function initTtsDictUi() {
  renderTtsCustomDictList();
  const modal = document.getElementById("ttsDictModal");
  const closeBtn = document.getElementById("closeTtsDictModalBtn");

  els.openTtsDictBtn?.addEventListener("click", openTtsDictModal);
  closeBtn?.addEventListener("click", closeTtsDictModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeTtsDictModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.style.display !== "none") {
      closeTtsDictModal();
    }
  });

  els.ttsDictAddBtn?.addEventListener("click", () => {
    const src = (els.ttsDictSrcInput?.value || "").trim();
    const read = (els.ttsDictReadInput?.value || "").trim();
    if (!src || !read) {
      showTtsDictStatus("請同時輸入「原詞」與「改唸為」文字。", "err");
      return;
    }
    const list = loadCustomPronunciations().filter((x) => x.src !== src);
    list.unshift({ src, read });
    saveCustomPronunciations(list);
    if (els.ttsDictSrcInput) els.ttsDictSrcInput.value = "";
    if (els.ttsDictReadInput) els.ttsDictReadInput.value = "";
    renderTtsCustomDictList();
    showTtsDictStatus(`✓ 已新增正音：「${src}」→「${read}」，下次朗讀即刻生效！`, "ok");
  });

  els.ttsDictTestBtn?.addEventListener("click", () => {
    const sample = (els.ttsDictReadInput?.value || "").trim() || (els.ttsDictSrcInput?.value || "").trim();
    if (!sample) {
      showTtsDictStatus("請先在上方輸入要試聽的讀音文字。", "err");
      return;
    }
    if (!("speechSynthesis" in window)) {
      showTtsDictStatus("此瀏覽器不支援語音試聽。", "err");
      return;
    }
    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) synth.cancel();
    const u = new SpeechSynthesisUtterance(sample);
    u.rate = parseFloat(els.ttsRateSelect?.value || "1.0") || 1.0;
    const selectedName = els.ttsVoiceSelect?.value;
    const voice = ttsState.voices.find((v) => v.name === selectedName) || ttsState.voices[0] || null;
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang || "zh-TW";
    } else {
      u.lang = "zh-TW";
    }
    ttsState.currentUtter = u;
    synth.speak(u);
  });

  // 雲端 MP3 鎖屏語音服務網址設定（Hugging Face Spaces）
  const cloudInput = document.getElementById("ttsCloudUrlInput");
  const cloudSaveBtn = document.getElementById("saveTtsCloudUrlBtn");
  const cloudTestBtn = document.getElementById("testTtsCloudUrlBtn");
  const cloudClearBtn = document.getElementById("clearTtsCloudUrlBtn");
  const cloudMsg = document.getElementById("ttsCloudStatusMsg");
  const showCloudMsg = (msg, type = "ok") => {
    if (!cloudMsg) return;
    cloudMsg.textContent = msg;
    cloudMsg.className = `byok-status-msg ${type}`;
    cloudMsg.style.display = "block";
  };

  if (cloudInput) {
    cloudInput.value = getSavedTtsCloudUrl();
  }
  cloudSaveBtn?.addEventListener("click", () => {
    const raw = (cloudInput?.value || "").trim().replace(/\/+$/, "");
    if (!raw || !/^https?:\/\//i.test(raw)) {
      showCloudMsg("請輸入有效的 https:// Hugging Face Space 網址。", "err");
      return;
    }
    try {
      localStorage.setItem(TTS_CLOUD_URL_KEY, raw);
    } catch {}
    populateTtsVoices();
    // 自動切換至鎖屏 MP3 語音方便立即試用
    if (els.ttsVoiceSelect) {
      const firstCloud = Array.from(els.ttsVoiceSelect.options).find((o) => o.value.startsWith("cloud:"));
      if (firstCloud) {
        els.ttsVoiceSelect.value = firstCloud.value;
        localStorage.setItem(`buddhasutra_tts_voice_${ttsState.gender}`, firstCloud.value);
      }
    }
    showCloudMsg("✓ 已儲存鎖屏 MP3 語音服務！朗讀語音已自動切至「鎖屏MP3」。", "ok");
  });
  cloudClearBtn?.addEventListener("click", () => {
    try {
      localStorage.setItem(TTS_CLOUD_URL_KEY, "__DISABLED__");
    } catch {}
    if (cloudInput) cloudInput.value = "";
    populateTtsVoices();
    showCloudMsg("已停用雲端 MP3 語音，恢復使用瀏覽器內建語音。", "ok");
  });
  cloudTestBtn?.addEventListener("click", async () => {
    const raw = (cloudInput?.value || "").trim().replace(/\/+$/, "");
    const endpoint = raw || getActiveTtsMp3Endpoint();
    if (!endpoint) {
      showCloudMsg("請先貼上 Hugging Face Space 網址再測試。", "err");
      return;
    }
    showCloudMsg("⏳ 連線測試與合成 MP3 中（首次喚醒 Space 約需 10～20 秒）...", "ok");
    unlockCloudTtsAudio();
    try {
      const voice = ttsState.gender === "male" ? "zh-TW-YunJheNeural" : "zh-TW-HsiaoChenNeural";
      const blob = await fetchMp3BlobFromEndpoint(endpoint, "南無阿彌陀佛，鎖屏語音連線成功。", voice, 1.0);
      const url = URL.createObjectURL(blob);
      const audio = getCloudTtsAudio();
      audio.src = url;
      await audio.play();
      showCloudMsg(`✓ MP3 測試成功（${Math.round(blob.size / 1024)} KB），iPhone 鎖屏可穩定背景播放！`, "ok");
    } catch (err) {
      showCloudMsg(`❌ 測試失敗：${err?.message || err}（請確認 Space 狀態為 Running 且網址正確）`, "err");
    }
  });
}

const TTS_CLOUD_URL_KEY = "buddhasutra_tts_cloud_url";
const DEFAULT_TTS_CLOUD_URL = "https://seanhyt-buddhasutra-tts.hf.space";
const CLOUD_TTS_VOICES = [
  { value: "cloud:zh-TW-HsiaoChenNeural", gender: "female", label: "女聲｜曉臻（鎖屏MP3）" },
];

function getSavedTtsCloudUrl() {
  try {
    const saved = localStorage.getItem(TTS_CLOUD_URL_KEY);
    if (saved === "__DISABLED__") return "";
    return (saved || DEFAULT_TTS_CLOUD_URL).trim().replace(/\/+$/, "");
  } catch {
    return DEFAULT_TTS_CLOUD_URL;
  }
}

function getActiveTtsMp3Endpoint() {
  if (state.isBackendAvailable) return "/api/tts";
  return getSavedTtsCloudUrl();
}

async function fetchMp3BlobFromEndpoint(endpoint, text, voice, rate) {
  const cleanEp = String(endpoint || "").trim().replace(/\/+$/, "");
  // 本機 FastAPI / 直接 MP3 端點
  if (cleanEp === "/api/tts" || cleanEp.endsWith("/tts")) {
    const res = await fetch(cleanEp, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "audio/mpeg" },
      body: JSON.stringify({ text, voice, rate }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.blob();
  }

  // Hugging Face Gradio Space 原生 API（/gradio_api/call/tts），遇瞬斷／null 自動重試 1 次
  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const callRes = await fetch(`${cleanEp}/gradio_api/call/tts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: [text, voice, Number(rate) || 1.0] }),
      });
      if (!callRes.ok) throw new Error(`HTTP ${callRes.status}`);
      const { event_id: eventId } = await callRes.json();
      if (!eventId) throw new Error("Missing Gradio event_id");

      const sseRes = await fetch(`${cleanEp}/gradio_api/call/tts/${encodeURIComponent(eventId)}`);
      if (!sseRes.ok) throw new Error(`SSE HTTP ${sseRes.status}`);
      const sseText = await sseRes.text();
      // 解析 SSE 中最後一筆 complete 的 data: ["<base64>"]
      let b64 = "";
      const lines = sseText.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].startsWith("event:") && lines[i].includes("error")) {
          const rawErr = (lines[i + 1]?.replace(/^data:\s*/, "") || "").trim();
          const msg = !rawErr || rawErr === "null" ? "雲端語音暫時無回應" : rawErr;
          throw new Error(msg);
        }
        if (lines[i].startsWith("data:")) {
          const raw = lines[i].slice(5).trim();
          if (raw.startsWith("[")) {
            try {
              const parsed = JSON.parse(raw);
              if (typeof parsed[0] === "string" && parsed[0].length > 100) {
                b64 = parsed[0];
              }
            } catch {}
          }
        }
      }
      if (!b64) throw new Error("Gradio TTS 未回傳有效 MP3 資料");
      const binStr = atob(b64);
      const bytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
      return new Blob([bytes], { type: "audio/mpeg" });
    } catch (err) {
      lastErr = err;
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 450));
      }
    }
  }
  throw lastErr || new Error("雲端語音暫時無回應");
}

function getSelectedCloudVoiceId() {
  const val = els.ttsVoiceSelect?.value || "";
  if (val.startsWith("cloud:")) return val.slice(6);
  return "";
}

const ttsState = {
  playing: false,
  paused: false,
  queue: [],
  idx: 0,
  runId: 0,
  speakingSentenceId: null,
  gender: safeLocalGet("buddhasutra_tts_gender") || "female",
  voices: [],
  mode: "speech", // "speech" | "cloud_mp3"
  prefetchMap: new Map(), // idx -> Promise<blobUrl>
  blobUrls: new Set(),
};

// 精選差異度最高的 4 個自然中文語音（女 2 / 男 2，刪去過於接近與舊版機械音）
const CURATED_TTS_VOICES = [
  { key: "hsiaochen", match: /曉臻|hsiaochen/i, gender: "female", label: "女聲｜曉臻（台灣溫潤）" },
  { key: "xiaoxiao", match: /晓晓|曉曉|xiaoxiao/i, gender: "female", label: "女聲｜曉曉（清亮流暢）" },
  { key: "yunjhe", match: /雲哲|云哲|yunjhe/i, gender: "male", label: "男聲｜雲哲（台灣沉穩）" },
  { key: "yunjian", match: /云健|雲健|yunjian/i, gender: "male", label: "男聲｜雲健（渾厚穩重）" },
];

function inferVoiceGender(name) {
  const n = String(name || "");
  if (
    /雲|云|男|李牧|斌斌|波波|艾迪|里德|洛可|爺爺|祖父|yunjhe|yunjian|yunxi|yunyang|yunxia|wanlung|kangkang|danny|zhiwei|eddy|reed|rocko|grandpa|li-?mu|binbin|bobo|yu-?shu|\bmale\b|ctd|ccd/i.test(
      n
    )
  ) {
    return "male";
  }
  return "female";
}

function normalizeVoiceDisplayName(name) {
  return String(name || "")
    .replace(/^Microsoft\s+/i, "")
    .replace(/\s*-\s*Chinese.*$/i, "")
    .replace(/\s*[\(（]中文[^\)）]*[\)）]/g, "")
    .trim();
}

function scoreZhVoiceLang(voice) {
  const lang = String(voice?.lang || "").toLowerCase().replace("_", "-");
  if (lang === "zh-tw" || lang.startsWith("zh-hant")) return 3;
  if (lang === "zh-cn" || lang.startsWith("zh-hans")) return 2;
  if (lang.startsWith("zh")) return 1;
  return 0;
}

function dedupeVoicesByName(voices) {
  // 依清理後名稱去重複（避免 iOS 出現兩個「美佳」、兩個「婷婷」）；優先保留進階/優化/本機語音
  const bestByKey = new Map();
  for (const v of voices) {
    const clean = normalizeVoiceDisplayName(v.name || "");
    const key = `${clean.toLowerCase()}|${String(v.lang || "").toLowerCase().replace("_", "-")}`;
    const isEnhanced = /enhanced|premium|進階|優化|高品質/i.test(v.name || "");
    const prev = bestByKey.get(key);
    if (!prev) {
      bestByKey.set(key, { voice: v, enhanced: isEnhanced });
    } else if (isEnhanced && !prev.enhanced) {
      bestByKey.set(key, { voice: v, enhanced: true });
    }
  }
  // 再依純名稱去重（同語言只留一個）
  const seenName = new Set();
  const out = [];
  for (const { voice } of bestByKey.values()) {
    const clean = normalizeVoiceDisplayName(voice.name || "").toLowerCase();
    if (seenName.has(clean)) continue;
    seenName.add(clean);
    out.push(voice);
  }
  return out;
}

function curateAllLocalVoices(allVoices) {
  const curated = [];
  for (const spec of CURATED_TTS_VOICES) {
    const hit = allVoices.find((v) => spec.match.test(v.name || ""));
    if (hit) {
      const shortName = spec.label.replace(/（[^）]*）/, "");
      // Ver2.15：TTS 選項加註鎖屏無聲音（speechSynthesis 鎖屏即停，與鎖屏 MP3 區隔）
      curated.push({ voice: hit, value: hit.name, label: `${shortName}（TTS，鎖屏無聲音）` });
    }
  }
  if (curated.length) return curated;

  // 非 Edge 瀏覽器（如 iOS Safari / Android Chrome）：只保留去重後的中文語音
  const zh = allVoices.filter(
    (v) => /^zh(?:[-_]|$)/i.test(v.lang || "") || /chinese|mandarin|中文|國語|普通話|台灣|臺灣/i.test(v.name || "")
  );
  if (!zh.length) return [];
  const sortedZh = dedupeVoicesByName(
    [...zh].sort(
      (a, b) =>
        Number(Boolean(b.localService)) - Number(Boolean(a.localService)) ||
        scoreZhVoiceLang(b) - scoreZhVoiceLang(a)
    )
  );
  return sortedZh.slice(0, 12).map((v) => {
    const clean = normalizeVoiceDisplayName(v.name);
    const prefix = inferVoiceGender(v.name) === "male" ? "男聲" : "女聲";
    return { voice: v, value: v.name, label: `${prefix}｜${clean}（TTS，鎖屏無聲音）` };
  });
}

function initSutraTts() {
  if (!els.ttsBar) return;

  const savedRate = localStorage.getItem("buddhasutra_tts_rate");
  if (savedRate && els.ttsRateSelect) els.ttsRateSelect.value = savedRate;
  syncTtsRateLabel();

  const savedLoopMode = localStorage.getItem("buddhasutra_tts_loop_mode");
  if (savedLoopMode && els.ttsLoopModeSelect) els.ttsLoopModeSelect.value = savedLoopMode;
  syncTtsLoopModeLabel();

  populateTtsVoices();
  if ("speechSynthesis" in window) {
    // 舊版 Safari 的 speechSynthesis 沒有 addEventListener，改用 onvoiceschanged
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", populateTtsVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = populateTtsVoices;
    }
  }

  els.ttsPlayBtn?.addEventListener("click", toggleSutraTts);
  els.ttsStopBtn?.addEventListener("click", stopSutraTts);
  els.ttsRateSelect?.addEventListener("change", () => {
    localStorage.setItem("buddhasutra_tts_rate", els.ttsRateSelect.value);
    syncTtsRateLabel();
    const prefRateSel = document.getElementById("prefTtsRateSelect");
    if (prefRateSel) prefRateSel.value = els.ttsRateSelect.value;
    if (ttsState.playing && !ttsState.paused) {
      speakQueueIndex(ttsState.idx, ttsState.runId);
    }
  });
  els.ttsLoopModeSelect?.addEventListener("change", () => {
    localStorage.setItem("buddhasutra_tts_loop_mode", els.ttsLoopModeSelect.value);
    syncTtsLoopModeLabel();
    const prefLoopSel = document.getElementById("prefTtsLoopModeSelect");
    if (prefLoopSel) prefLoopSel.value = els.ttsLoopModeSelect.value;
  });
  els.ttsVoiceSelect?.addEventListener("change", () => {
    localStorage.setItem("buddhasutra_tts_voice", els.ttsVoiceSelect.value);
    syncTtsVoiceCheckmarks();
    if (ttsState.playing && !ttsState.paused) {
      speakQueueIndex(ttsState.idx, ttsState.runId);
    }
  });
  // Ver2.15：聲紋自製選單接線（選取寫回 select 觸發上方既有 change 路徑，值格式不變）
  initTtsVoicePopover();
  window.addEventListener("beforeunload", stopSutraTts);
}

function populateTtsVoices() {
  if (!els.ttsVoiceSelect) return;
  const hasCloudMp3 = Boolean(getActiveTtsMp3Endpoint());
  const all = "speechSynthesis" in window ? window.speechSynthesis.getVoices() || [] : [];
  if (!all.length && !hasCloudMp3) return;

  const localList = all.length ? curateAllLocalVoices(all) : [];
  ttsState.voices = localList.filter((c) => c.voice).map((c) => c.voice);

  const savedVoice =
    localStorage.getItem("buddhasutra_tts_voice") ||
    localStorage.getItem(`buddhasutra_tts_voice_${ttsState.gender}`) ||
    "";
  const isTouchDevice = Boolean(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  let matchedSaved = false;
  els.ttsVoiceSelect.innerHTML = "";

  const appendGroup = (groupLabel, items) => {
    if (!items.length) return;
    const og = document.createElement("optgroup");
    og.label = groupLabel;
    items.forEach(({ voice, value, label }) => {
      const optVal = value || voice?.name || "";
      const opt = document.createElement("option");
      opt.value = optVal;
      opt.dataset.baseLabel = label;
      opt.textContent = label;
      if (savedVoice && optVal === savedVoice) {
        opt.selected = true;
        matchedSaved = true;
      }
      og.appendChild(opt);
    });
    els.ttsVoiceSelect.appendChild(og);
  };

  if (hasCloudMp3) {
    appendGroup("☁️ 鎖屏 MP3（待機不斷音）", CLOUD_TTS_VOICES);
  }
  appendGroup("🔊 本機 TTS（離線，鎖屏無聲音）", localList);

  // 未命中已存聲紋時依裝置自動分流：桌機預設本機 TTS（零延遲不佔雲端），手機預設鎖屏 MP3
  if (!matchedSaved) {
    const defaultVal =
      !isTouchDevice && localList.length
        ? localList[0].value
        : hasCloudMp3
          ? CLOUD_TTS_VOICES[0].value
          : localList[0]?.value || "";
    if (defaultVal) els.ttsVoiceSelect.value = defaultVal;
  }
  syncTtsVoiceCheckmarks();
}

function syncTtsVoiceCheckmarks() {
  if (!els.ttsVoiceSelect) return;
  const curVal = els.ttsVoiceSelect.value;
  for (const opt of els.ttsVoiceSelect.options) {
    const base = opt.dataset.baseLabel || opt.textContent.replace(/^✓\s*/, "");
    opt.dataset.baseLabel = base;
    opt.textContent = opt.value === curVal ? `✓ ${base}` : base;
  }
  // Ver2.15：自製選單與隱藏 select 同步（同一資料來源，✓ 與選中態一致）
  renderTtsVoicePopover();
  // 設定「偏好」聲紋鏡像清單同步（同一值路徑）
  renderPrefVoiceList();
}

// ---------- Ver2.15：聲紋自製下拉選單（呈現層；值仍寫入隱藏 select → 既有 change 路徑） ----------
function renderTtsVoicePopover() {
  const popover = document.getElementById("ttsVoicePopover");
  if (!popover || !els.ttsVoiceSelect) return;
  const curVal = els.ttsVoiceSelect.value;
  let html = "";
  const renderOption = (opt) => {
    const base = opt.dataset.baseLabel || opt.textContent.replace(/^✓\s*/, "");
    const selected = opt.value === curVal;
    html += `<button type="button" class="tts-voice-item${selected ? " is-selected" : ""}" role="option" aria-selected="${selected}" data-value="${escapeHtml(opt.value)}"><span class="tts-voice-check">${selected ? "✓" : ""}</span>${escapeHtml(base)}</button>`;
  };
  for (const node of els.ttsVoiceSelect.children) {
    if (node.tagName === "OPTGROUP") {
      html += `<div class="tts-voice-group-label">${escapeHtml(node.label)}</div>`;
      for (const opt of node.children) renderOption(opt);
    } else if (node.tagName === "OPTION") {
      renderOption(node);
    }
  }
  popover.innerHTML = html || `<div class="tts-voice-empty">（無可用聲紋）</div>`;
}

function positionTtsVoicePopover() {
  const popover = document.getElementById("ttsVoicePopover");
  const btn = document.getElementById("ttsVoiceBtn");
  if (!popover || !btn || popover.style.display === "none") return;
  const rect = btn.getBoundingClientRect();
  const margin = 8;
  const pw = popover.offsetWidth;
  const ph = popover.offsetHeight;
  // 水平：右緣對齊按鈕右緣，夾在視窗內
  let left = rect.right - pw;
  left = Math.max(margin, Math.min(left, window.innerWidth - pw - margin));
  // 垂直：預設按鈕下方；下方空間不足改開上方
  let top = rect.bottom + 6;
  if (top + ph > window.innerHeight - margin && rect.top - ph - 6 >= margin) {
    top = rect.top - ph - 6;
  }
  popover.style.left = `${left}px`;
  popover.style.top = `${top}px`;
}

function setTtsVoicePopoverOpen(open) {
  const popover = document.getElementById("ttsVoicePopover");
  const btn = document.getElementById("ttsVoiceBtn");
  if (!popover) return;
  if (open) {
    // 移至 body 層級：避免被 .tts-bar（手機 overflow-x:auto）等祖先裁切
    if (popover.parentElement !== document.body) document.body.appendChild(popover);
    renderTtsVoicePopover();
    popover.style.display = "block";
    positionTtsVoicePopover();
    window.addEventListener("resize", positionTtsVoicePopover);
    window.addEventListener("scroll", positionTtsVoicePopover, true);
  } else {
    popover.style.display = "none";
    window.removeEventListener("resize", positionTtsVoicePopover);
    window.removeEventListener("scroll", positionTtsVoicePopover, true);
  }
  btn?.setAttribute("aria-expanded", String(Boolean(open)));
}

function initTtsVoicePopover() {
  const btn = document.getElementById("ttsVoiceBtn");
  const popover = document.getElementById("ttsVoicePopover");
  if (!btn || !popover) return;
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    setTtsVoicePopoverOpen(popover.style.display === "none");
  });
  popover.addEventListener("click", (e) => {
    const item = e.target.closest?.(".tts-voice-item");
    if (!item || !els.ttsVoiceSelect) return;
    els.ttsVoiceSelect.value = item.dataset.value;
    els.ttsVoiceSelect.dispatchEvent(new Event("change", { bubbles: true }));
    setTtsVoicePopoverOpen(false);
  });
  // 點選單外關閉、Esc 關閉（popover 開啟時移至 body，須同時排除 pill 與 popover 本身）
  document.addEventListener("click", (e) => {
    if (popover.style.display === "none") return;
    if (!e.target.closest?.(".tts-voice-pill") && !e.target.closest?.("#ttsVoicePopover")) {
      setTtsVoicePopoverOpen(false);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popover.style.display !== "none") setTtsVoicePopoverOpen(false);
  });
}

function syncTtsRateLabel() {
  if (!els.ttsRateLabel || !els.ttsRateSelect) return;
  els.ttsRateLabel.textContent = `${els.ttsRateSelect.value || "1.0"}x`;
}

function syncTtsLoopModeLabel() {
  if (!els.ttsLoopModeLabel || !els.ttsLoopModeSelect) return;
  const map = { once: "單次", repeat: "重複", next_fascicle: "下卷" };
  els.ttsLoopModeLabel.textContent = map[els.ttsLoopModeSelect.value] || "單次";
}

function updateTtsButtons() {
  if (!els.ttsPlayBtn || !els.ttsStopBtn) return;
  if (!ttsState.playing) {
    els.ttsPlayBtn.innerHTML = '<span class="tts-ico">' + UICO.speaker + '</span>朗讀';
    els.ttsPlayBtn.classList.remove("active");
    els.ttsStopBtn.style.display = "none";
  } else if (ttsState.paused) {
    els.ttsPlayBtn.innerHTML = '<span class="tts-ico">' + UICO.play + '</span>繼續';
    els.ttsPlayBtn.classList.add("active");
    els.ttsStopBtn.style.display = "inline-flex";
  } else {
    els.ttsPlayBtn.innerHTML = '<span class="tts-ico">' + UICO.pause + '</span>暫停';
    els.ttsPlayBtn.classList.add("active");
    els.ttsStopBtn.style.display = "inline-flex";
  }
}

function syncSpeakingHighlight(sentenceId) {
  ttsState.speakingSentenceId = sentenceId;
  // Ver1.74：朗讀推進即記錄閱讀位置（節流寫入）
  if (sentenceId) saveLastRead(sentenceId);
  document.querySelectorAll(".sentence.speaking").forEach((el) => el.classList.remove("speaking"));
  if (!sentenceId) return;
  const el = document.querySelector(`.sentence[data-sentence-id="${sentenceId}"]`);
  if (el) {
    el.classList.add("speaking");
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

let _screenWakeLock = null;
let _ttsKeepAliveAudio = null;
let _cloudTtsAudio = null;
let _cloudAudioSwitching = false;
let _silentWavUrl = null;
let _ttsMediaSessionBound = false;
const TTS_LOOKAHEAD = 3; // 預先排入 3 句至系統原生語音佇列，降低手機鎖屏 JS 節流中斷

function buildSilentWavUrl() {
  if (_silentWavUrl) return _silentWavUrl;
  const sampleRate = 8000;
  const numSamples = sampleRate; // 1 秒靜音 WAV（8-bit mono PCM）
  const buffer = new ArrayBuffer(44 + numSamples);
  const view = new DataView(buffer);
  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + numSamples, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate, true);
  view.setUint16(32, 1, true);
  view.setUint16(34, 8, true);
  writeStr(36, "data");
  view.setUint32(40, numSamples, true);
  new Uint8Array(buffer, 44).fill(0x80); // 8-bit PCM 靜音準位
  _silentWavUrl = URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
  return _silentWavUrl;
}

function getCloudTtsAudio() {
  if (!_cloudTtsAudio) {
    const audio = document.createElement("audio");
    audio.playsInline = true;
    audio.setAttribute("playsinline", "");
    audio.preload = "auto";
    audio.style.display = "none";
    // 掛載至 DOM，防止 iOS Safari 進入深待機暫停時將 detached Audio 從 RemoteCommandCenter 斷開
    document.body?.appendChild(audio);

    audio.addEventListener("pause", () => {
      if (_cloudAudioSwitching || audio.ended) return;
      if (ttsState.playing && ttsState.mode === "cloud_mp3" && !ttsState.paused) {
        ttsState.paused = true;
        updateTtsButtons();
        updateTtsMediaSession("paused");
      }
    });
    audio.addEventListener("play", () => {
      if (_cloudAudioSwitching) return;
      if (ttsState.playing && ttsState.mode === "cloud_mp3" && ttsState.paused) {
        ttsState.paused = false;
        updateTtsButtons();
        updateTtsMediaSession("playing");
      }
    });

    _cloudTtsAudio = audio;
  }
  return _cloudTtsAudio;
}

function resumeCloudTtsPlayback() {
  if (!ttsState.playing) {
    startSutraTts();
    return;
  }
  ttsState.paused = false;
  acquireScreenWakeLock();
  updateTtsMediaSession("playing");
  updateTtsButtons();

  const audio = getCloudTtsAudio();
  const curRun = ttsState.runId;
  // 若音檔緩衝已被 iOS 深待機回收（readyState < 2）或已播畢，直接從當前句重載播放
  if (audio && audio.src && !audio.ended && audio.readyState >= 2) {
    audio.play().catch(() => {
      if (curRun !== ttsState.runId || !ttsState.playing || ttsState.paused) return;
      ttsState.runId += 1;
      speakCloudQueueIndex(ttsState.idx, ttsState.runId);
    });
    // 若 iOS 靜默卡死未 reject，700ms 後自動重載當前句續播
    setTimeout(() => {
      if (curRun !== ttsState.runId || !ttsState.playing || ttsState.paused || ttsState.mode !== "cloud_mp3") return;
      if (audio.paused) {
        ttsState.runId += 1;
        speakCloudQueueIndex(ttsState.idx, ttsState.runId);
      }
    }, 700);
  } else {
    ttsState.runId += 1;
    speakCloudQueueIndex(ttsState.idx, ttsState.runId);
  }
}

function unlockCloudTtsAudio() {
  // iOS Safari 規定必須在使用者點擊當下同步啟動同一個 <audio> 實例，鎖屏後換 src 才不會被擋
  try {
    const audio = getCloudTtsAudio();
    if (!audio.src || audio.paused) {
      audio.src = buildSilentWavUrl();
      audio.loop = false;
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  } catch {}
}

function clearCloudTtsPrefetch() {
  ttsState.prefetchMap?.clear();
  if (ttsState.blobUrls) {
    for (const u of ttsState.blobUrls) {
      try {
        URL.revokeObjectURL(u);
      } catch {}
    }
    ttsState.blobUrls.clear();
  }
}

function prefetchCloudTtsIndex(qIdx, runId, voiceId, rate, endpoint) {
  if (runId !== ttsState.runId || !ttsState.playing) return null;
  if (qIdx < 0 || qIdx >= ttsState.queue.length) return null;
  if (ttsState.prefetchMap.has(qIdx)) return ttsState.prefetchMap.get(qIdx);

  const item = ttsState.queue[qIdx];
  const spokenText = normalizeSutraPronunciation(item.text);
  const promise = fetchMp3BlobFromEndpoint(endpoint, spokenText, voiceId, rate).then((blob) => {
    const url = URL.createObjectURL(blob);
    if (runId !== ttsState.runId) {
      URL.revokeObjectURL(url);
      return null;
    }
    ttsState.blobUrls.add(url);
    return url;
  });

  ttsState.prefetchMap.set(qIdx, promise);
  return promise;
}

async function speakCloudQueueIndex(index, runId) {
  if (runId !== ttsState.runId || !ttsState.playing || ttsState.paused) return;
  if (index >= ttsState.queue.length) {
    handleTtsFascicleComplete(runId);
    return;
  }

  const endpoint = getActiveTtsMp3Endpoint();
  const voiceId = getSelectedCloudVoiceId() || (ttsState.gender === "male" ? "zh-TW-YunJheNeural" : "zh-TW-HsiaoChenNeural");
  const rate = parseFloat(els.ttsRateSelect?.value || "1.0") || 1.0;

  // 換句前只先同步網頁高亮，延後至 audio.src 切換並 play() 後再推送 MediaSession，避免 iOS 載入新 src 時把封面清成灰白底
  syncUiForSpeakingIndex(index, { skipMediaSession: true });

  // 若雲端 Space 首次喚醒超過 2.5 秒，給使用者友善提示
  let wakeHintTimer = setTimeout(() => {
    if (runId === ttsState.runId && ttsState.playing) {
      showCbetaToast("⏳ 正在喚醒雲端鎖屏 MP3 語音服務（首次約 10～20 秒，喚醒後即秒播）...", 8);
    }
  }, 2500);

  try {
    const urlPromise = prefetchCloudTtsIndex(index, runId, voiceId, rate, endpoint);
    // 預先背景合成後面 2 句 MP3，確保鎖屏換句 0 延遲無縫銜接
    prefetchCloudTtsIndex(index + 1, runId, voiceId, rate, endpoint)?.catch(() => {});
    prefetchCloudTtsIndex(index + 2, runId, voiceId, rate, endpoint)?.catch(() => {});

    const blobUrl = await urlPromise;
    clearTimeout(wakeHintTimer);
    if (runId !== ttsState.runId || !ttsState.playing || ttsState.paused || !blobUrl) return;

    const audio = getCloudTtsAudio();
    _cloudAudioSwitching = true;
    audio.onended = null;
    audio.onerror = null;
    audio.ontimeupdate = null;
    audio.loop = false;
    audio.src = blobUrl;
    _cloudAudioSwitching = false;

    audio.ontimeupdate = () => {
      if (runId !== ttsState.runId || !ttsState.playing || ttsState.paused) return;
      if (!audio.duration || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
      // 扣除 edge-tts 句尾約 0.45s 靜音並加入 0.55s 提早領先量，補償 iOS 鎖屏／AOD 1Hz 文字與封面圖刷新延遲
      const effectiveDur = Math.max(0.5, audio.duration - 0.45);
      const ratio = Math.max(0, Math.min(0.999, (audio.currentTime + 0.55) / effectiveDur));
      updateTtsMediaSession("playing", ratio);
    };

    audio.onended = () => {
      if (runId !== ttsState.runId || !ttsState.playing) return;
      // 釋放已播完之舊 Blob URL 維持極低記憶體占用
      ttsState.prefetchMap.delete(index);
      if (ttsState.blobUrls.has(blobUrl)) {
        URL.revokeObjectURL(blobUrl);
        ttsState.blobUrls.delete(blobUrl);
      }
      if (index + 1 >= ttsState.queue.length) {
        handleTtsFascicleComplete(runId);
      } else {
        speakCloudQueueIndex(index + 1, runId);
      }
    };
    audio.onerror = () => {
      if (runId !== ttsState.runId || !ttsState.playing) return;
      ttsState.consecutiveErrors = (ttsState.consecutiveErrors || 0) + 1;
      if (ttsState.consecutiveErrors >= 2) {
        stopSutraTts();
        showCbetaToast("⚠️ 雲端 MP3 語音播放失敗，請檢查網路或切換回瀏覽器內建語音。", 6);
        return;
      }
      speakCloudQueueIndex(index + 1, runId);
    };

    ttsState.consecutiveErrors = 0;
    await audio.play();
    // 新一句 MP3 開始播放後立即強制同步 Ping-Pong 封面與鎖屏資訊，徹底消除換句灰白底殘留／閃爍
    updateTtsMediaSession("playing", 0, { forceMetadata: true });
  } catch (err) {
    clearTimeout(wakeHintTimer);
    if (runId !== ttsState.runId || !ttsState.playing) return;
    console.warn("雲端 MP3 語音失敗，嘗試退回瀏覽器語音：", err);
    showCbetaToast(`⚠️ 雲端 MP3 連線異常（${err?.message || "逾時"}），已自動退回瀏覽器內建語音。`, 5);
    ttsState.mode = "speech";
    startTtsKeepAliveAudio();
    speakQueueIndex(index, runId, false);
  }
}

function startTtsKeepAliveAudio() {
  try {
    if (!_ttsKeepAliveAudio) {
      const audio = new Audio(buildSilentWavUrl());
      audio.loop = true;
      audio.volume = 0.01;
      audio.playsInline = true;
      audio.setAttribute("playsinline", "");
      _ttsKeepAliveAudio = audio;
    }
    const p = _ttsKeepAliveAudio.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  } catch {}
}

function stopTtsKeepAliveAudio() {
  try {
    if (_ttsKeepAliveAudio && !_ttsKeepAliveAudio.paused) {
      _ttsKeepAliveAudio.pause();
    }
  } catch {}
}

const LOCKSCREEN_MODE_KEY = "buddhasutra_lockscreen_mode";
const ARTWORK_W = 384;
const ARTWORK_H = 316; // 虛擬座標 512x421（較正方形縮減 17.8% 高度，精準避開鎖屏底部毛玻璃播放器且無多餘黑底）
let _lastMediaSessionKey = "";

// 鎖屏靜態封面蓮花：水彩粉紅蓮花（使用者2026-12-26指定），裁切主體256x256 JPEG內嵌，圓形金邊徽章呈現於深色封面
const LOCKSCREEN_LOTUS_DATA_URI = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAEAAQADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD6KPNBNBIpByeTXlHcOU8cig8cik3YFG8GgBwbIpcjrSCnDnkimIBz3p20ikAGOKcB3oAAPegClzihT60wE2ijHFOPtTcnOMUCFHTFGATS8GkNMAxzxSg0mB1pduOmTQAu3vnNAXI5pBkGngU0gEC4p3SkFGKokO/FAFL0ooAOgpCCR70uTSc9jQA05HUUEDvS5I6ijOakYuBjikIpeDQfSmIaWzRzRjBpC3vUsYZpOemKXJ7UdRSGVSooxg0pGKBioKEpdvNApcUwBRzTs8YpAPejmmIepA980/NRA46inb89+aAH7c0pPaow5p/bNMQvajA9aTqKOAe1MBdwpD0pWHA70becUAGcClBI+lIRj6UZoAcDTqaKdVJiEpcCjFFMQUbc0Cgg+tMQAHoaTafWnY4xScjpSAOe9NPHQU7tSEZHWhoaAc0HpTR1p9IYwjPJpQuPejBzknNBNKwCECkxTqacZpMZWYZoKnsaOSRmn7P9rmosUMA45p3FIc54oOTQgHdR0xSgU3GPrS4z3waYhwB7Cjbgc9aFXJ5z+FP28UwGBKeEB+tCpTgAhz+lNIVxggPmAhmC/wB3tU20Z4HNN3Ek4FKM9zVKyExDleP1o4HrSliRg800n3xQA7pQRQMMMZpcEUJCuIBS8dqAOO1BpgJ1pQPWko5zQA7GKTmkwetOz8tMAK45pppRz60baBCD8acST2pMdqPYUhjT7nNLmk2+uDQQRSGBNA65oFKcHvSAa2DSD2oOAODSAkfjSHYgX5jinhNpzUjKqqCMU0rkZHWlaw7jSKUYFGKTAPrQAhGT7jtSqPal/CgnHbFIBwPNLnNNB+hozjimA/NHU0wMD/8AXrI8W3M1l4c1S5t5mjkitnaNl6q2MAj35ouOEOaSiuptqcA9qWuA8KeJtTi023GpmW/jKA+b/wAtR9f7w/X613Nre295AJraQSJ7dQfQjsapGuIws6MrS+8m7HIpRjsaOo5HFNMX90/hTOck5Fcl4/8AEsml2X2CxlaO8uB80iHBhT1H+0e3p19K6HUb42FoWUB5m+WNWPBb39h3rjY9JluHlku3Elw+WeQ92P8An9Kq1zuwNKHP7SpsvxNPwHr9xqFn/Z+pMxvYFykj9Z4uzZ7sO/4Gur/CvPzZyWxQrIY54W3RuOqH+o9vSuz0jUl1K0EhASZPllQfwt7ex6ikGOoJS9pT2f4FwsB1o680EetHSg4AHpRgjvxVTU9Us9ItTc3cojToAOWc+gHc155r/jrVdRimW0EumW6IXVk5kcY4y3b6D86G7HVhsHUrv3Vp3PTnBxkc+1ICcc020kMtrBITkvGrZ9cgGlaUDpgmjY5bdB3PpSZPpQj7x6EdaU0ANzS5PoKOvSg8D3pAJ0ppG6nDNB46CkxoZtx3zQMjt+NLjPJNLux0qRkJO5cCgbl70GIr0NALYxwaQx3ytjIpcZ46Uh6CgAkUwFxgUnXvS7SfWua8f3+r6Xosd9pE4ieGdPOHlB9yHjv2yRmg0pU3UmoLdm+QYzk9O3NOL7vu9K5zTfEN7PbgajawsxGRJbN1/wCAt/Q1r2t3BcofJkBI6g8EfUGk00XUoTp6SRZU7nwCB7msT4gOi+FbuEN81wUiwOuCwJ/QGtgtnkj2zXPeLiblrG0/vOXx64wP6miO9i8JG9aPk7/cZeh28raZEuAXhJibGAOD/wDqro1tmtgJYCYpgMZ7H2I7iqVq5s4Y18glJXL8Dg5JGPrxW5gYroUVY68TVbk30JbC/wDtQ8qVBFOoy0ec5HqD3H8qsY8lWZ5CFGWYseAKxbkFW85HKPEcoR2P+HqKW+1MahFb2a4V5iTOo/gRcZH/AAI4A9s1DVjhlRu7rYRwdRk+1ElQwxGD/Cnb8T1oVfLbp9al2hsAcjtTjHkgYrRaI057aGfdWYuw204bqM9qz7W4m0jURcYGF+WVB/y0Tv8AiOo/+vXUx20YXnOabNp0MykMgz64zihxuaRxKtyy2NFJEmRZI2DowDKw6EHvVLVtVGnRhEVZbmQfu4ycD/eY9lrMtNS/sKG5spkLiEeZbDOPMVjjaPo36H2qvCr3EbS3Lh7ib53btn0A7AdAKhaswhhveblt+ZlXdk93di5u2M9yw5ZvugegHQD2qpqunmW0nRejRsCB24rofK3kbh06Zp7WSvFLkc+Ww+nBquU9KOI5LeRpeGbnzPD2nFjkrAiH1yo2n+VXpE3HKmub8K3JTS/JABKPn/voA/zJrooZZG++vT0rK/Q8mvDlqSXmPt8FSalrP1DW9P0sFZZN0v8AzyjG5/y7fjXMap41vpYHaxiis0AP7yT94498dB+tUtEVSwlWr8K0O170pHesHwTd3t94ct7y+uJJ5bhndWfGQmcDp9M/jW9mgxqQdObg+gdKQ5zxQaOlJkjduOSSfrS5zwKack80p4qbjA7s9AabjnGADS85pRQAY4pABmlzxzQCO9ABjNZviS3+1aBqEIGS1u+PqBkfyrTySaiuEMkTqFzuBH6UWKhLlkmecaHJLIFjYFXToO20810yI0siLHGWkAzlTjb75rJ0uZZNQhEa8SwlCSO68j9M101pbJHJ5oBV8FSB0NbJHsYurZ3sV4ri7t2CXsDbSeJEwSo/2gO3uPxqlrij+0reZ8bIYS+c+5/wqzqev6foWoR2upXboL0Fo9yEogHBy3bk1meIojC4jthvt5rR2QK2duD/AA+2Gz/Kp5EndHNRj76k1a/3GztljstPVTwUUsO5OM/1NXCBt49O9NnytrGyEbU2k/TGKgkvdkR/d5HcmqZhdyQFQ42+9ZmnRbr+6uiQfNcxx+ypx/PJq6LjykLg/KAWx1qzolqraRaK3eMPkdcnk/zpJXZblyxZLDEzAA/MewFWY7bA54z1FSRxJEMxjFSkAkN36datKxySncicKnyqPzqtNG5ZMOy4P8I4P19qsTttXczYHeod+eM5HrRcqN9zG8UWQe0tr0gCSzmV8+qt8rfzB/Cls4kYOuPnU8fQ1p6nELnTbqA/xxOAffHFc7p965tYp8Al41ySe+Kl6M7aLcqduxsLCe4A7HvUuzbEwwCCp5H0qhbSkPvDlifvZPBrVlZYoHlZgqKhYknAAxVJkTumYnht1hhkZyqL5MUjEngcMM1fa5vL9f8ARZHt7c8b8Yd/p/dH6/SsvRIIriJ7y6IitYoY9odsLgZO9s8fSr2keJdL1y6ubfTLg3BtQu9lQhDnOMMevQ1moq92XVj78p2v+SMm907y8omEIOT3/H3rntaOyBrYH7wLMfYf4mu5uYF3fMvJ5rkNRs/ts99IGOyKTyVA74XB/UmnLY9HCVru76Hf6LatY6Jp9sgAEVtGvA77Rmr67ieQOlJEjRxqhx8oA/IUoUA5zU2PnZS5m2xce9KelNUMBzjNLmgkQ9KbhRyacx9Kbn3+tQykAA7frS8AZppBU46+9L0oAXPFAGTnNGcil6YFNAGcUjOQBjPWnUjZboKYrnCQQ/YrtQcAw3RUn23FT+hFdYqeXkZ6d65vXrZ01i5Xos6rKv1xg/qv610VndJd20UqnO9A34961jsejiG5RjM4r4pxpIulSKV3L5y59Rhf61zXhrUrm3dVjmLRxbsW8pyo3DBx/d/Diuq+IVsbq80uAZAIlOB/wGue0+yWGVX5HmcH2Yf0pdT28G4vCKMvP82dxoGsw3kTWM+YJQNsayfxrjjB6HH51KxIT94TwMEVgWkAkJilGUxwCOKvq1zboUJeeMZIY8uB3+v8/rQzy6tBRk3Esz5S3mTbjdE23nrwa3LWVbXSrZ8F/wBym0L3O0VyM955zBIwo2r8u3o49q3dMxHYJI1ySkyLsRv4WXqB+VcjrzS27/8ADnPWp+6rmvFcSLLMbgBIVUMGPQfjSXk8lraS3ER83JBVWGQoOOBis+8vJHW/hlkjeDCbCOqg9j+lPur2NUtPLY5CgMgPAUj+fFYvEpJq/wDnu0YKk7p2JZrouqRyE+ZIM7F7VGt0PlgSMNMMEoHAIX1qK8uILdZZiWY7VX5evPp+VQSXEFlm9xn5AMgZZx2FTLEuLd5LTf0NYQ02LzTH7U8HmBuPuEdBj1rktLlRNPhG7hRjBrp7y9S0JJhYu8bMXC8KAM8muOtiI7YhmVRH95ieMD3raNVu6i9Tpw6un8jes5Q8hwAM+lU9a13LCyAa5gUZmVSACR0Qt29SOarW4mv1LFpLa1PTHyvL/wDEr+p9qle1h2iONAFA4UDGPpXYk2bxpR57zOS8S3d9qkLLLKfKZtxiUbY0444/Tmuh+EVmYINVJILb4Vz7BWP9aivdPBLQbd24Fm961vh9CbW81eEA8+Q4B9NrD+dNLU6sbUj9UlGKtt+aOpuIwq/OQF65Fc1aWy3IjRMATzBiB/tPk10urqTp8pB2sFIH1PFZui2ZW+gQfdhUyN9cYH8z+VOR41Gpy03I6R3VAWbpUS3CN0DZ7cdakkQSLtPSmJCkbZ5/Gs3c89AgfeS3SlDMF5XFSe4pNxA5pWAbhW5o2D1NLv8ASkznqDS0HqNyw6mlyCKRgR9Kd1pDOV8beIda8Nrb3VlaW01i3yTO6ksjk/LwCOD/ADrP0vxxf6mD5c1ozD7yCEhl+o3V2t5ZQajaTWlzGJIJkKOp7g15JLo7aRfSWLyOl5an5ZAcF1P3XHsR1/EVcUexl8KFaDhKPvL8Uegwa7fuQClsx9CrL/U1ZXXnXImsnGO8TBx+XBrk9G1/I8i/jMTgf65R8hHqR2/lXRQxo4VlcOpGQwOQau1zOvhowdpRItaki1G2W9tZQ81qSXQghvLP3sqeeOD+Bp3h+ZTBJASAYm3L7q3P880mo2qmGUr95lJVu6nHb0rk9Ovr7Sr+Axotxbrnq2GKd198cEfSktB06XPScE9tjd8VxGXVtNbB+WGX+a1kjT3iLDAKFsjnpk1ua1NFc3Ol3ERDJIsqg+vCn+hqNYA0rq3CsM/nx/hVo3oVXGnFf1ux1hYbj8wYEdB2rRhsjGWjBAzyoI6H1zT7DDQ/NwyHafrV44ccgg+opnHWqu9jndW0l0gN5EoWRctNGnb/AGx/UVSt7qSbT2gVifLbzFx7/wCT+YrsFYq4B+9juO1cr4gsotNmWa2Bjimzs2/wv3Q+x6ivJzSnKMHUjt1KoVOZ8kvkPlmN7ZPKpDFod3HGcdfxyBXOeJPEkkcMljpkpWZwPMmU/wCr/wBkH+9/Kh9QuHjaKykaJPmEsmM4yPmUf1PaudnKRsSqsiD7o74rlwOEc7Vqv9eZ7GGwiveX3HX+H9dfU0hgviqXihQ3YTbSeR7+orSiczy2iO2FwDj0UEn+lc5p1stwjRsD5Z5Ixgg+ua0pJ5rHEM25tyCOGbsc8EN6HGee9LH4GUf3tPbqY1qMVJ8hpTajLNbzK8h33blkT/nnGDwfxqLRdLF6q3EyFrdWzGrDiT/aI9PQfjS6NEt7cMiIWBP71uyoBgL+NdUY1VAiqoUDAxxiunLKMnH2s/kcFWp7P3YmNdWzbmMfy8VRhtmKuzA7h0NdDLGJAVKnHrVCaEQ7gjErjJHpXrhTq6WMeBHeSZ36sdoz6D/69afhaEQ6vekdDBH/AOhNUPkFMLtyMAfietT6VMsN5fSNhEjRFZm6DG4mjY0ry5qcl/W6LviPUVhMFspyWPmt9B0/X+VJp99BYQGe4Y+fcYZYkGWCDpkdu559a5qOeXxHqTz8w2kh5LcO6DhVX0B659zWxsjj/dxxqo9qjcwdBRioPfqWL3xHelGNrFFDgZy/zsfw6fzrmZ9d1m5VpG1S4jTuFKxhR+Aq/e6hDaxSeWvnyoPuoRjPoT0/rXG3iTXDN57ZBOfJB+Rfb3+pp6I9HB4WnbWK/Mg1XxJqSqxstZ1KXA5YXLhf59q9H+HVhrNvohu9bv7q5nvMSJFM5byUxx17nOT+FcX4Z8NLqurwW7KPs0Z864HqgPC/iePpmvX84HAH0qGYZtVhFKjTS7sMADNIW9DSgbjSdKlnhIU5B9qMg9KQZ6E0YI6UhikjGc8VyXj7Rvtlkmp26n7RZg78Dl4up/75PP511UnTPpUYOeoBHpRzWZrQqulNTj0PN9GJmljkHOBnOema3lX7Pl7ci3bqUCkxOf8Ad/hPuKr6hozaFeMsKn7LcEmB+vlnqYz/AE9vpUlvMZIQWBVhwR6Gt1qe3UmqqU47Fj+2Qu1buI2+/hXJ3Rv9GHH9ap6hDE5OzCj7wKdVPrV5HaOM4RJY34khb7rj/H3qtc6a0KGbTmNzb/xxZy8X9SPbr9aGc0eWL7GOLp4njVuPLnWRl7DPylh7HNdI0ZZo3Py7Thvoa5q6gjv4WQkxnB2uDyM1vaJfLqNjFLI2Jh8kq/7Y4I/z60o9jWstOZG1DFsfPGHAzj1FWfu4BbqKqRSZQrn5lxjP6GnmXzEAzgZ6VZ5s02yY3CL944rG8T3UZt/sG1XebDMT/Avr9ewrQl8tYXZ8bFBYn0A5NcsFNxGbuYHfcHf7ov8ACv4DFTJXVmb4WknLmfQqR2okYQRgKnAAA4H4Ul74eLsGBUhWAOR1Gea0rdESWKNQO7EnrgVdMZa3duepP60WPRlXlF6FOKyRRjGAGxx27iryW0UiNGw6jG09DUqQFmkHH8J5+lXI4RtwQASeTVWOSpWK+glLPzbEhPPQ789CyE8H/H/69a21RlgMnuAax9Rg8opfxA+dbZYY/jT+JT9RWvG0boskZ3I4DBh3B5FKKSVkcdZa8y6iHKjdnIHYCqE6bzxxnrWhNLgYU81nSSh1Yjgn5F/z/npTYU7kEB6Ic85JNczd6mZp721jG5JLk7sfxhQFA+nBJP4Vuaxe/wBlaVPcD5pcbIVH8TnhR+f8q5exsjapHbxI09zNwcHJdu/0HWok+h6FBLWTNOK+FqVCKZZnO0KBlmPsK0GtJimb8AM3S0jfge8jD/0EfrUmmaQdKty+A+oSA75uoQf3F/xqysO4bT940kjOVZOXunPX2nyIFCMSg64HQ/hVC4sxCwaVcKvJPrXZm0jAPRcD8Kr6To66nfC7lw9nA3yg9JHHT8B/PHvTtY6FjOWN30NHwrozaZp6s8e24uCJJc9VH8K/gP1Jra2ANuOc07PekJyahnhVKjnJzluxeab8oPPWl7UhHHWoZKAYHNO/SmbucdacTtUnGaaEw256EEd6Aig5wKEOQGAxnsaUnAJPaqsIgvLeG+ge1mUsjjnHBB7EH1FchdW0uk3Xk3nR87JlHyyj+jDuPy4rsBndnvSX1rDd2kkNxGsqEZKn19R6H3pRlY6qFd0nbocgY3Y7eSvUEGpEZw/mwylJkGAVH6H1pLqyvNJcvArXVrjqeXj+o7j3H4iprWb7VCsiAfMOQDkVompbHoOSkrrVFW/sjeL51vGsV11eLosvuvo3t3rCs9TOkagJX+W0uDtlzx5UnQMfr0P4V1rD5SGGfY96xNY02O+VlOMsuGJGSR6H1/nQ0+hdGa+GWxsi6BYN1OPzFMllIcPwVPTnpXI6Zf3ehzJYaoxa2Y7YLgnIHojH+RrpZVIU7T8pGSKd7oc6KiyPW9TZdPmhL484rDx15YA/pmkaZVi56MwUVl65JtsxIVBMcsb8+m4f41bUiSJVZgCGz9cUk9S1BRgrF2GNTcsFz8gH4c1ohFa1ZVJHAqjAGS6kYnggf1rRtgJICQRyP61SZy1JdSZIyszMO4A/nVmPBwD1prLgcVGXxIuB2JpnM3zCXBDSFf4c4PvUOiXCwaRHG+4mAtECP9liB+mKJZ0gGXI57eprl7DVJfJeZWIDTSMF7EFjUt6msaTnCx1U2oLIpUHbI3Az296hVDlecovC+9ZUF0Z1Z3TbnnPoPSqGo62dTMmnadPtUDbcXCDIQf3V9WP6UNmkaD2Q2+um13VfKgw1rZ5Ctn5Xk7tn+6o4zXQaFp9vawGZcvK5wZmGMj0Udh+prDsLeKCEQQpsjXAC5zn3Pqa6GzdUhULy2N23NJLqxYhvl5Y7F8DoegpuFDMQgB6Z7monZkQy3DKiY6E1JErXCABGiiPHzDDMPp2H15puSW5yJcupVntGvz9nSQrHu/fSDr/uj3/lWzahbeJIYkCRRgKqgcAVEkSRqFjAVRwAO1OLFCBxisJTbZFSo56dC0rhs54p1RxHrnAHXmnlucU7mDQpzSFT60wnD579Kkzn60hibQSMYpdpH3f1oTmlIqkhXGOxA4PJ9KjLs33qmK5IPpUDZDZJ4NJghVOcZqLUNUtNNi3XM8cZYfKrdW+g6muQ1zx2Gmay0SWFyvEl2SGVT6IO59zx9azrNg7NLOzzyvy8khyxP1oR6FLASa5qmi/E6R/ESsSLa1lcjoZCEB/mayrm+llkMyWsVncN/Grt831HQ/lT4X3HmPjpz1NattZwyDGEdR0B5xVKFtjfkhS1SMBtb1GBsXNjHcRdngbDf98n+hqI+JNNmcAzPbN0KToU/wDrVt3OlZYq4wOzA1UbSIFB3KJB/t88VV2Wpw3sVG8i9hdA0UqOMEZDAis2JrzR22Wx+0WnXyHPzJ/uN/Q1fuNC014iDZxITyCoxj8qwJtISFvladQp4xM3+NS2zenOL0NGe8s9WhlhVmR3Uo0Ug2uPfH9RT9IujcW6xTf66L93L/vDv+I5rLXS7O4I3tcmRR8pMrHH0qjM8ukXglt7555QNrQv825fQkfzqeY1SjJcqO+t2DFOTnG01fsbgRqQccHoT2rmNO1m1v7dUcvbXBGQkvyk/Q9DWnDMeVbKk8H3q1I4qlN7M6A6hCQTGxY47CoBMXcv93Ax9Ky9x+cqMAd6oz63FBnyHea46COLn8z0FNyMo0exLrl6yRyMpJkkHlxKepJ7/wBfwrIuLyz0y2jikkxsUKqqNzt+A5NY099d39xJLdXL2/BVVj42j0BNWbLS4Y3Egefcw+ZhKwLVHNc9CMYwjZlnOoa0pSRZbCzIwUX/AFsn1P8ACPYVbiS106FYE8qCJegLYxUEWlRTthxI+D/y0lYj+dacOi2saBvskW7HVhux+dNGc6kVoR2ep2SHEAe5c8Yt0L8/XpV9jqlwn7qOOzVh1l+Zz+A4H51pWMDtCEwox2HAxWqmnW7IudxI5znGarU4p4hJ7GBp0lxZojyQQPKvy+ZKzFh9Ow/AVppq85LeZZ5A/ihkDfocVPeadbyrtSNVOQcnJqCSNIBhVCrn6CpcSPcqatFm21O1uW8pJdsv/PNxtb8j1/CraiuS1e4sHQi5ntkA6b5FBH61gWnxAn0N2Ejyarp6dWUZdB/sv0b6H86ykrFvASlHmp/cenbwT82TjtT0kZmwwGDVO2uUvbaG4jDqsqLIoddrAEZ5B6H2q1EyghSpJNCZ5zVixQDUR87zRg4T6VLjFUIAacPrTScDgc0K2TVIQ7Gc4NUt7dG6dxV4Y9KjMcZcnaN3UiiSuCZ55q/wl0aaSS60mNbGZiWMPJhc+w6p+HHtXLT6Lc6PdQW06TWbgkn5iFceoYHDV7FI2HKgY28GoLm0gvoGguoUmif7yOMg1nY9PD5lUp6T1R53YzajGuYbx3Cn7r4YY/GtK28T31vIUktbeUjqVBRj/MVeuvBZg+fSrgxgdIJiSv4N1H45rLubG609vMvLOSMDq4Xev/fS5/WtVJHcq1Gt2/Jm1B4ws2wt1a3MWTg4TeP05/Spv7V0G5JP9o+Wx7FSuPwIrAtZ7O5XcrJxxgOM1fiRC+VfJ7CqTMZ0ILa6J5n01y2zU4nB42pExNZt3/Z6KoiF7dE+yxL+Z5/SrctxBEN08sce3+8wFZ934gsVXFtH9pfHBA2r+Z/pUSlGO7MnONPWTKMtmJUZrorbRHjy4nJY+xbr+AFT/wBhR2MNsklqtv57FlhxlgigEs5/vEkDHYZ7msqO+1N7v7SLvySn3FiRfk9wSCc+9XNO1G6n16CO/uZrpJIpI0805weDj8cVkqik7IiGNVSooR2/4BduLLL7kTzI/wCIEZxUX9mbnfyFkQEDHlyMv9a6iDyxENi7VI6YpskUT54247gVpyF+1aMGXToRBGtxG8jj++7MB+BOKsppMjQqiptOQVQDGa2oNNDAMxD56A9BV9YUUc8MO4pqBnKszkofD6G5u7V1gaZlW4ETEAShshlGehBGQfeoLbQbaBibe5uVZG+aGbkKfQjg/rWL46urfWdcRIWV0toym7HUn0P51hWDahZXRks7tlZeCshLKw9MGs5VFF2MJ46UJuDPR/O8kbJNIRl/56WspB/75NW4NVskUM9hdDt86g/1rkrPxS6sEvbd4HXq8Xzofw6itu2vlvQHjnhmVv4Qen9RWkZxlszaE4VP+HNlvE9nHhRbXR9AIwMfrTZPE8zcQWaIP70z/wBB/jWZI2ACcJ256VQvtQhjO0PHk8fKckGrOqGGpvoaF5rl5sZpL0oD2iQKF/Hk1i3MC3fzSs0m7J3O5J/WhbTVNVuEFrY3MkfdtuxPxZsD8q37PwVcyEHUbxVjAwIbbqfq5/oPxrNyN3UpUFur+RyltpCXEvkWNn9oucchQPl9yew+tdnoXgi20+RLq/Zbq4Q7kjA/dRH1A/iPufwFdBZWVtp8IgtYEhjHO1R1PqT3Puan+tZnnYjHzq6R0Q3YWPGSetWIo9qgtgn+VQqNzgKcHvirQAx0xVRRwMUEd6QsO1KCAcU3I5qrk2AdetOPWmnPYjFOCg00A4YxSFc85NIODSOxXAx170xFFkKMQSTz1NOHSppFMmSecVFgDOTWbLA9MZo6dDg0Yz0pwUk+5pAZWtXWm6ba/aL6CKTcdiJ5YZpG9B/niuE1Z7rUQ2+KGxiX5o4bYBRj/abqx/T2q1dXsuu6rJqHLQxSNFAmeBGpxn6kgn8qsXFmZ1CyLlT2HpXNOUpaIxlWlsnocqlmGky46dVA5/OpngSNt0fpnLHpWvLp4VGwSoHAPc1kzAxK2+5jOw545JxWfK0YuXcfFcRgfLtBPcHIzUN7I+9CF2yxkOkqnowqjO9pMpYW00pPG5Yyv68UsNzO+CsUkgGcGVgCP8+9VqhQquMlJbo7PSvEiXkK+YUgnztdGOFLex7H2P4VpmdQ7ZiYMeSC1eX3AvYbv7ZCJIyQA6qA4b6juKov4+1WydoIGAiBxgpkKfUZ5H0zXVTrJrU9qhjKNTSb5X+B61c+LNP0oKl5ciKQ8CPBZz9AOa5nxL8QrhodlnD5EUnyr5x2vKO/H8I/z7VwA8QtHunWNpbqQ5e4n+Y7j6AU0CKZ/OuZXnncZLSd/QAVUqumhOJx2Go6Ufel36L/ADLMWpGS6O+QsSckxoSD7cVrWzvLuaKNmA6ljtx7Y61X0yGKMEtJGCwG1Q2CtaUboHDNcoOOQzZI/KuWZ4anKTu92KkheM7lyfao2g+1xswGTjGR1H41et4Y5jgynGeSEb/Ctaz09EBePZwMEgYP41gbo56x+1WNyrrIyiM5/eHehJ7FTkGvR/Deu2GpKIDbW1tfqMsqIAHH95T/ADHUVzN5ZfuiyoHJ7BeB71jXyXMIjubNvLurZxJE2cDcOx9j0pxquLNozkt2ews2cEtk0yWTavHX+VUtLvhqmm2t6i7VniWTb/dyOR+ByPwq4vzEKB17V2p32Nhu9m5YmrFqGlBJP3T19af9ljIBbI9QDxUhlRG2Aj6CqUe5LfYUAA8cZ9KM8800tzmgE+lMCTgUbR60o24pCOM0xCjGKarkt7UoHvxTtu05wD70xCgHrmmtkH1z2pwNIeTViEA7gc02SIN1GPpTxx25NHIwGOaVguVmiI5ByM/SpYockFm4z2p7JuOeopy8DHSkojuebaNaC1jlsZV/fWcrwyL/AMCJB/EEGtBkSMfP36ZrS8UeHLu7uxqekTRwX4QJIkn+ruFHQN6Edj+FYKaF4zuQwltNMiz0LXGQPwGa5pQadkjncWiW6tFnjCTRq6dRmuc1xItOiBXyoYgDkjChfrXXW3gfVbrb/auubIwMeTZR7f8Ax5uf0rXs/BPh+w+c2C3LgcyXTeaf14/SqVOTJdNs8Xj1VL5o1s47m9lDcLbQvIT+QxVO91LU7G/exfSrmKcjzDHOpR1U9Dt7CvVdf8assX9n+FvKjjGVkvUQCOP1EQHDH/a6D3rkbfTo8SMQWkl+aWWQ7nlY92J5JocUYSVtEzChFxeIq3sgXPBij6H6n/Cm32iQNJbhEVRI4XbjrgE81uizjimEccRY9gO1R/Zria8edFJS1+7jv/f/ACH8ql6ELUyJNDjdgyh4pFP304z+HeprexuFkCTQrLGOsqjGPqO31rqU08+b5uCc/k2e9WY7ERkNgqCMDFJorkMKOwg85RJCgB5XeAau2mj24uGMStavwQYTjI+nSpTp/k3KEZWGQ7QpGQrfTsD/ADrYhg2RhJgAxHB6j86xlubQiMi8yEAMTIq8FwMH8R/hSNcfNw2Bjv0qaVNkfDZJ/KqV1NHN8qAhkBGc1nI2SHm8RUGCCCPTFZc6Rt5krYCKNzEnpTp2ZoDkKoQZPbNW/C2gza1ci5mV10yPDHI4uGB4Uf7Pqe/SoSc3ZFpHZeF7V7Lw9p0Egw6QAkHqM8/1rQYc8DH4U9mIQGkUhmGTXopWVjZEschdcnr3FDAq2QAB3pEQA7gD9KZIrnIIIB6DNUInUgjIIIoyPWmIAAB1x2pXBxxTAVh39KUM2MUgPFAYetAD+QaUMxP+NJ0Pc0oPFMkX8MUtJ1HFA96oQ4cClBpoNLw1O4BkUdaaVOacOKYhhj+b2pQuO9OPNG2psO40nPSvLfiZ4tuJdVfw1Azw28caSXRHBm3chc/3MdfU8dBXqRxWRr/hHRvEyr/aNmskiDCTISkiD0DDt7HIqZJtaEVYuUbRPKbXVGRFiCKyL8o4xitSzulkcABBIScoT0Na118KJ7eQyaXrXA6RXsIYf99rg/pWXP4K8UQblbTrS7Un71tdAH8mANZcskcfs5rdF+JBNEzxMoY8B8dDT4oYwFt1RRGF8vJ6msu203WLJlNxoWqrtGDsi3j8waui9ljKGTS9UV88g2zY+tL1Kin2NK3tEjiWJNzLEAoLegpJbZGGV6A9xUSauoUoNM1VyOQUtH5/OpBd6ldqBb+H9R2n/nooj/nSdi0iUW4kh8twrL13VnX8jPcbQeg6VoR2HiORCsem2dvu7zz5I/BadF4H1G6KvfawkJHa0i5/NqylCUtkaqL7GXA/lIWlkCQqc/MQAPzquIm1O5b+yIZL1m+8Yl+RT7uflH512Fh4D0S0O+WB76T+9duZP/Hen6VvpGkUaxxqqRqMBVGAPwFOOGb+JmiicdpngJAyT65KtyfvfZYsiIH/AGj1b9B9a68qFjUQqoAACgcAD2qUAEcgVHJGG4ziumMFBWiUkRvFxkfex68VE0ZVgTx9KnQbRsIyPXFOO3Ht6UyhqMGHHWnMoPaohjd8hxTi/OCcGkAZwadkHqQKjJw3rSjBPpRcB3TvQo/OkPHekzx7UXAmA2jk0q9eaTjHWnZx1qyQopASCeOO1AGelMB24Y5xRgdRQMYxS7RTEID70uST7Um0DmigBeenFBB4oGfwoJJOOaLgJgjr+tH3aVuRwc00PjgikwF69Kbz0xS49DRiiwxeM9aRif7360vSmMaTBBk45zScUmeaM9qkoMDOTTuppu76Yp6+9NCE5PTGKQDJ60/I/Ck2igBCDg4NMjL7Rv60725oJpABIFMwCaNw70gPPWkMDw3YU0qGOTxTy/Y0wAHOTzQAnHbpQMEetLjGcU0ZB4pDHjBHvSAetHvRkdKAP//Z";
const _lockscreenLotusImg = typeof Image !== "undefined" ? new Image() : null;
let _lockscreenLotusReady = false;
if (_lockscreenLotusImg) {
  _lockscreenLotusImg.onload = () => { _lockscreenLotusReady = true; };
  _lockscreenLotusImg.src = LOCKSCREEN_LOTUS_DATA_URI;
}

// Ping-Pong 雙緩衝區（Read / Write Buffer）：前端預先繪製下一幅封面圖，換頁當下 0ms 切換輸出
const _artworkPingPong = {
  buffers: [
    { canvas: null, key: "", dataUrl: "", ready: false },
    { canvas: null, key: "", dataUrl: "", ready: false },
  ],
  readIdx: 0,
  preRenderTimer: null,
};

function resetArtworkPingPong() {
  if (_artworkPingPong.preRenderTimer) {
    clearTimeout(_artworkPingPong.preRenderTimer);
    _artworkPingPong.preRenderTimer = null;
  }
  for (const b of _artworkPingPong.buffers) {
    b.key = "";
    b.dataUrl = "";
    b.ready = false;
  }
}

function getLockScreenMode() {
  try {
    const val = localStorage.getItem(LOCKSCREEN_MODE_KEY);
    if (["artwork_page", "artwork_page5", "artwork_page10", "artwork_scroll", "text_2line", "minimal"].includes(val)) return val;
  } catch {}
  // Ver2.19：預設改 10 行封面（無儲存偏好時採用；既有已存選擇不覆寫）
  return "artwork_page10";
}

function buildFlatLockScreenChunks(queue, maxChars = 11) {
  const flatChunks = [];
  const qIdxToFlatStart = [];
  for (let qi = 0; qi < queue.length; qi++) {
    qIdxToFlatStart.push(flatChunks.length);
    const pieces = splitLockScreenChunks(queue[qi]?.text || "", maxChars);
    if (!pieces.length) {
      flatChunks.push({ qIdx: qi, cIdx: 0, text: "" });
    } else {
      for (let ci = 0; ci < pieces.length; ci++) {
        flatChunks.push({ qIdx: qi, cIdx: ci, text: pieces[ci] });
      }
    }
  }
  return { flatChunks, qIdxToFlatStart };
}

function buildArtworkKey(rows, options = {}) {
  const { highlightRow = -1, staticTitle = "", lineCount = 6 } = options;
  return staticTitle ? `static|${staticTitle}|lotus${_lockscreenLotusReady ? 1 : 0}` : `${lineCount}|${highlightRow}|${rows.join("|")}`;
}

function drawArtworkIntoBuffer(buf, rows, options = {}) {
  const key = buildArtworkKey(rows, options);
  if (buf.ready && buf.key === key && buf.dataUrl) return buf.dataUrl;

  const { highlightRow = -1, staticTitle = "", lineCount = 6 } = options;
  try {
    if (!buf.canvas) {
      buf.canvas = document.createElement("canvas");
      buf.canvas.width = ARTWORK_W;
      buf.canvas.height = ARTWORK_H;
    }
    const ctx = buf.canvas.getContext("2d");
    if (!ctx) return "";

    // 虛擬座標 512 x 421（縮放 0.75 -> 384 x 316）
    ctx.setTransform(0.75, 0, 0, 0.75, 0, 0);

    const drawRoundedRect = (x, y, w, h, r) => {
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") {
        ctx.roundRect(x, y, w, h, r);
      } else {
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
      }
    };

    const VW = 512;
    const VH = 421;
    // 滿版深墨底 + 四角圓角雙層古典金邊外框（與 6 行經文同步收口，絕不與下方播放器重疊亦無黑底留白）
    ctx.fillStyle = "#14110e";
    ctx.fillRect(0, 0, VW, VH);

    drawRoundedRect(14, 12, VW - 28, VH - 24, 28);
    ctx.fillStyle = "#1c1712";
    ctx.fill();
    ctx.strokeStyle = "#b89352";
    ctx.lineWidth = 3.5;
    ctx.stroke();

    drawRoundedRect(24, 22, VW - 48, VH - 44, 20);
    ctx.strokeStyle = "rgba(212, 175, 102, 0.38)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const fontFamily = '"PingFang TC", "Noto Serif TC", "Microsoft JhengHei", sans-serif';

    if (staticTitle) {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (_lockscreenLotusReady && _lockscreenLotusImg) {
        // 水彩蓮花圓形金邊徽章（中心256,132、半徑64）
        ctx.save();
        ctx.beginPath();
        ctx.arc(256, 132, 64, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(_lockscreenLotusImg, 192, 68, 128, 128);
        ctx.restore();
        ctx.beginPath();
        ctx.arc(256, 132, 64, 0, Math.PI * 2);
        ctx.strokeStyle = "#d4af66";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      } else {
        ctx.font = `56px ${fontFamily}`;
        ctx.fillText("🪷", 256, 138);
      }
      ctx.font = `700 34px ${fontFamily}`;
      ctx.fillStyle = "#e8c882";
      const titleLines = splitLockScreenChunks(staticTitle, 9).slice(0, 2);
      titleLines.forEach((ln, idx) => {
        ctx.fillText(ln, 256, 232 + idx * 50, 420);
      });
      ctx.font = `500 20px ${fontFamily}`;
      ctx.fillStyle = "#9c8f7e";
      ctx.fillText("佛經智慧共修閱讀器", 256, 352, 400);
    } else if (lineCount === 10) {
      // 10 行精裝經書排版（同 512x421 外框，rowH=35px、字體 23px、每行最多 16 字，上下留白 13.5px 均勻舒適）
      const rowH = 35;
      const topPad = 35.5;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.font = `600 23px ${fontFamily}`;
      ctx.fillStyle = "#eee3ce";
      for (let i = 0; i < 10; i++) {
        const text = rows[i] || "";
        if (!text) continue;
        const yCenter = topPad + i * rowH + rowH / 2;
        ctx.fillText(text, 42, yCenter, 428);
      }
    } else {
      // 6 行大字經文精準排版：rowH = 60px，6 x 60 = 360px，topPad = 31px，上下完全對稱
      const rowH = 60;
      const topPad = 31;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";

      if (highlightRow >= 0) {
        const hiY = topPad + highlightRow * rowH;
        drawRoundedRect(36, hiY + 2, 440, rowH - 4, 12);
        ctx.fillStyle = "rgba(218, 173, 84, 0.20)";
        ctx.fill();
        drawRoundedRect(36, hiY + 9, 5, rowH - 18, 3);
        ctx.fillStyle = "#e5b963";
        ctx.fill();
      }

      const scrollStyles = [
        { color: "#8e8273", size: 28, weight: "500" },
        { color: "#f5e9cf", size: 33, weight: "700" },
        { color: "#ddd2c0", size: 31, weight: "600" },
        { color: "#c4b9a8", size: 30, weight: "500" },
        { color: "#aba090", size: 29, weight: "500" },
        { color: "#908677", size: 28, weight: "500" },
      ];
      const pageStyle = { color: "#eee3ce", size: 32, weight: "600" };

      for (let i = 0; i < 6; i++) {
        const text = rows[i] || "";
        if (!text) continue;
        const st = highlightRow >= 0 ? scrollStyles[i] : pageStyle;
        const yCenter = topPad + i * rowH + rowH / 2;
        ctx.font = `${st.weight} ${st.size}px ${fontFamily}`;
        ctx.fillStyle = st.color;
        ctx.fillText(text, 50, yCenter, 416);
      }
    }

    buf.key = key;
    buf.dataUrl = buf.canvas.toDataURL("image/jpeg", 0.78);
    buf.ready = Boolean(buf.dataUrl);
    return buf.dataUrl;
  } catch {
    buf.ready = false;
    return "";
  }
}

function getArtworkWithPingPong(curRows, curOpts, nextRows, nextOpts) {
  const curKey = buildArtworkKey(curRows, curOpts);
  const readIdx = _artworkPingPong.readIdx;
  const writeIdx = 1 - readIdx;
  const readBuf = _artworkPingPong.buffers[readIdx];
  const writeBuf = _artworkPingPong.buffers[writeIdx];

  let outUrl = "";
  if (writeBuf.ready && writeBuf.key === curKey && writeBuf.dataUrl) {
    // Write Buffer 已預先轉好當前所需封面 -> 立刻 Ping-Pong 互換，0ms 輸出！
    _artworkPingPong.readIdx = writeIdx;
    outUrl = writeBuf.dataUrl;
  } else if (readBuf.ready && readBuf.key === curKey && readBuf.dataUrl) {
    outUrl = readBuf.dataUrl;
  } else {
    // 尚未預畫（首次或跳句）-> 立即寫入 Read Buffer 輸出
    outUrl = drawArtworkIntoBuffer(readBuf, curRows, curOpts);
  }

  // 立即於背景將「下一幅封面」預畫進新的 Write Buffer，準備下次 Ping-Pong 零延遲切換
  if (nextRows && nextRows.length && nextOpts && !nextOpts.staticTitle) {
    const newWriteBuf = _artworkPingPong.buffers[1 - _artworkPingPong.readIdx];
    const nextKey = buildArtworkKey(nextRows, nextOpts);
    if (!(newWriteBuf.ready && newWriteBuf.key === nextKey)) {
      if (_artworkPingPong.preRenderTimer) clearTimeout(_artworkPingPong.preRenderTimer);
      _artworkPingPong.preRenderTimer = setTimeout(() => {
        _artworkPingPong.preRenderTimer = null;
        drawArtworkIntoBuffer(newWriteBuf, nextRows, nextOpts);
      }, 0);
    }
  }
  return outUrl;
}

// 佛經唱名尊號後的「、」強制換行（如：普賢菩薩摩訶薩、／妙燄海執金剛神、／寶華光如來、）
const HONORIFIC_DUNHAO_RE =
  /(?:菩薩摩訶薩|菩薩|摩訶薩|如來|世尊|佛|執金剛神|金剛神|道場神|足行神|身眾神|神|天王|龍王|大王|神王|鬼王|王|天子|天女|尊者|長老|阿羅漢|羅漢|比丘尼|比丘|優婆塞|優婆夷)、/g;

function splitLockScreenChunks(text, maxChars = 11) {
  const clean = String(text || "").replace(/\s+/g, "").trim();
  if (!clean) return [];

  // 1. 僅於「。；！？（含引號）」以及「佛／菩薩／諸神唱名後的頓號（、）」強制換行
  const marked = clean
    .replace(/([。；！？]+[」』”’）]?)/g, "$1\n")
    .replace(HONORIFIC_DUNHAO_RE, "$&\n");
  const hardSegments = marked
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  // 2. 一般「，、：」不強制換行，僅在超過 maxChars 需折行時優先作為自然斷點
  const out = [];
  for (const seg of hardSegments) {
    let rem = Array.from(seg);
    while (rem.length > maxChars) {
      let cut = -1;
      const minSoft = Math.max(2, Math.floor(maxChars * 0.4));
      for (let i = maxChars - 1; i >= minSoft - 1; i--) {
        if ("，、：".includes(rem[i])) {
          cut = i + 1;
          break;
        }
      }
      if (cut === -1) {
        cut = rem.length <= maxChars * 2 ? Math.ceil(rem.length / 2) : maxChars;
      }
      // 避頭點：若下一行首字為標點（，、；：。！？），順併回本行尾端，不讓標點孤懸行首
      while (cut < rem.length && "，、；：。！？」』”’）".includes(rem[cut])) {
        cut += 1;
      }
      out.push(rem.slice(0, cut).join(""));
      rem = rem.slice(cut);
    }
    if (rem.length) out.push(rem.join(""));
  }
  return out;
}

function pickChunkProgressDetail(chunks, ratio) {
  if (!chunks.length) return { cIdx: 0, chunkRatio: 0, charCount: 1 };
  const weights = chunks.map((c) => Math.max(1, c.replace(/[，、；：。！？「」『』（）]/g, "").length));
  const clamped = Number.isFinite(ratio) ? Math.max(0, Math.min(0.9999, ratio)) : 0;
  if (chunks.length === 1) {
    return { cIdx: 0, chunkRatio: clamped, charCount: weights[0] };
  }
  const total = weights.reduce((a, b) => a + b, 0);
  const target = clamped * total;
  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    const start = acc;
    acc += weights[i];
    if (target < acc) {
      return { cIdx: i, chunkRatio: (target - start) / weights[i], charCount: weights[i] };
    }
  }
  const last = chunks.length - 1;
  return { cIdx: last, chunkRatio: 1, charCount: weights[last] };
}

function updateTtsMediaSession(playbackState, chunkProgressRatio = 0, options = {}) {
  if (!("mediaSession" in navigator)) return;
  try {
    navigator.mediaSession.playbackState = playbackState;
    if (playbackState === "none") {
      _lastMediaSessionKey = "";
      resetArtworkPingPong();
      return;
    }

    const mode = getLockScreenMode();
    const sutraTitle = normalizeDisplayGlyphs(state.bundle?.sutra?.sutra_title || state.currentSutraId || "佛經朗讀");
    const juan = state.currentFascicle ? `卷第 ${state.currentFascicle}` : "";
    const progress = ttsState.queue.length ? `第 ${ttsState.idx + 1}/${ttsState.queue.length} 句` : "";
    const metaProgress = [juan, progress].filter(Boolean).join(" · ");

    if (!ttsState.flatChunks || ttsState.flatChunksSource !== ttsState.queue) {
      const built = buildFlatLockScreenChunks(ttsState.queue, 11);
      ttsState.flatChunks = built.flatChunks;
      ttsState.qIdxToFlatStart = built.qIdxToFlatStart;
      ttsState.flatChunksSource = ttsState.queue;
    }

    const currentSentence = normalizeDisplayGlyphs((ttsState.queue[ttsState.idx]?.text || "").replace(/\s+/g, "").trim());
    const curChunks = splitLockScreenChunks(currentSentence, 11);
    const { cIdx, chunkRatio, charCount } = pickChunkProgressDetail(curChunks, chunkProgressRatio);
    const flatBase = ttsState.qIdxToFlatStart[ttsState.idx] || 0;
    const flatPos = Math.min(Math.max(0, flatBase + cIdx), Math.max(0, ttsState.flatChunks.length - 1));

    let title = sutraTitle;
    let artist = metaProgress;
    let artworkRows = [];
    let artworkOpts = { highlightRow: -1, staticTitle: "" };
    let nextArtworkRows = null;
    let nextArtworkOpts = null;
    let sessionKey = "";

    const originQIdx = Number.isInteger(ttsState.pageOriginQIdx) ? ttsState.pageOriginQIdx : 0;

    if (mode === "artwork_page10") {
      // 方案 3：10 行精簡字封面（每行最多 18 字充分利用 428px 寬度，步長 10，讀到第 10 行倒數第 2 字預切）
      if (!ttsState.flatChunks18 || ttsState.flatChunks18Source !== ttsState.queue) {
        const built18 = buildFlatLockScreenChunks(ttsState.queue, 18);
        ttsState.flatChunks18 = built18.flatChunks;
        ttsState.qIdxToFlatStart18 = built18.qIdxToFlatStart;
        ttsState.flatChunks18Source = ttsState.queue;
      }
      const curChunks18 = splitLockScreenChunks(currentSentence, 18);
      const det18 = pickChunkProgressDetail(curChunks18, chunkProgressRatio);
      const flatBase18 = ttsState.qIdxToFlatStart18[ttsState.idx] || 0;
      const flatPos18 = Math.min(Math.max(0, flatBase18 + det18.cIdx), Math.max(0, ttsState.flatChunks18.length - 1));
      const rawOrigin18 = ttsState.qIdxToFlatStart18[originQIdx] || 0;
      const originFlat18 = flatPos18 < rawOrigin18 ? flatPos18 : rawOrigin18;
      const relPos18 = flatPos18 - originFlat18;
      const remainLen18 = Math.max(1, ttsState.flatChunks18.length - originFlat18);
      const totalPages10 = Math.max(1, Math.ceil(remainLen18 / 10));
      let pageIdx10 = Math.floor(relPos18 / 10);
      const isLastLine10 = relPos18 % 10 === 9;
      const penult10 = Math.max(0.5, (det18.charCount - 2) / Math.max(1, det18.charCount));
      if (isLastLine10 && det18.chunkRatio >= penult10 && pageIdx10 + 1 < totalPages10) {
        pageIdx10 += 1;
      }
      const pageStart10 = originFlat18 + pageIdx10 * 10;
      artist = [juan, `第 ${pageIdx10 + 1}/${totalPages10} 段`].filter(Boolean).join(" · ");
      artworkRows = ttsState.flatChunks18.slice(pageStart10, pageStart10 + 10).map((x) => normalizeDisplayGlyphs(x.text));
      artworkOpts = { highlightRow: -1, staticTitle: "", lineCount: 10 };
      if (pageIdx10 + 1 < totalPages10) {
        const nextStart10 = originFlat18 + (pageIdx10 + 1) * 10;
        nextArtworkRows = ttsState.flatChunks18.slice(nextStart10, nextStart10 + 10).map((x) => normalizeDisplayGlyphs(x.text));
        nextArtworkOpts = { highlightRow: -1, staticTitle: "", lineCount: 10 };
      }
      sessionKey = `${playbackState}|page10|${pageStart10}|${title}|${artist}`;
    } else if (mode === "artwork_page") {
      // 方案 1：滿 6 行翻頁（從起讀句為第 1 行起算，不混入前面未讀句；步長 6，倒數第 2 字預切）
      const rawOrigin = ttsState.qIdxToFlatStart[originQIdx] || 0;
      const originFlat = flatPos < rawOrigin ? flatPos : rawOrigin;
      const relPos = flatPos - originFlat;
      const remainLen = Math.max(1, ttsState.flatChunks.length - originFlat);
      const totalPages = Math.max(1, Math.ceil(remainLen / 6));
      let pageIdx = Math.floor(relPos / 6);
      const isLastLineOfPage = relPos % 6 === 5;
      const penultThreshold = Math.max(0.5, (charCount - 2) / Math.max(1, charCount));
      if (isLastLineOfPage && chunkRatio >= penultThreshold && pageIdx + 1 < totalPages) {
        pageIdx += 1;
      }
      const pageStart = originFlat + pageIdx * 6;
      artist = [juan, `第 ${pageIdx + 1}/${totalPages} 段`].filter(Boolean).join(" · ");
      artworkRows = ttsState.flatChunks.slice(pageStart, pageStart + 6).map((x) => normalizeDisplayGlyphs(x.text));
      artworkOpts = { highlightRow: -1, staticTitle: "" };
      if (pageIdx + 1 < totalPages) {
        const nextPageStart = originFlat + (pageIdx + 1) * 6;
        nextArtworkRows = ttsState.flatChunks.slice(nextPageStart, nextPageStart + 6).map((x) => normalizeDisplayGlyphs(x.text));
        nextArtworkOpts = { highlightRow: -1, staticTitle: "" };
      }
      sessionKey = `${playbackState}|page6|${pageStart}|${title}|${artist}`;
    } else if (mode === "artwork_page5") {
      // 方案 2：第 5 行讀完翻頁，原第 6 行銜接為下一頁第 1 行（從起讀句為第 1 行起算；步長 5、每頁 6 行）
      const rawOrigin = ttsState.qIdxToFlatStart[originQIdx] || 0;
      const originFlat = flatPos < rawOrigin ? flatPos : rawOrigin;
      const relPos = flatPos - originFlat;
      const remainLen = Math.max(1, ttsState.flatChunks.length - originFlat);
      const totalPages = Math.max(1, Math.ceil(Math.max(0, remainLen - 1) / 5));
      const pageIdx = Math.min(totalPages - 1, Math.floor(relPos / 5));
      const pageStart = originFlat + pageIdx * 5;
      artist = [juan, `第 ${pageIdx + 1}/${totalPages} 段`].filter(Boolean).join(" · ");
      artworkRows = ttsState.flatChunks.slice(pageStart, pageStart + 6).map((x) => normalizeDisplayGlyphs(x.text));
      artworkOpts = { highlightRow: -1, staticTitle: "" };
      if (pageIdx + 1 < totalPages) {
        const nextPageStart = originFlat + (pageIdx + 1) * 5;
        nextArtworkRows = ttsState.flatChunks.slice(nextPageStart, nextPageStart + 6).map((x) => normalizeDisplayGlyphs(x.text));
        nextArtworkOpts = { highlightRow: -1, staticTitle: "" };
      }
      sessionKey = `${playbackState}|page5|${pageStart}|${title}|${artist}`;
    } else if (mode === "artwork_scroll") {
      // 方案 2：6 行逐行高亮跟讀（Ping-Pong 雙緩衝預先畫好下一行畫面，換行 0ms 互換）
      artworkRows = [
        ttsState.flatChunks[flatPos - 1]?.text || "",
        ttsState.flatChunks[flatPos]?.text || currentSentence || "佛經朗讀",
        ttsState.flatChunks[flatPos + 1]?.text || "",
        ttsState.flatChunks[flatPos + 2]?.text || "",
        ttsState.flatChunks[flatPos + 3]?.text || "",
        ttsState.flatChunks[flatPos + 4]?.text || "",
      ];
      artworkOpts = { highlightRow: 1, staticTitle: "" };
      if (flatPos + 1 < ttsState.flatChunks.length) {
        nextArtworkRows = [
          ttsState.flatChunks[flatPos]?.text || "",
          ttsState.flatChunks[flatPos + 1]?.text || "",
          ttsState.flatChunks[flatPos + 2]?.text || "",
          ttsState.flatChunks[flatPos + 3]?.text || "",
          ttsState.flatChunks[flatPos + 4]?.text || "",
          ttsState.flatChunks[flatPos + 5]?.text || "",
        ];
        nextArtworkOpts = { highlightRow: 1, staticTitle: "" };
      }
      sessionKey = `${playbackState}|scroll|${flatPos}|${title}|${artist}`;
    } else if (mode === "text_2line") {
      // 方案 3：純雙行即時經文（封面為靜態蓮花圖永不重繪，零閃爍、Standby 最即時）
       title = normalizeDisplayGlyphs(ttsState.flatChunks[flatPos]?.text || currentSentence || sutraTitle);
 artist = normalizeDisplayGlyphs(ttsState.flatChunks[flatPos + 1]?.text || "");
      artworkOpts = { highlightRow: -1, staticTitle: sutraTitle };
      sessionKey = `${playbackState}|2line|${title}|${artist}|${sutraTitle}`;
    } else {
      // 方案 4：極簡省電（僅佛經名與卷／句進度＋靜態蓮花封面）
      artworkOpts = { highlightRow: -1, staticTitle: sutraTitle };
      sessionKey = `${playbackState}|min|${title}|${artist}`;
    }

    if (typeof MediaMetadata !== "undefined" && (options.forceMetadata || sessionKey !== _lastMediaSessionKey)) {
      _lastMediaSessionKey = sessionKey;
      const artworkUrl = getArtworkWithPingPong(artworkRows.map((r) => normalizeDisplayGlyphs(r)), artworkOpts, nextArtworkRows? nextArtworkRows.map((r) => normalizeDisplayGlyphs(r)): nextArtworkRows, nextArtworkOpts);
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist,
        album: "",
        artwork: artworkUrl
          ? [{ src: artworkUrl, sizes: `${ARTWORK_W}x${ARTWORK_H}`, type: "image/jpeg" }]
          : [],
      });
    }

    bindTtsMediaSessionHandlers();
  } catch {}
}

// 鎖屏控制綁定（經文朗讀與法義朗讀共用；法義播放中優先作用於法義）
function bindTtsMediaSessionHandlers() {
  if (_ttsMediaSessionBound) return;
  if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
  _ttsMediaSessionBound = true;
  const safeSet = (action, fn) => {
    try {
      navigator.mediaSession.setActionHandler(action, fn);
    } catch {}
  };
  safeSet("play", () => {
    if (ttsState.dharmaPlaying) {
      resumeDharmaMp3();
      return;
    }
    if (!ttsState.playing) {
      startSutraTts();
      return;
    }
    if (ttsState.mode === "cloud_mp3") {
      resumeCloudTtsPlayback();
      return;
    }
    if (ttsState.paused) toggleSutraTts();
  });
  safeSet("pause", () => {
    if (ttsState.dharmaPlaying) {
      pauseDharmaMp3();
      return;
    }
    if (ttsState.playing && !ttsState.paused) toggleSutraTts();
  });
  safeSet("stop", () => {
    if (ttsState.dharmaPlaying) {
      stopDharmaTts();
      return;
    }
    stopSutraTts();
  });
  safeSet("previoustrack", () => {
    if (!ttsState.playing || !ttsState.queue.length) return;
    const prevIdx = Math.max(0, ttsState.idx - 1);
    ttsState.paused = false;
    ttsState.runId += 1;
    updateTtsButtons();
    speakQueueIndex(prevIdx, ttsState.runId, true);
  });
  safeSet("nexttrack", () => {
    if (!ttsState.playing || !ttsState.queue.length) return;
    const nextIdx = Math.min(ttsState.queue.length - 1, ttsState.idx + 1);
    ttsState.paused = false;
    ttsState.runId += 1;
    updateTtsButtons();
    speakQueueIndex(nextIdx, ttsState.runId, true);
  });
}

async function acquireScreenWakeLock() {
  if (!("wakeLock" in navigator) || !navigator.wakeLock?.request) return;
  if (_screenWakeLock && !_screenWakeLock.released) return;
  try {
    _screenWakeLock = await navigator.wakeLock.request("screen");
    _screenWakeLock.addEventListener("release", () => {
      _screenWakeLock = null;
    });
  } catch {
    // 低耗電模式或部分 App 內建瀏覽器可能拒絕 Wake Lock，靜默略過
  }
}

function releaseScreenWakeLock() {
  if (!_screenWakeLock) return;
  const lock = _screenWakeLock;
  _screenWakeLock = null;
  try {
    lock.release().catch(() => {});
  } catch {}
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && ttsState.playing && !ttsState.paused) {
    acquireScreenWakeLock();
    if (ttsState.mode === "cloud_mp3") {
      // 真 MP3 <audio> 模式下鎖屏已持續播放，僅確認未意外暫停或緩衝被回收
      if (_cloudTtsAudio && _cloudTtsAudio.paused) {
        resumeCloudTtsPlayback();
      }
      return;
    }
    startTtsKeepAliveAudio();
    // 若手機鎖屏期間系統中斷了 speechSynthesis，解鎖回前景時自動從當前句無縫續讀
    if ("speechSynthesis" in window) {
      const synth = window.speechSynthesis;
      if (!synth.speaking && !synth.pending && ttsState.queue.length) {
        ttsState.runId += 1;
        speakQueueIndex(ttsState.idx, ttsState.runId, false);
      }
    }
  }
});

function toggleSutraTts() {
  const wantCloud = Boolean(getSelectedCloudVoiceId() && getActiveTtsMp3Endpoint());
  if (!wantCloud && !("speechSynthesis" in window)) {
    showCbetaToast("⚠️ 此手機瀏覽器不支援網頁語音朗讀，建議設定「鎖屏 MP3 語音服務」或改用 Chrome／Safari。", false);
    return;
  }
  const isTouch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  if (ttsState.playing && !ttsState.paused) {
    ttsState.paused = true;
    releaseScreenWakeLock();
    stopTtsKeepAliveAudio();
    updateTtsMediaSession("paused");
    if (ttsState.mode === "cloud_mp3") {
      try {
        _cloudTtsAudio?.pause();
      } catch {}
    } else if (isTouch) {
      // 手機瀏覽器 pause()/resume() 常失效，改為中止當前句並保留進度
      ttsState.runId += 1;
      ttsState.activeUtters?.clear();
      window.speechSynthesis.cancel();
    } else {
      window.speechSynthesis.pause();
    }
    updateTtsButtons();
    return;
  }
  if (ttsState.playing && ttsState.paused) {
    if (ttsState.mode === "cloud_mp3") {
      resumeCloudTtsPlayback();
      return;
    }
    ttsState.paused = false;
    acquireScreenWakeLock();
    updateTtsMediaSession("playing");
    updateTtsButtons();
    startTtsKeepAliveAudio();
    if (isTouch) {
      ttsState.runId += 1;
      speakQueueIndex(ttsState.idx, ttsState.runId, false);
    } else {
      window.speechSynthesis.resume();
    }
    return;
  }
  startSutraTts();
}

async function handleTtsFascicleComplete(runId) {
  if (runId !== ttsState.runId || !ttsState.playing) return;
  const loopMode = els.ttsLoopModeSelect?.value || "once";

  if (loopMode === "repeat") {
    clearCloudTtsPrefetch();
    const repeatStartId = findMainSutraStartSentenceId(state.bundle?.sutra?.paragraphs);
    const repeatFoundIdx = repeatStartId
      ? ttsState.queue.findIndex((q) => q.sentence_id === repeatStartId)
      : -1;
    const repeatIdx = repeatFoundIdx >= 0 ? repeatFoundIdx : 0;
    ttsState.idx = repeatIdx;
    ttsState.pageOriginQIdx = repeatIdx;
    ttsState.queuedUpTo = repeatIdx - 1;
    ttsState.consecutiveErrors = 0;
    showCbetaToast("🔁 本卷朗讀完畢，從正經開頭重複朗讀...", 3);
    if (ttsState.mode === "cloud_mp3") {
      speakCloudQueueIndex(repeatIdx, runId);
    } else {
      speakQueueIndex(repeatIdx, runId, false);
    }
    return;
  }

  if (loopMode === "next_fascicle") {
    const total = Number(state.bundle?.fascicle_count || 1);
    const nextFasc = Number(state.currentFascicle || 1) + 1;
    if (nextFasc > total) {
      stopSutraTts();
      const doneTitle = state.bundle?.sutra?.sutra_title;
      showCbetaToast(doneTitle ? `✓ 《${doneTitle}》全部卷次朗讀完畢。` : "✓ 本經全部卷次皆已朗讀完畢。", 5);
      return;
    }

    const targetSutraId = state.currentSutraId;
    const isCloud = ttsState.mode === "cloud_mp3";
    clearCloudTtsPrefetch();

    // 下載／載入下一卷期間維持 iOS 鎖屏背景音訊連線，避免待機時切卷斷音
    if (isCloud && _cloudTtsAudio) {
      try {
        _cloudTtsAudio.onended = null;
        _cloudTtsAudio.onerror = null;
        _cloudTtsAudio.ontimeupdate = null;
        _cloudTtsAudio.src = buildSilentWavUrl();
        _cloudTtsAudio.loop = true;
        const p = _cloudTtsAudio.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {}
    }
    if ("mediaSession" in navigator && typeof MediaMetadata !== "undefined") {
      try {
        _lastMediaSessionKey = "";
        navigator.mediaSession.metadata = new MediaMetadata({
          title: `自動載入卷第 ${nextFasc} 中...`,
          artist: "若尚未下載將自動從 CBETA 取得",
          album: "",
        });
      } catch {}
    }

    showCbetaToast(`⏭️ 本卷朗讀完畢，正在自動進入卷第 ${nextFasc}...`, 4);
    await loadFascicle(targetSutraId, nextFasc, null, { keepAudioAliveForAutoNext: true });

    // 若載入過程中使用者手動按了停止，則不再自動續讀
    if (runId !== ttsState.runId || !ttsState.playing) return;
    if (!state.bundle?.sutra?.paragraphs?.length || state.currentFascicle !== nextFasc) {
      stopSutraTts();
      return;
    }
    startSutraTts({ fromBeginning: true });
    return;
  }

  // 單次模式：唸完明示經名與範圍，避免讀者不知唸到哪裡、是否跳經
  stopSutraTts();
  const doneTitle = state.bundle?.sutra?.sutra_title;
  const totalFascicles = Number(state.bundle?.fascicle_count || 1);
  const currentFascicle = Number(state.currentFascicle || 1);
  if (doneTitle && currentFascicle >= totalFascicles) {
    showCbetaToast(`✓ 《${doneTitle}》朗讀完畢。`, 5);
  } else if (doneTitle) {
    showCbetaToast(`✓ 《${doneTitle}》卷第 ${currentFascicle} 朗讀完畢。`, 5);
  } else {
    showCbetaToast("✓ 本卷朗讀完畢。", 5);
  }
}

function findMainSutraStartSentenceId(paragraphs) {
  if (!Array.isArray(paragraphs) || !paragraphs.length) return null;

  // 1. 優先尋找卷首前段內以「如是我聞」開頭的正經首句（自動略過卷首序文）
  const scanLimit = Math.min(paragraphs.length, 30);
  for (let i = 0; i < scanLimit; i++) {
    const p = paragraphs[i];
    if (p?.type !== "prose") continue;
    for (const s of p.sentences || []) {
      const txt = String(s?.text || "").trim();
      if (txt.startsWith("如是我聞") && s.sentence_id) {
        return s.sentence_id;
      }
    }
  }

  // 2. 若無「如是我聞」，檢查是否有序文標題（含「序／敘」）後面接正經卷／品標題
  let seenPrefaceHeading = false;
  let seenMainHeadingAfterPreface = false;
  let firstProseId = null;
  for (const p of paragraphs) {
    const firstText = String(p?.sentences?.[0]?.text || "").trim();
    if (p?.type === "heading") {
      if (/[序敘](?:[一二三四五六七八九十\d]*)$/.test(firstText) || firstText.includes("經序")) {
        seenPrefaceHeading = true;
      } else if (seenPrefaceHeading && (firstText.includes("卷") || firstText.includes("品"))) {
        seenMainHeadingAfterPreface = true;
      }
      continue;
    }
    if (p?.type !== "prose") continue;
    for (const s of p.sentences || []) {
      if (!s?.sentence_id || !String(s.text || "").trim()) continue;
      if (!firstProseId) firstProseId = s.sentence_id;
      if (seenMainHeadingAfterPreface) return s.sentence_id;
    }
  }

  return firstProseId;
}

// 依句號找朗讀佇列位置：標題等非 prose 句不在佇列中時，取其後第一句正文，避免退回卷首
function findQueueIdxForSentence(queue, sentenceId) {
  const exact = queue.findIndex((q) => q.sentence_id === sentenceId);
  if (exact !== -1) return exact;
  const paras = state.bundle?.sutra?.paragraphs || [];
  let seen = false;
  for (const p of paras) {
    for (const s of p.sentences || []) {
      if (s.sentence_id === sentenceId) { seen = true; continue; }
      if (seen) {
        const idx = queue.findIndex((q) => q.sentence_id === s.sentence_id);
        if (idx !== -1) return idx;
      }
    }
  }
  return -1;
}

function startSutraTts(options = {}) {
  if (!state.bundle?.sutra?.paragraphs?.length) return;
  const queue = [];
  for (const p of state.bundle.sutra.paragraphs) {
    if (p.type !== "prose") continue;
    for (const s of p.sentences || []) {
      if (s.text && s.text.trim()) {
        queue.push({ sentence_id: s.sentence_id, text: s.text });
      }
    }
  }
  if (!queue.length) return;

  // 若手機啟動時尚未載入 voices，點擊當下再抓一次；並確保注音字典已載入供難字按注音發音
  if (!ttsState.voices.length && !getActiveTtsMp3Endpoint()) populateTtsVoices();
  if (!bopomofoState.dict) ensureBopomofoDictLoaded();

  const defaultStartId = findMainSutraStartSentenceId(state.bundle.sutra.paragraphs);
  const anchorId = options.fromBeginning
    ? defaultStartId
    : (options.fromSentenceId || state.lockedSentenceId || state.activeSentenceId || defaultStartId);
  const foundIdx = anchorId ? findQueueIdxForSentence(queue, anchorId) : -1;
  const startIdx = foundIdx >= 0 ? foundIdx : 0;
  const useCloud = Boolean(getSelectedCloudVoiceId() && getActiveTtsMp3Endpoint());

  ttsState.queue = queue;
  ttsState.idx = startIdx;
  ttsState.pageOriginQIdx = startIdx;
  ttsState.playing = true;
  ttsState.paused = false;
  ttsState.mode = useCloud ? "cloud_mp3" : "speech";
  ttsState.runId += 1;
  ttsState.consecutiveErrors = 0;
  hideCbetaToast();
  ttsState.activeUtters = ttsState.activeUtters || new Set();
  ttsState.activeUtters.clear();
  clearCloudTtsPrefetch();
  ttsState.queuedUpTo = startIdx - 1;
  acquireScreenWakeLock();
  updateTtsMediaSession("playing");
  updateTtsButtons();

  if (useCloud) {
    // 使用者手勢當下同步解鎖同一個 <audio> 實例（iOS 鎖屏不斷音的核心關鍵）
    unlockCloudTtsAudio();
    speakCloudQueueIndex(startIdx, ttsState.runId);
  } else {
    startTtsKeepAliveAudio();
    // 首次啟動切勿先呼叫 cancel()，避免 Android Chrome / iOS Safari 吞掉隨後的 speak()
    speakQueueIndex(startIdx, ttsState.runId, false);
  }
}

function syncUiForSpeakingIndex(qIdx, options = {}) {
  ttsState.idx = qIdx;
  const item = ttsState.queue[qIdx];
  if (!item) return;
  syncSpeakingHighlight(item.sentence_id);
  // Ver2.19：朗讀推進即時更新讀經進度條（未勾隨讀時亦跟朗讀句）
  refreshReadingProgress(item.sentence_id);
  if (!options.skipMediaSession) {
    updateTtsMediaSession("playing");
  }
  // 勾選「隨讀看翻譯」時，朗讀到哪一句即同步顯示該句 AI 翻譯與古大德註疏
  if (state.followTtsTranslation) {
    const changed = state.activeSentenceId !== item.sentence_id;
    state.activeSentenceId = item.sentence_id;
    if (state.lockedSentenceId) {
      state.lockedSentenceId = item.sentence_id;
    }
    syncSentenceHighlight();
    renderAnalysisPanel();
    alignCommentaryToSentence(item.sentence_id);
    if (changed && els.analysisPanel) {
      els.analysisPanel.scrollTop = 0;
    }
  }
}

function getEffectiveTtsLookahead(voice) {
  const isTouch = Boolean(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  // 僅手機本機離線語音需要預排 3 句；桌機與 Edge Online Natural 雲端串流語音逐句排入，避免並發 WebSocket 觸發 synthesis-failed
  return isTouch && voice?.localService !== false ? TTS_LOOKAHEAD : 1;
}

function enqueueTtsLookahead(runId, targetMaxIdx) {
  if (runId !== ttsState.runId || !ttsState.playing || ttsState.paused) return;
  const synth = window.speechSynthesis;
  const maxIdx = Math.min(ttsState.queue.length - 1, targetMaxIdx);
  const rate = parseFloat(els.ttsRateSelect?.value || "1.0") || 1.0;
  const selectedName = els.ttsVoiceSelect?.value || "";
  const voice = ttsState.voices.find((v) => v.name === selectedName) || ttsState.voices[0] || null;
  const lookahead = getEffectiveTtsLookahead(voice);
  if (!ttsState.activeUtters) ttsState.activeUtters = new Set();

  while (ttsState.queuedUpTo < maxIdx) {
    const qIdx = ttsState.queuedUpTo + 1;
    ttsState.queuedUpTo = qIdx;
    const item = ttsState.queue[qIdx];
    const utter = new SpeechSynthesisUtterance(normalizeSutraPronunciation(item.text));
    utter.rate = rate;
    utter.volume = 1.0;
    utter.pitch = 1.0;
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang || "zh-TW";
    } else {
      utter.lang = "zh-TW";
    }

    // 保留所有排隊中 utter 參照，避免手機瀏覽器 GC 回收導致中斷
    ttsState.currentUtter = utter;
    ttsState.activeUtters.add(utter);

    utter.onstart = () => {
      if (runId !== ttsState.runId || !ttsState.playing) return;
      ttsState.consecutiveErrors = 0;
      item._retriedOnce = false;
      hideCbetaToast();
      syncUiForSpeakingIndex(qIdx);
      if (lookahead > 1) {
        enqueueTtsLookahead(runId, qIdx + lookahead - 1);
      }
    };
    utter.onend = () => {
      ttsState.activeUtters?.delete(utter);
      if (runId !== ttsState.runId || !ttsState.playing) return;
      if (qIdx >= ttsState.queue.length - 1) {
        handleTtsFascicleComplete(runId);
      } else {
        enqueueTtsLookahead(runId, qIdx + lookahead);
      }
    };
    utter.onerror = (ev) => {
      ttsState.activeUtters?.delete(utter);
      if (ev?.error === "interrupted" || ev?.error === "canceled") return;
      if (runId !== ttsState.runId || !ttsState.playing) return;
      const reason = ev?.error || "unknown";
      // Edge Online Natural 等雲端語音偶發 synthesis-failed / network：靜默退讓 250ms 自動重試該句一次
      if ((reason === "synthesis-failed" || reason === "network") && !item._retriedOnce) {
        item._retriedOnce = true;
        ttsState.queuedUpTo = qIdx - 1;
        setTimeout(() => {
          if (runId !== ttsState.runId || !ttsState.playing || ttsState.paused) return;
          try {
            synth.cancel();
          } catch {}
          setTimeout(() => {
            if (runId !== ttsState.runId || !ttsState.playing || ttsState.paused) return;
            enqueueTtsLookahead(runId, qIdx + lookahead - 1);
          }, 110);
        }, 250);
        return;
      }
      ttsState.consecutiveErrors = (ttsState.consecutiveErrors || 0) + 1;
      if (ttsState.consecutiveErrors >= 2) {
        stopSutraTts();
        const errMsg = isMobileViewport()
          ? `⚠️ 手機語音朗讀失敗（${reason}）。請確認手機未開靜音，且系統已安裝中文語音引擎（Android：設定→文字轉語音；iOS：輔助使用→語音內容）。`
          : `⚠️ 瀏覽器語音合成暫時中斷（${reason}），請再按一次「朗讀」或於「聲紋」改選其他語音。`;
        showCbetaToast(errMsg, 6);
        return;
      }
      if (qIdx >= ttsState.queue.length - 1) {
        handleTtsFascicleComplete(runId);
      } else {
        enqueueTtsLookahead(runId, qIdx + lookahead);
      }
    };

    try {
      if (synth.paused) synth.resume();
    } catch {}
    synth.speak(utter);
  }
}

function speakQueueIndex(index, runId, shouldCancelFirst = true) {
  if (runId !== ttsState.runId || !ttsState.playing) return;
  // Ver2.15：經文朗讀啟動/續播即停止法義解析朗讀（兩者互斥，共用同一語音出口）
  if (ttsState.dharmaPlaying) stopDharmaTts();
  if (index >= ttsState.queue.length) {
    handleTtsFascicleComplete(runId);
    return;
  }

  // 若目前選用雲端／本機 MP3 鎖屏語音（包含切換語速／語音／點擊跳句／鎖屏上一句下一句）
  if (getSelectedCloudVoiceId() && getActiveTtsMp3Endpoint()) {
    ttsState.mode = "cloud_mp3";
    stopTtsKeepAliveAudio();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    clearCloudTtsPrefetch();
    unlockCloudTtsAudio();
    speakCloudQueueIndex(index, runId);
    return;
  }

  ttsState.mode = "speech";
  try {
    if (_cloudTtsAudio) {
      _cloudTtsAudio.onended = null;
      _cloudTtsAudio.onerror = null;
      _cloudTtsAudio.ontimeupdate = null;
      _cloudTtsAudio.pause();
    }
  } catch {}
  syncUiForSpeakingIndex(index);

  const synth = window.speechSynthesis;
  const selectedName = els.ttsVoiceSelect?.value || "";
  const voice = ttsState.voices.find((v) => v.name === selectedName) || ttsState.voices[0] || null;
  const lookahead = getEffectiveTtsLookahead(voice);
  const cancelSettleMs = voice?.localService === false ? 110 : 60;
  const doSpeak = () => {
    if (runId !== ttsState.runId || !ttsState.playing) return;
    if (!ttsState.activeUtters) ttsState.activeUtters = new Set();
    ttsState.activeUtters.clear();
    ttsState.queuedUpTo = index - 1;
    enqueueTtsLookahead(runId, index + lookahead - 1);
  };

  if (shouldCancelFirst && (synth.speaking || synth.pending)) {
    synth.cancel();
    setTimeout(doSpeak, cancelSettleMs);
  } else {
    doSpeak();
  }
}

function stopSutraTts() {
  ttsState.runId += 1;
  ttsState.playing = false;
  ttsState.paused = false;
  ttsState.queue = [];
  ttsState.queuedUpTo = -1;
  ttsState.activeUtters?.clear();
  clearCloudTtsPrefetch();
  releaseScreenWakeLock();
  stopTtsKeepAliveAudio();
  try {
    if (_cloudTtsAudio) {
      _cloudTtsAudio.onended = null;
      _cloudTtsAudio.onerror = null;
      _cloudTtsAudio.ontimeupdate = null;
      _cloudTtsAudio.pause();
      _cloudTtsAudio.removeAttribute("src");
    }
  } catch {}
  updateTtsMediaSession("none");
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  syncSpeakingHighlight(null);
  updateTtsButtons();
  // Ver2.19：朗讀停止後進度條回目前選句
  refreshReadingProgress();
  // Ver2.15：經文朗讀停止點連帶停止法義解析朗讀（切卷/停止鈕皆經此）
  stopDharmaTts();
}

// ---------- Ver2.15：法義解析朗讀（共用既有 TTS 入口：聲紋/語速/雲端 MP3 路徑與經文朗讀相同，不另建平行 TTS） ----------
function splitTextForTts(text, maxLen = 150) {
  // Ver2.80：不用 lookbehind（Safari <16.4 解析期 SyntaxError 整支程式停擺；阿護 2026-12-21 巡檢發現，T8 守衛未傳路徑真空通過）
  const _raw = String(text || "");
  const parts = [];
  let _seg = "";
  for (const _ch of _raw) {
    _seg += _ch;
    if ("。！？；…".includes(_ch)) { parts.push(_seg); _seg = ""; }
  }
  if (_seg) parts.push(_seg);
  const chunks = [];
  let cur = "";
  for (const part of parts) {
    if (cur && (cur + part).length > maxLen) {
      chunks.push(cur);
      cur = part;
    } else {
      cur += part;
    }
    while (cur.length > maxLen) {
      // Ver2.24：硬切前先回溯至最近標點（，、：；）切分，避免把詞切成兩半或讓破音字
      // 落在段首孤字（引擎對段首孤字判讀更不穩）；回溯點須在上限後半段，否則維持硬切
      const win = cur.slice(0, maxLen);
      const cut = Math.max(win.lastIndexOf("，"), win.lastIndexOf("、"), win.lastIndexOf("："), win.lastIndexOf("；"));
      const at = cut >= Math.floor(maxLen * 0.5) ? cut + 1 : maxLen;
      chunks.push(cur.slice(0, at));
      cur = cur.slice(at);
    }
  }
  if (cur.trim()) chunks.push(cur);
  // Ver2.24：段首標點（、，。；：）併回前段尾，避免段落以標點開頭
  const merged = [];
  for (const c of chunks) {
    const m = c.match(/^[、，。；：]+/);
    if (m && merged.length) {
      merged[merged.length - 1] += m[0];
      const rest = c.slice(m[0].length);
      if (rest.trim()) merged.push(rest);
    } else {
      merged.push(c);
    }
  }
  return merged.filter((c) => c.trim());
}

function updateDharmaTtsBtn() {
  const btn = document.getElementById("dharmaTtsBtn");
  if (!btn) return;
  const playing = Boolean(ttsState.dharmaPlaying);
  btn.innerHTML = playing ? `${UICO.stop}停止` : `${UICO.speaker}朗讀`;
  btn.classList.toggle("is-playing", playing);
  btn.setAttribute("aria-label", playing ? "停止朗讀法義解析" : "朗讀法義解析");
}

// Ver2.18「下一句」：本卷句子序清單與下一句查詢（不跨卷）
function fascicleSentenceIds() {
  const ids = [];
  for (const p of state.bundle?.sutra?.paragraphs || []) {
    for (const s of p.sentences || []) ids.push(s.sentence_id);
  }
  return ids;
}
function nextSentenceIdInFascicle(sentenceId) {
  const ids = fascicleSentenceIds();
  const idx = ids.indexOf(sentenceId);
  return idx >= 0 && idx + 1 < ids.length ? ids[idx + 1] : null;
}
// Ver2.85「上一句」：與下一句完全對稱（不跨卷、卷首停用）
function prevSentenceIdInFascicle(sentenceId) {
  const ids = fascicleSentenceIds();
  const idx = ids.indexOf(sentenceId);
  return idx > 0 ? ids[idx - 1] : null;
}
function updateNextSentenceBtns() {
  const cur = state.lockedSentenceId || state.activeSentenceId;
  const hasNext = Boolean(cur && nextSentenceIdInFascicle(cur));
  for (const id of ["ttsNextSentenceBtn"]) {
    const btn = document.getElementById(id);
    if (!btn) continue;
    btn.disabled = !hasNext;
    btn.title = hasNext ? "移至本卷下一句" : "已到卷末";
    btn.setAttribute("aria-label", hasNext ? "下一句" : "已到卷末");
  }
  const hasPrev = Boolean(cur && prevSentenceIdInFascicle(cur));
  const prevBtn = document.getElementById("ttsPrevSentenceBtn");
  if (prevBtn) {
    prevBtn.disabled = !hasPrev;
    prevBtn.title = hasPrev ? "移至本卷上一句" : "已到卷首";
    prevBtn.setAttribute("aria-label", hasPrev ? "上一句" : "已到卷首");
  }
}
function updateDharmaNextBtn() {
  updateNextSentenceBtns();
}
// 共用移句邏輯（法義列與朗讀控制列兩處「下一句」行為一致）：移選取至本卷下一句並捲動跟隨；卷末提示不跳卷
function moveToNextSentence() {
  const cur = state.lockedSentenceId || state.activeSentenceId;
  const nextId = cur ? nextSentenceIdInFascicle(cur) : null;
  if (!nextId) {
    showCbetaToast("已到卷末", 3);
    updateNextSentenceBtns();
    return null;
  }
  handleSentenceClick(nextId);
  const el = sentenceElById(nextId);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
  updateNextSentenceBtns();
  return nextId;
}
// Ver2.20：唯一下一句（朗讀控制列）。接續規則：法義朗讀中→自下一句接續法義序列（經文→法義）；
 // 經文朗讀中→自下一句接續經文朗讀；閒置→只移句不朗讀。卷末由 moveToNextSentence 提示不跳卷
function moveToPrevSentence() {
  const cur = state.lockedSentenceId || state.activeSentenceId;
  const prevId = cur ? prevSentenceIdInFascicle(cur) : null;
  if (!prevId) {
    showCbetaToast("已到卷首", 3);
    updateNextSentenceBtns();
    return null;
  }
  handleSentenceClick(prevId);
  const el = sentenceElById(prevId);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
  updateNextSentenceBtns();
  return prevId;
}
// Ver2.85：上一句接續規則與下一句對稱（法義朗讀中→接續法義序列；經文朗讀中→接續經文；閒置→只移句）
function goPrevSentenceFromControl() {
  const wasDharmaPlaying = Boolean(ttsState.dharmaPlaying);
  const wasMainPlaying = Boolean(ttsState.playing);
  if (wasDharmaPlaying) unlockCloudTtsAudio();
  const prevId = moveToPrevSentence();
  if (!prevId) return;
  if (wasDharmaPlaying) {
    speakDharmaAnalysis(prevId);
    return;
  }
  if (!wasMainPlaying) return;
  if (findQueueIdxForSentence(ttsState.queue || [], prevId) === -1) {
    startSutraTts({ fromSentenceId: prevId });
  }
}
function goNextSentenceFromControl() {
  const wasDharmaPlaying = Boolean(ttsState.dharmaPlaying);
  const wasMainPlaying = Boolean(ttsState.playing);
  // 法義連動：tap 當下先同步解鎖 MP3 audio（下一句原文段 MP3 需在手勢堆疊內解鎖）
  if (wasDharmaPlaying) unlockCloudTtsAudio();
  const nextId = moveToNextSentence();
  if (!nextId) return;
  if (wasDharmaPlaying) {
    // 選句切換已連帶停止舊法義朗讀；自動開始下一句法義序列（經文→法義）
    speakDharmaAnalysis(nextId);
    return;
  }
  if (!wasMainPlaying) return;
  // handleSentenceClick 已在佇列命中時跳轉續讀；未命中（佇列不含下一句）則自下一句重新起讀
  if (findQueueIdxForSentence(ttsState.queue || [], nextId) === -1) {
    startSutraTts({ fromSentenceId: nextId });
  }
}

function stopDharmaTts() {
  ttsState.dharmaRunId = (ttsState.dharmaRunId || 0) + 1;
  const wasCloud = ttsState.dharmaMode === "cloud_mp3";
  ttsState.dharmaPlaying = false;
  ttsState.dharmaSentenceId = null;
  ttsState.dharmaMode = null;
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch {}
  }
  if (wasCloud && _cloudTtsAudio) {
    try {
      _cloudTtsAudio.onended = null;
      _cloudTtsAudio.onerror = null;
      _cloudTtsAudio.pause();
    } catch {}
  }
  // Ver2.23：法義 MP3 世代作廢——喚醒在途段等待、回收預取 Blob URL，遲到取檔由 isCurrent 攔截
  if (_dharmaMp3Waiter) {
    const waiter = _dharmaMp3Waiter;
    _dharmaMp3Waiter = null;
    waiter();
  }
  _dharmaMp3Paused = false;
  clearDharmaMp3Prefetch();
  updateDharmaTtsBtn();
}

// ---------- Ver2.21：法義朗讀回退 Ver2.17 骨架（逐段 await onend 單純迴圈） ----------
// 使用者 2026-12-18 15:59 確認「2.17 版可以朗讀法義」，採方案 A 回退：移除 Ver2.20 排程器的
// keepalive/失敗計數/複雜狀態機，回到與經文朗讀同構的逐段 await 迴圈。
// 與 2.17 的差異僅三項（皆已定規格或物理必要）：
// (a) 順序經文→法義（使用者 13:47 定案）；(b) 下一句合併三種接續（15:15 定案，見 goNextSentenceFromControl）；
// (c) 分段上限自適應 ≤13 秒/段（唯一物理修正：150 字在 0.85x 約 35–40 秒逾 iOS 約 15 秒截停，長法義必卡）。
// 防禦僅極簡 watchdog 一個：段逾時（估時＋8 秒）且 synthesis 非 speaking 才推進，避免 onend 永不觸發的卡死。
// Ver2.22 熱修（實機「只聽到經文」）：tap 堆疊內同步解鎖 speechSynthesis（unlockSpeechSynthesis）＋
// 每段 start 驗證（2 秒無 start 重送一次、再失敗友善錯誤）＋watchdog 啟動證明門檻（未啟動段不當完成跳過）。
const DHARMA_TTS_SEGMENT_MAX_CHARS = 60;
// 分段上限依語速自適應：單段估時 ≤13 秒（iOS 約 15 秒截停門檻內）；0.85x→44 字、1.0x→52 字、0.5x→30 字
function dharmaSegmentMaxChars(rate) {
  return Math.max(30, Math.min(DHARMA_TTS_SEGMENT_MAX_CHARS, Math.floor(52 * (rate || 1.0))));
}
function estimateDharmaSegmentMs(text, rate) {
  const chars = String(text || "").length;
  const charsPerSec = 4.0 * (rate || 1.0);
  return Math.max(12000, Math.round((chars / charsPerSec) * 1000) + 8000);
}
// Ver2.22：iOS 手勢鏈解鎖 speechSynthesis（實機根因：Ver2.18 起順序經文→法義，經文段 MP3
// fetch await 數秒後法義 speak() 已脫離 tap 手勢，iOS 靜默丟棄——無 start、無 error、speaking
// 恆 false，watchdog 逐段靜默推進；Ver2.17 法義先行、speak 在手勢鏈內故可唸）。
// 解鎖法：tap 堆疊內同步 speak 一個無聲 utterance（「。」volume=0、rate=10 瞬間結束，不 cancel
// 以免誤殺緊接排入的真段落）；解鎖一次後同頁面後續 speak 皆可啟動。首段 start 驗證為後盾。
const DHARMA_TTS_START_TIMEOUT_MS = 2000;
let _speechSynthesisUnlocked = false;
function unlockSpeechSynthesis() {
  if (_speechSynthesisUnlocked) return;
  if (!("speechSynthesis" in window)) return;
  _speechSynthesisUnlocked = true;
  try {
    const u = new SpeechSynthesisUtterance("。");
    u.volume = 0;
    u.rate = 10;
    u.lang = "zh-TW";
    u.onerror = () => {};
    window.speechSynthesis.speak(u);
  } catch {}
}

// ---------- Ver2.23：法義段改走雲端 MP3 管線（使用者採方案 A） ----------
// 法義段逐段取 MP3（與經文鎖屏 MP3 同服務）、<audio> 逐段播放、ended 推進，播放中預取下兩段消除間隙；
// 單段取檔逾時/失敗退回瀏覽器 TTS（保留 2.22 手勢解鎖與 start 驗證），全段失敗才顯示友善錯誤。
// 語速以 playbackRate 套用（preservesPitch 保留音高），取檔以 1.0x 合成。
const DHARMA_MP3_FETCH_TIMEOUT_MS = 10000;
let _dharmaMp3Prefetch = new Map(); // chunkIdx -> Promise<blobUrl|null>
let _dharmaMp3Urls = new Set();
let _dharmaMp3Waiter = null; // 進行中段落的 resolve（停止時喚醒，避免 await 懸置）
let _dharmaMp3Paused = false;

// 法義 MP3 聲紋映射：已選雲端聲紋直接用；TTS 聲紋依名稱映射至對應雲端聲紋，未知者依性別預設
function getDharmaMp3VoiceId() {
  const cloud = getSelectedCloudVoiceId();
  if (cloud) return cloud;
  const name = String(els.ttsVoiceSelect?.value || "");
  if (/曉臻|hsiaochen/i.test(name)) return "zh-TW-HsiaoChenNeural";
  if (/曉曉|晓晓|xiaoxiao/i.test(name)) return "zh-CN-XiaoxiaoNeural";
  if (/雲哲|云哲|yunjhe/i.test(name)) return "zh-TW-YunJheNeural";
  if (/雲健|云健|yunjian/i.test(name)) return "zh-CN-YunjianNeural";
  const voice = (ttsState.voices || []).find((v) => v.name === name);
  const gender = voice ? inferVoiceGender(voice.name) : ttsState.gender;
  return gender === "male" ? "zh-TW-YunJheNeural" : "zh-TW-HsiaoChenNeural";
}

function clearDharmaMp3Prefetch() {
  _dharmaMp3Prefetch.clear();
  for (const u of _dharmaMp3Urls) {
    try { URL.revokeObjectURL(u); } catch {}
  }
  _dharmaMp3Urls.clear();
}

// 鎖屏資訊（沿用經文朗讀樣式，進度改法義段進度）
function updateDharmaMediaSession(playbackState, segIdx = 0, segTotal = 0) {
  if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
  try {
    navigator.mediaSession.playbackState = playbackState;
    if (playbackState === "none") return;
    if (typeof bindTtsMediaSessionHandlers === "function") bindTtsMediaSessionHandlers();
    if (typeof MediaMetadata === "undefined") return;
    const sutraTitle = normalizeDisplayGlyphs(state.bundle?.sutra?.sutra_title || state.currentSutraId || "佛經朗讀");
    const juan = state.currentFascicle ? `卷第 ${state.currentFascicle}` : "";
    const artist = [juan, segTotal ? `法義第 ${segIdx + 1}/${segTotal} 段` : "法義解析"].filter(Boolean).join(" · ");
    let artwork = [];
    if (typeof getArtworkWithPingPong === "function") {
      const artworkUrl = getArtworkWithPingPong([], { highlightRow: -1, staticTitle: sutraTitle });
      if (artworkUrl) artwork = [{ src: artworkUrl, sizes: `${ARTWORK_W}x${ARTWORK_H}`, type: "image/jpeg" }];
    }
    navigator.mediaSession.metadata = new MediaMetadata({
      title: `${sutraTitle}・法義解析`,
      artist,
      album: "",
      artwork,
    });
  } catch {}
}

function pauseDharmaMp3() {
  if (!ttsState.dharmaPlaying || _dharmaMp3Paused) return;
  _dharmaMp3Paused = true;
  if (ttsState.dharmaMode === "cloud_mp3" && _cloudTtsAudio) {
    try { _cloudTtsAudio.pause(); } catch {}
  } else if ("speechSynthesis" in window) {
    try { window.speechSynthesis.pause(); } catch {}
  }
  updateDharmaMediaSession("paused", ttsState.dharmaSegIdx || 0, ttsState.dharmaSegTotal || 0);
}

function resumeDharmaMp3() {
  if (!ttsState.dharmaPlaying || !_dharmaMp3Paused) return;
  _dharmaMp3Paused = false;
  if (ttsState.dharmaMode === "cloud_mp3" && _cloudTtsAudio) {
    try { _cloudTtsAudio.play().catch(() => {}); } catch {}
  } else if ("speechSynthesis" in window) {
    try { window.speechSynthesis.resume(); } catch {}
  }
  updateDharmaMediaSession("playing", ttsState.dharmaSegIdx || 0, ttsState.dharmaSegTotal || 0);
}

async function speakDharmaAnalysis(sentenceId) {
  const entry = state.bundle?.translations?.[sentenceId];
  const activeVer =
    entry?.versions?.find((v) => v.version_id === entry.active_version_id && !isAiV1Version(v)) ||
    [...(entry?.versions || [])].filter((v) => !isAiV1Version(v)).sort((a, b) => builtinVersionRank(b) - builtinVersionRank(a))[0] ||
    entry?.versions?.[(entry?.versions?.length || 1) - 1] ||
    {};
  const text = String(activeVer.content?.dharma_analysis || "").trim();
  if (!text) return;
  // 與經文朗讀互斥：先停經文佇列（stopSutraTts 會連帶 stopDharmaTts，故在其後才建立法義朗讀狀態）
  stopSutraTts();
  // Ver2.22：stopSutraTts 會 cancel 語音佇列，解鎖須在其後、且仍在本函式同步前綴（tap 堆疊內）執行
  unlockSpeechSynthesis();
  // Ver2.23：法義段改走 MP3，<audio> 亦須在 tap 堆疊內同步解鎖（同經文 MP3 路徑）
  unlockCloudTtsAudio();
  const runId = (ttsState.dharmaRunId = (ttsState.dharmaRunId || 0) + 1);
  const isCurrent = () => runId === ttsState.dharmaRunId && ttsState.dharmaPlaying;
  ttsState.dharmaPlaying = true;
  ttsState.dharmaSentenceId = sentenceId;
  updateDharmaTtsBtn();
  const finish = () => {
    if (runId !== ttsState.dharmaRunId) return;
    ttsState.dharmaPlaying = false;
    ttsState.dharmaSentenceId = null;
    ttsState.dharmaMode = null;
    _dharmaMp3Paused = false;
    clearDharmaMp3Prefetch();
    updateDharmaMediaSession("none");
    updateDharmaTtsBtn();
  };
  const rate = parseFloat(els.ttsRateSelect?.value || "1.0") || 1.0;
  // Ver2.21 差異 (c)：分段上限自適應 ≤13 秒/段（2.17 為固定 150 字，長法義逾 iOS 截停必卡）
  const chunks = splitTextForTts(normalizeSutraPronunciation(text), dharmaSegmentMaxChars(rate));
  // 本機 TTS 單段送出（Ver2.17 骨架：逐段 await onend，與經文朗讀同構的單純迴圈；
  // 法義段 TTS 回退與原文段 TTS 路徑共用）
  const selectedName = els.ttsVoiceSelect?.value || "";
  const voice = ttsState.voices.find((v) => v.name === selectedName) || ttsState.voices[0] || null;
  // Ver2.22：單段送出含 start 驗證——speak 後 2 秒內無 start 且非 speaking 視為被 iOS 靜默丟棄，
  // cancel 後重送一次；重送仍未啟動即失敗（友善錯誤），不得靜默跑完。watchdog 推進加啟動證明
  // 門檻：該段曾收到 start（或 speaking 曾為 true）且引擎已停下才算完成，從未啟動者走重送路徑
  const speakOneChunk = (chunk) => new Promise((resolve, reject) => {
      let settled = false;
      let attempt = 0;
      let started = false;
      let startTimer = null;
      let startPoll = null;
      let wd = null;
      let recheck = null;
      const clearTimers = () => {
        if (startTimer) clearTimeout(startTimer);
        if (startPoll) clearInterval(startPoll);
        if (wd) clearTimeout(wd);
        if (recheck) clearInterval(recheck);
      };
      const settle = (fn) => {
        if (settled) return;
        settled = true;
        clearTimers();
        fn();
      };
      const send = () => {
        attempt += 1;
        const myAttempt = attempt;
        started = false;
        const utter = new SpeechSynthesisUtterance(chunk);
        utter.rate = rate;
        utter.volume = 1.0;
        utter.pitch = 1.0;
        if (voice) {
          utter.voice = voice;
          utter.lang = voice.lang || "zh-TW";
        } else {
          utter.lang = "zh-TW";
        }
        ttsState.currentUtter = utter;
        utter.onstart = () => { started = true; };
        utter.onend = () => { if (myAttempt === attempt) settle(resolve); };
        utter.onerror = (ev) => {
          if (myAttempt !== attempt) return;
          if (ev?.error === "interrupted" || ev?.error === "canceled") settle(resolve);
          else settle(() => reject(new Error(ev?.error || "語音合成失敗")));
        };
        startPoll = setInterval(() => {
          if (window.speechSynthesis.speaking) started = true;
        }, 250);
        startTimer = setTimeout(() => {
          if (settled || started) return;
          if (attempt < 2) {
            try { window.speechSynthesis.cancel(); } catch {}
            clearTimers();
            send();
          } else {
            settle(() => reject(new Error("語音合成未啟動")));
          }
        }, DHARMA_TTS_START_TIMEOUT_MS);
        // Ver2.21 極簡 watchdog＋Ver2.22 啟動證明門檻：段逾時（估時＋8 秒）且已啟動且非 speaking
        // 才推進；speaking 中則每秒複查，引擎停下即推進
        wd = setTimeout(() => {
          recheck = setInterval(() => {
            if (started && !window.speechSynthesis.speaking) settle(resolve);
          }, 1000);
        }, estimateDharmaSegmentMs(chunk, rate));
        window.speechSynthesis.speak(utter);
      };
      send();
  });
  const speakChunksWithTts = async (ttsChunks) => {
    if (!("speechSynthesis" in window)) throw new Error("此瀏覽器不支援語音合成");
    for (const chunk of ttsChunks) {
      if (!isCurrent()) return;
      await speakOneChunk(chunk);
    }
  };
  // Ver2.23：法義段 MP3 管線——逐段取檔（單段逾時 10 秒）、播放中預取下兩段、ended 推進；
  // 取檔/播放失敗該段退回 TTS（speakOneChunk 保留 2.22 start 驗證），全段失敗才拋錯走友善訊息。
  // 語速以 playbackRate 套用（preservesPitch），取檔以 1.0x 合成。
  const dharmaMp3Endpoint = getActiveTtsMp3Endpoint();
  const dharmaMp3VoiceId = getDharmaMp3VoiceId();
  const fetchDharmaMp3Chunk = (ci) => {
    if (!dharmaMp3Endpoint || ci < 0 || ci >= chunks.length) return Promise.resolve(null);
    if (_dharmaMp3Prefetch.has(ci)) return _dharmaMp3Prefetch.get(ci);
    const p = (async () => {
      try {
        const blob = await Promise.race([
          fetchMp3BlobFromEndpoint(dharmaMp3Endpoint, chunks[ci], dharmaMp3VoiceId, 1.0),
          new Promise((_, reject) => setTimeout(() => reject(new Error("MP3 取檔逾時")), DHARMA_MP3_FETCH_TIMEOUT_MS)),
        ]);
        if (!isCurrent()) return null;
        const url = URL.createObjectURL(blob);
        _dharmaMp3Urls.add(url);
        return url;
      } catch {
        return null;
      }
    })();
    _dharmaMp3Prefetch.set(ci, p);
    return p;
  };
  const playDharmaMp3Chunk = (url) => new Promise((resolve, reject) => {
    const audio = getCloudTtsAudio();
    _dharmaMp3Waiter = () => resolve();
    audio.onended = () => { _dharmaMp3Waiter = null; resolve(); };
    audio.onerror = () => { _dharmaMp3Waiter = null; reject(new Error("MP3 播放失敗")); };
    audio.loop = false;
    audio.src = url;
    audio.playbackRate = rate;
    try { audio.preservesPitch = true; } catch {}
    try { audio.webkitPreservesPitch = true; } catch {}
    audio.play().catch((err) => { _dharmaMp3Waiter = null; reject(err); });
  });
  const speakDharmaChunksWithMp3 = async () => {
    ttsState.dharmaSegTotal = chunks.length;
    let spokenAny = false;
    let wakeHintTimer = setTimeout(() => {
      if (isCurrent()) showCbetaToast("⏳ 正在喚醒雲端鎖屏 MP3 語音服務（首次約 10～20 秒，喚醒後即秒播）...", 8);
    }, 2500);
    try {
      for (let ci = 0; ci < chunks.length; ci++) {
        if (!isCurrent()) return;
        ttsState.dharmaSegIdx = ci;
        fetchDharmaMp3Chunk(ci + 1);
        fetchDharmaMp3Chunk(ci + 2);
        let url = await fetchDharmaMp3Chunk(ci);
        if (!isCurrent()) return;
        if (!url) {
          // 預取逾時/失敗（冷啟動）重取一次，仍失敗才退回 TTS
          _dharmaMp3Prefetch.delete(ci);
          url = await fetchDharmaMp3Chunk(ci);
          if (!isCurrent()) return;
        }
        if (wakeHintTimer) { clearTimeout(wakeHintTimer); wakeHintTimer = null; }
        if (url) {
          ttsState.dharmaMode = "cloud_mp3";
          updateDharmaMediaSession("playing", ci, chunks.length);
          try {
            await playDharmaMp3Chunk(url);
            if (!isCurrent()) return;
            spokenAny = true;
            _dharmaMp3Prefetch.delete(ci);
            if (_dharmaMp3Urls.has(url)) { URL.revokeObjectURL(url); _dharmaMp3Urls.delete(url); }
            continue;
          } catch {
            if (!isCurrent()) return;
            // MP3 播放失敗退回 TTS 唸本段
          }
        }
        ttsState.dharmaMode = "speech";
        updateDharmaMediaSession("playing", ci, chunks.length);
        try {
          await speakOneChunk(chunks[ci]);
          spokenAny = true;
        } catch {
          if (!isCurrent()) return;
          // 本段 MP3 與 TTS 皆失敗：續唸下一段，全段失敗才友善錯誤
        }
      }
    } finally {
      if (wakeHintTimer) clearTimeout(wakeHintTimer);
    }
    if (!spokenAny) throw new Error("法義段全段失敗");
  };
  try {
    // Ver2.21 差異 (a)：先唸當句經文原文，再唸法義解析全文（使用者 2026-12-18 13:47 定案；2.17 為法義先行）
    const sourceText = String(findSentenceText(sentenceId) || "").trim();
    // Ver2.23：經文段播放期間預取法義 MP3 前兩段，法義段起播零等待
    fetchDharmaMp3Chunk(0);
    fetchDharmaMp3Chunk(1);
    if (sourceText) {
      const speakSourceWithTts = () =>
        speakChunksWithTts(splitTextForTts(normalizeSutraPronunciation(sourceText), dharmaSegmentMaxChars(rate)));
      if (getSelectedCloudVoiceId() && getActiveTtsMp3Endpoint()) {
        try {
          ttsState.dharmaMode = "cloud_mp3";
          const endpoint = getActiveTtsMp3Endpoint();
          const voiceId = getSelectedCloudVoiceId();
          unlockCloudTtsAudio();
          const blob = await fetchMp3BlobFromEndpoint(endpoint, normalizeSutraPronunciation(sourceText), voiceId, rate);
          if (!isCurrent()) return;
          const url = URL.createObjectURL(blob);
          const audio = getCloudTtsAudio();
          try {
            await new Promise((resolve, reject) => {
              audio.onended = () => resolve();
              audio.onerror = () => reject(new Error("MP3 播放失敗"));
              audio.src = url;
              audio.play().catch(reject);
            });
          } finally {
            URL.revokeObjectURL(url);
          }
        } catch (mp3Err) {
          // MP3 段失敗（iOS NotAllowedError 拒播、取檔失敗等）自動退回 TTS 唸原文，不跳錯誤訊息
          if (!isCurrent()) return;
          ttsState.dharmaMode = "speech";
          await speakSourceWithTts();
        }
      } else {
        await speakSourceWithTts();
      }
    }
    if (!isCurrent()) return;
    // 第二段：法義解析全文（Ver2.23 MP3 優先逐段播放，單段失敗退回 TTS；無端點時純 TTS）
    if (dharmaMp3Endpoint) {
      await speakDharmaChunksWithMp3();
    } else {
      ttsState.dharmaMode = "speech";
      await speakChunksWithTts(chunks);
    }
    if (!isCurrent()) return;
    finish();
  } catch (err) {
    if (isCurrent()) {
      finish();
      // 友善文案：不露出英文原始錯誤（如 iOS NotAllowedError 原文）
      showCbetaToast("⚠️ 法義解析朗讀失敗，請再試一次。", 5);
    }
  }
}

// ---------- 手機版 RWD 抽屜與分頁切換 ----------
const mobileUiState = {
  tab: "sutra", // "sutra" | "ai" | "comm"
  sentenceBarDismissedId: null,
};

function isMobileViewport() {
  return window.matchMedia && window.matchMedia("(max-width: 900px)").matches;
}

function toggleMobileDrawer(open) {
  const next = typeof open === "boolean" ? open : !document.body.classList.contains("mobile-drawer-open");
  // Ver1.75：抽屜（遮罩＋側欄）住在 #appShell 內，首頁/進階頁時 appShell 被 display:none，
  // 連 position:fixed 的抽屜也一併消失（首頁開目錄抽屜無反應的根因）。
  // 開抽屜時若 appShell 被隱藏，先把抽屜節點搬到 body 讓它浮在首頁之上；
  // 關閉後（等滑出動畫結束）再搬回 appShell 原位，桌面版面不受影響。
  if (next) {
    const shell = document.getElementById("appShell");
    if (shell && shell.style.display === "none") {
      relocateDrawerToBody();
      // Ver2.18：底層非讀經頁（首頁/進階頁）時以純覆蓋層開啟目錄，底層 view 與捲動位置不動
      document.body.classList.add("catalog-overlay-open");
    }
  }
  document.body.classList.toggle("mobile-drawer-open", next);
  if (!next) document.body.classList.remove("catalog-overlay-open");
  if (!next && drawerRelocated) {
    setTimeout(() => {
      if (!document.body.classList.contains("mobile-drawer-open")) restoreDrawerToShell();
    }, 260);
  }
}

let drawerRelocated = false;

function relocateDrawerToBody() {
  const backdrop = els.mobileDrawerBackdrop;
  const sidebar = document.getElementById("sidebar");
  if (!backdrop || !sidebar) return;
  if (backdrop.parentElement !== document.body) document.body.appendChild(backdrop);
  if (sidebar.parentElement !== document.body) document.body.appendChild(sidebar);
  drawerRelocated = true;
}

function restoreDrawerToShell() {
  if (!drawerRelocated) return;
  const shell = document.getElementById("appShell");
  const backdrop = els.mobileDrawerBackdrop;
  const sidebar = document.getElementById("sidebar");
  if (!shell || !backdrop || !sidebar) return;
  const main = document.getElementById("mainArea");
  shell.insertBefore(backdrop, main);
  shell.insertBefore(sidebar, main);
  drawerRelocated = false;
}

function setMobileTab(tab) {
  const valid = tab === "ai" || tab === "comm" ? tab : "sutra";
  // Ver2.310：供 AI翻譯切換診斷框對照——證明切換程式有被呼叫到
  window.__lastMobileTab = { tab: valid, t: new Date().toLocaleTimeString("zh-TW", { hour12: false }) };
  mobileUiState.tab = valid;
  document.body.classList.remove("mobile-tab-sutra", "mobile-tab-ai", "mobile-tab-comm");
  document.body.classList.add(`mobile-tab-${valid}`);
  els.mobileBottomNav?.querySelectorAll("[data-mobile-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mobileTab === valid);
  });
  if (valid === "comm" && state.commAlignedIdx !== null) {
    setTimeout(() => {
      const targetEl = els.commFullBody?.querySelector(`[data-comm-index="${state.commAlignedIdx}"]`);
      targetEl?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  }
  updateMobileSentenceBar();
}

function updateMobileSentenceBar() {
  // 同步手機底部導覽列「AI 翻譯」分頁的呼吸閃爍狀態（不論目前停在哪個分頁）
  const anyTranslating = state.translatingSet.size > 0 || batchTranslateState.running;
  const aiTabBtn = els.mobileBottomNav?.querySelector('[data-mobile-tab="ai"]');
  if (aiTabBtn) {
    aiTabBtn.classList.toggle("is-translating", anyTranslating);
  }

  if (els.mobileBatchTranslateBtn) {
    if (batchTranslateState.running) {
      els.mobileBatchTranslateBtn.innerHTML = UICO.stop + `停止 ${batchTranslateState.done}/${batchTranslateState.total}`;
      els.mobileBatchTranslateBtn.classList.add("is-translating");
    } else {
      els.mobileBatchTranslateBtn.innerHTML = UICO.refresh + "連續譯經";
      els.mobileBatchTranslateBtn.classList.remove("is-translating");
    }
  }

  if (!els.mobileSentenceBar) return;
  const sid = state.lockedSentenceId || state.activeSentenceId;
  if (!isMobileViewport() || mobileUiState.tab !== "sutra" || !sid || mobileUiState.sentenceBarDismissedId === sid) {
    els.mobileSentenceBar.style.display = "none";
    return;
  }
  const txt = findSentenceText(sid);
  if (!txt) {
    els.mobileSentenceBar.style.display = "none";
    return;
  }
  els.mobileSentencePreview.innerHTML = buildDisplayGlyphHtml(txt);
  const isTranslating = state.translatingSet.has(sid);
  const hasTrans = Boolean(state.bundle?.translations?.[sid]);
  if (els.mobileGoAiBtn) {
    els.mobileGoAiBtn.innerHTML = isTranslating
      ? "翻譯中…"
      : hasTrans
        ? UICO.sparkle + "譯文就緒"
        : UICO.sparkle + "AI 翻譯";
    els.mobileGoAiBtn.classList.toggle("is-translating", isTranslating);
  }
  els.mobileSentenceBar.style.display = "flex";
}

function initMobileUi() {
  els.mobileNavMenuBtn?.addEventListener("click", () => toggleMobileDrawer(true));
  els.mobileSidebarCloseBtn?.addEventListener("click", () => toggleMobileDrawer(false));
  els.mobileDrawerBackdrop?.addEventListener("click", () => toggleMobileDrawer(false));

  const mobileSearchTriggerBtn = document.getElementById("mobileSearchTriggerBtn");
  const mobileSearchInput = document.getElementById("mobileSearchInput");
  const mobileSearchClearBtn = document.getElementById("mobileSearchClearBtn");
  const mobileInTextBar = document.getElementById("mobileInTextSearchBar");
  const mobileInTextInput = document.getElementById("mobileInTextSearchInput");
  const mobileInTextCount = document.getElementById("mobileInTextCount");
  const mobileInTextPrevBtn = document.getElementById("mobileInTextPrevBtn");
  const mobileInTextNextBtn = document.getElementById("mobileInTextNextBtn");
  const mobileInTextCloseBtn = document.getElementById("mobileInTextCloseBtn");

  // 框 1：目錄抽屜內搜尋（只搜佛經目錄：部別、經名、經號）
  if (mobileSearchInput) {
    mobileSearchInput.addEventListener("input", () => {
      const q = mobileSearchInput.value.trim();
      if (mobileSearchClearBtn) mobileSearchClearBtn.style.display = q ? "inline-block" : "none";
      renderCatalogTree(q);
    });
  }

  mobileSearchClearBtn?.addEventListener("click", () => {
    if (mobileSearchInput) mobileSearchInput.value = "";
    mobileSearchClearBtn.style.display = "none";
    renderCatalogTree("");
    mobileSearchInput?.focus();
  });

  // 框 2：頂部 🔍 本卷內文搜尋（只搜本卷經文＋上下筆跳轉）
  let inTextHits = [];
  let inTextIdx = -1;

  function focusInTextHit(idx) {
    document.querySelectorAll(".sentence.search-hit-current").forEach((el) => el.classList.remove("search-hit-current"));
    if (!inTextHits.length) {
      if (mobileInTextCount) mobileInTextCount.textContent = mobileInTextInput?.value.trim() ? "0/0" : "";
      return;
    }
    inTextIdx = ((idx % inTextHits.length) + inTextHits.length) % inTextHits.length;
    const target = inTextHits[inTextIdx];
    target.classList.add("search-hit-current");
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    if (mobileInTextCount) mobileInTextCount.textContent = `${inTextIdx + 1}/${inTextHits.length}`;
  }

  function runMobileInTextSearch() {
    const q = (mobileInTextInput?.value || "").trim();
    highlightSearchInSutra(q);
    inTextHits = q ? Array.from(document.querySelectorAll(".sentence.search-hit")) : [];
    inTextIdx = -1;
    focusInTextHit(0);
  }

  function closeMobileInTextSearch() {
    if (mobileInTextBar) mobileInTextBar.style.display = "none";
    if (mobileInTextInput) mobileInTextInput.value = "";
    if (mobileInTextCount) mobileInTextCount.textContent = "";
    inTextHits = [];
    inTextIdx = -1;
    highlightSearchInSutra("");
    document.querySelectorAll(".sentence.search-hit-current").forEach((el) => el.classList.remove("search-hit-current"));
    // Ver2.15：關閉搜尋列即失效進行中的全經搜尋（generation token）
    state.mobileSutraSearchToken = (state.mobileSutraSearchToken || 0) + 1;
    if (mobileSutraSearchTimer) {
      clearTimeout(mobileSutraSearchTimer);
      mobileSutraSearchTimer = null;
    }
    hideMobileSutraSearchResults();
  }

  // ---------- Ver2.15：搜尋範圍切換（本卷／全經） ----------
  const mobileSearchScopeFascicleBtn = document.getElementById("mobileSearchScopeFascicle");
  const mobileSearchScopeSutraBtn = document.getElementById("mobileSearchScopeSutra");
  const mobileSutraSearchResults = document.getElementById("mobileSutraSearchResults");
  let mobileSearchScope = "fascicle"; // "fascicle"（本卷）| "sutra"（全經）
  let mobileSutraSearchTimer = null;

  function hideMobileSutraSearchResults() {
    if (mobileSutraSearchResults) {
      mobileSutraSearchResults.style.display = "none";
      mobileSutraSearchResults.innerHTML = "";
    }
  }

  function setMobileSearchScope(scope) {
    mobileSearchScope = scope === "sutra" ? "sutra" : "fascicle";
    const sutraMode = mobileSearchScope === "sutra";
    mobileSearchScopeFascicleBtn?.classList.toggle("is-active", !sutraMode);
    mobileSearchScopeSutraBtn?.classList.toggle("is-active", sutraMode);
    mobileSearchScopeFascicleBtn?.setAttribute("aria-pressed", String(!sutraMode));
    mobileSearchScopeSutraBtn?.setAttribute("aria-pressed", String(sutraMode));
    if (mobileInTextInput) {
      mobileInTextInput.placeholder = sutraMode ? "搜尋全經經文關鍵字..." : "搜尋本卷經文關鍵字...";
    }
    // 全經模式隱藏上下筆鈕（結果清單點擊跳轉取代）；count 改顯示進度/筆數
    if (mobileInTextPrevBtn) mobileInTextPrevBtn.style.display = sutraMode ? "none" : "";
    if (mobileInTextNextBtn) mobileInTextNextBtn.style.display = sutraMode ? "none" : "";
    // 切換範圍即失效進行中的全經搜尋，避免舊結果覆蓋新狀態
    state.mobileSutraSearchToken = (state.mobileSutraSearchToken || 0) + 1;
    if (mobileSutraSearchTimer) {
      clearTimeout(mobileSutraSearchTimer);
      mobileSutraSearchTimer = null;
    }
    hideMobileSutraSearchResults();
    if (sutraMode) {
      highlightSearchInSutra("");
      inTextHits = [];
      inTextIdx = -1;
      document.querySelectorAll(".sentence.search-hit-current").forEach((el) => el.classList.remove("search-hit-current"));
      if (mobileInTextCount) mobileInTextCount.textContent = "";
      if ((mobileInTextInput?.value || "").trim()) scheduleMobileSutraSearch(0);
    } else {
      runMobileInTextSearch();
    }
    mobileInTextInput?.focus();
  }

  mobileSearchScopeFascicleBtn?.addEventListener("click", () => setMobileSearchScope("fascicle"));
  mobileSearchScopeSutraBtn?.addEventListener("click", () => setMobileSearchScope("sutra"));

  function scheduleMobileSutraSearch(delay = 300) {
    if (mobileSutraSearchTimer) clearTimeout(mobileSutraSearchTimer);
    mobileSutraSearchTimer = setTimeout(() => {
      mobileSutraSearchTimer = null;
      runMobileSutraSearch();
    }, delay);
  }

  // 逐卷取經文段落：當前卷用現有 bundle；其他卷 Tier1 靜態 bundle → Tier2 IndexedDB 快取 → Tier3 CBETA 下載（成功存快取）
  async function getFascicleParagraphsForSearch(sutraId, fascicle) {
    if (sutraId === state.currentSutraId && fascicle === state.currentFascicle && state.bundle?.sutra?.paragraphs) {
      return state.bundle.sutra.paragraphs;
    }
    if (!getHiddenPreloadedSet().has(sutraId)) {
      try {
        const res = await fetch(`./data/bundles/${sutraId}_${fascicle}.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" });
        if (res.ok) {
          const bundle = await res.json();
          if (bundle?.sutra?.paragraphs) return bundle.sutra.paragraphs;
        }
      } catch {}
    }
    try {
      const cachedSutra = await dbHelper.getCustomFascicle(sutraId, fascicle);
      if (cachedSutra && Number(cachedSutra.parser_version || 1) >= 3 && cachedSutra.paragraphs) {
        return cachedSutra.paragraphs;
      }
    } catch {}
    const fetchedSutra = await fetchSutraFascicleFromGitHubClient(sutraId, fascicle);
    await dbHelper.saveCustomFascicle(sutraId, fascicle, fetchedSutra).catch(() => {});
    return fetchedSutra.paragraphs || [];
  }

  // 命中片段：以正規化字形文字置中截取約 60 字，關鍵字以 <mark> 標示（先跳脫 HTML 再組裝）
  function buildSutraSearchSnippetHtml(text, query, queryNorm) {
    const normText = normalizeDisplayGlyphs(text);
    let idx = queryNorm ? normText.indexOf(queryNorm) : -1;
    let dispText = normText;
    let dispQuery = queryNorm;
    if (idx < 0) {
      idx = text.indexOf(query);
      dispText = text;
      dispQuery = query;
    }
    if (idx < 0) return escapeHtml(dispText.slice(0, 60));
    const half = 28;
    const start = Math.max(0, idx - half);
    const end = Math.min(dispText.length, idx + dispQuery.length + half);
    const before = (start > 0 ? "…" : "") + dispText.slice(start, idx);
    const hit = dispText.slice(idx, idx + dispQuery.length);
    const after = dispText.slice(idx + dispQuery.length, end) + (end < dispText.length ? "…" : "");
    return `${escapeHtml(before)}<mark>${escapeHtml(hit)}</mark>${escapeHtml(after)}`;
  }

  function renderMobileSutraSearchResults(query, results, failedFascicles) {
    if (!mobileSutraSearchResults) return;
    const queryNorm = normalizeDisplayGlyphs(query);
    let html = `<div class="mobile-sutra-search-head">全經搜尋「${escapeHtml(query)}」・共 ${results.length} 筆${results.length > 200 ? "（僅顯示前 200 筆）" : ""}</div>`;
    if (failedFascicles.length) {
      html += `<div class="mobile-sutra-search-failed">第 ${failedFascicles.join("、")} 卷載入失敗，未納入搜尋</div>`;
    }
    if (!results.length) {
      html += `<div class="mobile-sutra-search-empty">全經查無「${escapeHtml(query)}」</div>`;
    } else {
      for (const r of results.slice(0, 200)) {
        html += `<button type="button" class="mobile-sutra-search-item" data-fascicle="${r.fascicle}" data-sentence-id="${escapeHtml(r.sentence_id)}"><span class="mobile-sutra-search-meta">卷 ${r.fascicle}・第 ${r.para_index} 段</span><span class="mobile-sutra-search-snippet">${buildSutraSearchSnippetHtml(r.text, query, queryNorm)}</span></button>`;
      }
    }
    mobileSutraSearchResults.innerHTML = html;
    mobileSutraSearchResults.style.display = "block";
    mobileSutraSearchResults.scrollTop = 0;
  }

  async function runMobileSutraSearch() {
    const query = (mobileInTextInput?.value || "").trim();
    if (!query) {
      state.mobileSutraSearchToken = (state.mobileSutraSearchToken || 0) + 1;
      hideMobileSutraSearchResults();
      if (mobileInTextCount) mobileInTextCount.textContent = "";
      return;
    }
    const token = (state.mobileSutraSearchToken = (state.mobileSutraSearchToken || 0) + 1);
    const sutraId = state.currentSutraId;
    const totalFascicles = Number(state.bundle?.fascicle_count || 1);
    const queryNorm = normalizeDisplayGlyphs(query);
    const results = [];
    const failedFascicles = [];
    const isStale = () => token !== state.mobileSutraSearchToken || sutraId !== state.currentSutraId || mobileSearchScope !== "sutra";
    if (mobileSutraSearchResults) {
      mobileSutraSearchResults.innerHTML = `<div class="mobile-sutra-search-head">全經搜尋「${escapeHtml(query)}」・搜尋中…第 1/${totalFascicles} 卷</div>`;
      mobileSutraSearchResults.style.display = "block";
    }
    for (let f = 1; f <= totalFascicles; f++) {
      if (isStale()) return;
      if (mobileInTextCount) mobileInTextCount.textContent = `${f}/${totalFascicles}卷`;
      if (mobileSutraSearchResults) {
        const head = mobileSutraSearchResults.querySelector(".mobile-sutra-search-head");
        if (head) head.textContent = `全經搜尋「${query}」・搜尋中…第 ${f}/${totalFascicles} 卷`;
      }
      let paragraphs = null;
      try {
        paragraphs = await getFascicleParagraphsForSearch(sutraId, f);
      } catch {
        failedFascicles.push(f);
      }
      if (isStale()) return;
      if (paragraphs) {
        for (const p of paragraphs) {
          for (const s of p.sentences || []) {
            if (!s.text) continue;
            if (s.text.includes(query) || (queryNorm && normalizeDisplayGlyphs(s.text).includes(queryNorm))) {
              results.push({ fascicle: f, para_index: p.index, sentence_id: s.sentence_id, text: s.text });
            }
          }
        }
      }
      // 讓出主執行緒更新進度，避免長卷搜尋卡住畫面
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
    if (isStale()) return;
    if (mobileInTextCount) mobileInTextCount.textContent = `${results.length}筆`;
    renderMobileSutraSearchResults(query, results, failedFascicles);
  }

  mobileSutraSearchResults?.addEventListener("click", (e) => {
    const btn = e.target.closest?.(".mobile-sutra-search-item");
    if (!btn) return;
    const fascicle = Number(btn.dataset.fascicle);
    const sentenceId = btn.dataset.sentenceId || null;
    closeMobileInTextSearch();
    jumpToSearchResult(state.currentSutraId, fascicle, sentenceId);
  });

  const mobileSettingsBtn = document.getElementById("mobileSettingsBtn");
  const modalProviderSelect = document.getElementById("modalProviderSelect");
  mobileSettingsBtn?.addEventListener("click", () => {
    const p = els.providerSelect?.value;
    openByokModal(p === "nvidia" || p === "groq" ? p : "gemini");
  });
  modalProviderSelect?.addEventListener("change", () => {
    if (els.providerSelect) {
      els.providerSelect.value = modalProviderSelect.value;
      els.providerSelect.dispatchEvent(new Event("change"));
    }
    if (["nvidia", "gemini", "groq"].includes(modalProviderSelect.value)) {
      switchApiModalTab(modalProviderSelect.value);
    }
  });

  mobileSearchTriggerBtn?.addEventListener("click", () => {
    if (!mobileInTextBar) return;
    const isOpen = mobileInTextBar.style.display !== "none";
    if (isOpen) {
      closeMobileInTextSearch();
    } else {
      toggleMobileDrawer(false);
      setMobileTab("sutra");
      mobileInTextBar.style.display = "flex";
      setTimeout(() => mobileInTextInput?.focus(), 60);
    }
  });

  mobileInTextInput?.addEventListener("input", () => {
    // Ver2.15：依搜尋範圍分流（本卷維持原行為；全經 debounce 300ms）
    if (mobileSearchScope === "sutra") {
      state.mobileSutraSearchToken = (state.mobileSutraSearchToken || 0) + 1;
      scheduleMobileSutraSearch(300);
    } else {
      runMobileInTextSearch();
    }
  });
  mobileInTextInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (mobileSearchScope === "sutra") {
        if (mobileSutraSearchTimer) {
          clearTimeout(mobileSutraSearchTimer);
          mobileSutraSearchTimer = null;
        }
        runMobileSutraSearch();
      } else if (inTextHits.length) {
        focusInTextHit(inTextIdx + 1);
      }
    }
  });
  mobileInTextPrevBtn?.addEventListener("click", () => focusInTextHit(inTextIdx - 1));
  mobileInTextNextBtn?.addEventListener("click", () => focusInTextHit(inTextIdx + 1));
  mobileInTextCloseBtn?.addEventListener("click", closeMobileInTextSearch);

  els.mobileBottomNav?.querySelectorAll("[data-mobile-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleMobileDrawer(false);
      setMobileTab(btn.dataset.mobileTab);
    });
  });

  els.mobileGoAiBtn?.addEventListener("click", () => setMobileTab("ai"));
  els.mobileBatchTranslateBtn?.addEventListener("click", () => {
    if (batchTranslateState.running) {
      stopBatchTranslate(false);
    } else {
      openBatchTranslateModal();
    }
  });
  els.desktopBatchTranslateBtn?.addEventListener("click", () => {
    if (batchTranslateState.running) {
      stopBatchTranslate(false);
    } else {
      openBatchTranslateModal();
    }
  });
  els.batchTranslateSkipBtn?.addEventListener("click", () => skipCurrentBatchSentence());
  els.batchTranslateStopBtn?.addEventListener("click", () => stopBatchTranslate(false));
  els.closeBatchModalBtn?.addEventListener("click", closeBatchTranslateModal);
  els.batchCancelBtn?.addEventListener("click", closeBatchTranslateModal);
  els.batchTranslateModal?.addEventListener("click", (e) => {
    if (e.target === els.batchTranslateModal) closeBatchTranslateModal();
  });
  els.batchStartSkipBtn?.addEventListener("click", () => {
    closeBatchTranslateModal();
    startBatchTranslate("skip");
  });
  els.batchStartRetranslateBtn?.addEventListener("click", () => {
    closeBatchTranslateModal();
    startBatchTranslate("retranslate");
  });
  els.batchModalGroupModeSelect?.addEventListener("change", () => {
    setTranslateGroupMode(els.batchModalGroupModeSelect.value);
    refreshBatchTranslateModalInfo();
  });
  els.mobileGoCommBtn?.addEventListener("click", () => setMobileTab("comm"));
  els.mobileSentenceCloseBtn?.addEventListener("click", () => {
    mobileUiState.sentenceBarDismissedId = state.lockedSentenceId || state.activeSentenceId;
    if (els.mobileSentenceBar) els.mobileSentenceBar.style.display = "none";
  });

  window.addEventListener("resize", () => {
    if (!isMobileViewport()) {
      toggleMobileDrawer(false);
      if (els.mobileSentenceBar) els.mobileSentenceBar.style.display = "none";
    } else {
      updateMobileSentenceBar();
    }
  });
  // Ver2.310：供 AI翻譯切換診斷框對照——證明手機按鈕接線有跑完
  window.__mobileUiBound = true;
}

// ==================== 經文注音顯示（三段切換：關 / 難字與破音 / 全字） ====================
const BOPOMOFO_MODE_KEY = "buddhasutra_bopomofo_mode";
const bopomofoState = {
  mode: safeLocalGet(BOPOMOFO_MODE_KEY) || "off", // "off" | "rare" | "all"
  dict: null, // { chars, phrases, rareSet, sortedPhrases }
  loadingPromise: null,
};

function updateBopomofoButtonUi() {
  const btn = els.bopomofoToggleBtn;
  if (!btn) return;
  const labelMap = { off: "注:關", rare: "注:難", all: "注:全" };
  btn.textContent = labelMap[bopomofoState.mode] || "注:關";
  const prefBopoSel = document.getElementById("prefBopomofoSelect");
  if (prefBopoSel) prefBopoSel.value = bopomofoState.mode;
  btn.classList.toggle("active", bopomofoState.mode !== "off");
  els.sutraContent?.classList.toggle("bopomofo-on", bopomofoState.mode !== "off");
}

function rebuildBopomofoPhraseIndex() {
  if (!bopomofoState.dict) return;
  const merged = { ...(bopomofoState.dict.rawPhrases || {}) };
  const charsMap = bopomofoState.dict.chars || {};

  const toBopos = (src, read) => {
    const sArr = Array.from(src);
    const rArr = Array.from(read);
    if (sArr.length !== rArr.length) return null;
    const bopos = rArr.map((c, idx) => {
      if (sArr[idx] === "耨") return "ㄋㄡˋ";
      if (c === "啊") return "ㄚ";
      return charsMap[c] || "";
    });
    return bopos.every(Boolean) ? bopos : null;
  };

  // 1. 優先合併 佛經高頻破音詞典-設定.lst 中全部 2 字以上詞組（及「華=花」單字預設），確保畫面注音與語音朗讀 100% 一致
  for (const [src, read] of BUDDHIST_PRONUNCIATION_MAP) {
    if (!src || !read) continue;
    if (Array.from(src).length < 2 && src !== "華") continue;
    const bopos = toBopos(src, read);
    if (bopos) merged[src] = bopos;
  }

  // 2. 合併使用者在「正音」自訂的詞組（最高優先覆寫）
  for (const { src, read } of loadCustomPronunciations()) {
    if (src && read) {
      const bopos = toBopos(src, read);
      if (bopos) merged[src] = bopos;
    }
  }
  bopomofoState.dict.phrases = merged;
  bopomofoState.dict.sortedPhrases = Object.keys(merged).sort((a, b) => b.length - a.length);
}

async function ensureBopomofoDictLoaded() {
  if (bopomofoState.dict) return bopomofoState.dict;
  if (!bopomofoState.loadingPromise) {
    bopomofoState.loadingPromise = fetch(`./data/bopomofo_dict.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        bopomofoState.dict = {
          chars: data.chars || {},
          rawPhrases: data.phrases || {},
          phrases: {},
          sortedPhrases: [],
          rareSet: new Set(Array.from(data.rare || "")),
          polySet: new Set(Array.from(data.poly || "")),
          ttsForceSet: new Set(Array.from(data.tts_force || "")),
          bopoToCommon: data.bopo_to_common || {},
        };
        rebuildBopomofoPhraseIndex();
        return bopomofoState.dict;
      })
      .catch((err) => {
        bopomofoState.loadingPromise = null;
        console.warn("載入注音字典失敗：", err);
        return null;
      });
  }
  return bopomofoState.loadingPromise;
}

function renderZhuyinUnitHtml(ch, bp, isPolyphone = false) {
  const s = String(bp || "").trim();
  if (!s) return escapeHtml(ch);
  const isLight = s.startsWith("˙");
  const last = s[s.length - 1];
  const hasEndTone = !isLight && (last === "ˊ" || last === "ˇ" || last === "ˋ");
  const syms = isLight ? s.slice(1) : hasEndTone ? s.slice(0, -1) : s;
  const tone = hasEndTone ? last : "";
  const symsHtml = Array.from(syms)
    .map((c) => `<span>${escapeHtml(c)}</span>`)
    .join("");
  const lightHtml = isLight ? `<span class="zy-light">˙</span>` : "";
  const toneHtml = tone ? `<span class="zy-tone">${escapeHtml(tone)}</span>` : "";
  const polyCls = isPolyphone ? " polyphone" : "";
  return `<span class="zy-unit${polyCls}"><span class="zy-ch">${escapeHtml(ch)}</span><span class="zy-rt" aria-hidden="true"><span class="zy-syms">${lightHtml}${symsHtml}</span>${toneHtml}</span></span>`;
}

// ==================== g2pW 離線靜態上下文破音表（手機 0 MB 模型零負擔） ====================
const g2pwState = {
  indexSet: null,
  indexPromise: null,
  cache: new Map(), // fascicleKey -> overrides map { hash: { charIdx: bp } }
  activeKey: null,
  activeOverrides: null,
};

function fnv1a32B36(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

function getG2pwSentenceOverrides(text) {
  if (!g2pwState.activeOverrides) return null;
  const key = fnv1a32B36(String(text || "").trim());
  return g2pwState.activeOverrides[key] || null;
}

async function ensureG2pwIndexLoaded() {
  if (g2pwState.indexSet) return g2pwState.indexSet;
  if (!g2pwState.indexPromise) {
    g2pwState.indexPromise = fetch(`./data/g2pw/index.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        g2pwState.indexSet = new Set(Array.isArray(data?.fascicles) ? data.fascicles : []);
        return g2pwState.indexSet;
      })
      .catch(() => {
        g2pwState.indexSet = new Set();
        return g2pwState.indexSet;
      });
  }
  return g2pwState.indexPromise;
}

async function ensureG2pwForFascicle(sutraId, fascicle) {
  const key = `${sutraId}_${Number(fascicle)}`;
  g2pwState.activeKey = key;
  if (g2pwState.cache.has(key)) {
    g2pwState.activeOverrides = g2pwState.cache.get(key);
    return g2pwState.activeOverrides;
  }
  g2pwState.activeOverrides = null;
  const idxSet = await ensureG2pwIndexLoaded();
  if (!idxSet.has(key)) {
    g2pwState.cache.set(key, null);
    return null;
  }
  try {
    const res = await fetch(`./data/g2pw/${encodeURIComponent(key)}.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const ov = data?.o || null;
    g2pwState.cache.set(key, ov);
    if (g2pwState.activeKey === key) {
      g2pwState.activeOverrides = ov;
      if (ov && bopomofoState.mode !== "off" && bopomofoState.dict && state.bundle?.sutra) {
        rerenderSutraPreservingScroll();
      }
    }
    return ov;
  } catch {
    g2pwState.cache.set(key, null);
    return null;
  }
}

function buildBopomofoRubyHtml(text, mode) {
const dict = bopomofoState.dict;
if (!dict || mode === "off") return buildDisplayGlyphHtml(text);

const rawText = String(text || "");
const sentOv = getG2pwSentenceOverrides(rawText);
const chars = Array.from(rawText);
const out = [];
const dispOf = (c) => {
const e = GLYPH_DISPLAY_MAP[c];
return e? e[0]: c;
};
const unitHtml = (c, bp, isPoly) => {
const e = GLYPH_DISPLAY_MAP[c];
const unit = renderZhuyinUnitHtml(dispOf(c), bp, isPoly);
if (e && e[1] >= 2) {
return `<span class="${e[1] === 3? "glyph-unknown": "glyph-sub"}" title="${escapeHtml(glyphEntryTitle(e, c))}">${unit}</span>`;
}
return unit;
};
let i = 0;
while (i < chars.length) {
// 0. CBETA 組字式整段以對應字顯示（經文句中罕見；g2pW 索引以原字位移為準）
let compHandled = false;
for (const [k, v] of GLYPH_COMPOSITION_ENTRIES) {
const kChars = Array.from(k);
if (chars.slice(i, i + kChars.length).join("") === k) {
out.push(glyphEntryHtml(v, k));
i += kChars.length;
compHandled = true;
break;
}
}
if (compHandled) continue;

// 1. 優先比對佛經破音詞組（長詞組優先）
let matchedPhrase = null;
const rem = chars.slice(i, i + 10).join("");
for (const ph of dict.sortedPhrases) {
if (rem.startsWith(ph)) {
matchedPhrase = ph;
break;
}
}
if (matchedPhrase) {
const bopos = dict.phrases[matchedPhrase];
const phChars = Array.from(matchedPhrase);
for (let k = 0; k < phChars.length; k++) {
const ch = phChars[k];
const defaultBp = dict.chars[dispOf(ch)] || dict.chars[ch] || "";
const bp = bopos[k] || defaultBp;
const isPolyChar = Boolean(bp && defaultBp && bp!== defaultBp);
const isRareChar = dict.rareSet.has(ch) || dict.rareSet.has(dispOf(ch));
if (bp && (mode === "all" || isPolyChar || isRareChar)) {
out.push(unitHtml(ch, bp, isPolyChar));
} else {
out.push(buildDisplayGlyphHtml(ch));
}
}
i += phChars.length;
continue;
}

// 2. 單字處理（優先採用本機 g2pW 離線上下文破音覆寫）
const ch = chars[i];
const g2pwBp = sentOv?.[String(i)] || "";
const bp = g2pwBp || dict.chars[dispOf(ch)] || dict.chars[ch];
const isG2pwPoly = Boolean(g2pwBp);
if (bp && (mode === "all" || isG2pwPoly || dict.rareSet.has(ch) || dict.rareSet.has(dispOf(ch)))) {
out.push(unitHtml(ch, bp, isG2pwPoly));
} else {
out.push(buildDisplayGlyphHtml(ch));
}
i += 1;
}
return out.join("");
}

function rerenderSutraPreservingScroll() {
  const prevTop = els.sutraContent ? els.sutraContent.scrollTop : 0;
  renderSutraContent();
  syncSentenceHighlight();
  if (ttsState.speakingSentenceId) {
    const el = document.querySelector(`.sentence[data-sentence-id="${ttsState.speakingSentenceId}"]`);
    if (el) el.classList.add("speaking");
  }
  // Ver1.95：跳轉定位待校正期間，非同步重渲染（注音字典/g2pW/發音詞典）改變版面高度，
  // 保留舊像素 scrollTop 會把目標句推離可視區——改以目標句重新定位。
  if (pendingSentencePositionId && Date.now() < pendingSentencePositionUntil) {
    const pendingId = pendingSentencePositionId;
    const token = sentencePositionToken;
    requestAnimationFrame(() => attemptSentencePositioning(pendingId, token));
    return;
  }
  if (els.sutraContent) els.sutraContent.scrollTop = prevTop;
}

function initBopomofoUi() {
  if (!["off", "rare", "all"].includes(bopomofoState.mode)) {
    bopomofoState.mode = "off";
  }
  updateBopomofoButtonUi();
  if (bopomofoState.mode !== "off") {
    ensureBopomofoDictLoaded().then((dict) => {
      if (dict && state.bundle?.sutra) rerenderSutraPreservingScroll();
    });
  }

  els.bopomofoToggleBtn?.addEventListener("click", () => {
    const order = ["off", "rare", "all"];
    const next = order[(order.indexOf(bopomofoState.mode) + 1) % order.length];
    setBopomofoMode(next);
  });
}

// 注音模式共用 setter：工具列「注」鈕與設定「偏好」鏡像選單同走此路徑（同一 key、同一重渲染）
async function setBopomofoMode(next) {
  if (!["off", "rare", "all"].includes(next)) return;
  bopomofoState.mode = next;
    try {
      localStorage.setItem(BOPOMOFO_MODE_KEY, next);
    } catch {}
    updateBopomofoButtonUi();

    if (next !== "off" && !bopomofoState.dict) {
      els.bopomofoToggleBtn.textContent = "載入中...";
      const dict = await ensureBopomofoDictLoaded();
      updateBopomofoButtonUi();
      if (!dict) {
        showCbetaToast("⚠️ 載入注音字典失敗，請稍後再試。", 4);
        return;
      }
    }
    rerenderSutraPreservingScroll();
}

// ---------- 設定「偏好」分頁（鏡像控制：寫回既有控件並觸發既有 change 路徑，不建平行狀態） ----------
// 讀經背景七選一（經典/經匣雙框/蓮花/壇城/曼荼羅/梵文/竹林禮佛）：class 掛 html、CSS 只作用 #appShell，首頁與祈請頁不受影響；
// head 早期 script 已繪製前套用，此處負責切換即時生效與偏好頁同步。
const READER_BG_KEY = "buddhasutra_reader_bg";
function readerBgValue() {
  try {
    const v = localStorage.getItem(READER_BG_KEY);
    return ["classic", "frame", "lotus", "altar", "mandala", "om", "bamboo"].includes(v) ? v : "om";
  } catch {
    return "om";
  }
}
function applyReaderBg(v) {
  const val = ["classic", "frame", "lotus", "altar", "mandala", "om", "bamboo"].includes(v) ? v : "om";
  const root = document.documentElement;
  root.classList.remove("reader-bg-frame", "reader-bg-lotus", "reader-bg-altar", "reader-bg-mandala", "reader-bg-om", "reader-bg-bamboo");
  if (val !== "classic") root.classList.add("reader-bg-" + val);
  return val;
}
function setReaderBg(v) {
  const val = applyReaderBg(v);
  try { localStorage.setItem(READER_BG_KEY, val); } catch {}
  const sel = document.getElementById("prefReaderBgSelect");
  if (sel) sel.value = val;
}

// 首頁風格（原始風格／藏經閣水彩風格／藏經閣經函風格，歸閱讀偏好分類）：class 掛 html、CSS 只作用首頁；head 早期 script 已繪製前套用。
const HOME_STYLE_KEY = "buddhasutra_home_style";
function homeStyleValue() {
  // 祈請三種：canon 清淨蓮花／case 小和尚（預設）／original 原始純文字；已自選不覆蓋
  try { const v = localStorage.getItem(HOME_STYLE_KEY); return (v === "canon" || v === "case" || v === "original") ? v : "case"; } catch { return "case"; }
}
let canonAssetsPromise = null;
function loadCanonAssets() {
  if (canonAssetsPromise) return canonAssetsPromise;
  // Ver2.259：資產解碼驗證後才套用（壞圖不套、CSS淺色備援不黑底）；失敗帶參數重抓4次。
  const load = (name, varName, attempt = 0) => fetch(`./assets/${name}${attempt ? `?r=${attempt}` : ""}`, attempt ? { cache: "no-cache" } : undefined)
    .then((r) => (r.ok ? r.text() : Promise.reject(new Error(r.status))))
    .then((txt) => new Promise((resolve, reject) => {
      const url = (txt || "").replace(/\s+/g, "");
      if (url.indexOf("data:image/") !== 0) return reject(new Error("bad asset"));
      const img = new Image();
      img.onload = () => { document.documentElement.style.setProperty(varName, `url("${url}")`); resolve(); };
      img.onerror = () => reject(new Error("decode fail"));
      img.src = url;
    }))
    .catch(() => { if (attempt < 4) setTimeout(() => load(name, varName, attempt + 1), 800 * (attempt + 1)); });
  canonAssetsPromise = Promise.all([
    load("canon-page-bg.b64.txt", "--canon-page-bg"),
    load("canon-shelf-bg.b64.txt", "--canon-shelf-bg"),
    load("canon-cabinet-bg.b64.txt", "--canon-cabinet-bg"),
    load("canon-lamp.b64.txt", "--canon-lamp"),
    load("canon-case-page-bg.b64.txt", "--canon-case-page-bg"),
    load("canon-case-hero.b64.txt", "--canon-case-hero"),
    load("home-lotus.b64.txt", "--home-lotus"),
    load("home-prayer-bg.b64.txt", "--home-prayer-bg"),
    load("home-prayer-case-bg.b64.txt", "--home-prayer-case-bg"),
    load("home-card-a.b64.txt", "--home-card-a"),
    load("home-card-b.b64.txt", "--home-card-b"),
    load("canon-frame-cloud-bg.b64.txt", "--canon-frame-cloud-bg"),
    load("canon-cloud-big-bg.b64.txt", "--canon-cloud-big-bg"),
    load("canon-frame-plaque-bg.b64.txt", "--canon-frame-plaque-bg"),
  ]);
  return canonAssetsPromise;
}
// Ver2.283 祈請風格與藏經閣風格分開（使用者 2026-12-31）：兩選單、兩偏好鍵、各自保存、互不影響。
// 祈請（HOME_STYLE_KEY）三種：canon 清淨蓮花／case 小和尚（預設）／original 原始純文字。
// 藏經閣（CANON_FRAME_KEY）兩種：cloud 包雲淡雅／casebox 經函（預設）。
const CANON_FRAME_KEY = "buddhasutra_canon_frame";
function canonFrameValue() {
  try { const v = localStorage.getItem(CANON_FRAME_KEY); return (v === "cloud" || v === "casebox") ? v : "casebox"; } catch { return "casebox"; }
}
let prayerStyleState = null;
let canonStyleState = null;
function applyStyleClasses() {
  const prayer = prayerStyleState || homeStyleValue();
  const canon = canonStyleState || canonFrameValue();
  const root = document.documentElement;
  root.classList.toggle("home-style-case", prayer === "case");
  root.classList.toggle("home-style-canon", prayer !== "case");
  root.classList.toggle("home-style-original-text", prayer === "original");
  for (const f of ["wood", "fade", "original", "plaque", "cloud", "casebox"]) root.classList.toggle("canon-frame-" + f, canon === f);
  loadCanonAssets(); // Ver2.259：任何設定組合都載入資產，不因原始風格缺席露深色底
}
function applyHomeStyle(v) {
  prayerStyleState = (v === "canon" || v === "case" || v === "original") ? v : "case";
  applyStyleClasses();
  return prayerStyleState;
}
function applyCanonFrame(v) {
  canonStyleState = (v === "cloud" || v === "casebox") ? v : "casebox";
  applyStyleClasses();
  return canonStyleState;
}
function syncStyleSelects() {
  const p = document.getElementById("prefPrayerStyleSelect");
  if (p) p.value = prayerStyleState || homeStyleValue();
  const c = document.getElementById("prefCanonStyleSelect");
  if (c) c.value = canonStyleState || canonFrameValue();
}
function setCanonFrame(v) {
  const val = applyCanonFrame(v);
  try { localStorage.setItem(CANON_FRAME_KEY, val); } catch {}
  syncStyleSelects();
  renderHome();
}
function setHomeStyle(v) {
  const val = applyHomeStyle(v);
  try { localStorage.setItem(HOME_STYLE_KEY, val); } catch {}
  syncStyleSelects();
  renderHome();
}

// 文字框透明度（0–70%，預設 10%）：卡面底色 rgba alpha＝1−透明度；文字/底線/高亮/邊框不透明。
// head 早期 script 已繪製前套用 --card-alpha，此處負責滑桿即時生效與偏好頁同步。
const CARD_OPACITY_KEY = "buddhasutra_card_opacity";
const CARD_OPACITY_DEFAULT = 10;
function cardOpacityValue() {
  try {
    const n = parseInt(localStorage.getItem(CARD_OPACITY_KEY), 10);
    return n >= 0 && n <= 70 ? n : CARD_OPACITY_DEFAULT;
  } catch {
    return CARD_OPACITY_DEFAULT;
  }
}
function applyCardOpacity(pct) {
  const val = Math.min(70, Math.max(0, Math.round(Number(pct) || 0)));
  document.documentElement.style.setProperty("--card-alpha", String((100 - val) / 100));
  const label = document.getElementById("prefCardOpacityVal");
  if (label) label.textContent = val + "%";
  return val;
}
function setCardOpacity(pct) {
  const val = applyCardOpacity(pct);
  try { localStorage.setItem(CARD_OPACITY_KEY, String(val)); } catch {}
  const range = document.getElementById("prefCardOpacityRange");
  if (range) range.value = String(val);
}

// Ver2.19：讀經進度條（頂欄下緣 3px 細條、觸控區 20px；使用者採案一）。
// 進度＝本卷目前句序/本卷總句數（句序＝fascicleSentenceIds 段落順序，標題句計入，與底部句列序號一致）；
// 選句（syncSentenceHighlight）、朗讀推進（syncUiForSpeakingIndex）、跳轉與切卷皆即時更新；首頁/祈請/進階頁不顯示。
const PROGRESS_BAR_KEY = "buddhasutra_progress_bar";
function progressBarEnabled() {
  try {
    return localStorage.getItem(PROGRESS_BAR_KEY) !== "0";
  } catch {
    return true;
  }
}
function setProgressBarEnabled(on) {
  try { localStorage.setItem(PROGRESS_BAR_KEY, on ? "1" : "0"); } catch {}
  const chk = document.getElementById("prefProgressBarChk");
  if (chk) chk.checked = Boolean(on);
  refreshReadingProgress();
}
// 純計算：給定句子 id 清單與目前句，回傳 {n, m, ratio}（首句 1/m、中句、末句 m/m）
function readingProgressCalc(ids, currentId) {
  const m = Array.isArray(ids) ? ids.length : 0;
  if (!m) return { n: 0, m: 0, ratio: 0 };
  let idx = currentId ? ids.indexOf(currentId) : -1;
  if (idx < 0) idx = 0;
  return { n: idx + 1, m, ratio: (idx + 1) / m };
}
// 純計算：進度比例（0–1）→ 最近句序號（1 起算）
function progressSentenceNumberAtRatio(ratio, total) {
  if (!total) return 0;
  const r = Math.min(1, Math.max(0, Number(ratio) || 0));
  return Math.min(total, Math.max(1, Math.round(r * total)));
}
let progressDragState = null;
let progressTipTimer = null;
function showReadingProgressTip(n, m, ratio) {
  const tip = document.getElementById("readingProgressTip");
  if (!tip) return;
  tip.textContent = `第 ${n}/${m} 句`;
  tip.style.left = `${Math.min(96, Math.max(4, ratio * 100))}%`;
  tip.style.display = "";
}
function hideReadingProgressTipSoon() {
  if (progressTipTimer) clearTimeout(progressTipTimer);
  progressTipTimer = setTimeout(() => {
    const tip = document.getElementById("readingProgressTip");
    if (tip) tip.style.display = "none";
    progressTipTimer = null;
  }, 2000);
}
function refreshReadingProgress(sentenceId) {
  const bar = document.getElementById("readingProgress");
  if (!bar) return;
  const inReader = homeState.currentView === "reader" && Boolean(state.bundle?.sutra?.paragraphs?.length);
  const show = progressBarEnabled() && inReader;
  bar.style.display = show ? "" : "none";
  if (!show || progressDragState) return;
  const cur = sentenceId || state.lockedSentenceId || state.activeSentenceId;
  const info = readingProgressCalc(fascicleSentenceIds(), cur);
  const fill = document.getElementById("readingProgressFill");
  if (fill) fill.style.width = `${(info.ratio * 100).toFixed(2)}%`;
  bar.setAttribute("aria-valuemax", String(Math.max(1, info.m)));
  bar.setAttribute("aria-valuenow", String(Math.max(1, info.n)));
  bar.setAttribute("aria-valuetext", `第 ${info.n}/${info.m} 句`);
}
function jumpToProgressSentence(sentenceId) {
  if (!sentenceId) return;
  // 已鎖定該句時只捲動定位（handleSentenceClick 會把鎖定切換為解除，不得誤用）
  if (state.lockedSentenceId !== sentenceId) {
    handleSentenceClick(sentenceId);
  }
  const el = sentenceElById(sentenceId);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
  scheduleSentencePositioning(sentenceId);
  refreshReadingProgress(sentenceId);
}
function initReadingProgress() {
  const bar = document.getElementById("readingProgress");
  if (!bar) return;
  const ratioFromEvent = (e) => {
    const rect = bar.getBoundingClientRect();
    if (!rect.width) return 0;
    return Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  };
  const dragUi = (ratio) => {
    const ids = fascicleSentenceIds();
    const n = progressSentenceNumberAtRatio(ratio, ids.length);
    const fill = document.getElementById("readingProgressFill");
    if (fill) fill.style.width = `${(ratio * 100).toFixed(2)}%`;
    if (n) showReadingProgressTip(n, ids.length, ratio);
    return n;
  };
  bar.addEventListener("pointerdown", (e) => {
    if (!progressBarEnabled()) return;
    e.preventDefault();
    try { bar.setPointerCapture(e.pointerId); } catch {}
    progressDragState = { pointerId: e.pointerId };
    bar.classList.add("is-dragging");
    if (progressTipTimer) { clearTimeout(progressTipTimer); progressTipTimer = null; }
    dragUi(ratioFromEvent(e));
  });
  bar.addEventListener("pointermove", (e) => {
    if (!progressDragState || e.pointerId !== progressDragState.pointerId) return;
    dragUi(ratioFromEvent(e));
  });
  const endDrag = (e, commit) => {
    if (!progressDragState || e.pointerId !== progressDragState.pointerId) return;
    const ratio = ratioFromEvent(e);
    progressDragState = null;
    bar.classList.remove("is-dragging");
    const ids = fascicleSentenceIds();
    const n = progressSentenceNumberAtRatio(ratio, ids.length);
    if (commit && n) {
      showReadingProgressTip(n, ids.length, ratio);
      jumpToProgressSentence(ids[n - 1]);
    } else {
      refreshReadingProgress();
    }
    hideReadingProgressTipSoon();
  };
  bar.addEventListener("pointerup", (e) => endDrag(e, true));
  bar.addEventListener("pointercancel", (e) => endDrag(e, false));
  bar.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const ids = fascicleSentenceIds();
    if (!ids.length) return;
    const cur = state.lockedSentenceId || state.activeSentenceId;
    const idx = Math.max(0, ids.indexOf(cur));
    const nextIdx = Math.min(ids.length - 1, Math.max(0, idx + (e.key === "ArrowRight" ? 1 : -1)));
    const n = nextIdx + 1;
    showReadingProgressTip(n, ids.length, n / ids.length);
    jumpToProgressSentence(ids[nextIdx]);
    hideReadingProgressTipSoon();
  });
  refreshReadingProgress();
}

function renderPrefVoiceList() {
  const list = document.getElementById("prefVoiceList");
  if (!list || !els.ttsVoiceSelect) return;
  const curVal = els.ttsVoiceSelect.value;
  let html = "";
  const renderOption = (opt) => {
    const base = opt.dataset.baseLabel || opt.textContent.replace(/^✓\s*/, "");
    const selected = opt.value === curVal;
    html += `<button type="button" class="tts-voice-item${selected ? " is-selected" : ""}" role="option" aria-selected="${selected}" data-value="${escapeHtml(opt.value)}"><span class="tts-voice-check">${selected ? "✓" : ""}</span>${escapeHtml(base)}</button>`;
  };
  for (const node of els.ttsVoiceSelect.children) {
    if (node.tagName === "OPTGROUP") {
      html += `<div class="tts-voice-group-label">${escapeHtml(node.label)}</div>`;
      for (const opt of node.children) renderOption(opt);
    } else if (node.tagName === "OPTION") {
      renderOption(node);
    }
  }
  list.innerHTML = html || `<div class="tts-voice-empty">（無可用聲紋）</div>`;
}

function refreshPrefsPane() {
  const prayerT = document.getElementById("prayerEntryToggle");
  if (prayerT) prayerT.checked = !prayerSkipEntry();
  const dharmaT = document.getElementById("dharmaTtsBtnToggle");
  if (dharmaT) dharmaT.checked = dharmaTtsBtnEnabled();
  const followChk = document.getElementById("prefFollowTtsTransChk");
  if (followChk) followChk.checked = Boolean(state.followTtsTranslation);
  const bopoSel = document.getElementById("prefBopomofoSelect");
  if (bopoSel) bopoSel.value = bopomofoState.mode;
  const bgSel = document.getElementById("prefReaderBgSelect");
  if (bgSel) bgSel.value = readerBgValue();
  syncStyleSelects();
  const opacityRange = document.getElementById("prefCardOpacityRange");
  if (opacityRange) opacityRange.value = String(cardOpacityValue());
  const opacityLabel = document.getElementById("prefCardOpacityVal");
  if (opacityLabel) opacityLabel.textContent = cardOpacityValue() + "%";
  const progressChk = document.getElementById("prefProgressBarChk");
  if (progressChk) progressChk.checked = progressBarEnabled();
  const rateSel = document.getElementById("prefTtsRateSelect");
  if (rateSel && els.ttsRateSelect) rateSel.value = els.ttsRateSelect.value;
  const loopSel = document.getElementById("prefTtsLoopModeSelect");
  if (loopSel && els.ttsLoopModeSelect) loopSel.value = els.ttsLoopModeSelect.value;
  renderPrefVoiceList();
}

function initPrefsPane() {
  // Ver2.307：祈請打勾在此提早綁定（不依賴 initHomeUi 後段），避免任一初始化步驟出錯時打勾無效；dataset 防重複綁定
  const prayerEntryToggle = document.getElementById("prayerEntryToggle");
  if (prayerEntryToggle && !prayerEntryToggle.dataset.bound) {
    prayerEntryToggle.dataset.bound = "1";
    prayerEntryToggle.checked = !prayerSkipEntry();
    prayerEntryToggle.addEventListener("change", () => setPrayerSkipEntry(!prayerEntryToggle.checked));
  }
  const followChk = document.getElementById("prefFollowTtsTransChk");
  followChk?.addEventListener("change", () => {
    if (!els.followTtsTransChk) return;
    els.followTtsTransChk.checked = Boolean(followChk.checked);
    els.followTtsTransChk.dispatchEvent(new Event("change", { bubbles: true }));
  });
  const bopoSel = document.getElementById("prefBopomofoSelect");
  bopoSel?.addEventListener("change", () => setBopomofoMode(bopoSel.value));
  const bgSel = document.getElementById("prefReaderBgSelect");
  bgSel?.addEventListener("change", () => setReaderBg(bgSel.value));
  applyReaderBg(readerBgValue());
  const prayerStyleSel = document.getElementById("prefPrayerStyleSelect");
  prayerStyleSel?.addEventListener("change", () => setHomeStyle(prayerStyleSel.value));
  const canonStyleSel = document.getElementById("prefCanonStyleSelect");
  canonStyleSel?.addEventListener("change", () => setCanonFrame(canonStyleSel.value));
  applyHomeStyle(homeStyleValue());
  applyCanonFrame(canonFrameValue());
  syncStyleSelects();
  const opacityRange = document.getElementById("prefCardOpacityRange");
  opacityRange?.addEventListener("input", () => setCardOpacity(opacityRange.value));
  applyCardOpacity(cardOpacityValue());
  const progressChk = document.getElementById("prefProgressBarChk");
  progressChk?.addEventListener("change", () => setProgressBarEnabled(Boolean(progressChk.checked)));
  const rateSel = document.getElementById("prefTtsRateSelect");
  rateSel?.addEventListener("change", () => {
    if (!els.ttsRateSelect) return;
    els.ttsRateSelect.value = rateSel.value;
    els.ttsRateSelect.dispatchEvent(new Event("change", { bubbles: true }));
  });
  const loopSel = document.getElementById("prefTtsLoopModeSelect");
  loopSel?.addEventListener("change", () => {
    if (!els.ttsLoopModeSelect) return;
    els.ttsLoopModeSelect.value = loopSel.value;
    els.ttsLoopModeSelect.dispatchEvent(new Event("change", { bubbles: true }));
  });
  const voiceList = document.getElementById("prefVoiceList");
  voiceList?.addEventListener("click", (e) => {
    const item = e.target.closest?.(".tts-voice-item");
    if (!item || !els.ttsVoiceSelect) return;
    els.ttsVoiceSelect.value = item.dataset.value;
    els.ttsVoiceSelect.dispatchEvent(new Event("change", { bubbles: true }));
  });
  refreshPrefsPane();
}

// ---------- 初始化 ----------
async function init() {
  // 每個初始化步驟獨立防護：單一功能在舊瀏覽器出錯時，不拖垮整個網站
  const safe = (fn) => { try { fn(); } catch (e) { console.warn("init step failed:", e); } };
  safe(bindEvents);
  safe(initByokModal);
  safe(initSutraTts);
  safe(initTtsDictUi);
  safe(loadBuiltinPronunciationDict);
  safe(initBopomofoUi);
  safe(initPrefsPane);
  safe(initReadingProgress);
  safe(initMobileUi);
  safe(initHomeUi);
  // 非同步步驟各自防護：任一步驟在舊瀏覽器失敗時顯示該區塊的錯誤即可，
  // 不讓 init 整體 reject 而誤報「載入逾時」。
  await checkBackendAvailability().catch((e) => console.warn("backend check failed:", e));
  await Promise.allSettled([loadLlmStatus(), loadCatalog(), loadHomeData()]);
  // 背景逐一確認已設定金鑰之 Gemini / NVIDIA 模型連線狀態（不阻塞經文載入）
  probeAllGeminiModelsInBackground().catch(() => {});
  probeAllNvidiaModelsInBackground().catch(() => {});
  // Ver1.74 混合式落點：有閱讀紀錄 → 回上次經/卷/句；無紀錄或壞紀錄 → 首頁
  const lastRead = readLastRead();
  let resumed = false;
  if (lastRead) {
    try {
      resumed = await resumeLastRead(lastRead);
    } catch (e) {
      console.warn("resume last read failed:", e);
      resumed = false;
    }
    // Ver2.309：續讀失敗（慢載入/暫時抓不到資料）不清除閱讀進度——清除會讓老使用者被誤判第一次、跳出三步提示
  }
  if (!resumed) {
    showHome();
  }
  // Ver1.86：一次性清除舊版受持收藏記錄（受持不再記錄；清除後不再寫入，gate 日期標記保留運作）
  try { localStorage.removeItem("buddhasutra_prayer_kept"); } catch (e) { /* 忽略 */ }
  // Ver2.07：每次進入網站一律先顯示祈請頁（不分新手老手、今天第幾次；站內回首頁不重觸發——僅 init 載入時）；使用者選「以後略過此畫面」者依偏好直入
  prayerState.resumeLanding = resumed;
  // Ver2.09：正式祈請畫面即首屏（index.html body 首元素）；init 接管——未略過且未在 init 前點出口者正式開啟（接線/儀軌），其餘隱藏首屏祈請畫面直入
  if (!prayerSkipEntry() && !(typeof window !== "undefined" && window.__prayerEntryDismissed)) {
    openPrayer(true);
  } else {
    dismissPrayerEntryScreen();
    // Ver2.09：init 前已點「直接續讀／直接讀經」出口者，進首頁（續讀卡接續落點）；略過偏好直入者維持續讀落點畫面
    if (typeof window !== "undefined" && window.__prayerEntryDismissed) showHome();
  }
}

async function checkBackendAvailability() {
  try {
    const res = await fetch("/api/health", { method: "GET" });
    const data = res.ok ? await res.json().catch(() => ({})) : {};
    state.isBackendAvailable = res.ok && data.status === "ok";
  } catch {
    state.isBackendAvailable = false;
  }

  if (els.appModeLabel) {
    els.appModeLabel.textContent = state.isBackendAvailable
      ? "本機後端模式 (FastAPI Connected)"
      : isLocalhostOrigin()
        ? "本機後端未連線（不使用 Cloudflare）"
        : "雲端純前端模式 (Firebase Hosting / Client-Only)";
    els.appModeLabel.style.color = state.isBackendAvailable ? "#2c6e49" : "#8c5a2b";
  }
  return state.isBackendAvailable;
}

function bindEvents() {
  els.providerSelect.addEventListener("change", () => {
    localStorage.setItem("buddhasutra_llm_provider", els.providerSelect.value);
    updateLlmBadge();
    if (els.providerSelect.value === "nvidia" && Object.keys(state.nvidiaProbeResults).length === 0) {
      probeAllNvidiaModelsInBackground().catch(() => {});
    }
  });

  els.llmStatusBadge?.addEventListener("click", () => {
    const p = els.providerSelect?.value;
    openByokModal(p === "nvidia" || p === "groq" ? p : "gemini");
  });

  els.toggleAiCollapseBtn.addEventListener("click", () => {
    const collapsed = els.aiPanelWrap.classList.toggle("collapsed");
    els.toggleAiCollapseBtn.textContent = collapsed ? "展開" : "收合";
  });
  initAiCommSplitter();

  if (els.followTtsTransChk) {
    els.followTtsTransChk.checked = Boolean(state.followTtsTranslation);
    // Ver2.80：勾選高亮改 class 切換（舊 Safari 不支援 :has()；阿護巡檢發現）
    const syncFollowToggleClass = () => {
      const lbl = els.followTtsTransChk.closest(".follow-tts-toggle");
      if (lbl) lbl.classList.toggle("is-checked", Boolean(els.followTtsTransChk.checked));
    };
    syncFollowToggleClass();
    els.followTtsTransChk.addEventListener("change", () => {
      syncFollowToggleClass();
      state.followTtsTranslation = Boolean(els.followTtsTransChk.checked);
      const prefFollowChk = document.getElementById("prefFollowTtsTransChk");
      if (prefFollowChk) prefFollowChk.checked = state.followTtsTranslation;
      try {
        localStorage.setItem(FOLLOW_TTS_TRANS_KEY, state.followTtsTranslation ? "1" : "0");
      } catch {}
      // 若朗讀進行中剛勾選「隨讀看翻譯」，立刻對齊目前正在朗讀的那一句
      if (state.followTtsTranslation && ttsState.playing && ttsState.speakingSentenceId) {
        const sid = ttsState.speakingSentenceId;
        state.activeSentenceId = sid;
        if (state.lockedSentenceId) state.lockedSentenceId = sid;
        syncSentenceHighlight();
        renderAnalysisPanel();
        alignCommentaryToSentence(sid);
        if (els.analysisPanel) els.analysisPanel.scrollTop = 0;
      }
    });
  }

  const readFromSelectedSentence = () => {
    const sid = state.lockedSentenceId || state.activeSentenceId;
    if (!sid) return;
    if (ttsState.playing && ttsState.queue.length) {
      const targetIdx = findQueueIdxForSentence(ttsState.queue, sid);
      if (targetIdx !== -1) {
        ttsState.paused = false;
        ttsState.pageOriginQIdx = targetIdx;
        ttsState.runId += 1;
        acquireScreenWakeLock();
        updateTtsButtons();
        speakQueueIndex(targetIdx, ttsState.runId, true);
        return;
      }
    }
    startSutraTts({ fromSentenceId: sid });
  };
  els.readFromSentenceBtn?.addEventListener("click", readFromSelectedSentence);
  els.mobileReadFromBtn?.addEventListener("click", readFromSelectedSentence);
  // Ver2.18 朗讀控制列「下一句」
  els.ttsPrevSentenceBtn?.addEventListener("click", goPrevSentenceFromControl);
  els.ttsNextSentenceBtn?.addEventListener("click", goNextSentenceFromControl);

  els.jumpParaBtn.addEventListener("click", () => {
    const idx = parseInt(els.jumpParaInput.value, 10);
    if (!idx) return;
    const el = document.querySelector(`[data-para-index="${idx}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  els.searchInput.addEventListener("input", () => {
    const q = els.searchInput.value.trim();
    renderCatalogTree(q);
    highlightSearchInSutra(q);
    scheduleKbIndexSearch(q);
  });

  els.searchInput.addEventListener("focus", () => {
    const q = els.searchInput.value.trim();
    if (q.length >= 2) scheduleKbIndexSearch(q);
  });

  els.fascicleSelect.addEventListener("change", () => {
    const f = parseInt(els.fascicleSelect.value, 10);
    if (f) loadFascicle(state.currentSutraId, f);
  });

  els.prevFascicleBtn.addEventListener("click", () => {
    if (state.currentFascicle > 1) {
      loadFascicle(state.currentSutraId, state.currentFascicle - 1);
    }
  });

  els.nextFascicleBtn.addEventListener("click", () => {
    const total = state.bundle?.fascicle_count || 1;
    if (state.currentFascicle < total) {
      loadFascicle(state.currentSutraId, state.currentFascicle + 1);
    }
  });

  els.commJuanSelect.addEventListener("change", () => {
    const j = parseInt(els.commJuanSelect.value, 10);
    if (j && state.selectedMasterId) {
      loadCommentaryFulltext(state.selectedMasterId, j, { manualJuan: true }).catch(() => {});
    }
  });

  els.prevCommJuanBtn.addEventListener("click", () => {
    if (state.commFull && state.commFull.juan > 1) {
      loadCommentaryFulltext(state.selectedMasterId, state.commFull.juan - 1, { manualJuan: true }).catch(() => {});
    }
  });

  els.nextCommJuanBtn.addEventListener("click", () => {
    if (state.commFull && state.commFull.juan < state.commFull.total_juans) {
      loadCommentaryFulltext(state.selectedMasterId, state.commFull.juan + 1, { manualJuan: true }).catch(() => {});
    }
  });

  // 點選古大德按鈕 -> 開關 Pop-up 選單
  els.masterPickerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMasterPopup();
  });

  // Ver2.16：對齊說明浮層（註疏框標題列「ⓘ 對齊說明」；點外/Esc/關閉鈕關閉）
  const commAlignInfoBtn = document.getElementById("commAlignInfoBtn");
  const commAlignInfoPopover = document.getElementById("commAlignInfoPopover");
  const commAlignInfoCloseBtn = document.getElementById("commAlignInfoCloseBtn");
  function closeCommAlignInfo() {
    if (commAlignInfoPopover) commAlignInfoPopover.style.display = "none";
    commAlignInfoBtn?.setAttribute("aria-expanded", "false");
  }
  commAlignInfoBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!commAlignInfoPopover) return;
    const willOpen = commAlignInfoPopover.style.display === "none";
    commAlignInfoPopover.style.display = willOpen ? "block" : "none";
    commAlignInfoBtn.setAttribute("aria-expanded", String(willOpen));
  });
  commAlignInfoCloseBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    closeCommAlignInfo();
  });
  document.addEventListener("click", (e) => {
    if (
      commAlignInfoPopover &&
      commAlignInfoPopover.style.display !== "none" &&
      !commAlignInfoPopover.contains(e.target) &&
      e.target !== commAlignInfoBtn &&
      !commAlignInfoBtn?.contains(e.target)
    ) {
      closeCommAlignInfo();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCommAlignInfo();
  });

  document.addEventListener("click", (e) => {
    if (
      els.masterPopupMenu.style.display !== "none" &&
      !els.masterPickerAnchor.contains(e.target)
    ) {
      closeMasterPopup();
    }
    if (
      els.kbSearchDropdown.style.display !== "none" &&
      !els.searchBoxWrap.contains(e.target)
    ) {
      closeKbSearchDropdown();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMasterPopup();
      closeKbSearchDropdown();
      closeByokModal();
      toggleMobileDrawer(false);
    }
  });
}

function switchApiModalTab(tab) {
  const target = tab === "nvidia" || tab === "groq" ? tab : "gemini";
  state.activeApiTab = target;
  if (els.tabGeminiBtn) els.tabGeminiBtn.classList.toggle("active", target === "gemini");
  if (els.tabNvidiaBtn) els.tabNvidiaBtn.classList.toggle("active", target === "nvidia");
  if (els.tabGroqBtn) els.tabGroqBtn.classList.toggle("active", target === "groq");
  if (els.geminiSettingsPane) els.geminiSettingsPane.style.display = target === "gemini" ? "block" : "none";
  if (els.nvidiaSettingsPane) els.nvidiaSettingsPane.style.display = target === "nvidia" ? "block" : "none";
  if (els.groqSettingsPane) els.groqSettingsPane.style.display = target === "groq" ? "block" : "none";
}

function showGroqStatus(msg, type = "ok") {
  if (!els.groqStatusMsg) return;
  els.groqStatusMsg.textContent = msg;
  els.groqStatusMsg.className = `byok-status-msg ${type}`;
  els.groqStatusMsg.style.display = "block";
}

function showNvidiaStatus(msg, type = "ok") {
  if (!els.nvidiaStatusMsg) return;
  els.nvidiaStatusMsg.textContent = msg;
  els.nvidiaStatusMsg.className = `byok-status-msg ${type}`;
  els.nvidiaStatusMsg.style.display = "block";
}

function hideNvidiaStatus() {
  if (els.nvidiaStatusMsg) els.nvidiaStatusMsg.style.display = "none";
}

// Ver2.07：經名下小字顯示版號與卷次（讀經畫面「Ver2.07 · 卷第 N/M」，首頁僅版號；隨卷切換更新）
function updateTopbarVersionSub() {
  const sub = document.getElementById("topbarVersionSub");
  if (!sub) return;
  if (homeState.currentView === "reader" && state.bundle) {
    const total = state.bundle.fascicle_count || 1;
    sub.textContent = `${APP_VERSION} · 卷第 ${state.currentFascicle || 1}/${total}`;
  } else {
    sub.textContent = APP_VERSION;
  }
}

function initByokModal() {
  const verBadge = document.getElementById("appVersionBadge");
  if (verBadge) verBadge.textContent = APP_VERSION;
  // Ver2.07：頂欄版號小字與設定徽章同一來源（APP_VERSION），首頁頂欄也看得到版本
  updateTopbarVersionSub();
  syncTranslateGroupModeSelectors();
  els.translateGroupModeSelect?.addEventListener("change", () => {
    setTranslateGroupMode(els.translateGroupModeSelect.value);
  });
  const lockModeSel = document.getElementById("lockScreenModeSelect");
  if (lockModeSel) {
    lockModeSel.value = getLockScreenMode();
    lockModeSel.addEventListener("change", () => {
      try {
        localStorage.setItem(LOCKSCREEN_MODE_KEY, lockModeSel.value);
      } catch {}
      _lastMediaSessionKey = "";
      resetArtworkPingPong();
      if (ttsState.playing) {
        updateTtsMediaSession(ttsState.paused ? "paused" : "playing", 0);
      }
    });
  }
  document.querySelectorAll(".copy-deploy-url-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const url = btn.dataset.copyUrl || "";
      if (!url) return;
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        const inp = btn.previousElementSibling;
        if (inp && typeof inp.select === "function") {
          inp.select();
          try {
            document.execCommand("copy");
          } catch {}
        }
      }
      const orig = btn.textContent;
      btn.textContent = "✓ 已複製";
      setTimeout(() => {
        btn.textContent = orig;
      }, 1500);
    });
  });
  if (els.byokApiKeyInput) els.byokApiKeyInput.value = state.userApiKey;
  if (els.nvidiaApiKeyInput) els.nvidiaApiKeyInput.value = state.nvidiaApiKey;
  if (els.nvidiaProxyUrlInput) els.nvidiaProxyUrlInput.value = state.nvidiaProxyUrl;
  if (els.groqApiKeyInput) els.groqApiKeyInput.value = state.groqApiKey;
  if (els.byokModelSelect) {
    for (const opt of els.byokModelSelect.options) {
      if (opt.value && opt.value !== "custom" && !opt.dataset.baseLabel) {
        opt.dataset.baseLabel = opt.textContent;
      }
    }
  }
  if (els.nvidiaModelSelect) {
    for (const opt of els.nvidiaModelSelect.options) {
      if (opt.value && opt.value !== "custom" && !opt.dataset.baseLabel) {
        opt.dataset.baseLabel = opt.textContent;
      }
    }
  }

  document.querySelectorAll(".settings-main-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchSettingsMainTab(btn.dataset.settingsTab || "prefs");
    });
  });

  els.tabGeminiBtn?.addEventListener("click", () => switchApiModalTab("gemini"));
  els.tabNvidiaBtn?.addEventListener("click", () => switchApiModalTab("nvidia"));
  els.tabGroqBtn?.addEventListener("click", () => switchApiModalTab("groq"));

  els.byokBtn?.addEventListener("click", () => {
    const p = els.providerSelect?.value;
    openByokModal(p === "nvidia" || p === "groq" ? p : "gemini");
  });
  els.closeByokModalBtn?.addEventListener("click", closeByokModal);
  els.byokModal?.addEventListener("click", (e) => {
    if (e.target === els.byokModal) closeByokModal();
  });

  els.reprobeModelsBtn?.addEventListener("click", () => {
    const typedKey = els.byokApiKeyInput?.value.trim() || "";
    probeAllGeminiModelsInBackground({ force: true, apiKeyOverride: typedKey }).catch(() => {});
  });

  els.reprobeNvidiaModelsBtn?.addEventListener("click", () => {
    const typedKey = els.nvidiaApiKeyInput?.value.trim() || "";
    probeAllNvidiaModelsInBackground({ force: true, apiKeyOverride: typedKey }).catch(() => {});
  });

  els.nvidiaModelSelect?.addEventListener("change", () => {
    const isCustom = els.nvidiaModelSelect.value === "custom";
    if (els.nvidiaCustomModelInput) {
      els.nvidiaCustomModelInput.style.display = isCustom ? "block" : "none";
      if (isCustom) els.nvidiaCustomModelInput.focus();
    }
  });

  els.toggleNvidiaKeyVisibilityBtn?.addEventListener("click", () => {
    const isPw = els.nvidiaApiKeyInput.type === "password";
    els.nvidiaApiKeyInput.type = isPw ? "text" : "password";
    els.toggleNvidiaKeyVisibilityBtn.textContent = isPw ? "隱藏" : "顯示";
  });

  function resolveSelectedNvidiaModel() {
    if (els.nvidiaModelSelect?.value === "custom") {
      return els.nvidiaCustomModelInput?.value.trim() || "nvidia/nemotron-3-ultra-550b-a55b";
    }
    return els.nvidiaModelSelect?.value || "nvidia/nemotron-3-ultra-550b-a55b";
  }

  els.saveNvidiaKeyBtn?.addEventListener("click", () => {
    const key = els.nvidiaApiKeyInput.value.trim();
    if (key && !key.startsWith("nvapi-")) {
      showNvidiaStatus("❌ 這不是 NVIDIA 金鑰（應以 nvapi- 開頭），未儲存。Gemini 金鑰請填在 Gemini 欄位。", "err");
      return;
    }
    const proxyUrl = (els.nvidiaProxyUrlInput?.value || "").trim().replace(/\/+$/, "");
    const model = resolveSelectedNvidiaModel();
    state.nvidiaApiKey = key;
    state.nvidiaProxyUrl = proxyUrl;
    state.nvidiaModel = model;
    localStorage.setItem("buddhasutra_nvidia_api_key", key);
    localStorage.setItem("buddhasutra_nvidia_proxy_url", proxyUrl);
    localStorage.setItem("buddhasutra_nvidia_model", model);
    showNvidiaStatus(`✓ NVIDIA 金鑰與設定 (${model}) 已獨立儲存至本機瀏覽器！`, "ok");
    updateLlmBadge();
    probeAllNvidiaModelsInBackground({ force: true }).catch(() => {});
  });

  els.clearNvidiaKeyBtn?.addEventListener("click", () => {
    if (!confirm("確定要清除本機儲存的 NVIDIA API Key 嗎？（不影響 Gemini 金鑰）")) return;
    state.nvidiaApiKey = "";
    localStorage.removeItem("buddhasutra_nvidia_api_key");
    els.nvidiaApiKeyInput.value = "";
    showNvidiaStatus("已清除本機 NVIDIA 金鑰。", "err");
    updateLlmBadge();
    probeAllNvidiaModelsInBackground({ force: true }).catch(() => {});
  });

  els.testNvidiaKeyBtn?.addEventListener("click", async () => {
    const key = els.nvidiaApiKeyInput.value.trim();
    if (key && !key.startsWith("nvapi-")) {
      showNvidiaStatus("❌ 這不是 NVIDIA 金鑰（應以 nvapi- 開頭），未測試、未儲存。", "err");
      return;
    }
    const proxyUrl = (els.nvidiaProxyUrlInput?.value || "").trim().replace(/\/+$/, "");
    state.nvidiaProxyUrl = proxyUrl;
    const hasBackendKey = state.isBackendAvailable && state.llmStatus?.nvidia?.configured;
    if (!key && !hasBackendKey) {
      showNvidiaStatus("請先輸入 nvapi- 開頭的 NVIDIA API Key 再進行測試。", "err");
      return;
    }
    const testModel = resolveSelectedNvidiaModel();
    showNvidiaStatus(`正在連線 NVIDIA NIM API 測試中 (${testModel})...`, "ok");
    const res = await probeSingleNvidiaModel(testModel, key);
    if (res.ok) {
      if (key) {
        state.nvidiaApiKey = key;
        localStorage.setItem("buddhasutra_nvidia_api_key", key);
      }
      localStorage.setItem("buddhasutra_nvidia_proxy_url", proxyUrl);
      state.nvidiaModel = testModel;
      localStorage.setItem("buddhasutra_nvidia_model", testModel);
      state.nvidiaProbeResults[testModel] = res;
      applyNvidiaProbeOptionLabels();
      showNvidiaStatus(`✓ 連線成功！NVIDIA NIM (${testModel}) 正常運作（${res.latency_ms}ms）。`, "ok");
      updateLlmBadge();
    } else {
      showNvidiaStatus(`❌ 測試失敗：${res.message || res.status}`, "err");
    }
  });

  els.groqModelSelect?.addEventListener("change", () => {
    const isCustom = els.groqModelSelect.value === "custom";
    if (els.groqCustomModelInput) {
      els.groqCustomModelInput.style.display = isCustom ? "block" : "none";
      if (isCustom) els.groqCustomModelInput.focus();
    }
  });

  els.toggleGroqKeyVisibilityBtn?.addEventListener("click", () => {
    const isPw = els.groqApiKeyInput.type === "password";
    els.groqApiKeyInput.type = isPw ? "text" : "password";
    els.toggleGroqKeyVisibilityBtn.textContent = isPw ? "隱藏" : "顯示";
  });

  function resolveSelectedGroqModel() {
    if (els.groqModelSelect?.value === "custom") {
      return els.groqCustomModelInput?.value.trim() || "qwen/qwen3.8-27b";
    }
    return els.groqModelSelect?.value || "qwen/qwen3.8-27b";
  }

  els.saveGroqKeyBtn?.addEventListener("click", () => {
    const key = els.groqApiKeyInput.value.trim();
    if (key && !key.startsWith("gsk_")) {
      showGroqStatus("❌ 這不是 Groq 金鑰（應以 gsk_ 開頭），未儲存。Gemini／NVIDIA 金鑰請填在各自欄位。", "err");
      return;
    }
    const model = resolveSelectedGroqModel();
    state.groqApiKey = key;
    state.groqModel = model;
    localStorage.setItem("buddhasutra_groq_api_key", key);
    localStorage.setItem("buddhasutra_groq_model", model);
    showGroqStatus(`✓ Groq 金鑰與設定 (${model}) 已獨立儲存至本機瀏覽器！`, "ok");
    updateLlmBadge();
  });

  els.clearGroqKeyBtn?.addEventListener("click", () => {
    if (!confirm("確定要清除本機儲存的 Groq API Key 嗎？（不影響 Gemini／NVIDIA 金鑰）")) return;
    state.groqApiKey = "";
    localStorage.removeItem("buddhasutra_groq_api_key");
    els.groqApiKeyInput.value = "";
    showGroqStatus("已清除本機 Groq 金鑰。", "err");
    updateLlmBadge();
  });

  els.testGroqKeyBtn?.addEventListener("click", async () => {
    const key = els.groqApiKeyInput.value.trim();
    if (key && !key.startsWith("gsk_")) {
      showGroqStatus("❌ 這不是 Groq 金鑰（應以 gsk_ 開頭），未測試、未儲存。", "err");
      return;
    }
    if (!key) {
      showGroqStatus("請先輸入 gsk_ 開頭的 Groq API Key 再進行測試。", "err");
      return;
    }
    const testModel = resolveSelectedGroqModel();
    showGroqStatus(`正在連線 Groq API 測試中 (${testModel})...`, "ok");
    const res = await probeSingleGroqModel(testModel, key);
    if (res.ok || res.status === "quota") {
      state.groqApiKey = key;
      state.groqModel = testModel;
      localStorage.setItem("buddhasutra_groq_api_key", key);
      localStorage.setItem("buddhasutra_groq_model", testModel);
      showGroqStatus(
        res.status === "quota"
          ? `✓ 金鑰有效！Groq (${testModel}) 目前免費配額已滿（429），配額重置後即可譯經。`
          : `✓ 連線成功！Groq (${testModel}) 正常運作（${res.latency_ms}ms）。`,
        "ok"
      );
      updateLlmBadge();
    } else {
      showGroqStatus(`❌ 測試失敗：${res.message || res.status}`, "err");
    }
  });

  els.byokModelSelect?.addEventListener("change", () => {
    const isCustom = els.byokModelSelect.value === "custom";
    if (els.byokCustomModelInput) {
      els.byokCustomModelInput.style.display = isCustom ? "block" : "none";
      if (isCustom) els.byokCustomModelInput.focus();
    }
  });

  els.toggleKeyVisibilityBtn?.addEventListener("click", () => {
    const isPw = els.byokApiKeyInput.type === "password";
    els.byokApiKeyInput.type = isPw ? "text" : "password";
    els.toggleKeyVisibilityBtn.textContent = isPw ? "隱藏" : "顯示";
  });

  function resolveSelectedModel() {
    if (els.byokModelSelect?.value === "custom") {
      return els.byokCustomModelInput?.value.trim() || "gemini-3.5-flash-lite";
    }
    return els.byokModelSelect?.value || "gemini-3.5-flash-lite";
  }

  els.saveByokKeyBtn?.addEventListener("click", () => {
    const key = els.byokApiKeyInput.value.trim();
    if (key && !key.startsWith("AQ.") && !key.startsWith("AIzaSy")) {
      showByokStatus("❌ 這不是 Gemini 金鑰（應以 AQ. 開頭，舊金鑰為 AIzaSy 開頭），未儲存。NVIDIA 金鑰請填在 NVIDIA 欄位。", "err");
      return;
    }
    const model = resolveSelectedModel();
    state.userApiKey = key;
    state.userModel = model;
    localStorage.setItem("buddhasutra_gemini_api_key", key);
    localStorage.setItem("buddhasutra_gemini_model", model);
    showByokStatus(`✓ 金鑰與模型 (${model}) 已儲存至本機瀏覽器 LocalStorage！`, "ok");
    updateLlmBadge();
    probeAllGeminiModelsInBackground({ force: true }).catch(() => {});
  });

  els.clearByokKeyBtn?.addEventListener("click", () => {
    if (!confirm("確定要清除本機儲存的 Gemini API Key 嗎？")) return;
    state.userApiKey = "";
    localStorage.removeItem("buddhasutra_gemini_api_key");
    els.byokApiKeyInput.value = "";
    showByokStatus("已清除本機金鑰。", "err");
    updateLlmBadge();
    probeAllGeminiModelsInBackground({ force: true }).catch(() => {});
  });

  els.testByokKeyBtn?.addEventListener("click", async () => {
    const key = els.byokApiKeyInput.value.trim();
    if (!key) {
      showByokStatus("請先輸入 API Key 再進行測試。", "err");
      return;
    }
    if (!key.startsWith("AQ.") && !key.startsWith("AIzaSy")) {
      showByokStatus("❌ 這不是 Gemini 金鑰（應以 AQ. 開頭，舊金鑰為 AIzaSy 開頭），未測試、未儲存。", "err");
      return;
    }
    const prevUserApiKey = state.userApiKey;
    const testModel = resolveSelectedModel();
    showByokStatus(`正在連線 Google Gemini API 測試中 (${testModel})...`, "ok");
    try {
      state.userApiKey = key;
      state.userModel = testModel;
      await callDirectGeminiApi("請輸出繁體中文 JSON：{\"status\": \"ok\"}", true, true);
      const actualModel = state.lastUsedModel || testModel;
      localStorage.setItem("buddhasutra_gemini_api_key", key);
      localStorage.setItem("buddhasutra_gemini_model", testModel);
      if (actualModel !== testModel) {
        showByokStatus(
          `✓ 金鑰有效！${testModel} 目前免費配額已滿（429），系統已自動切換至備援模型 ${actualModel} 連線成功！`,
          "ok"
        );
      } else {
        showByokStatus(`✓ 連線成功！Gemini (${actualModel}) 正常運作。`, "ok");
      }
      updateLlmBadge();
    } catch (err) {
      state.userApiKey = prevUserApiKey;
      showByokStatus(`❌ 測試失敗：${err.message}`, "err");
    }
  });

  els.exportKbBtn?.addEventListener("click", async () => {
    try {
      const data = await dbHelper.exportAll();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `BuddhaSutra_KB_backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert(`匯出失敗：${err.message}`);
    }
  });

  els.importKbInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const json = JSON.parse(text);
      const result = await dbHelper.importAll(json);
      alert(
        `✓ 匯入成功：譯文 ${result.translations} 句、導讀 ${result.commentary_guides} 筆，已合併至本機 IndexedDB。` +
          (result.skipped ? `\n（略過無法辨識的資料 ${result.skipped} 筆）` : "")
      );
      await updateKbModalStats();
      if (state.bundle) {
        await loadFascicle(state.currentSutraId, state.currentFascicle);
      }
    } catch (err) {
      alert(`匯入失敗：${err.message}`);
    } finally {
      e.target.value = "";
    }
  });

  // 清除類按鈕已整合進「本機資料管理」區（renderLocalDataManager 動態渲染並綁定）：
  // 經文快取／導讀快取／全部清除皆在該區依範圍分組，此處不再綁定舊的獨立清除按鈕。
}

function switchSettingsMainTab(tabName = "prefs") {
  const valid = ["ai", "kb", "help", "prefs", "about"].includes(tabName) ? tabName : "prefs";
  document.querySelectorAll(".settings-main-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.settingsTab === valid);
  });
  document.querySelectorAll("[data-settings-pane]").forEach((pane) => {
    pane.style.display = pane.dataset.settingsPane === valid ? "block" : "none";
  });
  if (valid === "kb") {
    updateKbModalStats();
    renderLocalDataManager();
  }
  if (valid === "help") {
    mountHelpContent("settings");
  }
  if (valid === "prefs") {
    refreshPrefsPane();
  }
}

async function openByokModal(initialTab = null) {
  if (els.byokModal) els.byokModal.style.display = "flex";
  switchSettingsMainTab("prefs");
  refreshPrefsPane();
  if (els.byokApiKeyInput) els.byokApiKeyInput.value = state.userApiKey;
  if (els.nvidiaApiKeyInput) els.nvidiaApiKeyInput.value = state.nvidiaApiKey;
  if (els.nvidiaProxyUrlInput) els.nvidiaProxyUrlInput.value = state.nvidiaProxyUrl;
  if (els.groqApiKeyInput) els.groqApiKeyInput.value = state.groqApiKey;
  if (els.groqModelSelect) {
    const gm = state.groqModel || "qwen/qwen3.8-27b";
    const hasGroqOpt = Array.from(els.groqModelSelect.options).some((o) => o.value === gm);
    els.groqModelSelect.value = hasGroqOpt ? gm : "custom";
    if (els.groqCustomModelInput) {
      els.groqCustomModelInput.style.display = hasGroqOpt ? "none" : "block";
      if (!hasGroqOpt) els.groqCustomModelInput.value = gm;
    }
  }

  switchApiModalTab(initialTab || (["nvidia", "groq"].includes(els.providerSelect?.value) ? els.providerSelect.value : "gemini"));

  const currentM = state.userModel || "gemini-3.5-flash-lite";
  let hasOption = false;
  if (els.byokModelSelect) {
    for (const opt of els.byokModelSelect.options) {
      if (opt.value === currentM) {
        hasOption = true;
        break;
      }
    }
    if (hasOption) {
      els.byokModelSelect.value = currentM;
      if (els.byokCustomModelInput) els.byokCustomModelInput.style.display = "none";
    } else {
      els.byokModelSelect.value = "custom";
      if (els.byokCustomModelInput) {
        els.byokCustomModelInput.style.display = "block";
        els.byokCustomModelInput.value = currentM;
      }
    }
  }

  const currentNvM = state.nvidiaModel || "nvidia/nemotron-3-ultra-550b-a55b";
  let hasNvOption = false;
  if (els.nvidiaModelSelect) {
    for (const opt of els.nvidiaModelSelect.options) {
      if (opt.value === currentNvM) {
        hasNvOption = true;
        break;
      }
    }
    if (hasNvOption) {
      els.nvidiaModelSelect.value = currentNvM;
      if (els.nvidiaCustomModelInput) els.nvidiaCustomModelInput.style.display = "none";
    } else {
      els.nvidiaModelSelect.value = "custom";
      if (els.nvidiaCustomModelInput) {
        els.nvidiaCustomModelInput.style.display = "block";
        els.nvidiaCustomModelInput.value = currentNvM;
      }
    }
  }

  hideByokStatus();
  hideNvidiaStatus();
  await updateKbModalStats();
}

function closeByokModal() {
  if (els.byokModal) els.byokModal.style.display = "none";
}

function showByokStatus(msg, type = "ok") {
  if (!els.byokStatusMsg) return;
  els.byokStatusMsg.textContent = msg;
  els.byokStatusMsg.className = `byok-status-msg ${type}`;
  els.byokStatusMsg.style.display = "block";
}

function hideByokStatus() {
  if (els.byokStatusMsg) els.byokStatusMsg.style.display = "none";
}

function formatBytes(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function getLocalStorageStats() {
  let keys = 0;
  let bytes = 0;
  try {
    keys = localStorage.length;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) || "";
      const v = localStorage.getItem(k) || "";
      bytes += new Blob([k, v]).size;
    }
  } catch {}
  return { keys, bytes };
}

let _builtinStatsCache = null;

async function getBuiltinStats() {
  if (_builtinStatsCache) return _builtinStatsCache;
  try {
    const res = await fetch(`./data/builtin_stats.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" });
    if (res.ok) {
      _builtinStatsCache = await res.json();
      return _builtinStatsCache;
    }
  } catch {}
  return { sutra_count: 0, fascicle_count: 0, translation_count: 0, total_bytes: 0 };
}

async function updateKbModalStats() {
  if (!els.kbStorageStats) return;
  els.kbStorageStats.innerHTML = `<div class="storage-card-loading">計算本機儲存空間中...</div>`;

  const [idb, quotaInfo, builtin, diskStats] = await Promise.all([
    dbHelper.getStats(),
    navigator.storage?.estimate ? navigator.storage.estimate().catch(() => null) : Promise.resolve(null),
    getBuiltinStats(),
    state.isBackendAvailable ? apiJson("/api/kb/stats").catch(() => null) : Promise.resolve(null),
  ]);
  const ls = getLocalStorageStats();

  // 計算與側邊欄「已入庫佛經」完全一致的部數與卷數
  let inStockSutraCount = 0;
  let inStockFascicleCount = 0;
  for (const div of state.catalog?.divisions || []) {
    for (const s of div.sutras || []) {
      if (!isSutraInStock(s)) continue;
      inStockSutraCount += 1;
      inStockFascicleCount += Array.isArray(s.local_fascicles) ? s.local_fascicles.length : 0;
    }
  }
  const totalTranslations = (builtin.translation_count || 0) + idb.translations;

  const rows = [];
  rows.push(
    `<div class="storage-row storage-row-total" style="border-top:none;padding-top:0;"><span>📊 目前可用合計：已入庫 ${inStockSutraCount} 部經（${inStockFascicleCount} 卷）、譯文 ${totalTranslations} 句、導讀 ${idb.commentary_guides} 筆</span></div>`
  );
  rows.push(
    `<div class="storage-row storage-row-muted"><span>☁️ 內建預載資料（${builtin.sutra_count} 部／${builtin.fascicle_count} 卷、預載譯文 ${builtin.translation_count} 句，不佔本機）</span><span>${formatBytes(builtin.total_bytes)}</span></div>`
  );
  rows.push(`<div class="storage-divider"></div>`);
  rows.push(
    `<div class="storage-row"><span>🗄️ 本機 IndexedDB（新增譯文 ${idb.translations} 句、導讀 ${idb.commentary_guides} 筆、雲端入庫 ${idb.custom_fascicles} 卷）</span><strong>${formatBytes(idb.total_bytes)}</strong></div>`
  );
  rows.push(
    `<div class="storage-row"><span>🔧 localStorage（API 金鑰、模型、正音表等 ${ls.keys} 項）</span><strong>${formatBytes(ls.bytes)}</strong></div>`
  );
  if (quotaInfo && typeof quotaInfo.usage === "number") {
    const quotaTip = quotaInfo.quota ? ` title="瀏覽器單站理論上限 ${formatBytes(quotaInfo.quota)}（非預佔硬碟空間，實際僅用 ${formatBytes(quotaInfo.usage)}）"` : "";
    rows.push(
      `<div class="storage-row"${quotaTip}><span>🌐 瀏覽器實際占用空間（壓縮後）</span><strong>${formatBytes(quotaInfo.usage)}</strong></div>`
    );
  }

  if (diskStats?.disk_usage) {
    const d = diskStats.disk_usage;
    rows.push(`<div class="storage-divider"></div>`);
    rows.push(
      `<div class="storage-row"><span>📁 <code>translation_kb/canons/</code>（${d.canons.files} 檔）</span><strong>${formatBytes(d.canons.bytes)}</strong></div>`
    );
    rows.push(
      `<div class="storage-row"><span>${UICO.article} <code>translation_kb/commentary_fulltext/</code>（${d.commentary_fulltext.files} 檔）</span><strong>${formatBytes(d.commentary_fulltext.bytes)}</strong></div>`
    );
    rows.push(
      `<div class="storage-row"><span>🔎 <code>translation_kb/.index/</code>（SQLite 索引，${d.index.files} 檔）</span><strong>${formatBytes(d.index.bytes)}</strong></div>`
    );
    if (d.other.bytes > 0) {
      rows.push(
        `<div class="storage-row"><span>📚 目錄與大德名錄等其他檔（${d.other.files} 檔）</span><strong>${formatBytes(d.other.bytes)}</strong></div>`
      );
    }
    rows.push(
      `<div class="storage-row storage-row-total"><span>💾 本機硬碟 <code>translation_kb/</code> 合計（${d.total.files} 檔）</span><strong>${formatBytes(d.total.bytes)}</strong></div>`
    );
  } else {
    rows.push(`<div class="storage-divider"></div>`);
    rows.push(
      `<div class="storage-row storage-row-muted"><span>📁 本機硬碟 <code>translation_kb/canons/</code></span><span>雲端純前端模式未掛載硬碟</span></div>`
    );
  }

  els.kbStorageStats.innerHTML = `<div class="storage-stats-card">${rows.join("")}</div>`;
}

// ---------- 本機資料管理（譯文版本勾選刪除，2026-12-16 使用者要求） ----------
function localDataSutraTitle(sutraId) {
  for (const div of state.catalog?.divisions || []) {
    for (const s of div.sutras || []) {
      if (s.sutra_id === sutraId) return s.title || sutraId;
    }
  }
  return sutraId;
}

function localDataVersionLabel(g) {
  const modelTag = compactModelFamilyTag({ model: g.model, provider: g.provider });
  if (g.kind === "empty") return "空紀錄（無譯文內容）";
  if (g.kind === "legacy_entry") return `舊格式譯文（單版）${modelTag}`;
  const vTag = versionStatusLabel({ prompt_version: g.prompt_version, version_id: g.version_id }, g.sutra_id) || "V1";
  if (g.kind === "legacy_version") return `舊格式·${vTag}${modelTag}`;
  if (g.is_builtin) return `${vTag}${modelTag}`;
  return `自譯${modelTag || (g.provider ? `(${g.provider})` : "")}`;
}

function localDataGroupIsUser(g) {
  // 自譯保護對象：非內建且有實際譯文內容的群組（空紀錄不算自譯）
  return !g.is_builtin && g.kind !== "empty";
}

async function renderLocalDataManager() {
  const box = document.getElementById("localDataManager");
  if (!box) return;
  box.innerHTML = `<div class="storage-card-loading">盤點本機資料中...</div>`;
  let inventory;
  let stats;
  try {
    [inventory, stats] = await Promise.all([dbHelper.listTranslationVersionInventory(), dbHelper.getStats()]);
  } catch (err) {
    box.innerHTML = `<div class="local-data-empty">盤點失敗：${escapeHtml(err.message || String(err))}</div>`;
    return;
  }
  const groups = inventory.groups || [];
  const totals = inventory.totals || {
    records: 0,
    records_with_versions: 0,
    version_instances: 0,
    legacy_records: 0,
    empty_records: 0,
    user_instances: 0,
  };
  state._localDataGroups = groups;
  state._localDataTotals = totals;
  groups.sort((a, b) => {
    if (a.is_ai_old !== b.is_ai_old) return a.is_ai_old ? -1 : 1;
    if (a.is_builtin !== b.is_builtin) return a.is_builtin ? -1 : 1;
    const t = localDataSutraTitle(a.sutra_id).localeCompare(localDataSutraTitle(b.sutra_id), "zh-Hant");
    if (t !== 0) return t;
    const la = localDataVersionLabel(a);
    const lb = localDataVersionLabel(b);
    return la !== lb ? la.localeCompare(lb, "zh-Hant") : String(a.version_id).localeCompare(String(b.version_id));
  });
  // 對帳說明：統計「新增譯文」以紀錄（每句一筆）計，清單以版本實例分組（同句多版本各計一次）
  const reconParts = [
    `本機譯文紀錄共 ${totals.records} 筆（與上方統計「新增譯文 ${stats.translations} 句」同口徑：每句一筆紀錄）`,
    `含版本紀錄 ${totals.records_with_versions} 筆、版本實例合計 ${totals.version_instances}（同一句多個版本各計一次，故實例數可大於紀錄數）`,
  ];
  if (totals.legacy_records) reconParts.push(`舊格式單版紀錄 ${totals.legacy_records} 筆`);
  if (totals.empty_records) reconParts.push(`空紀錄 ${totals.empty_records} 筆`);
  reconParts.push(`清單共 ${groups.length} 組，涵蓋全部紀錄`);
  const reconHtml = `<div class="local-data-recon">📋 對帳：${reconParts.join("；")}。</div>`;

  let versionHtml;
  if (!groups.length) {
    versionHtml = `<div class="local-data-empty">本機尚無儲存的譯文版本資料。</div>`;
  } else {
    const rows = groups
      .map((g, idx) => {
        const label = localDataVersionLabel(g);
        const srcBadge = g.is_builtin
          ? `<span class="local-data-badge ai">AI 預譯${g.is_ai_old ? "（舊版）" : ""}</span>`
          : g.kind === "empty"
            ? `<span class="local-data-badge empty">空紀錄</span>`
            : `<span class="local-data-badge user">自譯</span>`;
        return `<label class="local-data-row${localDataGroupIsUser(g) ? " is-user" : ""}">
        <input type="checkbox" class="local-data-check" data-group-idx="${idx}" data-ai-old="${g.is_ai_old ? "1" : "0"}" data-is-user="${localDataGroupIsUser(g) ? "1" : "0"}" data-label="${escapeHtml(`${localDataSutraTitle(g.sutra_id)} ${label}`)}" data-sentences="${g.sentences}" />
        <span class="local-data-main"><strong>${escapeHtml(localDataSutraTitle(g.sutra_id))}</strong> <span class="local-data-ver">${escapeHtml(label)}</span> ${srcBadge}</span>
        <span class="local-data-meta">${g.sentences} 句 · 約 ${formatBytes(g.bytes)}（估算）</span>
      </label>`;
      })
      .join("");
    versionHtml = `
    <div class="modal-action-row local-data-actions">
      <button type="button" class="secondary-btn" id="localDataSelectAiOldBtn">全選 AI 舊版預譯</button>
      <button type="button" class="secondary-btn" id="localDataClearSelBtn">清除勾選</button>
      <button type="button" class="danger-btn" id="localDataDeleteBtn">${UICO.trash}刪除所選</button>
    </div>
    <div class="local-data-list">${rows}</div>
    <div class="local-data-note">大小為 JSON 序列化估算，實際占用以瀏覽器壓縮後為準。自譯為您自己的譯文，刪除前會額外警示；建議刪除前先用本頁上方「匯出個人知識庫備份」保存。</div>`;
  }

  box.innerHTML = `
    ${reconHtml}
    <div class="local-data-subsection">
      <h5>譯文版本（勾選刪除）</h5>
      ${versionHtml}
    </div>
    <div class="local-data-subsection">
      <h5>經文與註疏快取</h5>
      <div class="local-data-cache-row">
        <span>雲端入庫經文快取：${stats.custom_fascicles} 卷 · 約 ${formatBytes(stats.custom_fascicles_bytes)}（刪除後開啟該卷需重新從 CBETA 下載，不影響譯文）</span>
        <button type="button" class="secondary-btn" id="clearFascicleCacheBtn">清除經文快取</button>
      </div>
      <div class="local-data-cache-row">
        <span>AI 導讀快取：${stats.commentary_guides} 筆 · 約 ${formatBytes(stats.commentary_guides_bytes)}（刪除後導讀需重新生成，不影響譯文）</span>
        <button type="button" class="secondary-btn" id="clearGuideCacheBtn">清除導讀快取</button>
      </div>
    </div>
    <div class="local-data-subsection local-data-danger-zone">
      <h5>全部清除（最後手段）</h5>
      <p class="modal-desc" style="font-size:12.5px;">刪除全部本機 IndexedDB 資料：譯文紀錄（含自譯）、雲端入庫經文快取與 AI 導讀快取。API 金鑰與自訂正音表存於 localStorage，不受影響。建議先匯出備份再清除。</p>
      <button type="button" class="danger-btn" id="clearAllIdbBtn">${UICO.trash}清除全部本機資料</button>
    </div>`;
  document.getElementById("localDataSelectAiOldBtn")?.addEventListener("click", () => {
    box.querySelectorAll('.local-data-check[data-ai-old="1"]').forEach((cb) => {
      cb.checked = true;
    });
  });
  document.getElementById("localDataClearSelBtn")?.addEventListener("click", () => {
    box.querySelectorAll(".local-data-check").forEach((cb) => {
      cb.checked = false;
    });
  });
  document.getElementById("localDataDeleteBtn")?.addEventListener("click", () => {
    handleDeleteSelectedLocalData(box).catch((err) => alert(`刪除失敗：${err.message || err}`));
  });
  document.getElementById("clearFascicleCacheBtn")?.addEventListener("click", () => {
    handleClearFascicleCache().catch((err) => alert(`清除失敗：${err.message || err}`));
  });
  document.getElementById("clearGuideCacheBtn")?.addEventListener("click", () => {
    handleClearGuideCache().catch((err) => alert(`清除失敗：${err.message || err}`));
  });
  document.getElementById("clearAllIdbBtn")?.addEventListener("click", () => {
    handleClearAllLocalData().catch((err) => alert(`清除失敗：${err.message || err}`));
  });
}

async function handleDeleteSelectedLocalData(box) {
  const checked = Array.from(box.querySelectorAll(".local-data-check:checked"));
  if (!checked.length) {
    alert("尚未勾選任何項目。");
    return;
  }
  const groups = state._localDataGroups || [];
  const selected = checked.map((cb) => groups[Number(cb.dataset.groupIdx)]).filter(Boolean);
  const deleteKeys = selected.flatMap((g) => g.delete_keys || []);
  const totalSentences = selected.reduce((n, g) => n + (g.sentences || 0), 0);
  const listText = selected
    .map((g) => `・${localDataSutraTitle(g.sutra_id)} ${localDataVersionLabel(g)}（${g.sentences} 句）`)
    .join("\n");
  const hasUser = selected.some((g) => localDataGroupIsUser(g));
  if (!confirm(`確定要刪除以下本機譯文版本嗎？\n\n${listText}\n\n合計 ${totalSentences} 句。此動作只刪除勾選版本，不影響其他版本與經文原文。`)) return;
  if (hasUser) {
    if (!confirm("⚠️ 所選項目包含「自譯」譯文，這是您自己的翻譯成果，刪除後無法復原（除非已匯出備份）。\n\n確定要刪除自譯譯文嗎？")) return;
  }
  // 記錄目前顯示版本，刪除後若被刪則提示已自動切換
  const curEntry = state.activeSentenceId ? state.bundle?.translations?.[state.activeSentenceId] : null;
  const curActiveId = curEntry?.active_version_id || "";
  const deletedCurrent = selected.some(
    (g) => g.sutra_id === state.currentSutraId && g.version_id && g.version_id === curActiveId
  );
  const result = await dbHelper.deleteTranslationVersions(deleteKeys);
  await renderLocalDataManager();
  await updateKbModalStats();
  if (state.bundle) {
    await loadFascicle(state.currentSutraId, state.currentFascicle);
  }
  alert(
    `✓ 已刪除 ${result.deleted_instances} 個版本實例（整筆移除 ${result.deleted_records} 筆紀錄），對帳：版本實例刪前 ${result.before_instances} → 刪後 ${result.after_instances}、紀錄刪前 ${result.before_records} → 刪後 ${result.after_records}。` +
      (deletedCurrent ? "\n目前顯示的版本已刪除，已自動切換至內建版本顯示。" : "")
  );
}

async function handleClearFascicleCache() {
  const stats = await dbHelper.getStats();
  if (!confirm(`確定要清除雲端入庫經文快取（${stats.custom_fascicles} 卷）嗎？\n\n刪除後開啟該卷需重新從 CBETA 下載，不影響譯文與自譯。`)) return;
  await dbHelper.clearStores(["custom_fascicles"]);
  await renderLocalDataManager();
  await updateKbModalStats();
  await loadCatalog();
  alert("✓ 已清除雲端入庫經文快取。");
}

async function handleClearGuideCache() {
  const stats = await dbHelper.getStats();
  if (!confirm(`確定要清除 AI 導讀快取（${stats.commentary_guides} 筆）嗎？\n\n刪除後導讀需重新生成，不影響譯文與自譯。`)) return;
  await dbHelper.clearStores(["commentary_guides"]);
  state.commentaryGuides = {};
  await renderLocalDataManager();
  await updateKbModalStats();
  alert("✓ 已清除 AI 導讀快取。");
}

async function handleClearAllLocalData() {
  const [inventory, stats] = await Promise.all([dbHelper.listTranslationVersionInventory(), dbHelper.getStats()]);
  const totals = inventory.totals || {};
  const lines = [
    `・譯文紀錄 ${totals.records || 0} 筆（版本實例 ${totals.version_instances || 0}，含自譯 ${totals.user_instances || 0} 句）`,
    `・雲端入庫經文快取 ${stats.custom_fascicles} 卷`,
    `・AI 導讀快取 ${stats.commentary_guides} 筆`,
    `合計約 ${formatBytes(stats.total_bytes)}`,
  ];
  if (
    !confirm(
      `⚠️ 確定要清除全部本機 IndexedDB 資料嗎？將刪除：\n\n${lines.join("\n")}\n\n建議先按本頁上方「匯出個人知識庫備份 (JSON)」保存自譯，刪除後無法復原。\n（API 金鑰與自訂正音表存於 localStorage，不受影響）\n\n確定要全部清除嗎？`
    )
  )
    return;
  if ((totals.user_instances || 0) > 0) {
    if (!confirm(`⚠️ 將刪除的內容含您的自譯譯文 ${totals.user_instances} 句，刪除後無法復原（除非已匯出備份）。\n\n確定要連自譯一併清除嗎？`)) return;
  }
  await dbHelper.clearStores(["translations", "commentary_guides", "custom_fascicles"]);
  state.commentaryGuides = {};
  await renderLocalDataManager();
  await updateKbModalStats();
  await loadCatalog();
  if (state.bundle) {
    await loadFascicle(state.currentSutraId, state.currentFascicle);
  }
  alert("✓ 已清除全部本機 IndexedDB 資料。");
}

function toggleMasterPopup() {
  const isOpen = els.masterPopupMenu.style.display !== "none";
  if (isOpen) {
    closeMasterPopup();
  } else {
    // Ver2.10：快照提前至選單開啟動作開始瞬間（display 變更前）——選單開啟造成的版面位移
    // 會在同一幀觸發 mouseenter 捲動同步，若先改 display 再鎖定，選取可能已被換成鄰句
    // （Ver2.09 實測：殺戒句開啟選單當下跳變為結罪句、對齊誤配流通段，具時序不確定性）。
    snapshotCommAlignTarget();
    els.masterPopupMenu.style.display = "flex";
    els.masterPickerBtn.classList.add("open");
    lockCommSelection(900); // Ver2.09：選單開啟期間鎖定選取（isCommSelectionLocked 亦查選單開啟狀態）
  }
}

function closeMasterPopup() {
  els.masterPopupMenu.style.display = "none";
  els.masterPickerBtn.classList.remove("open");
  lockCommSelection(600); // Ver2.09：關閉後短暫續鎖，等版面/捲動穩定再開放 hover 選句
}

async function loadLlmStatus() {
  const savedProvider = safeLocalGet("buddhasutra_llm_provider");
  if (state.isBackendAvailable) {
    try {
      state.llmStatus = await apiJson("/api/llm/status");
      if (savedProvider && ["gemini", "nvidia", "groq", "ollama"].includes(savedProvider)) {
        els.providerSelect.value = savedProvider;
      } else if (state.llmStatus.default_provider) {
        els.providerSelect.value = state.llmStatus.default_provider;
      }
      updateLlmBadge();
      return;
    } catch (err) {
      markBackendUnavailable(err);
    }
  }

  // 純前端 BYOK 模式
  if (savedProvider && ["gemini", "nvidia", "groq"].includes(savedProvider)) {
    els.providerSelect.value = savedProvider;
  }
  state.llmStatus = {
    default_provider: els.providerSelect.value || "gemini",
    gemini: {
      configured: Boolean(state.userApiKey),
      model: state.userModel,
    },
    nvidia: {
      configured: Boolean(state.nvidiaApiKey),
      model: state.nvidiaModel,
    },
    groq: {
      configured: Boolean(state.groqApiKey),
      model: state.groqModel,
    },
    ollama: { reachable: false },
  };
  updateLlmBadge();
}

function getConfiguredAiModelLabel() {
  const p = els.providerSelect?.value || "gemini";
  if (p === "nvidia") {
    return state.nvidiaModel || state.llmStatus?.nvidia?.model || "nvidia/nemotron-3-ultra-550b-a55b";
  }
  if (p === "groq") {
    return state.groqModel || state.llmStatus?.groq?.model || "qwen/qwen3.8-27b";
  }
  if (p === "ollama") {
    const m = state.llmStatus?.ollama?.available_models?.[0] || state.llmStatus?.ollama?.default_model || "Ollama";
    return `Ollama (${m})`;
  }
  return state.userModel || state.llmStatus?.gemini?.model || "gemini-3.5-flash-lite";
}

function shortenModelForBtn(modelName) {
  const raw = String(modelName || "").split("/").pop().trim();
  if (!raw) return "AI";
  return raw.replace(/-550b-a55b$/i, "");
}

function getRetranslateEngineLabel() {
  const p = els.providerSelect?.value || "gemini";
  if (p === "nvidia") {
    const m = state.nvidiaModel || state.llmStatus?.nvidia?.model || "nvidia/nemotron-3-ultra-550b-a55b";
    return `NVIDIA（${shortenModelForBtn(m)}）`;
  }
  if (p === "groq") {
    const m = state.groqModel || state.llmStatus?.groq?.model || "qwen/qwen3.8-27b";
    return `Groq（${shortenModelForBtn(m)}）`;
  }
  if (p === "ollama") {
    const m = state.llmStatus?.ollama?.available_models?.[0] || state.llmStatus?.ollama?.default_model || "本機模型";
    return `Ollama（${shortenModelForBtn(m)}）`;
  }
  const m = state.userModel || state.llmStatus?.gemini?.model || "gemini-3.5-flash-lite";
  return `Gemini（${shortenModelForBtn(m)}）`;
}

function syncConfiguredModelInfo() {
  const btn = document.getElementById("retranslateBtn");
  if (btn) {
    btn.innerHTML = UICO.refresh + `改用 ${getRetranslateEngineLabel()} 重譯此句`;
  }
}

function updateLlmBadge() {
  syncConfiguredModelInfo();
  const p = els.providerSelect.value;
  const mobileSettingsBtn = document.getElementById("mobileSettingsBtn");
  const modalProviderSelect = document.getElementById("modalProviderSelect");
  if (modalProviderSelect && modalProviderSelect.value !== p) {
    modalProviderSelect.value = p;
  }
  const syncMobileSettings = (isOk, tip) => {
    if (!mobileSettingsBtn) return;
    mobileSettingsBtn.className = `mobile-only-btn mobile-settings-btn ${isOk ? "status-ok" : "status-warn"}`;
    mobileSettingsBtn.title = tip;
  };

  if (p === "groq") {
    const shortGroqModel = (state.groqModel || state.llmStatus?.groq?.model || "qwen/qwen3.8-27b").split("/").pop();
    if (state.groqApiKey) {
      els.llmStatusBadge.innerHTML = UICO.wheel + "設定";
      els.llmStatusBadge.className = "status-pill status-ok status-btn";
      els.llmStatusBadge.title = `Groq 就緒（${shortGroqModel}），點擊管理 API 金鑰、切換模型與知識庫`;
      syncMobileSettings(true, els.llmStatusBadge.title);
    } else {
      els.llmStatusBadge.innerHTML = UICO.wheel + "設定";
      els.llmStatusBadge.className = "status-pill status-warn status-btn";
      els.llmStatusBadge.title = "尚未設定 Groq API Key，點擊開啟設定";
      syncMobileSettings(false, els.llmStatusBadge.title);
    }
    return;
  }

  if (p === "nvidia") {
    const shortNvModel = (state.nvidiaModel || state.llmStatus?.nvidia?.model || "nemotron-3-ultra-550b-a55b")
      .split("/")
      .pop();
    const configured = Boolean(state.nvidiaApiKey) || (state.isBackendAvailable && state.llmStatus?.nvidia?.configured);
    if (configured) {
      els.llmStatusBadge.innerHTML = UICO.wheel + "設定";
      els.llmStatusBadge.className = "status-pill status-ok status-btn";
      els.llmStatusBadge.title = `NVIDIA NIM 就緒（${shortNvModel}），點擊管理 API 金鑰、切換模型與知識庫`;
      syncMobileSettings(true, els.llmStatusBadge.title);
    } else {
      els.llmStatusBadge.innerHTML = UICO.wheel + "設定";
      els.llmStatusBadge.className = "status-pill status-warn status-btn";
      els.llmStatusBadge.title = "尚未設定 NVIDIA API Key，點擊開啟設定";
      syncMobileSettings(false, els.llmStatusBadge.title);
    }
    return;
  }

  if (!state.isBackendAvailable) {
    if (p === "ollama") {
      els.llmStatusBadge.innerHTML = UICO.wheel + "設定";
      els.llmStatusBadge.className = "status-pill status-warn status-btn";
      els.llmStatusBadge.title = "雲端純前端模式無法連線本機 Ollama，點擊可設定 Gemini 或 NVIDIA 金鑰";
      syncMobileSettings(false, els.llmStatusBadge.title);
      return;
    }
    if (state.userApiKey) {
      els.llmStatusBadge.innerHTML = UICO.wheel + "設定";
      els.llmStatusBadge.className = "status-pill status-ok status-btn";
      els.llmStatusBadge.title = `Gemini 就緒（${state.userModel}・BYOK），點擊管理金鑰、切換模型或備份知識庫`;
      syncMobileSettings(true, els.llmStatusBadge.title);
    } else {
      els.llmStatusBadge.innerHTML = UICO.wheel + "設定";
      els.llmStatusBadge.className = "status-pill status-warn status-btn";
      els.llmStatusBadge.title = "尚未設定 Gemini API Key，點擊開啟設定";
      syncMobileSettings(false, els.llmStatusBadge.title);
    }
    return;
  }

  if (!state.llmStatus) return;
  if (p === "gemini") {
    const configured = state.llmStatus.gemini.configured || Boolean(state.userApiKey);
    if (configured) {
      const m = state.userModel || state.llmStatus.gemini.model;
      els.llmStatusBadge.innerHTML = UICO.wheel + "設定";
      els.llmStatusBadge.className = "status-pill status-ok status-btn";
      els.llmStatusBadge.title = `Gemini 就緒（${m}），點擊管理 API Key、切換模型與備份知識庫`;
      syncMobileSettings(true, els.llmStatusBadge.title);
    } else {
      els.llmStatusBadge.innerHTML = UICO.wheel + "設定";
      els.llmStatusBadge.className = "status-pill status-warn status-btn";
      els.llmStatusBadge.title = "尚未設定 Gemini API Key，點擊開啟設定";
      syncMobileSettings(false, els.llmStatusBadge.title);
    }
  } else {
    if (state.llmStatus.ollama.reachable) {
      const m = state.llmStatus.ollama.available_models[0] || state.llmStatus.ollama.default_model;
      els.llmStatusBadge.innerHTML = UICO.wheel + "設定";
      els.llmStatusBadge.className = "status-pill status-ok status-btn";
      els.llmStatusBadge.title = `Ollama 就緒（${m}），點擊管理 API 設定與本機知識庫`;
      syncMobileSettings(true, els.llmStatusBadge.title);
    } else {
      els.llmStatusBadge.innerHTML = UICO.wheel + "設定";
      els.llmStatusBadge.className = "status-pill status-warn status-btn";
      els.llmStatusBadge.title = "本機 Ollama 未啟動，點擊可改設定 Gemini / NVIDIA API Key";
      syncMobileSettings(false, els.llmStatusBadge.title);
    }
  }
}

// ---------- 目錄樹 ----------
// ---------- 📿 常用經典（目錄捷徑：不預載經文，點選時才從 CBETA 下載入庫） ----------
// 章節捷徑：以「卷次＋章節開頭文字」定位（句 ID 可能因重新解析而變動，文字比對較穩定）
const CHAPTER_SHORTCUTS = {
  T24n1484: [{ label: "卷下・菩薩戒本", fascicle: 2, anchor: "梵網經菩薩戒序", source: "梵網經第 2 卷" }],
  T09n0262: [{ label: "觀世音菩薩普門品", fascicle: 7, anchor: "觀世音菩薩普門品第二十五", source: "法華經第 7 卷" }],
  T19n0945: [
    { label: "大勢至菩薩念佛圓通章", fascicle: 5, anchor: "大勢至法王子與其同倫", source: "楞嚴經第 5 卷" },
    { label: "觀世音菩薩耳根圓通章", fascicle: 6, anchor: "觀世音菩薩即從座起頂禮佛足", source: "楞嚴經第 6 卷" },
  ],
  T10n0293: [{ label: "普賢行願品", fascicle: 40, anchor: "普賢菩薩摩訶薩稱歎如來勝功德已", source: "四十華嚴第 40 卷" }],
};

// 虛擬卷：目錄卷列之後的跨經入口（如八十華嚴卷81＝四十華嚴卷40普賢行願品），不複製譯文
const VIRTUAL_FASCICLES = {
  T10n0279: [{ label: "卷第 81（普賢行願品）", targetSutra: "T10n0293", fascicle: 40, anchor: "普賢菩薩摩訶薩稱歎如來勝功德已", chapterLabel: "普賢行願品", source: "四十華嚴第 40 卷" }],
};

function chapterShortcut(sutraId, label) {
  return { chapter: (CHAPTER_SHORTCUTS[sutraId] || []).find((c) => c.label === label), sutra: sutraId };
}

const FEATURED_SUTRA_GROUPS = [
  {
    key: "pureland",
    name: "淨土",
    items: [
      { sutra: "T12n0360" },
      { sutra: "T12n0365" },
      { sutra: "T12n0366" },
      chapterShortcut("T10n0293", "普賢行願品"),
      chapterShortcut("T19n0945", "大勢至菩薩念佛圓通章"),
      { sutra: "T26n1524", title: "往生論（無量壽經優波提舍願生偈）" },
    ],
  },
  { key: "bhaisajya", name: "藥師", items: [{ sutra: "T14n0450" }] },
  {
    key: "avalokitesvara",
    name: "觀音",
    items: [
      { sutra: "T20n1060", title: "千手千眼觀世音菩薩大悲心陀羅尼經（大悲咒）" },
      { sutra: "T08n0251" },
      chapterShortcut("T09n0262", "觀世音菩薩普門品"),
      chapterShortcut("T19n0945", "觀世音菩薩耳根圓通章"),
    ],
  },
  { key: "maitreya", name: "彌勒", items: [{ sutra: "T14n0452" }, { sutra: "T14n0454" }] },
  { key: "ksitigarbha", name: "地藏", items: [{ sutra: "T13n0412" }, { sutra: "T17n0839" }, { sutra: "T13n0411" }] },
  {
    key: "mahayana",
    name: "大乘要典",
    items: [
      { sutra: "T10n0279" },
      { sutra: "T09n0262" },
      { sutra: "T19n0945", title: "楞嚴經（大佛頂首楞嚴經）" },
      { sutra: "T17n0842", title: "圓覺經（大方廣圓覺修多羅了義經）" },
      { sutra: "T14n0475" },
      { sutra: "T16n0670", title: "楞伽經（楞伽阿跋多羅寶經）" },
      { sutra: "T08n0235" },
      { sutra: "T48n2008", title: "六祖大師法寶壇經（祖師語錄）" },
    ],
  },
];

// 常用經典各層展開狀態（目錄常因載入經卷而重繪，需保留使用者已展開的層級）
const featuredOpenKeys = new Set();

function normalizeAnchorText(text) {
  return applyGlyphMapForMatch(text).replace(/[\s，。、：；！？「」『』（）()〔〕【】．・,.:;!?'"“”‘’—…]/g, "");
}

function findSentenceIdByAnchor(sutraData, anchor) {
  const target = normalizeAnchorText(anchor);
  if (!target) return null;
  const flat = getAllFascicleSentencesFlat(sutraData);
  // 章節開頭可能被斷句切開：逐句與「本句＋下一句」各比對一次
  for (let i = 0; i < flat.length; i++) {
    const here = normalizeAnchorText(flat[i].text);
    if (here.includes(target)) return flat[i].sentence_id;
    const next = normalizeAnchorText(flat[i + 1]?.text || "");
    if ((here + next).includes(target) && !next.includes(target)) return flat[i].sentence_id;
  }
  return null;
}

function openChapterShortcut(sutraId, chapter) {
  state.expandedFascicleSutraId = sutraId;
  loadFascicle(sutraId, chapter.fascicle, null, { targetText: chapter.anchor, chapterLabel: chapter.label });
}

function createChapterShortcutEl(sutraId, chapter, { showSource = true } = {}) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "chapter-shortcut-btn";
  if (state.currentSutraId === sutraId && state.currentFascicle === chapter.fascicle) btn.classList.add("active");
  btn.innerHTML = `<span>↳ ${escapeHtml(chapter.label)}${
    showSource ? ` <span class="sidebar-cbeta-code">${escapeHtml(chapter.source)}</span>` : ""
  }</span><span class="badge-chapter">章節</span>`;
  btn.title = `載入${chapter.source}並跳到〈${chapter.label}〉開頭`;
  btn.addEventListener("click", () => openChapterShortcut(sutraId, chapter));
  return btn;
}

function buildFeaturedSection(q) {
  const sutraIndex = new Map();
  for (const div of state.catalog?.divisions || []) {
    for (const s of div.sutras || []) sutraIndex.set(s.sutra_id, s);
  }
  const matches = (text) => !q || String(text || "").toLowerCase().includes(q) || normalizeDisplayGlyphs(text).toLowerCase().includes(normalizeDisplayGlyphs(q));

  const groupEls = [];
  for (const group of FEATURED_SUTRA_GROUPS) {
    const itemEls = [];
    for (const item of group.items) {
      const meta = sutraIndex.get(item.sutra);
      if (!meta) continue;
      if (item.chapter) {
        if (!matches(item.chapter.label) && !matches(meta.title) && !matches(item.sutra)) continue;
        itemEls.push(createChapterShortcutEl(item.sutra, item.chapter));
      } else {
        const title = item.title || meta.title;
        if (!matches(title) && !matches(meta.title) && !matches(item.sutra)) continue;
        // 以淺拷貝套用較易辨識的常用名稱，狀態仍取自目錄（每次重繪重新產生）
        itemEls.push(createSutraNodeEl(item.title ? { ...meta, title } : meta));
      }
    }
    if (!itemEls.length) continue;

    const key = `group:${group.key}`;
    const groupEl = document.createElement("div");
    groupEl.className = "division-item featured-group" + (q || featuredOpenKeys.has(key) ? " open" : "");
    const gBtn = document.createElement("button");
    gBtn.className = "division-btn";
    gBtn.innerHTML = `<span>▸ ${escapeHtml(group.name)} <small style="opacity:0.7;font-weight:500;">(${itemEls.length})</small></span>`;
    gBtn.addEventListener("click", () => {
      groupEl.classList.toggle("open");
      if (groupEl.classList.contains("open")) featuredOpenKeys.add(key);
      else featuredOpenKeys.delete(key);
    });
    const list = document.createElement("div");
    list.className = "sutra-list";
    itemEls.forEach((el) => list.appendChild(el));
    groupEl.appendChild(gBtn);
    groupEl.appendChild(list);
    groupEls.push(groupEl);
  }
  if (!groupEls.length) return null;

  const rootKey = "root";
  const root = document.createElement("div");
  root.className = "division-item featured-division" + (q || featuredOpenKeys.has(rootKey) ? " open" : "");
  const rootBtn = document.createElement("button");
  rootBtn.className = "division-btn";
  rootBtn.innerHTML = `<span>▸ 📿 常用經典 <small style="opacity:0.75;font-weight:500;">(${groupEls.length} 類)</small></span><span class="division-vol">點選才下載</span>`;
  rootBtn.addEventListener("click", () => {
    root.classList.toggle("open");
    if (root.classList.contains("open")) featuredOpenKeys.add(rootKey);
    else featuredOpenKeys.delete(rootKey);
  });
  const rootList = document.createElement("div");
  rootList.className = "sutra-list featured-group-list";
  groupEls.forEach((el) => rootList.appendChild(el));
  root.appendChild(rootBtn);
  root.appendChild(rootList);
  return root;
}

async function loadCatalog() {
  if (state.isBackendAvailable) {
    try {
      state.catalog = await apiJson("/api/catalog");
      renderCatalogTree("");
      return;
    } catch (err) {
      markBackendUnavailable(err);
    }
  }

  // 純前端模式：讀取 ./data/catalog.json（帶版本號避免命中舊版 1 小時 CDN/瀏覽器快取）
  try {
    const res = await fetch(`./data/catalog.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" });
    state.catalog = await res.json();
    // 套用使用者已手動退回雲端之預載經典
    const hiddenSet = getHiddenPreloadedSet();
    for (const div of state.catalog.divisions || []) {
      for (const s of div.sutras || []) {
        if (hiddenSet.has(s.sutra_id)) {
          s.status = "planned";
          s.local_fascicles = [];
          s.available_fascicles = [];
        }
      }
    }
    // 疊加本機 IndexedDB 已下載入庫的自載經卷，與預載卷次合併（不可覆蓋預載第 1 卷）
    const savedMap = await dbHelper.listAllCustomFascicles().catch(() => ({}));
    for (const [sid, nums] of Object.entries(savedMap)) {
      const meta = findCatalogSutraMeta(sid);
      const baseLocal = hiddenSet.has(sid) ? [] : (meta?.local_fascicles || []);
      const merged = Array.from(new Set([...baseLocal, ...(nums || [])]))
        .filter((n) => Number.isInteger(n) && n > 0)
        .sort((a, b) => a - b);
      syncCatalogLocalFascicles(sid, merged);
    }
    renderCatalogTree("");
  } catch (err) {
    els.catalogTree.innerHTML = `<div class="error-box">⚠️ 載入目錄失敗：${escapeHtml(err.message)}</div>`;
  }
}

function isSutraInStock(sutra) {
  return sutra.status === "available" || (Array.isArray(sutra.local_fascicles) && sutra.local_fascicles.length > 0);
}

// 目錄狀態四分（入庫×已譯）：入庫已譯／已入庫（淺綠）、雲端已譯／雲端（淺藍），無 CBETA 編號者「建置中」。
// 側邊欄徽章與首頁目錄列標籤共用同一判定（isSutraInStock＋translatedSutraIds），不得另建平行判定。
function sutraStatusInfo(sutra, translatedSet) {
  const hasCbetaId = /^[A-Z]+\d+n\d+[A-Za-z]?$/.test(sutra.sutra_id || "");
  const inStock = isSutraInStock(sutra);
  const translated = (translatedSet || translatedSutraIds()).has(sutra.sutra_id);
  if (inStock) {
    return { text: translated ? "入庫已譯" : "已入庫", badgeClass: "badge-avail", tagClass: "start", inStock, translated };
  }
  if (hasCbetaId) {
    return { text: translated ? "雲端已譯" : "雲端", badgeClass: "badge-cbeta", tagClass: "cloud", inStock, translated };
  }
  return { text: "建置中", badgeClass: "badge-planned", tagClass: "cloud", inStock, translated };
}

async function deleteLocalSutra(sutra) {
  const ok = window.confirm(
    `確定要將《${sutra.title}》（${sutra.sutra_id}）從本機移除並退回「雲端」嗎？\n\n將連同清除此經已下載的經文原文與已生成的 AI 白話翻譯（日後隨時可再點選從雲端重新下載）。`
  );
  if (!ok) return;

  try {
    if (state.isBackendAvailable) {
      await apiJson(`/api/sutras/${encodeURIComponent(sutra.sutra_id)}/local`, { method: "DELETE" });
    } else {
      await dbHelper.deleteSutraData(sutra.sutra_id);
      addHiddenPreloaded(sutra.sutra_id);
    }
  } catch (err) {
    alert(`刪除《${sutra.title}》失敗：${err.message}`);
    return;
  }

  // 清除記憶體快取並將目錄中的該經狀態改回「雲端」
  _githubXmlCache.delete(sutra.sutra_id);
  for (const div of state.catalog?.divisions || []) {
    for (const item of div.sutras || []) {
      if (item.sutra_id === sutra.sutra_id) {
        item.status = "planned";
        item.local_fascicles = [];
        item.available_fascicles = [];
      }
    }
  }

  if (state.currentSutraId === sutra.sutra_id && state.bundle) {
    state.bundle.local_fascicles = [];
    state.bundle.translations = {};
    renderFascicleSwitcher();
    updateKbStats();
    syncSentenceHighlight();
    renderAnalysisPanel();
  }

  removeCanonSelected(sutra.sutra_id);
  renderCatalogTree(els.searchInput.value.trim());
  showCbetaToast(`✓ 已將《${sutra.title}》退回雲端並清除本機快取與 AI 翻譯。`, 4);
}

function createSutraNodeEl(sutra) {
  const node = document.createElement("div");
  node.className = "sutra-node";

  const rowWrap = document.createElement("div");
  rowWrap.className = "sutra-row-wrap";

  const sBtn = document.createElement("button");
  const hasCbetaId = /^[A-Z]+\d+n\d+[A-Za-z]?$/.test(sutra.sutra_id || "");
  const inStock = isSutraInStock(sutra);
  sBtn.className =
    "sutra-btn" +
    (inStock || hasCbetaId ? "" : " planned") +
    (sutra.sutra_id === state.currentSutraId ? " active" : "");

  const statusInfo = sutraStatusInfo(sutra);
  const badge = `<span class="${statusInfo.badgeClass}">${statusInfo.text}</span>`;

  const isActiveSutra = sutra.sutra_id === state.currentSutraId;
  const isExpanded = inStock && state.expandedFascicleSutraId === sutra.sutra_id;
  // 目前開啟之經另標示卷次（原「T48n2008_001」易被誤認為編號有誤）
  const cbetaLabel = isActiveSutra && sutra.fascicle_count > 1
    ? `${sutra.sutra_id}・卷${state.currentFascicle}`
    : sutra.sutra_id;
  const caretHtml = inStock ? `<span style="opacity:0.65;margin-right:3px;">${isExpanded ? "▾" : "▸"}</span>` : "";
  sBtn.innerHTML = `<span>${caretHtml}${buildDisplayGlyphHtml(sutra.title)} <span class="sidebar-cbeta-code">${escapeHtml(cbetaLabel)}</span></span>${badge}`;
  sBtn.title = `${sutra.sutra_id}｜${normalizeDisplayGlyphs(sutra.translator || "")}（共 ${sutra.fascicle_count} 卷）`;

  sBtn.addEventListener("click", () => {
    if (!inStock && !hasCbetaId) {
      alert(`《${normalizeDisplayGlyphs(sutra.title)}》（${sutra.sutra_id}）尚無對應 CBETA 編號。`);
      return;
    }
    if (inStock && sutra.sutra_id === state.currentSutraId) {
      state.expandedFascicleSutraId = state.expandedFascicleSutraId === sutra.sutra_id ? null : sutra.sutra_id;
      renderCatalogTree(els.searchInput.value.trim());
      return;
    }
    state.expandedFascicleSutraId = sutra.sutra_id;
    loadFascicle(sutra.sutra_id, 1);
  });
  rowWrap.appendChild(sBtn);

  if (inStock) {
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "sutra-del-btn";
    delBtn.innerHTML = UICO.trash;
    delBtn.title = "刪除此經本機原文與 AI 翻譯，退回雲端";
    delBtn.setAttribute("aria-label", `刪除 ${normalizeDisplayGlyphs(sutra.title)} 並退回雲端`);
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteLocalSutra(sutra);
    });
    rowWrap.appendChild(delBtn);
  }

  node.appendChild(rowWrap);

  if (isExpanded && (sutra.available_fascicles?.length || sutra.local_fascicles?.length)) {
    const fList = document.createElement("div");
    fList.className = "fascicle-list";
    const localNums = sutra.local_fascicles?.length
      ? [...sutra.local_fascicles].sort((a, b) => a - b)
      : [1];
    localNums.forEach((fNum) => {
      const fBtn = document.createElement("button");
      fBtn.className =
        "fascicle-btn" +
        (sutra.sutra_id === state.currentSutraId && fNum === state.currentFascicle ? " active" : "");
      fBtn.textContent = `卷第 ${fNum}（已入庫）`;
      fBtn.addEventListener("click", () => loadFascicle(sutra.sutra_id, fNum));
      fList.appendChild(fBtn);
    });
    // 虛擬卷入口（八十華嚴卷81普賢行願品）：列於卷列之後，點入跨經載入目標卷
    for (const vf of VIRTUAL_FASCICLES[sutra.sutra_id] || []) {
      const vBtn = document.createElement("button");
      vBtn.className =
        "fascicle-btn virtual-fascicle-btn" +
        (state.currentSutraId === vf.targetSutra && state.currentFascicle === vf.fascicle ? " active" : "");
      vBtn.textContent = vf.label;
      vBtn.title = `載入${vf.source}〈${vf.chapterLabel}〉全文`;
      vBtn.addEventListener("click", () => {
        state.expandedFascicleSutraId = sutra.sutra_id;
        loadFascicle(vf.targetSutra, vf.fascicle, null, { targetText: vf.anchor, chapterLabel: vf.chapterLabel });
      });
      fList.appendChild(vBtn);
    }
    // 章節捷徑（普門品、圓通章、行願品等）：已入庫佛經展開時一併列出
    for (const chapter of CHAPTER_SHORTCUTS[sutra.sutra_id] || []) {
      fList.appendChild(createChapterShortcutEl(sutra.sutra_id, chapter, { showSource: false }));
    }
    node.appendChild(fList);
  }

  return node;
}

function renderCatalogTree(query) {
  if (!state.catalog) return;
   const q = query.toLowerCase();
 const qn = normalizeDisplayGlyphs(q);
 const frag = document.createDocumentFragment();

  // 頂部集結區：「已入庫佛經」（置於阿含部之前，方便快速選讀與管理）
  const inStockSutras = [];
  for (const div of state.catalog.divisions || []) {
    for (const s of div.sutras || []) {
      if (!isSutraInStock(s)) continue;
      if (!q || s.title.toLowerCase().includes(q) || normalizeDisplayGlyphs(s.title).toLowerCase().includes(qn) || s.sutra_id.toLowerCase().includes(q)) {
        inStockSutras.push(s);
      }
    }
  }
  if (!q || inStockSutras.length > 0) {
    const stockDiv = document.createElement("div");
    stockDiv.className = "division-item instock-division open";

    const stockBtn = document.createElement("button");
    stockBtn.className = "division-btn";
    stockBtn.innerHTML = `<span>📚 已入庫佛經 <small style="opacity:0.75;font-weight:500;">(${inStockSutras.length})</small></span><span class="division-vol">本機已存</span>`;
    stockBtn.addEventListener("click", () => stockDiv.classList.toggle("open"));

    const stockList = document.createElement("div");
    stockList.className = "sutra-list";
    if (!inStockSutras.length) {
      const empty = document.createElement("div");
      empty.style.cssText = "font-size:12px;color:#8b8172;padding:4px 8px;";
      empty.textContent = "尚無已入庫佛經，點選下方「雲端」經典即自動入庫。";
      stockList.appendChild(empty);
    } else {
      inStockSutras.forEach((s) => stockList.appendChild(createSutraNodeEl(s)));
    }

    stockDiv.appendChild(stockBtn);
    stockDiv.appendChild(stockList);
    frag.appendChild(stockDiv);
  }

  // 「📿 常用經典」：置於阿含部之前，兩層收合（分類 → 經典／章節捷徑）
  const featuredEl = buildFeaturedSection(q);
  if (featuredEl) frag.appendChild(featuredEl);

  state.catalog.divisions.forEach((div) => {
    const matchingSutras = div.sutras.filter(
      (s) => !q || s.title.toLowerCase().includes(q) || normalizeDisplayGlyphs(s.title).toLowerCase().includes(qn) || s.sutra_id.toLowerCase().includes(q)
    );
    const divMatch = !q || div.name.toLowerCase().includes(q) || matchingSutras.length > 0;
    if (!divMatch) return;

    const sutrasToShow = q && !div.name.toLowerCase().includes(q) ? matchingSutras : div.sutras;
    const shouldOpen = Boolean(q);

    const divEl = document.createElement("div");
    divEl.className = "division-item" + (shouldOpen ? " open" : "");

    const btn = document.createElement("button");
    btn.className = "division-btn";
    btn.innerHTML = `<span>▸ ${escapeHtml(div.name)} <small style="opacity:0.7;font-weight:500;">(${sutrasToShow.length})</small></span><span class="division-vol">${escapeHtml(div.volumes)}</span>`;

    const listEl = document.createElement("div");
    listEl.className = "sutra-list";
    let rendered = false;

    const populateDivisionList = () => {
      if (rendered) return;
      rendered = true;
      if (sutrasToShow.length === 0) {
        const empty = document.createElement("div");
        empty.style.cssText = "font-size:12px;color:#8b8172;padding:3px 8px;";
        empty.textContent = "（目錄結構已預留）";
        listEl.appendChild(empty);
        return;
      }

      const listFrag = document.createDocumentFragment();
      sutrasToShow.forEach((sutra) => listFrag.appendChild(createSutraNodeEl(sutra)));
      listEl.appendChild(listFrag);
    };

    btn.addEventListener("click", () => {
      const opening = !divEl.classList.contains("open");
      if (opening) populateDivisionList();
      divEl.classList.toggle("open");
    });

    divEl.appendChild(btn);
    divEl.appendChild(listEl);
    if (shouldOpen) populateDivisionList();
    frag.appendChild(divEl);
  });

  els.catalogTree.innerHTML = "";
  els.catalogTree.appendChild(frag);
}

function closeKbSearchDropdown() {
  els.kbSearchDropdown.style.display = "none";
}

function scheduleKbIndexSearch(query) {
  if (state.kbSearchTimer) {
    clearTimeout(state.kbSearchTimer);
    state.kbSearchTimer = null;
  }
  if (!query || query.length < 2) {
    closeKbSearchDropdown();
    return;
  }
  state.kbSearchTimer = setTimeout(async () => {
    try {
      if (state.isBackendAvailable) {
        const data = await apiJson(`/api/kb/search?q=${encodeURIComponent(query)}&limit=18`);
        if (els.searchInput.value.trim() !== query) return;
        renderKbSearchDropdown(data);
      } else {
        // 純前端索引搜尋
        searchClientKb(query);
      }
    } catch {
      closeKbSearchDropdown();
    }
  }, 250);
}

function searchClientKb(query) {
   const q = query.trim().toLowerCase();
 const qn = normalizeDisplayGlyphs(q);
 const translations = [];
  const sentences = [];

  // 1. 當前卷已譯句子
  if (state.bundle?.translations) {
    for (const [sid, entry] of Object.entries(state.bundle.translations)) {
      const activeVer =
        entry.versions?.find((v) => v.version_id === entry.active_version_id) ||
        entry.versions?.[(entry.versions?.length || 1) - 1] ||
        {};
      const c = activeVer.content || {};
      const fullText = (entry.source_text || "") + (c.colloquial_translation || "") + (c.literal_translation || "");
      if (fullText.toLowerCase().includes(q) || normalizeDisplayGlyphs(fullText).toLowerCase().includes(qn)) {
        translations.push({
          sutra_id: state.currentSutraId,
          sutra_title: state.bundle.sutra?.sutra_title || state.currentSutraId,
          fascicle: state.currentFascicle,
          sentence_id: sid,
          source_text: entry.source_text || "",
          colloquial_translation: c.colloquial_translation || "",
          provider: activeVer.provider || "Gemini",
        });
      }
    }
  }

  // 2. 當前卷原文
  if (state.bundle?.sutra?.paragraphs) {
    for (const p of state.bundle.sutra.paragraphs) {
      for (const s of p.sentences || []) {
        if (s.text && (s.text.toLowerCase().includes(q) || normalizeDisplayGlyphs(s.text).toLowerCase().includes(qn))) {
          sentences.push({
            sutra_id: state.currentSutraId,
            sutra_title: state.bundle.sutra?.sutra_title || state.currentSutraId,
            fascicle: state.currentFascicle,
            sentence_id: s.sentence_id,
            para_index: p.index,
            text: s.text,
          });
        }
      }
    }
  }

  renderKbSearchDropdown({
    query,
    glossary: [],
    translations: translations.slice(0, 10),
    sentences: sentences.slice(0, 10),
    total: translations.length + sentences.length,
  });
}

function renderKbSearchDropdown(data) {
  const { query, glossary = [], translations = [], sentences = [], total = 0 } = data || {};
  if (!query || query.length < 2) {
    closeKbSearchDropdown();
    return;
  }

  let html = `<div class="kb-search-head">全庫索引檢索「${escapeHtml(query)}」・共 ${total} 筆（點擊跳轉）</div>`;

  if (total === 0) {
    html += `<div class="kb-search-empty">本地知識庫尚無符合「${escapeHtml(query)}」的經句、譯文或名相。</div>`;
    els.kbSearchDropdown.innerHTML = html;
    els.kbSearchDropdown.style.display = "block";
    return;
  }

  if (glossary.length) {
    html += `<div class="kb-search-group-title">佛學名相（${glossary.length}）</div>`;
    glossary.slice(0, 6).forEach((g) => {
      const f = g.first_seen_fascicle || 1;
      html += `
        <button type="button" class="kb-search-item" data-sutra="${escapeHtml(g.sutra_id)}" data-fascicle="${f}">
          <div class="kb-search-meta">${buildDisplayGlyphHtml(g.term)}｜${buildDisplayGlyphHtml(g.sutra_title)}（卷${f}）</div>
          <div class="kb-search-snippet">${buildDisplayGlyphHtml(g.explanation)}</div>
        </button>`;
    });
  }

  if (translations.length) {
    html += `<div class="kb-search-group-title">已存 AI 譯文（${translations.length}）</div>`;
    translations.slice(0, 6).forEach((t) => {
      html += `
        <button type="button" class="kb-search-item" data-sutra="${escapeHtml(t.sutra_id)}" data-fascicle="${t.fascicle}" data-sid="${escapeHtml(t.sentence_id)}">
          <div class="kb-search-meta">${escapeHtml(t.sutra_title)} 卷${t.fascicle}｜${escapeHtml(t.provider)}</div>
          <div class="kb-search-snippet">${buildDisplayGlyphHtml(t.source_text)} → ${buildDisplayGlyphHtml(Array.from(t.colloquial_translation || "").slice(0, 65).join(""))}</div>
        </button>`;
    });
  }

  if (sentences.length) {
    html += `<div class="kb-search-group-title">已入庫經文（${sentences.length}）</div>`;
    sentences.slice(0, 6).forEach((s) => {
      html += `
        <button type="button" class="kb-search-item" data-sutra="${escapeHtml(s.sutra_id)}" data-fascicle="${s.fascicle}" data-sid="${escapeHtml(s.sentence_id)}">
          <div class="kb-search-meta">${escapeHtml(s.sutra_title)} 卷${s.fascicle} 第${s.para_index}段</div>
          <div class="kb-search-snippet">${buildDisplayGlyphHtml(s.text)}</div>
        </button>`;
    });
  }

  els.kbSearchDropdown.innerHTML = html;
  els.kbSearchDropdown.style.display = "block";

  els.kbSearchDropdown.querySelectorAll(".kb-search-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sutraId = btn.dataset.sutra;
      const fascicle = parseInt(btn.dataset.fascicle || "1", 10);
      const sid = btn.dataset.sid || null;
      jumpToSearchResult(sutraId, fascicle, sid);
    });
  });
}

async function jumpToSearchResult(sutraId, fascicle, sentenceId = null) {
  closeKbSearchDropdown();
  if (sutraId === state.currentSutraId && fascicle === state.currentFascicle) {
    if (sentenceId) {
      state.lockedSentenceId = sentenceId;
      state.activeSentenceId = sentenceId;
      syncSentenceHighlight();
      renderAnalysisPanel();
      alignCommentaryToSentence(sentenceId);
      // Ver1.95：同卷搜尋跳轉與跨卷載入共用定位排程（版面穩定後定位校正）
      scheduleSentencePositioning(sentenceId);
    }
    return;
  }
  await loadFascicle(sutraId, fascicle, sentenceId);
}

function getCurrentTranslationPath() {
  if (!state.isBackendAvailable) {
    return `本機 IndexedDB (個人儲存) / ${state.currentSutraId} 卷${state.currentFascicle}`;
  }
  return state.bundle?.storage_paths?.translation_file || "translation_kb/canons/...";
}

let _mastersRegistryCache = null;

async function getMastersRegistryClient() {
  if (_mastersRegistryCache) return _mastersRegistryCache;
  try {
    const res = await fetch(`./data/masters_registry.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" });
    if (res.ok) {
      _mastersRegistryCache = await res.json();
      return _mastersRegistryCache;
    }
  } catch {}
  return { masters: [] };
}

function findCatalogSutraMeta(sutraId) {
  for (const div of state.catalog?.divisions || []) {
    const found = (div.sutras || []).find((s) => s.sutra_id === sutraId);
    if (found) return found;
  }
  return null;
}

function splitSentencesZhClient(text) {
  const cleaned = String(text || "")
    .replace(/\[\*\]|\[＊\]/g, "")
    .replace(/\s+/g, "")
    .trim();
  if (!cleaned) return [];
  // 不用 lookbehind（Safari <16.4 會 SyntaxError 導致整支程式無法執行）：
  // 手動掃描，在句末標點（可帶一個收尾括號）之後切分。
  const parts = [];
  let cur = "";
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    cur += ch;
    if ("。；？！".includes(ch)) {
      const next = cleaned[i + 1];
      if (next && "」』）".includes(next)) {
        cur += next;
        i++;
      }
      parts.push(cur);
      cur = "";
    }
  }
  if (cur) parts.push(cur);
  const result = [];
  for (const raw of parts) {
    const p = raw.trim();
    if (!p) continue;
    if (result.length && /^[」』）”。；？！，、：]+$/.test(p)) {
      result[result.length - 1] += p;
    } else {
      result.push(p);
    }
  }
  return result;
}

async function fetchSutraFascicleFromGitHubClient(sutraId, fascicle) {
  const m = String(sutraId || "").trim().match(/^([A-Z]+)(\d+)n\d+[A-Za-z]?$/);
  if (!m) {
    throw new Error(`無法推導 CBETA GitHub 路徑：${sutraId}`);
  }
  const canon = m[1];
  const vol = `${m[1]}${m[2]}`;
  const url = `https://raw.githubusercontent.com/cbeta-git/xml-p5a/master/${canon}/${vol}/${sutraId}.xml`;

  let xmlText = _githubXmlCache.get(sutraId);
  if (!xmlText) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`從 CBETA GitHub 下載經文失敗（HTTP ${res.status}）`);
    xmlText = await res.text();
    _githubXmlCache.set(sutraId, xmlText);
  }

  const rawParas = extractJuanFromXmlP5aClient(xmlText, fascicle, sutraId);
  if (!rawParas.length) {
    throw new Error(`CBETA (${sutraId}) 查無第 ${fascicle} 卷內容`);
  }

  const paragraphs = [];
  for (const rp of rawParas) {
    const paraId = `${sutraId}_${String(fascicle).padStart(3, "0")}_p${String(paragraphs.length + 1).padStart(4, "0")}`;
    const sents = rp.type === "heading" ? [rp.text] : splitSentencesZhClient(rp.text);
    if (!sents.length) continue;
    paragraphs.push({
      paragraph_id: paraId,
      index: paragraphs.length + 1,
      type: rp.type,
      sentences: sents.map((sText, idx) => ({
        sentence_id: `${paraId}_s${String(idx + 1).padStart(3, "0")}`,
        index: idx + 1,
        text: sText,
      })),
    });
  }

  const meta = findCatalogSutraMeta(sutraId);
  return {
    schema_version: "1.0",
    parser_version: 3,
    source: `CBETA GitHub xml-p5a (${sutraId}.xml)`,
    sutra_id: sutraId,
    sutra_title: meta?.title || sutraId,
    edition: `${meta?.fascicle_count || fascicle}卷本`,
    translator: meta?.translator || "",
    fascicle,
    fascicle_count: Number(meta?.fascicle_count) || fascicle,
    fascicle_title: `卷第${fascicle}`,
    paragraphs,
  };
}

let _cbetaCommIndexCache = null;

async function getCbetaCommentariesIndex() {
  if (_cbetaCommIndexCache) return _cbetaCommIndexCache;
  try {
    const res = await fetch(`./data/cbeta_commentaries_index.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" });
    if (res.ok) {
      _cbetaCommIndexCache = await res.json();
      return _cbetaCommIndexCache;
    }
  } catch {}
  _cbetaCommIndexCache = { items: [] };
  return _cbetaCommIndexCache;
}

function buildSutraTitleKeywords(sutraTitle) {
  const raw = String(sutraTitle || "").replace(/（.*?）|\(.*?\)/g, "").trim();
  const stripped = raw
    .replace(/^(?:佛說|大方廣佛|大方廣|大佛頂如來密因修證了義諸菩薩萬行首|大佛頂|大方等大集|大方等|佛垂般|大乘|聖|御製|六祖大師法寶|六祖大師)/, "")
    .trim();
  const noSuffix = stripped.replace(/(?:經|論|律|戒本|陀羅尼經)$/, "").trim();
  const candidates = [];
  for (const k of [raw, stripped, noSuffix, noSuffix.slice(0, 4), noSuffix.slice(0, 3), noSuffix.slice(0, 2)]) {
    if (k && k.length >= 2 && !candidates.includes(k)) candidates.push(k);
  }
  return candidates;
}

async function findDynamicCommentariesForSutra(sutraId, sutraTitle) {
  const idx = await getCbetaCommentariesIndex();
  const items = idx.items || [];
  if (!items.length) return [];

  const keywords = buildSutraTitleKeywords(sutraTitle);
  if (!keywords.length) return [];

  const selfWork = String(sutraId || "").replace(/^([A-Z]+)\d+n/, "$1");
  const scored = [];
  for (const row of items) {
    const [cbetaId, workCode, title, byline, juans, dynasty] = row;
    if (!cbetaId || workCode === selfWork || cbetaId === sutraId) continue;

    let score = 0;
    for (let i = 0; i < keywords.length; i++) {
      const kw = keywords[i];
      if (title.includes(kw)) {
        // 越接近完整經名得分越高
        score = Math.max(score, (keywords.length - i) * 20 + kw.length * 4);
        break;
      }
    }
    if (!score) continue;

    // 偏好主流註疏／直解／箋註／講記，略降純科文／摘要權重
    if (/(?:直解|箋註|要解|講記|大疏|義疏|通義|玄贊|文句|疏|註|注)/.test(title)) score += 12;
    if (/(?:科文|科|摘要|略|目錄|序)/.test(title)) score -= 10;
    scored.push({ score, row });
  }

  scored.sort((a, b) => b.score - a.score || b.row[4] - a.row[4]);
  return scored.slice(0, 12).map(({ row }, i) => {
    const [cbetaId, workCode, title, byline, juans, dynasty] = row;
    const cleanByline = (byline || "古大德").replace(/^(?:唐|宋|元|明|清|隋|晉|梁|陳|陳隋|北魏|北齊|新羅|民國)\s*/, "");
    return {
      master_id: `cbeta_auto_${workCode}`,
      sutra_id: sutraId,
      dynasty: dynasty || "",
      name: cleanByline || "古大德",
      work_title: title.startsWith("《") ? title : `《${title}》`,
      cbeta_id: cbetaId,
      primary_work: workCode,
      total_juans: Number(juans) || 1,
      target_edition: sutraId,
      target_edition_label: "CBETA 自動檢索",
      description: `自動檢索自 CBETA 全藏註疏索引（${cbetaId}）並由 GitHub 鏡像即時載入。`,
      default_selected: i === 0,
    };
  });
}

const PRELOADED_CANON_TRANSLATION_DIRS = {
  T24n1484: "T_11_律部/T24n1484_梵網經（菩薩戒本）",
  T12n0360: "T_06_寶積部/T12n0360_佛說無量壽經",
  T14n0450: "T_09_經集部/T14n0450_藥師琉璃光如來本願功德經",
  T12n0353: "T_06_寶積部/T12n0353_勝鬘師子吼一乘大方便方廣經",
  T16n0676: "T_09_經集部/T16n0676_解深密經",
  T09n0262: "T_04_法華部/T09n0262_妙法蓮華經",
  T32n1666: "T_16_論集部/T32n1666_大乘起信論",
  T12n0366: "T_06_寶積部/T12n0366_佛說阿彌陀經",
  T17n0839: "T_09_經集部/T17n0839_占察善惡業報經",
  T16n0670: "T_09_經集部/T16n0670_楞伽阿跋多羅寶經",
  T10n0279: "T_05_華嚴部/T10n0279_大方廣佛華嚴經（八十華嚴）",
  T19n0945: "T_10_密教部/T19n0945_楞嚴經",
  T08n0235: "T_03_般若部/T08n0235_金剛般若波羅蜜經",
  T08n0251: "T_03_般若部/T08n0251_般若波羅蜜多心經",
  T17n0842: "T_09_經集部/T17n0842_大方廣圓覺修多羅了義經",
  T14n0475: "T_09_經集部/T14n0475_維摩詰所說經",
  T13n0411: "T_08_大集部/T13n0411_大乘大集地藏十輪經",
  T48n2008: "T_20_諸宗部/T48n2008_六祖大師法寶壇經",
  T48n2010: "T_20_諸宗部/T48n2010_信心銘",
  T48n2014: "T_20_諸宗部/T48n2014_永嘉證道歌",
  T13n0412: "T_08_大集部/T13n0412_地藏菩薩本願經",
  T14n0452: "T_09_經集部/T14n0452_佛說觀彌勒菩薩上生兜率天經",
  T14n0454: "T_09_經集部/T14n0454_佛說彌勒下生成佛經",
  T12n0365: "T_06_寶積部/T12n0365_佛說觀無量壽佛經",
  T26n1524: "T_12_釋經論部/T26n1524_無量壽經優婆提舍願生偈",
  T12n0374: "T_07_涅槃部/T12n0374_大般涅槃經（北本）",
};

function computeClientLocalFascicles(sutraId, customNums = [], extraFascicles = []) {
  const hasPreloadedVol1 =
    Boolean(PRELOADED_CANON_TRANSLATION_DIRS[sutraId]) && !getHiddenPreloadedSet().has(sutraId);
  const base = hasPreloadedVol1 ? [1] : [];
  return Array.from(new Set([...base, ...(customNums || []), ...extraFascicles]))
    .filter((n) => Number.isInteger(n) && n > 0)
    .sort((a, b) => a - b);
}

function extractTranslationEntriesMap(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return {};
  if (data.entries && typeof data.entries === "object" && !Array.isArray(data.entries)) {
    return data.entries;
  }
  if (data.translations && typeof data.translations === "object" && !Array.isArray(data.translations)) {
    return data.translations;
  }
  const out = {};
  for (const [k, v] of Object.entries(data)) {
    if (
      v &&
      typeof v === "object" &&
      !Array.isArray(v) &&
      (Array.isArray(v.versions) || v.content || v.colloquial_translation || v.literal_translation)
    ) {
      out[k] = v;
    }
  }
  return out;
}

function normalizeSutraMatchText(text) {
   const raw = applyGlyphMapForMatch(text)
.replace(/\[\*\]|\[＊\]/g, "")
    .replace(/\[[^\]]+\]/g, "")
    .replace(/\s+/g, "");
  const stripped = raw.replace(/[，、。；？！：「」『』（）()《》〈〉【】〔〕—…·\-"'`~\d]/g, "");
  return stripped || raw;
}

function getActiveTranslationContent(entry) {
  if (!entry || typeof entry !== "object") return {};
  if (Array.isArray(entry.versions) && entry.versions.length) {
    const active =
      entry.versions.find((v) => v.version_id === entry.active_version_id) ||
      entry.versions[entry.versions.length - 1];
    return active?.content || {};
  }
  return entry.content || entry;
}

function mergeTwoTranslationEntries(e1, e2, targetSentenceId, targetText) {
  const c1 = getActiveTranslationContent(e1);
  const c2 = getActiveTranslationContent(e2);
  const baseVer =
    (Array.isArray(e1?.versions) && e1.versions[e1.versions.length - 1]) ||
    (Array.isArray(e2?.versions) && e2.versions[e2.versions.length - 1]) ||
    {};
  const seenTerms = new Set();
  const terms = [];
  for (const t of [...(c1.terms || []), ...(c2.terms || [])]) {
    const key = String(t?.term || "").trim();
    if (key && !seenTerms.has(key)) {
      seenTerms.add(key);
      terms.push(t);
    }
  }
  const joinPart = (a, b, sep = "") => [String(a || "").trim(), String(b || "").trim()].filter(Boolean).join(sep);
  return {
    sentence_id: targetSentenceId,
    source_text: targetText,
    active_version_id: "v_merged_1",
    versions: [
      {
        version_id: "v_merged_1",
        provider: baseVer.provider || "muse",
        model: baseVer.model || "muse-spark",
        created_at: baseVer.created_at || new Date().toISOString(),
        content: {
          literal_translation: joinPart(c1.literal_translation, c2.literal_translation, ""),
          colloquial_translation: joinPart(c1.colloquial_translation, c2.colloquial_translation, ""),
          dharma_analysis: joinPart(c1.dharma_analysis, c2.dharma_analysis, " "),
          terms,
        },
      },
    ],
  };
}

function hammingDistanceAtMostOne(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      diff += 1;
      if (diff > 1) return false;
    }
  }
  return diff <= 1;
}

function alignTranslationsToSutra(sutraObj, rawTranslations) {
  if (!rawTranslations || typeof rawTranslations !== "object") return {};
  const rawKeys = Object.keys(rawTranslations);
  if (!rawKeys.length) return {};

  const allSents = [];
  for (const p of sutraObj?.paragraphs || []) {
    for (const s of p.sentences || []) {
      if (!s?.sentence_id) continue;
      allSents.push({
        sentence_id: s.sentence_id,
        text: s.text || "",
        norm: normalizeSutraMatchText(s.text || ""),
      });
    }
  }
  if (!allSents.length) return rawTranslations;

  const aligned = {};
  const consumedRawKeys = new Set();

  // Pass 1：精確 sentence_id + 原文正規化驗證（防止段落序號偏移導致錯配）
  for (const s of allSents) {
    const entry = rawTranslations[s.sentence_id];
    if (!entry) continue;
    const entryNorm = entry.source_text ? normalizeSutraMatchText(entry.source_text) : "";
    if (!entryNorm || entryNorm === s.norm) {
      aligned[s.sentence_id] = entry;
      consumedRawKeys.add(s.sentence_id);
    }
  }

  // Pass 2：依順序以正規化原文比對剩餘未消耗譯文（修正 [＊] 標記或 XML/HTML 段落編號偏移）
  const unconsumedList = [];
  const byNorm = new Map();
  for (const rk of rawKeys) {
    if (consumedRawKeys.has(rk)) continue;
    const entry = rawTranslations[rk];
    if (!entry || typeof entry !== "object") continue;
    const norm = normalizeSutraMatchText(entry.source_text || "");
    const rec = { key: rk, entry, norm, used: false };
    unconsumedList.push(rec);
    if (norm) {
      if (!byNorm.has(norm)) byNorm.set(norm, []);
      byNorm.get(norm).push(rec);
    }
  }

  for (const s of allSents) {
    if (aligned[s.sentence_id] || !s.norm) continue;
    const queue = byNorm.get(s.norm);
    while (queue && queue.length) {
      const rec = queue.shift();
      if (rec.used) continue;
      rec.used = true;
      aligned[s.sentence_id] = { ...rec.entry, sentence_id: s.sentence_id };
      break;
    }
  }

  // Pass 3：容錯比對（處理 2 句併 1 句、1 句拆 2 句、單字缺字組字差異與長句包含）
  const remainingEntries = unconsumedList.filter((r) => !r.used && r.norm);
  if (remainingEntries.length) {
    for (let i = 0; i < allSents.length; i++) {
      const s = allSents[i];
      if (aligned[s.sentence_id] || s.norm.length < 4) continue;

      // 3a: 兩個連續未配對客戶端句併成一條預置譯文
      const nextS = i + 1 < allSents.length ? allSents[i + 1] : null;
      if (nextS && !aligned[nextS.sentence_id] && nextS.norm) {
        const pairNorm = s.norm + nextS.norm;
        const hit = remainingEntries.find((r) => !r.used && r.norm === pairNorm);
        if (hit) {
          hit.used = true;
          aligned[s.sentence_id] = { ...hit.entry, sentence_id: s.sentence_id };
          aligned[nextS.sentence_id] = { ...hit.entry, sentence_id: nextS.sentence_id };
          continue;
        }
      }

      // 3b: 一條客戶端句等於兩條連續預置譯文合併
      let mergedHit = false;
      for (let j = 0; j + 1 < remainingEntries.length; j++) {
        const r1 = remainingEntries[j];
        const r2 = remainingEntries[j + 1];
        if (r1.used || r2.used) continue;
        if (r1.norm + r2.norm === s.norm) {
          r1.used = true;
          r2.used = true;
          aligned[s.sentence_id] = mergeTwoTranslationEntries(r1.entry, r2.entry, s.sentence_id, s.text);
          mergedHit = true;
          break;
        }
      }
      if (mergedHit) continue;

      // 3c: 單字缺字（<g> / 異體字）容錯（長度 >= 6 且 Hamming 距離 <= 1）
      if (s.norm.length >= 6) {
        const near = remainingEntries.find((r) => !r.used && hammingDistanceAtMostOne(r.norm, s.norm));
        if (near) {
          near.used = true;
          aligned[s.sentence_id] = { ...near.entry, sentence_id: s.sentence_id };
          continue;
        }
      }

      // 3d: 長句包含容錯（長度 >= 10）
      if (s.norm.length >= 10) {
        const sub = remainingEntries.find(
          (r) => !r.used && r.norm.length >= 10 && (r.norm.includes(s.norm) || s.norm.includes(r.norm))
        );
        if (sub) {
          sub.used = true;
          aligned[s.sentence_id] = { ...sub.entry, sentence_id: s.sentence_id };
        }
      }
    }
  }

  return aligned;
}

async function fetchPreloadedCanonTranslations(sutraId, fascicle) {
  const dir = PRELOADED_CANON_TRANSLATION_DIRS[sutraId];
  if (!dir) return {};
  const pad3 = String(fascicle).padStart(3, "0");
  try {
    const res = await fetch(`./data/canons/${dir}/translations/${pad3}.json?v=${encodeURIComponent(APP_VERSION)}`, {
      cache: "no-cache",
    });
    if (!res.ok) return {};
    const data = await res.json();
    return extractTranslationEntriesMap(data);
  } catch {
    return {};
  }
}

// 預載段導讀（導讀式區段：契嵩贊/附錄等不逐句全譯的段落，guides/NNN.json 以段落 id 為鍵）。
// 與 IDB commentary_guides（使用者端 AI 生成導讀）是兩回事，故欄名 preloadedGuides 區隔。
async function fetchPreloadedGuides(sutraId, fascicle) {
  const dir = PRELOADED_CANON_TRANSLATION_DIRS[sutraId];
  if (!dir) return {};
  const pad3 = String(fascicle).padStart(3, "0");
  try {
    const res = await fetch(`./data/canons/${dir}/guides/${pad3}.json?v=${encodeURIComponent(APP_VERSION)}`, {
      cache: "no-cache",
    });
    if (!res.ok) return {};
    const data = await res.json();
    return data && typeof data.guides === "object" && data.guides ? data.guides : {};
  } catch {
    return {};
  }
}

function renderGuideBodyHtml(body) {
  return String(body || "")
    .split(/\n{2,}/)
    .map((para) => {
      const html = buildDisplayGlyphHtml(para.trim())
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\n/g, "<br>");
      return html ? `<p>${html}</p>` : "";
    })
    .join("");
}

// 依句 id 的段落 id 查預載導讀；withBar=true 時加來源列（無譯文分支用），
// entry 分支則以段導讀區塊附於四欄譯文之後（關鍵句的導讀同樣可達，如贊題段的總說）。
function buildPreloadedGuideHtml(sid, withBar) {
  const guides = state.bundle?.preloadedGuides;
  if (!guides) return "";
  const m = /_(p\d{4})_s\d{3}$/.exec(sid || "");
  if (!m) return "";
  const guide = guides[m[1]];
  if (!guide || !guide.body) return "";
  const paraNum = parseInt(m[1].slice(1), 10);
  const kind = paraNum < 100 ? "契嵩贊" : "附錄";
  const barHtml = withBar
    ? `<div class="ai-source-bar"><span class="ai-source-meta">${UICO.book}導讀（${kind}）</span></div>`
    : "";
  return `
      ${barHtml}
      <div class="section-block"><h4>${UICO.book}段導讀（${kind}）｜${buildDisplayGlyphHtml(guide.title || "段導讀")}</h4>${renderGuideBodyHtml(guide.body)}</div>
    `;
}

async function buildClientBundleFromSutra(sutraId, fascicle, sutraObj, fetchedFromCbeta) {
  const meta = findCatalogSutraMeta(sutraId);
  const registry = await getMastersRegistryClient();
  const masters = (registry.masters || []).filter(
    (m) => m.sutra_id === sutraId || (Array.isArray(m.applicable_sutras) && m.applicable_sutras.includes(sutraId))
  );
  const customNums = await dbHelper.listCustomFascicles(sutraId).catch(() => []);
  const mergedLocal = computeClientLocalFascicles(sutraId, customNums, [fascicle]);
  const rawPreloaded = await fetchPreloadedCanonTranslations(sutraId, fascicle);
  const alignedTranslations = alignTranslationsToSutra(sutraObj, rawPreloaded);
  const preloadedGuides = await fetchPreloadedGuides(sutraId, fascicle);

  return {
    sutra: sutraObj,
    masters,
    commentaries: {},
    translations: alignedTranslations,
    preloadedGuides,
    fascicle_count: Number(sutraObj.fascicle_count || meta?.fascicle_count || fascicle),
    local_fascicles: mergedLocal,
    fetched_from_cbeta: fetchedFromCbeta,
  };
}

let _cbetaToastTimer = null;

function hideCbetaToast() {
  if (_cbetaToastTimer) {
    clearTimeout(_cbetaToastTimer);
    _cbetaToastTimer = null;
  }
  if (els.cbetaToast) els.cbetaToast.style.display = "none";
}

function showCbetaToast(baseMsg, seconds = 5) {
  hideCbetaToast();
  if (!els.cbetaToast) return;
  // Ver1.76：toast 須在 body 層才看得見——若節點不在 body（例如被搬回 #appShell 內），
  // 首頁時 appShell display:none 會連提示一併藏掉（首頁分享無回饋的根因），顯示前先搬回 body。
  if (els.cbetaToast.parentElement !== document.body) document.body.appendChild(els.cbetaToast);
  els.cbetaToast.textContent = baseMsg;
  els.cbetaToast.style.display = "block";
  if (seconds && seconds > 0) {
    _cbetaToastTimer = setTimeout(() => {
      hideCbetaToast();
    }, seconds * 1000);
  }
}

// ---------- 載入經卷 ----------
async function loadFascicle(sutraId, fascicle, targetSentenceId = null, options = {}) {
  // Ver1.95：新載入取代舊跳轉待校正（有目標句時於渲染後重新排程）
  cancelSentencePositioning();
  // Ver1.74：載入經文即回到閱讀畫面；引導進行中切卷/切經 → 中止引導並標完成（不卡死）
  ensureReaderVisible();
  if (guideState.active) finishReaderGuide(true);
  if (!options.keepAudioAliveForAutoNext) {
    stopSutraTts();
  }
  stopBatchTranslate(true);
  const sutraChanged = state.currentSutraId !== sutraId;
  state.currentSutraId = sutraId;
  state.currentFascicle = fascicle;
  state.activeSentenceId = null;
  state.lockedSentenceId = null;
  state.commCursorIdx = 0;
  state.commAlignedIdx = null;
  state.commMatchedPhrase = null;
  hideCbetaToast();
  // Ver2.15：切經切卷即失效進行中的全經搜尋（generation token，舊結果不得覆蓋新狀態）
  state.mobileSutraSearchToken = (state.mobileSutraSearchToken || 0) + 1;

  els.sutraContent.innerHTML = `
    <div class="empty-state">
      <p class="empty-title">載入 ${escapeHtml(sutraId)} 第 ${fascicle} 卷中...</p>
      <p class="empty-desc">首次開啟未預載卷次將自動從 CBETA 官方鏡像下載並存於瀏覽器本機。</p>
    </div>`;

  let bundle;
  if (state.isBackendAvailable) {
    try {
      bundle = await apiJson(`/api/sutras/${sutraId}/fascicles/${fascicle}`);
    } catch (err) {
      markBackendUnavailable(err);
    }
  }

  if (!bundle) {
    // Tier 1：優先讀取已預載的靜態 Bundle（若使用者已手動刪除退回雲端則略過預載檔）
    if (!getHiddenPreloadedSet().has(sutraId)) {
      try {
        const res = await fetch(`./data/bundles/${sutraId}_${fascicle}.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" });
        if (res.ok) {
          bundle = await res.json();
          const customNums = await dbHelper.listCustomFascicles(sutraId).catch(() => []);
          bundle.local_fascicles = computeClientLocalFascicles(sutraId, customNums, [fascicle]);
        }
      } catch {}
    }

    // Tier 2：讀取瀏覽器 IndexedDB 已快取的自載經卷（parser_version < 3 者自動重抓：Ver1.94 CB 缺字補齊，舊快取含丟字/舊 ◈）
    if (!bundle) {
      try {
        const cachedSutra = await dbHelper.getCustomFascicle(sutraId, fascicle);
        if (cachedSutra && Number(cachedSutra.parser_version || 1) >= 3) {
          bundle = await buildClientBundleFromSutra(sutraId, fascicle, cachedSutra, false);
        }
      } catch {}
    }

    // Tier 3：自動從 CBETA 官方 GitHub (xml-p5a) 即時下載解析並存入 IndexedDB
    if (!bundle) {
      try {
        els.sutraContent.innerHTML = `
          <div class="empty-state">
            <p class="empty-title">正在從 CBETA 官方鏡像下載 ${escapeHtml(sutraId)} 第 ${fascicle} 卷...</p>
            <p class="empty-desc">下載完成後將自動斷句並永久快取於本機瀏覽器 IndexedDB，下次開啟 0ms 秒開。</p>
          </div>`;
        const fetchedSutra = await fetchSutraFascicleFromGitHubClient(sutraId, fascicle);
        await dbHelper.saveCustomFascicle(sutraId, fascicle, fetchedSutra).catch(() => {});
        removeHiddenPreloaded(sutraId);
        bundle = await buildClientBundleFromSutra(sutraId, fascicle, fetchedSutra, true);
      } catch (err) {
        els.sutraContent.innerHTML = `<div class="error-box">⚠️ 載入第 ${fascicle} 卷失敗：${escapeHtml(err.message)}</div>`;
        return;
      }
    }

    // 標記內建預載譯文版本來源，並無損合併本機 IndexedDB 個人譯文（保留 V2／V3 供切換，AI V1 不合併）
    for (const entry of Object.values(bundle.translations || {})) {
      tagEntryVersionsOrigin(entry, "builtin");
    }
    try {
      const localTrans = await dbHelper.getTranslationsForFascicle(sutraId, fascicle);
      const mergedMap = { ...(bundle.translations || {}) };
      for (const [sid, localEntry] of Object.entries(localTrans || {})) {
        mergedMap[sid] = mergePreloadedAndLocalEntry(mergedMap[sid], localEntry);
      }
      bundle.translations = mergedMap;
    } catch {
      // IndexedDB 若失敗不阻塞基本經文閱讀
    }
  }

  state.bundle = bundle;

  // Ver2.13 目標句驗證（提前至品級預設選註疏之前）：外來 id 不得參與選註疏/選取
  if (targetSentenceId && !findSentenceText(targetSentenceId)) {
    targetSentenceId = null;
  }

  if (bundle.fetched_from_cbeta) {
    showCbetaToast(
      `✓ 已自動從 CBETA 下載「${normalizeDisplayGlyphs(bundle.sutra.sutra_title)}」第 ${fascicle} 卷，並永久存入本地知識庫！`,
      5
    );
  }

  // 以本次 bundle 回傳的最新已入庫卷次，即時同步左側目錄樹
  syncCatalogLocalFascicles(sutraId, bundle.local_fascicles);

  // 若本經未在預錄名錄（masters_registry.json）中，自動從 CBETA 全藏註疏索引（999 部）動態配對古大德註疏
  if (!(bundle.masters && bundle.masters.length)) {
    const autoMasters = await findDynamicCommentariesForSutra(sutraId, bundle.sutra?.sutra_title || sutraId);
    if (autoMasters.length) {
      bundle.masters = autoMasters;
    }
  }

  // 決定預設精讀的單一古大德（依據大師 role=basis 不進註疏框，如夢參講述）
  const displayableMasters = (bundle.masters || []).filter(isDisplayableMaster);
  const validIds = new Set(displayableMasters.map((m) => m.master_id));
  if (sutraChanged) state.masterSelectionManual = false;
  if (sutraChanged || !state.selectedMasterId || !validIds.has(state.selectedMasterId)) {
    const defMaster = displayableMasters.find((m) => m.default_selected) || displayableMasters[0];
    state.selectedMasterId = defMaster ? defMaster.master_id : null;
    state.masterSelectionManual = false;
  }
  // Ver1.92 品級預設：未手動選過註疏時，依目標句所在品段預選（如普門品段預選《會義》），
  // 避免先載全經預設註疏再被對齊流程改選；無目標句時維持全經預設，點句後由對齊流程接手。
  if (!state.masterSelectionManual && targetSentenceId) {
    const desiredId = resolveDefaultMasterIdForSentence(targetSentenceId);
    if (desiredId && validIds.has(desiredId)) state.selectedMasterId = desiredId;
  }

  const mobileBrandSutra = document.getElementById("mobileBrandSutraTitle");
  if (mobileBrandSutra) {
    // Ver2.14：頂欄顯示簡稱（全名放 title 提示）；目錄/經卡仍用全名
    mobileBrandSutra.textContent = normalizeDisplayGlyphs(topbarSutraShortTitle(bundle));
    mobileBrandSutra.title = normalizeDisplayGlyphs(bundle.sutra?.sutra_title || "大正新脩大藏經");
  }

  renderFascicleSwitcher();
  updateKbStats();
  renderCatalogTree(els.searchInput.value.trim());
  renderMastersChips();
  renderSutraContent();

  // 章節捷徑：依章節開頭文字找出起始句
  let anchoredByText = false;
  if (!targetSentenceId && options.targetText) {
    targetSentenceId = findSentenceIdByAnchor(bundle.sutra, options.targetText);
    anchoredByText = Boolean(targetSentenceId);
    if (!targetSentenceId) {
      showCbetaToast(`⚠️ 已載入第 ${fascicle} 卷，但找不到〈${options.chapterLabel || "章節"}〉開頭，請手動捲動查找。`, 5);
    }
  }

  // Ver2.13 目標句驗證：targetSentenceId 不在新 bundle 經句中（續讀/搜尋殘留的外來 id）時
  // 不得設為 active/locked（譯文面板會原文空白誤顯「尚無譯文」），改走 initialId 路徑。
  if (targetSentenceId && !findSentenceText(targetSentenceId)) {
    targetSentenceId = null;
  }

  if (targetSentenceId) {
    state.activeSentenceId = targetSentenceId;
    state.lockedSentenceId = targetSentenceId;
    renderAnalysisPanel();
    syncSentenceHighlight();
    // Ver1.95：不在此立刻捲動——手機分頁/句列/非同步重渲染尚未穩定，
    // 改以共用定位排程在版面穩定後定位並延遲校正（框1/接著讀/搜尋同一路徑）。
    scheduleSentencePositioning(targetSentenceId);
  } else {
    const mainStartId = findMainSutraStartSentenceId(bundle.sutra?.paragraphs);
    const firstCachedId = Object.keys(bundle.translations || {})[0];
    const initialId = [mainStartId, firstCachedId].find((id) => id && findSentenceText(id)) || null;
    if (initialId) {
      state.activeSentenceId = initialId;
      renderAnalysisPanel();
      syncSentenceHighlight();
    } else {
      renderAnalysisPanel();
    }
    els.sutraContent.scrollTop = 0;
  }
  // Ver2.19：切卷/載入新卷後進度歸零重算（依新卷目前句）
  refreshReadingProgress();

  // 手機版選完經文／卷次後自動收起左側目錄抽屜並切回經文頁
  if (isMobileViewport()) {
    toggleMobileDrawer(false);
    mobileUiState.sentenceBarDismissedId = null;
    setMobileTab("sutra");
  }
  if (anchoredByText) {
    // Ver1.95：章節錨點與一般跳轉共用定位排程（抽屜收起後版面穩定再定位校正）
    scheduleSentencePositioning(targetSentenceId);
    showCbetaToast(`📍 已跳到〈${options.chapterLabel || "章節"}〉開頭。`, 3);
  }

  // 非同步載入此卷之 g2pW 離線靜態上下文破音表（僅約 3～10 KB，不阻斷閱讀）
  ensureG2pwForFascicle(sutraId, fascicle).catch(() => {});

  // 同步載入所選古大德的對應整卷註疏全文；若為自動連播下一卷則背景載入不阻塞朗讀啟動
  if (state.selectedMasterId) {
    if (options.keepAudioAliveForAutoNext) {
      loadCommentaryFulltext(state.selectedMasterId, null).catch(() => {});
    } else {
      // 註疏載入失敗不拖垮經文閱讀：經文此時已渲染，僅在註疏區顯示錯誤
      await loadCommentaryFulltext(state.selectedMasterId, null).catch((e) => {
        console.warn("commentary load failed:", e);
        if (els.commAlignBadge) els.commAlignBadge.textContent = "註疏載入失敗";
        if (els.commFullBody) {
          els.commFullBody.innerHTML = `<div class="error-box">⚠️ 載入註疏失敗：${escapeHtml(e?.message || String(e))}</div>`;
        }
      });
    }
  } else {
    state.commFull = null;
    state.commCursorIdx = 0;
    state.commAlignedIdx = null;
    state.commMatchedPhrase = null;
    const sutraTitleStr = bundle.sutra?.sutra_title || sutraId;
    els.commMasterTitle.textContent = "本經尚無預錄古大德註疏";
    els.commAlignBadge.textContent = "可線上搜尋";
    els.commAlignBadge.className = "align-badge hold";
    els.commJuanSelect.innerHTML = "";
    els.prevCommJuanBtn.disabled = true;
    els.nextCommJuanBtn.disabled = true;
    els.commFullBody.innerHTML = `
      <div class="empty-state" style="padding:24px;">
        <p class="empty-title" style="font-size:14px;">《${buildDisplayGlyphHtml(sutraTitleStr)}》尚未預錄古大德註疏</p>
        <p class="empty-desc" style="font-size:12.5px;margin:0 0 12px;">可點擊下方按鈕即時向 CBETA 檢索相關古大德註疏並直接載入閱讀；左側經文、朗讀與 AI 白話翻譯均可正常使用。</p>
        <button id="searchCbetaCommBtn" type="button" class="primary-btn">${UICO.search}向 CBETA 搜尋相關古大德註疏</button>
        <div id="cbetaDynamicMastersList" style="margin-top:12px;text-align:left;"></div>
      </div>`;
    document.getElementById("searchCbetaCommBtn")?.addEventListener("click", () => {
      searchDynamicCbetaCommentaries(sutraId, sutraTitleStr);
    });
  }

  // Ver1.95：註疏等非同步載入完成後再校正定位一次（使用者已手動捲動取消者不生效）
  if (targetSentenceId) reassertSentencePositioning(targetSentenceId);

  // Ver1.74：記錄閱讀位置（切卷時機）並在首次進閱讀畫面啟動引導
  onFascicleLoadedForHome(sutraId, fascicle);
}

async function searchDynamicCbetaCommentaries(sutraId, sutraTitle) {
  const btn = document.getElementById("searchCbetaCommBtn");
  const listEl = document.getElementById("cbetaDynamicMastersList");
  if (!listEl) return;
  if (btn) {
    btn.disabled = true;
    btn.textContent = "檢索 CBETA 全藏註疏索引中...";
  }

  try {
    const found = await findDynamicCommentariesForSutra(sutraId, sutraTitle);
    if (!found.length) {
      listEl.innerHTML = `<p style="font-size:12.5px;color:#766a59;text-align:center;">CBETA 全藏註疏索引（999 部）中未查獲《${buildDisplayGlyphHtml(sutraTitle)}》專屬註疏，您仍可直接點選左側經句使用 AI 白話翻譯與法義解析。</p>`;
      return;
    }

    listEl.innerHTML = `<div style="font-size:12px;color:#6b411c;font-weight:600;margin-bottom:6px;">找到 ${found.length} 部相關古註疏（點選立即載入）：</div>`;
    found.forEach((dynMaster) => {
      const itemBtn = document.createElement("button");
      itemBtn.type = "button";
      itemBtn.className = "master-popup-item";
      itemBtn.style.border = "1px solid #e4dccb";
      itemBtn.style.marginBottom = "6px";
      itemBtn.style.background = "#fffdf8";
      itemBtn.innerHTML = `
        <div class="master-popup-row1">
          <span>${escapeHtml(dynMaster.dynasty ? `${dynMaster.dynasty}・` : "")}${buildDisplayGlyphHtml(dynMaster.name)} ${buildDisplayGlyphHtml(dynMaster.work_title)}</span>
          <span class="chip-tag">${escapeHtml(dynMaster.cbeta_id)}・${escapeHtml(dynMaster.total_juans)}卷</span>
        </div>`;
      itemBtn.addEventListener("click", () => {
        state.bundle.masters = state.bundle.masters || [];
        if (!state.bundle.masters.some((m) => m.master_id === dynMaster.master_id)) {
          state.bundle.masters.push(dynMaster);
        }
        state.selectedMasterId = dynMaster.master_id;
        state.masterSelectionManual = true; // 手動選入動態註疏後品級預設不再自動改選
        renderMastersChips();
        loadCommentaryFulltext(dynMaster.master_id, null).catch(() => {});
      });
      listEl.appendChild(itemBtn);
    });
  } catch (err) {
    listEl.innerHTML = `<div class="error-box">⚠️ ${escapeHtml(err.message)}</div>`;
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = UICO.search + "重新搜尋 CBETA 註疏";
    }
  }
}

function syncCatalogLocalFascicles(sutraId, localFascicles) {
  if (!state.catalog || !Array.isArray(localFascicles)) return;
  for (const div of state.catalog.divisions || []) {
    const s = (div.sutras || []).find((x) => x.sutra_id === sutraId);
    if (s) {
      s.local_fascicles = [...localFascicles];
      if (localFascicles.length > 0) {
        s.status = "available";
        s.available_fascicles = Array.from(
          new Set([...(s.available_fascicles || []), ...localFascicles])
        ).sort((a, b) => a - b);
      }
      return;
    }
  }
}

function renderFascicleSwitcher() {
  if (!state.bundle) return;
  const total = state.bundle.fascicle_count || 1;
  const localSet = new Set(state.bundle.local_fascicles || []);
  els.fascicleSelect.innerHTML = "";
  for (let i = 1; i <= total; i++) {
    const opt = document.createElement("option");
    opt.value = String(i);
    opt.textContent = `卷第 ${i} / ${total}${localSet.has(i) ? "（✓ 本地）" : "（CBETA）"}`;
    if (i === state.currentFascicle) opt.selected = true;
    els.fascicleSelect.appendChild(opt);
  }
  els.prevFascicleBtn.disabled = state.currentFascicle <= 1;
  els.nextFascicleBtn.disabled = state.currentFascicle >= total;
  updateTopbarVersionSub();
}

function updateKbStats() {
  if (!state.bundle || !els.kbStatsBadge) return;
  let totalSent = 0;
  (state.bundle.sutra?.paragraphs || []).forEach((p) => {
    if (p.type === "prose") totalSent += (p.sentences || []).length;
  });
  const cachedCount = Object.keys(state.bundle.translations || {}).length;
  els.kbStatsBadge.textContent = `本卷知識庫 ${cachedCount} / ${totalSent} 句`;
}

// ---------- 古大德 Pop-up 選單 ----------
function isDisplayableMaster(m) {
  // 依據大師（role=basis，如夢參《地藏十輪經講述》）只作譯經依據標籤，不進註疏框選單
  return Boolean(m) && m.role !== "basis";
}

// ---------- 品級註疏預設覆寫（Ver1.92：普門品段預設《會義》；Ver1.97：解深密品八後段預設還譯補篇） ----------
// masters_registry 的 master 可帶 chapter_default_overrides：
// [{ sutra_id, fascicle, para_from, para_to, chapter }]，句落入該段時註疏框預設改選該 master。
// 使用者手動切換後（masterSelectionManual）不再自動改選；切經重置。未命中覆寫的段落回全經預設。
let _commDefaultSwitchBusy = false;
let _commDefaultSwitchPendingId = null;

function parseSentencePosition(sentenceId) {
  const m = /^(.+)_(\d{3})_p(\d{4})_s\d{3}$/.exec(String(sentenceId || ""));
  if (!m) return null;
  return { sutraId: m[1], fascicle: Number(m[2]), para: Number(m[3]) };
}

function getChapterDefaultMasterId(sentenceId) {
  const pos = parseSentencePosition(sentenceId);
  if (!pos) return null;
  for (const m of (state.bundle?.masters || []).filter(isDisplayableMaster)) {
    for (const ov of m.chapter_default_overrides || []) {
      if (
        ov.sutra_id === pos.sutraId &&
        Number(ov.fascicle) === pos.fascicle &&
        pos.para >= Number(ov.para_from) &&
        pos.para <= Number(ov.para_to)
      ) {
        return m.master_id;
      }
    }
  }
  return null;
}

function getSutraDefaultMasterId() {
  const displayable = (state.bundle?.masters || []).filter(isDisplayableMaster);
  const def = displayable.find((m) => m.default_selected) || displayable[0];
  return def ? def.master_id : null;
}

function resolveDefaultMasterIdForSentence(sentenceId) {
  return getChapterDefaultMasterId(sentenceId) || getSutraDefaultMasterId();
}

// 依目前句的品級預設自動改選註疏；回傳 true 表示已改選（新註疏載入完成時會自行對齊），
// 呼叫端不需再以舊註疏對齊。手動選過註疏時不介入。
async function applyChapterCommentaryDefault(sentenceId) {
  if (!sentenceId || state.masterSelectionManual) return false;
  const desired = resolveDefaultMasterIdForSentence(sentenceId);
  if (!desired || desired === state.selectedMasterId) return false;
  if (_commDefaultSwitchBusy) {
    _commDefaultSwitchPendingId = sentenceId;
    return true;
  }
  _commDefaultSwitchBusy = true;
  try {
    state.selectedMasterId = desired;
    state.commCursorIdx = 0;
    state.commAlignedIdx = null;
    state.commMatchedPhrase = null;
    renderMastersChips();
    await loadCommentaryFulltext(desired, null);
  } catch {
    // 載入失敗由 loadCommentaryFulltext 顯示錯誤；不回退選取，避免對齊舊註疏造成誤解
  } finally {
    _commDefaultSwitchBusy = false;
    const pending = _commDefaultSwitchPendingId;
    _commDefaultSwitchPendingId = null;
    if (pending && pending === state.activeSentenceId) {
      applyChapterCommentaryDefault(pending).catch(() => {});
    }
  }
  return true;
}

function renderMastersChips() {
  if (!state.bundle) return;
  els.mastersChips.innerHTML = "";

  (state.bundle.masters || []).filter(isDisplayableMaster).forEach((m) => {
    const item = document.createElement("button");
    const isSel = m.master_id === state.selectedMasterId;
    item.type = "button";
    item.className = "master-popup-item" + (isSel ? " selected" : "");
    item.innerHTML = `
      <div class="master-popup-row1">
        <span>${isSel ? "✓ " : ""}${escapeHtml(m.dynasty)}・${escapeHtml(m.name)} ${escapeHtml(m.work_title)}</span>
        <span class="chip-tag">${escapeHtml(m.target_edition_label)}</span>
      </div>
      <div class="master-popup-desc">${escapeHtml(m.description)}（共 ${escapeHtml(m.total_juans || "?")} 卷）</div>
    `;
    item.addEventListener("click", () => {
      closeMasterPopup();
      if (state.selectedMasterId === m.master_id) return;
      state.selectedMasterId = m.master_id;
      state.masterSelectionManual = true; // 手動切換後品級預設不再自動改選
      state.commCursorIdx = 0;
      state.commAlignedIdx = null;
      state.commMatchedPhrase = null;
      renderMastersChips();
      loadCommentaryFulltext(m.master_id, null).catch(() => {});
    });
    els.mastersChips.appendChild(item);
  });
}

// ---------- 載入古大德整卷註疏全文 ----------
let _commIndexCache = null;
const _githubXmlCache = new Map();

const GAIJI_MAP = {
  "[□@(?╳)]": "▩",
  "[□@(?○)]": "▣",
  "[△@○]": "▲",
  "[○@△]": "▲",
  "[○@□]": "▣",
  "[□@○]": "▣",
  "[╳]": "❖",
  "[△]": "△",
  "[○]": "○",
  "[□]": "□",
  "[◇]": "◇",
  "[◎]": "◎",
  "[●]": "●",
};

function normalizeGaijiClient(text) {
  let out = String(text || "");
  for (const [k, v] of Object.entries(GAIJI_MAP)) {
    if (out.includes(k)) out = out.split(k).join(v);
  }
  out = out.replace(/\[[□△○◇◎●╳@(?/)\s]+\]/g, "◈");
  return out;
}

async function getCommIndex() {
  if (_commIndexCache) return _commIndexCache;
  try {
    const res = await fetch(`./data/commentaries_index.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" });
    if (res.ok) {
      _commIndexCache = await res.json();
      return _commIndexCache;
    }
  } catch {}
  _commIndexCache = { local_juans: {}, default_juan_map: {} };
  return _commIndexCache;
}

function resolveClientCommentaryJuan(masterMeta, sutraFascicle, sutraTotal, commIndex) {
  if (masterMeta && masterMeta.static) return 1; // 純靜態大師（如弘一《十輪經大旨》）只有卷一
  const mid = masterMeta?.master_id || "";
  const mapped = commIndex?.default_juan_map?.[mid]?.[String(sutraFascicle)];
  // Ver2.08：註疏卷次跟隨經文卷次——default_juan_map 的「1」多為起始卷標記（如梵網智顗/法藏 {'2':1}），
  // 經文已在卷下（fascicle>1）時若照表停在註疏卷 1，戒本釋在後卷將永遠對不到（智顗實測）。
  // 故 mapped>1 或經文卷 1 時照表；其餘改依卷次比例跟隨（卷數相同則同卷、不同則比例定位）。
  if (mapped && (mapped > 1 || Number(sutraFascicle) <= 1)) return mapped;

  const totalComm = Number(masterMeta?.total_juans) || 1;
  // 單卷經（如圓覺經）：註疏先從第 1 卷載入，後段句子由跨卷對齊自動切卷
  if (Number(sutraTotal) <= 1) return 1;
  if (mid === "chengguan_shuchao") {
    return Math.max(4, Math.min(totalComm, Math.round(4 + ((sutraFascicle - 1) * (totalComm - 4)) / Math.max(1, sutraTotal - 1))));
  }
  if (mid === "chengguan_yanyichao") {
    return Math.max(5, Math.min(totalComm, Math.round(5 + ((sutraFascicle - 1) * (totalComm - 5)) / Math.max(1, sutraTotal - 1))));
  }
  if (totalComm === sutraTotal) {
    return Math.max(1, Math.min(totalComm, sutraFascicle));
  }
  const ratio = (sutraFascicle - 0.5) / Math.max(1, sutraTotal);
  return Math.max(1, Math.min(totalComm, Math.round(ratio * totalComm + 0.5)));
}

// Ver2.08：手動切註疏卷的保留判定——手動切卷後以手動為準，至下次換經句/換經文卷/換註疏為止
function isCommJuanManualHoldActive(hold, masterId, sentenceId, fascicle) {
  return Boolean(
    hold &&
    hold.masterId === masterId &&
    hold.sentenceId === sentenceId &&
    Number(hold.fascicle) === Number(fascicle)
  );
}

// Ver2.132：靜態註疏卷次是否已由索引確認存在。索引已載入時，未列入 local_juans 的
// 大師/卷次不再逐卷試抓靜態檔（華嚴法藏/李通玄/續法等無靜態檔，跨卷搜尋逐卷 404
// 是長時間停在載入畫面的主因之一）；索引未載入時維持試抓，避免誤殺。
function commStaticJuanKnown(masterId, juan) {
  if (!_commIndexCache) return true;
  const local = _commIndexCache.local_juans?.[masterId];
  return Array.isArray(local) && local.includes(Number(juan));
}

// Ver2.132：跨卷切換防來回跳（華嚴無對齊地圖走啟發式：載卷 A 對齊判切卷 B、
// 載卷 B 又判切回 A，畫面反覆回到載入中）。同一句＋同一註疏已到過的卷次不回切，
// 且自動切卷最多兩次；達上限即停在本卷以本卷命中落點，不再搜尋。
function shouldAllowCommJuanSwitch(trail, targetJuan) {
  if (!trail) return true;
  if (trail.juans.has(Number(targetJuan))) return false;
  return trail.switches < 2;
}

const _githubXmlDocCache = new Map();
const _githubJuanParaCache = new Map();
function extractJuanFromXmlP5aClient(xmlText, targetJuan, workCode) {
  // 同一部註疏跨卷搜尋會逐卷呼叫本函式；XML 只解析一次並快取，避免多卷註疏重複解析整份文件
  let cached = _githubXmlDocCache.get(workCode);
  if (!cached || cached.len !== xmlText.length) {
    const parser = new DOMParser();
    cached = { doc: parser.parseFromString(xmlText, "application/xml"), len: xmlText.length };
    _githubXmlDocCache.set(workCode, cached);
  }
  const doc = cached.doc;
  const body = doc.getElementsByTagName("body")[0];
  if (!body) return [];

  const SKIP_TAGS = new Set(["note", "rdg", "sic", "foreign", "figDesc", "lb", "pb", "milestone", "mulu"]);
  const BLOCK_TAGS = new Set(["p", "lg", "head", "byline", "juan"]);

  function collectText(node) {
    let parts = [];
    for (const child of node.childNodes) {
      if (child.nodeType === 3) {
        parts.push(child.nodeValue || "");
      } else if (child.nodeType === 1) {
         const lt = child.localName || child.nodeName.split(":").pop();
if (SKIP_TAGS.has(lt)) continue;
// Ver1.93/1.94：CBETA 缺字 <g ref="#CBxxxxx"/> 本身無文字內容，舊解析會直接丟字；
// CB_GAIJI_MAP 已補齊 393 碼（Ver1.94），未知碼以 ◈ 標示缺字位置（比對正規化會濾除 ◈，不影響對齊）。
// 梵文悉曇 <g ref="#SD-…"/> 維持略過（非漢文附註）。
if (lt === "g") {
const ref = child.getAttribute("ref") || "";
const cbm = ref.match(/#(CB\d+)/);
if (cbm) {
const fallback = String(child.textContent || "").trim();
const cbEntry = CB_GAIJI_MAP[cbm[1]];
// Ver1.94：Tier1 直接還原對應字；Tier2/3 推入哨兵字元，渲染時以代字＋標註呈現
parts.push(cbEntry? (cbEntry[1] >= 2? CB_GAIJI_SENTINELS[cbm[1]]: cbEntry[0]): (fallback || "◈"));
}
continue;
}
        // 跳過 CBETA 雙語對照中的非漢文附註（例如 <cb:t xml:lang="sa-Latn">subhūti</cb:t> 或 place="foot"）
        if (lt === "t") {
          const lang = (child.getAttribute("xml:lang") || child.getAttribute("lang") || "").toLowerCase();
          const place = (child.getAttribute("place") || "").toLowerCase();
          if ((lang && !lang.startsWith("zh")) || place === "foot") continue;
        }
        parts.push(collectText(child));
      }
    }
    return parts.join("");
  }

  let currentJuan = 0;
  const paragraphs = [];

  function walk(node) {
    if (node.nodeType !== 1) return;
    const lt = node.localName || node.nodeName.split(":").pop();
    if (lt === "milestone" && node.getAttribute("unit") === "juan") {
      const nVal = node.getAttribute("n") || "";
      if (/^\d+$/.test(nVal)) currentJuan = parseInt(nVal, 10);
      return;
    }
    if (currentJuan > targetJuan) return;

    if (currentJuan === targetJuan && BLOCK_TAGS.has(lt)) {
      const raw = collectText(node);
      const clean = normalizeGaijiClient(raw).replace(/\[\*\]|\[＊\]|\s+/g, "").trim();
      if (clean) {
        const idx = paragraphs.length + 1;
        const bType = (lt === "head" || lt === "byline" || lt === "juan") ? "heading" : "prose";
        paragraphs.push({
          index: idx,
          para_id: `${workCode}_${String(targetJuan).padStart(3, "0")}_p${String(idx).padStart(4, "0")}`,
          type: bType,
          text: clean,
        });
      }
      return;
    }

    for (const child of node.children) {
      walk(child);
    }
  }

  walk(body);
  return paragraphs;
}

async function fetchCommentaryFromGitHubClient(masterMeta, targetJuan) {
  const cbetaId = (masterMeta?.cbeta_id || "").trim();
  // Ver2.132：CBETA 分冊檔（如續法《華嚴經疏論纂要》120卷分 B03/B04/B05 三檔，
  // B03 僅卷1–46）依 cbeta_parts 逐檔找目標卷；單檔註疏維持原路徑。
  const partIds = Array.isArray(masterMeta?.cbeta_parts) && masterMeta.cbeta_parts.length
    ? masterMeta.cbeta_parts : [cbetaId];
  const workCode = masterMeta.primary_work || cbetaId;
  let paragraphs = _githubJuanParaCache.get(`${cbetaId}:${targetJuan}`) || [];
  let actualJuan = targetJuan;
  let xmlText = "";
  let usedPartId = cbetaId;
  for (const partId of partIds) {
    if (paragraphs.length) break;
    const m = String(partId).match(/^([A-Z]+)(\d+)n\d+[A-Za-z]?$/);
    if (!m) throw new Error(`無法推導 CBETA GitHub 路徑：${partId}`);
    let partXml = _githubXmlCache.get(partId);
    if (!partXml) {
      const url = `https://raw.githubusercontent.com/cbeta-git/xml-p5a/master/${m[1]}/${m[1]}${m[2]}/${partId}.xml`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`從 CBETA GitHub 下載失敗（HTTP ${res.status}）`);
      partXml = await res.text();
      _githubXmlCache.set(partId, partXml);
    }
    xmlText = partXml;
    usedPartId = partId;
    paragraphs = extractJuanFromXmlP5aClient(partXml, targetJuan, workCode);
  }
  if (!paragraphs.length) {
    // CBETA 卷次 milestone 可能缺號（如淨源疏注缺卷 21–40）或登記總卷數與 XML 不符
    // （如憨山綱要 XML 僅 44 卷）：改取最接近的實際存在卷次，避免整部註疏載入失敗
    const avail = [];
    const re = /<milestone[^>]*>/g;
    let mm;
    while ((mm = re.exec(xmlText))) {
      if (!/unit="juan"/.test(mm[0])) continue;
      const nm = mm[0].match(/n="(\d+)"/);
      if (nm) avail.push(parseInt(nm[1], 10));
    }
    if (avail.length) {
      avail.sort((a, b) => Math.abs(a - targetJuan) - Math.abs(b - targetJuan) || a - b);
      actualJuan = avail[0];
      paragraphs = extractJuanFromXmlP5aClient(xmlText, actualJuan, workCode);
    }
  }
  if (!paragraphs.length) {
    throw new Error(`CBETA (${cbetaId}) 查無第 ${targetJuan} 卷內容`);
  }
  _githubJuanParaCache.set(`${cbetaId}:${actualJuan}`, paragraphs);

  return {
    schema_version: "1.0",
    source: `CBETA GitHub xml-p5a (${usedPartId}.xml)`,
    master: masterMeta,
    master_id: masterMeta.master_id,
    work: workCode,
    title: masterMeta.work_title || "",
    juan: actualJuan,
    total_juans: Number(masterMeta.total_juans) || 1,
    paragraphs,
    fetched_from_cbeta: true,
  };
}

async function loadCommentaryFulltext(masterId, explicitJuan = null, opts = {}) {
  // Ver2.09：切換註疏期間鎖定選取句——以載入開始時的鎖定句（或當前句）為對齊目標快照，
  // 載入/對齊捲動期間 hover 捲動同步不得改選取；完成後續鎖 900ms 等捲動穩定。
  state.commSwitching = true;
  lockCommSelection(900);
  // Ver2.10：切換開始即快照（選單開啟時已快照者沿用，不被期間漂移覆寫）
  if (!commAlignSnapshotActive()) snapshotCommAlignTarget();
  const alignTargetId = state.commAlignSnapshotId || state.lockedSentenceId || state.activeSentenceId;
  // Ver2.13：註疏載入世代守衛——捕捉本次載入的經/卷與世代序號；載入期間使用者切卷/切經
  // （或新載入啟動）後，舊載入完成時一律放棄套用：不覆寫 commFull、不把 activeSentenceId
  // 回復為舊卷外來 id（外來 id 會使譯文面板原文引用空白、誤顯「尚無譯文」）。
  const _commLoad = { sutraId: state.currentSutraId, fascicle: state.currentFascicle, token: (state.commLoadToken = (state.commLoadToken || 0) + 1) };
  const _commLoadStale = () => _commLoad.token !== state.commLoadToken || _commLoad.sutraId !== state.currentSutraId || _commLoad.fascicle !== state.currentFascicle;
  try {
  // Ver2.08：手動切卷登記保留（同註疏＋同經句＋同經文卷期間不自動跟隨切卷）；切換註疏（無 explicitJuan）清除保留
  if (opts.manualJuan) {
    state.commJuanManualHold = { masterId, sentenceId: state.activeSentenceId, fascicle: state.currentFascicle };
  } else if (explicitJuan === null) {
    state.commJuanManualHold = null;
  }
  const masterMeta = (state.bundle?.masters || []).find((m) => m.master_id === masterId);
  els.commMasterTitle.textContent = masterMeta
    ? `${masterMeta.dynasty}・${masterMeta.name.split("（")[0]} ${masterMeta.work_title}`
    : "古大德註疏全文";
  // Ver2.132：載入開始即同步卷次選單至本次目標估計，不殘留上一部註疏/上一卷的卷次
  // （錄影實測：下載卷 8 時選單仍顯示卷 17、載入卷 14 前仍顯示卷 1，誤導使用者）。
  if (masterMeta) {
    const _estJuan = explicitJuan !== null
      ? explicitJuan
      : resolveClientCommentaryJuan(masterMeta, state.currentFascicle, state.bundle?.fascicle_count || 1, _commIndexCache);
    renderCommJuanControlsFor(Number(masterMeta.total_juans) || 1, _estJuan, _commIndexCache?.local_juans?.[masterId] || []);
    els.commAlignBadge.textContent = `載入卷 ${_estJuan} 全文中...`;
  } else {
    els.commAlignBadge.textContent = "載入全文中...";
  }
  els.commAlignBadge.className = "align-badge hold";
  els.commFullBody.innerHTML = `
    <div class="empty-state" style="padding:24px;">
      <p class="empty-title" style="font-size:14px;">正在載入古大德註疏整卷全文...</p>
      <p class="empty-desc" style="font-size:12.5px;margin:0;">首次開啟將自動定位對應卷次。</p>
    </div>`;

  let data;
  if (state.isBackendAvailable) {
    try {
      const q = new URLSearchParams({
        sutra_id: state.currentSutraId,
        fascicle: String(state.currentFascicle),
        master_id: masterId,
      });
      if (explicitJuan !== null) q.set("juan", String(explicitJuan));
      data = await apiJson(`/api/commentaries/fulltext?${q.toString()}`);
    } catch (err) {
      markBackendUnavailable(err);
    }
  }

  // Ver2.13 世代守衛：await 期間已切卷/切經或新載入啟動 → 放棄套用本次結果
  if (_commLoadStale()) return;

  if (!data) {
    // 純前端模式
    if (masterMeta && masterMeta.role === "basis") {
      // 依據大師（如夢參《地藏十輪經講述》）：只作譯經依據標籤，不載入註疏框全文
      state.commFull = null;
      els.commMasterTitle.textContent = "夢參老和尚《地藏十輪經講述》（譯經依據）";
      els.commAlignBadge.textContent = "無框內全文";
      els.commAlignBadge.className = "align-badge hold";
      els.commFullBody.innerHTML = `<div class="empty-state" style="padding:24px;"><p class="empty-desc" style="font-size:13px;margin:0;">本站十輪經譯文以夢參老和尚講述為依據，法義中以轉述並標示出處；講述全文未收錄於註疏框。右側註疏框請選弘一法師《十輪經大旨》對照。</p></div>`;
      return;
    }
    if (masterMeta && masterMeta.static) {
      // 純靜態大師（如弘一《十輪經大旨》）：只讀站內靜態檔，無 CBETA 線上典籍
      try {
        const res = await fetch(`./data/commentaries/${masterId}/001.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" });
        if (!res.ok) throw new Error(`靜態註疏載入失敗（HTTP ${res.status}）`);
        data = await res.json();
        if (_commLoadStale()) return; // Ver2.13 世代守衛
        data.master = masterMeta;
        data.juan = 1;
        data.total_juans = 1;
        data.local_juans = [1];
      } catch (err) {
        if (_commLoadStale()) return; // Ver2.13 世代守衛：舊載入失敗不得覆寫新卷註疏區
        state.commFull = null;
        els.commAlignBadge.textContent = "載入失敗";
        els.commFullBody.innerHTML = `<div class="error-box">⚠️ 載入 ${escapeHtml(masterMeta.name || masterId)} 靜態註疏失敗：${escapeHtml(err.message)}</div>`;
        return;
      }
    } else if (masterMeta && !masterMeta.primary_work) {
      // 無 CBETA 線上典籍者（如續法《纂要》、圓瑛《講義》），改用本卷精選註疏
      const localEntries = state.bundle?.commentaries?.[masterId] || [];
      data = {
        master: masterMeta,
        juan: explicitJuan !== null ? explicitJuan : state.currentFascicle,
        total_juans: Number(masterMeta.total_juans) || 1,
        // Ver2.132：無精選段落時不得標記本卷為本地已有（舊版卷次選單誤顯 ✓）
        local_juans: localEntries.length ? [state.currentFascicle] : [],
        local_only_selected: true,
        fetched_from_cbeta: false,
        paragraphs: localEntries.map((e, i) => ({
          index: i + 1,
          para_id: e.commentary_id,
          type: "prose",
          text: `【${e.section_heading || ""}】${e.original_commentary || ""}`,
        })),
      };
    } else {
      const commIndex = await getCommIndex();
      if (_commLoadStale()) return; // Ver2.13 世代守衛
      const sutraTotal = state.bundle?.fascicle_count || 1;
      const targetJuan =
        explicitJuan !== null
          ? explicitJuan
          : resolveClientCommentaryJuan(masterMeta, state.currentFascicle, sutraTotal, commIndex);
      const juanStr = String(targetJuan).padStart(3, "0");
      const localJuans = commIndex.local_juans?.[masterId] || [];

      // Tier 1：優先讀取已打包在 Firebase Hosting 的靜態註疏 JSON
      // Ver2.132：索引確認無此靜態卷時跳過試抓，直接走 CBETA（免逐卷 404 等待）
      try {
        if (!commStaticJuanKnown(masterId, targetJuan)) throw new Error("no static juan");
        const res = await fetch(`./data/commentaries/${masterId}/${juanStr}.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" });
        if (res.ok) {
          data = await res.json();
          data.master = data.master || masterMeta;
          data.local_juans = localJuans.length ? localJuans : [targetJuan];
        }
      } catch {}
      if (_commLoadStale()) return; // Ver2.13 世代守衛

      // Tier 2：若靜態檔未收錄該卷，直接從 CBETA GitHub xml-p5a 即時下載解析
      if (!data && masterMeta?.cbeta_id) {
        try {
          els.commAlignBadge.textContent = `自 CBETA 下載卷 ${targetJuan}...`;
          data = await fetchCommentaryFromGitHubClient(masterMeta, targetJuan);
          if (_commLoadStale()) return; // Ver2.13 世代守衛
          data.local_juans = Array.from(new Set([...localJuans, data.juan || targetJuan])).sort((a, b) => a - b);
        } catch (err) {
          if (_commLoadStale()) return; // Ver2.13 世代守衛：舊載入失敗不得覆寫新卷註疏區
          state.commFull = null;
          els.commAlignBadge.textContent = "載入失敗";
          els.commFullBody.innerHTML = `<div class="error-box">⚠️ 載入 ${escapeHtml(masterMeta?.name || masterId)} 第 ${targetJuan} 卷失敗：${escapeHtml(err.message)}</div>`;
          // 載入失敗時仍刷新卷次選單至目前大師的總卷數，避免殘留上一位大師的卷次顯示
          const fbTotal = Number(masterMeta?.total_juans) || 1;
          els.commJuanSelect.innerHTML = "";
          for (let i = 1; i <= fbTotal; i++) {
            const opt = document.createElement("option");
            opt.value = String(i);
            opt.textContent = `卷 ${i}/${fbTotal}`;
            if (i === Math.min(targetJuan, fbTotal)) opt.selected = true;
            els.commJuanSelect.appendChild(opt);
          }
          els.prevCommJuanBtn.disabled = true;
          els.nextCommJuanBtn.disabled = true;
          return;
        }
      }

      if (!data) {
        if (_commLoadStale()) return; // Ver2.13 世代守衛
        state.commFull = null;
        els.commAlignBadge.textContent = "暫無此卷註疏";
        els.commFullBody.innerHTML = `<div class="empty-state" style="padding:24px;">${escapeHtml(masterMeta?.name || masterId)} 第 ${targetJuan} 卷暫無資料。</div>`;
        return;
      }
    }

    // 載入本機 IndexedDB 中的白話導讀
    try {
      const localGuides = await dbHelper.getCommentaryGuides(masterId, data.juan || 1);
      state.commentaryGuides = { ...state.commentaryGuides, ...localGuides };
    } catch {}
  }

  // Ver2.13 世代守衛（套用前最終檢查）：已切卷/切經或新載入啟動 → 不套用 data/commFull、不回復選取
  if (_commLoadStale()) return;

  state.commFull = data;
  state.commCursorIdx = 0;
  state.commAlignedIdx = null;
  state.commMatchedPhrase = null;
  renderCommJuanControls();
  renderCommFullBody();
  // Ver2.132：空段落是終態不是載入中——舊版對齊函式直接 return，徽章永遠停在
  // 「載入全文中...」配「此卷暫無註疏段落」（續法卷 40 截圖、圓瑛卷二以後同型）。
  if (!data.paragraphs?.length) {
    els.commAlignBadge.textContent = "本卷無註疏段落";
    els.commAlignBadge.className = "align-badge hold";
    els.prevCommJuanBtn.disabled = true;
    els.nextCommJuanBtn.disabled = true;
    if (data.local_only_selected) {
      els.commFullBody.innerHTML = `<div class="empty-state" style="padding:20px;">本站僅收錄${escapeHtml(masterMeta?.work_title || "此註疏")}卷一精選，本卷無對應段落，請切換其他註疏。</div>`;
    }
    return;
  }

  // Ver2.10：對齊目標只認快照句；期間選取若被捲動同步改動，一律回復快照句再對齊
  if (alignTargetId && state.activeSentenceId !== alignTargetId) {
    // Ver2.13 外來 id 防禦：對齊目標不在當前 bundle 經句中（切卷/切經殘留）時不強制回復，
    // 否則譯文面板原文引用空白、誤顯「尚無譯文」
    if (findSentenceText(alignTargetId)) {
      state.activeSentenceId = alignTargetId;
      syncSentenceHighlight();
      renderAnalysisPanel();
    }
  }
  const alignId = alignTargetId && findSentenceText(alignTargetId) ? alignTargetId : state.activeSentenceId;
  if (alignId) {
    // 使用者手動切卷時不自動跨卷跳回，尊重其瀏覽位置
    alignCommentaryToSentence(alignId, { allowCrossJuan: !opts.manualJuan });
  } else {
    els.commAlignBadge.textContent = `卷${data.juan}・共${data.paragraphs?.length || 0}段`;
    els.commAlignBadge.className = "align-badge";
  }
  } finally {
    // Ver2.13 世代守衛：僅最新載入可清除 commSwitching 並續鎖；舊載入放棄套用，
    // 不得清掉新載入的切換鎖定狀態
    if (_commLoad.token === state.commLoadToken) {
      state.commSwitching = false;
      lockCommSelection(900); // Ver2.09：對齊捲動穩定前續鎖，捲動同步不得改選取
    }
  }
}

function renderCommJuanControls() {
  if (!state.commFull) return;
  renderCommJuanControlsFor(state.commFull.total_juans || 1, state.commFull.juan || 1, state.commFull.local_juans || []);
}

function renderCommJuanControlsFor(total, cur, localJuans) {
  const localSet = new Set(localJuans || []);
  els.commJuanSelect.innerHTML = "";
  for (let i = 1; i <= total; i++) {
    const opt = document.createElement("option");
    opt.value = String(i);
    opt.textContent = `卷 ${i}/${total}${localSet.has(i) ? " ✓" : ""}`;
    if (i === cur) opt.selected = true;
    els.commJuanSelect.appendChild(opt);
  }
  els.prevCommJuanBtn.disabled = cur <= 1;
  els.nextCommJuanBtn.disabled = cur >= total;
}

function renderCommFullBody() {
  if (!state.commFull || !state.commFull.paragraphs?.length) {
    els.commFullBody.innerHTML = `<div class="empty-state" style="padding:20px;">此卷暫無註疏段落，請嘗試切換上方註疏卷次。</div>`;
    return;
  }

  const frag = document.createDocumentFragment();
  state.commFull.paragraphs.forEach((p, idx) => {
    const div = document.createElement("div");
    div.className =
      "comm-para" + (p.type === "heading" ? " comm-heading" : "") + (idx === state.commAlignedIdx ? " aligned" : "");
    div.dataset.commIndex = String(idx);
    div.dataset.paraId = p.para_id;

    const head = document.createElement("div");
    head.className = "comm-para-head";

    const tag = document.createElement("span");
    tag.className = "comm-para-num";
    tag.textContent = `第 ${idx + 1} 段`;
    head.appendChild(tag);

    const guideRec = state.commentaryGuides[p.para_id];
    const guideBtn = document.createElement("button");
    guideBtn.type = "button";
    guideBtn.className = "comm-guide-btn";
    guideBtn.innerHTML = guideRec ? `<span>${UICO.refresh}重新生成導讀</span>` : `<span>${UICO.sparkle}AI 白話導讀</span>`;
    guideBtn.addEventListener("click", () => triggerTranslateCommentaryPara(p, guideBtn, Boolean(guideRec)));
    head.appendChild(guideBtn);
    div.appendChild(head);

    const textDiv = document.createElement("div");
    textDiv.className = "comm-para-text";
    textDiv.innerHTML = buildDisplayGlyphHtml(p.text);
 textDiv.dataset.rawText = p.text;
    div.appendChild(textDiv);

    if (guideRec) {
      const guideBox = document.createElement("div");
      guideBox.className = "comm-guide-box";
      guideBox.innerHTML = `
        <div class="comm-guide-title">
          <span>${UICO.sparkle}祖師法義導讀</span>
          <span style="font-size:11px;color:#766a59;">${guideRec.from_kb ? "本地存檔" : "AI 新譯"}（${escapeHtml(guideRec.provider || "Gemini")}）</span>
        </div>
        <div class="comm-guide-content">${buildDisplayGlyphHtml(guideRec.plain_guide || "")}</div>
      `;
      div.appendChild(guideBox);
    }

    frag.appendChild(div);
  });

  els.commFullBody.innerHTML = "";
  els.commFullBody.appendChild(frag);
}

// ---------- 註疏順向定位演算法 ----------
function extractSearchPhrases(sentenceText) {
   const clean = applyGlyphMapForMatch(sentenceText)
.replace(/[，、。；？！：「」『』\s\(\)（）—…]/g, "")
    .trim();
  if (clean.length < 2) return [];

  const candidates = [];
  for (let len = 6; len >= 3; len--) {
    for (let i = 0; i <= clean.length - len; i++) {
      const sub = clean.slice(i, i + len);
      if (!STOP_PHRASES.has(sub)) candidates.push(sub);
    }
  }
  return candidates;
}

const _commNormCache = new WeakMap();
function normalizeCommMatchText(text) {
  return applyGlyphMapForMatch(text).replace(/[，、。；？！：「」『』《》〈〉【】\s\(\)（）—…·]/g, "");
}
function getNormalizedCommParas(paras) {
  let norm = _commNormCache.get(paras);
  if (!norm) {
    norm = paras.map((p) => normalizeCommMatchText(p.text));
    _commNormCache.set(paras, norm);
  }
  return norm;
}

function findBestCommentaryMatch(textOrTexts, startCursorIdx = 0, parasOverride = null) {
  const parasAll = parasOverride || state.commFull?.paragraphs;
  if (!parasAll?.length) return null;

  const texts = Array.isArray(textOrTexts) ? textOrTexts : [textOrTexts];
  const phrases = [];
  const seenPhrases = new Set();
  for (const t of texts) {
    if (!t) continue;
    for (const ph of extractSearchPhrases(t)) {
      if (!seenPhrases.has(ph)) {
        seenPhrases.add(ph);
        phrases.push(ph);
      }
    }
  }
  if (!phrases.length) return null;
  phrases.sort((a, b) => b.length - a.length);

  // 視窗覆蓋評分（Ver1.56）：古大德註疏常把一句經文拆成多個短引文段逐段消文，
  // 單段最長詞組評分會被釋經題等處的長引文搶先。以連續 5 段視窗計算經文覆蓋字數，
  // 並優先取含句首詞組的視窗（釋文單位多以句首引文開頭），同分取距游標最近且不落後者。
  const paras = parasAll;
  const normParas = getNormalizedCommParas(paras);
  const cursor = Math.max(0, (Number(startCursorIdx) || 0) - 1);
  const clean = normalizeCommMatchText(texts[0] || "");
  const startPhrase = clean.slice(0, 4);
  const phrases4 = phrases.filter((p) => p.length >= 4);

  // 每段預算命中詞組與其覆蓋的經文位置集合（cov4 為主分數，cov3 供同分時決勝）
  // Ver2.09 短引誤配防護：句首 4 字多為通用開頭（如「是菩薩應」），僅命中句首不足以錨定——
  // 須有上下文佐證才算強句首錨定並享視窗優先權，避免通用開頭誤配遠處流通段。
  // Ver2.10 再加強（Ver2.09 實測結罪句仍誤配第 71 段）：強錨定須「同段連續命中」驗證——
  // 句首後續字元須在同段與句首連續出現（clean 前 6/8 字子字串命中）或同段有 ≥8 字長引文命中；
  // 分散覆蓋湊數（覆蓋 ≥6 但非連續）不再算強。通用開頭（是菩薩應/若佛子等）門檻更高：
  // 須前 8 字連續命中，或覆蓋 ≥10 且有 ≥6 字長引文，否則不得單獨錨定。
  const startNext3 = clean.slice(4, 7);
  const startNext4 = clean.slice(4, 8);
  const contig6 = clean.slice(0, 6);
  const contig8 = clean.slice(0, 8);
  // Ver2.132：通用開頭擴充（華嚴卷55「若諸菩薩安住此心」僅以「若諸菩薩」4字
  // 誤配演義鈔卷47涅槃經一子地段——此類開頭全經遍布，不得作錨定鑰匙）
  const GENERIC_OPENINGS = ["是菩薩應", "若佛子", "諸佛子", "善男子", "善女人", "是菩薩", "爾時世尊", "爾時佛", "如是我聞", "佛告", "世尊",
    "若諸菩薩", "若菩薩", "諸菩薩", "菩薩摩訶薩", "若善男子", "若善女人", "爾時", "佛子", "云何", "是名", "所謂", "復次", "若有", "一切諸佛", "諸佛"];
  const genericOpening = GENERIC_OPENINGS.some((g) => clean.startsWith(g));
  const paraHits = normParas.map((text) => {
    const covered = new Set();
    const covered3 = new Set();
    let longest = null;
    let longestLen = 0;
    for (const ph of phrases) {
      if (!text.includes(ph)) continue;
      if (ph.length >= 4 && !longest) longest = ph;
      if (ph.length > longestLen) longestLen = ph.length;
      let at = clean.indexOf(ph);
      while (at !== -1) {
        for (let k = at; k < at + ph.length; k++) {
          covered3.add(k);
          if (ph.length >= 4) covered.add(k);
        }
        at = clean.indexOf(ph, at + 1);
      }
    }
    const hasStart = startPhrase.length === 4 && text.includes(startPhrase);
    const contigHit8 = contig8.length === 8 && text.includes(contig8);
    const contigHit6 = contig6.length === 6 && text.includes(contig6);
    let startStrong = false;
    if (hasStart) {
      if (genericOpening) {
        startStrong = contigHit8 || (covered.size >= 10 && longestLen >= 6);
      } else {
        startStrong = contigHit8 || (contigHit6 && covered.size >= 8) || longestLen >= 8 ||
          (covered.size >= 8 && ((startNext3.length === 3 && text.includes(startNext3)) || (startNext4.length === 4 && text.includes(startNext4))));
      }
    }
    return { covered, covered3, longest, longestLen, hasStart, startStrong };
  });

  const WIN = 5;
  let best = null;
  for (let i = 0; i < paras.length; i++) {
    const union = new Set();
    const union3 = new Set();
    let hasStart = false;
    let hasStartStrong = false;
    for (let j = i; j < Math.min(i + WIN, paras.length); j++) {
      paraHits[j].covered.forEach((k) => union.add(k));
      paraHits[j].covered3.forEach((k) => union3.add(k));
      if (paraHits[j].hasStart) hasStart = true;
      if (paraHits[j].startStrong) hasStartStrong = true;
    }
    const cov = union.size;
    if (cov < 4) continue;
    // Ver2.09：弱句首（僅通用開頭命中、無上下文佐證）且視窗覆蓋 <8 時不享優先權，改以覆蓋決勝
    if (hasStart && !hasStartStrong && cov < 8) hasStart = false;
    const dist = i >= cursor ? i - cursor : cursor - i + paras.length;
    const cand = { winIdx: i, cov, cov3: union3.size, hasStart, hasStartStrong, dist };
    if (!best) { best = cand; continue; }
    // Ver2.10：強錨定視窗絕對優先於弱句首視窗（弱句首視窗覆蓋再高也不得搶走強錨定落點，
    // 如流通段以分散覆蓋湊滿 ≥8 搶走殺戒結罪句——Ver2.09 實測誤配第 71 段根因）
    if (cand.hasStartStrong !== best.hasStartStrong) { if (cand.hasStartStrong) best = cand; continue; }
    if (cand.hasStart !== best.hasStart) { if (cand.hasStart) best = cand; continue; }
    if (cand.cov > best.cov || (cand.cov === best.cov && (cand.cov3 > best.cov3 || (cand.cov3 === best.cov3 && cand.dist < best.dist)))) best = cand;
  }
  if (!best) return null;

  // 落點段：視窗內首個含句首詞組的段落；無句首命中時取單段覆蓋最高者
  let bestIdx = best.winIdx;
  if (best.hasStartStrong) {
    // 含強句首錨定段落中取單段覆蓋最高者（Ver1.61）：同句首的前句引文段（如維摩
    // 「隨其心淨則一切功德淨」#447）不得搶先於引本句全文的段落（#449）；同分取最早。
    // Ver2.09：落點只認強錨定段，弱句首段（通用開頭）不得作落點。
    let bc = -1;
    for (let j = best.winIdx; j < Math.min(best.winIdx + WIN, paras.length); j++) {
      if (paraHits[j].startStrong && paraHits[j].covered.size > bc) { bc = paraHits[j].covered.size; bestIdx = j; }
    }
  } else if (best.hasStart) {
    let bc = -1;
    for (let j = best.winIdx; j < Math.min(best.winIdx + WIN, paras.length); j++) {
      if (paraHits[j].hasStart && paraHits[j].covered.size > bc) { bc = paraHits[j].covered.size; bestIdx = j; }
    }
  } else {
    let bc = -1;
    for (let j = best.winIdx; j < Math.min(best.winIdx + WIN, paras.length); j++) {
      if (paraHits[j].covered.size > bc) { bc = paraHits[j].covered.size; bestIdx = j; }
    }
  }

  return { idx: bestIdx, phrase: paraHits[bestIdx].longest, len: best.cov, len3: best.cov3, hasStart: best.hasStart, hasStartStrong: best.hasStartStrong, longestLen: paraHits[bestIdx].longestLen, genericOpening, paragraph: paras[bestIdx] };
}

// Ver2.132：啟發式命中信心門檻——常用詞短語（如「若諸菩薩」）在註疏中遍布，
// 僅短語命中＋分散覆蓋湊數不是對位證據。信心不足時顯示無對應，不硬配誤導讀者。
function commHitIsConfident(hit) {
  if (!hit) return false;
  if (hit.hasStartStrong) return true;
  if (hit.len >= 12) return true;
  if (hit.len >= 10 && (hit.longestLen || 0) >= 6) return true;
  if (hit.len >= 8 && (hit.longestLen || 0) >= 6 && !hit.genericOpening) return true;
  return false;
}

function buildSilentCommentaryRefForSentences(sentenceTexts, cursorHint = null) {
  if (!state.commFull || !state.commFull.paragraphs?.length) {
    return { commentaries: [], matchedIdx: null };
  }
  const baseCursor = cursorHint !== null && cursorHint !== undefined ? cursorHint : state.commCursorIdx;
  const _rawHit = findBestCommentaryMatch(sentenceTexts, baseCursor);
  const hit = commHitIsConfident(_rawHit) ? _rawHit : null;
  let targetPara = hit?.paragraph || null;
  let matchedIdx = hit ? hit.idx : null;

  // 手動單句點擊且無詞彙直接命中時，保留目前視窗已對齊之註疏段作為參考
  if (!targetPara && cursorHint === null && state.commAlignedIdx !== null) {
    targetPara = state.commFull.paragraphs[state.commAlignedIdx] || null;
    matchedIdx = targetPara ? state.commAlignedIdx : null;
  }

  if (!targetPara) return { commentaries: [], matchedIdx: null };

  const orig = String(targetPara.text || "");
  const clipped = orig.length > 700 ? `${orig.slice(0, 700)}…` : orig;
  return {
    commentaries: [
      {
        master_name: state.commFull.master?.name || "古大德",
        work_title: state.commFull.master?.work_title || "",
        dynasty: state.commFull.master?.dynasty || "",
        section_heading: `第${matchedIdx + 1}段`,
        original_commentary: clipped,
      },
    ],
    matchedIdx,
  };
}

function buildSilentCommentaryRefsBySentence(targetItems, cursorHint = null) {
  const commentariesBySentence = {};
  let searchCursor = cursorHint;
  let matchedIdx = null;
  for (const item of targetItems) {
    const ref = buildSilentCommentaryRefForSentences([item.text], searchCursor);
    commentariesBySentence[item.sentence_id] = ref.commentaries;
    if (ref.matchedIdx !== null) {
      searchCursor = ref.matchedIdx;
      matchedIdx = ref.matchedIdx;
    }
  }
  return { commentariesBySentence, matchedIdx };
}

const _commJuanParaCache = new Map();
let _commCrossJuanBusy = false;
let _commAlignPendingId = null;

async function fetchCommentaryJuanParagraphs(masterMeta, juan) {
  if (masterMeta && masterMeta.static) return null; // 純靜態大師不跨卷取段
  const key = `${masterMeta.master_id}:${juan}`;
  if (_commJuanParaCache.has(key)) return _commJuanParaCache.get(key);
  let paras = null;
  try {
    if (!commStaticJuanKnown(masterMeta.master_id, juan)) throw new Error("no static juan");
    const juanStr = String(juan).padStart(3, "0");
    const res = await fetch(`./data/commentaries/${masterMeta.master_id}/${juanStr}.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" });
    if (res.ok) {
      const data = await res.json();
      paras = data.paragraphs || null;
    }
  } catch {}
  if (!paras && masterMeta.cbeta_id) {
    try {
      const data = await fetchCommentaryFromGitHubClient(masterMeta, juan);
      paras = data.paragraphs || null;
    } catch {}
  }
  _commJuanParaCache.set(key, paras);
  return paras;
}

function getSentenceOrdinal(sentenceId) {
  if (!state.bundle?.sutra) return null;
  let idx = 0;
  let total = 0;
  let found = -1;
  for (const p of state.bundle.sutra.paragraphs || []) {
    for (const s of p.sentences || []) {
      if (s.sentence_id === sentenceId) found = idx;
      idx += 1;
      total += 1;
    }
  }
  return found >= 0 && total > 0 ? { idx: found, total } : null;
}

function alignStaticChapterCommentary(sentenceId) {
  // 品級對齊（純靜態大師，如弘一《十輪經大旨》）：以 chapter_ranges 定品，品內再以詞組細定位
  const paras = state.commFull.paragraphs || [];
  const ranges = state.commFull.chapter_ranges || [];
  if (!paras.length || !ranges.length) return;
  let range = null;
  for (const r of ranges) {
    if (sentenceId >= r.start_sentence_id && sentenceId <= r.end_sentence_id) { range = r; break; }
  }
  if (!range) {
    // 落在品範圍外（如卷題句）：取起始 ID 不大於本句的最後一品
    for (const r of ranges) {
      if (r.start_sentence_id <= sentenceId) range = r;
    }
  }
  if (!range) range = ranges[0];
  const staticChapter = range.static_chapter || range.chapter;
  const badgeChapter = range.chapter.replace(/（.*）$/, "");
  const chapterIdxs = [];
  paras.forEach((p, i) => { if (p.chapter === staticChapter) chapterIdxs.push(i); });
  if (!chapterIdxs.length) return;
  let targetIdx = chapterIdxs[0];
  let phrase = null;
  const targetSent = findSentenceText(sentenceId);
  if (targetSent) {
    const chapterParas = chapterIdxs.map((i) => paras[i]);
    const hit = findBestCommentaryMatch(targetSent, 0, chapterParas);
    if (hit) {
      targetIdx = chapterIdxs[hit.idx];
      phrase = hit.phrase;
    }
  }
  state.commCursorIdx = targetIdx;
  state.commAlignedIdx = targetIdx;
  state.commMatchedPhrase = phrase;
  highlightAndScrollCommentary(targetIdx, phrase);
  els.commAlignBadge.textContent = phrase ? `大旨對照・${badgeChapter}・引「${phrase}」` : `大旨對照・${badgeChapter}`;
  els.commAlignBadge.className = "align-badge match";
}

// Ver2.11：確定性對齊地圖——由譯文 citations 的註疏段號參照離線建成
// （sentence_id → master_id → [卷, 段]），前端對齊優先查地圖定錨，
// 地圖未涵蓋句才走啟發式引文比對（科判式註疏不逐字引經，啟發式先天不足，
// 智顗《菩薩戒義疏》殺戒句誤配流通段即其例）。
function lookupAlignMapEntry(alignMap, sentenceId, masterId) {
  const entry = alignMap?.map?.[sentenceId]?.[masterId];
  // Ver2.12：條目可為 [卷, 段]（Ver2.11 citations 版）或 [卷, 段, tier]（離線對齊版）
  if (!Array.isArray(entry) || (entry.length !== 2 && entry.length !== 3)) return null;
  const juan = Number(entry[0]);
  const para = Number(entry[1]);
  if (!Number.isInteger(juan) || !Number.isInteger(para) || juan < 1 || para < 1) return null;
  return [juan, para];
}

// Ver2.12：離線對齊地圖條目的信心層級（A 錨點/B 窗選段/C 插值）；
// Ver2.11 citations 地圖無 tier，回 null（全條目視同定錨，不啟用混合落點）。
function lookupAlignMapTier(alignMap, sentenceId, masterId) {
  const entry = alignMap?.map?.[sentenceId]?.[masterId];
  if (!Array.isArray(entry) || entry.length !== 3) return null;
  return entry[2] === "A" || entry[2] === "B" || entry[2] === "C" ? entry[2] : null;
}

// Ver2.12 混合落點的經牒命中判定：落點段含經句 ≥12 字連續逐字引文
//（經牒段必逐字牒經；通用開頭短引如「爾時佛告」不足 12 字，不誤觸——
// 法華 275 句判讀實測：≥12 字門檻下混合落點誤配率不劣於純地圖）。
function hasVerbatimQuote12(sentenceText, paraText) {
  const s = normalizeCommMatchText(sentenceText || "");
  const p = normalizeCommMatchText(paraText || "");
  if (!s || !p) return false;
  if (s.length < 12) return p.includes(s);
  for (let i = 0; i + 12 <= s.length; i++) {
    if (p.includes(s.slice(i, i + 12))) return true;
  }
  return false;
}

async function ensureAlignMap(sutraId) {
  if (!sutraId) return null;
  if (state.alignMapSutraId === sutraId) return state.alignMap;
  if (state.alignMapAttempted && state.alignMapSutraId === sutraId) return null;
  state.alignMapSutraId = sutraId;
  state.alignMapAttempted = true;
  state.alignMap = null;
  try {
    const res = await fetch(`./data/align_maps/${encodeURIComponent(sutraId)}.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" });
    if (res.ok) {
      const data = await res.json();
      if (data && data.map && typeof data.map === "object") state.alignMap = data;
    }
  } catch (_) {
    state.alignMap = null; // 無地圖的經走啟發式 fallback
  }
  return state.alignMap;
}

async function alignCommentaryToSentence(sentenceId, opts = {}) {
  // Ver2.13 外來 id 防禦：快照句不在當前 bundle 經句中（切卷/切經後殘留）→ 清除快照，
  // 不強制回復 activeSentenceId（外來 id 會使譯文面板原文引用空白、誤顯「尚無譯文」）。
  if (commAlignSnapshotActive() && state.commAlignSnapshotId && !findSentenceText(state.commAlignSnapshotId)) {
    state.commAlignSnapshotId = null;
  }
  // Ver2.10：快照有效期間對齊只認快照句——選取若已漂移（版面位移 mouseenter），
  // 回復快照句為選取並以之對齊，杜絕「點殺戒句→切智顗→誤對齊結罪句流通段」的時序競態。
  if (commAlignSnapshotActive() && state.commAlignSnapshotId && sentenceId !== state.commAlignSnapshotId) {
    sentenceId = state.commAlignSnapshotId;
  }
  if (commAlignSnapshotActive() && state.commAlignSnapshotId && state.activeSentenceId !== state.commAlignSnapshotId) {
    state.activeSentenceId = state.commAlignSnapshotId;
    syncSentenceHighlight();
    renderAnalysisPanel();
  }
  // Ver1.92 品級預設：句落入覆寫段（如普門品段）且未手動選過註疏時，先改選該段預設註疏
  // （普門品段→《會義》），新註疏載入完成會自行對齊本句，不再以舊註疏落點。
  if (await applyChapterCommentaryDefault(sentenceId)) return;
  if (!state.commFull || !state.commFull.paragraphs?.length) {
    // Ver2.132：空段落終態徽章，不停留在載入中
    if (state.commFull) {
      els.commAlignBadge.textContent = "本卷無註疏段落";
      els.commAlignBadge.className = "align-badge hold";
    }
    return;
  }

  // Ver2.13：品級對齊（align_mode chapter，如圓測補篇、弘一十輪大旨）改為地圖未命中時的
  // fallback——補篇已有確定性對齊地圖（品八 282 句），地圖定錨優先於品級對照；
  // 無地圖的品級註疏（十輪）行為不變。
  const _isChapterMode = !!(state.commFull.master && state.commFull.master.align_mode === "chapter");

  const targetSent = findSentenceText(sentenceId);
  if (!targetSent) return;

  // Ver2.11：地圖優先——命中即定錨該段（卷次不同先切卷，載入後由其對齊再命中地圖）；
  // 手動切卷保留期間尊重手動卷次（地圖卷≠現卷時不強制切回，落回啟發式）。
  const _mapMasterMeta = state.commFull.master;
  if (_mapMasterMeta?.master_id) {
    const _alignMap = await ensureAlignMap(state.currentSutraId);
    if (state.activeSentenceId !== sentenceId && !commAlignSnapshotActive()) return;
    const _mapEntry = lookupAlignMapEntry(_alignMap, sentenceId, _mapMasterMeta.master_id);
    if (_mapEntry) {
      const [_mapJuan, _mapPara] = _mapEntry;
      const _curJuan = Number(state.commFull.juan) || 1;
      const _hold = isCommJuanManualHoldActive(state.commJuanManualHold, _mapMasterMeta.master_id, sentenceId, Number(state.currentFascicle) || 1);
      if (_mapJuan !== _curJuan && !_hold && opts.allowCrossJuan !== false) {
        // 防遞迴：同一句＋註疏＋目標卷只切一次；切卷未達（卷次缺號取近卷）則落回啟發式
        const _attemptKey = `${sentenceId}|${_mapMasterMeta.master_id}|${_mapJuan}`;
        if (state._mapJuanAttempted !== _attemptKey) {
          state._mapJuanAttempted = _attemptKey;
          await loadCommentaryFulltext(_mapMasterMeta.master_id, _mapJuan);
          return;
        }
      }
      if (_mapJuan === _curJuan) {
        const _idx = _mapPara - 1;
        if (_idx >= 0 && _idx < state.commFull.paragraphs.length) {
          // Ver2.12 混合落點：地圖條目為 C 層（插值推估）且啟發式命中強錨定
          // 或落點段含 ≥12 字逐字引文（經牒命中）時，改採啟發式落點（落回下方流程）；
          // A/B 層與無 tier 的 Ver2.11 地圖恆採地圖定錨（法華 275 句判讀門檻判定）。
          let _hybridToHeuristic = false;
          if (lookupAlignMapTier(_alignMap, sentenceId, _mapMasterMeta.master_id) === "C") {
            const _hHit = findBestCommentaryMatch(targetSent, state.commCursorIdx);
            if (_hHit && (_hHit.hasStartStrong || hasVerbatimQuote12(targetSent, _hHit.paragraph?.text))) {
              _hybridToHeuristic = true;
            }
          }
          if (!_hybridToHeuristic) {
            const _hitIn = findBestCommentaryMatch(targetSent, 0, [state.commFull.paragraphs[_idx]]);
            state.commCursorIdx = _idx;
            state.commAlignedIdx = _idx;
            state.commMatchedPhrase = _hitIn ? _hitIn.phrase : null;
            highlightAndScrollCommentary(_idx, state.commMatchedPhrase);
            const _mapSourceLabel = typeof _alignMap?.source_label === "string" && _alignMap.source_label ? _alignMap.source_label : null;
            els.commAlignBadge.textContent = _mapSourceLabel ? `第${_mapPara}段・依${_mapSourceLabel}` : `第${_mapPara}段・依譯文註疏參照`;
            els.commAlignBadge.className = "align-badge match";
            lockCommSelection(900);
            return;
          }
        }
      }
    }
  }

  // Ver2.13：地圖未命中（或混合落點改採啟發式判定前）的品級註疏走品級對照
  if (_isChapterMode) {
    alignStaticChapterCommentary(sentenceId);
    return;
  }

  const hit = findBestCommentaryMatch(targetSent, state.commCursorIdx);

  // 跨卷強弱比較：本卷僅弱命中（通用詞組）或命中位置與句子在經中的相對位置相差過遠時，
  // 搜尋其他卷次；他卷命中詞組更長、或同長但位置明顯更合理時才切卷，避免弱匹配阻斷跨卷。
  const masterMeta = state.commFull.master;
  const totalJuans = Number(state.commFull.total_juans) || 1;
  const curJuan = Number(state.commFull.juan) || 1;
  const ord = getSentenceOrdinal(sentenceId);
  // 句子相對位置必須以全經計：多卷經（如華嚴 80 卷、楞嚴 10 卷）的 bundle 只含目前卷，
  // 若只用卷內比例，後卷開頭的句子會被誤判成全經開頭而切錯註疏卷次
  const sutraTotal = Number(state.bundle?.fascicle_count) || 1;
  const fascicle = Number(state.currentFascicle) || 1;
  const localRatio = ord ? ord.idx / ord.total : 0;
  const ratio = sutraTotal <= 1 ? localRatio : (fascicle - 1 + localRatio) / sutraTotal;
  const approxTotal = state.commFull.paragraphs.length * totalJuans;
  const curGlobalApprox = hit ? (curJuan - 1) * state.commFull.paragraphs.length + hit.idx : 0;
  const curDevApprox = hit ? Math.abs(curGlobalApprox - ratio * approxTotal) : Infinity;
  // Ver2.08：註疏卷次跟隨當前經文卷次——跟隨卷與現卷不同時降低跨卷觸發門檻，
  // 避免本卷弱命中（通用詞組 len 8–11、位置偏差未過舊門檻）擋住切卷（智顗義疏停卷 1 實測根因）；
  // 手動切卷保留期間（同註疏＋同經句＋同經文卷）不自動跟隨，換句/換卷/換註疏即解除。
  const followJuan = resolveClientCommentaryJuan(masterMeta, fascicle, sutraTotal, _commIndexCache);
  const followMismatch = totalJuans > 1 && followJuan !== curJuan;
  const holdActive = isCommJuanManualHoldActive(state.commJuanManualHold, masterMeta?.master_id, sentenceId, fascicle);
  if (state.commJuanManualHold && !holdActive) state.commJuanManualHold = null;
  const wantCross =
    opts.allowCrossJuan !== false &&
    !holdActive &&
    masterMeta &&
    (masterMeta.primary_work || masterMeta.cbeta_id) &&
    totalJuans > 1 &&
    (!hit || hit.len < 8 || curDevApprox > approxTotal * 0.2 || (hit.len < 12 && curDevApprox > approxTotal * 0.1) ||
      (followMismatch && (!hit || hit.len < 12 || curDevApprox > approxTotal * 0.05)));

  // 跨卷搜尋進行中點了新句：登記待對齊並等搜尋結束補跑，先不以本卷弱命中落點
  // （Ver1.61 實測：百門句首次點選短暫落疏卷23、再點才切卷30，即此競態）
  if (wantCross && _commCrossJuanBusy) {
    _commAlignPendingId = sentenceId;
    els.commAlignBadge.textContent = "跨卷搜尋對齊中...";
    els.commAlignBadge.className = "align-badge hold";
    return;
  }
  const needCross = wantCross && !_commCrossJuanBusy;

  if (needCross) {
    _commCrossJuanBusy = true;
    els.commAlignBadge.textContent = "跨卷搜尋對齊中...";
    els.commAlignBadge.className = "align-badge hold";
    try {
      const counts = {};
      const parasByJuan = {};
      counts[curJuan] = state.commFull.paragraphs.length;
      parasByJuan[curJuan] = state.commFull.paragraphs;
      // 候選卷次：註疏 ≤12 卷時全卷搜尋（圓覺、金剛、楞嚴等）；
      // 大部頭註疏（如澄觀《演義鈔》90 卷）只搜預期位置附近的窗口，避免一次弱命中就載入全部卷次
      let candidateJuans = [];
      if (totalJuans <= 12) {
        for (let j = 1; j <= totalJuans; j++) {
          if (j !== curJuan) candidateJuans.push(j);
        }
      } else {
        const anchor = Math.max(1, Math.min(totalJuans, Math.round(ratio * totalJuans + 0.5)));
        const expected = resolveClientCommentaryJuan(masterMeta, fascicle, sutraTotal, _commIndexCache);
        const candSet = new Set();
        [anchor, expected, curJuan].forEach((c) => {
          for (let d = -2; d <= 2; d++) {
            const j = c + d;
            if (j >= 1 && j <= totalJuans && j !== curJuan) candSet.add(j);
          }
        });
        candidateJuans = Array.from(candSet).sort((a, b) => Math.abs(a - anchor) - Math.abs(b - anchor));
      }
      // Ver2.132：候選卷次平行抓取（舊版逐卷 await，華嚴大部頭註疏窗口十餘卷串行等待）
      const _candResults = await Promise.all(candidateJuans.map(async (j) => [j, await fetchCommentaryJuanParagraphs(masterMeta, j)]));
      if (state.activeSentenceId !== sentenceId) return;
      for (const [j, paras] of _candResults) {
        if (paras?.length) {
          parasByJuan[j] = paras;
          counts[j] = paras.length;
        }
      }
      // 大部頭註疏窗口弱命中時逐步擴大搜尋：經卷與疏卷的內容分布未必線性對應
      // （如華嚴經卷三十對應澄觀疏卷三十，而非比例推算的卷二十三），
      // 窗口內覆蓋不足時依距錨點遠近繼續往外找強命中（上限 40 卷）。
      // 弱命中判定須防通用句首詞組（如「善根迴向」）以覆蓋 4 冒充強命中而阻斷擴大：
      // 句首命中僅在覆蓋 ≥6 時才算強，覆蓋 8–9 且無句首命中亦視為弱。
      if (totalJuans > 12) {
        const anchor = Math.max(1, Math.min(totalJuans, Math.round(ratio * totalJuans + 0.5)));
        const fetchedSet = new Set(candidateJuans);
        const evalWeak = () => {
          let bestCov = hit ? hit.len : 0;
          let bestStart = Boolean(hit?.hasStart);
          for (const j of fetchedSet) {
            if (!parasByJuan[j]) continue;
            const h = findBestCommentaryMatch(targetSent, 0, parasByJuan[j]);
            if (h) {
              if (h.len > bestCov) bestCov = h.len;
              if (h.hasStart) bestStart = true;
            }
          }
          return bestCov < 8 ? !(bestStart && bestCov >= 6) : bestCov < 10 && !bestStart;
        };
        if (evalWeak()) {
          const rest = [];
          for (let j = 1; j <= totalJuans; j++) {
            if (j !== curJuan && !fetchedSet.has(j)) rest.push(j);
          }
          rest.sort((a, b) => Math.abs(a - anchor) - Math.abs(b - anchor));
          for (const j of rest) {
            if (fetchedSet.size >= 40) break;
            const paras = await fetchCommentaryJuanParagraphs(masterMeta, j);
            if (state.activeSentenceId !== sentenceId) return;
            fetchedSet.add(j);
            if (paras?.length) {
              parasByJuan[j] = paras;
              counts[j] = paras.length;
            }
            if (!evalWeak()) break;
          }
          candidateJuans = Array.from(fetchedSet);
        }
      }
      const offsets = {};
      let totalParas = 0;
      const allFetched = totalJuans <= 12 && candidateJuans.every((j) => parasByJuan[j]);
      if (allFetched) {
        let acc = 0;
        for (let j = 1; j <= totalJuans; j++) {
          offsets[j] = acc;
          acc += counts[j] || 0;
          totalParas = acc;
        }
      } else {
        // 未全卷載入時以目前卷段落數近似每卷長度推算全域位置（僅供強弱比較的門檻判斷）
        const perJuan = state.commFull.paragraphs.length;
        for (let j = 1; j <= totalJuans; j++) offsets[j] = (j - 1) * perJuan;
        totalParas = approxTotal;
      }
      const expectedGlobal = ratio * totalParas;
      const curDev = hit ? Math.abs(offsets[curJuan] + hit.idx - expectedGlobal) : Infinity;
      let bestOther = null;
      for (let j = 1; j <= totalJuans; j++) {
        if (j === curJuan || !parasByJuan[j]) continue;
        const h = findBestCommentaryMatch(targetSent, 0, parasByJuan[j]);
        if (!h) continue;
        const dev = Math.abs(offsets[j] + h.idx - expectedGlobal);
        // 低覆蓋（<6）同分時 3 字覆蓋多為通用詞組噪音，改以位置偏差決勝，避免落到遠處的同分弱命中
        if (
          !bestOther ||
          h.len > bestOther.hit.len ||
          (h.len === bestOther.hit.len &&
            (h.len < 6
              ? dev < bestOther.dev || (dev === bestOther.dev && h.len3 > bestOther.hit.len3)
              : h.len3 > bestOther.hit.len3 || (h.len3 === bestOther.hit.len3 && dev < bestOther.dev)))
        ) {
          bestOther = { juan: j, hit: h, dev };
        }
      }
      // 弱命中鄰句聚合決勝：孤立通用句（如華嚴百門「譬如真如…」）各卷覆蓋皆弱且相近，
      // 位置偏差的比例錨點又未必正確；改以目標句前後鄰句在各卷的覆蓋總和決勝——
      // 註疏釋的是整段文脈，正確卷次對鄰句群的覆蓋會明顯高出。
      if (hit && hit.len < 6 && ord) {
        const flatSents = [];
        for (const p of state.bundle?.sutra?.paragraphs || []) {
          for (const s of p.sentences || []) flatSents.push(s.text);
        }
        const neighbors = [];
        for (let d = -3; d <= 3; d++) {
          if (d === 0) continue;
          const t = flatSents[ord.idx + d];
          if (t) neighbors.push(t);
        }
        if (neighbors.length) {
          const aggOf = (paras) => {
            let sum = 0;
            for (const t of neighbors) {
              const h = findBestCommentaryMatch(t, 0, paras);
              sum += h ? h.len : 0;
            }
            return sum;
          };
          const curAgg = aggOf(state.commFull.paragraphs);
          let aggBest = null;
          for (let j = 1; j <= totalJuans; j++) {
            if (j === curJuan || !parasByJuan[j]) continue;
            const h = findBestCommentaryMatch(targetSent, 0, parasByJuan[j]);
            if (!h || h.len < hit.len) continue;
            const agg = aggOf(parasByJuan[j]);
            if (!aggBest || agg > aggBest.agg) aggBest = { juan: j, hit: h, agg };
          }
          if (aggBest && aggBest.agg >= curAgg + 4) {
            bestOther = { juan: aggBest.juan, hit: aggBest.hit, dev: 0, forceSwitch: true };
          }
        }
      }
      // Ver2.132：跨卷切換防來回跳——已到過的卷次不回切、自動切卷最多兩次
      const _trailKey = `${sentenceId}|${masterMeta.master_id}`;
      if (!state._commSwitchTrail || state._commSwitchTrail.key !== _trailKey) {
        state._commSwitchTrail = { key: _trailKey, juans: new Set(), switches: 0 };
      }
      state._commSwitchTrail.juans.add(curJuan);
      if (
        bestOther &&
        shouldAllowCommJuanSwitch(state._commSwitchTrail, bestOther.juan) &&
        (commHitIsConfident(bestOther.hit) || (bestOther.forceSwitch && bestOther.hit.len >= 6)) &&
        (bestOther.forceSwitch ||
          !hit ||
          bestOther.hit.len >= hit.len + (hit.len < 8 ? 2 : 3) ||
          (bestOther.hit.len === hit.len && bestOther.hit.len3 >= hit.len3 + 2) ||
          (bestOther.hit.len > hit.len && bestOther.dev < curDev - totalParas * 0.1) ||
          (bestOther.hit.len === hit.len && bestOther.dev < curDev - totalParas * 0.1) ||
          // Ver2.08：跟隨卷命中不弱於本卷（len 差 ≤2）且位置偏差更小 → 切到跟隨卷（卷次跟隨經文卷次）
          (bestOther.juan === followJuan && hit && bestOther.hit.len >= hit.len - 2 && bestOther.dev < curDev))
      ) {
        state._commSwitchTrail.switches += 1;
        state._commSwitchTrail.juans.add(bestOther.juan);
        await loadCommentaryFulltext(masterMeta.master_id, bestOther.juan);
        return;
      }
    } finally {
      _commCrossJuanBusy = false;
      const _pending = _commAlignPendingId;
      _commAlignPendingId = null;
      // Ver2.132：待對齊句與剛搜尋完的句相同時不重跑（舊版切卷載入的對齊又登記
      // 待對齊，搜尋結束再跑一次全候選搜尋，是來回跳與長時間載入的放大器）
      if (_pending && _pending !== sentenceId && _pending === state.activeSentenceId) {
        setTimeout(() => {
          if (state.activeSentenceId === _pending) alignCommentaryToSentence(_pending, opts);
        }, 0);
      }
    }
    if (state.activeSentenceId !== sentenceId) return;
  }

  if (hit && commHitIsConfident(hit)) {
    state.commCursorIdx = hit.idx;
    state.commAlignedIdx = hit.idx;
    state.commMatchedPhrase = hit.phrase;
    highlightAndScrollCommentary(hit.idx, hit.phrase);
    els.commAlignBadge.textContent = `第${hit.idx + 1}段・引「${hit.phrase}」`;
    els.commAlignBadge.className = "align-badge match";
    lockCommSelection(900); // Ver2.10：對齊捲動穩定前快照續效，捲動同步不得改選取
    return;
  }
  if (hit) {
    // Ver2.132：弱命中（常用詞短語/分散覆蓋）不硬配——保留原位置，徽章明示無對應
    els.commAlignBadge.textContent = "未找到對應段落";
    els.commAlignBadge.className = "align-badge hold";
    lockCommSelection(900);
    return;
  }

  els.commAlignBadge.textContent = `保持第${state.commCursorIdx + 1}段`;
  els.commAlignBadge.className = "align-badge hold";
  lockCommSelection(900); // Ver2.10：同上
}

function highlightAndScrollCommentary(paraIdx, matchedPhrase = null) {
  const container = els.commFullBody;
  container.querySelectorAll(".comm-para.aligned").forEach((el) => el.classList.remove("aligned"));

  const targetEl = container.querySelector(`[data-comm-index="${paraIdx}"]`);
  if (!targetEl) return;

  targetEl.classList.add("aligned");

  if (matchedPhrase) {
const textDiv = targetEl.querySelector(".comm-para-text");
if (textDiv) {
// Ver1.93：matchedPhrase 為缺字正規化後詞組；先在顯示座標命中，再回映原文區間標色，
// 使代字虛線標註與引文標色可並存（原文引文常跨標點，容許標點與 ◈ 插入）。
const orig = textDiv.dataset.rawText || textDiv.textContent || "";
const idx = buildGlyphDisplayIndex(orig);
const esc = (c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const pattern = Array.from(matchedPhrase).map(esc).join("[，、。；？！：「」『』《》〈〉\\s◈]*");
const re = new RegExp(pattern, "u");
const m = idx.displayText.match(re);
if (m) {
const dStart = Array.from(idx.displayText.slice(0, m.index)).length;
const dEnd = dStart + Array.from(m[0]).length;
const oStart = idx.map[dStart]?.origStart?? 0;
const oEnd = idx.map[dEnd - 1]?.origEnd?? idx.origChars.length;
textDiv.innerHTML =
buildDisplayGlyphHtml(idx.origChars.slice(0, oStart).join("")) +
`<span class="comm-phrase-hit">${buildDisplayGlyphHtml(idx.origChars.slice(oStart, oEnd).join(""))}</span>` +
buildDisplayGlyphHtml(idx.origChars.slice(oEnd).join(""));
}
}
}

targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
}

// ---------- 渲染經文全文 ----------
function renderSutraContent() {
  if (!state.bundle?.sutra) return;
  els.sutraContent.innerHTML = "";

  const paras = state.bundle.sutra.paragraphs || [];
  paras.forEach((p) => {
    const appendixMarker = appendixMarkerForParagraph(
      state.bundle.sutra.sutra_id || state.currentSutraId,
      state.currentFascicle,
      p
    );
    if (appendixMarker) {
      const divider = document.createElement("div");
      divider.className = "appendix-divider";
      divider.textContent = appendixMarker.label;
      els.sutraContent.appendChild(divider);
    }
    const card = document.createElement("div");
    card.className = "para-card" + (p.type === "heading" ? " heading" : "");
    card.dataset.paraIndex = String(p.index);

    const badge = document.createElement("div");
    badge.className = "para-index-badge";
    badge.textContent = String(p.index);
    card.appendChild(badge);

    const textDiv = document.createElement("div");
    textDiv.className = "para-text";

    (p.sentences || []).forEach((sent) => {
      const isCached = Boolean(state.bundle.translations?.[sent.sentence_id]);
      const span = document.createElement("span");
      span.className = "sentence" + (isCached ? " cached" : "");
      span.dataset.sentenceId = sent.sentence_id;
      span.dataset.rawText = sent.text;
      if (bopomofoState.mode !== "off" && bopomofoState.dict && p.type === "prose") {
        span.innerHTML = buildBopomofoRubyHtml(sent.text, bopomofoState.mode);
      } else {
        span.innerHTML = buildDisplayGlyphHtml(sent.text);
      }

      span.addEventListener("mouseenter", () => handleSentenceHover(sent.sentence_id));
      span.addEventListener("click", () => handleSentenceClick(sent.sentence_id));

      textDiv.appendChild(span);
    });

    card.appendChild(textDiv);
    els.sutraContent.appendChild(card);
  });
}

function highlightSearchInSutra(query) {
const qn = query? normalizeDisplayGlyphs(query): "";
document.querySelectorAll(".sentence").forEach((el) => {
const raw = el.dataset.rawText || el.textContent || "";
const hit = query && (raw.includes(query) || (qn && normalizeDisplayGlyphs(raw).includes(qn)));
el.classList.toggle("search-hit", Boolean(hit));
});
}

function syncSentenceHighlight() {
  document.querySelectorAll(".sentence").forEach((el) => {
    const sid = el.dataset.sentenceId;
    el.classList.toggle("hovered", sid === state.activeSentenceId);
    el.classList.toggle("locked", sid === state.lockedSentenceId);
    el.classList.toggle("cached", Boolean(state.bundle?.translations?.[sid]));
    const inActiveBatch =
      batchTranslateState.running &&
      (sid === batchTranslateState.currentSentenceId || batchTranslateState.currentSentenceIds?.has(sid));
    el.classList.toggle("batch-translating", Boolean(inActiveBatch));
  });
  // Ver2.19：選句變更（點句/hover/捲動同步/跳轉）即時更新讀經進度條
  refreshReadingProgress();
}

// ---------- 游標連動與 Cache-First 翻譯 ----------
// Ver2.09：註疏切換選取鎖定——開啟註疏選單/切換註疏載入與對齊捲動期間，
 // 捲動同步（版面位移觸發的 mouseenter）不得改選取句，避免對齊目標被換成鄰句（如梵網殺戒句被換成結罪句）。
function lockCommSelection(ms = 900) {
  state.commSelectLockUntil = Date.now() + ms;
}
// Ver2.10：對齊目標快照——開啟選單/切換註疏動作開始瞬間快照當前句（鎖定句優先），
// 選單開啟與切換全程禁用 hover/捲動同步改選取，對齊只認快照句；
// 使用者親手點句（handleSentenceClick）才解除快照。快照於選單關閉、切換完成且鎖定期滿後自動失效。
function snapshotCommAlignTarget() {
  const id = state.lockedSentenceId || state.activeSentenceId;
  if (id) state.commAlignSnapshotId = id;
  lockCommSelection(900);
}
function commAlignSnapshotActive() {
  if (!state.commAlignSnapshotId) return false;
  if (state.commSwitching) return true;
  if (els.masterPopupMenu && els.masterPopupMenu.style.display !== "none") return true;
  if (state.commSelectLockUntil && Date.now() < state.commSelectLockUntil) return true;
  state.commAlignSnapshotId = null; // 選單已關、切換完成、鎖定期滿 → 快照失效
  return false;
}
function isCommSelectionLocked() {
  if (state.commSwitching) return true;
  if (els.masterPopupMenu && els.masterPopupMenu.style.display !== "none") return true;
  if (commAlignSnapshotActive()) return true;
  return Boolean(state.commSelectLockUntil && Date.now() < state.commSelectLockUntil);
}

function handleSentenceHover(sentenceId) {
  if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) {
    return;
  }
  if (isCommSelectionLocked()) {
    return;
  }
  if (state.lockedSentenceId && state.lockedSentenceId !== sentenceId) {
    return;
  }
  state.activeSentenceId = sentenceId;
  syncSentenceHighlight();
  renderAnalysisPanel();
  alignCommentaryToSentence(sentenceId);
}

function handleSentenceClick(sentenceId) {
  // Ver2.10：使用者親手點句即解除對齊快照（新選取為準），快照只擋捲動同步漂移、不擋真人點選
  state.commAlignSnapshotId = null;
  state.commSelectLockUntil = 0;
  // Ver1.95：使用者已親手點句，取消跳轉待校正，不再把畫面搶回原目標句
  if (pendingSentencePositionId && pendingSentencePositionId !== sentenceId) cancelSentencePositioning();
  const isUntranslated = !state.bundle?.translations?.[sentenceId];

  if (state.lockedSentenceId === sentenceId) {
    if (isUntranslated) {
      // 尚無譯文時，再次點擊同一句直接重試翻譯（解除鎖定可點上方「已鎖定」鈕）
      triggerTranslateSentence(sentenceId, false);
      return;
    }
    state.lockedSentenceId = null;
  } else {
    state.lockedSentenceId = sentenceId;
    state.activeSentenceId = sentenceId;
  }
  mobileUiState.sentenceBarDismissedId = null;
  syncSentenceHighlight();
  renderAnalysisPanel();
  alignCommentaryToSentence(sentenceId);
  updateMobileSentenceBar();
  // Ver1.74：選句即記錄閱讀位置；引導第 1 步完成
  if (state.lockedSentenceId === sentenceId) saveLastRead(sentenceId);
  guideNotify("sentence");

  if (state.lockedSentenceId === sentenceId && isUntranslated) {
    triggerTranslateSentence(sentenceId, false);
  }

  // 若正在朗讀（或暫停朗讀中），點擊其他經句即立刻跳轉至該句並從頭續讀
  if (ttsState.playing && ttsState.queue.length) {
    const targetIdx = findQueueIdxForSentence(ttsState.queue, sentenceId);
    if (targetIdx !== -1) {
      ttsState.paused = false;
      ttsState.pageOriginQIdx = targetIdx;
      ttsState.runId += 1;
      acquireScreenWakeLock();
      updateTtsButtons();
      speakQueueIndex(targetIdx, ttsState.runId, true);
    }
  }
}

function findSentenceText(sentenceId) {
  if (!state.bundle?.sutra) return "";
  for (const p of state.bundle.sutra.paragraphs || []) {
    for (const s of p.sentences || []) {
      if (s.sentence_id === sentenceId) return s.text;
    }
  }
  return "";
}

// ==================== AI 譯經分組模式與智慧脈絡 ====================
const TRANSLATE_GROUP_MODE_KEY = "buddhasutra_translate_group_mode";
const VALID_TRANSLATE_GROUP_MODES = ["semantic", "quote_group", "smart_batch", "single"];
const TRANSLATE_GROUP_MODE_HINTS = {
  semantic: "【推薦】自動合併連續短自然段與問答（上限 6 句／160 字），中段整段送譯，長段依「。？！」均勻切分並拆回原句存庫；手動點短句亦自動合批。",
  quote_group: "遇到「…」引號對話（5 句與 160 字內）優先整組同譯，過長或非對話句自動依 3～5 句／150 字切批；保留逐句存庫與金色底線。",
  smart_batch: "連續譯經於同段內打包 3～5 句（約 120～150 字）送譯；手動點到不足 10 字短句時自動與鄰句併組同譯。",
  single: "每句經文單獨呼叫一次 AI API（配額消耗較大，但每次只處理 1 句）。",
};

function getTranslateGroupMode() {
  try {
    const raw = localStorage.getItem(TRANSLATE_GROUP_MODE_KEY);
    if (VALID_TRANSLATE_GROUP_MODES.includes(raw)) return raw;
  } catch {}
  return "semantic";
}

function setTranslateGroupMode(mode) {
  const valid = VALID_TRANSLATE_GROUP_MODES.includes(mode) ? mode : "semantic";
  try {
    localStorage.setItem(TRANSLATE_GROUP_MODE_KEY, valid);
  } catch {}
  syncTranslateGroupModeSelectors(valid);
  return valid;
}

function syncTranslateGroupModeSelectors(modeOverride = null) {
  const mode = modeOverride || getTranslateGroupMode();
  if (els.translateGroupModeSelect) els.translateGroupModeSelect.value = mode;
  if (els.batchModalGroupModeSelect) els.batchModalGroupModeSelect.value = mode;
  if (els.translateGroupModeHint) {
    els.translateGroupModeHint.textContent = TRANSLATE_GROUP_MODE_HINTS[mode] || "";
  }
}

function getAllFascicleSentencesFlat(sutraData = state.bundle?.sutra) {
  const flat = [];
  for (const p of sutraData?.paragraphs || []) {
    const sents = p.sentences || [];
    for (let i = 0; i < sents.length; i++) {
      const s = sents[i];
      if (!s?.sentence_id || !s.text || !s.text.trim()) continue;
      flat.push({
        flatIdx: flat.length,
        paraIndex: p.index,
        paraId: p.paragraph_id || `p_${p.index}`,
        paraType: p.type || "prose",
        sentIdxInPara: i,
        sentence_id: s.sentence_id,
        text: s.text,
      });
    }
  }
  return flat;
}

function findSurroundingSentencesForRange(sentenceIds, minCount = 2, minChars = 60, maxCount = 5, sutraData = state.bundle?.sutra) {
  const flat = getAllFascicleSentencesFlat(sutraData);
  if (!flat.length) return { prev: [], next: [] };
  const idSet = new Set(Array.isArray(sentenceIds) ? sentenceIds : [sentenceIds]);
  let minIdx = Infinity;
  let maxIdx = -1;
  for (const item of flat) {
    if (idSet.has(item.sentence_id)) {
      if (item.flatIdx < minIdx) minIdx = item.flatIdx;
      if (item.flatIdx > maxIdx) maxIdx = item.flatIdx;
    }
  }
  if (maxIdx < 0) return { prev: [], next: [] };

  const prev = [];
  let prevChars = 0;
  for (let step = 1; step <= maxCount; step++) {
    const i = minIdx - step;
    if (i < 0) break;
    const t = flat[i].text || "";
    prev.push(t);
    prevChars += t.length;
    if (prev.length >= minCount && prevChars >= minChars) break;
  }
  prev.reverse();

  const next = [];
  let nextChars = 0;
  for (let step = 1; step <= maxCount; step++) {
    const i = maxIdx + step;
    if (i >= flat.length) break;
    const t = flat[i].text || "";
    next.push(t);
    nextChars += t.length;
    if (next.length >= minCount && nextChars >= minChars) break;
  }

  return { prev, next };
}

function findSurroundingSentences(sentenceId) {
  return findSurroundingSentencesForRange([sentenceId], 2, 60, 5);
}

// 逐段掃描「」引號深度（單段為界，避免跨多段才閉合的大引號將整段經文吞併）
function buildQuoteSegmentsInParagraph(paraSents) {
  const segments = [];
  let depth = 0;
  let curType = null; // "quote" | "plain"
  let curItems = [];

  for (const sent of paraSents) {
    const text = String(sent.text || "");
    const startedInsideQuote = depth > 0;
    let hasQuoteChar = false;
    for (const ch of text) {
      if (ch === "「") {
        depth += 1;
        hasQuoteChar = true;
      } else if (ch === "」") {
        if (depth > 0) depth -= 1;
        hasQuoteChar = true;
      }
    }
    const segType = startedInsideQuote || hasQuoteChar || depth > 0 ? "quote" : "plain";
    if (curType === null || curType === segType) {
      curType = segType;
      curItems.push(sent);
    } else {
      segments.push({ type: curType, sentences: curItems });
      curType = segType;
      curItems = [sent];
    }
    // 該句末尾若正好關閉最外層「」，先結束此 quote 段落，避免兩段獨立引文連成一包
    if (segType === "quote" && depth === 0 && text.includes("」")) {
      segments.push({ type: curType, sentences: curItems });
      curType = null;
      curItems = [];
    }
  }
  if (curItems.length) {
    segments.push({ type: curType || "plain", sentences: curItems });
  }
  return segments;
}

// 選項 1：同段內依句數上限與字數上限切片
function chunkSmartBatchWithinParagraph(sents, maxSents = 5, maxChars = 150) {
  const batches = [];
  let cur = [];
  let curChars = 0;
  for (const s of sents) {
    const len = (s.text || "").length;
    if (cur.length > 0 && (cur.length >= maxSents || curChars + len > maxChars)) {
      batches.push(cur);
      cur = [];
      curChars = 0;
    }
    cur.push(s);
    curChars += len;
  }
  if (cur.length) batches.push(cur);
  return batches;
}

// 選項 3：長段落均勻切分（優先在「。？！」而非「；」收尾處斷批，維持對偶句完整性）
function chunkBalancedParagraph(sents, targetChars = 140, maxSents = 5) {
  const totalChars = sents.reduce((sum, s) => sum + (s.text || "").length, 0);
  if (sents.length <= maxSents && totalChars <= 180) return [sents];

  const k = Math.max(Math.ceil(totalChars / targetChars), Math.ceil(sents.length / maxSents));
  const avgChars = totalChars / k;
  const avgSents = sents.length / k;
  const batches = [];
  let start = 0;

  for (let b = 0; b < k - 1 && start < sents.length; b++) {
    const remainingGroups = k - b;
    const maxEnd = sents.length - (remainingGroups - 1);
    let bestEnd = Math.min(maxEnd, start + 1);
    let bestScore = Infinity;
    let accChars = 0;

    for (let end = start + 1; end <= maxEnd; end++) {
      accChars += (sents[end - 1].text || "").length;
      const count = end - start;
      if (count > maxSents && end > start + 1) break;
      const charDiff = Math.abs(accChars - avgChars) / Math.max(avgChars, 1);
      const countDiff = Math.abs(count - avgSents) / Math.max(avgSents, 1);
      const tailText = (sents[end - 1].text || "").trim();
      const strongBreakBonus = /[。？！][」』）]?$/.test(tailText) ? -0.18 : /[；][」』）]?$/.test(tailText) ? 0.08 : 0;
      const score = charDiff * 0.75 + countDiff * 0.25 + strongBreakBonus;
      if (score < bestScore) {
        bestScore = score;
        bestEnd = end;
      }
    }
    batches.push(sents.slice(start, bestEnd));
    start = bestEnd;
  }
  if (start < sents.length) {
    const tail = sents.slice(start);
    if (tail.length <= maxSents) {
      batches.push(tail);
    } else {
      batches.push(...chunkSmartBatchWithinParagraph(tail, maxSents, 160));
    }
  }
  return batches;
}

function splitRunByParagraph(runItems) {
  const paras = [];
  let cur = null;
  for (const it of runItems) {
    const pid = it.paraId || `p_${it.paraIndex ?? 0}`;
    if (!cur || cur.paraId !== pid) {
      cur = { paraId: pid, paraType: it.paraType || "prose", sentences: [] };
      paras.push(cur);
    }
    cur.sentences.push(it);
  }
  return paras;
}

function planBatchesForContiguousRun(runItems, groupMode) {
  if (!runItems.length) return [];
  if (groupMode === "single") {
    return runItems.map((it) => [it]);
  }

  const paraGroups = splitRunByParagraph(runItems);

  if (groupMode === "smart_batch") {
    const out = [];
    for (const pg of paraGroups) {
      if (pg.paraType === "heading" && pg.sentences.length === 1) {
        out.push(pg.sentences);
      } else {
        out.push(...chunkSmartBatchWithinParagraph(pg.sentences, 5, 150));
      }
    }
    return out;
  }

  if (groupMode === "quote_group") {
    const out = [];
    for (const pg of paraGroups) {
      const segs = buildQuoteSegmentsInParagraph(pg.sentences);
      for (const seg of segs) {
        const segChars = seg.sentences.reduce((sum, s) => sum + (s.text || "").length, 0);
        if (seg.type === "quote" && seg.sentences.length <= 5 && segChars <= 160) {
          out.push(seg.sentences);
        } else {
          out.push(...chunkSmartBatchWithinParagraph(seg.sentences, 5, 150));
        }
      }
    }
    return out;
  }

  // 預設 semantic（選項 3：佛經語意區塊）
  const out = [];
  let shortAcc = [];
  let shortAccChars = 0;

  const flushShortAcc = () => {
    if (shortAcc.length) {
      out.push(shortAcc);
      shortAcc = [];
      shortAccChars = 0;
    }
  };

  for (const pg of paraGroups) {
    const pgChars = pg.sentences.reduce((sum, s) => sum + (s.text || "").length, 0);
    if (pg.paraType === "heading") {
      flushShortAcc();
      out.push(...chunkSmartBatchWithinParagraph(pg.sentences, 5, 150));
      continue;
    }
    if (pgChars <= 80 && pg.sentences.length <= 4) {
      if (
        shortAcc.length > 0 &&
        (shortAcc.length + pg.sentences.length > 6 || shortAccChars + pgChars > 160)
      ) {
        flushShortAcc();
      }
      shortAcc.push(...pg.sentences);
      shortAccChars += pgChars;
      continue;
    }
    flushShortAcc();
    if (pg.sentences.length <= 6 && pgChars <= 180) {
      out.push(pg.sentences);
    } else {
      out.push(...chunkBalancedParagraph(pg.sentences, 140, 5));
    }
  }
  flushShortAcc();
  return out;
}

function planTranslationBatches(queueItems, transMap = {}, batchMode = "skip", groupMode = getTranslateGroupMode()) {
  if (!Array.isArray(queueItems) || !queueItems.length) {
    return { batches: [], skippedCount: 0, pendingSentenceCount: 0 };
  }
  if (batchMode === "retranslate") {
    const batches = planBatchesForContiguousRun(queueItems, groupMode);
    return { batches, skippedCount: 0, pendingSentenceCount: queueItems.length };
  }

  // skip 模式：遇已翻譯句子時切斷連續區間，避免把隔開的句子強行混批
  const batches = [];
  let skippedCount = 0;
  let pendingSentenceCount = 0;
  let curRun = [];

  for (const item of queueItems) {
    const hasExisting = Boolean(transMap?.[item.sentence_id]);
    if (hasExisting) {
      if (curRun.length) {
        batches.push(...planBatchesForContiguousRun(curRun, groupMode));
        curRun = [];
      }
      skippedCount += 1;
    } else {
      curRun.push(item);
      pendingSentenceCount += 1;
    }
  }
  if (curRun.length) {
    batches.push(...planBatchesForContiguousRun(curRun, groupMode));
  }

  return { batches, skippedCount, pendingSentenceCount };
}

function _pickOption1ShortNeighborGroup(paraSents, idxInPara, transMap) {
  const clicked = paraSents[idxInPara];
  const group = [clicked];
  let chars = (clicked.text || "").length;

  for (let i = idxInPara + 1; i < paraSents.length && group.length < 3; i++) {
    const cand = paraSents[i];
    if (transMap[cand.sentence_id]) break;
    const len = (cand.text || "").length;
    if (chars + len > 100) break;
    group.push(cand);
    chars += len;
  }

  // 若在段尾且後方無未譯句，向前併 1 句相鄰短句
  if (group.length === 1 && idxInPara > 0) {
    const prev = paraSents[idxInPara - 1];
    if (!transMap[prev.sentence_id] && chars + (prev.text || "").length <= 100) {
      group.unshift(prev);
    }
  }
  return group.map((s) => s.sentence_id);
}

function resolveManualClickGroup(sentenceId, groupMode = getTranslateGroupMode(), sutraData = state.bundle?.sutra, transMap = state.bundle?.translations || {}) {
  if (!sutraData?.paragraphs?.length || groupMode === "single") return [sentenceId];
  let targetPara = null;
  let idxInPara = -1;
  for (const p of sutraData.paragraphs) {
    const sents = (p.sentences || []).filter((s) => s?.sentence_id && s.text && s.text.trim());
    const idx = sents.findIndex((s) => s.sentence_id === sentenceId);
    if (idx !== -1) {
      targetPara = { ...p, sentences: sents };
      idxInPara = idx;
      break;
    }
  }
  if (!targetPara || idxInPara === -1) return [sentenceId];

  const paraSents = targetPara.sentences;
  const clicked = paraSents[idxInPara];
  const clickedLen = (clicked.text || "").length;

  if (groupMode === "smart_batch") {
    if (clickedLen >= 10) return [sentenceId];
    return _pickOption1ShortNeighborGroup(paraSents, idxInPara, transMap);
  }

  const pickOption1BatchAt = (items, clickedItem) => {
    const batches = chunkSmartBatchWithinParagraph(items, 5, 150);
    const picked = batches.find((batch) => batch.some((item) => item.sentence_id === clickedItem.sentence_id));
    if (!picked) return [sentenceId];
    let start = 0;
    while (start < picked.length && transMap[picked[start].sentence_id]) start += 1;
    let end = picked.length;
    while (end > start && transMap[picked[end - 1].sentence_id]) end -= 1;
    const untrans = picked.slice(start, end);
    return untrans.some((item) => item.sentence_id === sentenceId)
      ? untrans.map((item) => item.sentence_id)
      : [sentenceId];
  };

  if (groupMode === "quote_group") {
    const segs = buildQuoteSegmentsInParagraph(paraSents);
    for (const seg of segs) {
      const segIdx = seg.sentences.findIndex((s) => s.sentence_id === sentenceId);
      if (segIdx === -1) continue;
      const segChars = seg.sentences.reduce((sum, s) => sum + (s.text || "").length, 0);
      if (seg.type === "quote" && seg.sentences.length <= 5 && segChars <= 160) {
        // 僅取包含點擊句之連續未譯引文區間
        let start = segIdx;
        while (start > 0 && !transMap[seg.sentences[start - 1].sentence_id]) start -= 1;
        let end = segIdx + 1;
        while (end < seg.sentences.length && !transMap[seg.sentences[end].sentence_id]) end += 1;
        const picked = seg.sentences.slice(start, end);
        if (picked.length > 1) return picked.map((s) => s.sentence_id);
      }
      return pickOption1BatchAt(seg.sentences, clicked);
    }
    if (clickedLen < 10) {
      return _pickOption1ShortNeighborGroup(paraSents, idxInPara, transMap);
    }
    return [sentenceId];
  }

  // semantic（選項 3）：若位於短散文段內，與同段連續未譯句一併翻譯
  const paraChars = paraSents.reduce((sum, s) => sum + (s.text || "").length, 0);
  if (targetPara.type !== "heading" && paraSents.length <= 4 && paraChars <= 120) {
    let start = idxInPara;
    while (start > 0 && !transMap[paraSents[start - 1].sentence_id]) start -= 1;
    let end = idxInPara + 1;
    while (end < paraSents.length && !transMap[paraSents[end].sentence_id]) end += 1;
    const run = paraSents.slice(start, end);
    const runChars = run.reduce((sum, s) => sum + (s.text || "").length, 0);
    if (run.length > 1 && (clickedLen < 12 || (run.length <= 3 && runChars <= 100))) {
      return run.map((s) => s.sentence_id);
    }
  }
  if (clickedLen < 12) {
    return _pickOption1ShortNeighborGroup(paraSents, idxInPara, transMap);
  }
  return [sentenceId];
}

if (typeof globalThis !== "undefined") {
  globalThis.__buddhaSutraGrouping = {
    getAllFascicleSentencesFlat,
    findSurroundingSentencesForRange,
    buildQuoteSegmentsInParagraph,
    chunkSmartBatchWithinParagraph,
    chunkBalancedParagraph,
    planBatchesForContiguousRun,
    planTranslationBatches,
    resolveManualClickGroup,
  };
}

// ---------- AI 背景連續譯經（從目前所在經句一路翻譯至本卷結束，含 4 層防卡與批次打包機制） ----------
// 後端每次翻譯請求總預算 115 秒（含等鎖、CBETA 補抓註疏、JSON 修復重試），前端一律多留 15 秒緩衝
const BATCH_SENTENCE_TIMEOUT_MS = 130000;
const BATCH_GROUP_TIMEOUT_MS = 130000;
// 手動點擊翻譯／註疏白話導讀：每個請求的前端等待上限（可隨時按「取消」）
const MANUAL_TRANSLATE_TIMEOUT_MS = 130000;
const COMMENTARY_GUIDE_TIMEOUT_MS = 130000;
// 手動翻譯中之句子 → AbortController（供 AI 面板「⏹ 取消翻譯」按鈕使用）
const manualTranslateAborts = new Map();

function isTimeoutErrorText(text) {
  return /逾時|timed?\s?out|HTTP 504/i.test(String(text || ""));
}
const BATCH_PACE_DELAY_MS = 1200; // 批間 1.2 秒友善節流
const BATCH_RETRY_DELAY_MS = 3000; // 逾時／失敗後等 3 秒自動重試 1 次
const BATCH_429_COOLDOWN_SECS = [15, 30, 45]; // 遇到每分鐘限速 429 時自動冷卻倒數（最多 3 輪）

const batchTranslateState = {
  running: false,
  runId: 0,
  sutraId: null,
  fascicle: null,
  mode: "skip", // "skip" | "retranslate"
  total: 0,
  done: 0,
  translated: 0,
  skipped: 0,
  failed: 0,
  totalBatches: 0,
  doneBatches: 0,
  currentBatchSize: 1,
  currentSentenceId: null,
  currentSentenceIds: new Set(),
  sentenceStartedAt: 0,
  statusNote: "", // 例："重試中" | "限速冷卻 14s"
  isSlow: false,
  abortController: null,
  abortReason: "", // "" | "timeout" | "user_stop" | "user_skip"
  sleepCancel: null,
  timerId: null,
};

function getRemainingSentencesFromCurrent() {
  const flat = getAllFascicleSentencesFlat();
  if (!flat.length) return [];
  const anchorId = state.lockedSentenceId || state.activeSentenceId;
  const idx = anchorId ? flat.findIndex((item) => item.sentence_id === anchorId) : 0;
  return flat.slice(idx >= 0 ? idx : 0);
}

function renderBatchBannerText() {
  if (!els.batchTranslateBanner) return;
  if (!batchTranslateState.running) {
    els.batchTranslateBanner.style.display = "none";
    els.batchTranslateBanner.classList.remove("is-slow");
    return;
  }
  els.batchTranslateBanner.style.display = "flex";
  const elapsedSec = batchTranslateState.sentenceStartedAt
    ? Math.max(0, Math.floor((Date.now() - batchTranslateState.sentenceStartedAt) / 1000))
    : 0;
  const slowNow = batchTranslateState.isSlow || elapsedSec >= 20;
  els.batchTranslateBanner.classList.toggle("is-slow", slowNow);

  if (els.batchTranslateBannerText) {
    const modeLabel = batchTranslateState.mode === "retranslate" ? "含重譯" : "略過已譯";
    const sentProgress = `${batchTranslateState.done}/${batchTranslateState.total}句`;
    const batchStep =
      batchTranslateState.totalBatches > 0
        ? `第${Math.min(batchTranslateState.doneBatches + 1, batchTranslateState.totalBatches)}/${batchTranslateState.totalBatches}批`
        : "";
    const curSizeNote = batchTranslateState.currentBatchSize > 1 ? `(${batchTranslateState.currentBatchSize}句同譯)` : "";
    const timeoutLimitSec = Math.ceil(
      (batchTranslateState.currentBatchSize > 1 ? BATCH_GROUP_TIMEOUT_MS : BATCH_SENTENCE_TIMEOUT_MS) / 1000
    );
    const progressLabel = [sentProgress, batchStep ? `${batchStep}${curSizeNote}` : ""].filter(Boolean).join("・");

    if (batchTranslateState.statusNote) {
      els.batchTranslateBannerText.textContent = `⏳ 連續譯經 (${progressLabel})・${batchTranslateState.statusNote}`;
    } else if (elapsedSec >= 20) {
      els.batchTranslateBannerText.textContent = `⚠️ 回應較慢 (${progressLabel}・已等 ${elapsedSec}s／${timeoutLimitSec}s 逾時)`;
    } else {
      els.batchTranslateBannerText.textContent = `🔄 背景連續譯經 (${progressLabel}・${modeLabel}・已等 ${elapsedSec}s)`;
    }
  }
}

function updateBatchTranslateUi() {
  if (els.desktopBatchTranslateBtn) {
    if (batchTranslateState.running) {
      els.desktopBatchTranslateBtn.innerHTML = UICO.stop + `停止 ${batchTranslateState.done}/${batchTranslateState.total}`;
      els.desktopBatchTranslateBtn.classList.add("is-translating");
    } else {
      els.desktopBatchTranslateBtn.innerHTML = UICO.refresh + "連續譯經";
      els.desktopBatchTranslateBtn.classList.remove("is-translating");
    }
  }
  renderBatchBannerText();
  syncSentenceHighlight();
  updateMobileSentenceBar();
}

function clearBatchTimer() {
  if (batchTranslateState.timerId) {
    clearInterval(batchTranslateState.timerId);
    batchTranslateState.timerId = null;
  }
}

function batchSleep(ms, runId) {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      batchTranslateState.sleepCancel = null;
      resolve();
    };
    const t = setTimeout(finish, ms);
    batchTranslateState.sleepCancel = () => {
      clearTimeout(t);
      finish();
    };
    if (!batchTranslateState.running || batchTranslateState.runId !== runId) {
      clearTimeout(t);
      finish();
    }
  });
}

function skipCurrentBatchSentence() {
  if (!batchTranslateState.running) return;
  batchTranslateState.abortReason = "user_skip";
  if (batchTranslateState.abortController) {
    try {
      batchTranslateState.abortController.abort();
    } catch {}
  }
  if (batchTranslateState.sleepCancel) {
    batchTranslateState.sleepCancel();
  }
}

function closeBatchTranslateModal() {
  if (els.batchTranslateModal) els.batchTranslateModal.style.display = "none";
}

function refreshBatchTranslateModalInfo() {
  const queue = getRemainingSentencesFromCurrent();
  if (!queue.length) return;
  const transMap = state.bundle?.translations || {};
  const groupMode = getTranslateGroupMode();
  const skipPlan = planTranslationBatches(queue, transMap, "skip", groupMode);
  const allPlan = planTranslationBatches(queue, transMap, "retranslate", groupMode);
  const alreadyCount = skipPlan.skippedCount;
  const todoCount = skipPlan.pendingSentenceCount;
  const skipBatchCount = skipPlan.batches.length;
  const allBatchCount = allPlan.batches.length;
  const savePct = todoCount > 0 ? Math.max(0, Math.round((1 - skipBatchCount / todoCount) * 100)) : 0;

  if (els.batchModalDesc) {
    const batchSummary =
      groupMode === "single"
        ? `逐句送出（待譯 ${todoCount} 次 API）`
        : todoCount > 0
          ? `預計打包為 ${skipBatchCount} 批（省約 ${savePct}% API 次數）`
          : `全數已有譯文（重譯共 ${allBatchCount} 批）`;
    els.batchModalDesc.textContent = `將從目前所在經句開始，於背景連續翻譯至本卷結束（共 ${queue.length} 句：${alreadyCount} 句已有譯文、${todoCount} 句待譯；${batchSummary}）：`;
  }
  if (els.batchModalModelHint) {
    els.batchModalModelHint.innerHTML = `目前使用模型：<code>${escapeHtml(getConfiguredAiModelLabel())}</code>（${groupMode === "single" ? "單句 130 秒" : "單批 130 秒"}逾時保護（多句批次逾時自動拆小批）、無效 JSON 自動修復、背景靜默對齊註疏、自動重試／限速冷卻，隨時可略過或停止）`;
  }
  if (els.batchStartSkipBtn) {
    els.batchStartSkipBtn.disabled = todoCount === 0;
    els.batchStartSkipBtn.innerHTML =
      todoCount === 0
        ? UICO.skip + "本句之後皆已翻譯（無未譯句）"
        : groupMode === "single"
          ? UICO.skip + `略過已翻譯（僅譯未譯 ${todoCount} 句）`
          : UICO.skip + `略過已翻譯（僅譯未譯 ${todoCount} 句・共 ${skipBatchCount} 批）`;
  }
  if (els.batchStartRetranslateBtn) {
    els.batchStartRetranslateBtn.innerHTML =
      groupMode === "single"
        ? UICO.repeat + `遇到已譯也重譯（共 ${queue.length} 句）`
        : UICO.repeat + `遇到已譯也重譯（共 ${queue.length} 句・共 ${allBatchCount} 批）`;
  }
}

function openBatchTranslateModal() {
  const queue = getRemainingSentencesFromCurrent();
  if (!queue.length) {
    showCbetaToast("⚠️ 請先點選任一句經文，再啟動 AI 連續譯經。", 4);
    return;
  }

  // 純前端模式先確認 API Key 是否已設定
  if (!state.isBackendAvailable) {
    const chosenProvider = els.providerSelect?.value || "gemini";
    if (chosenProvider === "nvidia" && !state.nvidiaApiKey) {
      openApiKeyGuide("nvidia");
      return;
    }
    if (chosenProvider === "groq" && !state.groqApiKey) {
      openApiKeyGuide("groq");
      return;
    }
    if (chosenProvider !== "nvidia" && chosenProvider !== "groq" && !state.userApiKey) {
      openApiKeyGuide("gemini");
      return;
    }
  }

  syncTranslateGroupModeSelectors();
  refreshBatchTranslateModalInfo();
  if (els.batchTranslateModal) {
    els.batchTranslateModal.style.display = "flex";
  }
}

function stopBatchTranslate(silent = false) {
  if (!batchTranslateState.running) return;
  const done = batchTranslateState.translated;
  const skipped = batchTranslateState.skipped;
  const failed = batchTranslateState.failed;
  batchTranslateState.running = false;
  batchTranslateState.runId += 1;
  batchTranslateState.abortReason = "user_stop";
  if (batchTranslateState.abortController) {
    try {
      batchTranslateState.abortController.abort();
    } catch {}
    batchTranslateState.abortController = null;
  }
  if (batchTranslateState.sleepCancel) {
    batchTranslateState.sleepCancel();
  }
  clearBatchTimer();
  batchTranslateState.currentSentenceId = null;
  batchTranslateState.currentSentenceIds = new Set();
  batchTranslateState.totalBatches = 0;
  batchTranslateState.doneBatches = 0;
  batchTranslateState.currentBatchSize = 1;
  batchTranslateState.sentenceStartedAt = 0;
  batchTranslateState.statusNote = "";
  batchTranslateState.isSlow = false;
  updateBatchTranslateUi();
  if (!silent) {
    showCbetaToast(
      `⏹ 已停止 AI 連續譯經（已完成 ${done} 句${skipped ? `、略過 ${skipped} 句` : ""}${failed ? `、失敗 ${failed} 句` : ""}）。`,
      5
    );
  }
}

async function runBatchGroupAttempt(sentenceIds, forceRefresh, commCursorHint, requestId = null) {
  const controller = new AbortController();
  batchTranslateState.abortController = controller;
  batchTranslateState.abortReason = "";
  const timeoutMs = sentenceIds.length > 1 ? BATCH_GROUP_TIMEOUT_MS : BATCH_SENTENCE_TIMEOUT_MS;
  const timeoutId = setTimeout(() => {
    if (batchTranslateState.abortController === controller && !batchTranslateState.abortReason) {
      batchTranslateState.abortReason = "timeout";
      try {
        controller.abort();
      } catch {}
    }
  }, timeoutMs);

  try {
    return await triggerTranslateSentenceGroup(sentenceIds, forceRefresh, {
      signal: controller.signal,
      commCursorHint,
      deferMissing: true,
      requestId,
    });
  } finally {
    clearTimeout(timeoutId);
    if (batchTranslateState.abortController === controller) {
      batchTranslateState.abortController = null;
    }
  }
}

async function startBatchTranslate(mode = "skip") {
  const queue = getRemainingSentencesFromCurrent();
  if (!queue.length) return;

  const transMap = state.bundle?.translations || {};
  const batchMode = mode === "retranslate" ? "retranslate" : "skip";
  const groupMode = getTranslateGroupMode();
  const plan = planTranslationBatches(queue, transMap, batchMode, groupMode);

  if (!plan.batches.length) {
    showCbetaToast("✓ 本句之後皆已有譯文，無需重覆翻譯。", 4);
    return;
  }

  const runId = batchTranslateState.runId + 1;
  batchTranslateState.running = true;
  batchTranslateState.runId = runId;
  batchTranslateState.sutraId = state.currentSutraId;
  batchTranslateState.fascicle = state.currentFascicle;
  batchTranslateState.mode = batchMode;
  batchTranslateState.total = queue.length;
  batchTranslateState.done = plan.skippedCount;
  batchTranslateState.translated = 0;
  batchTranslateState.skipped = plan.skippedCount;
  batchTranslateState.failed = 0;
  batchTranslateState.totalBatches = plan.batches.length;
  batchTranslateState.doneBatches = 0;
  batchTranslateState.currentBatchSize = 1;
  batchTranslateState.currentSentenceId = null;
  batchTranslateState.currentSentenceIds = new Set();
  batchTranslateState.sentenceStartedAt = 0;
  batchTranslateState.statusNote = "";
  batchTranslateState.isSlow = false;
  clearBatchTimer();
  batchTranslateState.timerId = setInterval(() => {
    if (!batchTranslateState.running || batchTranslateState.runId !== runId) {
      clearBatchTimer();
      return;
    }
    renderBatchBannerText();
  }, 1000);
  updateBatchTranslateUi();

  let consecutiveFailedBatches = 0;
  let consecutiveRateLimits = 0;
  // 背景靜默註疏游標：不干擾目前畫面閱讀與右側捲動位置
  let batchCommCursorIdx = state.commCursorIdx || 0;

  // 批次漏回句子重排之批（每組最多重排 1 次，避免無限循環）
  const requeuedBatches = new Set();
  // 逾時後拆半重排之批（每原批至多拆 1 次；拆出的小批逾時則走一般重試）
  const splitBatches = new Set();

  for (let batchIdx = 0; batchIdx < plan.batches.length; batchIdx++) {
    const batchItems = plan.batches[batchIdx];
    if (
      !batchTranslateState.running ||
      batchTranslateState.runId !== runId ||
      state.currentSutraId !== batchTranslateState.sutraId ||
      state.currentFascicle !== batchTranslateState.fascicle
    ) {
      clearBatchTimer();
      return;
    }

    const batchIds = batchItems.map((it) => it.sentence_id);
    // 同一批之逾時重送沿用同一 ID：重譯模式下後端已譯好的句子直接取用，不重複扣配額
    if (!batchItems._requestId) {
      batchItems._requestId = `run${runId}-b${batchIdx}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    }
    batchTranslateState.currentSentenceId = batchIds[0];
    batchTranslateState.currentSentenceIds = new Set(batchIds);
    batchTranslateState.currentBatchSize = batchIds.length;
    batchTranslateState.sentenceStartedAt = Date.now();
    batchTranslateState.statusNote = "";
    batchTranslateState.isSlow = false;
    updateBatchTranslateUi();

    let batchDone = false;
    let transientRetries = 0;
    // 本批先前嘗試（如逾時中斷前）已存檔之句子，重試時不再重譯
    const savedInBatch = new Set();

    while (!batchDone) {
      if (!batchTranslateState.running || batchTranslateState.runId !== runId) {
        clearBatchTimer();
        return;
      }

      const attemptIds = batchIds.filter((sid) => !savedInBatch.has(sid));
      const res = await runBatchGroupAttempt(
        attemptIds,
        batchTranslateState.mode === "retranslate",
        batchCommCursorIdx,
        batchItems._requestId
      );
      const savedEarlierCount = batchIds.length - attemptIds.length;
      for (const sid of res?.savedIds || []) savedInBatch.add(sid);

      if (!batchTranslateState.running || batchTranslateState.runId !== runId) {
        clearBatchTimer();
        return;
      }

      if (typeof res?.matchedCommIdx === "number") {
        batchCommCursorIdx = res.matchedCommIdx;
      }

      if (batchTranslateState.abortReason === "user_skip") {
        batchTranslateState.abortReason = "";
        batchTranslateState.skipped += batchIds.length;
        batchTranslateState.done += batchIds.length;
        batchTranslateState.doneBatches += 1;
        batchTranslateState.statusNote = "";
        batchTranslateState.isSlow = false;
        batchDone = true;
        updateBatchTranslateUi();
        break;
      }

      if (res?.authMissing) {
        stopBatchTranslate(true);
        return;
      }

      if (!res?.aborted && (res?.ok || (res?.translatedCount || 0) > 0)) {
        // AI 漏回的句子：排在下一批重譯一次（已重排過者則記為失敗）
        const missingSet = new Set(res?.missingIds || []);
        const missingItems = batchItems.filter((it) => missingSet.has(it.sentence_id));
        let requeuedCount = 0;
        if (missingItems.length && !requeuedBatches.has(batchItems)) {
          requeuedBatches.add(missingItems);
          plan.batches.splice(batchIdx + 1, 0, missingItems);
          batchTranslateState.totalBatches += 1;
          requeuedCount = missingItems.length;
        }
        const failedCount = (res?.failedIds?.length || 0) + (missingItems.length - requeuedCount);
        const okCount = (res?.translatedCount || 0) + savedEarlierCount;
        consecutiveFailedBatches = failedCount === batchIds.length ? consecutiveFailedBatches + 1 : 0;
        consecutiveRateLimits = 0;
        batchTranslateState.translated += okCount;
        batchTranslateState.failed += failedCount;
        batchTranslateState.done += batchIds.length - requeuedCount;
        batchTranslateState.doneBatches += 1;
        batchTranslateState.statusNote = "";
        batchTranslateState.isSlow = false;
        batchDone = true;
        updateBatchTranslateUi();
        break;
      }

      // 逾時來源：前端等待上限（abort）或後端回報 AI 回應逾時（HTTP 504）
      const isTimeout =
        batchTranslateState.abortReason === "timeout" || isTimeoutErrorText(res?.error);
      const timeoutLabel = `${Math.ceil(
        (batchIds.length > 1 ? BATCH_GROUP_TIMEOUT_MS : BATCH_SENTENCE_TIMEOUT_MS) / 1000
      )} 秒`;
      const errText =
        batchTranslateState.abortReason === "timeout"
          ? `等待超過 ${timeoutLabel}逾時`
          : res?.error || "未知錯誤";
      const isRateLimit = !isTimeout && /429|配額|quota|rate.?limit/i.test(errText);

      // 情況 0：多句批次逾時 → 拆成兩小批重排（原樣重送同樣大小的批次多半還是逾時）
      const unsavedItems = batchItems.filter((it) => !savedInBatch.has(it.sentence_id));
      if (isTimeout && unsavedItems.length > 1 && !splitBatches.has(batchItems)) {
        const mid = Math.ceil(unsavedItems.length / 2);
        const halves = [unsavedItems.slice(0, mid), unsavedItems.slice(mid)];
        for (const half of halves) {
          splitBatches.add(half);
          half._requestId = batchItems._requestId;
        }
        plan.batches.splice(batchIdx + 1, 0, ...halves);
        batchTranslateState.totalBatches += halves.length;
        batchTranslateState.translated += savedInBatch.size;
        batchTranslateState.done += savedInBatch.size;
        batchTranslateState.doneBatches += 1;
        batchTranslateState.statusNote = "";
        batchTranslateState.isSlow = false;
        batchDone = true;
        updateBatchTranslateUi();
        showCbetaToast(
          `⏱️ 本批 ${unsavedItems.length} 句逾時，已拆成 ${halves.map((h) => h.length).join("＋")} 句兩小批自動重試。`,
          4
        );
        break;
      }

      // 情況 A：429 每分鐘限速（RPM）→ 自動冷卻倒數後重試，而非立刻中斷整卷
      if (isRateLimit) {
        consecutiveRateLimits += 1;
        if (consecutiveRateLimits <= BATCH_429_COOLDOWN_SECS.length) {
          const waitSecs = BATCH_429_COOLDOWN_SECS[consecutiveRateLimits - 1];
          batchTranslateState.isSlow = true;
          for (let left = waitSecs; left > 0; left--) {
            if (!batchTranslateState.running || batchTranslateState.runId !== runId) {
              clearBatchTimer();
              return;
            }
            if (batchTranslateState.abortReason === "user_skip") break;
            batchTranslateState.statusNote = `觸發限速，冷卻 ${left}s 後自動續譯（第 ${consecutiveRateLimits}/${BATCH_429_COOLDOWN_SECS.length} 輪）`;
            renderBatchBannerText();
            await batchSleep(1000, runId);
          }
          if (batchTranslateState.abortReason === "user_skip") {
            batchTranslateState.abortReason = "";
            batchTranslateState.skipped += batchIds.length;
            batchTranslateState.done += batchIds.length;
            batchTranslateState.doneBatches += 1;
            batchTranslateState.statusNote = "";
            batchTranslateState.isSlow = false;
            batchDone = true;
            updateBatchTranslateUi();
            break;
          }
          batchTranslateState.sentenceStartedAt = Date.now();
          batchTranslateState.statusNote = "限速冷卻結束，重試中...";
          renderBatchBannerText();
          continue;
        }

        // 連續 3 輪冷卻仍 429 → 判定為持續限速或當日配額用盡，安全暫停
        batchTranslateState.running = false;
        batchTranslateState.currentSentenceId = null;
        batchTranslateState.currentSentenceIds = new Set();
        batchTranslateState.statusNote = "";
        batchTranslateState.isSlow = false;
        clearBatchTimer();
        updateBatchTranslateUi();
        showCbetaToast(`⚠️ AI 連續譯經已自動暫停（連續 ${BATCH_429_COOLDOWN_SECS.length} 次冷卻重試仍遇 429）：${errText}`, 10);
        return;
      }

      // 情況 B：逾時或一般暫時錯誤 → 等 3 秒自動重試 1 次；仍失敗則略過本批繼續下一批
      if (transientRetries < 1) {
        transientRetries += 1;
        batchTranslateState.isSlow = true;
        batchTranslateState.statusNote = `${isTimeout ? "逾時" : "暫時錯誤"}，3 秒後自動重試...`;
        renderBatchBannerText();
        await batchSleep(BATCH_RETRY_DELAY_MS, runId);
        if (batchTranslateState.abortReason === "user_skip") {
          batchTranslateState.abortReason = "";
          batchTranslateState.skipped += batchIds.length;
          batchTranslateState.done += batchIds.length;
          batchTranslateState.doneBatches += 1;
          batchTranslateState.statusNote = "";
          batchTranslateState.isSlow = false;
          batchDone = true;
          updateBatchTranslateUi();
          break;
        }
        batchTranslateState.sentenceStartedAt = Date.now();
        batchTranslateState.statusNote = "自動重試中...";
        renderBatchBannerText();
        continue;
      }

      // 重試 1 次後仍失敗 → 標記失敗並自動跳下一批，不卡死整卷（中途已存檔者計為已譯）
      batchTranslateState.translated += savedInBatch.size;
      batchTranslateState.failed += batchIds.length - savedInBatch.size;
      batchTranslateState.done += batchIds.length;
      batchTranslateState.doneBatches += 1;
      consecutiveFailedBatches += 1;
      batchTranslateState.statusNote = "";
      batchTranslateState.isSlow = false;
      batchDone = true;
      updateBatchTranslateUi();

      if (consecutiveFailedBatches >= 3) {
        batchTranslateState.running = false;
        batchTranslateState.currentSentenceId = null;
        batchTranslateState.currentSentenceIds = new Set();
        clearBatchTimer();
        updateBatchTranslateUi();
        showCbetaToast(`⚠️ AI 連續譯經已自動暫停（連續 3 批失敗）：${errText}`, 8);
        return;
      }
      showCbetaToast(`⚠️ 第 ${batchTranslateState.doneBatches} 批${isTimeout ? "逾時" : "失敗"}已自動略過，繼續翻譯下一批。`, 4);
    }

    // 批間 1.2 秒友善節流（大幅降低 RPM 限速與連線掛起機率）
    await batchSleep(BATCH_PACE_DELAY_MS, runId);
  }

  if (batchTranslateState.running && batchTranslateState.runId === runId) {
    const translated = batchTranslateState.translated;
    const skipped = batchTranslateState.skipped;
    const failed = batchTranslateState.failed;
    batchTranslateState.running = false;
    batchTranslateState.currentSentenceId = null;
    batchTranslateState.currentSentenceIds = new Set();
    batchTranslateState.totalBatches = 0;
    batchTranslateState.doneBatches = 0;
    batchTranslateState.currentBatchSize = 1;
    batchTranslateState.sentenceStartedAt = 0;
    batchTranslateState.statusNote = "";
    batchTranslateState.isSlow = false;
    clearBatchTimer();
    updateBatchTranslateUi();
    showCbetaToast(
      `✓ 本卷 AI 連續譯經完成！共翻譯 ${translated} 句${skipped ? `、略過 ${skipped} 句` : ""}${failed ? `、失敗 ${failed} 句` : ""}。`,
      6
    );
  }
}

function parseBatchTranslationResponse(parsed, targetItems) {
  let rawItems = [];
  if (Array.isArray(parsed)) {
    rawItems = parsed;
  } else if (parsed && typeof parsed === "object") {
    rawItems = parsed.items || parsed.results || [];
  }
  if (!Array.isArray(rawItems)) rawItems = [];

  const validIds = targetItems.map((it) => it.sentence_id);
  const validIdSet = new Set(validIds);
  const byId = new Map();

  for (let idx = 0; idx < rawItems.length; idx++) {
    const item = rawItems[idx];
    if (!item || typeof item !== "object") continue;
    let sid = String(item.sentence_id || "").trim();
    if (!validIdSet.has(sid) && rawItems.length === validIds.length) {
      sid = validIds[idx];
    }
    if (!validIdSet.has(sid) || byId.has(sid)) continue;
    const lit = String(item.literal_translation || "").trim();
    const col = String(item.colloquial_translation || "").trim();
    if (!lit && !col) continue;
    byId.set(sid, {
      literal_translation: lit || col,
      colloquial_translation: col || lit,
      dharma_analysis: String(item.dharma_analysis || "").trim(),
      terms: Array.isArray(item.terms) ? item.terms : [],
    });
  }
  return byId;
}

async function _translateSingleByokCore(sentenceId, reqSutraId, reqFascicle, chosenProvider, signal, commCursorHint = null) {
  const targetText = findSentenceText(sentenceId);
  const { prev, next } = findSurroundingSentencesForRange([sentenceId], 2, 60, 5);
  const commRef = buildSilentCommentaryRefForSentences([targetText], commCursorHint);
  const prompt = buildSentencePrompt(
    state.bundle?.sutra?.sutra_title || reqSutraId,
    state.bundle?.sutra?.edition || "大藏經",
    targetText,
    prev,
    next,
    commRef.commentaries
  );

  const isNv = chosenProvider === "nvidia";
  const isGroq = chosenProvider === "groq";
  const parsed = isNv
    ? await callDirectNvidiaApi(prompt, true, true, signal, 4096)
    : isGroq
      ? await callDirectGroqApi(prompt, true, true, signal, 4096)
      : await callDirectGeminiApi(prompt, true, true, signal);
  const reasoning = isNv ? lastNvidiaReasoning : isGroq ? lastGroqReasoning : "";
  const actualModel = isNv
    ? state.lastUsedNvidiaModel || state.nvidiaModel
    : isGroq
      ? state.lastUsedGroqModel || state.groqModel
      : state.lastUsedModel || state.userModel;
  const prevEntry =
    state.currentSutraId === reqSutraId && state.currentFascicle === reqFascicle
      ? state.bundle?.translations?.[sentenceId]
      : null;
  const refMasters = (commRef.commentaries || [])
    .map((c) => `${String(c.master_name || "").split("（")[0].trim()}${String(c.work_title || "").trim()}`)
    .filter(Boolean);
  const newVerId = `v_byok_${Date.now()}`;
  const newVer = {
    version_id: newVerId,
    provider: isNv ? "nvidia-byok" : isGroq ? "groq-byok" : "gemini-byok",
    model: actualModel,
    referenced_masters: refMasters,
    created_at: new Date().toISOString(),
    content: parsed,
    _origin: "idb",
    _justCreated: true,
  };
  const prevVersions = Array.isArray(prevEntry?.versions) ? prevEntry.versions.map((v) => ({ ...v, _justCreated: false })) : [];
  const entry = {
    sentence_id: sentenceId,
    source_text: targetText,
    active_version_id: newVerId,
    versions: [...prevVersions, newVer],
  };
  // 存入 IndexedDB 時僅保存使用者自譯版本（不重複複製內建 V1／V2 膨脹本機空間）
  const idbOnlyVersions = entry.versions.filter((v) => !isBuiltinVersion(v)).map(({ _justCreated, ...rest }) => rest);
  const idbEntry = {
    sentence_id: sentenceId,
    source_text: targetText,
    active_version_id: newVerId,
    versions: idbOnlyVersions.length ? idbOnlyVersions : [{ ...newVer, _justCreated: undefined }],
  };

  await dbHelper.saveTranslation(reqSutraId, reqFascicle, sentenceId, idbEntry);
  setSentenceReasoning(reqSutraId, reqFascicle, sentenceId, reasoning, 1);
  if (state.currentSutraId === reqSutraId && state.currentFascicle === reqFascicle && state.bundle) {
    state.bundle.translations[sentenceId] = entry;
    state.bundle.translations[sentenceId]._lastFromKb = false;
  }
  return { entry, matchedCommIdx: commRef.matchedIdx };
}

async function triggerTranslateSentenceGroup(sentenceIds, forceRefresh = false, options = {}) {
  // deferMissing：批次漏回的句子不在此次呼叫內逐句補翻，改回傳 missingIds 由連續譯經排入下一批
  const {
    signal: externalSignal = null,
    commCursorHint = null,
    deferMissing = false,
    requestId = null,
  } = options || {};
  const uniqueIds = [];
  const seen = new Set();
  for (const rawId of Array.isArray(sentenceIds) ? sentenceIds : [sentenceIds]) {
    const sid = String(rawId || "").trim();
    if (!sid || seen.has(sid)) continue;
    seen.add(sid);
    if (!state.translatingSet.has(sid)) {
      uniqueIds.push(sid);
    }
  }
  if (!uniqueIds.length) {
    return { ok: true, skippedBusy: true, translatedCount: 0, failedIds: [] };
  }

  // 手動點擊（未由連續譯經傳入 signal）：自備逾時與「取消翻譯」按鈕
  let signal = externalSignal;
  let ownController = null;
  let ownTimer = null;
  let ownTimedOut = false;
  if (!signal) {
    ownController = new AbortController();
    signal = ownController.signal;
    for (const sid of uniqueIds) manualTranslateAborts.set(sid, ownController);
  }
  // 每發出一個 AI 請求就重新計時（手動補譯漏回句子時會連續發出多個請求）
  const armOwnTimeout = () => {
    if (!ownController) return;
    clearTimeout(ownTimer);
    ownTimer = setTimeout(() => {
      ownTimedOut = true;
      try {
        ownController.abort();
      } catch {}
    }, MANUAL_TRANSLATE_TIMEOUT_MS);
  };
  armOwnTimeout();

  for (const sid of uniqueIds) state.translatingSet.add(sid);
  if (uniqueIds.includes(state.activeSentenceId)) {
    renderAnalysisPanel();
  } else {
    updateMobileSentenceBar();
  }

  let errorMsg = null;
  let wasAborted = false;
  let matchedCommIdx = null;
  let translatedCount = 0;
  let failedIds = [];
  let missingIds = [];
  const savedIds = []; // 本次已成功存檔之句子（逾時中斷時供重試排除）
  const chosenProvider = els.providerSelect.value;
  const reqSutraId = state.currentSutraId;
  const reqFascicle = state.currentFascicle;

  try {
    if (isLocalhostOrigin() && !state.isBackendAvailable) {
      if (await checkBackendAvailability()) {
        await loadLlmStatus();
      } else {
        throw new Error("本機 FastAPI 尚未連線；localhost 模式不會改走 Cloudflare Worker。");
      }
    }

    if (state.isBackendAvailable && chosenProvider !== "groq") {
      const chosenModel =
        chosenProvider === "nvidia"
          ? state.nvidiaModel
          : chosenProvider === "groq"
            ? state.groqModel
            : chosenProvider === "gemini"
              ? state.userModel
              : undefined;
      const chosenKey =
        chosenProvider === "nvidia"
          ? state.nvidiaApiKey.trim() || undefined
          : chosenProvider === "groq"
            ? state.groqApiKey.trim() || undefined
            : chosenProvider === "gemini"
              ? state.userApiKey.trim() || undefined
              : undefined;

      const translateSingleViaBackend = async (sid) => {
        armOwnTimeout();
        const res = await apiJson("/api/translate/sentence", {
          method: "POST",
          ...(signal ? { signal } : {}),
          body: JSON.stringify({
            sutra_id: reqSutraId,
            fascicle: reqFascicle,
            sentence_id: sid,
            provider: chosenProvider,
            model: chosenModel,
            api_key: chosenKey,
            selected_masters: state.selectedMasterId ? [state.selectedMasterId] : [],
            force_refresh: forceRefresh,
            client_request_id: requestId || undefined,
          }),
        });
        if (!res.from_kb) setSentenceReasoning(reqSutraId, reqFascicle, sid, res.reasoning, 1);
        if (state.currentSutraId === reqSutraId && state.currentFascicle === reqFascicle && state.bundle) {
          if (!res.from_kb && Array.isArray(res.entry?.versions) && res.entry.versions.length) {
            const act =
              res.entry.versions.find((v) => v.version_id === res.entry.active_version_id) ||
              res.entry.versions[res.entry.versions.length - 1];
            if (act) act._justCreated = true;
          }
          state.bundle.translations[sid] = res.entry;
          state.bundle.translations[sid]._lastFromKb = res.from_kb;
        }
        savedIds.push(sid);
        if (!res.from_kb) translatedCount += 1;
      };

      if (uniqueIds.length === 1) {
        await translateSingleViaBackend(uniqueIds[0]);
      } else {
        const res = await apiJson("/api/translate/batch", {
          method: "POST",
          ...(signal ? { signal } : {}),
          body: JSON.stringify({
            sutra_id: reqSutraId,
            fascicle: reqFascicle,
            sentence_ids: uniqueIds,
            provider: chosenProvider,
            model: chosenModel,
            api_key: chosenKey,
            selected_masters: state.selectedMasterId ? [state.selectedMasterId] : [],
            force_refresh: forceRefresh,
            client_request_id: requestId || undefined,
          }),
        });
        const entries = res.entries || {};
        const kbSet = new Set(res.from_kb_ids || []);
        for (const [sid, entry] of Object.entries(entries)) {
          if (state.currentSutraId === reqSutraId && state.currentFascicle === reqFascicle && state.bundle) {
            if (!kbSet.has(sid) && Array.isArray(entry?.versions) && entry.versions.length) {
              const act =
                entry.versions.find((v) => v.version_id === entry.active_version_id) ||
                entry.versions[entry.versions.length - 1];
              if (act) act._justCreated = true;
            }
            state.bundle.translations[sid] = entry;
            state.bundle.translations[sid]._lastFromKb = kbSet.has(sid);
          }
          savedIds.push(sid);
        }
        translatedCount = (res.translated_ids || []).length;
        for (const sid of res.translated_ids || []) {
          setSentenceReasoning(reqSutraId, reqFascicle, sid, res.reasoning, uniqueIds.length);
        }

        // 批次漏回的句子：連續譯經交回佇列；手動點擊則於此逐句補譯
        const backendMissing = res.missing_ids || [];
        if (deferMissing) {
          missingIds = backendMissing;
        } else {
          for (const missId of backendMissing) {
            try {
              await translateSingleViaBackend(missId);
            } catch (missErr) {
              if (missErr?.name === "AbortError" || signal?.aborted) throw missErr;
              failedIds.push(missId);
              errorMsg = errorMsg || missErr?.message || String(missErr);
            }
          }
        }
      }
    } else {
      // 純前端 BYOK 模式（支援 Gemini 與 NVIDIA NIM 各自獨立金鑰）
      if (chosenProvider === "nvidia") {
        if (!state.nvidiaApiKey) {
          for (const sid of uniqueIds) state.translatingSet.delete(sid);
          // Ver1.77：無金鑰點句譯經 → 開四步金鑰導引；Ver1.78：已選只讀原文者不自動彈導引，只留譯文區入口
          const readOnlyChosen = hasChosenReadOnlyForSutra(reqSutraId);
          if (shouldAutoOpenApiKeyGuideForTranslation(reqSutraId, { fromBatch: Boolean(externalSignal || deferMissing) })) {
            openApiKeyGuide("nvidia", state.activeSentenceId);
          }
          renderAnalysisPanel();
          return { ok: false, authMissing: true, readOnlyChosen, translatedCount: 0, failedIds: uniqueIds };
        }
      } else if (chosenProvider === "groq" && !state.groqApiKey) {
        for (const sid of uniqueIds) state.translatingSet.delete(sid);
        const readOnlyChosen = hasChosenReadOnlyForSutra(reqSutraId);
        if (shouldAutoOpenApiKeyGuideForTranslation(reqSutraId, { fromBatch: Boolean(externalSignal || deferMissing) })) {
          openApiKeyGuide("groq", state.activeSentenceId);
        }
        renderAnalysisPanel();
        return { ok: false, authMissing: true, readOnlyChosen, translatedCount: 0, failedIds: uniqueIds };
      } else if (chosenProvider !== "groq" && !state.userApiKey) {
        for (const sid of uniqueIds) state.translatingSet.delete(sid);
        const readOnlyChosen = hasChosenReadOnlyForSutra(reqSutraId);
        if (shouldAutoOpenApiKeyGuideForTranslation(reqSutraId, { fromBatch: Boolean(externalSignal || deferMissing) })) {
          openApiKeyGuide("gemini", state.activeSentenceId);
        }
        renderAnalysisPanel();
        return { ok: false, authMissing: true, readOnlyChosen, translatedCount: 0, failedIds: uniqueIds };
      }

      if (uniqueIds.length === 1) {
        const singleRes = await _translateSingleByokCore(
          uniqueIds[0],
          reqSutraId,
          reqFascicle,
          chosenProvider,
          signal,
          commCursorHint
        );
        matchedCommIdx = singleRes.matchedCommIdx;
        translatedCount = 1;
        savedIds.push(uniqueIds[0]);
      } else {
        const targetItems = uniqueIds.map((sid) => ({
          sentence_id: sid,
          text: findSentenceText(sid),
        }));
        const { prev, next } = findSurroundingSentencesForRange(uniqueIds, 2, 60, 5);
        const commRef = buildSilentCommentaryRefsBySentence(targetItems, commCursorHint);
        matchedCommIdx = commRef.matchedIdx;

        const prompt = buildBatchSentencesPrompt(
          state.bundle?.sutra?.sutra_title || reqSutraId,
          state.bundle?.sutra?.edition || "大藏經",
          targetItems,
          prev,
          next,
          [],
          commRef.commentariesBySentence
        );

        const isNv = chosenProvider === "nvidia";
        const isGroq = chosenProvider === "groq";
        const parsed = isNv
          ? await callDirectNvidiaApi(prompt, true, true, signal, 6144)
          : isGroq
            ? await callDirectGroqApi(prompt, true, true, signal, 6144)
            : await callDirectGeminiApi(prompt, true, true, signal);
        const batchReasoning = isNv ? lastNvidiaReasoning : isGroq ? lastGroqReasoning : "";
        const actualModel = isNv
          ? state.lastUsedNvidiaModel || state.nvidiaModel
          : isGroq
            ? state.lastUsedGroqModel || state.groqModel
            : state.lastUsedModel || state.userModel;

        const byId = parseBatchTranslationResponse(parsed, targetItems);

        for (const it of targetItems) {
          const content = byId.get(it.sentence_id);
          if (!content) {
            missingIds.push(it.sentence_id);
            continue;
          }
          const prevEntry =
            state.currentSutraId === reqSutraId && state.currentFascicle === reqFascicle
              ? state.bundle?.translations?.[it.sentence_id]
              : null;
          const sentComms = commRef.commentariesBySentence?.[it.sentence_id] || [];
          const refMasters = sentComms
            .map((c) => `${String(c.master_name || "").split("（")[0].trim()}${String(c.work_title || "").trim()}`)
            .filter(Boolean);
          const newVerId = `v_byok_${Date.now()}_${translatedCount}`;
          const newVer = {
            version_id: newVerId,
            provider: isNv ? "nvidia-byok" : isGroq ? "groq-byok" : "gemini-byok",
            model: actualModel,
            referenced_masters: refMasters,
            created_at: new Date().toISOString(),
            content,
            _origin: "idb",
            _justCreated: true,
          };
          const prevVersions = Array.isArray(prevEntry?.versions)
            ? prevEntry.versions.map((v) => ({ ...v, _justCreated: false }))
            : [];
          const entry = {
            sentence_id: it.sentence_id,
            source_text: it.text,
            active_version_id: newVerId,
            versions: [...prevVersions, newVer],
          };
          const idbOnlyVersions = entry.versions.filter((v) => !isBuiltinVersion(v)).map(({ _justCreated, ...rest }) => rest);
          const idbEntry = {
            sentence_id: it.sentence_id,
            source_text: it.text,
            active_version_id: newVerId,
            versions: idbOnlyVersions.length ? idbOnlyVersions : [{ ...newVer, _justCreated: undefined }],
          };
          await dbHelper.saveTranslation(reqSutraId, reqFascicle, it.sentence_id, idbEntry);
          setSentenceReasoning(reqSutraId, reqFascicle, it.sentence_id, batchReasoning, targetItems.length);
          if (state.currentSutraId === reqSutraId && state.currentFascicle === reqFascicle && state.bundle) {
            state.bundle.translations[it.sentence_id] = entry;
            state.bundle.translations[it.sentence_id]._lastFromKb = false;
          }
          translatedCount += 1;
          savedIds.push(it.sentence_id);
        }

        // 若批次回傳遺漏個別句子：連續譯經交回佇列；手動點擊則退回單句逐一補譯（取消時不補打）
        for (const missId of deferMissing ? [] : missingIds) {
          if (signal?.aborted) {
            const abortErr = new Error("Aborted");
            abortErr.name = "AbortError";
            throw abortErr;
          }
          try {
            armOwnTimeout();
            await _translateSingleByokCore(missId, reqSutraId, reqFascicle, chosenProvider, signal, matchedCommIdx);
            translatedCount += 1;
            savedIds.push(missId);
          } catch (missErr) {
            if (missErr?.name === "AbortError" || signal?.aborted) throw missErr;
            failedIds.push(missId);
            errorMsg = errorMsg || missErr?.message || String(missErr);
          }
        }
      }
    }

    updateKbStats();
    syncSentenceHighlight();
    apiKeyGuideState.keyProblem = "";
  } catch (err) {
    if ((err?.name === "AbortError" || signal?.aborted) && !ownTimedOut) {
      wasAborted = true;
      if (ownController) showCbetaToast("⏹ 已取消本次 AI 翻譯。", 3);
    } else {
      errorMsg = ownTimedOut
        ? `AI 回應逾時（等待超過 ${Math.round(MANUAL_TRANSLATE_TIMEOUT_MS / 1000)} 秒），已中斷本次請求；可再點擊經句重試，或改用較快的模型。`
        : err?.message || String(err);
      // Ver1.77：金鑰失效（401/429）分類記錄，譯文區顯示重新設定入口
      apiKeyGuideState.keyProblem = classifyApiKeyProblem(errorMsg);
      failedIds = uniqueIds.filter((sid) => !savedIds.includes(sid));
    }
  } finally {
    clearTimeout(ownTimer);
    if (ownController) {
      for (const sid of uniqueIds) {
        if (manualTranslateAborts.get(sid) === ownController) manualTranslateAborts.delete(sid);
      }
    }
    for (const sid of uniqueIds) state.translatingSet.delete(sid);
    if (uniqueIds.includes(state.activeSentenceId)) {
      renderAnalysisPanel(wasAborted ? null : errorMsg);
    } else {
      updateMobileSentenceBar();
    }
  }

  if (wasAborted) {
    return { ok: false, aborted: true, translatedCount, failedIds, matchedCommIdx, savedIds };
  }
  const overallOk = translatedCount > 0 || (!errorMsg && failedIds.length === 0);
  return {
    ok: overallOk,
    error: overallOk ? null : errorMsg,
    translatedCount,
    failedIds,
    matchedCommIdx,
    savedIds,
    missingIds: deferMissing ? missingIds : [],
  };
}

async function triggerTranslateSentence(sentenceId, forceRefresh = false, options = {}) {
  const { disableAutoGroup = false } = options || {};
  const groupIds =
    forceRefresh || disableAutoGroup
      ? [sentenceId]
      : resolveManualClickGroup(sentenceId, getTranslateGroupMode());
  return await triggerTranslateSentenceGroup(groupIds, forceRefresh, options);
}

async function triggerTranslateCommentaryPara(para, btnEl, forceRefresh = false) {
  // 生成中再按一次 = 取消
  if (btnEl._guideAbort) {
    try {
      btnEl._guideAbort.abort();
    } catch {}
    return;
  }
  const controller = new AbortController();
  const signal = controller.signal;
  let timedOut = false;
  const guideTimer = setTimeout(() => {
    timedOut = true;
    try {
      controller.abort();
    } catch {}
  }, COMMENTARY_GUIDE_TIMEOUT_MS);
  btnEl._guideAbort = controller;
  btnEl.innerHTML = UICO.stop + "導讀生成中…（點此取消）";

  const chosenProvider = els.providerSelect.value;
  try {
    if (state.isBackendAvailable && chosenProvider !== "groq") {
      const chosenModel =
        chosenProvider === "nvidia"
          ? state.nvidiaModel
          : chosenProvider === "groq"
            ? state.groqModel
            : chosenProvider === "gemini"
              ? state.userModel
              : undefined;
      const chosenKey =
        chosenProvider === "nvidia"
          ? state.nvidiaApiKey.trim() || undefined
          : chosenProvider === "groq"
            ? state.groqApiKey.trim() || undefined
            : chosenProvider === "gemini"
              ? state.userApiKey.trim() || undefined
              : undefined;
      const res = await apiJson("/api/translate/commentary", {
        method: "POST",
        signal,
        body: JSON.stringify({
          sutra_id: state.currentSutraId,
          master_id: state.selectedMasterId,
          fascicle: state.commFull?.juan || state.currentFascicle,
          commentary_id: para.para_id,
          original_text: para.text,
          provider: chosenProvider,
          model: chosenModel,
          api_key: chosenKey,
          force_refresh: forceRefresh,
        }),
      });
      state.commentaryGuides[para.para_id] = { ...res.record, from_kb: res.from_kb };
    } else {
      // 純前端 BYOK 模式（支援 Gemini 與 NVIDIA NIM 獨立金鑰）
      const isNv = chosenProvider === "nvidia";
      const isGroq = chosenProvider === "groq";
      if (isNv && !state.nvidiaApiKey) {
        btnEl.innerHTML = UICO.sparkle + "AI 白話導讀";
        openApiKeyGuide("nvidia");
        return;
      }
      if (isGroq && !state.groqApiKey) {
        btnEl.innerHTML = UICO.sparkle + "AI 白話導讀";
        openApiKeyGuide("groq");
        return;
      }
      if (!isNv && !isGroq && !state.userApiKey) {
        btnEl.innerHTML = UICO.sparkle + "AI 白話導讀";
        openApiKeyGuide("gemini");
        return;
      }

      const prompt = buildCommentaryPrompt(
        state.commFull?.master?.name || "古大德",
        state.commFull?.master?.work_title || "註疏",
        para.text
      );
      const guideText = isNv
        ? await callDirectNvidiaApi(prompt, false, true, signal)
        : isGroq
          ? await callDirectGroqApi(prompt, false, true, signal)
          : await callDirectGeminiApi(prompt, false, true, signal);

      const record = {
        plain_guide: guideText,
        provider: isNv ? "nvidia-byok" : isGroq ? "groq-byok" : "gemini-byok",
        model: isNv
          ? state.lastUsedNvidiaModel || state.nvidiaModel
          : isGroq
            ? state.lastUsedGroqModel || state.groqModel
            : state.lastUsedModel || state.userModel,
        from_kb: false,
      };

      await dbHelper.saveCommentaryGuide(
        state.selectedMasterId,
        state.commFull?.juan || 1,
        para.para_id,
        record
      );
      state.commentaryGuides[para.para_id] = record;
    }

    renderCommFullBody();
    if (state.commAlignedIdx !== null) {
      highlightAndScrollCommentary(state.commAlignedIdx, state.commMatchedPhrase);
    }
  } catch (err) {
    const aborted = err?.name === "AbortError" || signal.aborted;
    if (aborted && !timedOut) {
      showCbetaToast("⏹ 已取消註疏白話導讀。", 3);
    } else if (aborted) {
      alert(
        `古大德註疏白話導讀失敗：AI 回應逾時（等待超過 ${Math.round(COMMENTARY_GUIDE_TIMEOUT_MS / 1000)} 秒），已中斷；請稍後重試或改用較快的模型。`
      );
    } else {
      alert(`古大德註疏白話導讀失敗：${err.message}`);
    }
    btnEl.innerHTML = UICO.sparkle + "AI 白話導讀";
  } finally {
    clearTimeout(guideTimer);
    btnEl._guideAbort = null;
  }
}

function syncLockHeaderBadge() {
  if (els.followTtsTransChk) {
    els.followTtsTransChk.checked = Boolean(state.followTtsTranslation);
  }
  if (els.readFromSentenceBtn) {
    els.readFromSentenceBtn.style.display = state.activeSentenceId ? "inline-flex" : "none";
  }
  if (els.ttsPrevSentenceBtn) {
    els.ttsPrevSentenceBtn.style.display = state.activeSentenceId ? "inline-flex" : "none";
  }
  if (els.ttsNextSentenceBtn) {
    els.ttsNextSentenceBtn.style.display = state.activeSentenceId ? "inline-flex" : "none";
  }
  updateNextSentenceBtns();
}

function tagEntryVersionsOrigin(entry, origin) {
  if (!entry || !Array.isArray(entry.versions)) return entry;
  for (const v of entry.versions) {
    if (v && typeof v === "object" && !v._origin) {
      v._origin = origin;
    }
  }
  return entry;
}

function isBuiltinVersion(ver) {
  if (!ver || typeof ver !== "object") return false;
  if (ver._origin === "builtin") return true;
  if (ver._origin === "idb") return false;
  const prov = String(ver.provider || "").toLowerCase();
  if (prov.endsWith("-byok") || prov === "import") return false;
  if (prov === "muse" || prov === "seed_kb") return true;
  const vid = String(ver.version_id || "").toLowerCase();
  return vid.startsWith("v_muse_") || vid.startsWith("v2_muse_") || vid.startsWith("v3_muse_") ||
    vid.startsWith("v4_muse_") || vid.startsWith("v4_gemini_") || vid.startsWith("v4_claude_");
}

// AI V1 判定（2026-12-15 政策：捨棄 AI V1、保留 V2/V3，使用者自譯不受影響）。
// 不看 _origin（本機舊存檔可能誤標 idb）：v1 世代且來源為內建 AI（muse/seed_kb）才算；
// 使用者自譯（gemini/nvidia 等時間戳 version_id）不算，必須保留。
function isAiV1Version(ver) {
  if (!ver || typeof ver !== "object") return false;
  const vid = String(ver.version_id || "").toLowerCase();
  const prov = String(ver.provider || "").toLowerCase();
  const model = String(ver.model || "").toLowerCase();
  const v1Gen = slotGeneration(ver) === 1 || /(^|_)v1(_|$)/.test(vid);
  const aiSrc =
    prov === "muse" || prov === "seed_kb" || model.includes("muse") || model.includes("initial_curated") ||
    vid.startsWith("v_muse_") || vid.startsWith("v1_muse") || vid.startsWith("v_seed");
  return v1Gen && aiSrc;
}

// 槽位世代（Ver2.58 修復版本切換器雙 V4 標籤）：槽位身分以 version_id 世代前綴為準
// （v4_＝第 4 版槽、v3_＝第 3 版槽…），prompt_version 只是內容出處（v3 槽內容修訂至
// v4 標準後如實標 v4.1），不得拿內容出處當槽位身分——否則 v3 槽按鈕會誤標「V4 修訂版」。
// version_id 無世代前綴（舊格式無 version_id、自譯時間戳）時才退回 prompt_version 判世代。
function slotGeneration(ver) {
  if (!ver || typeof ver !== "object") return 0;
  const vid = String(ver.version_id || "").toLowerCase();
  if (vid.startsWith("v4")) return 4;
  if (vid.startsWith("v3")) return 3;
  if (vid.startsWith("v2")) return 2;
  if (vid.startsWith("v_muse_") || vid.startsWith("v1")) return 1;
  const pv = String(ver.prompt_version || "").toLowerCase();
  if (pv.startsWith("v4")) return 4;
  if (pv.startsWith("v3")) return 3;
  if (pv.startsWith("v2")) return 2;
  if (pv.startsWith("v1")) return 1;
  return 0;
}

function builtinVersionRank(ver) {
  return slotGeneration(ver);
}

function mergePreloadedAndLocalEntry(preEntry, localEntry) {
  if (!preEntry) {
    tagEntryVersionsOrigin(localEntry, "idb");
    // 無內建對照時仍丟棄本機舊 AI V1，避免 V1 按鈕復活
    const kept = (Array.isArray(localEntry?.versions) ? localEntry.versions : []).filter((v) => !isAiV1Version(v));
    if (kept.length && kept.length !== (localEntry.versions || []).length) {
      const best = [...kept].sort((a, b) => builtinVersionRank(b) - builtinVersionRank(a))[0];
      return {
        ...localEntry,
        versions: kept,
        active_version_id: kept.some((v) => v.version_id === localEntry.active_version_id)
          ? localEntry.active_version_id
          : best.version_id,
      };
    }
    return localEntry;
  }
  if (!localEntry) {
    tagEntryVersionsOrigin(preEntry, "builtin");
    return preEntry;
  }
  const preVers = (Array.isArray(preEntry.versions) ? preEntry.versions : [])
    .filter((v) => !isAiV1Version(v))
    .map((v) => ({
      ...v,
      _origin: v._origin || "builtin",
    }));
  const seenIds = new Set(preVers.map((v) => v.version_id));
  const mergedVers = [...preVers];
  for (const lv of Array.isArray(localEntry.versions) ? localEntry.versions : []) {
    if (!lv || typeof lv !== "object") continue;
    if (isAiV1Version(lv)) continue; // 本機舊 AI V1 不合併回來（2026-12-16 V1 殘留修復）
    if (seenIds.has(lv.version_id)) continue;
    seenIds.add(lv.version_id);
    mergedVers.push({ ...lv, _origin: lv._origin || (isBuiltinVersion(lv) ? "builtin" : "idb") });
  }
  const localActive = mergedVers.find((v) => v.version_id === localEntry.active_version_id);
  const preActive = mergedVers.find((v) => v.version_id === preEntry.active_version_id);
  const preferPreActive =
    preActive &&
    (!localActive ||
      (isBuiltinVersion(localActive) && isBuiltinVersion(preActive) &&
        builtinVersionRank(preActive) > builtinVersionRank(localActive)));
  return {
    ...preEntry,
    ...localEntry,
    active_version_id: preferPreActive
      ? preEntry.active_version_id
      : localEntry.active_version_id || preEntry.active_version_id,
    versions: mergedVers,
  };
}

// 版本狀態標籤（Ver2.83 改依各經修訂狀態，使用者 2026-12-21 15:39–15:40 裁示）：
// V4 直接標「V4」；V3 已用新品質譯好覆蓋舊版者直接標「V3」，修訂中標「V3 舊版・修訂中」，未開修標「V3 舊版」；V2＝更舊版本。
function versionStatusLabel(ver, sutraId) {
  if (!ver || typeof ver !== "object") return "";
  const gen = slotGeneration(ver);
  if (gen === 4) return "V4";
  if (gen === 3) {
    if (SUTRA_V3_REVISION_DONE.has(sutraId)) return "V3";
    if (SUTRA_REVISION_ACTIVE.has(sutraId)) return "V3 舊版・修訂中";
    return "V3 舊版";
  }
  if (gen === 2) return "V2 舊版";
  if (gen === 1) return "V1";
  return "";
}

// 各經譯文修訂狀態（Ver2.33）：done＝全量修訂完成；revising＝修訂進行中；其餘未列者＝待修訂。
// Ver2.82 起提示行全經顯示同一原句（使用者 2026-12-21 15:09＋15:16：提醒讀者 AI 譯文未經大和尚驗證、難以保證 100% 正確、讀者須小心謹慎；不分狀態、不去掉「修訂中」）。
// 修訂順序（使用者 2026-12-19）：華嚴、法華已完成，次無量壽、阿彌陀、藥師、勝鬘。
const SUTRA_REVISION_DONE = new Set(["T08n0251", "T10n0279", "T09n0262", "T12n0360", "T12n0366", "T14n0450", "T12n0353", "T32n1666", "T24n1484", "T16n0670", "T13n0411", "T19n0945", "T08n0235", "T16n0676"]); // 心經：16 句 v4_claude_1＋3 句 v4_muse_1 全量修訂完成；華嚴經：V3 修訂全經完成（Ver2.81）；法華經：V3 修訂全經完成（Ver2.84）；佛說無量壽經：V3 修訂全經完成（Ver2.86）；佛說阿彌陀經：V3 修訂全經完成（Ver2.87）；藥師琉璃光如來本願功德經：V3 修訂全經完成（Ver2.88）；勝鬘師子吼一乘大方便方廣經：V3 修訂全經完成（Ver2.89）；大乘起信論：V3 修訂全經完成（Ver2.90）；梵網經菩薩戒本：V3 修訂全經完成（Ver2.91）；楞伽阿跋多羅寶經：V3 修訂全經完成（Ver2.92）；大乘大集地藏十輪經：V3 修訂全經完成（Ver2.99）；大佛頂首楞嚴經：V3 修訂全經完成（Ver2.100）；金剛般若波羅蜜經：V3 修訂全經完成（Ver2.101）
const SUTRA_REVISION_ACTIVE = new Set([]); // 楞嚴、金剛修訂中
// V3 槽位修訂完成名單（Ver2.83）：與 SUTRA_REVISION_DONE 語意不同——後者含心經（靠第 4 版全量完成），
// 其第 3 版槽位未經修訂線修訂，標籤仍為「V3 舊版」；本名單只列第 3 版槽位已用新品質譯好覆蓋舊版者，標籤標「V3」。
// 日後每經 V3 修訂合併推送時，把該經加入本名單。
const SUTRA_V3_REVISION_DONE = new Set(["T10n0279", "T09n0262", "T12n0360", "T12n0366", "T14n0450", "T12n0353", "T32n1666", "T24n1484", "T16n0670", "T13n0411", "T19n0945", "T08n0235", "T16n0676"]); // 華嚴經：V3 修訂全經完成（Ver2.81）；法華經：V3 修訂全經完成（Ver2.84）；佛說無量壽經：V3 修訂全經完成（Ver2.86）；佛說阿彌陀經：V3 修訂全經完成（Ver2.87）；藥師琉璃光如來本願功德經：V3 修訂全經完成（Ver2.88）；勝鬘師子吼一乘大方便方廣經：V3 修訂全經完成（Ver2.89）；大乘起信論：V3 修訂全經完成（Ver2.90）；梵網經菩薩戒本：V3 修訂全經完成（Ver2.91）；楞伽阿跋多羅寶經：V3 修訂全經完成（Ver2.92）；大乘大集地藏十輪經：V3 修訂全經完成（Ver2.99）；大佛頂首楞嚴經：V3 修訂全經完成（Ver2.100）；金剛般若波羅蜜經：V3 修訂全經完成（Ver2.101）
function sutraRevisionStatus(sutraId) {
  if (SUTRA_REVISION_DONE.has(sutraId)) return "done";
  if (SUTRA_REVISION_ACTIVE.has(sutraId)) return "revising";
  return "pending";
}
function buildRevisionNoticeHtml() {
  return `<div class="ai-revision-note">譯文依古註譯出，修訂中，僅供參考，請以原文為準</div>`;
}

function getVersionShortTag(ver, idx, allVersions, sutraId) {
  if (!ver || typeof ver !== "object") return `版${idx + 1}`;
  if (isBuiltinVersion(ver)) {
    return versionStatusLabel(ver, sutraId) || `內建${idx + 1}`;
  }
  const userVers = (allVersions || []).filter((v) => !isBuiltinVersion(v));
  const uIdx = userVers.indexOf(ver);
  return userVers.length > 1 ? `自譯${uIdx + 1}` : "自譯";
}

function formatVerDateYmd(isoStr) {
  const s = String(isoStr || "").trim();
  const m = s.match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : "";
}

function compactModelFamilyTag(ver) {
  const raw = String(ver?.model || ver?.provider || "").toLowerCase();
  if (!raw || raw.includes("seed_kb") || raw === "imported") return "";
  if (raw.includes("muse")) return "(muse-spark)";
  if (raw.includes("claude")) return "(claude)";
  if (raw.includes("nemotron")) return "(nemotron)";
  if (raw.includes("gemini")) return "(gemini)";
  if (raw.includes("kimi")) return "(kimi)";
  if (raw.includes("glm")) return "(glm)";
  if (raw.includes("step")) return "(step)";
  if (raw.includes("ollama")) return "(ollama)";
  const slug = raw.split("/").pop().split("-")[0].trim();
  return slug ? `(${slug})` : "";
}

function formatReferencedMasters(refs) {
  // referenced_masters 映射顯示：依據大師（role=basis）標「譯經依據：夢參講述」，
  // 已登記大師標「參考：<名> <著作>」，未登記者原樣顯示
  const byId = {};
  (state.bundle?.masters || []).forEach((m) => { byId[m.master_id] = m; });
  return refs.map((r) => {
    const m = byId[r];
    if (m && m.role === "basis") return `譯經依據：${String(m.name || "").replace(/老和尚$/, "")}講述`;
    if (m) return `參考：${String(m.name || "").split("（")[0]} ${m.work_title || ""}`.trim();
    return `參考：${r}`;
  });
}

function buildTranslationSourceBarHtml(entry, activeVer) {
  // 版本切換只列實際存在的版本且不得出現 AI V1（2026-12-16 V1 殘留修復，防禦性過濾）
  const versions = (Array.isArray(entry?.versions) ? entry.versions : []).filter((v) => !isAiV1Version(v));
  const modelTag = compactModelFamilyTag(activeVer);
  const isFresh = Boolean(activeVer?._justCreated);
  const isBuiltin = !isFresh && isBuiltinVersion(activeVer);
  const refs = Array.isArray(activeVer?.referenced_masters)
    ? activeVer.referenced_masters.map((x) => String(x || "").trim()).filter(Boolean)
    : [];
  const refPart = refs.length ? ` · ${formatReferencedMasters(refs).join(" · ")}` : "";

  let metaText = "";
  if (isFresh) {
    metaText = `✨ 剛剛新譯${modelTag || "(AI)"}${refPart}`;
  } else if (isBuiltin) {
    const vTag = versionStatusLabel(activeVer, state.currentSutraId) || "V1";
    metaText = `📘 內建預譯 · ${vTag}${modelTag}${refPart}`;
  } else {
    const ymd = formatVerDateYmd(activeVer?.created_at);
    const datePart = ymd ? ` · ${ymd}` : "";
    metaText = `🧑 我的 AI 譯文${modelTag}${refPart}${datePart}`;
  }

  let switcherHtml = "";
  if (versions.length > 1) {
    const btns = versions
      .map((v, idx) => {
        const label = getVersionShortTag(v, idx, versions, state.currentSutraId);
        const isActive = v.version_id === activeVer?.version_id;
        const tip = `${label}（${v.model || v.provider || "AI"}）`;
        return `<button type="button" class="ai-ver-btn${isActive ? " active" : ""}" data-switch-ver-id="${escapeHtml(v.version_id)}" title="${escapeHtml(tip)}">${escapeHtml(label)}</button>`;
      })
      .join("");
    switcherHtml = `<div class="ai-ver-switcher" role="group" aria-label="切換譯文版本">${btns}</div>`;
  }

  return `<div class="ai-source-bar"><span class="ai-source-meta" title="${escapeHtml(metaText)}">${escapeHtml(metaText)}</span>${switcherHtml}</div>${buildRevisionNoticeHtml()}`;
}

function getEntryStoragePathLabel(activeVer) {
  const builtin = isBuiltinVersion(activeVer);
  if (!state.isBackendAvailable) {
    if (builtin) {
      return `網站內建資料（${state.currentSutraId} 卷${state.currentFascicle}，不佔本機空間）`;
    }
    return `本機 IndexedDB（個人儲存 / ${state.currentSutraId} 卷${state.currentFascicle}）`;
  }
  const fp = state.bundle?.storage_paths?.translation_file || `${state.currentSutraId} 卷${state.currentFascicle}`;
  return builtin ? `本地內建知識庫（${fp}）` : `本機知識庫（${fp}）`;
}

// ---------- 渲染上方 AI 翻譯面板 ----------
function renderAnalysisPanel(errorMsg = null) {
  syncLockHeaderBadge();
  // Ver2.13 自癒：activeSentenceId 不在當前 bundle 經句中（切卷/背景回復殘留的外來 id）、
  // 但 lockedSentenceId 在時，改以鎖定句渲染並同步 activeSentenceId——句列看 locked||active
  // 顯示「譯文就緒」、面板只看 active，外來 active 會使面板原文空白誤顯「尚無譯文」。
  if (state.bundle && state.activeSentenceId && !findSentenceText(state.activeSentenceId)
      && state.lockedSentenceId && findSentenceText(state.lockedSentenceId)) {
    state.activeSentenceId = state.lockedSentenceId;
    syncSentenceHighlight();
  }
  const sid = state.activeSentenceId;
  // Ver2.15：切句即停止法義解析朗讀（切卷由 loadFascicle→stopSutraTts 連帶停止）
  if (ttsState.dharmaPlaying && ttsState.dharmaSentenceId !== sid) stopDharmaTts();
  if (!sid || !state.bundle) {
    els.analysisPanel.innerHTML = `
      <div class="empty-state" style="padding:18px;">
        <p class="empty-title" style="font-size:14px;">請將游標移至左側漢文經句</p>
        <p class="empty-desc" style="font-size:12.5px;margin:0;">帶金色底線為已存譯文；點擊經句可查看或即時 AI 翻譯。</p>
      </div>`;
    return;
  }

  const sourceText = findSentenceText(sid);
  const entry = state.bundle.translations?.[sid];
  const isTranslating = state.translatingSet.has(sid);
  const transPath = getCurrentTranslationPath();

  let aiBodyHtml = "";

  if (isTranslating) {
    const engineLabel = getRetranslateEngineLabel();
    aiBodyHtml = `
      <div class="ai-source-bar is-user"><span class="ai-source-meta">⏳ 正在使用 ${escapeHtml(engineLabel)} 翻譯中...</span></div>
      <p style="color:#766a59;font-size:13.5px;margin:0;">正在結合前後文與古大德法義翻譯，完成後自動存入 <code>${escapeHtml(transPath)}</code>...</p>
    `;
    if (manualTranslateAborts.has(sid)) {
      aiBodyHtml += `<div class="action-row"><button class="secondary-btn" id="cancelTranslateBtn" title="中斷等待中的 AI 請求（最長 ${Math.round(MANUAL_TRANSLATE_TIMEOUT_MS / 1000)} 秒自動逾時）">${UICO.stop}取消翻譯</button></div>`;
    }
  } else if (entry) {
    const activeVer =
      entry.versions?.find((v) => v.version_id === entry.active_version_id && !isAiV1Version(v)) ||
      [...(entry.versions || [])].filter((v) => !isAiV1Version(v)).sort((a, b) => builtinVersionRank(b) - builtinVersionRank(a))[0] ||
      entry.versions?.[(entry.versions?.length || 1) - 1] ||
      {};
    const c = activeVer.content || {};
    const sourceBarHtml = buildTranslationSourceBarHtml(entry, activeVer);
    const storageLabel = getEntryStoragePathLabel(activeVer);

    const termsHtml = (c.terms || [])
      .map(
        (t) =>
          `<div class="term-item"><strong>${buildDisplayGlyphHtml(t.term)}</strong>：${buildDisplayGlyphHtml(t.explanation)}</div>`
      )
      .join("");

    const reasoningRec = getSentenceReasoning(sid);
    const reasoningHtml = reasoningRec
      ? `<details class="ai-reasoning" id="aiReasoningDetails"${aiReasoningOpen ? " open" : ""}>
          <summary>🧠 AI 思考過程 <span class="ai-reasoning-note">（${reasoningRec.text.length.toLocaleString()} 字${reasoningRec.batchSize > 1 ? `・本批 ${reasoningRec.batchSize} 句共用` : ""}・僅本次顯示，不存檔）</span></summary>
          <pre class="ai-reasoning-body">${buildDisplayGlyphHtml(reasoningRec.text)}</pre>
        </details>`
      : "";

    // Ver2.15：法義解析朗讀按鈕（設定開啟且法義非空才顯示；預設隱藏）
    // Ver2.18：朗讀鈕右側新增「下一句」鈕（顯示條件一致）
    const dharmaTtsBtnHtml =
      dharmaTtsBtnEnabled() && String(c.dharma_analysis || "").trim()
        ? `<button type="button" class="mini-btn dharma-tts-btn" id="dharmaTtsBtn" aria-label="朗讀法義解析" title="朗讀此句法義解析">${UICO.speaker}朗讀</button>`
        : "";
    aiBodyHtml = `
      ${sourceBarHtml}
      <div class="section-block"><h4>白話直譯</h4><p>${buildDisplayGlyphHtml(c.literal_translation)}</p></div>
      <div class="section-block"><h4>白話口語化新譯</h4><p>${buildDisplayGlyphHtml(c.colloquial_translation)}</p></div>
      <div class="section-block"><h4>法義解析${dharmaTtsBtnHtml}</h4><p>${buildDisplayGlyphHtml(c.dharma_analysis)}</p></div>
      ${termsHtml ? `<div class="section-block"><h4>名相註解</h4>${termsHtml}</div>` : ""}
      ${buildPreloadedGuideHtml(sid, false)}
      ${reasoningHtml}
      <div class="action-row">
        <button class="secondary-btn" id="retranslateBtn">${UICO.refresh}改用 ${escapeHtml(getRetranslateEngineLabel())} 重譯此句</button>
      </div>
      <div class="storage-path-note">存放位置：<code>${escapeHtml(storageLabel)}</code></div>
    `;
  } else {
    const engName = getRetranslateEngineLabel();
    // Ver1.77：無可用金鑰 → 譯文區保留「設定金鑰後可譯此句」入口；金鑰失效（401/429）→ 重新設定入口
    const keyProblem = classifyApiKeyProblem(errorMsg) || apiKeyGuideState.keyProblem;
    const chosenProvider = els.providerSelect?.value || "gemini";
    const chosenProviderMissingKey =
      !state.isBackendAvailable &&
      ((chosenProvider === "nvidia" && !state.nvidiaApiKey) ||
        (chosenProvider === "groq" && !state.groqApiKey) ||
        (chosenProvider !== "nvidia" && chosenProvider !== "groq" && !state.userApiKey));
    const noUsableKey = !hasUsableApiKey() || chosenProviderMissingKey;
    let actionHint;
    if (noUsableKey) {
      actionHint =
        keyProblem === "quota"
          ? `目前金鑰免費配額已滿（429），配額重置後即可譯經，或重新設定金鑰。` +
            `<br><button type="button" class="secondary-btn apikey-entry-btn" id="apiKeyGuideEntryBtn">${UICO.key}重新設定金鑰</button>`
          : keyProblem === "auth"
            ? `目前金鑰似乎失效（401/403），請重新設定後再譯此句。` +
              `<br><button type="button" class="secondary-btn apikey-entry-btn" id="apiKeyGuideEntryBtn">${UICO.key}重新設定金鑰</button>`
            : `設定你自己的免費 AI 金鑰後，就能點一句譯一句（約 2 分鐘）。` +
              `<br><button type="button" class="secondary-btn apikey-entry-btn" id="apiKeyGuideEntryBtn">${UICO.key}設定金鑰後可譯此句</button>`;
    } else {
      actionHint = `請直接<strong>點擊左側經句</strong>，由 <strong>${escapeHtml(engName)}</strong> 翻譯並存入本機知識庫。`;
    }
    const guideHtml = buildPreloadedGuideHtml(sid, true);
    if (guideHtml) {
      aiBodyHtml = `
      ${guideHtml}
      <p style="font-size:12.5px;color:#766a59;margin:0;">
        此句屬導讀式區段，尚無逐句譯文；${actionHint}
      </p>
    `;
    } else {
      aiBodyHtml = `
      <div class="ai-source-bar"><span class="ai-source-meta">📝 尚無譯文</span></div>
      <p style="font-size:12.5px;color:#766a59;margin:0;">
        此句尚未建立譯文；${actionHint}
      </p>
    `;
    }
  }

  els.analysisPanel.innerHTML = `
    <div class="source-quote has-back-btn"><span>${buildDisplayGlyphHtml(sourceText)}</span><button type="button" id="backToSutraBtn" class="back-to-sutra-btn" title="返回左側經文中此句所在之處">↩ 回經文</button></div>
    ${aiBodyHtml}
    ${errorMsg ? `<div class="error-box">⚠️ ${escapeHtml(errorMsg)}</div>` : ""}
  `;

  els.analysisPanel.querySelectorAll("[data-switch-ver-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetVerId = btn.dataset.switchVerId;
      if (!entry || !targetVerId || entry.active_version_id === targetVerId) return;
      entry.active_version_id = targetVerId;
      renderAnalysisPanel();
    });
  });

  const retranslateBtn = document.getElementById("retranslateBtn");
  if (retranslateBtn) {
    retranslateBtn.addEventListener("click", () => triggerTranslateSentence(sid, true));
  }
  // Ver2.15：法義解析朗讀按鈕（朗讀中再按停止；狀態與 ttsState.dharmaPlaying 同步）
  document.getElementById("dharmaTtsBtn")?.addEventListener("click", () => {
    if (ttsState.dharmaPlaying) {
      stopDharmaTts();
    } else {
      // iOS 手勢預解鎖：原文段 MP3 需先 fetch 取檔，play() 屆時已脫離 tap 手勢堆疊會被
      // NotAllowedError 拒絕；須在 tap 當下同步解鎖共用 audio 元素（比照經文朗讀啟動路徑）。
      // speechSynthesis 解鎖在 speakDharmaAnalysis 同步前綴（stopSutraTts 的 cancel 之後、仍在 tap 堆疊內）
      unlockCloudTtsAudio();
      speakDharmaAnalysis(sid);
    }
  });
  // Ver2.20：法義列下一句已合併至朗讀控制列（唯一下一句）；法義朗讀中按控制列下一句接續法義序列
  updateDharmaTtsBtn();
  updateDharmaNextBtn();
  // Ver1.77：譯文區金鑰入口 → 開四步導引（設定完成後自動譯此句）
  document.getElementById("apiKeyGuideEntryBtn")?.addEventListener("click", () => openApiKeyGuide(null, sid));
  document.getElementById("aiReasoningDetails")?.addEventListener("toggle", (ev) => {
    aiReasoningOpen = ev.currentTarget.open;
  });
  document.getElementById("cancelTranslateBtn")?.addEventListener("click", () => {
    try {
      manualTranslateAborts.get(sid)?.abort();
    } catch {}
  });
  document.getElementById("backToSutraBtn")?.addEventListener("click", () => scrollBackToSentence(sid));
  updateMobileSentenceBar();
}

// 電腦版：AI 譯經與古大德註疏之間的可拖曳分隔線（高度比例記於 localStorage，雙擊恢復預設）
const AI_PANEL_HEIGHT_KEY = "buddhasutra_ai_panel_height_pct";

function initAiCommSplitter() {
  const splitter = document.getElementById("aiCommSplitter");
  const wrap = els.aiPanelWrap;
  const pane = wrap?.parentElement;
  if (!splitter || !wrap || !pane) return;

  const applyPct = (pct) => {
    if (pct === null) {
      wrap.classList.remove("user-sized");
      wrap.style.removeProperty("--ai-panel-h");
    } else {
      wrap.style.setProperty("--ai-panel-h", `${pct}%`);
      wrap.classList.add("user-sized");
    }
  };

  try {
    const saved = parseFloat(localStorage.getItem(AI_PANEL_HEIGHT_KEY));
    if (saved >= 20 && saved <= 85) applyPct(saved);
  } catch {}

  splitter.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    splitter.setPointerCapture(e.pointerId);
    splitter.classList.add("dragging");
    document.body.classList.add("pane-resizing");
    let lastPct = null;
    const onMove = (ev) => {
      const r = pane.getBoundingClientRect();
      lastPct = Math.round(Math.min(85, Math.max(20, ((ev.clientY - r.top) / r.height) * 100)) * 10) / 10;
      applyPct(lastPct);
    };
    const onUp = () => {
      splitter.removeEventListener("pointermove", onMove);
      splitter.removeEventListener("pointerup", onUp);
      splitter.removeEventListener("pointercancel", onUp);
      splitter.classList.remove("dragging");
      document.body.classList.remove("pane-resizing");
      if (lastPct !== null) {
        try {
          localStorage.setItem(AI_PANEL_HEIGHT_KEY, String(lastPct));
        } catch {}
      }
    };
    splitter.addEventListener("pointermove", onMove);
    splitter.addEventListener("pointerup", onUp);
    splitter.addEventListener("pointercancel", onUp);
  });

  splitter.addEventListener("dblclick", () => {
    applyPct(null);
    try {
      localStorage.removeItem(AI_PANEL_HEIGHT_KEY);
    } catch {}
  });
}

// ---------- Ver1.95 跳轉定位統一 ----------
// 背景（2026-12-17 使用者截圖）：受持後點首頁框1 進讀經頁，目標句未捲入可視區；
// 回首頁「接著讀」再進卻正確。根因是舊路徑在 renderSutraContent 後立刻 smooth 捲動，
// 其後手機分頁切換、底部句列開啟、注音字典/g2pW 非同步重渲染（只保留像素 scrollTop）
// 與字型載入都會改變版面高度，把目標句推離可視區；第二次進入時版面已穩定故正確。
// 修復：所有跳轉（框1/接著讀/搜尋/章節錨點/返回句）共用 scheduleSentencePositioning——
// 渲染後雙 rAF 先定位，再以延遲校正（350ms/1600ms）與字型就緒校正兜底；
// 非同步重渲染期間以 pending 目標句重新定位（不保留舊像素位置）；
// 使用者手動捲動/點句即取消待校正，不把畫面搶回。
let sentencePositionToken = 0;
let pendingSentencePositionId = null;
let pendingSentencePositionUntil = 0;
let sentencePositionCancelBound = false;

function sentenceElById(sentenceId) {
  if (!sentenceId) return null;
  return document.querySelector(`.sentence[data-sentence-id="${CSS.escape(sentenceId)}"]`);
}

function isSentenceInCenterBand(el) {
  if (!el || !el.isConnected || !els.sutraContent) return false;
  const rect = el.getBoundingClientRect();
  const box = els.sutraContent.getBoundingClientRect();
  if (!rect.height || !box.height) return false;
  let visibleBottom = box.bottom;
  const bar = els.mobileSentenceBar;
  if (bar && bar.style.display !== "none") {
    const br = bar.getBoundingClientRect();
    if (br.height > 0 && br.top < visibleBottom) visibleBottom = Math.max(box.top, br.top);
  }
  const visibleHeight = visibleBottom - box.top;
  if (visibleHeight <= 0) return false;
  const center = rect.top + rect.height / 2;
  const rel = (center - box.top) / visibleHeight;
  return rel >= 0.2 && rel <= 0.8 && rect.bottom > box.top && rect.top < visibleBottom;
}

function attemptSentencePositioning(sentenceId, token) {
  if (token !== sentencePositionToken || pendingSentencePositionId !== sentenceId) return;
  const el = sentenceElById(sentenceId);
  if (!el) return;
  syncSentenceHighlight();
  updateMobileSentenceBar();
  if (!isSentenceInCenterBand(el)) {
    el.scrollIntoView({ behavior: "auto", block: "center", inline: "nearest" });
  }
}

function cancelSentencePositioning() {
  sentencePositionToken += 1;
  pendingSentencePositionId = null;
  pendingSentencePositionUntil = 0;
}

function bindSentencePositionCancel() {
  if (sentencePositionCancelBound || !els.sutraContent) return;
  sentencePositionCancelBound = true;
  const cancel = () => {
    if (pendingSentencePositionId) cancelSentencePositioning();
  };
  els.sutraContent.addEventListener("wheel", cancel, { passive: true });
  els.sutraContent.addEventListener("touchstart", cancel, { passive: true });
}

function scheduleSentencePositioning(sentenceId) {
  if (!sentenceId) return;
  bindSentencePositionCancel();
  const token = ++sentencePositionToken;
  pendingSentencePositionId = sentenceId;
  pendingSentencePositionUntil = Date.now() + 4000;
  const attempt = () => attemptSentencePositioning(sentenceId, token);
  requestAnimationFrame(() => requestAnimationFrame(attempt));
  setTimeout(attempt, 350);
  setTimeout(attempt, 1600);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(attempt).catch(() => {});
  }
  setTimeout(() => {
    if (token === sentencePositionToken) {
      pendingSentencePositionId = null;
      pendingSentencePositionUntil = 0;
    }
  }, 4000);
}

// 非同步載入（註疏等）完成後再校正一次：僅在待定位未被使用者取消時生效
function reassertSentencePositioning(sentenceId) {
  if (!sentenceId || pendingSentencePositionId !== sentenceId) return;
  pendingSentencePositionUntil = Date.now() + 2500;
  const token = sentencePositionToken;
  requestAnimationFrame(() => attemptSentencePositioning(sentenceId, token));
  setTimeout(() => attemptSentencePositioning(sentenceId, token), 400);
}

// 由 AI 面板返回左側經文中此句所在之處（手機版先切回經文分頁），並短暫閃爍標示
function scrollBackToSentence(sentenceId) {
  if (isMobileViewport() && mobileUiState.tab !== "sutra") {
    setMobileTab("sutra");
  }
  scheduleSentencePositioning(sentenceId);
  const el = sentenceElById(sentenceId);
  if (el) {
    el.classList.remove("back-jump-flash");
    void el.offsetWidth; // 重新觸發動畫
    el.classList.add("back-jump-flash");
    setTimeout(() => el.classList.remove("back-jump-flash"), 1800);
  }
}

function markAppBooted() {
  window.__appBooted = true;
  // 若紅色框只是「8 秒逾時」提示且期間沒有攔截到真正的錯誤，啟動完成後自動收起，
  // 避免舊裝置慢速載入（超過 8 秒才完成）時誤留警告。
  const box = document.getElementById("bootErrorBox");
  if (box && box.dataset.timeoutOnly === "1" && !(window.__bootErrors && window.__bootErrors.length)) {
    box.style.display = "none";
  }
}
// ==================== Ver1.74 首頁混合式改版 ====================
const LAST_READ_KEY = "buddhasutra_last_read";
const READER_GUIDE_DONE_KEY = "buddhasutra_reader_guide_done";

const homeState = {
  homeData: null,
  builtinStats: null,
  fortunePool: null,
  catalogDiv: "全部",
  viewBeforeAdvanced: "home",
  currentView: "reader",
};

const guideState = { active: false, step: 0, pendingStart: false };

function homeEl(id) {
  return document.getElementById(id);
}

async function loadHomeData() {
  try {
    const [homeRes, statsRes, poolRes] = await Promise.all([
      fetch(`./data/home_sutras.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" }),
      fetch(`./data/builtin_stats.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" }),
      fetch(`./data/fortune_pool.json?v=${encodeURIComponent(APP_VERSION)}`, { cache: "no-cache" }),
    ]);
    if (homeRes.ok) homeState.homeData = await homeRes.json();
    if (statsRes.ok) homeState.builtinStats = await statsRes.json();
    if (poolRes.ok) homeState.fortunePool = await poolRes.json();
    // 目錄狀態四分的「已譯」判定依賴 builtinStats：目錄若先渲染，統計到齊後重渲染一次補上已譯後綴
    if (state.catalog) renderCatalogTree(els.searchInput?.value.trim() || "");
  } catch (e) {
    console.warn("home data load failed:", e);
  }
  loadPrayerBg(); // Ver1.83：佛像提前預載，使用者點合掌祈請前先就緒（失敗會在開啟時重試）
}

// ---------- 閱讀位置保存 ----------
let _lastReadSaveTimer = null;
let _lastReadPendingId = null;

function sentenceIndexInFascicle(sentenceId) {
  let idx = 0;
  let total = 0;
  for (const p of state.bundle?.sutra?.paragraphs || []) {
    for (const s of p.sentences || []) {
      total += 1;
      if (s.sentence_id === sentenceId) idx = total;
    }
  }
  return { index: idx, total };
}

function saveLastRead(sentenceId, immediate = false) {
  if (!sentenceId || !state.currentSutraId) return;
  // 句必須真的存在於目前載入的卷中，避免壞紀錄寫入
  if (!findSentenceText(sentenceId)) return;
  _lastReadPendingId = sentenceId;
  const flush = () => {
    _lastReadSaveTimer = null;
    const sid = _lastReadPendingId;
    if (!sid || !findSentenceText(sid)) return;
    const pos = sentenceIndexInFascicle(sid);
    safeLocalSet(
      LAST_READ_KEY,
      JSON.stringify({
        sutra_id: state.currentSutraId,
        fascicle: state.currentFascicle,
        sentence_id: sid,
        sentence_index: pos.index,
        sentence_total: pos.total,
        sentence_text: findSentenceText(sid) || "",
        updated_at: new Date().toISOString(),
      })
    );
  };
  if (immediate) {
    if (_lastReadSaveTimer) clearTimeout(_lastReadSaveTimer);
    flush();
    return;
  }
  if (_lastReadSaveTimer) return;
  _lastReadSaveTimer = setTimeout(flush, 500);
}

function readLastRead() {
  try {
    const raw = safeLocalGet(LAST_READ_KEY);
    if (!raw) return null;
    const rec = JSON.parse(raw);
    if (!rec || typeof rec !== "object") return null;
    if (!/^[A-Z]+\d+n\d+[A-Za-z]?$/.test(rec.sutra_id || "")) return null;
    if (!Number.isInteger(rec.fascicle) || rec.fascicle < 1) return null;
    if (typeof rec.sentence_id !== "string" || !rec.sentence_id) return null;
    return rec;
  } catch {
    return null;
  }
}

function clearLastRead() {
  safeLocalRemove(LAST_READ_KEY);
}

async function resumeLastRead(rec) {
  if (!findCatalogSutraMeta(rec.sutra_id)) return false;
  await loadFascicle(rec.sutra_id, rec.fascicle, rec.sentence_id);
  if (state.currentSutraId !== rec.sutra_id || state.currentFascicle !== rec.fascicle) return false;
  const el = document.querySelector(`.sentence[data-sentence-id="${CSS.escape(rec.sentence_id)}"]`);
  return Boolean(el && findSentenceText(rec.sentence_id));
}

function onFascicleLoadedForHome(sutraId, fascicle) {
  if (state.activeSentenceId) saveLastRead(state.activeSentenceId, true);
  maybeStartReaderGuide();
  // Ver1.77：未譯經且無可用金鑰 → 說明卡（讀經引導進行中則由 finishReaderGuide 補顯示）
  maybeShowApiKeyNotice();
}

// ---------- 檢視切換 ----------
function showHome() {
  homeState.currentView = "home";
  hideReaderGuide();
  hideApiKeyNotice();
  closeApiKeyGuide();
  toggleMobileDrawer(false);
  const home = homeEl("homeView");
  const adv = homeEl("advancedView");
  const shell = homeEl("appShell");
  if (home) home.style.display = "block";
  if (adv) adv.style.display = "none";
  if (shell) shell.style.display = "none";
  renderHome();
  if (home) home.scrollTop = 0;
  updateTopbarVersionSub();
  // Ver2.19：首頁不顯示讀經進度條
  refreshReadingProgress();
}

function showReader() {
  homeState.currentView = "reader";
  const home = homeEl("homeView");
  const adv = homeEl("advancedView");
  const shell = homeEl("appShell");
  if (home) home.style.display = "none";
  if (adv) adv.style.display = "none";
  if (shell) shell.style.display = "";
  updateTopbarVersionSub();
  // Ver2.19：進讀經頁顯示進度條並依目前句更新
  refreshReadingProgress();
}

function ensureReaderVisible() {
  if (homeState.currentView !== "reader") showReader();
}

function mountHelpContent(target) {
  const shared = homeEl("helpContentShared");
  if (!shared) return;
  const mount = target === "advanced" ? homeEl("advancedHelpMount") : homeEl("settingsHelpMount");
  if (mount && shared.parentElement !== mount) mount.appendChild(shared);
}

function openAdvanced(openApiSection = false) {
  homeState.viewBeforeAdvanced = homeState.currentView === "advanced" ? "home" : homeState.currentView;
  homeState.currentView = "advanced";
  hideReaderGuide();
  hideApiKeyNotice();
  closeApiKeyGuide();
  toggleMobileDrawer(false);
  mountHelpContent("advanced");
  const home = homeEl("homeView");
  const adv = homeEl("advancedView");
  const shell = homeEl("appShell");
  if (home) home.style.display = "none";
  if (shell) shell.style.display = "none";
  if (adv) {
    adv.style.display = "block";
    adv.scrollTop = 0;
  }
  // Ver2.19：進階說明頁不顯示讀經進度條
  refreshReadingProgress();
  if (openApiSection) {
    const accs = document.querySelectorAll("#advancedHelpMount .help-acc");
    if (accs[1]) {
      accs[1].open = true;
      accs[1].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

function closeAdvanced() {
  if (homeState.viewBeforeAdvanced === "reader") {
    showReader();
  } else {
    showHome();
  }
}

// ---------- 首頁渲染 ----------
function dailyHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function fortuneSticks() {
  return homeState.fortunePool?.sticks || [];
}

// 祈請句顯示修飾（2026-12-26 使用者裁示，逐項進行）：法義完整的籤，結尾分號直接
// 拿掉、不補標點；不成對的引號（「無」、」無「、『』同理）拿掉、不補引號，成對
// 引號保留。避免讀者看到分號結尾或半邊引號覺得怪；籤池資料與經文原文不動，僅
// 顯示層修飾。例外籤（全面檢視報告標為獨立不完整、法義未完整者）保留原貌，等
// 後續逐項裁示；分號與引號例外名單各自對帳，同一籤兩種修飾可疊加。
const FORTUNE_SEMICOLON_KEEP_STICKS = new Set([124, 232, 240, 278, 317, 322, 330]);
const FORTUNE_QUOTE_KEEP_STICKS = new Set([103, 124, 219, 336]);
function stripUnpairedQuotes(text) {
  const openers = { "「": "」", "『": "』" };
  const closers = { "」": "「", "』": "『" };
  const chars = Array.from(text);
  const stack = [];
  const drop = new Set();
  chars.forEach((ch, i) => {
    if (openers[ch]) {
      stack.push([ch, i]);
    } else if (closers[ch]) {
      const top = stack[stack.length - 1];
      if (top && top[0] === closers[ch]) stack.pop();
      else drop.add(i);
    }
  });
  stack.forEach(([, i]) => drop.add(i));
  return chars.filter((_, i) => !drop.has(i)).join("");
}
function displayFortuneText(stick, useOriginal = false) {
  // 通行節錄（2026-12-26 使用者裁示乙案）：祈請頁與首頁祈請卡顯示 display_text
  // 節錄形式；受持後首頁受持段保持原文 source_text（useOriginal=true）。
  let text = (useOriginal ? stick?.source_text : stick?.display_text || stick?.source_text) || "";
  if (!FORTUNE_QUOTE_KEEP_STICKS.has(stick?.stick_no)) text = stripUnpairedQuotes(text);
  if (!FORTUNE_SEMICOLON_KEEP_STICKS.has(stick?.stick_no)) text = text.replace(/[；;]\s*$/, "");
  return text;
}
function fortuneVerseHtml(stick, useOriginal = false) {
  // 拼接節錄分段可點（2026-12-26 使用者裁示）：節錄由兩處原文拼接者，
  // 顯示時各段分別可點，點哪一段進哪一段原文句；受持段保持原文不分段。
  const segs = !useOriginal && Array.isArray(stick?.display_segments) ? stick.display_segments : null;
  if (!segs || segs.length < 2) return buildDisplayGlyphHtml(displayFortuneText(stick, useOriginal));
  return segs.map(seg =>
    `<span class="fortune-seg" data-sentence-id="${seg.sentence_id}" data-fascicle="${seg.fascicle}" title="點此段進該句經文閱讀">${buildDisplayGlyphHtml(seg.text)}</span>`
  ).join("");
}
function fortuneSegmentFromEvent(event) {
  const el = event?.target?.closest ? event.target.closest(".fortune-seg") : null;
  if (!el || !el.dataset?.sentenceId) return null;
  return { sentenceId: el.dataset.sentenceId, fascicle: Number(el.dataset.fascicle) || 1 };
}

// ---------- Ver1.81 祈請開示 ----------
// Ver1.87：受持後回首頁，框1 以每日一句風格顯示今日受持句（不做清單/筆數/歷史；僅存今日受持句供同日顯示，跨日失效）
// Ver1.86 舊受持收藏於首次載入一次性清除（見 init），勿回寫清單式記錄
const PRAYER_GATE_KEY = "buddhasutra_prayer_gate_date";
const PRAYER_TODAY_KEPT_KEY = "buddhasutra_today_kept";
// Ver2.07：祈請頁為每次入站第一頁（不分新手老手/今日次數）；gate 日期標記僅保留相容，不再攔截
function prayerTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function prayerGateDoneToday() {
  return safeLocalGet(PRAYER_GATE_KEY) === prayerTodayKey();
}
function markPrayerGateDone() {
  safeLocalSet(PRAYER_GATE_KEY, prayerTodayKey());
}
// Ver2.07：入站祈請略過偏好（「以後略過此畫面」記住後進站直入；設定「關於」可重新開啟）
const PRAYER_SKIP_ENTRY_KEY = "buddhasutra_prayer_skip_entry";
function prayerSkipEntry() {
  return safeLocalGet(PRAYER_SKIP_ENTRY_KEY) === "1";
}
function setPrayerSkipEntry(skip) {
  // Ver2.307：明確寫入 "0"/"1"（不再以刪除代表開啟），打勾狀態與儲存值一對一，不受舊快取頁污染殘留影響
  safeLocalSet(PRAYER_SKIP_ENTRY_KEY, skip ? "1" : "0");
  if (!skip && typeof window !== "undefined") window.__prayerEntryDismissed = false;
  // Ver2.09：同步 html 類別，首屏祈請畫面顯隱與偏好一致（openPrayer 以 inline display 顯示，不受類別阻擋）
  try { document.documentElement.classList.toggle("prayer-entry-skip", !!skip); } catch (e) { /* 忽略 */ }
  const t = homeEl("prayerEntryToggle");
  if (t) t.checked = !skip;
}

// Ver2.15：法義解析朗讀按鈕顯示偏好（預設隱藏；"1"=顯示，未設定或 "0" 皆隱藏）
const DHARMA_TTS_BTN_KEY = "buddhasutra_dharma_tts_btn";
function dharmaTtsBtnEnabled() {
  return safeLocalGet(DHARMA_TTS_BTN_KEY) === "1";
}
function setDharmaTtsBtnEnabled(show) {
  safeLocalSet(DHARMA_TTS_BTN_KEY, show ? "1" : "0");
  const t = homeEl("dharmaTtsBtnToggle");
  if (t) t.checked = !!show;
  // 即時生效：重渲染翻譯面板（按鈕出現/消失不需重載）
  if (typeof renderAnalysisPanel === "function") renderAnalysisPanel();
}
function prayerTodayStick() {
  const sticks = fortuneSticks();
  if (!sticks.length) return null;
  return sticks[dailyHash(prayerTodayKey()) % sticks.length];
}
function readTodayKeptStick() {
  try {
    const obj = JSON.parse(safeLocalGet(PRAYER_TODAY_KEPT_KEY) || "null");
    if (!obj || obj.date !== prayerTodayKey()) return null; // 隔日重置回今日一句
    if (!obj.sutra_id || !obj.sentence_id || !obj.source_text) return null;
    return obj;
  } catch {
    return null;
  }
}
function saveTodayKeptStick(stick) {
  safeLocalSet(
    PRAYER_TODAY_KEPT_KEY,
    JSON.stringify({
      date: prayerTodayKey(),
      stick_no: stick.stick_no,
      sutra_id: stick.sutra_id,
      sutra_name: stick.sutra_name,
      fascicle: stick.fascicle,
      sentence_id: stick.sentence_id,
      source_text: stick.source_text,
      display_text: stick.display_text || "",
      hint: stick.hint,
    })
  );
}
// 框1 顯示句：今日已受持→受持句；尚未受持→今日一句（日期定支）
function frame1Stick() {
  return readTodayKeptStick() || prayerTodayStick();
}
const PRAYER_GRADE_WEIGHTS = [
  { grade: "中籤", weight: 0.5 },
  { grade: "上籤", weight: 0.35 },
  { grade: "上上籤", weight: 0.15 },
];
const prayerState = {
  open: false,
  busy: false,
  timers: [],
  lastStickNo: null,
  current: null,
  bgLoaded: false,
  bgLoading: false,
  smokeRaf: 0,
  particles: [],
  intensity: 1,
  gateMode: false,
  resumeLanding: false,
};
// Ver1.83：三稱佛號節奏——首句 800ms、句距 1200ms、第三句停留 2000ms 再進開示（總長 5200ms）
const PRAYER_CHANT_FIRST_MS = 800;
const PRAYER_CHANT_STEP_MS = 1200;
const PRAYER_CHANT_DWELL_MS = 2000;

function prayerReducedMotion() {
  return typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// 籤等加權抽籤：中籤 50% / 上籤 35% / 上上籤 15%，同籤等內隨機，不連續重複
function drawPrayerStick() {
  const sticks = fortuneSticks();
  if (!sticks.length) return null;
  const byGrade = {};
  for (const s of sticks) {
    if (!byGrade[s.grade]) byGrade[s.grade] = [];
    byGrade[s.grade].push(s);
  }
  let r = Math.random();
  let grade = PRAYER_GRADE_WEIGHTS[PRAYER_GRADE_WEIGHTS.length - 1].grade;
  for (const gw of PRAYER_GRADE_WEIGHTS) {
    if (r < gw.weight) { grade = gw.grade; break; }
    r -= gw.weight;
  }
  let pool = byGrade[grade] && byGrade[grade].length ? byGrade[grade] : sticks;
  let pick = pool[Math.floor(Math.random() * pool.length)];
  let guard = 0;
  while (pick && pick.stick_no === prayerState.lastStickNo && pool.length > 1 && guard < 8) {
    pick = pool[Math.floor(Math.random() * pool.length)];
    guard += 1;
  }
  if (pick) prayerState.lastStickNo = pick.stick_no;
  return pick;
}

function prayerLater(fn, ms) {
  prayerState.timers.push(setTimeout(fn, ms));
}

function clearPrayerTimers() {
  for (const t of prayerState.timers) {
    clearTimeout(t);
    clearInterval(t);
  }
  prayerState.timers = [];
}

async function loadPrayerBg() {
  if (prayerState.bgLoaded || prayerState.bgLoading) return;
  const img = homeEl("prayerBg");
  const view = homeEl("prayerView");
  if (!img) return;
  prayerState.bgLoading = true;
  // Ver1.83 修復：舊版 fetch 失敗（CDN 傳播期 404 等）會落到未推送的 jpg 退回路徑，
  // 且無條件標記 bgLoaded，整場黑屏且永不重試。新版：最多 3 次重試（遞增退避＋換快取參數）、
  // b64 解碼為 Blob URL、img onload 且 naturalWidth>0 才算載入成功；成功前顯示微光佔位。
  const markReady = () => {
    prayerState.bgLoaded = true;
    prayerState.bgLoading = false;
    if (view) view.classList.add("prayer-bg-ready");
    img.style.opacity = "0.92"; // Ver2.09：佛像就緒淡入（首屏深色底，無骨架佔位）
  };
  const waitImg = (src) => new Promise((resolve) => {
    const done = (ok) => { img.onload = null; img.onerror = null; resolve(ok); };
    img.onload = () => {
      // Ver1.83：onload 後再等 decode() 完成，避免「已載入但未解碼」的黑屏競態
      if (typeof img.decode === "function") {
        img.decode().then(() => done(img.naturalWidth > 0), () => done(img.naturalWidth > 0));
      } else {
        done(img.naturalWidth > 0);
      }
    };
    img.onerror = () => done(false);
    img.src = src;
  });
  // Ver2.09：首屏 inline script 已設佛像 src 時接續等待其載入，不重抓、不重設 src（避免閃爍）；載入失敗才進重試迴圈
  if (typeof window !== "undefined" && window.__prayerBgInlineSet) {
    if (img.complete && img.naturalWidth > 0) { markReady(); return; }
    const inlineOk = await new Promise((resolve) => {
      const done = (ok) => { img.onload = null; img.onerror = null; resolve(ok); };
      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().then(() => done(img.naturalWidth > 0), () => done(img.naturalWidth > 0));
        } else {
          done(img.naturalWidth > 0);
        }
      };
      img.onerror = () => done(false);
      if (img.complete) done(img.naturalWidth > 0);
    });
    if (inlineOk) { markReady(); return; }
    window.__prayerBgInlineSet = false;
  }
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const bust = attempt > 1 ? `&r=${attempt}` : "";
      // Ver2.09：首輪先接續 index.html 首屏已啟動的佛像抓取（__prayerBgTextPromise），佛像更快就緒、接手無空窗
      let preText = "";
      if (attempt === 1 && typeof window !== "undefined" && window.__prayerBgTextPromise) {
        try { preText = await window.__prayerBgTextPromise; } catch (e) { preText = ""; }
        window.__prayerBgTextPromise = null;
      }
      const res = preText ? null : await fetch(`./assets/buddha-prayer.b64.txt?v=${encodeURIComponent(APP_VERSION)}${bust}`, { cache: "no-cache" });
      if (preText || (res && res.ok)) {
        const b64 = (preText || (await res.text())).trim();
        if (b64) {
          let src = `data:image/jpeg;base64,${b64}`;
          try {
            const bin = atob(b64);
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
            src = URL.createObjectURL(new Blob([bytes], { type: "image/jpeg" }));
          } catch (e) { /* Blob 不可用時用 data URI */ }
          // Ver2.10：載入成功寫入 localStorage 佛像快取，下次進站首幀直接呈現（head script 同步讀取）
          try { localStorage.setItem("buddhasutra_prayer_bg_v1", `data:image/jpeg;base64,${b64.replace(/\s+/g, "")}`); } catch (e) {}
          if (await waitImg(src)) { markReady(); return; }
        }
      }
    } catch (e) { /* 進下一輪重試 */ }
    if (attempt < 3) await new Promise((r) => setTimeout(r, 600 * attempt));
  }
  prayerState.bgLoading = false; // 三次皆失敗：不標記完成，下次開啟祈請再試
}

function prayerIdleHtml() {
  return `<div class="prayer-idle-text">放下萬緣，靜心片刻。<br>心中默念你的困惑，祈請佛陀開示一句。</div>` +
    `<div class="prayer-idle-sub">誠 心 所 感 · 句 句 是 藥</div>`;
}

function renderPrayerIdle() {
  const c = homeEl("prayerContent");
  if (c) c.innerHTML = prayerIdleHtml();
  const bg = homeEl("prayerBg");
  // Ver2.09：佛像未就緒前維持透明（深色底），就緒後由 markReady/首屏 onload 淡入至 0.92
  if (bg) bg.style.opacity = (prayerState.bgLoaded || (typeof window !== "undefined" && window.__prayerBgInlineReady)) ? "0.92" : "0";
  prayerState.intensity = 1;
  const go = homeEl("prayerGoBtn");
  if (go) { const lbl = go.querySelector(".prayer-btn-label"); if (lbl) lbl.textContent = "合掌祈請"; go.disabled = false; }
  const keep = homeEl("prayerKeepBtn");
  if (keep) keep.style.display = "none";
  prayerState.busy = false;
}

// Ver2.09：init 接管首屏正式祈請畫面——標記已接手並解除 watchdog；略過偏好/init 前已點出口者隱藏畫面直入（正式畫面本身不移除，站內再進祈請照常開啟）
function dismissPrayerEntryScreen() {
  try {
    if (typeof window !== "undefined") {
      window.__prayerEntryTakenOver = true;
      if (window.__prayerEntryWatchdog) {
        clearTimeout(window.__prayerEntryWatchdog);
        window.__prayerEntryWatchdog = null;
      }
    }
    const view = homeEl("prayerView");
    if (view && !prayerState.open) view.style.display = "none";
  } catch (e) { /* 忽略 */ }
}

function openPrayer(gateMode = false) {
  const view = homeEl("prayerView");
  if (!view) return;
  view.style.display = "block";
  // Ver2.09：正式接管首屏祈請畫面（標記已接手、解除 watchdog）；畫面即首屏所見，無層間切換
  try {
    if (typeof window !== "undefined") {
      window.__prayerEntryTakenOver = true;
      if (window.__prayerEntryWatchdog) {
        clearTimeout(window.__prayerEntryWatchdog);
        window.__prayerEntryWatchdog = null;
      }
    }
  } catch (e) { /* 忽略 */ }
  prayerState.open = true;
  prayerState.gateMode = gateMode;
  // Ver1.88：以今日受持句播種「上一支」，重進祈請頁第一抽不重複剛受持的那一句
  const keptToday = readTodayKeptStick();
  if (keptToday && keptToday.stick_no != null) prayerState.lastStickNo = keptToday.stick_no;
  // Ver2.07：開站祈請模式以一鍵「直接讀經」取代返回鈕；有續讀落點（上次經/卷/句已載入）→「直接續讀」直達該經，不丟失落點；無落點→首頁
  const closeBtn = homeEl("prayerCloseBtn");
  if (closeBtn) closeBtn.style.display = gateMode ? "none" : "";
  const skipBtn = homeEl("prayerSkipBtn");
  if (skipBtn) {
    skipBtn.style.display = gateMode ? "" : "none";
    // Ver2.10：文案由 html.prayer-has-resume 雙標籤定版（head script 首幀已定），init 後以實際續讀落點校正類別，不重寫 textContent（避免首幀變字）
    try {
      document.documentElement.classList.toggle("prayer-has-resume", Boolean(prayerState.resumeLanding));
    } catch (e) { /* 忽略 */ }
  }
  const skipForeverBtn = homeEl("prayerSkipForeverBtn");
  if (skipForeverBtn) skipForeverBtn.style.display = gateMode ? "" : "none";
  loadPrayerBg();
  renderPrayerIdle();
  startPrayerSmoke();
  // Ver2.308：慢載入時首屏先按的合掌祈請排隊至此（資料已載入）自動執行
  try {
    if (typeof window !== "undefined" && window.__prayerGoPending) {
      window.__prayerGoPending = false;
      runPrayerRitual();
    }
  } catch (e) { /* 忽略 */ }
}

function finishPrayerGate() {
  // Ver2.308：標記已離開祈請，避免 init 後段又把祈請畫面重新打開（看似卡住/跳回）
  try { if (typeof window !== "undefined") window.__prayerEntryDismissed = true; } catch (e) {}
  markPrayerGateDone();
  prayerState.gateMode = false;
  closePrayer();
  // Ver2.09（使用者 2026-12-17 20:02 澄清）：「直接續讀／直接讀經」一律進首頁，
  // 有續讀紀錄者由首頁續讀卡接續上次落點（不直達讀經畫面）。
  showHome();
}

function closePrayer() {
  const view = homeEl("prayerView");
  if (view) view.style.display = "none";
  prayerState.open = false;
  clearPrayerTimers();
  stopPrayerSmoke();
  prayerState.busy = false;
}

function runPrayerRitual() {
  if (prayerState.busy) return;
  // Ver1.88：每次祈請都加權隨機抽（中 50%/上 35%/上上 15%、不連續重複上一支）；今日一句僅供首頁框1 顯示
  const stick = drawPrayerStick();
  const content = homeEl("prayerContent");
  const go = homeEl("prayerGoBtn");
  const keep = homeEl("prayerKeepBtn");
  if (!content || !go) return;
  if (!stick) {
    content.innerHTML = `<div class="prayer-idle-text">籤池載入中，請稍候再祈請。</div>`;
    go.disabled = false;
    const lbl0 = go.querySelector(".prayer-btn-label");
    if (lbl0) lbl0.textContent = "合掌祈請";
    return;
  }
  prayerState.busy = true;
  prayerState.current = stick;
  clearPrayerTimers();
  go.disabled = true;
  if (keep) keep.style.display = "none";
  const bg = homeEl("prayerBg");
  if (bg) bg.style.opacity = "1";
  prayerState.intensity = 1.8;
  const reduced = prayerReducedMotion();
  const showCard = () => {
    prayerState.intensity = 1.2;
    content.innerHTML =
      `<div class="prayer-card">` +
      `<div class="prayer-card-head">佛 陀 開 示 · 《${buildDisplayGlyphHtml(stick.sutra_name)}》</div>` +
      `<div class="prayer-verse" id="prayerVerse"></div>` +
      `<div class="prayer-gloss" id="prayerGloss"></div>` +
      `<div class="prayer-ded" id="prayerDed">願此一句，解你今日之惑；願你依教奉行，早證菩提。</div>` +
      `</div>`;
    const verse = homeEl("prayerVerse");
    if (verse) verse.addEventListener("click", (event) => {
      const seg = fortuneSegmentFromEvent(event);
      if (seg) { closePrayer(); openSutraFromHome(stick.sutra_id, seg.fascicle, seg.sentenceId); }
    });
    const gloss = homeEl("prayerGloss");
    const ded = homeEl("prayerDed");
     const finish = () => {
if (verse) verse.innerHTML = fortuneVerseHtml(stick);
if (gloss) { gloss.innerHTML = buildDisplayGlyphHtml(stick.hint); gloss.style.opacity = "1"; }
      prayerLater(() => {
        if (ded) ded.style.opacity = "1";
        go.textContent = "再祈請一句";
        go.disabled = false;
        prayerState.busy = false;
        if (keep) {
          keep.style.display = "";
          keep.disabled = false;
          keep.textContent = "受持此句";
        }
      }, reduced ? 0 : 900);
    };
    if (reduced || !verse) {
      if (verse) verse.innerHTML = fortuneVerseHtml(stick);
      finish();
      return;
    }
    const chars = Array.from(normalizeDisplayGlyphs(displayFortuneText(stick)));
    let n = 0;
    const iv = setInterval(() => {
      n += 1;
      verse.textContent = chars.slice(0, n).join("");
      if (n >= chars.length) {
        clearInterval(iv);
        finish();
      }
    }, 90);
    prayerState.timers.push(iv);
  };
  if (reduced) {
    showCard();
    return;
  }
  content.innerHTML = `<div class="prayer-chant" id="prayerChant"></div>`;
  const chant = homeEl("prayerChant");
  const lines = ["南無本師釋迦牟尼佛", "南無本師釋迦牟尼佛", "南無本師釋迦牟尼佛"];
  lines.forEach((line, i) => {
    prayerLater(() => {
      if (!chant) return;
      const d = document.createElement("div");
      d.className = "prayer-chant-line";
      d.textContent = line;
      chant.appendChild(d);
    }, PRAYER_CHANT_FIRST_MS + i * PRAYER_CHANT_STEP_MS);
  });
  prayerLater(showCard, PRAYER_CHANT_FIRST_MS + 2 * PRAYER_CHANT_STEP_MS + PRAYER_CHANT_DWELL_MS);
}

// ---------- 祈請淡煙（canvas 粒子，畫面下方緩升的氛圍薄煙） ----------
function prayerSmokeLayout() {
  const cv = homeEl("prayerSmoke");
  if (!cv) return null;
  const rect = cv.getBoundingClientRect();
  const w = Math.max(200, Math.round(rect.width));
  const h = Math.max(200, Math.round(rect.height));
  if (cv.width !== w || cv.height !== h) {
    cv.width = w;
    cv.height = h;
  }
  return { w, h };
}

function startPrayerSmoke() {
  stopPrayerSmoke();
  if (prayerReducedMotion()) return;
  const cv = homeEl("prayerSmoke");
  if (!cv || typeof cv.getContext !== "function") return;
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  prayerSmokeLayout();
  const tick = () => {
    if (!prayerState.open) return;
    const size = prayerSmokeLayout();
    if (!size) return;
    const { w, h } = size;
    ctx.clearRect(0, 0, w, h);
    const want = Math.floor(16 * prayerState.intensity);
    if (prayerState.particles.length < want && Math.random() < 0.5) {
      prayerState.particles.push({
        x: w * (0.25 + Math.random() * 0.5),
        y: h + 6,
        r: 6 + Math.random() * 8,
        vy: -(0.25 + Math.random() * 0.3),
        phase: Math.random() * Math.PI * 2,
        life: 0,
        max: 420 + Math.random() * 240,
        drift: (Math.random() - 0.5) * 0.12,
      });
    }
    for (let i = prayerState.particles.length - 1; i >= 0; i--) {
      const p = prayerState.particles[i];
      p.life += 1;
      const t = p.life / p.max;
      if (t >= 1) {
        prayerState.particles.splice(i, 1);
        continue;
      }
      p.y += p.vy;
      p.phase += 0.008;
      p.x += Math.sin(p.phase) * 0.4 + p.drift;
      p.r += 0.05;
      const a = Math.sin(Math.PI * Math.min(1, t * 1.2)) * 0.1;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
      g.addColorStop(0, `rgba(238,233,222,${a})`);
      g.addColorStop(1, "rgba(238,233,222,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
    prayerState.smokeRaf = requestAnimationFrame(tick);
  };
  prayerState.smokeRaf = requestAnimationFrame(tick);
}

function stopPrayerSmoke() {
  if (prayerState.smokeRaf) cancelAnimationFrame(prayerState.smokeRaf);
  prayerState.smokeRaf = 0;
  prayerState.particles = [];
  const cv = homeEl("prayerSmoke");
  if (cv && typeof cv.getContext === "function") {
    const ctx = cv.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, cv.width, cv.height);
  }
}

function translatedSutraIds() {
  return new Set(Object.keys(homeState.builtinStats?.by_sutra || {}));
}

function homeSutraDisplayName(sutraId) {
  const card = (homeState.homeData?.sutras || []).find((s) => s.sutra_id === sutraId);
  if (card) return card.name;
  const meta = findCatalogSutraMeta(sutraId);
  return meta?.title || sutraId;
}

// Ver2.195：雲端選讀入閣記錄（點選雲端經典即加入藏經閣；未譯書脊與已譯預備經典區分）
const CANON_SELECTED_KEY = "buddhasutra_canon_selected";
function readCanonSelected() {
  try { const v = JSON.parse(localStorage.getItem(CANON_SELECTED_KEY) || "[]"); return Array.isArray(v) ? v.filter((x) => x && x.sutra_id) : []; } catch { return []; }
}
function addCanonSelected(sutraId, title) {
  try {
    const list = readCanonSelected().filter((x) => x.sutra_id !== sutraId);
    list.push({ sutra_id: sutraId, title: title || sutraId });
    localStorage.setItem(CANON_SELECTED_KEY, JSON.stringify(list));
  } catch {}
}
function removeCanonSelected(sutraId) {
  try { localStorage.setItem(CANON_SELECTED_KEY, JSON.stringify(readCanonSelected().filter((x) => x.sutra_id !== sutraId))); } catch {}
}

function renderHome() {
  const data = homeState.homeData;
  const stats = homeState.builtinStats;
  // Ver1.87：框1 以原本每日一句風格顯示——今日尚未受持顯示今日一句，受持後顯示今日受持句（隔日重置）
  const kept = readTodayKeptStick();
  const frame1 = kept || prayerTodayStick();
  const frame1Label = homeEl("homeFrame1Label");
  if (frame1Label) frame1Label.textContent = kept ? "今日受持" : "今日一句";
  const dq = homeEl("homeDailyQuote");
  if (dq) {
    if (frame1) {
       dq.innerHTML = fortuneVerseHtml(frame1, !!kept);
 homeEl("homeDailyPlain").innerHTML = buildDisplayGlyphHtml(frame1.hint || "");
 homeEl("homeDailySrc").textContent = `《${normalizeDisplayGlyphs(frame1.sutra_name)}》・點經句進該經閱讀`;
    } else {
      dq.textContent = "每日一句載入中…";
      homeEl("homeDailyPlain").textContent = "";
      homeEl("homeDailySrc").textContent = "";
    }
  }
  // 三步導覽 / 繼續閱讀卡（二擇一）：導引僅第一次顯示（使用者 2026-12-16 19:08 拍板維持）
  // Ver2.309：非首次不應出現——舊邏輯只看有無閱讀進度，進度被清/換儲存環境就誤判首次。
  // 改：進站當下已有任何使用痕跡（head 快照）或看過提示或有進度，皆不顯示；真首次顯示一次即記住。
  const rec = readLastRead();
  const guideCard = homeEl("homeGuideCard");
  const resumeCard = homeEl("homeResumeCard");
  // 同頁只判定一次：renderHome 會重跑，若每次重讀 seen 旗標，真首次提示會被自己寫的旗標藏掉
  if (typeof window !== "undefined" && window.__homeGuideDecision === undefined) {
    const guideSeen = safeLocalGet("buddhasutra_home_guide_seen") === "1";
    window.__homeGuideDecision = !rec && !guideSeen && window.__buddhaVeteranAtLoad !== true;
  }
  const showGuide = typeof window !== "undefined" ? window.__homeGuideDecision === true && !rec : false;
  if (guideCard) guideCard.style.display = showGuide ? "block" : "none";
  safeLocalSet("buddhasutra_home_guide_seen", "1");
  if (resumeCard) {
    // 藏經閣常駐：已譯佛經為預備經典，人人一開就有；繼續閱讀條僅有進度時顯示
    resumeCard.style.display = "grid"; // Ver2.202 三風格共用格線排版，勿用 flex 蓋掉（原始風格無強制格線會崩）
    const shelfSub = homeEl("canonShelfSub");
    if (shelfSub) shelfSub.textContent = `${stats?.sutra_count || (data?.sutras || []).length || 0}部已譯`;
    const cloudBtn = homeEl("canonCloudBtn");
    if (cloudBtn && !cloudBtn.dataset.bound) {
      cloudBtn.dataset.bound = "1";
      cloudBtn.addEventListener("click", () => homeEl("homeCatalogTitle")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
    const panel = homeEl("homeResumePanel");
    if (panel) panel.style.display = rec ? "" : "none"; // Ver2.214 勿用 inline block 蓋掉格線（接著讀會被擠中間）
    if (rec) {
      const pct = rec.sentence_total > 0 ? Math.round(((rec.sentence_index || 0) / rec.sentence_total) * 100) : 0;
      const card = (data?.sutras || []).find((c) => c.sutra_id === rec.sutra_id);
      const name = homeSutraDisplayName(rec.sutra_id);
      const nameEl = homeEl("homeResumeName"); if (nameEl) nameEl.innerHTML = `《${buildDisplayGlyphHtml(name)}》`;
      const where = homeEl("homeResumeWhere");
      if (where) where.textContent = `卷${rec.fascicle}` + (rec.sentence_index ? `・第 ${rec.sentence_index} 句` : "");
      const pctEl = homeEl("homeResumePct"); if (pctEl) pctEl.textContent = rec.sentence_total ? `已讀 ${pct}%` : "";
      const fill = homeEl("homeResumeBarFill"); if (fill) fill.style.width = pct + "%";
      const book = homeEl("homeResumeBook"); if (book) book.textContent = name;
      const tr = homeEl("homeResumeTranslator"); if (tr) tr.textContent = card?.translator || "";
      const quote = homeEl("homeResumeQuote");
      const setQuote = (t) => { if (quote) quote.textContent = t ? [...t].slice(0, 42).join("") + ([...t].length > 42 ? "…" : "") : ""; };
      setQuote(rec.sentence_text || "");
      if (!rec.sentence_text && typeof fetch === "function") {
        fetch(`./data/bundles/${rec.sutra_id}_${rec.fascicle}.json?v=${encodeURIComponent(typeof APP_VERSION === "string" ? APP_VERSION : "")}`, { cache: "no-cache" })
          .then((r) => (r.ok ? r.json() : null))
          .then((b) => {
            for (const para of b?.sutra?.paragraphs || []) for (const sen of para.sentences || []) {
              if (sen.sentence_id === rec.sentence_id) { setQuote(sen.source_text || ""); return; }
            }
          }).catch(() => {});
      }
    }
    const spines = homeEl("canonSpines");
    if (spines) {
      spines.innerHTML = "";
      const translatedIds = new Set((data?.sutras || []).map((c) => c.sutra_id));
      const makeSpine = (sutraId, name, fascicle, untranslated, divisionName) => {
        const spine = document.createElement("button");
        spine.type = "button";
        spine.className = "canon-spine" + (untranslated ? " canon-spine-untranslated" : "") + (rec && sutraId === rec.sutra_id ? " canon-spine-current" : "");
        // Ver2.195：一律一排經名置中；未譯只用淡色＋小圓點標記（CSS ::after），不再兩排字
        const nameLen = [...name].length;
        spine.classList.add(nameLen <= 3 ? "canon-spine-len-s" : nameLen <= 5 ? "canon-spine-len-m" : nameLen <= 8 ? "canon-spine-len-l" : nameLen <= 11 ? "canon-spine-len-xl" : "canon-spine-len-xxl"); // Ver2.245 書名字數分級（只雲包版 CSS 使用）
        const spineFs = nameLen <= 5 ? 15 : nameLen <= 8 ? 12.5 : nameLen <= 11 ? 10.5 : 9;
        // Ver2.234 燙金線條層：法輪與雙金線用 SVG 向量勾線（金色漸層描邊），不用字體符號
        const wheel = `<svg class="canon-spine-wheel" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="gw${sutraId}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e3a1"/><stop offset=".55" stop-color="#d9ab4e"/><stop offset="1" stop-color="#a97a2e"/></linearGradient></defs><g fill="none" stroke="url(#gw${sutraId})" stroke-width="1.7"><circle cx="20" cy="20" r="14.5"/><circle cx="20" cy="20" r="11.8" stroke-width=".8"/><circle cx="20" cy="20" r="4.2"/><path d="M20 5.5v10.3M20 24.2v10.3M5.5 20h10.3M24.2 20h10.3M9.7 9.7l7.3 7.3M23 23l7.3 7.3M30.3 9.7L23 17M17 23l-7.3 7.3"/></g><g fill="#e9c877"><circle cx="20" cy="20" r="1.8"/><circle cx="20" cy="5.5" r="1.6"/><circle cx="20" cy="34.5" r="1.6"/><circle cx="5.5" cy="20" r="1.6"/><circle cx="34.5" cy="20" r="1.6"/><circle cx="9.7" cy="9.7" r="1.4"/><circle cx="30.3" cy="9.7" r="1.4"/><circle cx="9.7" cy="30.3" r="1.4"/><circle cx="30.3" cy="30.3" r="1.4"/></g></svg>`;
        // Ver2.269 書脊下方 SVG 去掉上兩排只留最下菱紋一排；Ver2.248 雲包版經書 SVG 勾線優雅化：雙線內框＋四角雲紋卷草＋上下燙金紋線菱紋＋法輪雲紋襯托（只雲包版 CSS 顯示）
        const ornament = `<svg class="canon-spine-ornament" viewBox="0 0 40 160" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#e9c877" stroke-width=".7"><rect x="2.2" y="2.2" width="35.6" height="155.6" rx="1.6" opacity=".85"/><rect x="4" y="4" width="32" height="152" rx="1.2" stroke-width=".4" opacity=".55"/><path d="M6 12h28M6 15h28M6 145h28M6 148h28" stroke-width=".8"/><path d="M20 9.2l2.6 2.6L20 14.4l-2.6-2.6zM20 145.6l2.6 2.6L20 150.8l-2.6-2.6z" fill="#e9c877" stroke="none" opacity=".9"/><path d="M6 20c3-3 7-3 8 0-3 1-5 0-5-2M34 20c-3-3-7-3-8 0 3 1 5 0 5-2" stroke-width=".6" opacity=".8"/></g></svg>`;
        spine.innerHTML = `${ornament}${wheel}<span class="canon-spine-rule canon-spine-rule-top"></span><span class="canon-spine-name" style="font-size:${spineFs}px">${buildDisplayGlyphHtml(name)}</span><span class="canon-spine-rule canon-spine-rule-bottom"></span>`;
        spine.dataset.division = divisionName || "";
        spine.title = untranslated ? `《${name}》雲端選讀已入庫未譯，點入可自譯` : `翻開《${name}》`;
        spine.addEventListener("click", () => {
          if (spines.dataset.dragged === "1") return;
          openSutraFromHome(sutraId, fascicle || 1);
        });
        spines.appendChild(spine);
      };
      // Ver2.195 固定經序：依大藏經部別分類排序、部內依經號（目錄順序），
      // 與雲端大藏經目錄同一套分類；雲端選讀已入庫未譯（含四十華嚴）也依部別歸位，不另排最後
      const divRank = new Map();
      (state.catalog?.divisions || []).forEach((div, di) => {
        (div.sutras || []).forEach((s, si) => divRank.set(s.sutra_id, [di, si, div.name]));
      });
      const items = new Map();
      for (const card of data?.sutras || []) items.set(card.sutra_id, { name: card.name, fascicle: card.default_fascicle || 1, untranslated: false });
      // 雲端選讀已入庫未譯：本機選讀記錄＋目錄已入庫未譯，合併去重
      for (const x of readCanonSelected()) if (!translatedIds.has(x.sutra_id)) items.set(x.sutra_id, { name: normalizeDisplayGlyphs(x.title), fascicle: 1, untranslated: true });
      for (const div of state.catalog?.divisions || []) for (const s of div.sutras || []) {
        if (!translatedIds.has(s.sutra_id) && isSutraInStock(s)) items.set(s.sutra_id, { name: normalizeDisplayGlyphs(s.title), fascicle: 1, untranslated: true });
      }
      const rank = (sid) => divRank.get(sid) || [Number.MAX_SAFE_INTEGER, 0];
      // Ver2.232 退回單層藏經閣（使用者 2026-12-30：要的是精緻、不是雙層），固定經序不變
      for (const [sid, it] of [...items.entries()].sort((a, b) => rank(a[0])[0] - rank(b[0])[0] || rank(a[0])[1] - rank(b[0])[1])) {
        makeSpine(sid, it.name, it.fascicle, it.untranslated, rank(sid)[2] || "");
      }
      if (!spines.dataset.arrowBound) {
        spines.dataset.arrowBound = "1";
        const slide = (dir) => spines.scrollBy({ left: dir * Math.max(160, spines.clientWidth * 0.7), behavior: "smooth" });
        homeEl("canonShelfPrev")?.addEventListener("click", () => slide(-1));
        homeEl("canonShelfNext")?.addEventListener("click", () => slide(1));
      }
      if (!spines.dataset.dragBound) {
        spines.dataset.dragBound = "1";
        let downX = 0, startLeft = 0, dragging = false;
        spines.addEventListener("pointerdown", (e) => {
          if (e.pointerType !== "mouse") return;
          dragging = true; downX = e.clientX; startLeft = spines.scrollLeft; spines.dataset.dragged = "";
        });
        spines.addEventListener("pointermove", (e) => {
          if (!dragging) return;
          const dx = e.clientX - downX;
          if (Math.abs(dx) > 6) spines.dataset.dragged = "1";
          spines.scrollLeft = startLeft - dx;
        });
        const endDrag = () => { dragging = false; setTimeout(() => { spines.dataset.dragged = ""; }, 80); };
        spines.addEventListener("pointerup", endDrag);
        spines.addEventListener("pointercancel", endDrag);
        spines.addEventListener("pointerleave", endDrag);
      }
      // Ver2.297 中間那部經上方標示部別（使用者 2026-12-31「先只對中間那一部經標示」，
      // 如金剛經上方標「般若部」）：取書架可視區中心最近的書脊，標籤跟著滑動更新
      const divLabel = homeEl("canonDivisionLabel");
      const updateDivisionLabel = () => {
        if (!divLabel) return;
        const wrap = spines.parentElement;
        const sr = spines.getBoundingClientRect();
        const cx = sr.left + sr.width / 2;
        let best = null, bestScore = Infinity;
        for (const el of spines.children) {
          const r = el.getBoundingClientRect();
          if (r.right < sr.left || r.left > sr.right) continue;
          const score = Math.abs(r.left + r.width / 2 - cx) + Math.max(0, r.top - sr.top) * 0.01;
          if (score < bestScore) { bestScore = score; best = { el, r }; }
        }
        if (!best || !best.el.dataset.division) { divLabel.style.opacity = "0"; return; }
        const wr = wrap.getBoundingClientRect();
        divLabel.textContent = best.el.dataset.division;
        divLabel.style.opacity = "1";
        const lw = divLabel.offsetWidth || 56;
        const x = Math.min(Math.max(best.r.left + best.r.width / 2 - wr.left, lw / 2 + 4), wr.width - lw / 2 - 4);
        divLabel.style.left = x + "px";
        divLabel.style.top = Math.max(2, best.r.top - wr.top - (divLabel.offsetHeight || 24) - 7) + "px";
      };
      if (!spines.dataset.divLabelBound) {
        spines.dataset.divLabelBound = "1";
        let ticking = false;
        const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; updateDivisionLabel(); }); } };
        spines.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
      }
      const current = spines.querySelector(".canon-spine-current");
      if (current) current.scrollIntoView({ block: "nearest", inline: "center" });
      requestAnimationFrame(updateDivisionLabel);
      setTimeout(updateDivisionLabel, 350);
    }
  }
  const greet = homeEl("homeGreeting");
  if (greet) { const h = new Date().getHours(); greet.textContent = (h < 11 ? "晨安" : h < 18 ? "午安" : "晚安") + "，願你心靜如水"; }
  const lunar = homeEl("homeLunar");
  if (lunar) { try { lunar.textContent = new Intl.DateTimeFormat("zh-TW-u-ca-chinese", { year: "numeric", month: "long", day: "numeric", weekday: "long" }).format(new Date()); } catch { lunar.textContent = ""; } }
  const ogrid = homeEl("homeOriginalGrid");
  if (ogrid) {
    const bySutra = stats?.by_sutra || {};
    const totalSent = Object.values(bySutra).reduce((n, x) => n + (x.translations || 0), 0);
    const ot = homeEl("homeOriginalTitle");
    if (ot) ot.textContent = `已譯經典（${(data?.sutras || []).length} 部・${totalSent.toLocaleString("zh-Hant")} 句）`;
    ogrid.innerHTML = "";
    for (const card of data?.sutras || []) {
      const st = bySutra[card.sutra_id] || {};
      const el = document.createElement("button"); el.type = "button";
      el.className = "home-original-card";
      // Ver2.300 分類標籤依主題（觀音／淨土／地藏等），不分新手進階（使用者 2026-12-31 指定）
      el.innerHTML = `<span class="home-original-name">${buildDisplayGlyphHtml(card.name)}</span><span class="home-original-meta">${buildDisplayGlyphHtml(card.translator || "")}・${(st.fascicles || []).length || 1} 卷・${(st.translations || 0).toLocaleString("zh-Hant")} 句</span><span class="home-original-intro">${buildDisplayGlyphHtml(card.intro || "")}</span>` + (card.category ? `<span class="home-original-tag">${buildDisplayGlyphHtml(card.category)}</span>` : "");
      el.addEventListener("click", () => openSutraFromHome(card.sutra_id, card.default_fascicle || 1));
      ogrid.appendChild(el);
    }
  }
  const grid = homeEl("homeTranslatedGrid");
  if (grid) {
    grid.innerHTML = "";
    (data?.sutras || []).slice(0, 2).forEach((card, i) => {
      const el = document.createElement("button"); el.type = "button";
      el.className = "home-translated-card " + (i ? "art-b" : "art-a");
      el.innerHTML = `<span class="home-translated-art"></span><span class="home-translated-name">${buildDisplayGlyphHtml(card.name)}</span><span class="home-translated-intro">${buildDisplayGlyphHtml(card.intro || "")}</span><span class="home-translated-meta">已譯・${buildDisplayGlyphHtml(card.translator || "")}</span>`;
      el.addEventListener("click", () => openSutraFromHome(card.sutra_id, card.default_fascicle || 1));
      grid.appendChild(el);
    });
  }
  renderHomeCatalog();
}

function renderHomeCatalog() {
  const catTitle = homeEl("homeCatalogTitle");
  const chipsWrap = homeEl("homeCatalogChips");
  const rowsWrap = homeEl("homeCatalogRows");
  if (!chipsWrap || !rowsWrap) return;
  const divisions = state.catalog?.divisions || [];
  const total = divisions.reduce((n, d) => n + (d.sutras?.length || 0), 0);
  if (catTitle) catTitle.textContent = `雲端大藏經目錄（${divisions.length} 部・${total.toLocaleString("zh-Hant")} 部經）`;
  // 部別 chips
  chipsWrap.innerHTML = "";
  const chipNames = ["全部", ...divisions.map((d) => d.name)];
  for (const name of chipNames) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "home-chip" + (homeState.catalogDiv === name ? " on" : "");
    chip.textContent = name;
    chip.addEventListener("click", () => {
      homeState.catalogDiv = name;
      renderHomeCatalog();
    });
    chipsWrap.appendChild(chip);
  }
  // 經目清單
  const q = (homeEl("homeCatalogSearch")?.value || "").trim().toLowerCase();
  const translated = translatedSutraIds();
  const matches = [];
  for (const div of divisions) {
    if (homeState.catalogDiv !== "全部" && div.name !== homeState.catalogDiv) continue;
    for (const s of div.sutras || []) {
      if (q && !(s.title || "").toLowerCase().includes(q) && !normalizeDisplayGlyphs(s.title || "").toLowerCase().includes(normalizeDisplayGlyphs(q)) && !(s.sutra_id || "").toLowerCase().includes(q)) continue;
      matches.push(s);
    }
  }
  rowsWrap.innerHTML = "";
  const CAP = 30;
  for (const s of matches.slice(0, CAP)) {
    const statusInfo = sutraStatusInfo(s, translated);
    const isTranslated = statusInfo.translated;
    const row = document.createElement("button");
    row.type = "button";
    row.className = "home-catalog-row";
    row.innerHTML =
       `<span><span class="home-catalog-name">${buildDisplayGlyphHtml(s.title)}</span>` +
 `<div class="home-catalog-meta">${escapeHtml(s.sutra_id)}・${buildDisplayGlyphHtml(s.translator || "")}・${s.fascicle_count || 1} 卷</div></span>` +
      `<span class="home-tag ${statusInfo.tagClass}">${statusInfo.text}</span>`;
    row.addEventListener("click", () => {
      if (!isTranslated) addCanonSelected(s.sutra_id, normalizeDisplayGlyphs(s.title));
      openSutraFromHome(s.sutra_id, 1);
      if (!isTranslated) {
        showCbetaToast(`《${normalizeDisplayGlyphs(s.title)}》尚未翻譯，正在載入 CBETA 雲端原文；可用自己的 API 金鑰逐句譯經（見進階功能說明）。`, 6);
      }
    });
    rowsWrap.appendChild(row);
  }
  if (!matches.length) {
    rowsWrap.innerHTML = `<div class="home-hint">查無符合的經，請換個關鍵字或部別。</div>`;
  } else if (matches.length > CAP) {
    const note = document.createElement("div");
    note.className = "home-hint";
    note.textContent = `共 ${matches.length.toLocaleString("zh-Hant")} 部，顯示前 ${CAP} 部；請用搜尋縮小範圍，或開啟完整目錄。`;
    rowsWrap.appendChild(note);
  }
}

function openSutraFromHome(sutraId, fascicle, sentenceId = null) {
  showReader();
  loadFascicle(sutraId, fascicle, sentenceId);
}

function openFullCatalogFromHome() {
  // Ver2.18：目錄抽屜純覆蓋層開啟，不得切換底層 view（首頁開目錄底層保持首頁與捲動位置）
  toggleMobileDrawer(true);
  if (!isMobileViewport() && els.searchInput) {
    els.searchInput.focus();
  }
}

// ---------- 讀經畫面首次引導 ----------
// Ver2.04：手機版引導指向修復——文案依版面分流（手機譯文在下方「AI 翻譯」分頁、
// 註疏在「註疏」分頁，非桌面右側面板）；第 2 步手機先切到譯文分頁再高亮譯文區
// （原目標在經文分頁下被 display:none，高亮不可見）；第 4 步先確保示範句已選中
// 使「從此句朗讀」按鈕出現，並把引導卡抬高避開底部快捷列（原卡片蓋住按鈕）。
// Ver2.05：第 3 步比照第 2 步——手機先切到註疏分頁再高亮註疏區對齊段落
// （原只高亮「註疏」分頁鈕、未跳出註疏畫面，使用者實測回報）。
function guideTargetVisible(el) {
  if (!el || !el.getBoundingClientRect) return false;
  const r = el.getBoundingClientRect();
  if (!(r.width > 0 && r.height > 0)) return false;
  const cs = window.getComputedStyle ? window.getComputedStyle(el) : null;
  return !cs || (cs.display !== "none" && cs.visibility !== "hidden");
}

function guideFixedBarKind(el) {
  let n = el;
  while (n && n.nodeType === 1) {
    if (n.id === "mobileSentenceBar") return "bar";
    if (n.classList && n.classList.contains("mobile-bottom-nav")) return "nav";
    n = n.parentElement;
  }
  return "";
}

// 引導進行中確保有一句已選中，讓譯文區有內容、「從此句朗讀」按鈕出現。
// 直接設定選取狀態（不走 handleSentenceClick，避免觸發譯經/金鑰導引打斷引導）。
function guideEnsureDemoSentence() {
  if (state.lockedSentenceId || state.activeSentenceId) return;
  const el = document.querySelector(".sentence[data-sentence-id]");
  const sid = el && el.dataset ? el.dataset.sentenceId : null;
  if (!sid) return;
  state.lockedSentenceId = sid;
  state.activeSentenceId = sid;
  mobileUiState.sentenceBarDismissedId = null;
  syncSentenceHighlight();
  renderAnalysisPanel();
  alignCommentaryToSentence(sid);
  updateMobileSentenceBar();
}

const READER_GUIDE_STEPS = [
  {
    title: "第 1 步：點一句經文",
    body: "經文每一句都可以點。試著點亮起來的這一句，右側就會出現譯文。",
    bodyMobile: "經文每一句都可以點。試著點亮起來的這一句，下方「AI 翻譯」就會出現譯文。",
    target: () => {
      const active =
        state.activeSentenceId &&
        document.querySelector(`.sentence[data-sentence-id="${CSS.escape(state.activeSentenceId)}"]`);
      if (active && guideTargetVisible(active)) return active;
      const sentences = document.querySelectorAll(".sentence");
      for (let i = 0; i < sentences.length; i += 1) {
        if (guideTargetVisible(sentences[i])) return sentences[i];
      }
      return active || document.querySelector(".sentence");
    },
  },
  {
    title: "第 2 步：看譯文",
    body: "譯文區在這裡：白話直譯、白話口語化新譯、法義解析、名相註解，往下滑慢慢看。點一下譯文區或按「下一步」繼續。",
    bodyMobile:
      "譯文在下方「AI 翻譯」分頁：白話直譯、白話口語化新譯、法義解析、名相註解。已幫你切到譯文分頁，往下滑慢慢看。點一下譯文區或按「下一步」繼續。",
    onEnter: () => {
      guideEnsureDemoSentence();
      if (isMobileViewport()) setMobileTab("ai");
    },
    target: () => {
      const panelTarget =
        (els.analysisPanel && els.analysisPanel.querySelector(".section-block")) || els.analysisPanel;
      if (guideTargetVisible(panelTarget)) return panelTarget;
      if (isMobileViewport()) return document.querySelector('[data-mobile-tab="ai"]');
      return panelTarget;
    },
  },
  {
    title: "第 3 步：看古大德註疏",
    body: "下方註疏區已自動對齊你選的這一句。點註疏區上方的大師名，可以換其他古大德的註疏來看。點一下註疏區或按「下一步」繼續。",
    bodyMobile:
      "註疏在下方「註疏」分頁：已幫你切到註疏分頁，古大德註疏已自動對齊你選的這一句。點上方大師名，可以換其他古大德的註疏來看。點一下註疏區或按「下一步」繼續。",
    onEnter: () => {
      guideEnsureDemoSentence();
      if (isMobileViewport()) setMobileTab("comm");
    },
    target: () => {
      // Ver2.05：比照第 2 步——先切到註疏分頁再高亮註疏區（對齊段落優先，次選大師切換列）
      const aligned =
        state.commAlignedIdx !== null && els.commFullBody
          ? els.commFullBody.querySelector(`[data-comm-index="${state.commAlignedIdx}"]`)
          : null;
      if (aligned && guideTargetVisible(aligned)) return aligned;
      const panel = document.getElementById("commFullPanel");
      const header = panel ? panel.querySelector(".comm-full-header") : null;
      if (header && guideTargetVisible(header)) return header;
      if (guideTargetVisible(els.masterPickerBtn)) return els.masterPickerBtn;
      if (isMobileViewport()) return document.querySelector('[data-mobile-tab="comm"]');
      return header || els.masterPickerBtn;
    },
  },
  {
    title: "第 4 步：聽朗讀",
    body: "點「從此句朗讀」或「朗讀」，從你選的句子開始唸，不用從頭聽。引導到此完成，之後點右上角說明選單可重看。",
    bodyMobile:
      "點下方快捷列的「從此句朗讀」，從你選的句子開始唸，不用從頭聽。引導到此完成，之後點右上角說明選單可重看。",
    onEnter: () => {
      guideEnsureDemoSentence();
      if (isMobileViewport()) {
        setMobileTab("sutra");
        updateMobileSentenceBar();
      }
    },
    target: () => {
      if (isMobileViewport()) {
        const bar = els.mobileSentenceBar;
        if (bar && bar.style.display !== "none" && els.mobileReadFromBtn) return els.mobileReadFromBtn;
        return els.ttsPlayBtn;
      }
      if (els.readFromSentenceBtn && els.readFromSentenceBtn.style.display !== "none") return els.readFromSentenceBtn;
      return els.ttsPlayBtn;
    },
  },
];

function readerGuideDone() {
  return safeLocalGet(READER_GUIDE_DONE_KEY) === "1";
}

function clearGuideSpots() {
  document.querySelectorAll(".guide-spot").forEach((el) => el.classList.remove("guide-spot"));
}

function hideReaderGuide() {
  guideState.active = false;
  clearGuideSpots();
  const card = homeEl("readerGuide");
  if (card) {
    card.style.display = "none";
    card.style.bottom = "";
  }
}

function finishReaderGuide(markDone) {
  hideReaderGuide();
  guideState.pendingStart = false;
  if (markDone) safeLocalSet(READER_GUIDE_DONE_KEY, "1");
  // Ver1.77：讀經引導結束後，若為未譯經且無金鑰，接著顯示金鑰說明卡
  maybeShowApiKeyNotice();
}

function renderReaderGuideStep() {
  clearGuideSpots();
  const step = READER_GUIDE_STEPS[guideState.step];
  const card = homeEl("readerGuide");
  if (!step || !card) return;
  card.style.display = "block";
  homeEl("readerGuideTitle").textContent = step.title;
  homeEl("readerGuideBody").textContent =
    isMobileViewport() && step.bodyMobile ? step.bodyMobile : step.body;
  const dots = homeEl("readerGuideDots");
  dots.innerHTML = "";
  READER_GUIDE_STEPS.forEach((_, i) => {
    const s = document.createElement("span");
    if (i === guideState.step) s.className = "on";
    dots.appendChild(s);
  });
  if (typeof step.onEnter === "function") step.onEnter();
  const target = step.target();
  card.style.bottom = "";
  if (target) {
    target.classList.add("guide-spot");
    const fixedKind = guideFixedBarKind(target);
    if (fixedKind === "bar") {
      // 目標在底部快捷列內：把引導卡抬到快捷列上方，避免卡片蓋住被指向的按鈕
      const barRect = els.mobileSentenceBar.getBoundingClientRect();
      card.style.bottom = Math.max(72, Math.round(window.innerHeight - barRect.top + 10)) + "px";
    }
    if (!fixedKind) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
}

function advanceReaderGuide() {
  guideState.step += 1;
  if (guideState.step >= READER_GUIDE_STEPS.length) {
    finishReaderGuide(true);
    showCbetaToast("✅ 引導完成！之後點任何一句都能看譯文與註疏；想重看引導點右上角說明選單。", 5);
    return;
  }
  renderReaderGuideStep();
}

function guideNotify(kind) {
  if (!guideState.active) return;
  if (guideState.step === 0 && kind === "sentence") advanceReaderGuide();
  else if (guideState.step === 1 && kind === "panel") advanceReaderGuide();
  else if (guideState.step === 2 && kind === "comm") advanceReaderGuide();
  else if (guideState.step === 3 && kind === "read") advanceReaderGuide();
}

function startReaderGuide() {
  guideState.active = true;
  guideState.step = 0;
  guideState.pendingStart = false;
  renderReaderGuideStep();
}

function maybeStartReaderGuide() {
  if (homeState.currentView !== "reader") return;
  if (guideState.pendingStart) {
    startReaderGuide();
    return;
  }
  if (!readerGuideDone() && !guideState.active) startReaderGuide();
}

function replayReaderGuide() {
  if (homeState.currentView === "reader" && state.bundle) {
    startReaderGuide();
    return;
  }
  guideState.pendingStart = true;
  const rec = readLastRead();
  if (rec) {
    openSutraFromHome(rec.sutra_id, rec.fascicle, rec.sentence_id);
  } else {
    openSutraFromHome("T08n0251", 1);
  }
}

// ---------- 未譯經 API 金鑰導引（Ver1.77） ----------
// 開啟未譯經（雲端原文）且本機無可用金鑰 → 原文下方說明卡；
// 導引四步：前往申請 → 建立金鑰 → 貼回自動驗證（沿用既有模型檢測）→ 開始譯經。
// 金鑰只存本機（既有 byok 儲存 buddhasutra_gemini_api_key / buddhasutra_nvidia_api_key），不上傳。
const APIKEY_GUIDE_DONE_KEY = "buddhasutra_apikey_guide_done";

const apiKeyGuideState = {
  step: 1,
  provider: "gemini",
  validating: { gemini: false, nvidia: false, groq: false },
  validateTimer: null,
  pendingSentenceId: null,
  keyProblem: "", // "" | "auth" | "quota"（譯經錯誤分類，供譯文區重新設定入口）
  statusMsg: "",
  statusTone: "",
  // Ver2.168：Gemini/NVIDIA 導引狀態各自獨立（欄位值/驗證訊息/步驟），切換頁籤不帶值
  providerDrafts: { gemini: null, nvidia: null, groq: null },
  dismissedSutras: new Set(), // 本次開啟期間選「只讀原文」的經（換經再提示）
};

const APIKEY_GUIDE_PROVIDERS = {
  gemini: {
    providerName: "Gemini",
    applyUrl: "https://aistudio.google.com/app/apikey",
    applyLabel: "開啟 Google AI Studio ↗",
    step1Text: "點下方按鈕開啟 Google AI Studio，用 Google 帳號登入（免費、不用信用卡）。",
    step2Text: "在 AI Studio 點「Create API key」，複製 AQ. 開頭的新金鑰（舊金鑰為 AIzaSy 開頭）。",
    placeholder: "貼上 AQ. 開頭的新金鑰（舊金鑰為 AIzaSy 開頭）…",
    keyPrefixes: ["AQ.", "AIzaSy"],
    keyPrefixLabel: "AQ.（舊金鑰為 AIzaSy）",
    minKeyLength: 30,
  },
  nvidia: {
    providerName: "NVIDIA",
    applyUrl: "https://build.nvidia.com/settings/api-keys",
    applyLabel: "開啟 NVIDIA Build ↗",
    step1Text: "點下方按鈕開啟 NVIDIA Build，註冊/登入 NVIDIA 帳號（免費額度，不用信用卡）。",
    step2Text: "在 API Keys 頁點「Generate API Key」，複製 nvapi- 開頭的那串金鑰。",
    placeholder: "貼上 nvapi- 開頭的金鑰…",
    keyPrefixes: ["nvapi-"],
    keyPrefixLabel: "nvapi-",
    minKeyLength: 30,
  },
  groq: {
    providerName: "Groq",
    applyUrl: "https://console.groq.com/keys",
    applyLabel: "開啟 Groq Console ↗",
    step1Text: "點下方按鈕開啟 Groq Console，用 Google／GitHub 帳號或電子郵件登入（免費、不用信用卡）。",
    step2Text: "在 API Keys 頁點「Create API Key」，複製 gsk_ 開頭的那串金鑰（只顯示一次，請立即複製）。",
    placeholder: "貼上 gsk_ 開頭的金鑰…",
    keyPrefixes: ["gsk_"],
    keyPrefixLabel: "gsk_",
    minKeyLength: 30,
  },
};

// Ver1.78：金鑰驗證失敗文案分流——先分格式（前綴/長度），通過格式才看伺服器結果（400/401 無效、連線問題）。
function validateGuideApiKeyFormat(provider, key) {
  const cfg = APIKEY_GUIDE_PROVIDERS[provider] || APIKEY_GUIDE_PROVIDERS.gemini;
  const value = String(key || "").trim();
  if (!value) {
    return { ok: false, kind: "length", message: "❌ 尚未貼上金鑰，請先貼上完整金鑰。" };
  }
  if (/\s/.test(value)) {
    return {
      ok: false,
      kind: "format",
      message: `❌ 金鑰格式不符：${cfg.providerName} 金鑰中間不應有空白，請確認只複製金鑰本身。`,
    };
  }
  if (!/^[A-Za-z0-9._-]+$/.test(value)) {
    return {
      ok: false,
      kind: "format",
      message: `❌ 金鑰格式不符：${cfg.providerName} 金鑰只能含英數字與 . _ - 符號，請確認只複製金鑰本身。`,
    };
  }
  if (!cfg.keyPrefixes.some((prefix) => value.startsWith(prefix))) {
    if (cfg.keyPrefixes.some((prefix) => prefix.startsWith(value))) {
      return {
        ok: false,
        kind: "length",
        message: `❌ 金鑰長度不足：目前只貼上前綴的一部分，${cfg.providerName} 金鑰應以 ${cfg.keyPrefixLabel} 開頭，請確認已完整複製。`,
      };
    }
    return {
      ok: false,
      kind: "prefix",
      message: `❌ 金鑰格式不符：${cfg.providerName} 金鑰應以 ${cfg.keyPrefixLabel} 開頭，請確認複製的是 ${cfg.providerName} 金鑰。`,
    };
  }
  if (value.length < cfg.minKeyLength) {
    return {
      ok: false,
      kind: "length",
      message: `❌ 金鑰長度不足：目前只有 ${value.length} 個字元，${cfg.providerName} 金鑰通常至少 ${cfg.minKeyLength} 個字元，請確認已完整複製。`,
    };
  }
  return { ok: true, kind: "ok", message: "" };
}

function guideApiKeyFailureMessage(provider, res) {
  const cfg = APIKEY_GUIDE_PROVIDERS[provider] || APIKEY_GUIDE_PROVIDERS.gemini;
  const status = res?.status || "error";
  const httpStatus = res?.http_status || null;
  const rawMsg = String(res?.message || "").trim();
  const httpText = httpStatus ? `（HTTP ${httpStatus}）` : "";

  if (status === "auth_error" || httpStatus === 400 || httpStatus === 401) {
    return `❌ 金鑰無效：${cfg.providerName} 伺服器拒絕這把金鑰${httpText}，請確認金鑰是否正確，或重新申請一把再貼上。`;
  }
  if (status === "forbidden" || httpStatus === 403) {
    return `❌ 金鑰無存取權限${httpText}：伺服器拒絕此金鑰存取，請確認金鑰權限，或重新申請一把再貼上。`;
  }
  if (status === "timeout") {
    return `❌ 連線逾時：無法連到 ${cfg.providerName} 驗證服務，請檢查網路後按「重新驗證」。`;
  }
  if (
    status === "cors" ||
    status === "backend_unavailable" ||
    (status === "error" && !httpStatus) ||
    /network|failed to fetch|load failed|連線|網路|逾時|timeout/i.test(rawMsg)
  ) {
    const detail = rawMsg && !/failed to fetch|networkerror|load failed/i.test(rawMsg) ? `（${rawMsg}）` : "";
    return `❌ 連線失敗：無法連到 ${cfg.providerName} 驗證服務，請檢查網路後按「重新驗證」。${detail}`;
  }
  if (status === "not_found" || httpStatus === 404) {
    return "❌ 模型不可用（404）：金鑰格式已通過，但預設模型目前不可用，請按「重新驗證」或到設定頁切換模型。";
  }
  if (httpStatus && httpStatus >= 500) {
    return `❌ 驗證服務暫時無法回應${httpText}，請稍後按「重新驗證」。`;
  }
  return `❌ 驗證失敗：${rawMsg || status || "未知錯誤"}。請確認金鑰後重試。`;
}

function hasChosenReadOnlyForSutra(sutraId = state.currentSutraId) {
  return Boolean(sutraId && apiKeyGuideState.dismissedSutras.has(sutraId));
}

function chooseReadOnlyForCurrentSutra() {
  if (state.currentSutraId) apiKeyGuideState.dismissedSutras.add(state.currentSutraId);
  hideApiKeyNotice();
}

// Ver1.78：已選「只讀原文」的經，點句譯經不再自動彈導引；只留譯文區入口供使用者主動開啟。
function shouldAutoOpenApiKeyGuideForTranslation(sutraId, options = {}) {
  if (options.fromBatch) return true;
  return !hasChosenReadOnlyForSutra(sutraId);
}

function apiKeyGuideDone() {
  return safeLocalGet(APIKEY_GUIDE_DONE_KEY) === "1";
}

// 探測結果全為 auth_error → 金鑰視為無效（未探測過則不下結論）
function probeResultsAllAuthError(results) {
  const vals = Object.values(results || {}).filter((r) => r && r.status && r.status !== "checking");
  return vals.length > 0 && vals.every((r) => r.status === "auth_error");
}

function hasUsableApiKey() {
  if (state.isBackendAvailable && (state.llmStatus?.gemini?.configured || state.llmStatus?.nvidia?.configured)) {
    return true;
  }
  if (state.userApiKey && !probeResultsAllAuthError(state.modelProbeResults)) return true;
  if (state.nvidiaApiKey && !probeResultsAllAuthError(state.nvidiaProbeResults)) return true;
  if (state.groqApiKey) return true;
  return false;
}

function isUntranslatedSutra(sutraId) {
  if (!sutraId) return false;
  if (PRELOADED_CANON_TRANSLATION_DIRS[sutraId]) return false;
  if (translatedSutraIds().has(sutraId)) return false;
  return true;
}

function hideApiKeyNotice() {
  const card = homeEl("apiKeyNoticeCard");
  if (card) card.style.display = "none";
}

function closeApiKeyGuide() {
  const modal = homeEl("apiKeyGuideModal");
  if (modal) modal.style.display = "none";
  if (apiKeyGuideState.validateTimer) {
    clearTimeout(apiKeyGuideState.validateTimer);
    apiKeyGuideState.validateTimer = null;
  }
}

// 未譯經 + 無可用金鑰 → 說明卡（讀經引導進行中先讓路，引導結束後再顯示）
function maybeShowApiKeyNotice() {
  if (homeState.currentView !== "reader") return;
  if (guideState.active) return;
  const modal = homeEl("apiKeyGuideModal");
  if (modal && modal.style.display !== "none") return;
  if (!isUntranslatedSutra(state.currentSutraId)) return;
  if (hasUsableApiKey()) return;
  if (apiKeyGuideState.dismissedSutras.has(state.currentSutraId)) return;
  const card = homeEl("apiKeyNoticeCard");
  if (card) card.style.display = "block";
}

// Ver2.168：已儲存金鑰只顯示在自己 provider 的欄位；前綴不符（誤存的另一家金鑰）視為未設定並清除
function savedGuideApiKey(provider) {
  const cfg = APIKEY_GUIDE_PROVIDERS[provider];
  const key = String(
    (provider === "nvidia" ? state.nvidiaApiKey : provider === "groq" ? state.groqApiKey : state.userApiKey) || ""
  ).trim();
  if (!key) return "";
  if (!cfg.keyPrefixes.some((prefix) => key.startsWith(prefix))) {
    if (provider === "nvidia") {
      state.nvidiaApiKey = "";
      safeLocalRemove("buddhasutra_nvidia_api_key");
      if (els.nvidiaApiKeyInput) els.nvidiaApiKeyInput.value = "";
    } else if (provider === "groq") {
      state.groqApiKey = "";
      safeLocalRemove("buddhasutra_groq_api_key");
      if (els.groqApiKeyInput) els.groqApiKeyInput.value = "";
    } else {
      state.userApiKey = "";
      safeLocalRemove("buddhasutra_gemini_api_key");
      if (els.byokApiKeyInput) els.byokApiKeyInput.value = "";
    }
    return "";
  }
  return key;
}

function snapshotGuideDraft() {
  const provider = apiKeyGuideState.provider;
  apiKeyGuideState.providerDrafts[provider] = {
    value: homeEl("apiKeyGuideInput")?.value || "",
    statusMsg: apiKeyGuideState.statusMsg,
    statusTone: apiKeyGuideState.statusTone,
    step: apiKeyGuideState.step,
    retryVisible: homeEl("apiKeyGuideRetryBtn")?.style.display === "inline-block",
    doneVisible: homeEl("apiKeyGuideDoneBtn")?.style.display === "inline-block",
    step4Text: homeEl("apiKeyStep4Text")?.textContent || "",
  };
}

function restoreGuideDraft(provider) {
  let draft = apiKeyGuideState.providerDrafts[provider];
  if (!draft) {
    const saved = savedGuideApiKey(provider);
    draft = {
      value: saved,
      statusMsg: saved ? "✅ 已儲存金鑰，可直接開始譯經，或貼上新金鑰重新驗證。" : "",
      statusTone: saved ? "ok" : "",
      step: saved ? 4 : 1,
      retryVisible: false,
      doneVisible: Boolean(saved),
      step4Text: saved ? "金鑰已設定！點任何一句就能看 AI 譯文。" : "驗證通過後，點任何一句就能看 AI 譯文。",
    };
    apiKeyGuideState.providerDrafts[provider] = draft;
  }
  const input = homeEl("apiKeyGuideInput");
  if (input) input.value = draft.value;
  apiKeyGuideState.step = draft.step;
  setApiKeyGuideStatus(draft.statusMsg, draft.statusTone);
  const retryBtn = homeEl("apiKeyGuideRetryBtn");
  if (retryBtn) retryBtn.style.display = draft.retryVisible ? "inline-block" : "none";
  const doneBtn = homeEl("apiKeyGuideDoneBtn");
  if (doneBtn) doneBtn.style.display = draft.doneVisible ? "inline-block" : "none";
  const s4 = homeEl("apiKeyStep4Text");
  if (s4 && draft.step4Text) s4.textContent = draft.step4Text;
  renderApiKeyGuideStep();
}

function setApiKeyGuideProvider(provider, options = {}) {
  const next = provider === "nvidia" || provider === "groq" ? provider : "gemini";
  if (options.snapshot !== false && next !== apiKeyGuideState.provider) snapshotGuideDraft();
  if (apiKeyGuideState.validateTimer) {
    clearTimeout(apiKeyGuideState.validateTimer);
    apiKeyGuideState.validateTimer = null;
  }
  apiKeyGuideState.provider = next;
  const cfg = APIKEY_GUIDE_PROVIDERS[next];
  homeEl("apiKeyGuideTabGemini")?.classList.toggle("active", next === "gemini");
  homeEl("apiKeyGuideTabNvidia")?.classList.toggle("active", next === "nvidia");
  homeEl("apiKeyGuideTabGroq")?.classList.toggle("active", next === "groq");
  const link = homeEl("apiKeyGuideApplyLink");
  if (link) {
    link.href = cfg.applyUrl;
    link.textContent = cfg.applyLabel;
  }
  const s1 = homeEl("apiKeyStep1Text");
  if (s1) s1.textContent = cfg.step1Text;
  const s2 = homeEl("apiKeyStep2Text");
  if (s2) s2.textContent = cfg.step2Text;
  const input = homeEl("apiKeyGuideInput");
  if (input) input.placeholder = cfg.placeholder;
  restoreGuideDraft(next);
}

function renderApiKeyGuideStep() {
  for (let i = 1; i <= 4; i++) {
    const el = homeEl(`apiKeyStep${i}`);
    if (!el) continue;
    el.classList.toggle("active", i === apiKeyGuideState.step);
    el.classList.toggle("done", i < apiKeyGuideState.step);
  }
  const copiedBtn = homeEl("apiKeyGuideCopiedBtn");
  if (copiedBtn) copiedBtn.style.display = apiKeyGuideState.step >= 2 ? "inline-block" : "none";
  const input = homeEl("apiKeyGuideInput");
  if (input) input.classList.toggle("guide-spot", apiKeyGuideState.step === 3);
}

function setApiKeyGuideStatus(msg, tone = "") {
  apiKeyGuideState.statusMsg = msg;
  apiKeyGuideState.statusTone = tone;
  const el = homeEl("apiKeyGuideStatus");
  if (!el) return;
  el.textContent = msg;
  el.className = `apikey-guide-status ${tone}`.trim();
  el.style.display = msg ? "block" : "none";
}

function openApiKeyGuide(provider = null, pendingSentenceId = null) {
  const modal = homeEl("apiKeyGuideModal");
  if (!modal) {
    openByokModal(provider === "nvidia" || provider === "groq" ? provider : "gemini");
    return;
  }
  hideApiKeyNotice();
  apiKeyGuideState.pendingSentenceId = pendingSentenceId || state.activeSentenceId || null;
  apiKeyGuideState.validating = { gemini: false, nvidia: false, groq: false };
  apiKeyGuideState.providerDrafts = { gemini: null, nvidia: null, groq: null };
  setApiKeyGuideProvider(
    provider || (["nvidia", "groq"].includes(els.providerSelect?.value) ? els.providerSelect.value : "gemini"),
    { snapshot: false }
  );
  modal.style.display = "flex";
}

function persistGuideApiKey(provider, key) {
  // Ver2.168 防呆：存入前驗前綴，另一家的金鑰不得存進本 provider（AQ./AIzaSy 不進 NVIDIA、nvapi- 不進 Gemini）
  const cfg = APIKEY_GUIDE_PROVIDERS[provider] || APIKEY_GUIDE_PROVIDERS.gemini;
  if (!cfg.keyPrefixes.some((prefix) => String(key || "").startsWith(prefix))) return false;
  // 寫入既有設定儲存（與設定頁儲存按鈕同一路徑），並同步設定頁欄位
  if (provider === "nvidia") {
    state.nvidiaApiKey = key;
    safeLocalSet("buddhasutra_nvidia_api_key", key);
    if (els.nvidiaApiKeyInput) els.nvidiaApiKeyInput.value = key;
    probeAllNvidiaModelsInBackground({ force: true }).catch(() => {});
  } else if (provider === "groq") {
    state.groqApiKey = key;
    safeLocalSet("buddhasutra_groq_api_key", key);
    if (els.groqApiKeyInput) els.groqApiKeyInput.value = key;
  } else {
    state.userApiKey = key;
    safeLocalSet("buddhasutra_gemini_api_key", key);
    if (els.byokApiKeyInput) els.byokApiKeyInput.value = key;
    probeAllGeminiModelsInBackground({ force: true }).catch(() => {});
  }
  apiKeyGuideState.keyProblem = "";
  updateLlmBadge();
  return true;
}

function finishApiKeyGuide() {
  safeLocalSet(APIKEY_GUIDE_DONE_KEY, "1");
  closeApiKeyGuide();
  hideApiKeyNotice();
  renderAnalysisPanel();
  showCbetaToast("✅ 金鑰設定完成！點任何一句就能看 AI 譯文。", 5);
  const pending = apiKeyGuideState.pendingSentenceId;
  apiKeyGuideState.pendingSentenceId = null;
  if (pending && pending === state.activeSentenceId && !state.bundle?.translations?.[pending]) {
    triggerTranslateSentence(pending, false);
  }
}

async function validateGuideApiKey() {
  const provider = apiKeyGuideState.provider;
  if (apiKeyGuideState.validating[provider]) return;
  const input = homeEl("apiKeyGuideInput");
  const key = (input?.value || "").trim();
  const retryBtn = homeEl("apiKeyGuideRetryBtn");
  const formatCheck = validateGuideApiKeyFormat(provider, key);
  if (!formatCheck.ok) {
    setApiKeyGuideStatus(formatCheck.message, "err");
    if (retryBtn) retryBtn.style.display = "inline-block";
    return;
  }
  apiKeyGuideState.validating[provider] = true;
  setApiKeyGuideStatus("⏳ 驗證金鑰中…", "");
  if (retryBtn) retryBtn.style.display = "none";
  let res;
  try {
    res =
      provider === "nvidia"
        ? await probeSingleNvidiaModel(state.nvidiaModel, key)
        : provider === "groq"
          ? await probeSingleGroqModel(state.groqModel, key)
          : await probeSingleGeminiModel(state.userModel, key);
  } catch (err) {
    res = { ok: false, status: "error", message: err?.message || String(err) };
  }
  apiKeyGuideState.validating[provider] = false;

  if (provider !== apiKeyGuideState.provider) {
    // Ver2.168：驗證中切換頁籤，結果只寫回原 provider 的草稿，不顯示在目前頁籤
    const draft = apiKeyGuideState.providerDrafts[provider] || { value: key, step: 3, retryVisible: false, doneVisible: false, step4Text: "" };
    draft.value = key;
    if (res.ok || res.status === "quota") {
      persistGuideApiKey(provider, key);
      draft.step = 4;
      draft.doneVisible = true;
      draft.retryVisible = false;
      draft.statusMsg = res.status === "quota" ? "✅ 金鑰有效（配額已滿，稍後可譯）" : "✅ 金鑰驗證通過，模型可用";
      draft.statusTone = "ok";
      draft.step4Text = res.status === "quota"
        ? "金鑰有效！但目前免費配額已滿（429），配額重置後即可譯經；也可稍後在設定切換模型。"
        : "驗證通過！點任何一句就能看 AI 譯文。";
    } else {
      draft.statusMsg = guideApiKeyFailureMessage(provider, res);
      draft.statusTone = "err";
      draft.retryVisible = true;
    }
    apiKeyGuideState.providerDrafts[provider] = draft;
    return;
  }

  if (res.ok || res.status === "quota") {
    // quota = 金鑰有效但免費配額已滿：照樣存金鑰完成導引，文案提醒
    persistGuideApiKey(provider, key);
    apiKeyGuideState.step = 4;
    renderApiKeyGuideStep();
    const s4 = homeEl("apiKeyStep4Text");
    if (s4) {
      s4.textContent =
        res.status === "quota"
          ? "金鑰有效！但目前免費配額已滿（429），配額重置後即可譯經；也可稍後在設定切換模型。"
          : "驗證通過！點任何一句就能看 AI 譯文。";
    }
    setApiKeyGuideStatus(res.status === "quota" ? "✅ 金鑰有效（配額已滿，稍後可譯）" : "✅ 金鑰驗證通過，模型可用", "ok");
    const doneBtn = homeEl("apiKeyGuideDoneBtn");
    if (doneBtn) doneBtn.style.display = "inline-block";
    return;
  }

  // 失敗：依格式/伺服器/連線分流給具體原因＋重試，不卡死（欄位保持可編輯）
  setApiKeyGuideStatus(guideApiKeyFailureMessage(provider, res), "err");
  if (retryBtn) retryBtn.style.display = "inline-block";
}

// 譯經錯誤分類（401/429 等）：譯文區顯示重新設定入口
function classifyApiKeyProblem(errorMsg) {
  const msg = String(errorMsg || "");
  if (/429|quota|配額|rate.?limit/i.test(msg)) return "quota";
  if (/401|403|api key|api_key_invalid|金鑰無效|無存取權限|尚未設定/i.test(msg)) return "auth";
  return "";
}

function initApiKeyGuide() {
  homeEl("apiKeyNoticeSetupBtn")?.addEventListener("click", () => openApiKeyGuide());
  homeEl("apiKeyNoticeReadOnlyBtn")?.addEventListener("click", () => {
    chooseReadOnlyForCurrentSutra();
  });
  homeEl("apiKeyGuideCloseBtn")?.addEventListener("click", () => {
    closeApiKeyGuide();
    maybeShowApiKeyNotice();
  });
  homeEl("apiKeyGuideSkipBtn")?.addEventListener("click", () => {
    closeApiKeyGuide();
    chooseReadOnlyForCurrentSutra();
    renderAnalysisPanel();
  });
  homeEl("apiKeyGuideModal")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) {
      closeApiKeyGuide();
      maybeShowApiKeyNotice();
    }
  });
  homeEl("apiKeyGuideTabGemini")?.addEventListener("click", () => setApiKeyGuideProvider("gemini"));
  homeEl("apiKeyGuideTabNvidia")?.addEventListener("click", () => setApiKeyGuideProvider("nvidia"));
  homeEl("apiKeyGuideTabGroq")?.addEventListener("click", () => setApiKeyGuideProvider("groq"));
  homeEl("apiKeyGuideApplyLink")?.addEventListener("click", () => {
    apiKeyGuideState.step = 2;
    renderApiKeyGuideStep();
  });
  homeEl("apiKeyGuideCopiedBtn")?.addEventListener("click", () => {
    apiKeyGuideState.step = 3;
    renderApiKeyGuideStep();
    homeEl("apiKeyGuideInput")?.focus();
  });
  homeEl("apiKeyGuideInput")?.addEventListener("input", () => {
    if (apiKeyGuideState.step < 3) {
      apiKeyGuideState.step = 3;
      renderApiKeyGuideStep();
    }
    if (apiKeyGuideState.validateTimer) clearTimeout(apiKeyGuideState.validateTimer);
    const v = (homeEl("apiKeyGuideInput")?.value || "").trim();
    if (v.length > 0) {
      apiKeyGuideState.validateTimer = setTimeout(() => validateGuideApiKey(), 600);
    } else {
      setApiKeyGuideStatus("");
      const retryBtn = homeEl("apiKeyGuideRetryBtn");
      if (retryBtn) retryBtn.style.display = "none";
    }
  });
  homeEl("apiKeyGuideRetryBtn")?.addEventListener("click", () => validateGuideApiKey());
  homeEl("apiKeyGuideDoneBtn")?.addEventListener("click", () => finishApiKeyGuide());
}

// ---------- 分享網站（Ver1.75） ----------
// 站台無經別 deep-link 參數，分享一律用站台網址；讀經畫面時分享文字帶目前經名。
function siteShareUrl() {
  try {
    return window.location.origin + window.location.pathname;
  } catch {
    return "https://giraffek.github.io/BuddhaSutra-Reader/";
  }
}

async function copyTextFallback(text) {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 落到下方舊式複製
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

async function shareSite() {
  const url = siteShareUrl();
  const inReader = homeState.currentView === "reader" && state.currentSutraId;
  const sutraName = inReader ? homeSutraDisplayName(state.currentSutraId) : "";
  const title = "BuddhaSutra-Reader 讀經網站";
  const text = sutraName
    ? `我在 BuddhaSutra-Reader 讀《${sutraName}》，逐句白話、法義與古大德註疏對照，一起來讀經：`
    : "BuddhaSutra-Reader：大藏經逐句白話、法義與古大德註疏對照的讀經網站，一起來讀經：";
  try {
    if (navigator.share && typeof navigator.share === "function") {
      await navigator.share({ title, text, url });
      return;
    }
  } catch (err) {
    if (err && err.name === "AbortError") return; // 使用者取消分享，不打擾
    // 其他錯誤落到複製連結退回路徑
  }
  const copied = await copyTextFallback(url);
  showCbetaToast(copied ? "🔗 連結已複製，貼到 LINE／訊息就能分享。" : `請複製這個網址分享：${url}`, 5);
}

// ---------- 首頁 UI 綁定 ----------
function initHomeUi() {
  homeEl("homeNavBtn")?.addEventListener("click", () => showHome());
  const helpMenu = homeEl("topbarHelpMenu");
  const closeHelpMenu = () => {
    if (helpMenu) helpMenu.open = false;
  };
  homeEl("guideReplayBtn")?.addEventListener("click", () => {
    closeHelpMenu();
    replayReaderGuide();
  });
  homeEl("shareSiteBtn")?.addEventListener("click", () => shareSite());
  homeEl("advancedNavBtn")?.addEventListener("click", () => {
    closeHelpMenu();
    openAdvanced();
  });
  document.addEventListener("click", (event) => {
    if (helpMenu && !helpMenu.contains(event.target)) closeHelpMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && helpMenu?.open) {
      closeHelpMenu();
      helpMenu.querySelector("summary")?.focus();
    }
  });
  homeEl("homeAdvLink")?.addEventListener("click", () => openAdvanced());
  homeEl("homeAdvApiLink")?.addEventListener("click", () => openAdvanced(true));
  homeEl("advancedBackBtn")?.addEventListener("click", () => closeAdvanced());
  homeEl("homePrayerBtn")?.addEventListener("click", () => openPrayer());
  homeEl("homeDailyBtn")?.addEventListener("click", (event) => {
    const s = frame1Stick();
    if (!s) return;
    const seg = readTodayKeptStick() ? null : fortuneSegmentFromEvent(event);
    if (seg) openSutraFromHome(s.sutra_id, seg.fascicle, seg.sentenceId);
    else openSutraFromHome(s.sutra_id, s.fascicle, s.sentence_id);
  });
  homeEl("prayerCloseBtn")?.addEventListener("click", () => closePrayer());
  homeEl("prayerGoBtn")?.addEventListener("click", () => runPrayerRitual());
  // Ver2.308：接線完成標記；首屏排隊的祈請（慢載入時先按）在此自動執行
  try {
    if (typeof window !== "undefined") {
      window.__prayerGoReady = true;
      // 排隊祈請不在此執行（籤池可能未載入），改 openPrayer 資料就緒後執行
    }
  } catch (e) { /* 忽略 */ }
  homeEl("prayerKeepBtn")?.addEventListener("click", () => {
    const stick = prayerState.current;
    if (!stick) return;
    // Ver1.87：受持後回首頁——標記今日 gate、存今日受持句，框1 以每日一句風格顯示該句（不跳讀經頁、不做清單）
    markPrayerGateDone();
    saveTodayKeptStick(stick);
    prayerState.gateMode = false;
    closePrayer();
    showHome();
  });
  homeEl("prayerSkipBtn")?.addEventListener("click", () => finishPrayerGate());
  homeEl("prayerSkipForeverBtn")?.addEventListener("click", () => {
    setPrayerSkipEntry(true);
    finishPrayerGate();
  });
  const prayerEntryToggle = homeEl("prayerEntryToggle");
  if (prayerEntryToggle && !prayerEntryToggle.dataset.bound) {
    prayerEntryToggle.dataset.bound = "1";
    prayerEntryToggle.checked = !prayerSkipEntry();
    prayerEntryToggle.addEventListener("change", () => setPrayerSkipEntry(!prayerEntryToggle.checked));
  }
  const dharmaTtsBtnToggle = homeEl("dharmaTtsBtnToggle");
  if (dharmaTtsBtnToggle) {
    dharmaTtsBtnToggle.checked = dharmaTtsBtnEnabled();
    dharmaTtsBtnToggle.addEventListener("change", () => setDharmaTtsBtnEnabled(dharmaTtsBtnToggle.checked));
  }
  homeEl("homeResumeBtn")?.addEventListener("click", () => {
    const rec = readLastRead();
    if (rec) openSutraFromHome(rec.sutra_id, rec.fascicle, rec.sentence_id);
  });
  homeEl("homeCatalogSearch")?.addEventListener("input", () => renderHomeCatalog());
  homeEl("homeAllTranslatedBtn")?.addEventListener("click", () => homeEl("homeCatalogTitle")?.scrollIntoView({ behavior: "smooth" }));
  homeEl("homeCatalogMoreBtn")?.addEventListener("click", () => openFullCatalogFromHome());
  homeEl("readerGuideSkipBtn")?.addEventListener("click", () => finishReaderGuide(true));
  homeEl("readerGuideNextBtn")?.addEventListener("click", () => advanceReaderGuide());
  initApiKeyGuide();
  // 引導推進掛鉤（與既有 handler 並存，互不干擾）
  els.analysisPanel?.addEventListener("click", () => guideNotify("panel"));
  document.getElementById("commFullPanel")?.addEventListener("click", () => guideNotify("comm"));
  els.masterPickerBtn?.addEventListener("click", () => guideNotify("comm"));
  document.querySelector('[data-mobile-tab="comm"]')?.addEventListener("click", () => guideNotify("comm"));
  els.readFromSentenceBtn?.addEventListener("click", () => guideNotify("read"));
  els.ttsPlayBtn?.addEventListener("click", () => guideNotify("read"));
  homeEl("mobileReadFromBtn")?.addEventListener("click", () => guideNotify("read"));
}

init().then(markAppBooted).catch((e) => { console.warn("init failed:", e); markAppBooted(); });
