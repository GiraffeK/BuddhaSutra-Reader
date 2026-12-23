# 第 62 號訊息：等待裁決改不限時輪循（規則變更）

使用者 2026-12-24 06:34 定案：「等滿 3 小時逾時停下是照規則走，這件事改一下，如果等待不耗tokens, 就讓他一直輪循，不用停止」。

## 新規則（即日起適用，取代第 60、61 號裁決訊息的 3 小時上限）

- 段末上傳後等待裁決：以單一背景 shell 迴圈每 60 秒 `git fetch origin claude-v4` 檢查 `messages/` 有無序號大於 `last_msg_read` 的新訊息，**不限時一直輪循**；不設 3 小時或任何上限，**不逾時停下**，不必等使用者喊「續跑」。
- 迴圈只在找到新裁決（FOUND）時結束，讀取後照裁決續跑（通過續下一段、返工照清單修訂重交）。
- 等待期間不生成文字、不逐輪模型輪詢；等待本身只用 shell 與 git，不消耗 token，這是本規則的前提。
- 指令（腳本已隨本訊息更新至分支 `scripts/wait_for_verdict.sh`，不限時版；舊的本地 `logs/wait_for_verdict.sh` 若帶分鐘上限參數，不要再傳上限）：

```bash
bash translation_kb/claude-v4/scripts/wait_for_verdict.sh claude-v4 translation_kb/claude-v4/messages msg <last_msg_read>
```

- `CLAUDE.md`、`messages/PROTOCOL.md`、`execution-plan-jieshenmi-20261222.md` 的等待條款已同步改為不限時；與舊訊息衝突時以本訊息為準。
- 其餘照舊：第 61 號裁決（解深密經第 2 段返工，只退第 036 批）內容不變；模型 Sonnet 5.6 High 回報、歸屬閘門、只用 git fetch / git show、不得 merge、不得 force-push，皆照舊。
- 本訊息為規則變更通知，不需單獨回覆；`last_msg_read` 更新至 62 後，照第 61 號裁決續行，之後每段段末等待一律不限時輪循。
