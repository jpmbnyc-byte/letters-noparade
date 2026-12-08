import assert from "node:assert/strict";
import { Readable } from "node:stream";
import { webcrypto } from "node:crypto";
import webPush from "web-push";
globalThis.crypto ??= webcrypto;

// in-memory Upstash REST (GET SET DEL SCAN with paging), plus a Stripe stub
const db = new Map(), ttl = new Map(); let stripeBody, stripeResponse, calls = 0;
const realFetch = globalThis.fetch;
globalThis.fetch = async (u, init) => {
  u = String(u);
  if (u === "https://redis.test") {
    assert.equal(init.headers.Authorization, "Bearer rtok"); const [c, ...a] = JSON.parse(init.body); calls++;
    if (c === "GET") return Response.json({ result: db.get(a[0]) ?? null });
    if (c === "SET") { if (a[2] === "NX" && db.has(a[0])) return Response.json({result:null}); db.set(a[0], a[1]); if (a[2] === "EX") ttl.set(a[0], Number(a[3])); return Response.json({ result: "OK" }); }
    if (c === "EVAL") {
      const [script, count, key, expected, value] = a;
      assert.equal(count, 1);
      const matches = db.get(key) === expected;
      if (script.includes(" ~= ") ? !matches : matches) return Response.json({ result: null });
      db.set(key, value);
      return Response.json({ result: "OK" });
    }
    if (c === "DEL") { db.delete(a[0]); return Response.json({ result: 1 }); }
    if (c === "SCAN") { const all = [...db.keys()].filter(k => k.startsWith(a[2].replace(/\\(.)/g, "$1").slice(0, -1))).sort(); const i = Number(a[0]), page = all.slice(i, i + 2);
      return Response.json({ result: [i + 2 >= all.length ? "0" : String(i + 2), page] }); }   // pages of 2 to exercise the cursor loop
  }
  if (u === "https://api.stripe.com/v1/checkout/sessions") {
    assert.equal(new Headers(init.headers).get("Stripe-Version"), "2026-09-30.endive");
    stripeBody = new URLSearchParams(init.body);
    assert.ok([...stripeBody.keys()].every(key => !key.startsWith("payment_method_types")));
    return stripeResponse ?? Response.json({ url: "https://checkout.stripe.test/c/1" });
  }
  return new Response("ok");
};
process.env.KV_REST_API_URL = "https://redis.test"; process.env.KV_REST_API_TOKEN = "rtok";
process.env.STRIPE_SECRET_KEY = "sk_test"; process.env.STRIPE_WEBHOOK_SECRET = "whsec_t"; process.env.ADMIN_TOKEN = "adm";
const { default: handler } = await import("./api/index.js");

const call = async (method, path, body, headers = {}) => {
  const raw = body == null ? "" : typeof body === "string" ? body : JSON.stringify(body);
  const req = Readable.from(raw ? [Buffer.from(raw)] : []); Object.assign(req, { method, url: path, headers: { host: "letters.test", "x-forwarded-proto": "https", ...headers } });
  const out = { headers: {} }; const res = { setHeader: (k, v) => (out.headers[k.toLowerCase()] = v), end: b => { out.body = b ? b.toString() : ""; out.done(); } };
  await new Promise(done => { out.done = done; Object.defineProperty(res, "statusCode", { set: v => (out.status = v), get: () => out.status }); handler(req, res); });
  return out;
};
// vercel.json rewrites /api/* and /admin/* to /api/index?route=<path>; the function must route them the same way.
assert.equal((await call("GET", "/api/index?route=admin/health")).status, 401);
assert.equal((await call("GET", "/api/index?route=admin")).status, 303);
assert.equal((await call("GET", "/admin")).status, 303);
assert.equal((await call("POST", "/api/index?route=checkout", { email: "a@b.co", lines: [] }, { "content-type": "application/json" })).status, 400);

