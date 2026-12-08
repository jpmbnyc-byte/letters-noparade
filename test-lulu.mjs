// Paid order → Lulu print job → status updates → tracking email, against fake Redis, Stripe, Lulu and Resend.
//   node test-lulu.mjs        (also checks that the print-file links are accepted by api/print-file.py, if python3 + reportlab are installed)
import assert from "node:assert/strict";
import { Readable } from "node:stream";
import { webcrypto } from "node:crypto";
import { execFileSync } from "node:child_process";
globalThis.crypto ??= webcrypto;

const db = new Map(); const sent = { lulu: [], email: [], tokens: 0, hooks: [] }; let luluFail = false, luluJob = 1000;
globalThis.fetch = async (u, init = {}) => {
  u = String(u);
  if (u === "https://redis.test") {
    const [c, ...a] = JSON.parse(init.body);
    if (c === "GET") return Response.json({ result: db.get(a[0]) ?? null });
    if (c === "SET") { if (a.includes("NX") && db.has(a[0])) return Response.json({ result: null }); db.set(a[0], a[1]); return Response.json({ result: "OK" }); }
    if (c === "EVAL") {
      const [script, count, key, expected, value] = a;
      assert.equal(count, 1);
      if (script.includes(" ~= ") ? db.get(key) !== expected : db.get(key) === expected) return Response.json({ result: null });
      db.set(key, value);
      return Response.json({ result: "OK" });
    }
    if (c === "DEL") { db.delete(a[0]); return Response.json({ result: 1 }); }
    if (c === "SCAN") { const p = a[2].replace(/\\(.)/g, "$1").slice(0, -1); return Response.json({ result: ["0", [...db.keys()].filter(k => k.startsWith(p))] }); }
  }
  if (u.startsWith("https://api.sandbox.lulu.com/auth/")) {
    sent.tokens++; assert.equal(init.headers.Authorization, "Basic " + btoa("lkey:lsecret")); assert.equal(init.body, "grant_type=client_credentials");
    return Response.json({ access_token: "tok", expires_in: 3600 });
  }
  if (u === "https://api.sandbox.lulu.com/print-jobs/" && init.method === "POST") {
    assert.equal(init.headers.Authorization, "Bearer tok");
    if (luluFail) return Response.json({ shipping_address: { detail: { errors: [{ path: "postcode", message: "invalid" }] } } }, { status: 400 });
    const b = JSON.parse(init.body);
    const missingPackage = b.line_items.findIndex(item => !item.printable_normalization?.pod_package_id);
    if (missingPackage !== -1) {
      return Response.json({
        line_items: { [missingPackage]: { printable_normalization: { pod_package_id: ["This field is required."] } } }
      }, { status: 400 });
    }
    sent.lulu.push(b);
    return Response.json({ id: ++luluJob, status: { name: "CREATED" }, external_id: b.external_id }, { status: 201 });
  }
  if (u.startsWith("https://api.sandbox.lulu.com/print-jobs/") && init.method === "GET") {
    const id = u.split("/").at(-2);
    return Response.json({ id: Number(id), external_id: jobOrder[id], status: { name: "IN_PRODUCTION" } });
  }
  if (u === "https://api.sandbox.lulu.com/webhooks/") { sent.hooks.push(JSON.parse(init.body)); return Response.json({ id: "wh_1", ...JSON.parse(init.body) }, { status: 201 }); }
  if (u === "https://api.resend.com/emails") { sent.email.push(JSON.parse(init.body)); return Response.json({ id: "em_1" }); }
  if (u.startsWith("https://api.stripe.com/")) return Response.json({ url: "https://checkout.stripe.test/c/1" });
  return new Response("ok");
};
const jobOrder = {};
Object.assign(process.env, {
  KV_REST_API_URL: "https://redis.test", KV_REST_API_TOKEN: "rtok", STRIPE_SECRET_KEY: "sk_test", STRIPE_WEBHOOK_SECRET: "whsec_t",
  ADMIN_TOKEN: "adm", SITE_URL: "https://letters.test", LULU_CLIENT_KEY: "lkey", LULU_CLIENT_SECRET: "lsecret",
  LULU_CONTACT_EMAIL: "jp@noparade.store", RESEND_API_KEY: "re_x", EMAIL_FROM: "Letters to God <orders@noparade.store>", CRON_SECRET: "cron",
});
const { default: handler } = await import("./api/index.js");
const { READY } = await import("./lib/print-ready.js");
const { fileUrl } = await import("./lib/lulu.js");

