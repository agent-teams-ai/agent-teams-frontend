import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve, extname } from "node:path";
import { chromium, firefox, webkit } from "playwright";
import { expect } from "playwright/test";

const root = resolve(import.meta.dirname, "../apps/universal/dist/web");
const server = createServer((request, response) => {
  void (async () => {
    const path = decodeURIComponent(new URL(request.url ?? "/", "http://test.invalid").pathname);
    const file = resolve(root, "." + path);
    if (file !== root && !file.startsWith(root + "/")) { response.writeHead(400).end(); return; }
    const extension = extname(file);
    const source = extension ? file : resolve(root, "index.html");
    try {
      const body = await readFile(source);
      const type = extension === ".js" ? "text/javascript" : extension === ".css" ? "text/css" : extension === ".png" ? "image/png" : "text/html";
      response.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" }).end(body);
    } catch { response.writeHead(404).end(); }
  })().catch(() => response.writeHead(500).end());
});
await new Promise<void>(done => server.listen(0, "127.0.0.1", done));
const address = server.address(); assert.ok(address && typeof address !== "string");
const origin = `http://127.0.0.1:${address.port}`;
const evidence: unknown[] = [];
try {
  for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    const browser = await engine.launch({ headless: true });
    try {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const page = await context.newPage(), other = await context.newPage();
      const errors: string[] = [];
      page.on("pageerror", error => errors.push(error.message));
      await page.goto(origin + "/workspace");
      await page.getByTestId("phase").filter({ visible: true }).filter({ hasText: "ready" }).waitFor();
      const field = page.getByRole("textbox", { name: "Workspace title TEST" });
      await field.fill("Unsaved scoped draft");
      await page.getByRole("button", { name: "Target B", exact: true }).click();
      await page.getByTestId("saved-title").filter({ visible: true }).filter({ hasText: "Workspace B" }).waitFor();
      await page.getByRole("button", { name: "Target A", exact: true }).click();
      await expect(field).toHaveValue("Unsaved scoped draft");
      await page.getByRole("link", { name: "Return to previous entry" }).click();
      await page.getByRole("link", { name: "Open isolated workspace" }).click();
      await expect(field).toHaveValue("Unsaved scoped draft");
      await other.goto(origin + "/workspace");
      await expect(other.getByRole("textbox", { name: "Workspace title TEST" })).toHaveValue("Workspace A");
      await page.getByRole("button", { name: "TEST lose next reply", exact: true }).click();
      await page.getByRole("button", { name: "Save TEST edit", exact: true }).click();
      await page.getByTestId("phase").filter({ visible: true }).filter({ hasText: "unknown" }).waitFor();
      assert.equal(await page.getByRole("button", { name: "Save TEST edit", exact: true }).isDisabled(), true);
      await page.getByRole("button", { name: "Reconcile original operation", exact: true }).click();
      await page.getByTestId("saved-title").filter({ visible: true }).filter({ hasText: "Unsaved scoped draft" }).waitFor();
      await field.fill("Workspace A"); await field.press("Enter");
      await page.getByTestId("saved-title").filter({ visible: true }).filter({ hasText: "Workspace A" }).waitFor();
      await page.getByRole("button", { name: "TEST offline", exact: true }).click();
      await page.getByTestId("phase").filter({ visible: true }).filter({ hasText: "unavailable" }).waitFor();
      await page.getByRole("button", { name: "TEST online", exact: true }).click();
      assert.equal(await page.getByTestId("phase").filter({ visible: true }).textContent(), "unavailable");
      await page.getByRole("button", { name: "Read current owner", exact: true }).click();
      await page.getByTestId("phase").filter({ visible: true }).filter({ hasText: "ready" }).waitFor();
      await page.getByRole("button", { name: "Empty workspace", exact: true }).click();
      await page.getByTestId("phase").filter({ visible: true }).filter({ hasText: "empty" }).waitFor();
      await page.getByRole("button", { name: "TEST revoke", exact: true }).click();
      await page.getByTestId("phase").filter({ visible: true }).filter({ hasText: "closed" }).waitFor();
      assert.deepEqual(errors, []);
      evidence.push({ engine: name, version: browser.version(), cases: ["direct-route", "A-B-A", "navigation-draft", "independent-tabs", "unknown-operation", "reversible-edit", "offline-manual-recovery", "empty", "revocation"], errors });
      await context.close();
    } finally { await browser.close(); }
  }
  const output = resolve(import.meta.dirname, "../.qualification"); await mkdir(output, { recursive: true });
  const lock = await readFile(resolve(import.meta.dirname, "../pnpm-lock.yaml"));
  const result = { scope: "controlled TEST web only; no production SDK or authority", node: process.version,
    lockSha256: createHash("sha256").update(lock).digest("hex"), evidence };
  await writeFile(resolve(output, "web.json"), JSON.stringify(result, null, 2) + "\n");
  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
} finally { server.closeAllConnections(); await new Promise<void>(done => server.close(() => done())); }
