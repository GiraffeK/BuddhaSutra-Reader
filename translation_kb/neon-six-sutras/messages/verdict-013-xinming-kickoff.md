# 第13號開工訊息：信心銘、永嘉證道歌（2026-12-26）

使用者定案：信心銘、永嘉證道歌照六部小經方式，Gemini 整部一輪譯，古註為據。

## 順序與任務包
1. 先譯信心銘（T48n2010）：37 句、2 批，任務包 `translation_kb/neon-six-sutras/neon-xinming/`，主註宋・真歇清了《真歇和尚拈古》（X71n1426）逐聯拈提。
2. 信心銘裁決通過後，再譯永嘉證道歌（T48n2014）：68 句、3 批，任務包 `translation_kb/neon-six-sutras/neon-zhengdaoge/`，主註宋・彥琪《證道歌註》（X63n1241）、輔註宋・知訥《證道歌註》（X65n1292）。

## 開工要求
- 模型 Gemini Medium：開工先把實際模型寫入 `neon-xinming/progress-xinming.json` 的 status.model_report，status.state 改 working，last_msg_read 改 13，並推送；模型不符停下以狀態檔回報。
- 每部整部一輪：全部批次譯完一次上傳 output/，整部驗收、一個裁決、一次組裝。
- 上傳前每批必跑 `scripts/attribution_gate.py`，A/C/R 三項命中須為 0，輸出隨批次報告交付；虛構歸屬零容忍，1 句屬實退回該批。
- 列舉第一次出現窮舉；法義承前定位→註疏判釋→啟後銜接；無引據不掛歸屬，標 insufficient_excerpt。
- 狀態檔協議：question/blocked/quota_stop/waiting_input 寫入 progress 檔 status 並推送，不只留在畫面。
- 上傳後以 `scripts/wait_for_verdict.sh` 不限時 shell 迴圈等待下一號裁決（每 60 秒檢查、零 token），嚴禁逐輪模型輪詢。
