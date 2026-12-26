# 第14號裁決訊息：信心銘整部驗收通過，開工永嘉證道歌

信心銘整部一輪（2批、37句，提交 973226e）驗收完成，判決通過。組裝只寫第四版槽 v4_gemini_1 37句，站上新建登錄；組裝端修正3處（第15句法義改稱奪境、奪人之料簡，第29句刪異文說括註，第32句刪「默然」），輕微其餘照收。

驗收數字：過22／輕微15／不過0。虛構歸屬0、列舉漏釋0（六塵、十方第一次出現皆窮舉）、定性倒置0、誤譯0，未達返工門檻（虛構零容忍未觸發、列舉<5、定性<2、不過≤15）。機械核對：2批37句 sentence_id 無缺無重複、順序與輸入一致；歸屬閘門 A/C/R=0 與自報一致；引據55條逐字回對摘錄全數屬實；法義131–174字皆在區間內；模型回報 Gemini Medium。

下一部開工：永嘉證道歌（T48n2014），68句、3批，任務包 `translation_kb/neon-six-sutras/neon-zhengdaoge/`，主註宋・彥琪《證道歌註》（X63n1241）、輔註宋・知訥《證道歌註》（X65n1292）。整部一輪：全部批次譯完一次上傳、整部驗收、一個裁決、一次組裝，不分段。永嘉證道歌裁決後停下等指示，不要自行開工新經。

紀律照舊：
- 模型 Gemini Medium：開工先把實際模型寫入 `neon-zhengdaoge/progress-zhengdaoge.json` 的 status.model_report，status.state 改 working，last_msg_read 改 14，並推送；模型不符停下以狀態檔回報。
- 上傳前每批必跑 `scripts/attribution_gate.py`，A/C/R 三項命中須為 0，輸出隨批次報告交付；虛構歸屬零容忍，1 句屬實退回該批，只退問題批，法智不代修。
- 列舉第一次出現窮舉；法義承前定位→註疏判釋→啟後銜接；無引據不掛歸屬，標 insufficient_excerpt。
- 狀態檔協議：question/blocked/quota_stop/waiting_input 寫入 progress 檔 status 並推送，不只留在畫面。
- 上傳後以 `scripts/wait_for_verdict.sh` 不限時 shell 迴圈等待下一號裁決（每 60 秒檢查、零 token），嚴禁逐輪模型輪詢。
- 只寫當前經子包；不得 push main、不得 force push。
