import worker from "../../lib/worker.js";
import { ORDERS } from "../../lib/kv.js";
import { printFile, printRuntimeReady } from "../../lib/netlify-print.mjs";

export const config = { path: ["/api/*", "/admin", "/admin/*"] };

export default async function handler(request, context) {
  const url = new URL(request.url);
  url.pathname = url.pathname.replace(/^\/api(?=\/|$)/, "") || "/";
  const site = process.env.SITE_URL || new URL(request.url).origin;
  const env = { ...process.env, ORDERS, SITE_URL: site, ALLOWED_ORIGIN: process.env.ALLOWED_ORIGIN || site, LULU_AUTO: "0" };
  if (url.pathname === "/print-file") return printFile(url, request.method, env);
  if (url.pathname === "/checkout" && request.method === "POST") {
    // Never accept payment until storage, Stripe and the print runtime have been configured and verified.
    const required = ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET", "ADMIN_TOKEN", "LULU_CLIENT_KEY", "LULU_CLIENT_SECRET", "LULU_CONTACT_EMAIL"];
    const liveStripe = /^(sk|rk)_live_/.test(env.STRIPE_SECRET_KEY || "");
    const sandboxStripe = /^(sk|rk)_test_/.test(env.STRIPE_SECRET_KEY || "");
    const matchingModes = (liveStripe && env.LULU_ENV === "live") ||
      (sandboxStripe && env.LULU_ENV === "sandbox");
    if (!matchingModes || env.LETTERS_CHECKOUT_ENABLED !== "1" || !required.every(k => env[k]) ||
        !(env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL) ||
        !(env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN) ||
        !await printRuntimeReady()) {
      return Response.json({ error: "Checkout is temporarily unavailable while we restore order fulfilment." }, { status: 503, headers: { "Cache-Control": "no-store" } });
    }
  }
  const init = { method: request.method, headers: request.headers };
  if (!["GET", "HEAD"].includes(request.method)) init.body = await request.arrayBuffer();
  const pending = [];
  const ctx = { waitUntil: p => pending.push(Promise.resolve(p).catch(() => {})) };
  try {
    const response = await worker.fetch(new Request(url, init), env, ctx);
    await Promise.allSettled(pending);
    return response;
  } catch (error) {
    console.error("Letters function failed", error?.name);
    return Response.json({ error: "Service temporarily unavailable." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
