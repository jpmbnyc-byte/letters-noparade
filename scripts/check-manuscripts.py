import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"print"))
import build
import prompts_god, prompts_future, prompts_body
for key,mod in [("god",prompts_god),("future",prompts_future),("body",prompts_body)]:
    missing=set(range(1,49))-set(mod.PROMPTS)
    print(key, "missing:", sorted(missing))
    if missing and key=="god":
        raise SystemExit("Letters to God manuscript incomplete")
    for months in (3,6,12):
        if any(i in missing for i in range(1,months*4+1)):
            continue
        for mode in ("deep","daily"):
            for kind in ("cover","interior"):
                pdf=build.render(kind,key,months,mode,"Sample Reader","2026-12-20","America/New_York")
                assert pdf.startswith(b"%PDF"), (key,months,mode,kind)
print("Available edition PDF smoke checks passed; incomplete editions must remain blocked.")
