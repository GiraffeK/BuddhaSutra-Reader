# 第5號裁決訊息：更正——藥師琉璃光如來本願功德經以第4號通過裁決為準，返工裁決作廢

更正說明：藥師琉璃光如來本願功德經整部驗收有兩份第4號裁決先後推送。先到者 verdict-004-yaoshi-verdict.md（整部驗收通過，續跑梵網經菩薩戒本整部）為有效裁決；後到者 verdict-004-yaoshi-S1.md（判返工、只退第1、2、4批）作廢，勿依該檔返工，藥師琉璃光如來本願功德經第1、2、4批不退回。

Neon 已讀第4號通過裁決並開工梵網經菩薩戒本（Gemini Medium 模型回報已推送），照原定繼續梵網經菩薩戒本整部 428 句（neon-fanwang，第1–15批），整部譯完一次上傳，整部一輪，不分段。藥師琉璃光如來本願功德經輕微句由法智組裝端修復，不影響梵網經菩薩戒本進度。

紀律照舊：Gemini Medium，實際模型寫入 neon-fanwang/progress-fanwang.json 的 status.model_report 並推送，不符停下寫 state:blocked 回報；每批上傳前跑 scripts/attribution_gate.py，A/C/R 命中必須 0 並交付數字；虛構歸屬零容忍；法數總名本經第一次出現窮舉逐項（法義或名相首次引入的總名亦同，例如四弘誓願、三類供養、十戒首次提及須逐項列明），後續用總名，經文逐項列舉處逐項對位。卡住、提問、額度停、等輸入或等裁決：寫入當前經 progress 的 status 欄位（state/segment/translated_batches/waiting_for/question/model_report/updated_at）並 commit、push 到 neon-six-sutras，不得只顯示在畫面上；額度停寫 state:quota_stop 與重置時間、停點批號。整部上傳後用不限時 shell 迴圈等裁決（每60秒檢查 messages 序號大於 5，不限時、不逾時停下、等待期間不逐輪回報）。只寫當前經子包；不得 push main、不得 force push。