const call = async (method, path, body, headers = {}) => {
  const raw = body == null ? "" : typeof body === "string" ? body : JSON.stringify(body);
  const req = Readable.from(raw ? [Buffer.from(raw)] : []); Object.assign(req, { method, url: path, headers: { host: "letters.test", "x-forwarded-proto": "https", ...headers } });
  const out = { headers: {} }; const res = { setHeader: (k, v) => (out.headers[k.toLowerCase()] = v), end: b => { out.body = b ? b.toString() : ""; out.done(); } };
  await new Promise(done => { out.done = done; Object.defineProperty(res, "statusCode", { set: v => (out.status = v), get: () => out.status }); handler(req, res); });
  return out;
};
const hex = async (secret, msg) => { const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg)))].map(x => x.toString(16).padStart(2, "0")).join(""); };
const day = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
const book = (o = {}) => ({ kind: "book", volume: "god", months: 12, mode: "deep", name: "Marielle", start_date: day, tz: "America/New_York", qty: 1, ...o });
const pay = async (lines, extra = {}, afterCheckout) => {
  const r = await call("POST", "/api/checkout", { email: "a@b.co", lines }, { "content-type": "application/json" }); assert.equal(r.status, 200, r.body);
  const id = JSON.parse(r.body).id;
  if (afterCheckout) afterCheckout();
  const e = JSON.stringify({ type: "checkout.session.completed", data: { object: { id: "cs_" + id, payment_status: "paid", amount_total: 5300, metadata: { order_id: id },
    customer_details: { email: "a@b.co", phone: "+1 201 555 0100" }, shipping_details: { name: "Ana Bobo", address: { line1: "1 Broadway", city: "Bayonne", state: "NJ", postal_code: "07002", country: "US" } }, ...extra } } });
  const t = Math.floor(Date.now() / 1000);
  assert.equal((await call("POST", "/api/stripe-webhook", e, { "stripe-signature": `t=${t},v1=${await hex("whsec_t", `${t}.${e}`)}` })).status, 200);
  return id;
};
const order = id => JSON.parse(db.get("order:" + id));

// 1. A paid Volume I order goes straight to Lulu, with signed file links and the customer's address.
const id1 = await pay([book(), book({ mode: "daily", qty: 2, name: "" })]);
let o = order(id1);
assert.equal(o.status, "sent_to_print"); assert.equal(o.lulu.job_id, 1001); assert.equal(o.lulu.env, "sandbox"); assert.equal(o.printer_order_id, "1001");
const job = sent.lulu[0]; jobOrder[1001] = id1;
assert.equal(job.external_id, id1); assert.equal(job.contact_email, "jp@noparade.store"); assert.equal(job.shipping_level, "MAIL");
assert.deepEqual(job.shipping_address, { name: "Ana Bobo", street1: "1 Broadway", city: "Bayonne", state_code: "NJ", postcode: "07002", country_code: "US", phone_number: "+1 201 555 0100", email: "a@b.co" });
assert.deepEqual(job.line_items.map(li => [li.title, li.quantity, li.external_id]), [["Letters to God, 12 moons · Marielle", 1, id1 + "-1"], ["Letters to God, 12 moons", 2, id1 + "-2"]]);
for (const item of job.line_items) {
  assert.equal(item.printable_normalization.pod_package_id, "0583X0827.BW.STD.CW.060UW444.MXX");
  assert.ok(!Object.hasOwn(item, "pod_package_id"));
}
const iurl = new URL(job.line_items[0].printable_normalization.interior.source_url);
assert.equal(iurl.origin + iurl.pathname, "https://letters.test/api/print-file");
assert.equal(iurl.searchParams.get("k"), "interior"); assert.equal(iurl.searchParams.get("n"), "Marielle"); assert.equal(iurl.searchParams.get("s"), day);
assert.equal(sent.tokens, 1);

