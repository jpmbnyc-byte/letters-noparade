// Minimal key-value store on Upstash Redis over REST, with the same get/put/delete/list shape the Worker code uses for Cloudflare KV.
// Vercel: Storage > Marketplace > Upstash Redis injects KV_REST_API_URL and KV_REST_API_TOKEN (older setups: UPSTASH_REDIS_REST_URL / _TOKEN).
const url = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function cmd(...args) {
  if (!url() || !token()) throw new Error("Redis is not connected: add Upstash Redis under Vercel Storage and redeploy.");
  const r = await fetch(url(), { method: "POST", headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json" }, body: JSON.stringify(args) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error("redis: " + (j.error || r.status));
  return j.result;
}
const esc = s => s.replace(/[\\*?\[\]]/g, m => "\\" + m);
// Keep only an empty reservation after deletion. Stripe retries cannot reuse the order key.
const PURGED_ORDER = "purged";
const SAVE_ORDER = "if redis.call('GET', KEYS[1]) == ARGV[1] then return false end return redis.call('SET', KEYS[1], ARGV[2])";
const PURGE_ORDER = "if redis.call('GET', KEYS[1]) ~= ARGV[1] then return false end return redis.call('SET', KEYS[1], ARGV[2])";

export const ORDERS = {
  async get(k) {
    const value = await cmd("GET", k);
    return k.startsWith("order:") && value === PURGED_ORDER ? null : value ?? null;
  },
  async put(k, v, o) {
    if (k.startsWith("order:")) return cmd("EVAL", SAVE_ORDER, 1, k, PURGED_ORDER, String(v));
    return o && o.expirationTtl ? cmd("SET", k, String(v), "EX", String(Math.max(60, o.expirationTtl))) : cmd("SET", k, String(v));
  },
  async purgeOrder(id, expected) {
    return (await cmd("EVAL", PURGE_ORDER, 1, "order:" + id, expected, PURGED_ORDER)) === "OK";
  },
  async add(k, v, o) { return (await cmd("SET", k, String(v), "NX", "EX", String(Math.max(1, (o && o.expirationTtl) || 120)))) === "OK"; },   // true only if k was free
  async delete(k) { await cmd("DEL", k); },
  async list({ prefix = "" } = {}) {
    const keys = []; let cursor = "0";
    do { const [next, batch] = await cmd("SCAN", cursor, "MATCH", esc(prefix) + "*", "COUNT", "500"); cursor = String(next); for (const name of batch) keys.push({ name }); } while (cursor !== "0");
    keys.sort((a, b) => (a.name < b.name ? -1 : 1));
    return { keys: [...new Map(keys.map(k => [k.name, k])).values()], list_complete: true };
  },
};
