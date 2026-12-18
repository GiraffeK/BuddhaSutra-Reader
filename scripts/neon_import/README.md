# Neon 匯入工具（scripts/neon_import）

外部 AI（Antigravity Neon）重譯輸出的機械驗收與組裝。Pages 只部署 `frontend/`，本目錄不進站、不給讀者下載。

## 分工

- **機械層（本目錄程式碼）**：格式、對齊、字數帶、引據逐字回對、名相/流暢標記、組裝不變量——凡可機械判定的都在這裡，SQA T91 與本工具共用 `neon_gate.py` 單一實作。
- **語意層（Muse 判斷）**：標記句裁決、引據「支持該主張」門、呼告句全審、未標記抽樣、輕微修正——程式只產清單，不下語意結論。

## 流程

1. Neon 段末 CHECKPOINT 後，把 `output/out-batch-*.json` 放進 intake 目錄。
2. `python3 validate_segment.py --intake <intake> --input <輸入包目錄>` → 逐批 verdict＋`review_queue`（硬失敗句／標記句／呼告句／未標記敘事池）。
3. 語意複核後產出裁決檔 `accept.json`（`{sentence_id: "accept"|"rework"}`）。
4. `python3 assemble_segment.py --intake <intake> --input <輸入包> --repo <clone> --accept accept.json`（dry-run 看計畫）→ 加 `--apply` 寫入 canons（卷一雙寫 bundle）。
5. 跑 SQA 全套（含 T90/T91）→ QA 總表 → 使用者核准推送。

## 檔案

- `neon_gate.py` — A1–A13 機械門（硬門＋標記），含 scan_v34 流暢規則與 scan_v35 逐句名相門移植。
- `validate_segment.py` — 段驗收 CLI，輸出 verdict JSON 與語意複核清單。
- `assemble_segment.py` — 組裝 CLI（預設 dry-run），不變量：source 不動、舊版保序、序文 54 句不組裝、卷一雙寫同步。
