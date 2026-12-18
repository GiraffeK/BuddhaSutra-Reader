#!/usr/bin/env python3
"""Neon 段驗收：對一段（多批）Neon 輸出跑機械門，產出逐批 verdict 與待語意複核清單。

用法：
  python3 validate_segment.py --intake DIR --input DIR [--out verdict.json]

- --intake：Neon 輸出目錄，內含 out-batch-NNN.json
- --input ：對應輸入包目錄，內含 batch-NNN.json（雙段摘錄版）
輸出 JSON：{segment: {batches: {NNN: verdict}, summary}, review_queue: [...]}
review_queue 為語意層工作清單：硬失敗句（退回 Neon 返工）、標記句（名相/流暢複核）、
呼告/承接句（全量複核，G3 分層抽樣）、未標記敘事句（抽樣池）。
exit 0 = 無硬失敗；1 = 有硬失敗；2 = 用法/檔案錯誤。
"""
import argparse
import glob
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from neon_gate import validate_batch

CALLOUT_TYPES = ("呼告", "承接")


def main():
    ap = argparse.ArgumentParser(description="Neon 段機械驗收")
    ap.add_argument("--intake", required=True, help="Neon 輸出目錄（out-batch-NNN.json）")
    ap.add_argument("--input", required=True, help="輸入包目錄（batch-NNN.json）")
    ap.add_argument("--out", default="", help="verdict JSON 輸出路徑（預設 stdout 摘要、檔案寫入 intake 旁）")
    args = ap.parse_args()

    out_files = sorted(glob.glob(os.path.join(args.intake, "out-batch-*.json")))
    if not out_files:
        print(f"intake 目錄無 out-batch-*.json：{args.intake}", file=sys.stderr)
        return 2

    batches = {}
    review = {"hard_fail_sentences": [], "flagged_sentences": [],
              "callout_sentences": [], "unflagged_narrative_pool": []}
    total_hard = 0
    for of in out_files:
        m = re.search(r"out-batch-(\d+)\.json$", of)
        if not m:
            continue
        nnn = m.group(1)
        in_path = os.path.join(args.input, f"batch-{nnn}.json")
        if not os.path.exists(in_path):
            print(f"缺輸入檔 {in_path}", file=sys.stderr)
            return 2
        inp = json.load(open(in_path, encoding="utf-8"))
        out = json.load(open(of, encoding="utf-8"))
        v = validate_batch(inp, out)
        batches[nnn] = v
        total_hard += v["summary"]["hard_fail_count"]
        inmap = {s["sentence_id"]: s for s in inp.get("sentences", [])}
        for sid, ps in v["per_sentence"].items():
            stype = ps.get("sentence_type") or ""
            if ps["hard_fail"]:
                review["hard_fail_sentences"].append(
                    {"batch": nnn, "sentence_id": sid, "sentence_type": stype,
                     "hard_fail": ps["hard_fail"]})
            elif ps["flags"]:
                review["flagged_sentences"].append(
                    {"batch": nnn, "sentence_id": sid, "sentence_type": stype,
                     "flags": ps["flags"]})
            elif any(t in stype for t in CALLOUT_TYPES):
                review["callout_sentences"].append(
                    {"batch": nnn, "sentence_id": sid, "sentence_type": stype})
            elif sid in inmap and inmap[sid].get("translate") is not False:
                review["unflagged_narrative_pool"].append(
                    {"batch": nnn, "sentence_id": sid, "sentence_type": stype})
        s = v["summary"]
        print(f"batch-{nnn}: {'PASS' if v['pass'] else 'FAIL'} "
              f"句 {s['translated']}（跳序 {s['skipped_preface']}）硬失敗 {s['hard_fail_count']} "
              f"標記 {s['flag_count']} 條/{s['flag_sentences']} 句 {s['flag_types']}")

    result = {
        "batches": {k: {"pass": v["pass"], "summary": v["summary"],
                        "hard_fail": v["hard_fail"], "flags": v["flags"]}
                    for k, v in batches.items()},
        "review_queue": review,
        "totals": {
            "batches": len(batches),
            "hard_fail_count": total_hard,
            "hard_fail_sentences": len(review["hard_fail_sentences"]),
            "flagged_sentences": len(review["flagged_sentences"]),
            "callout_sentences": len(review["callout_sentences"]),
            "unflagged_narrative_pool": len(review["unflagged_narrative_pool"]),
        },
    }
    out_path = args.out or os.path.join(args.intake, "segment_verdict.json")
    json.dump(result, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"verdict → {out_path}")
    print(f"段總計：{len(batches)} 批，硬失敗 {total_hard}，"
          f"標記句 {len(review['flagged_sentences'])}，呼告/承接句 {len(review['callout_sentences'])}，"
          f"未標記敘事池 {len(review['unflagged_narrative_pool'])}")
    return 1 if total_hard else 0


if __name__ == "__main__":
    sys.exit(main())
