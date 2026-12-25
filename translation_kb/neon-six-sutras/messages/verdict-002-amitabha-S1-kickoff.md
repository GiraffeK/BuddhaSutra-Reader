# 第 2 號開工訊息：Gemini 六部小經開工（2026-12-25）

使用者 2026-12-25 定案提前開工（原排 12/27），模型設定 **Gemini Medium**。

- 順序：佛說阿彌陀經 → 藥師琉璃光如來本願功德經 → 梵網經菩薩戒本 → 佛說無量壽經 → 大乘起信論 → 勝鬘師子吼一乘大方便方廣經，合計 2,675 句、92 批、9 段。
- 第一部：佛說阿彌陀經第 1 段（第 1–4 批，116 句），整段譯完上傳後等裁決，不得自行換經。
- 開工先讀：`antigravity-startup-instruction-six-sutras-20261222.md` 指令全文、`gemini-retranslation-spec-20261218.md`（v4.2）、`messages/msg-001-shell-wait-protocol.md`、`neon-amitabha/execution-plan-amitabha-20261222.md`。
- 模型回報：開工與每次接上裁決，在當前經 progress 的 `status.model_report` 回報實際模型與設定；不是 Gemini Medium 就停下寫 `state: blocked` 推送回報。
- 生成端歸屬閘門：每批上傳前跑 `scripts/attribution_gate.py`，A/C/R 命中必須為 0 並交付數字；虛構歸屬零容忍，1 句退回該批。
- 列舉：法數總名本經第一次出現窮舉逐項，後續可用總名；經文逐項列舉處譯文逐項對位。
- 狀態檔溝通協議：卡住、提問、額度停、等輸入或等裁決，寫入當前經 `progress-<slug>.json` 的 `status` 欄位（state／segment／translated_batches／waiting_for／question／model_report／updated_at）並 commit、push 到 `neon-six-sutras`，不得只顯示在畫面上。額度停點寫 `state: quota_stop` 與重置時間、停點批號（額度上次已知週剩 49%，約 12/27 06:30 重置，約 30 句耗 1 個百分點；以開跑實測為準，停批邊界，不刪句省額度）。
- 等待裁決：不限時 shell 迴圈，每 60 秒檢查，不耗額度，不逾時停下；嚴禁逐輪代理回合輪詢。
- 寫入邊界照啟動指令：只寫當前經子包的 output／logs／progress／tracker 與 status 欄位；messages 與 scripts 為法智專屬，不得寫入；不得 push main、不得 force push。


## 每部整部一輪（2026-12-25 使用者補充定案，取代分段）

六部小經**每一部一次譯完一輪**：整部全部批次連續譯完、整部一次上傳、整部驗收、一個裁決、一次組裝，不再分段等待。最大部佛說無量壽經 726 句，組裝增量約 1 MB 級，無 commit size 問題。虛構歸屬零容忍：只退回有問題的批次重譯，其餘保留；返工複驗通過後組裝整部。原執行計畫的段別劃分僅作批號對照，不作停點；progress 的 segment 一律為第 1 段（整部）。狀態檔協議照舊：卡住／提問／額度停寫 status 推送，不得只顯示畫面；額度停可先上傳已完成批並寫 quota_stop，重置後續跑整部餘批。
