import worker from "../../lib/worker.js";
import { ORDERS } from "../../lib/kv.js";

// Preserve the original API paths. The Python PDF generator needs a separate
// supported runtime before this deployment can accept new paid orders.
export const config = { path: ["/api/*", "/admin", "/admin/*"] };

export default async function handler(request, context) {
  const url = new URL(request.url);
  url.pathname = url.pathname.replace(/^\/api(?=\/|$)/, "") || "/";
  if (url.pathname === "/print-file") {
    return new Response("Print file service is not available on this host yet.", { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  if (url.pathname === "/checkout" && request.method === "POST") {
    return Response.json({ error: "Checkout is temporarily unavailable while we restore order fulfilment." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  const site = process.env.SITE_URL || new URL(request.url).origin;
  const env = { ...process.env, ORDERS, SITE_URL: site, ALLOWED_ORIGIN: process.env.ALLOWED_ORIGIN || site, LULU_AUTO: "0" };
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
