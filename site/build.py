"""Build the store's public/ folder from site/app.js and site/app.css.

    pip install playwright && python -m playwright install chromium   (once)
    python site/build.py            # hash the assets, update every page, pre-render each page's HTML
    python site/build.py --shots    # also save phone and desktop screenshots to site/shots/

Edit site/app.js and site/app.css, never the hashed copies in public/assets/ (they are replaced on every build).
Pre-rendering runs the real app in headless Chrome and saves what it draws into each page's index.html, so search
engines, link previews and visitors without JavaScript see the current page (and the current moon), not an old one.
"""
import argparse, functools, hashlib, http.server, os, re, shutil, sys, threading

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB, SITE, ASSETS = os.path.join(ROOT, "public"), os.path.join(ROOT, "site"), os.path.join(ROOT, "public", "assets")
PRELOAD = ('<link rel="preload" href="/assets/fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>'
           '<link rel="preload" href="/assets/fonts/ibm-plex-mono-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>')


def hashed(name, ext):
    src = os.path.join(SITE, f"{name}.{ext}")
    data = open(src, "rb").read()
    out = f"{name}.{hashlib.md5(data).hexdigest()[:8]}.{ext}"
    for f in os.listdir(ASSETS):
        if re.fullmatch(rf"{name}\.[0-9a-f]{{8}}\.{ext}", f) and f != out:
            os.remove(os.path.join(ASSETS, f))
    shutil.copyfile(src, os.path.join(ASSETS, out))
    return out


def pages():
    for d, _, files in os.walk(PUB):
        for f in files:
            if f.endswith(".html"):
                yield os.path.join(d, f)


def route_of(path):
    rel = os.path.relpath(path, PUB).replace(os.sep, "/")
    if rel == "404.html": return "/this-page-does-not-exist/"
    return "/" + rel[: -len("index.html")]


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--shots", action="store_true"); a = ap.parse_args()
    css, js = hashed("app", "css"), hashed("app", "js")
    for p in pages():
        h = open(p, encoding="utf-8").read()
        h = re.sub(r"/assets/app\.[0-9a-f]{8}\.css", "/assets/" + css, h)
        h = re.sub(r"/assets/app\.[0-9a-f]{8}\.js", "/assets/" + js, h)
        h = re.sub(r'<link rel="preconnect" href="https://fonts\.(googleapis|gstatic)\.com"[^>]*>', "", h)
        h = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/[^"]*">', "", h)
        if "archivo-latin-wdth-normal.woff2" not in h:
            h = h.replace('<link rel="stylesheet" href="/assets/app.', PRELOAD + '<link rel="stylesheet" href="/assets/app.', 1)
        open(p, "w", encoding="utf-8").write(h)
    print("assets:", css, js)

    from playwright.sync_api import sync_playwright
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=PUB))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_address[1]}"
    shots = os.path.join(SITE, "shots"); errors = []
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 1366, "height": 900}, reduced_motion="reduce")
        pg = ctx.new_page(); pg.on("pageerror", lambda e: errors.append(str(e)))
        for p in sorted(pages()):
            r = route_of(p)
            if p.endswith("404.html"):
                pg.goto(base + "/404.html")
                pg.evaluate("history.replaceState({}, '', '/this-page-does-not-exist/'); dispatchEvent(new PopStateEvent('popstate'))")
            else:
                pg.goto(base + r)
            pg.wait_for_function("window.__rendered !== undefined")
            inner = pg.evaluate("document.getElementById('app').innerHTML")
            inner = re.sub(r'\b(class="[^"]*?)\s*\breveal\b', r"\1", inner)   # no-JS readers: nothing waits to fade in
            h = open(p, encoding="utf-8").read()
            h = re.sub(r'(<div id="app">).*?(</div><noscript>)', lambda m: m.group(1) + inner + m.group(2), h, flags=re.S)
            title = pg.title()
            h = re.sub(r"<title>.*?</title>", lambda m: f"<title>{title}</title>", h, count=1, flags=re.S)
            open(p, "w", encoding="utf-8").write(h)
            print("rendered", r)
        if a.shots:
            os.makedirs(shots, exist_ok=True)
            for name, vp, mobile in (("desktop", {"width": 1440, "height": 900}, False), ("phone", {"width": 390, "height": 844}, True)):
                c = b.new_context(viewport=vp, device_scale_factor=1, is_mobile=mobile, has_touch=mobile)
                q = c.new_page(); q.on("pageerror", lambda e: errors.append(str(e)))
                for r in ["/", "/shop/", "/books/letters-to-god/", "/books/the-trilogy/", "/about/", "/faqs/"]:
                    q.goto(base + r); q.wait_for_function("window.__rendered !== undefined"); q.wait_for_timeout(1800)
                    q.evaluate("document.querySelectorAll('.reveal').forEach(e => e.classList.add('in')); document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager')")
                    q.wait_for_load_state("networkidle"); q.wait_for_timeout(1500)
                    slug = r.strip("/").replace("/", "_") or "home"
                    q.screenshot(path=os.path.join(shots, f"{name}_{slug}.png"), full_page=True)
                    over = q.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
                    if over > 0: errors.append(f"{name} {r}: page is {over}px wider than the screen")
                c.close()
        b.close()
    srv.shutdown()
    if errors:
        print("PROBLEMS:\n  " + "\n  ".join(errors)); sys.exit(1)
    print("ok")


if __name__ == "__main__":
    main()
