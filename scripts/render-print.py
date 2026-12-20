"""Private subprocess bridge; input arrives only after the Node HMAC check."""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent / "print"))
import build

try:
    q = json.load(sys.stdin)
    pdf = build.render(q["k"], q["v"], int(q["m"]), q["mo"], q["n"], q["s"], q["tz"])
    sys.stdout.buffer.write(pdf)
except build.NotPrintable:
    sys.exit(22)
except (KeyError, ValueError, TypeError):
    sys.exit(40)
