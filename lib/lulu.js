// Lulu Print API: turns a paid order into a Lulu print job, follows it to the customer's door, and emails the tracking link.
//
//   submitToLulu(env, rec)      paid order → print job (one line item per book; Lulu downloads each PDF from /api/print-file)
//   handleLuluWebhook(...)      Lulu → us on every status change (PRINT_JOB_STATUS_CHANGED), signed with Lulu-HMAC-SHA256
//   refreshFromLulu(env, rec)   pull the job's status ourselves (daily cron and the "Refresh" button), in case a webhook was missed
//   registerWebhook(env)        one-time: ask Lulu to send status changes to /api/lulu-webhook
//
// Env: LULU_CLIENT_KEY, LULU_CLIENT_SECRET (developers.lulu.com → API keys), LULU_ENV ("sandbox" unless set to "live"),
//      LULU_CONTACT_EMAIL (Lulu writes here about problems with a job), optional LULU_SHIPPING_LEVEL (default MAIL),
//      LULU_AUTO ("0" turns off sending on payment), PRINT_FILE_SECRET (falls back to ADMIN_TOKEN),
//      RESEND_API_KEY + EMAIL_FROM for the customer's tracking email, optional NOTIFY_WEBHOOK for problems.
import { READY } from "./print-ready.js";

// A5 hardcover casewrap, B&W standard, 60# uncoated white, matte. Lulu's dotted format, [Trim].[Ink].[Quality].[Binding].[Paper].[Finish];
// the old undotted 27-character IDs stop being accepted on 1 Feb 2027. LULU_POD_PACKAGE_ID overrides it.
export const POD_PACKAGE_ID = "0583X0827.BW.STD.CW.060UW444.MXX";
export const podPackageId = env => env.LULU_POD_PACKAGE_ID || POD_PACKAGE_ID;
export const SHIPPING_LEVELS = ["MAIL", "PRIORITY_MAIL", "GROUND_HD", "GROUND_BUS", "GROUND", "EXPEDITED", "EXPRESS"];
const VOLUME_TITLES = { god: "Letters to God", future: "Letters to Future Me", body: "Letters to My Body" };
const FILE_DAYS = 60;                                         // how long Lulu can download a job's files

export const isLive = env => env.LULU_ENV === "live";
export const luluBase = env => (isLive(env) ? "https://api.lulu.com" : "https://api.sandbox.lulu.com");
export const luluConfigured = env => !!(env.LULU_CLIENT_KEY && env.LULU_CLIENT_SECRET);
export const emailConfigured = env => !!(env.RESEND_API_KEY && env.EMAIL_FROM);
const shippingLevel = env => (SHIPPING_LEVELS.includes(env.LULU_SHIPPING_LEVEL) ? env.LULU_SHIPPING_LEVEL : "MAIL");
const now = () => new Date().toISOString();
const note = (rec, status, text) => (rec.history ||= []).push({ at: now(), status, note: text });

// ---------- books in an order ----------
export function booksOf(order) {
  const out = [];
  for (const l of order?.lines || []) {
    const base = { months: l.kind === "set" ? 12 : l.months, mode: l.mode, name: l.name || "", start_date: l.start_date, tz: l.tz, qty: l.qty };
    for (const volume of l.kind === "set" ? ["god", "future", "body"] : [l.volume]) out.push({ ...base, volume });
  }
  return out;
}
export const bookTitle = b => `${VOLUME_TITLES[b.volume]}, ${b.months} moons${b.name ? " · " + b.name : ""}`;
export const notReady = books => [...new Set(books.filter(b => (READY[b.volume] || 0) < b.months * 4)
  .map(b => `${VOLUME_TITLES[b.volume]} (${b.months} moons) can't be printed yet: prompts are written for ${READY[b.volume] || 0} of the ${b.months * 4} commands it needs.`))];

// ---------- signed links to the print files (checked by api/print-file.py) ----------
const FIELDS = ["k", "v", "m", "mo", "s", "tz", "n", "e"];
async function hmacHex(secret, msg) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(msg)))].map(b => b.toString(16).padStart(2, "0")).join("");
}
export async function fileUrl(env, b, kind, expires = Math.floor(Date.now() / 1000) + FILE_DAYS * 86400) {
  const q = { k: kind, v: b.volume, m: String(b.months), mo: b.mode, s: b.start_date, tz: b.tz, n: b.name || "", e: String(expires) };
  const sig = await hmacHex(env.PRINT_FILE_SECRET || env.ADMIN_TOKEN || "", "print-file:v1|" + FIELDS.map(f => q[f]).join("|"));
  return `${env.SITE_URL}/api/print-file?${new URLSearchParams({ ...q, sig })}`;
}

