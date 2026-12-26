# 第112號開工訊息：大般涅槃經北本開工（參考南本）

大方廣佛華嚴經第四版全經 27,495 句已譯完驗收通過（第111號裁決），你已停下等指示。使用者 2026-12-27 05:50 定案：「大般涅槃經北本切給 claude 譯，也請參考大般涅槃經南本來譯」。現開工大般涅槃經。

## 任務

- 底本：大般涅槃經北本 T12n0374（北涼曇無讖譯，40 卷），實測 15,877 句、1,059 批（15 句/批）、53 段（300 句/段，末段 277 句）。
- 節奏：10 段一輪（3,000 句）驗收裁決組裝，共 6 輪；第一輪第 1–10 段（第 1–200 批）輸入已上分支 input/niepan/，其餘輸入逐輪補推。整輪譯完一次上傳 output/niepan/，段末等待裁決；閘門異常提前回報。
- 執行計畫：execution-plan-niepan-20261227.md；進度檔 progress-niepan.json；常駐守則 CLAUDE.md 與手冊 claude-retranslation-manual-20261224.md 照舊，衝突以本訊息與執行計畫為準並回報。

## 註疏與南本參照界限

- 主註隋・灌頂《大般涅槃經疏》管判釋權威，輔註隋・慧遠《大般涅槃經義記》權威核對；二註原依南本，歸屬逐條回對本句摘錄原文，點名寫書名全稱，兩家引文不得互換歸屬。摘錄覆蓋 55.9%，無判釋標 insufficient_excerpt、法義只作承前定位、不得掛歸屬。
- 南本 T12n0375 對位句（south_alignment，覆蓋 95.1%）僅供異文、譯語、品目分合參照判讀：不作譯文底本、不作歸屬引據來源；法義引用南本須明示「南本作…」屬版本考，不得掛古大德歸屬；無對位（null）不得硬配、不得臆測南本文字；北南異文以北本為準，差異有法義影響時以版本考交代。

## 紀律（照既定）

- 模型 Sonnet 5.6 High：開工先確認實際模型與推理強度，寫入 progress-niepan.json 的 status 與 model_report 並推送；不符立即停下回報，不得落筆。每批輸出含 model/effort。
- 生成端歸屬門：每批上傳前跑 scripts/attribution_gate.py，命中須 0；無引據不得掛歸屬，含「依疏／疏謂／疏分／依鈔」類語。虛構歸屬 1 句即返工該批。
- 列舉第一次窮舉；經文逐項列舉處譯文亦逐項；列舉自檢逐項列明。
- 法義承前定位→註疏判釋→啟後銜接，名相實質分解，無法義顯白名詞不立條；直譯、口語重新生成，不沿用舊稿。
- 狀態檔協議：阻塞／提問／額度／等待寫入 progress-niepan.json status 並推送，不得只留在畫面。
- 等待裁決：單一背景 shell 迴圈不限時（bash translation_kb/claude-v4/scripts/wait_for_verdict.sh claude-v4 translation_kb/claude-v4/messages msg 112），每 60 秒檢查、零額度、不逐輪回報；每段上傳後報告附「建議 /clear」與續跑貼文。
- 上傳只推 claude-v4 分支白名單（output/niepan/＋progress-niepan.json＋progress-tracker-niepan.csv），不 merge、不動 main；push 被拒先 fetch，白名單 commit 可 rebase 後 push，禁止 force-push。

收到後更新 last_msg_read=112、status=working 第1–10段並推送，開始第一輪。