// 2. Checkout refuses editions that aren't written (see test.mjs). If one stops being printable between
//    checkout and payment, the paid order is held, not sent. Simulated by lowering READY after checkout;
//    it stays lowered until 7b so the daily sweep leaves these orders alone.
sent.lulu.length = 0;
const savedReady = { ...READY };
const id2 = await pay([book({ volume: "body", months: 3 })], {}, () => { READY.body = 1; });
o = order(id2);
assert.equal(o.status, "needs_attention"); assert.equal(sent.lulu.length, 0); assert.match(o.history.at(-1).note, /Letters to My Body \(3 moons\) can't be printed yet: prompts are written for 1 of the 12/);
Object.assign(READY, savedReady);
o = order(await pay([book({ kind: "set" })], {}, () => { READY.body = 1; READY.future = 1; }));
assert.equal(o.status, "needs_attention"); assert.equal(sent.lulu.length, 0); assert.match(o.history.at(-1).note, /Letters to Future Me \(12 moons\).*Letters to My Body \(12 moons\)/);

// 3. Lulu refuses the job → Problem, with Lulu's reason; the owner can send it again from the order page.
luluFail = true;
const id3 = await pay([book({ months: 3 })]);
o = order(id3); assert.equal(o.status, "problem"); assert.match(o.lulu_error, /Lulu said 400/); assert.equal(o.lulu_tries, 1);
luluFail = false;
const login = await call("POST", "/admin/login", "password=adm", { "content-type": "application/x-www-form-urlencoded" });
const cookie = login.headers["set-cookie"].split(";")[0];
let r = await call("GET", "/admin/order/" + id3, null, { cookie });
assert.match(r.body, /Send to Lulu now/); assert.match(r.body, /Lulu said 400/);
r = await call("POST", `/admin/order/${id3}/lulu`, "action=send", { cookie, "content-type": "application/x-www-form-urlencoded", origin: "https://letters.test" });
assert.equal(r.status, 303); o = order(id3); assert.equal(o.status, "sent_to_print"); assert.equal(o.lulu.by, "owner"); jobOrder[o.lulu.job_id] = id3;
r = await call("POST", `/admin/order/${id3}/lulu`, "action=send", { cookie, "content-type": "application/x-www-form-urlencoded", origin: "https://letters.test" });
assert.equal(sent.lulu.length, 1);                                                    // already at Lulu: a second press does nothing

// 4. Lulu's status webhooks move the order along; SHIPPED stores tracking and emails the customer once.
const luluHook = async payload => { const raw = JSON.stringify(payload); return call("POST", "/api/lulu-webhook", raw, { "lulu-hmac-sha256": await hex("lsecret", raw) }); };
assert.equal((await call("POST", "/api/lulu-webhook", "{}", { "lulu-hmac-sha256": "00" })).status, 401);
await luluHook({ topic: "PRINT_JOB_STATUS_CHANGED", data: { id: 1001, external_id: id1, status: { name: "IN_PRODUCTION" } } });
assert.equal(order(id1).status, "printing");
const shipped = { topic: "PRINT_JOB_STATUS_CHANGED", data: { id: 1001, external_id: id1, status: { name: "SHIPPED" },
  line_items: [{ tracking_id: "9400111", tracking_urls: ["https://tools.usps.com/go/TrackConfirmAction?tLabels=9400111"], carrier_name: "USPS" }] } };
await luluHook(shipped); await luluHook(shipped);
o = order(id1);
assert.equal(o.status, "shipped"); assert.deepEqual(o.tracking, { carrier: "USPS", number: "9400111", url: "https://tools.usps.com/go/TrackConfirmAction?tLabels=9400111" });
assert.equal(sent.email.length, 1); assert.deepEqual(sent.email[0].to, ["a@b.co"]); assert.match(sent.email[0].subject, new RegExp(id1));
assert.match(sent.email[0].text, /Peace be with you, Ana\./); assert.match(sent.email[0].text, /tLabels=9400111/);
await luluHook({ topic: "PRINT_JOB_STATUS_CHANGED", data: { id: 1001, external_id: id1, status: { name: "IN_PRODUCTION" } } });
assert.equal(order(id1).status, "shipped");                                           // late, out-of-order updates never move it backwards
await luluHook({ topic: "PRINT_JOB_STATUS_CHANGED", data: { id: 999, external_id: id1, status: { name: "REJECTED" } } });
assert.equal(order(id1).status, "shipped");                                           // a job that isn't this order's is ignored

// 5. Rejected by Lulu → Problem, and it can be sent again.
await luluHook({ topic: "PRINT_JOB_STATUS_CHANGED", data: { id: order(id3).lulu.job_id, external_id: id3, status: { name: "REJECTED", message: "Interior file could not be downloaded" } } });
o = order(id3); assert.equal(o.status, "problem"); assert.match(o.lulu_error, /rejected the job\. Interior file could not be downloaded/);
assert.match((await call("GET", "/admin/order/" + id3, null, { cookie })).body, /Send to Lulu again/);

// 6. Daily sweep: sends orders that missed the webhook path, checks jobs at the printer.
const stuck = { id: "LTG-STUCK", status: "paid", paid_at: new Date().toISOString(), email: "s@b.co", phone: "+12015550199", order: { lines: [book({ months: 6 })] },
  ship_to: { name: "S", address: { line1: "2 Ave", city: "Bayonne", state: "NJ", postal_code: "07002", country: "US" } } };
db.set("order:LTG-STUCK", JSON.stringify(stuck));
assert.equal((await call("GET", "/api/cron/lulu")).status, 401);
r = await call("GET", "/api/cron/lulu", null, { authorization: "Bearer cron" }); assert.equal(r.status, 200);
assert.equal(JSON.parse(r.body).sent, 1); assert.equal(order("LTG-STUCK").status, "sent_to_print");
jobOrder[order("LTG-STUCK").lulu.job_id] = "LTG-STUCK";
r = await call("GET", "/api/cron/lulu", null, { authorization: "Bearer cron" });
assert.equal(order("LTG-STUCK").status, "printing");                                 // pulled IN_PRODUCTION from Lulu
assert.equal(sent.tokens, 1);                                                         // the Lulu sign-in is reused, not repeated

// 7. Owner pages: connection panel, and connecting Lulu's status updates.
r = await call("GET", "/admin", null, { cookie });
assert.match(r.body, /SANDBOX/); assert.match(r.body, /Status updates not connected yet/);
assert.equal((await call("POST", "/admin/lulu/webhook", "", { cookie, origin: "https://evil.test" })).status, 403);   // another site's form is blocked
r = await call("POST", "/admin/lulu/webhook", "", { cookie, origin: "null" });                                   // Safari's "Origin: null" is fine
assert.equal(r.status, 303); assert.deepEqual(sent.hooks[0], { topics: ["PRINT_JOB_STATUS_CHANGED"], url: "https://letters.test/api/lulu-webhook" });
assert.match((await call("GET", "/admin", null, { cookie })).body, /Status updates connected/);

// 7b. Restore readiness: with every volume written, the trilogy goes straight to print.
Object.assign(READY, savedReady);
{ const before = sent.lulu.length; const t = order(await pay([book({ kind: "set" })]));
  assert.equal(t.status, "sent_to_print"); assert.equal(sent.lulu.length, before + 1); }

// Manual approval keeps paid orders out of Lulu until the owner approves the print proofs.
{
  const previous = process.env.LULU_AUTO;
  process.env.LULU_AUTO = "0";
  try {
    const before = sent.lulu.length;
    const id = await pay([book({ kind: "set" })]);
    const orderPath = `/admin/order/${id}`;
    assert.equal(order(id).status, "paid");
    assert.equal(JSON.parse((await call("GET", "/api/cron/lulu", null, { authorization: "Bearer cron" })).body).sent, 0);
    assert.equal(sent.lulu.length, before);
    assert.match((await call("GET", "/admin", null, { cookie })).body, /Awaiting proof approval/);

    const page = await call("GET", orderPath, null, { cookie });
    assert.match(page.body, /Approve and send to Lulu/);
    assert.equal((page.body.match(/>View interior</g) || []).length, 3);
    assert.equal((page.body.match(/>View cover</g) || []).length, 3);

    const proofPath = orderPath + "?proof=interior&book=1";
    assert.equal((await call("GET", proofPath)).headers.location, "/admin/login");
    assert.equal((await call("GET", orderPath + "?proof=cover&book=9", null, { cookie })).status, 404);
    const proof = await call("GET", `/api/index?route=admin/order/${id}&proof=interior&book=1`, null, { cookie });
    assert.equal(proof.status, 303);
    assert.match(proof.headers.location, /^\/api\/print-file\?/);
    const url = new URL(proof.headers.location, "https://letters.test");
    const q = url.searchParams;
    assert.equal(q.get("k"), "interior");
    assert.equal(q.get("v"), "future");
    assert.equal(q.get("s"), day);
    const timeLeft = Number(q.get("e")) - Math.floor(Date.now() / 1000);
    assert.ok(timeLeft > 0 && timeLeft <= 300);
    const message = ["k", "v", "m", "mo", "s", "tz", "n", "e"].map(key => q.get(key)).join("|");
    assert.equal(q.get("sig"), await hex("adm", "print-file:v1|" + message));

    const approve = () => call("POST", orderPath + "/lulu", "action=send", { cookie, origin: "https://letters.test" });
    const responses = await Promise.all([approve(), approve()]);
    assert.ok(responses.every(response => response.status === 303));
    assert.equal(order(id).status, "sent_to_print");
    assert.equal(order(id).lulu.by, "owner");
    assert.equal(sent.lulu.length, before + 1);
  } finally {
    if (previous === undefined) delete process.env.LULU_AUTO;
    else process.env.LULU_AUTO = previous;
  }
}

// 8. Volume readiness in lib/print-ready.js matches the Python prompt files.
let py = null; try { py = JSON.parse(execFileSync("python3", ["-c", "import sys,json; sys.path.insert(0,'print'); import build; print(json.dumps({k: build.ready_commands(k) for k in ('god','future','body')}))"]).toString()); } catch {}
if (py) assert.deepEqual(READY, py); else console.log("(skipped: python3 with reportlab/ephem not installed)");

// 9. The links the Node side signs are accepted by the Python print-file function, which returns a real PDF.
if (py) {
  const vol2 = new URL(await fileUrl({ SITE_URL: "https://letters.test", ADMIN_TOKEN: "adm" }, { volume: "future", months: 3, mode: "deep", name: "", start_date: day, tz: "America/Chicago" }, "interior"));
  const out = execFileSync("python3", ["-c", `
import os, sys, io, importlib.util
os.environ["ADMIN_TOKEN"] = "adm"
spec = importlib.util.spec_from_file_location("pf", "api/print-file.py"); pf = importlib.util.module_from_spec(spec); spec.loader.exec_module(pf)
class H(pf.handler):
    def __init__(self, path): self.path, self.command, self.wfile, self.codes = path, "GET", io.BytesIO(), []
    def send_response(self, c): self.codes.append(c)
    def send_header(self, *a): pass
    def end_headers(self): pass
for url in sys.argv[1:]:
    h = H(url); h.do_GET(); print(h.codes[0], h.wfile.getvalue()[:5])
`, iurl.pathname + iurl.search, "/api/print-file" + new URL(job.line_items[0].printable_normalization.cover.source_url).search,
     (iurl.pathname + iurl.search).replace("n=Marielle", "n=Someone"), vol2.pathname + vol2.search]).toString().trim().split("\n");
  assert.equal(out[0], "200 b'%PDF-'");                                              // interior
  assert.equal(out[1], "200 b'%PDF-'");                                              // cover
  assert.match(out[2], /^403/);                                                       // tampered link
  assert.equal(out[3], "200 b'%PDF-'");                                              // Volume II is written: it builds
}
console.log("lulu tests passed");

// ---------- alignment with Lulu's OpenAPI spec ----------
{
  const L = await import("./lib/lulu.js");
  assert.equal(L.podPackageId({}), "0583X0827.BW.STD.CW.060UW444.MXX");                 // dotted format
  assert.equal(L.podPackageId({ LULU_POD_PACKAGE_ID: "X.Y" }), "X.Y");
  assert.deepEqual(L.fitStreet("12 Main St", "Apt 4"), ["12 Main St", "Apt 4"]);
  const long = L.fitStreet("1234 North Kingsbridge Boulevard Apartment 12B", "");
  assert.ok(long && long[0].length <= 30 && long[1].length <= 30 && (long[0] + " " + long[1]) === "1234 North Kingsbridge Boulevard Apartment 12B");
  assert.equal(L.fitStreet("A".repeat(31) + " " + "B".repeat(31), ""), null);
  assert.equal(L.cleanPhone("+1 (201) 555-0134 ext"), "+1 (201) 555-0134");
  const base = { ship_to: { name: "Ana Diaz", address: { line1: "12 Main St", city: "Bayonne", postal_code: "07002", state: "NJ", country: "US" } }, phone: "+12015550134", email: "a@b.co" };
  assert.deepEqual(L.addressProblems(base), []);
  assert.equal(L.addressProblems({ ...base, ship_to: { ...base.ship_to, name: "N".repeat(36) } }).length, 1);
  assert.equal(L.addressProblems({ ...base, phone: "12" }).length, 1);
  assert.equal(L.addressProblems({ ...base, email: "" }).length, 1);
  // DELIVERED moves the order on and still sends tracking if SHIPPED was missed
  const rec = { id: "LTG-DLV", status: "sent_to_print", email: "", lulu: { job_id: 77, status: "IN_PRODUCTION" }, order: { lines: [] }, history: [] };
  await L.applyLuluJob({ ORDERS: { get: async () => null, put: async () => {} } }, rec,
    { id: 77, status: { name: "DELIVERED" }, line_items: [{ tracking_id: "9400", tracking_urls: ["https://tools.usps.com/x"], carrier_name: "USPS" }] });
  assert.equal(rec.status, "delivered"); assert.equal(rec.tracking?.carrier, "USPS"); assert.ok(rec.delivered_at);
}
console.log("lulu spec alignment tests passed");
