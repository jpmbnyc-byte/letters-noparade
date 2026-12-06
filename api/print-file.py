# Builds one Lulu print file (interior or cover PDF) for one book, on request.
#
#   GET /api/print-file?k=interior&v=god&m=12&mo=deep&s=2026-12-08&tz=America/New_York&n=Marielle&e=<expiry>&sig=<hmac>
#
# Lulu downloads each order's files from these links. The link is signed by the checkout function (lib/lulu.js) with
# PRINT_FILE_SECRET (falls back to ADMIN_TOKEN), so nobody can use this endpoint to make books without an order.
# The PDF is rebuilt from the same inputs every time, so nothing has to be stored.
import hashlib, hmac, os, sys, time
from http.server import BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "print"))
import build  # noqa: E402  (registers fonts on import)

FIELDS = ("k", "v", "m", "mo", "s", "tz", "n", "e")


def secret():
    return os.environ.get("PRINT_FILE_SECRET") or os.environ.get("ADMIN_TOKEN") or ""


def signature(q):
    msg = "print-file:v1|" + "|".join(q.get(f, "") for f in FIELDS)
    return hmac.new(secret().encode(), msg.encode(), hashlib.sha256).hexdigest()


class handler(BaseHTTPRequestHandler):
    def _send(self, status, body, ctype="text/plain; charset=utf-8", extra=None):
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "private, no-store")
        self.send_header("X-Robots-Tag", "noindex, nofollow")
        for k, v in (extra or {}).items():
            self.send_header(k, v)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        q = {k: v[0] for k, v in parse_qs(urlparse(self.path).query, keep_blank_values=True).items()}
        if not secret():
            return self._send(503, b"PRINT_FILE_SECRET or ADMIN_TOKEN is not set")
        if not hmac.compare_digest(q.get("sig", ""), signature(q)):
            return self._send(403, b"bad signature")
        try:
            if int(q.get("e", "0")) < time.time():
                return self._send(410, b"link expired")
            pdf = build.render(q["k"], q["v"], int(q["m"]), q["mo"], q.get("n", ""), q["s"], q["tz"])
        except build.NotPrintable as e:
            return self._send(422, str(e).encode())
        except (KeyError, ValueError) as e:
            return self._send(400, ("bad request: " + str(e)).encode())
        name = f'{q["v"]}-{q["m"]}mo-{q["k"]}.pdf'
        self._send(200, pdf, "application/pdf", {"Content-Disposition": f'inline; filename="{name}"'})
