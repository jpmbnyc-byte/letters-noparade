"""Import a completed editorial manuscript into the print engine.

Input JSON: {"volume":"future","prompts":{"1":{"deep":"...","daily":["... seven strings ..."]}, ...}}
Use --apply only after editorial approval. No placeholder content is accepted.
"""
import argparse
import ast
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
p = argparse.ArgumentParser(description=__doc__)
p.add_argument("file", type=Path)
p.add_argument("--apply", action="store_true")
a = p.parse_args()
data = json.loads(a.file.read_text(encoding="utf-8"))
volume = data.get("volume")
if volume not in ("future", "body"):
    raise SystemExit("Choose future or body.")
rows = data.get("prompts")
if not isinstance(rows, dict) or set(rows) != {str(i) for i in range(1,49)}:
    raise SystemExit("Supply exactly commands 1 through 48.")
def valid(s):
    return isinstance(s, str) and bool(s.strip()) and s.strip().lower() not in {"todo","tbd","placeholder","..."}
for n,row in rows.items():
    if not isinstance(row,dict) or not valid(row.get("deep")):
        raise SystemExit(f"Missing deep prompt: {n}")
    daily = row.get("daily")
    if not isinstance(daily,list) or len(daily)!=7 or not all(map(valid,daily)):
        raise SystemExit(f"Expected seven daily prompts: {n}")
    if len(set(s.strip() for s in daily)) != 7:
        raise SystemExit(f"Duplicate daily prompts: {n}")
target = ROOT / "print" / f"prompts_{volume}.py"
source = "# -*- coding: utf-8 -*-\n# Editorial manuscript imported via scripts/import-manuscript.py\nPROMPTS = {\n"
for i in range(1,49):
    row=rows[str(i)]
    source += f" {i}: {dict(deep=row['deep'],daily=row['daily'])!r},\n"
source += "}\n"
ast.parse(source)
if a.apply:
    target.write_text(source,encoding="utf-8")
    print(f"Imported {volume}. Run PDF smoke checks and review output before updating lib/print-ready.js.")
else:
    print(f"Validated {volume}: 48 deep prompts, 336 daily prompts. No files changed.")