// ---------- Lulu API ----------
async function token(env) {
  const cacheKey = `lulu:token:${isLive(env) ? "live" : "sandbox"}`;
  const cached = await env.ORDERS.get(cacheKey).catch(() => null);
  if (cached) return cached;
  const r = await fetch(`${luluBase(env)}/auth/realms/glasstree/protocol/openid-connect/token`, {
    method: "POST",
    headers: { Authorization: "Basic " + btoa(`${env.LULU_CLIENT_KEY}:${env.LULU_CLIENT_SECRET}`), "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new Error(`Lulu sign-in failed (${r.status}). Check LULU_CLIENT_KEY, LULU_CLIENT_SECRET and LULU_ENV.`);
  await env.ORDERS.put(cacheKey, j.access_token, { expirationTtl: Math.max(60, (j.expires_in || 3600) - 300) }).catch(() => {});
  return j.access_token;
}
async function lulu(env, method, path, body) {
  const r = await fetch(luluBase(env) + path, {
    method, headers: { Authorization: `Bearer ${await token(env)}`, "Content-Type": "application/json", "Cache-Control": "no-cache" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const text = await r.text(); let j = null; try { j = JSON.parse(text); } catch {}
  return { ok: r.ok, status: r.status, json: j, text };
}
const luluError = res => {
  const msg = res.json ? JSON.stringify(res.json) : res.text;
  return `Lulu said ${res.status}: ${String(msg).slice(0, 400)}`;
};

// Lulu's limits: name 35, street1/street2/city 30, phone 20 matching ^\+?[\d\s\-./()]{8,20}$.
export const LIMITS = { name: 35, street: 30, city: 30, phone: 20 };
const PHONE_RE = /^\+?[\d\s\-.\/()]{8,20}$/;
export const cleanPhone = p => String(p || "").replace(/[^\d+\s\-.\/()]/g, "").replace(/\s+/g, " ").trim();
// Splits one street line at a word boundary so each part fits; returns null when the address can't fit in two lines.
export function fitStreet(line1 = "", line2 = "") {
  const words = `${line1} ${line2}`.trim().split(/\s+/).filter(Boolean);
  if (line1.length <= LIMITS.street && line2.length <= LIMITS.street) return [line1.trim(), line2.trim()];
  const a = [], b = [];
  for (const w of words) { if (!b.length && (a.join(" ") + " " + w).trim().length <= LIMITS.street) a.push(w); else b.push(w); }
  const s1 = a.join(" "), s2 = b.join(" ");
  return s1 && s2.length <= LIMITS.street ? [s1, s2] : null;
}
export function addressProblems(rec) {
  const ship = rec.ship_to || {}, a = ship.address || {}, out = [];
  if ((ship.name || "").trim().length > LIMITS.name) out.push(`The recipient name is longer than Lulu's ${LIMITS.name} characters. Shorten it on the order before sending.`);
  if ((a.city || "").length > LIMITS.city) out.push(`The city is longer than Lulu's ${LIMITS.city} characters.`);
  if (a.line1 && !fitStreet(a.line1, a.line2 || "")) out.push(`The street address doesn't fit in Lulu's two ${LIMITS.street}-character lines. Shorten it on the order before sending.`);
  if (rec.phone && !PHONE_RE.test(cleanPhone(rec.phone))) out.push("The phone number isn't in a form Lulu accepts (8 to 20 digits, spaces, dashes or a leading +).");
  if (!rec.email) out.push("There's no email on the order, and Lulu requires one for the carrier.");
  return out;
}

export async function printJobBody(env, rec) {
  const ship = rec.ship_to || {}, a = ship.address || {};
  const [street1, street2] = fitStreet(a.line1 || "", a.line2 || "") || [a.line1 || "", a.line2 || ""];
  const books = booksOf(rec.order);
  const line_items = [];
  for (const [i, b] of books.entries()) line_items.push({
    external_id: `${rec.id}-${i + 1}`, title: bookTitle(b).slice(0, 255), quantity: b.qty,
    printable_normalization: {
      pod_package_id: podPackageId(env),
      cover: { source_url: await fileUrl(env, b, "cover") },
      interior: { source_url: await fileUrl(env, b, "interior") },
    },
  });
  return {
    external_id: rec.id, contact_email: env.LULU_CONTACT_EMAIL, shipping_level: shippingLevel(env), line_items,
    shipping_address: {
      name: (ship.name || "").trim(), street1, ...(street2 ? { street2 } : {}), city: a.city, state_code: a.state || "",
      postcode: a.postal_code, country_code: a.country || "US", phone_number: cleanPhone(rec.phone), email: rec.email,
    },
  };
}

// What stops an order from going to Lulu, in plain words; [] when it can go.
export function blockers(env, rec) {
  const out = [];
  if (!luluConfigured(env)) out.push("Lulu isn't connected: add LULU_CLIENT_KEY and LULU_CLIENT_SECRET in Vercel.");
  if (!env.LULU_CONTACT_EMAIL) out.push("Add LULU_CONTACT_EMAIL in Vercel (where Lulu writes about problems with a job).");
  if (!env.SITE_URL) out.push("SITE_URL is not set.");
  if (!rec.order?.lines) out.push("The cart expired before payment was confirmed, so the books aren't known. Rebuild it from the Stripe payment.");
  const a = rec.ship_to?.address;
  if (!a?.line1 || !a?.city || !a?.postal_code) out.push("The shipping address is incomplete.");
  if (!rec.phone) out.push("There's no phone number on the order, and Lulu requires one.");
  out.push(...addressProblems(rec));
  if (rec.order?.lines) out.push(...notReady(booksOf(rec.order)));
  return out;
}

const DEAD = ["REJECTED", "CANCELED", "ERROR"];
export const canSend = rec => rec.status !== "refunded" && (!rec.lulu?.job_id || DEAD.includes(rec.lulu.status));

// Re-read and save the order under the same lock so concurrent sends cannot overwrite a completed job.
export async function submitToLulu(env, rec, { by = "auto" } = {}) {
  const key = "order:" + rec.id, lock = "lock:lulu:" + rec.id;
  if (env.ORDERS.add && !(await env.ORDERS.add(lock, "1", { expirationTtl: 120 }))) return null;
  try {
    const current = await env.ORDERS.get(key);
    if (!current) return null;
    rec = JSON.parse(current);
    if (!canSend(rec)) return null;
    await sendToPrinter(env, rec, by);
    rec.updated_at = now();
    await env.ORDERS.put(key, JSON.stringify(rec));
    return rec;
  } finally {
    if (env.ORDERS.add) await env.ORDERS.delete(lock).catch(() => {});
  }
}

async function sendToPrinter(env, rec, by) {
  const stop = blockers(env, rec);
  if (stop.length) {
    const status = luluConfigured(env) && env.LULU_CONTACT_EMAIL ? "needs_attention" : rec.status;
    if (rec.lulu_blocked !== stop.join(" ")) { rec.lulu_blocked = stop.join(" "); note(rec, status, "Not sent to the printer. " + rec.lulu_blocked); }
    rec.status = status;
    return;
  }
  try {
    const res = await lulu(env, "POST", "/print-jobs/", await printJobBody(env, rec));
    if (!res.ok || !res.json?.id) throw new Error(luluError(res));
    const job = res.json;
    if (rec.lulu?.job_id) (rec.lulu_previous ||= []).push(rec.lulu);
    rec.lulu = { job_id: job.id, env: isLive(env) ? "live" : "sandbox", status: job.status?.name || "CREATED", submitted_at: now(), by };
    rec.printer_order_id = String(job.id);
    delete rec.lulu_blocked; delete rec.lulu_error;
    rec.status = "sent_to_print"; rec.sent_at ||= now();
    note(rec, "sent_to_print", `Sent to Lulu${isLive(env) ? "" : " SANDBOX (test, nothing prints)"} as print job ${job.id}, ${booksOf(rec.order).reduce((n, b) => n + b.qty, 0)} book(s), ${shippingLevel(env)} shipping.`);
  } catch (e) {
    rec.lulu_error = String(e.message || e).slice(0, 500);
    rec.lulu_tries = (rec.lulu_tries || 0) + 1;
    rec.status = "problem";
    note(rec, "problem", "Couldn't send to Lulu. " + rec.lulu_error);
    await ping(env, `Letters to God order ${rec.id}: couldn't send to Lulu. ${rec.lulu_error}`);
  }
}

// ---------- status changes coming back from Lulu ----------
const RANK = { paid: 0, needs_attention: 0, files_ready: 1, problem: 1, sent_to_print: 2, printing: 3, shipped: 4, delivered: 5, refunded: 6 };
function ourStatus(lulu) {
  if (DEAD.includes(lulu)) return "problem";
  if (lulu === "IN_PRODUCTION") return "printing";
  if (lulu === "SHIPPED") return "shipped";
  if (lulu === "DELIVERED") return "delivered";                // USPS, FedEx and UPS report it; other carriers stop at SHIPPED
  return "sent_to_print";                                       // CREATED, UNPAID, PAYMENT_IN_PROGRESS, PRODUCTION_DELAYED, PRODUCTION_READY
}
const CARRIER_NAMES = [["USPS", /usps|postal/i], ["UPS", /\bups\b/i], ["FedEx", /fedex/i], ["DHL", /dhl/i]];
export function trackingFrom(job) {
  const found = [];
  const add = (number, urls, carrier) => {
    if (!number && !(urls && urls.length)) return;
    const url = (Array.isArray(urls) ? urls : [urls]).find(u => /^https:\/\//i.test(u || "")) || "";
    const named = (CARRIER_NAMES.find(([, re]) => re.test(carrier || "")) || [carrier || ""])[0];
    if (!found.some(t => t.number === number && t.url === url)) found.push({ carrier: named, number: number || "", url });
  };
  for (const li of job.line_items || []) add(li.tracking_id, li.tracking_urls, li.carrier_name);
  for (const s of job.line_item_statuses || []) { const m = s.messages || {}; add(m.tracking_id, m.tracking_urls, m.carrier_name); }
  return found;
}

// Applies a Lulu print job (from a webhook or a status check) to our order record. Returns true if anything changed.
export async function applyLuluJob(env, rec, job) {
  const lstatus = job.status?.name || "";
  if (!lstatus || !rec.lulu || String(rec.lulu.job_id) !== String(job.id)) return false;
  const before = JSON.stringify([rec.status, rec.lulu.status, rec.tracking, rec.tracking_emailed_at, rec.history, rec.lulu.unpaid_noted]);
  rec.lulu.status = lstatus; rec.lulu.checked_at = now();
  const want = ourStatus(lstatus);
  const msg = job.status?.message || "";
  if (want === "problem") {
    rec.status = "problem"; rec.lulu_error = `Lulu ${lstatus.toLowerCase()} the job. ${msg}`.trim();
    note(rec, "problem", rec.lulu_error + " Fix it, then press Send to Lulu again on this order.");
    await ping(env, `Letters to God order ${rec.id}: ${rec.lulu_error}`);
  } else if ((RANK[want] ?? 0) > (RANK[rec.status] ?? 0) || (rec.status === "problem" && want !== "problem")) {
    rec.status = want;
    if (want === "shipped" || want === "delivered") rec.shipped_at ||= now();
    if (want === "delivered") rec.delivered_at ||= now();
    note(rec, want, lstatus === "SHIPPED" ? "Lulu shipped it." : lstatus === "DELIVERED" ? "The carrier says it was delivered." : `Lulu: ${lstatus.replace(/_/g, " ").toLowerCase()}${msg ? ". " + msg : ""}.`);
  } else if (lstatus === "UNPAID" && !rec.lulu.unpaid_noted) {
    rec.lulu.unpaid_noted = true;
    note(rec, rec.status, "Lulu is waiting for payment on this job. Check the payment card on your Lulu account.");
  }
  if (lstatus === "SHIPPED" || lstatus === "DELIVERED") {   // a missed SHIPPED webhook still gets its tracking email
    const t = trackingFrom(job);
    if (t.length) { rec.tracking = t[0]; rec.trackings = t; }
    if (!rec.tracking_emailed_at && (rec.trackings?.length || rec.tracking)) await emailTracking(env, rec);
  }
  rec.updated_at = now();
  return JSON.stringify([rec.status, rec.lulu.status, rec.tracking, rec.tracking_emailed_at, rec.history, rec.lulu.unpaid_noted]) !== before;
}

export async function refreshFromLulu(env, rec) {
  if (!rec.lulu?.job_id || !luluConfigured(env)) return false;
  const res = await lulu(env, "GET", `/print-jobs/${rec.lulu.job_id}/`);
  if (!res.ok) { note(rec, rec.status, "Couldn't check the job at Lulu. " + luluError(res)); return true; }
  return applyLuluJob(env, rec, res.json);
}

export async function verifyLuluSignature(raw, header, secret) {
  if (!header || !secret) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(raw)));
  const hex = [...mac].map(b => b.toString(16).padStart(2, "0")).join(""), b64 = btoa(String.fromCharCode(...mac));
  const given = header.trim();
  const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
  return same(given.toLowerCase(), hex) || same(given, b64);
}

export async function handleLuluWebhook(env, raw, header) {
  if (!(await verifyLuluSignature(raw, header, env.LULU_CLIENT_SECRET))) return { status: 401, body: "bad signature" };
  let ev; try { ev = JSON.parse(raw); } catch { return { status: 400, body: "bad json" }; }
  const job = ev.data || {};
  if (ev.topic !== "PRINT_JOB_STATUS_CHANGED" || !job.external_id) return { status: 200, body: "ignored" };
  const raw2 = await env.ORDERS.get("order:" + job.external_id);
  if (!raw2) return { status: 200, body: "unknown order" };
  const rec = JSON.parse(raw2);
  if (await applyLuluJob(env, rec, job)) await env.ORDERS.put("order:" + rec.id, JSON.stringify(rec));
  return { status: 200, body: "ok" };
}

export async function registerWebhook(env) {
  const url = `${env.SITE_URL}/api/lulu-webhook`;
  const res = await lulu(env, "POST", "/webhooks/", { topics: ["PRINT_JOB_STATUS_CHANGED"], url });
  if (!res.ok) throw new Error(luluError(res));
  const info = { id: res.json?.id, url, at: now() };
  await env.ORDERS.put(`lulu:webhook:${isLive(env) ? "live" : "sandbox"}`, JSON.stringify(info));
  return info;
}
export async function webhookInfo(env) {
  const raw = await env.ORDERS.get(`lulu:webhook:${isLive(env) ? "live" : "sandbox"}`).catch(() => null);
  return raw ? JSON.parse(raw) : null;
}

// ---------- messages ----------
async function ping(env, text) {
  if (!env.NOTIFY_WEBHOOK) return;
  await fetch(env.NOTIFY_WEBHOOK, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) }).catch(() => {});
}

export function trackingEmail(rec) {
  const first = (rec.ship_to?.name || "").split(" ")[0];
  const links = (rec.trackings || (rec.tracking ? [rec.tracking] : [])).map(t => `${[t.carrier, t.number].filter(Boolean).join(" ")}${t.url ? "\n" + t.url : ""}`).join("\n\n");
  const n = booksOf(rec.order).reduce((k, b) => k + b.qty, 0);
  return {
    subject: `Your ${n === 1 ? "book is" : "books are"} on the way (order ${rec.id})`,
    text: `${first ? `Peace be with you, ${first}.` : "Peace be with you."}

Your Letters to God order ${rec.id} has been printed and is on its way.

${links ? "Track it here:\n\n" + links : "The tracking number will follow as soon as the carrier posts it."}

If anything looks wrong when it arrives, reply to this email and we'll make it right.

No Parade
https://letters.noparade.store`,
  };
}
export async function emailTracking(env, rec) {
  if (!rec.email) return;
  if (!emailConfigured(env)) {
    if (!rec.tracking_email_skipped) { rec.tracking_email_skipped = true; note(rec, rec.status, "Tracking email not sent: add RESEND_API_KEY and EMAIL_FROM in Vercel, or email the customer yourself."); }
    return;
  }
  const m = trackingEmail(rec);
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.EMAIL_FROM, to: [rec.email], subject: m.subject, text: m.text, ...(env.EMAIL_REPLY_TO ? { reply_to: env.EMAIL_REPLY_TO } : {}) }),
  }).catch(e => ({ ok: false, status: 0, text: async () => String(e) }));
  if (r.ok) { rec.tracking_emailed_at = now(); note(rec, rec.status, `Tracking email sent to ${rec.email}.`); }
  else note(rec, rec.status, `Tracking email failed (${r.status}). Email the customer yourself.`);
}

// ---------- daily sweep (Vercel cron) ----------
export async function sweep(env, listAll) {
  const done = { sent: 0, refreshed: 0 };
  if (!luluConfigured(env)) return done;
  for (const k of await listAll(env.ORDERS, "order:")) {
    const raw = await env.ORDERS.get(k); if (!raw) continue;
    const rec = JSON.parse(raw);
    const auto = env.LULU_AUTO !== "0";
    if (auto && !rec.lulu?.job_id && ["paid", "needs_attention", "problem"].includes(rec.status) && (rec.lulu_tries || 0) < 3) {
      const submitted = await submitToLulu(env, rec);
      if (submitted?.lulu?.job_id) done.sent++;
    } else if (rec.lulu?.job_id && (["sent_to_print", "printing"].includes(rec.status) ||
               (rec.status === "shipped" && Date.now() - Date.parse(rec.shipped_at || 0) < 30 * 86400e3))) {
      if (await refreshFromLulu(env, rec).catch(() => false)) {
        await env.ORDERS.put(k, JSON.stringify(rec));
        done.refreshed++;
      }
    }
  }
  return done;
}