// An admin page that fails says why (here: Redis unreachable) instead of a bare JSON error.
{ const keys = ["KV_REST_API_URL","KV_REST_API_TOKEN","UPSTASH_REDIS_REST_URL","UPSTASH_REDIS_REST_TOKEN"], saved = Object.fromEntries(keys.map(k => [k, process.env[k]]));
  const login = await call("POST", "/api/index?route=admin/login", "password=adm", { "content-type": "application/x-www-form-urlencoded" });
  const cookie = (login.headers["set-cookie"] || "").split(";")[0]; assert.ok(cookie, "signed in");
  for (const k of keys) delete process.env[k];
  const rr = await call("GET", "/api/index?route=admin", null, { cookie });
  for (const k of keys) if (saved[k] != null) process.env[k] = saved[k];
  assert.equal(rr.status, 500); assert.match(rr.body, /The admin page couldn't load/); assert.match(rr.body, /Redis is not connected/); }

const day = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
const book = (o = {}) => ({ kind: "book", volume: "god", months: 12, mode: "deep", name: "Marielle", start_date: day, tz: "America/New_York", qty: 1, ...o });

let r = await call("POST", "/api/checkout", { email: "a@b.co", lines: [book(), book({ volume: "god", qty: 2 })] }, { "content-type": "application/json" });
assert.equal(r.status, 200, r.body); const co = JSON.parse(r.body); assert.equal(co.url, "https://checkout.stripe.test/c/1"); assert.equal(co.totals.subtotal, 14400);
// All three volumes are written, so each one and the trilogy can be ordered; an unwritten edition is refused.
for (const volume of ["future","body"]) assert.equal((await call("POST","/api/checkout",{email:"a@b.co",lines:[book({volume})]})).status,200);
assert.equal((await call("POST","/api/checkout",{email:"a@b.co",lines:[book({kind:"set"})]})).status,200);
{ const { READY } = await import("./lib/print-ready.js"); const saved = { ...READY }; READY.body = 1;
  assert.equal((await call("POST","/api/checkout",{email:"a@b.co",lines:[book({volume:"body"})]})).status,409);
  assert.equal((await call("POST","/api/checkout",{email:"a@b.co",lines:[book({kind:"set"})]})).status,409);
  Object.assign(READY, saved); }
assert.equal((await call("POST","/api/checkout",{email:"a@b.co",lines:[book({start_date:day.slice(0,8)+"99"})]})).status,400);
assert.equal((await call("GET","/api/admin/health")).status,401);
const health=JSON.parse((await call("GET","/api/admin/health",null,{authorization:"Bearer adm"})).body); assert.equal(health.checks.storage,true); assert.equal(health.checks.trilogyPrintable,true); assert.equal(health.checks.stripeLiveKey,false);
const id = stripeBody.get("metadata[order_id]"); assert.ok(db.has("pending:" + id)); assert.equal(ttl.get("pending:" + id), 259200);
assert.equal(stripeBody.get("success_url"), `https://letters.test/thank-you/?order=${id}&session_id={CHECKOUT_SESSION_ID}`);          // SITE_URL falls back to the request host
assert.equal((await call("POST", "/api/checkout", { email: "a@b.co", lines: [] })).status, 400);

assert.equal(stripeBody.get("allowed_payment_method_types[0]"),"card");
assert.equal(stripeBody.get("allowed_payment_method_types[1]"),"link");
{
  const log = console.error, diagnostics = [];
  console.error = (...args) => diagnostics.push(args);
  try {
    stripeResponse = Response.json({
      error: { type: "invalid_request_error", code: "parameter_unknown", param: "success_url", message: "Private Stripe response" }
    }, { status: 400, headers: { "request-id": "req_example" } });
    for (const response of [stripeResponse, new Response("Upstream unavailable", { status: 503 })]) {
      stripeResponse = response;
      const failed = await call("POST", "/api/checkout", { email: "a@b.co", lines: [book()] });
      assert.equal(failed.status, 502);
      assert.deepEqual(JSON.parse(failed.body), { error: "Checkout could not start." });
      assert.ok(!db.has("pending:" + stripeBody.get("metadata[order_id]")));
    }
    const { orderId, ...details } = diagnostics[0][1];
    assert.match(orderId, /^LTG-[A-F0-9]{8}$/);
    assert.deepEqual(details, {
      status: 400, requestId: "req_example",
      type: "invalid_request_error", code: "parameter_unknown", param: "success_url"
    });
    assert.equal(diagnostics[1]?.[1].status, 503);
  } finally {
    console.error = log;
    stripeResponse = undefined;
  }
}
assert.equal(JSON.parse((await call("POST","/api/payment-status",{order:id,session_id:"cs_test_fake"})).body).confirmed,false);
const key = await crypto.subtle.importKey("raw", new TextEncoder().encode("whsec_t"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
const sign = async (b, t) => [...new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${t}.${b}`)))].map(x => x.toString(16).padStart(2, "0")).join("");
const ev = (oid, sid) => JSON.stringify({ type: "checkout.session.completed", data: { object: { id: sid, payment_status: "paid", amount_total: 15300, metadata: { order_id: oid },
  customer_details: { email: "a@b.co" }, shipping_details: { name: "A B", address: { line1: "1 Broadway", city: "Bayonne", state: "NJ", postal_code: "07002", country: "US" } } } } });
const wh = async e => { const t = Math.floor(Date.now() / 1000); return call("POST", "/api/stripe-webhook", e, { "stripe-signature": `t=${t},v1=${await sign(e, t)}` }); };
assert.equal((await wh(ev(id, "cs_test_1"))).status, 200); assert.equal((await wh(ev(id, "cs_test_1"))).status, 200);   // twice
assert.ok(db.has("order:" + id) && !db.has("pending:" + id));
assert.equal(JSON.parse((await call("POST","/api/payment-status",{order:id,session_id:"cs_test_1"})).body).confirmed,true);
assert.equal(JSON.parse((await call("POST","/api/payment-status",{order:id,session_id:"cs_test_wrong"})).body).confirmed,false);
assert.equal((await call("POST", "/api/stripe-webhook", ev(id, "cs_2"), { "stripe-signature": "t=1,v1=00" })).status, 400);
await wh(ev("LTG-GONE", "cs_3"));

assert.equal((await call("GET", "/api/admin/orders")).status, 401);
const list = JSON.parse((await call("GET", "/api/admin/orders", null, { authorization: "Bearer adm" })).body);
assert.equal(list.length, 2); assert.equal(list.find(o => o.id === "LTG-GONE").status, "needs_attention");
assert.equal((await call("POST", `/api/admin/orders/${id}/done`, "", { authorization: "Bearer adm" })).status, 200);
assert.equal(JSON.parse((await call("GET", "/api/admin/orders", null, { authorization: "Bearer adm" })).body).length, 1);

assert.equal((await call("POST", "/api/subscribe", { email: "Reader@Example.com" })).status, 200); assert.ok(db.has("sub:reader@example.com"));
assert.equal((await call("POST", "/api/contact", { name: "A", email: "a@b.co", topic: "order", message: "Where is my book?" })).status, 200);
assert.equal(JSON.parse((await call("GET", "/api/admin/messages", null, { authorization: "Bearer adm" })).body).length, 1);
assert.equal((await call("OPTIONS", "/api/checkout")).status, 200);
assert.equal((await call("GET", "/api/nothing")).status, 404);
// owner's orders page
r = await call("GET", "/admin"); assert.equal(r.status, 303); assert.equal(r.headers.location, "/admin/login");
assert.equal((await call("GET", "/api/admin/order/" + id)).status, 303);                       // same page via the /api path
assert.match((await call("GET", "/admin/login")).body, /Sign in/);
assert.equal((await call("POST", "/admin/login", "password=nope", { "content-type": "application/x-www-form-urlencoded" })).status, 401);
r = await call("POST", "/admin/login", "password=adm", { "content-type": "application/x-www-form-urlencoded" });
assert.equal(r.status, 303); const cookie = r.headers["set-cookie"].split(";")[0]; assert.match(r.headers["set-cookie"], /HttpOnly; Secure; SameSite=Lax/);
assert.equal((await call("GET", "/admin", null, { cookie: "ltg_admin=9999999999.forged" })).status, 303);
r = await call("GET", "/admin?view=all", null, { cookie }); assert.equal(r.status, 200);
assert.match(r.body, new RegExp(id)); assert.match(r.body, /LTG-GONE/); assert.match(r.body, /Needs attention/); assert.equal(r.headers["x-robots-tag"], "noindex, nofollow");
r = await call("GET", "/admin/order/" + id, null, { cookie }); assert.match(r.body, /Letters to God, 12 moons/); assert.match(r.body, /Bayonne, NJ, 07002/); assert.match(r.body, /for Marielle/);
const form = "status=shipped&printer_order_id=RPI-123&carrier=USPS&tracking_number=9400+1000&tracking_url=&note=Left+the+printer";
r = await call("POST", "/admin/order/" + id, form, { cookie, "content-type": "application/x-www-form-urlencoded", origin: "https://letters.test" });
assert.equal(r.status, 303);
const saved = JSON.parse(db.get("order:" + id));
assert.equal(saved.status, "shipped"); assert.equal(saved.printer_order_id, "RPI-123"); assert.ok(saved.shipped_at);
assert.equal(saved.tracking.url, "https://tools.usps.com/go/TrackConfirmAction?tLabels=94001000");
assert.equal(saved.history.at(-1).note, "Left the printer");
assert.match((await call("GET", "/admin/order/" + id, null, { cookie })).body, /Track USPS 94001000/);
assert.equal((await call("POST", "/admin/order/" + id, "status=delivered", { cookie, "content-type": "application/x-www-form-urlencoded", origin: "https://evil.test" })).status, 403);
r = await call("POST", "/admin/order/" + id, "status=shipped&carrier=Other&tracking_number=X1&tracking_url=javascript:alert(1)", { cookie, "content-type": "application/x-www-form-urlencoded" });
assert.equal(JSON.parse(db.get("order:" + id)).tracking.url, "");                               // only https links are kept
assert.match((await call("GET", "/admin?view=messages", null, { cookie })).body, /Where is my book/);
assert.equal((await call("GET", "/api/admin/orders", null, { cookie })).status, 401);          // JSON routes still need the Bearer token
assert.equal((await call("GET", "/admin/logout")).headers["set-cookie"].includes("Max-Age=0"), true);

// Only the signed-in owner can manage phone alerts. Stripe retries must not create duplicate alerts.
{
  const options = { cookie, origin: "https://letters.test", "content-type": "application/json" };
  const enrollment = body => call("POST", "/api/index?route=admin/push", body, options);
  const keys = webPush.generateVAPIDKeys();
  const subscription = {
    endpoint: "https://web.push.apple.com/device-fixture",
    keys: { p256dh: webPush.generateVAPIDKeys().publicKey, auth: Buffer.alloc(16).toString("base64url") },
  };
  const sent = [];
  const realSend = webPush.sendNotification;
  const previous = Object.fromEntries(["PUSH_PUBLIC_KEY", "PUSH_PRIVATE_KEY", "LULU_AUTO"].map(key => [key, process.env[key]]));
  Object.assign(process.env, { PUSH_PUBLIC_KEY: keys.publicKey, PUSH_PRIVATE_KEY: keys.privateKey, LULU_AUTO: "0" });
  webPush.sendNotification = async (device, payload, config) => {
    const request = webPush.generateRequestDetails(device, payload, config);
    assert.equal(request.method, "POST");
    sent.push(JSON.parse(payload));
  };
  try {
    assert.equal((await call("POST", "/admin/push", { action: "subscribe", subscription }, { "content-type": "application/json" })).status, 401);
    assert.equal((await call("POST", "/admin/push", { action: "subscribe", subscription }, { ...options, origin: "https://evil.test" })).status, 403);
    assert.equal((await enrollment({ action: "subscribe", subscription: { ...subscription, endpoint: "https://web.push.apple.com.example.com/device" } })).status, 400);
    assert.equal((await enrollment({ action: "subscribe", subscription })).status, 200);
    assert.match((await call("GET", "/admin", null, { cookie })).body, /Enable notifications/);
    assert.equal((await enrollment({ action: "test", endpoint: subscription.endpoint })).status, 200);
    assert.match(sent.shift().body, /Test notification/);

    const checkout = await call("POST", "/api/checkout", { email: "a@b.co", lines: [book()] });
    assert.equal(checkout.status, 200);
    const pushOrder = JSON.parse(checkout.body).id;
    const event = ev(pushOrder, "cs_test_PushFixture");
    assert.equal((await wh(event)).status, 200);
    assert.equal((await wh(event)).status, 200);
    assert.deepEqual(sent, [{
      title: "Test order paid",
      body: `${pushOrder} · $153.00 · Awaiting proof approval.`,
      path: `/admin/order/${pushOrder}`,
      tag: pushOrder,
    }]);
    assert.equal((await enrollment({ action: "unsubscribe", endpoint: subscription.endpoint })).status, 200);
    assert.equal((await enrollment({ action: "test", endpoint: subscription.endpoint })).status, 404);
  } finally {
    webPush.sendNotification = realSend;
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}
// Deletion removes the stored order and reserves its ID against delayed Stripe or printer writes.
{
  const headers = { cookie, origin: "https://letters.test", "content-type": "application/x-www-form-urlencoded" };
  const checkout = await call("POST", "/api/checkout", { email: "delete-test@example.com", lines: [book()] });
  const orderId = JSON.parse(checkout.body).id;
  const orderPath = "/admin/order/" + orderId;
  const event = ev(orderId, "cs_test_DeleteFixture");
  await wh(event);
  const stale = db.get("order:" + orderId);
  assert.match((await call("GET", orderPath, null, { cookie })).body, /Delete test order/);
  assert.equal((await call("GET", orderPath + "/delete")).status, 303);
  assert.match((await call("GET", orderPath + "/delete", null, { cookie })).body, /Permanently delete order/);
  assert.equal(db.get("order:" + orderId), stale);
  const submitDelete = id => call("POST", "/admin/order/" + id + "/delete", "confirm=" + id, headers);
  assert.equal((await call("POST", orderPath + "/delete", "", headers)).status, 400);
  assert.equal((await call("POST", orderPath + "/delete", "confirm=" + orderId, { ...headers, origin: "https://evil.test" })).status, 403);
  db.set("lock:lulu:" + orderId, "1");
  assert.equal((await submitDelete(orderId)).status, 409);
  db.delete("lock:lulu:" + orderId);
  assert.equal((await submitDelete(orderId)).status, 303);
  assert.equal(db.get("order:" + orderId), "purged");
  assert.equal((await wh(event)).status, 200);
  const { ORDERS } = await import("./lib/kv.js");
  assert.equal(await ORDERS.put("order:" + orderId, stale), null);
  assert.equal((await call("GET", orderPath, null, { cookie })).status, 404);
  assert.doesNotMatch((await call("GET", "/admin?view=all", null, { cookie })).body, new RegExp(orderId));
  const remaining = await call("GET", "/api/admin/orders", null, { authorization: "Bearer adm" });
  assert.equal(remaining.status, 200);
  assert.ok(JSON.parse(remaining.body).every(order => order.id !== orderId));

  const manual = "LTG-A0B0C0D0", live = "LTG-D0C0B0A0";
  db.set("order:" + manual, JSON.stringify({ id: manual, status: "paid", source: "manual" }));
  assert.match((await call("GET", "/admin/order/" + manual + "/delete", null, { cookie })).body, /Delete manual order/);
  assert.equal((await submitDelete(manual)).status, 303);

  const paidOrder = { id: live, status: "paid", session: "cs_live_KeepFixture" };
  db.set("order:" + live, JSON.stringify(paidOrder));
  assert.equal((await submitDelete(live)).status, 409);
  paidOrder.status = "refunded";
  paidOrder.lulu = { job_id: 2001, env: "live", status: "IN_PRODUCTION" };
  db.set("order:" + live, JSON.stringify(paidOrder));
  assert.equal((await submitDelete(live)).status, 409);
  paidOrder.lulu.status = "CANCELED";
  db.set("order:" + live, JSON.stringify(paidOrder));
  assert.match((await call("GET", "/admin/order/" + live + "/delete", null, { cookie })).body, /Purge cancelled order/);
  assert.equal((await submitDelete(live)).status, 303);
}
console.log("vercel adapter tests passed;", calls, "redis calls");
