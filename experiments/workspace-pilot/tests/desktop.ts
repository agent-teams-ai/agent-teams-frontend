import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { tmpdir } from "node:os";
import { _electron, type ElectronApplication } from "playwright";

const root = resolve(import.meta.dirname, "..");
const require = createRequire(new URL("../apps/desktop/package.json", import.meta.url));
const executablePath: string = require("electron");
async function server() {
  let requests = 0;
  const host = createServer((_request, response) => {
    requests++;
    response.writeHead(200, { "Access-Control-Allow-Origin": "app://local", "Content-Type": "application/json" }).end('{"status":"TEST"}');
  });
  await new Promise<void>(done => host.listen(0, "127.0.0.1", done));
  const address = host.address(); assert.ok(address && typeof address !== "string");
  return { host, origin: `http://127.0.0.1:${address.port}`, requests: () => requests,
    close: async () => { host.closeAllConnections(); await new Promise<void>(done => host.close(() => done())); } };
}
const a = await server(), b = await server(), refused = await server();
const apps = new Set<ElectronApplication>();
const profile = await mkdtemp(join(tmpdir(), "workspace-pilot-profile-"));
const launch = async (origin?: string) => {
  const app = await _electron.launch({ executablePath,
    env: { ...process.env, PILOT_TEST_PROFILE_ROOT: profile },
    args: [resolve(root, "apps/desktop"), ...(origin ? [`--target=${origin}`, `--confirm-target=${origin}`] : [])] });
  apps.add(app);
  const page = await app.firstWindow();
  await page.getByText("Workspace pilot TEST", { exact: true }).waitFor();
  return { app, page };
};
const evidence: string[] = [];
try {
  const local = await launch();
  const allowedFetch = async (page: Awaited<ReturnType<typeof launch>>["page"], origin: string) => page.evaluate(async endpoint => {
    try { const response = await fetch(endpoint); return response.ok; } catch { return false; }
  }, origin);
  assert.equal(await allowedFetch(local.page, a.origin), false);
  assert.equal(a.requests(), 0); await local.app.close(); apps.delete(local.app);
  evidence.push("local-only-does-not-connect");
  const first = await launch(a.origin);
  assert.equal(await allowedFetch(first.page, a.origin), true);
  assert.equal(await allowedFetch(first.page, refused.origin), false);
  assert.equal(refused.requests(), 0);
  const protections = await first.page.evaluate(() => ({ nodeVersion: typeof process.versions?.node,
    require: typeof (globalThis as { require?: unknown }).require }));
  assert.deepEqual(protections, { nodeVersion: "undefined", require: "undefined" });
  await first.app.close(); apps.delete(first.app);
  await assert.rejects(() => allowedFetch(first.page, a.origin));
  evidence.push("approved-A-denied-third-and-closed-old-window");
  const second = await launch(b.origin);
  assert.equal(await allowedFetch(second.page, b.origin), true);
  assert.equal(await allowedFetch(second.page, a.origin), false);
  assert.equal(a.requests(), 1); await second.app.close(); apps.delete(second.app);
  evidence.push("confirmed-restart-to-B-cannot-contact-A");
  await b.close();
  const unavailable = await launch(b.origin);
  assert.equal(await allowedFetch(unavailable.page, b.origin), false);
  assert.equal(await allowedFetch(unavailable.page, a.origin), false);
  assert.equal(a.requests(), 1);
  const electronVersion = await unavailable.app.evaluate(() => process.versions.electron);
  evidence.push("unavailable-B-does-not-fallback-to-A");
  const output = resolve(root, ".qualification"); await mkdir(output, { recursive: true });
  const result = { scope: "unsigned development Electron TEST host only", platform: process.platform,
    arch: process.arch, electronVersion, protections, evidence };
  await writeFile(resolve(output, "desktop.json"), JSON.stringify(result, null, 2) + "\n");
  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
} finally {
  for (const app of apps) await app.close();
  await a.close(); if (b.host.listening) await b.close(); await refused.close();
  await rm(profile, { recursive: true, force: true });
}
