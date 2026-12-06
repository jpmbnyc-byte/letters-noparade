import sys
import argparse
from pathlib import Path
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/"print"))
import prompts_god, prompts_future, prompts_body
parser=argparse.ArgumentParser()
parser.add_argument("--content-only",action="store_true")
args=parser.parse_args()
for key,mod in [("god",prompts_god),("future",prompts_future),("body",prompts_body)]:
    assert set(mod.PROMPTS)==set(range(1,49)), (key,"missing or extra commands")
    for n,row in mod.PROMPTS.items():
        assert isinstance(row["deep"],str) and row["deep"].strip(), (key,n,"deep")
        daily=row["daily"]
        assert isinstance(daily,list) and len(daily)==7 and all(isinstance(s,str) and s.strip() for s in daily), (key,n,"daily")
        assert len(set(daily))==7, (key,n,"duplicate daily")
    print(key, "48 deep and 336 daily prompts")
    if not args.content_only:
        import build
        for months in (3,6,12):
            for mode in ("deep","daily"):
                for kind in ("cover","interior"):
                    pdf=build.render(kind,key,months,mode,"Sample Reader","2026-12-20","America/New_York")
                    assert pdf.startswith(b"%PDF"), (key,months,mode,kind)
print("Manuscript checks passed." if args.content_only else "Manuscript and 36 PDF smoke checks passed.")
