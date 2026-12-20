# 等待裁決改用 shell 迴圈（2026-12-20，取代 msg-001／msg-002 的輪詢做法）

問題：逐輪代理回合輪詢（每輪 fetch＋回報）每一輪都重新處理上下文，消耗大量 token；第 3 段等待期間 5 輪輪詢加裁決處理，耗掉 5 小時窗尾段額度。

新做法：段末上傳後，用**單一背景 shell 指令**等待裁決，等待全程不呼叫模型、不消耗 token：

```bash
bash translation_kb/neon-tanjing/scripts/wait_for_verdict.sh neon-tanjing translation_kb/neon-tanjing/messages verdict <已知裁決序號> 60
```

- 腳本每 60 秒以 git fetch＋ls-tree 檢查 messages/ 是否出現序號大於已知值的 verdict-*.md；找到時印出 `FOUND seq=<n>` 結束，逾時（60 分鐘）印出 `TIMEOUT`。
- 指令回傳 FOUND 後，才讀該裁決檔並依裁決續跑或返工；回傳 TIMEOUT 時停下回報等待逾時，使用者會以續跑貼文通知。
- 若工具對長指令有逾時上限而中斷，重新執行同一指令一次即可（仍只是一次工具呼叫）。
- 嚴禁回到逐輪代理回合輪詢（每輪 fetch 後寫回報的做法）。

其餘協定（裁決檔命名、讀取序號、續跑與返工規則）不變，照 msg-001；msg-002 的節奏條款由本訊息取代。
