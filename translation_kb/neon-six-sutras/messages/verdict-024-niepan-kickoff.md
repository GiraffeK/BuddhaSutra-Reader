# 第24號裁決訊息：大般涅槃經北本最後兩輪開工（2026-12-27）

## 定案與任務
使用者 2026-12-27 定案：「看來大般涅槃經北本最後兩輪給gemini比較對」。無量壽經優婆提舍願生偈已通過組裝（第23號裁決），現開工大般涅槃經北本最後兩輪：

- 第一輪：第41–50段，第801–1000批，3,000句。
- 第二輪：第51–53段，第1001–1059批，877句（末段第53段19批277句）。
- 合計259批、3,877句。兩輪分開交付：第一輪200批譯完一次上傳、整輪驗收、一個裁決；裁決通過後再譯第二輪59批。不得兩輪併成一次上傳，不得提前譯第二輪交付。

任務包：translation_kb/neon-six-sutras/neon-niepan/（execution-plan-niepan-20261227.md、input/niepan/batch-0801.json–batch-1059.json、progress-niepan.json、progress-tracker-niepan.csv）。輸入複用 Claude 線涅槃任務包既有輸入（含灌頂疏、慧遠義記摘錄與南本對位），專條見執行計畫，開工前完整讀取。

## 開工先回報（不得跳過）
1. 先回報實際模型與額度狀態：模型須為 Gemini Medium，寫入 neon-niepan/progress-niepan.json 的 status.model_report 並推送；模型不符立即停下、寫入 status 並推送回報，不得落筆。額度不足寫 quota_stop 並推送，不得改用其他模型續譯。
2. last_msg_read 更新為 24。

## 譯法專條（摘要，詳見執行計畫）
- 底本北本 T12n0374；主註隋・灌頂《大般涅槃經疏》管判釋權威，輔註隋・慧遠《大般涅槃經義記》權威核對，兩家引文不得互換歸屬，點名寫書名全稱。
- 南本 T12n0375 對位僅供異文、譯語、品目分合參照：非底本、非歸屬引據；引用須明示「南本作…」屬版本考；south_alignment 為 null 不得硬配。
- 虛構歸屬零容忍：無引據不得掛歸屬（含「依疏／疏謂／疏分／依鈔」類語），不得借鄰句摘錄充本句依據，異說並陳標原說者，科判分段語不得充逐句判釋；1句屬實只退該批重譯。
- 上傳前每批跑 scripts/attribution_gate.py，A/C/R 命中須 0，數字隨報告交付。
- 列舉第一次窮舉：注意前40段已窮舉者，不確定時寧可窮舉；經文逐項列舉處譯文逐項。
- 輸出 output/out-batch-0801.json 起與輸入同號，version_id 填 v4_gemini_1，prompt_version 填 v4.2，句序與輸入一致。

## 狀態與等待
狀態檔協議維持：question/blocked/quota_stop/waiting_input/waiting_verdict 寫入 progress-niepan.json 的 status 並推送，不只留在畫面。每輪上傳後以 scripts/wait_for_verdict.sh 不限時 shell 迴圈等待下一號裁決（每60秒檢查、零 token），嚴禁逐輪模型輪詢。
