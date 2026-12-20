import assert from "node:assert/strict";
import {printFile, printRuntimeReady} from "../lib/netlify-print.mjs";
import {fileUrl} from "../lib/lulu.js";

const env = { SITE_URL: "https://letters.test", ADMIN_TOKEN: "qa-only-secret" };
assert(await printRuntimeReady());
for (const kind of ["cover", "interior"]) {
  const url = new URL(await fileUrl(env, {volume:"future", months:12, mode:"daily", name:"QA Proof", start_date:"2027-01-07", tz:"America/New_York"}, kind));
  const response = await printFile(url, "GET", env);
  assert.equal(response.status, 200);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.subarray(0,5).toString(), "%PDF-");
  assert(bytes.length < 4400000);
  console.log(kind, bytes.length);
  const head = await printFile(url, "HEAD", env);
  assert.equal(head.status, 200);
  assert.equal((await head.arrayBuffer()).byteLength, 0);
  const expired = new URL(await fileUrl(env, {volume:"future", months:12, mode:"daily", name:"QA Proof", start_date:"2027-01-07", tz:"America/New_York"}, kind, 1));
  assert.equal((await printFile(expired,"GET",env)).status,410);
  url.searchParams.set("n", "changed");
  assert.equal((await printFile(url,"GET",env)).status,403);
  assert.equal((await printFile(url,"POST",env)).status,405);
}
console.log("Signed portable-print adapter tests passed.");
