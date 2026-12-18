#!/usr/bin/env python3
"""Neon 段組裝：驗收通過的 out-batch 譯文 → 站上 canons translations（v4_gemini_1）。

用法：
  python3 assemble_segment.py --intake DIR --input DIR --repo PATH
      [--accept accept.json] [--apply]

- 預設 dry-run：只印組裝計畫與不變量檢查結果，不寫檔。--apply 才寫入。
- --accept：語意驗收裁決檔，JSON 物件 {sentence_id: "accept"|"rework"} 或接受句 id 陣列。
  未提供時：機械門硬失敗句永不組裝；標記句預設不組裝（待語意複核），未標記句組裝。
  提供時：以裁決為準（accept 才組裝），硬失敗句即使標 accept 也拒絕（須先返工重驗）。
- 組裝不變量（寫入前全檢，任一不過即中止不寫）：
  source_text/source_hash 不動；既有版本保留原序（v4_gemini_1 重組裝時先移除舊者）；
  active 只切換已接受句；序文 54 句（楞嚴卷一前 54 句）永不組裝；
  卷一雙寫 bundle＋canons 001 且寫後逐字同步檢。
- 組裝目標：frontend/data/canons/T_10_密教部/T19n0945_楞嚴經/translations/NNN.json；
  卷一另寫 frontend/data/bundles/T19n0945_1.json 的 translations。
"""
import argparse
import copy
import glob
import json
import os
import re
import sys
from datetime import datetime, timedelta, timezone

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from neon_gate import validate_batch

CANON_DIR = "frontend/data/canons/T_10_密教部/T19n0945_楞嚴經/translations"
BUNDLE1 = "frontend/data/bundles/T19n0945_1.json"
PREFACE_COUNT = 54


def load_json(p):
    return json.load(open(p, encoding="utf-8"))


def new_version(e, created):
    return {
        "version_id": "v4_gemini_1",
        "provider": "gemini",
        "model": "gemini",
        "prompt_version": "v4.1",
        "referenced_masters": e.get("referenced_masters", []),
        "created_at": created,
        "content": copy.deepcopy(e["content"]),
    }


def main():
    ap = argparse.ArgumentParser(description="Neon 段組裝（預設 dry-run）")
    ap.add_argument("--intake", required=True)
    ap.add_argument("--input", required=True)
    ap.add_argument("--repo", required=True)
    ap.add_argument("--accept", default="")
    ap.add_argument("--apply", action="store_true", help="實際寫入（預設只乾跑）")
    args = ap.parse_args()

    accept = None
    if args.accept:
        raw = load_json(args.accept)
        if isinstance(raw, list):
            accept = {sid: "accept" for sid in raw}
        else:
            accept = raw

    # 序文句集（bundle 卷一前 54 句，依檔內順序）
    bundle_path = os.path.join(args.repo, BUNDLE1)
    bundle = load_json(bundle_path)
    bundle_ids = list(bundle["translations"].keys())
    preface_ids = set(bundle_ids[:PREFACE_COUNT])

    # 收集待組裝句：先跑機械門
    plan = {}          # sid -> (entry, fascicle)
    refused = []       # (sid, reason)
    for of in sorted(glob.glob(os.path.join(args.intake, "out-batch-*.json"))):
        m = re.search(r"out-batch-(\d+)\.json$", of)
        if not m:
            continue
        nnn = m.group(1)
        inp = load_json(os.path.join(args.input, f"batch-{nnn}.json"))
        out = load_json(of)
        v = validate_batch(inp, out)
        inmap = {s["sentence_id"]: s for s in inp.get("sentences", [])}
        hard_sids = {h["sentence_id"] for h in v["hard_fail"] if h["sentence_id"]}
        batch_hard = [h for h in v["hard_fail"] if not h["sentence_id"]]
        if batch_hard:
            for e in out.get("entries", []):
                refused.append((e.get("sentence_id"), f"批級硬失敗 {[h['check'] for h in batch_hard]}"))
            continue
        flag_sids = {f["sentence_id"] for f in v["flags"]}
        for e in out.get("entries", []):
            sid = e.get("sentence_id")
            if e.get("status") == "skipped_preface":
                continue
            if sid in preface_ids:
                refused.append((sid, "序文 54 句不組裝（裁示跳過序文）"))
                continue
            if sid in hard_sids:
                refused.append((sid, "機械門硬失敗，須返工重驗"))
                continue
            if accept is not None:
                if accept.get(sid) != "accept":
                    refused.append((sid, "語意裁決未接受"))
                    continue
            elif sid in flag_sids:
                refused.append((sid, "機械標記待語意複核（未提供 --accept）"))
                continue
            plan[sid] = (e, inmap[sid].get("fascicle"))

    # 載入目標檔並組裝（記憶體）
    created = datetime.now(timezone(timedelta(hours=8))).isoformat(timespec="seconds")
    targets = {}   # fascicle -> (path, data)
    for sid, (e, fasc) in plan.items():
        if fasc not in targets:
            p = os.path.join(args.repo, CANON_DIR, f"{int(fasc):03d}.json")
            targets[fasc] = (p, load_json(p))
    problems = []
    assembled_count = 0
    for sid, (e, fasc) in plan.items():
        data = targets[fasc][1]
        rec = data["entries"].get(sid)
        if rec is None:
            problems.append(f"{sid} 不在 canons {int(fasc):03d}.json")
            continue
        before = copy.deepcopy(rec)
        rec["versions"] = [v for v in rec["versions"] if v["version_id"] != "v4_gemini_1"] + [new_version(e, created)]
        rec["active_version_id"] = "v4_gemini_1"
        # 不變量：source 不動、舊版保序
        if rec["source_text"] != before["source_text"] or rec["source_hash"] != before["source_hash"]:
            problems.append(f"{sid} source 被更動")
        old_ids = [v["version_id"] for v in before["versions"] if v["version_id"] != "v4_gemini_1"]
        new_ids = [v["version_id"] for v in rec["versions"][:-1]]
        if old_ids != new_ids:
            problems.append(f"{sid} 舊版順序被更動 {old_ids} → {new_ids}")
        assembled_count += 1

    # 卷一雙寫：canons 001 條目同步至 bundle
    dual_ok = True
    if 1 in targets:
        c1 = targets[1][1]
        for sid in plan:
            if plan[sid][1] == 1:
                bundle["translations"][sid] = copy.deepcopy(c1["entries"][sid])
        for sid, rec in c1["entries"].items():
            if bundle["translations"].get(sid) != rec:
                dual_ok = False
                problems.append(f"卷一雙寫不同步：{sid}")

    print(f"組裝計畫：{assembled_count} 句（卷 {sorted(targets)}），拒絕 {len(refused)} 句")
    for sid, why in refused[:20]:
        print(f"  拒絕 {sid}：{why}")
    if len(refused) > 20:
        print(f"  …其餘 {len(refused) - 20} 句")
    print(f"不變量：{'全過' if not problems else '失敗'}（卷一雙寫同步={dual_ok}）")
    for p in problems[:20]:
        print(f"  問題：{p}")
    if problems:
        print("中止：不變量未過，不寫入。")
        return 1
    if not args.apply:
        print("dry-run：未寫入。加 --apply 實際組裝。")
        return 0
    for fasc, (p, data) in targets.items():
        json.dump(data, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        print(f"已寫 {p}")
    if 1 in targets:
        json.dump(bundle, open(bundle_path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        print(f"已寫 {bundle_path}（卷一雙寫）")
    return 0


if __name__ == "__main__":
    sys.exit(main())
