// One Vercel Function for every /api/* and /admin route. vercel.json rewrites those paths here as ?route=<path>,
// because catch-all file names like [...path].js only route in Next.js projects. It runs the same handler as the Cloudflare Worker (lib/worker.js) on Redis instead of KV.
//   POST /api/checkout  /api/stripe-webhook  /api/subscribe  /api/contact      GET /api/admin/orders  /api/admin/messages  /api/admin/subscribers
import worker from "../lib/worker.js";
import { ORDERS } from "../lib/kv.js";

export default async function handler(req, res) {
  try {
    const chunks = []; for await (const c of req) chunks.push(c);            // raw body: the Stripe signature is checked against it
    const raw = Buffer.concat(chunks);
    const proto = req.headers["x-forwarded-proto"] || "https", host = req.headers["x-forwarded-host"] || req.headers.host;
    const url = new URL((req.url || "/").replace(/^\/api(?=\/|\?|$)/, "") || "/", `${proto}://${host}`);
    if (url.pathname === "/index" || url.pathname === "/") {                    // rewritten: the real path is in ?route=
      const route = url.searchParams.get("route");
      if (route != null) { url.searchParams.delete("route"); url.pathname = "/" + route.replace(/^\/+/, ""); }
    }
    const headers = new Headers(); for (const [k, v] of Object.entries(req.headers)) if (v != null) headers.set(k, Array.isArray(v) ? v.join(", ") : v);
    const init = { method: req.method, headers }; if (!["GET", "HEAD"].includes(req.method)) init.body = raw;
    const site = process.env.SITE_URL || `${proto}://${host}`;
    const env = { ...process.env, ORDERS, SITE_URL: site, ALLOWED_ORIGIN: process.env.ALLOWED_ORIGIN || site };
    const pending = []; const ctx = { waitUntil: p => pending.push(Promise.resolve(p).catch(() => {})) };
    const r = await worker.fetch(new Request(url, init), env, ctx);
    await Promise.allSettled(pending);                                        // finish notification pings before the function freezes
    res.statusCode = r.status; r.headers.forEach((v, k) => res.setHeader(k, v));
    res.end(Buffer.from(await r.arrayBuffer()));
  } catch (e) {
    console.error(e);
    res.statusCode = 500;
    if (/^\/(api\/)?(index\?route=)?admin/.test(req.url || "")) {          // the owner's pages: say what went wrong (config errors, never secrets)
      const msg = String(e && e.message || e).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]).slice(0, 300);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(`<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><title>Admin error</title><body style="font:16px/1.5 system-ui;padding:24px;max-width:560px"><h1 style="font-size:20px">The admin page couldn't load</h1><p>${msg}</p><p><a href="/admin">Try again</a></p>`);
      return;
    }
    res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify({ error: "Server error." }));
  }
}
