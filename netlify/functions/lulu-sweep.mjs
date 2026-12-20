import worker from "../../lib/worker.js";
import { ORDERS } from "../../lib/kv.js";

export const config = { schedule: "17 14 * * *" };
export default async function handler() {
  const secret = process.env.CRON_SECRET || process.env.ADMIN_TOKEN;
  const site = process.env.SITE_URL;
  if (!secret || !site || process.env.LETTERS_SWEEP_ENABLED !== "1") return new Response("Sweep not enabled");
  try {
    const env = { ...process.env, ORDERS, SITE_URL: site, LULU_AUTO: "0" };
    const result = await worker.fetch(new Request(new URL("/cron/lulu", site), { headers: { Authorization: `Bearer ${secret}` } }), env, {});
    if (!result.ok) console.error("Lulu sweep failed", result.status);
    return result;
  } catch (error) {
    console.error("Lulu sweep failed", error?.name);
    return new Response("Sweep failed", { status: 503 });
  }
}
