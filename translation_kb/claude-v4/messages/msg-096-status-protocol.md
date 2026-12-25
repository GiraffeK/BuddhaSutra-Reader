# 第 96 號通知訊息：狀態檔溝通協議（立即啟用，不打斷第89批返工）

使用者定案（2026-12-25 10:03 建立溝通管道、10:05 協議規則寫下來）：Muse 與 Claude 之間建立溝通管道，避免訊息只顯示在 Visual Studio Code 畫面、主流程不知情而卡住。教訓：華嚴第2–11段譯完第21–200批，因第201–220批輸入未上分支整輪交不了，只在畫面提問，直到使用者截圖主流程才知道。

## 新規則（立即啟用）

1. 遇到阻塞、提問、額度停點、等待輸入、等待裁決時，必須把狀態寫入 `translation_kb/claude-v4/progress-huayan.json` 的 `status` 欄位並提交推送到 claude-v4 分支，不得只顯示在畫面。
2. 每完成一段/一輪、開始等待裁決、狀態改變時，同步更新 `status` 後再等待。
3. `status` 格式（JSON 物件）：`state`（`working`／`waiting_verdict`／`blocked`／`question`／`quota_stop`／`waiting_input`／`done_waiting_kickoff` 之一）、`segment`（目前段別，例 "第2-11段"）、`batches_done`（已譯批號範圍，例 "21-220"）、`waiting_for`（等待什麼）、`question`（state=question/blocked 時必填，一句話寫明問題與需要的處置）、`updated_at`（台北時間 ISO 格式）、`model_report`（實際模型與強度，沿用既有規則）。
4. 提問後照常以零額度 shell 迴圈不限時等待裁決/新訊息（每 60 秒檢查、不設上限），不得停在畫面等使用者看見。主流程監視每 5 分鐘讀 `status`，發現 question/blocked 立即處理並雙邊（WhatsApp＋主聊天）通知使用者，同一狀態只通知一次。

## 與目前返工的關係

本協議不打斷第95號裁決的第89批返工，返工內容與上傳要求不變。讀到本訊息後，在不打斷返工的前提下盡快提交一次 `status` 更新（state=working、segment=第2-11段返工、batches_done=21-220、waiting_for=第89批返工上傳後等裁決）並將 `last_msg_read` 更新至 96，作為接上本訊息的證據；之後每次狀態改變/等待/上傳依本協議更新。分支 `CLAUDE.md` 與 `messages/PROTOCOL.md` 已同步本協議節。
