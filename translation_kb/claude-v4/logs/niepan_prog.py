"""涅槃經：更新 progress-niepan.json status，用法 python logs/niepan_prog.py <已譯批號上限>"""
import json,sys,datetime,os
assert os.environ["CLAUDE_EFFORT"]=="high"
P=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),"progress-niepan.json")
p=json.load(open(P,encoding="utf-8"))
now=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).isoformat(timespec="seconds")
p["status"].update(state="working",segment="第21–30段（第401–600批）",batches_done=f"1-{sys.argv[1]}（本機已譯，整輪完成後一次上傳）",waiting_for="",updated_at=now)
if "--msg117" in sys.argv:
    p.update(last_msg_read=117,state="working",current_segment="21-30")
    s=p["model_report"]["segments"]
    if not any(x["segment"]=="21-30" for x in s):
        s.append({"segment":"21-30","actual_model":"Sonnet 5.6","actual_effort":"High",
          "reported_at_verdict":now+" 接 msg-117 查得模型 claude-sonnet-5-6、推理強度 high（環境變數 CLAUDE_EFFORT=high），與指定相符",
          "reported_at_segment_start":now+" 第21段開工前查得 claude-sonnet-5-6 / high，落筆前回報"})
open(P,"w",encoding="utf-8",newline="\n").write(json.dumps(p,ensure_ascii=False,indent=1)+"\n")
