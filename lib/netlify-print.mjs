import { execFile } from "node:child_process";
import { createHmac, timingSafeEqual } from "node:crypto";
import { access, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { x as extract } from "tar";

const fields = ["k", "v", "m", "mo", "s", "tz", "n", "e"];
const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };
const reply = (status, body) => new Response(body, { status, headers });
const archiveCandidates = [
  resolve(process.cwd(), "netlify/generated/letters-print.tar.gz"),
  fileURLToPath(new URL("../netlify/generated/letters-print.tar.gz", import.meta.url)),
  fileURLToPath(new URL("../generated/letters-print.tar.gz", import.meta.url)),
];
let runtime;
async function locateArchive() {
  for (const p of archiveCandidates) { try { await access(p); return p; } catch {} }
  throw new Error("Print runtime archive missing");
}
export async function printRuntimeReady() {
  try { await locateArchive(); return true; } catch { return false; }
}
function initRuntime() {
  if (!runtime) runtime = (async () => {
    const archive = await locateArchive();
    const dir = await mkdtemp(join(tmpdir(), "letters-print-"));
    try {
      await extract({ file: archive, cwd: dir, strict: true });
      return dir;
    } catch (error) {
      await rm(dir, { recursive: true, force: true });
      throw error;
    }
  })().catch(error => { runtime = undefined; throw error; });
  return runtime;
}
function render(dir, q) {
  return new Promise((done, fail) => {
    const child = execFile(join(dir, "python/bin/python3.12"), [join(dir, "render-print.py")],
      { cwd: dir, env: { PATH: "/usr/bin:/bin", PYTHONPATH: join(dir, "deps"), PYTHONNOUSERSITE: "1", PYTHONDONTWRITEBYTECODE: "1", TMPDIR: tmpdir() }, timeout: 40000, maxBuffer: 4400000, encoding: "buffer" },
      (err, stdout) => err ? fail(err) : done(stdout));
    child.stdin.on("error", () => {});
    child.stdin.end(JSON.stringify(q));
  });
}
export async function printFile(url, method, env) {
  if (!["GET", "HEAD"].includes(method)) return reply(405, "Method not allowed");
  const secret = env.PRINT_FILE_SECRET || env.ADMIN_TOKEN;
  if (!secret) return reply(503, "Print service is not configured");
  if ([...url.searchParams.keys()].some(key => url.searchParams.getAll(key).length !== 1))
    return reply(400, "Duplicate query field");
  const q = Object.fromEntries(fields.map(f => [f, url.searchParams.get(f) || ""]));
  const signature = url.searchParams.get("sig") || "";
  const expected = createHmac("sha256", secret).update("print-file:v1|" + fields.map(f => q[f]).join("|")).digest();
  if (!/^[a-f0-9]{64}$/.test(signature) || !timingSafeEqual(Buffer.from(signature, "hex"), expected)) return reply(403, "bad signature");
  if (!/^\d+$/.test(q.e) || Number(q.e) < Date.now()/1000) return reply(410, "link expired");
  if (!["interior","cover"].includes(q.k) || !["god","future","body"].includes(q.v) ||
      !["3","6","12"].includes(q.m) || !["deep","daily"].includes(q.mo) || !/^\d{4}-\d{2}-\d{2}$/.test(q.s) ||
      q.tz.length > 100 || q.n.length > 200) return reply(400, "bad request");
  try {
    const pdf = await render(await initRuntime(), q);
    if (pdf.subarray(0, 5).toString() !== "%PDF-") throw new Error("Renderer did not produce PDF");
    return new Response(method === "HEAD" ? null : pdf, { headers: { ...headers, "Content-Type": "application/pdf", "Content-Length": String(pdf.length), "Content-Disposition": `inline; filename="${q.v}-${q.m}mo-${q.k}.pdf"` } });
  } catch (error) {
    if (error.code === 22) return reply(422, "Edition not printable");
    if (error.code === 40) return reply(400, "bad request");
    console.error("Print renderer failed", error?.name, typeof error?.code === "number" ? error.code : "");
    return reply(503, "Print service temporarily unavailable");
  }
}
