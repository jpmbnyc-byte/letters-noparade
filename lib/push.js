import webPush from "web-push";

export const pushConfigured = env => !!(env.PUSH_PUBLIC_KEY && env.PUSH_PRIVATE_KEY);
export const PUSH_PREFIX = "push:device:";
const PUSH_HOSTS = new Set(["fcm.googleapis.com", "updates.push.services.mozilla.com"]);
const PUSH_SUFFIXES = [".push.apple.com", ".notify.windows.com"];
const PUSH_HEADERS = { "Cache-Control": "no-store, private" };

function validEndpoint(endpoint) {
  if (typeof endpoint !== "string" || endpoint.length > 2048) return false;
  try {
    const url = new URL(endpoint);
    return url.protocol === "https:" && !url.port && !url.username && !url.password && !url.hash &&
      (PUSH_HOSTS.has(url.hostname) || PUSH_SUFFIXES.some(suffix => url.hostname.endsWith(suffix)));
  } catch {
    return false;
  }
}

async function deviceKey(endpoint) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(endpoint));
  const hex = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
  return PUSH_PREFIX + hex;
}

async function send(env, key, subscription, message) {
  try {
    await webPush.sendNotification(subscription, JSON.stringify(message), {
      TTL: 86400,
      urgency: "high",
      timeout: 5000,
      vapidDetails: {
        subject: "https://letters.noparade.store",
        publicKey: env.PUSH_PUBLIC_KEY,
        privateKey: env.PUSH_PRIVATE_KEY,
      },
    });
    return "sent";
  } catch (error) {
    if (error.statusCode === 404 || error.statusCode === 410) {
      await env.ORDERS.delete(key);
      return "expired";
    }
    console.error("Order push delivery failed", { status: error.statusCode ?? null });
    return "failed";
  }
}

export async function pushSettings(req, env) {
  const reply = (body, status = 200) => Response.json(body, { status, headers: PUSH_HEADERS });
  if (req.method !== "POST") return reply({ error: "Method not allowed." }, 405);
  if (!pushConfigured(env)) return reply({ error: "Phone notifications are unavailable." }, 503);
  if (!/^application\/json(?:;|$)/i.test(req.headers.get("Content-Type") || "")) {
    return reply({ error: "Expected a JSON request." }, 415);
  }
  const body = await req.json().catch(() => null);
  const action = body?.action;
  const endpoint = action === "subscribe" ? body.subscription?.endpoint : body?.endpoint;
  if (!["subscribe", "unsubscribe", "test"].includes(action) || !validEndpoint(endpoint)) {
    return reply({ error: "Unsupported notification subscription." }, 400);
  }
  const key = await deviceKey(endpoint);
  if (action === "subscribe") {
    const { p256dh, auth } = body.subscription.keys || {};
    if (typeof p256dh !== "string" || typeof auth !== "string" ||
        !/^[A-Za-z0-9_-]{87}$/.test(p256dh) || !/^[A-Za-z0-9_-]{22}$/.test(auth)) {
      return reply({ error: "Invalid notification keys." }, 400);
    }
    await env.ORDERS.put(key, JSON.stringify({ endpoint, keys: { p256dh, auth } }));
    return reply({ enabled: true });
  }
  if (action === "unsubscribe") {
    await env.ORDERS.delete(key);
    return reply({ enabled: false });
  }
  const stored = await env.ORDERS.get(key);
  if (!stored) return reply({ error: "Enable notifications on this device first." }, 404);
  const outcome = await send(env, key, JSON.parse(stored), {
    title: "Letters to God Orders",
    body: "Test notification. Paid order alerts are enabled on this device.",
    path: "/admin",
    tag: "order-alert-test",
  });
  if (outcome === "expired") return reply({ error: "This subscription expired. Turn notifications off, then enable them again." }, 410);
  if (outcome === "failed") return reply({ error: "The push service did not accept the test. Try again." }, 502);
  return reply({ sent: true });
}

export async function notifyPaidOrder(env, order, sandbox, deviceKeys) {
  const amount = Number.isFinite(order.amount_total) ? `$${(order.amount_total / 100).toFixed(2)} · ` : "";
  const status = order.status === "needs_attention" ? "Needs attention in Orders." :
    env.LULU_AUTO === "0" ? "Awaiting proof approval." : "Open Orders to review.";
  const message = {
    title: sandbox ? "Test order paid" : "New paid order",
    body: `${order.id} · ${amount}${status}`,
    path: `/admin/order/${encodeURIComponent(order.id)}`,
    tag: order.id,
  };
  const results = await Promise.allSettled(deviceKeys.map(async key => {
    const stored = await env.ORDERS.get(key);
    if (stored) await send(env, key, JSON.parse(stored), message);
  }));
  if (results.some(result => result.status === "rejected")) console.error("Unable to read or update an order push subscription.");
}
