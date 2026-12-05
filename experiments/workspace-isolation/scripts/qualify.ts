import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { createServer, type Server } from "node:http";
import { copyFile, cp, mkdir, mkdtemp, readFile, readdir, realpath, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { build } from "esbuild";
import { chromium } from "@playwright/test";
import { qualifyBrowser } from "../tests/browser-cases.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const args = process.argv.slice(2);
const refresh = args.length === 1 && args[0] === "--refresh-consumer-locks";
assert.ok(args.length === 0 || refresh, "Only --refresh-consumer-locks is supported");
const manager = process.env.npm_execpath;
assert.ok(manager, "Use the pinned pnpm script");
const execute = promisify(execFile);
async function run(program: string, arguments_: string[], cwd: string): Promise<string> {
  const result = await execute(program, arguments_, { cwd, maxBuffer: 8 * 1024 * 1024 });
  if (result.stderr) process.stderr.write(result.stderr);
  return result.stdout;
}
const pnpm = (arguments_: string[], cwd: string) => run(process.execPath, [manager, ...arguments_], cwd);
const digest = (value: Uint8Array | string) => createHash("sha256").update(value).digest("hex");
const temporary = await realpath(await mkdtemp(join(tmpdir(), "frontend-workspace-consumers-")));
const output = join(root, ".qualification");
const compiler = join(root, "node_modules/typescript/bin/tsc");
const servers: Server[] = [];
let browser: Awaited<ReturnType<typeof chromium.launch>> | undefined;

async function bundle(consumer: string): Promise<Buffer> {
  const result = await build({ absWorkingDir: consumer, entryPoints: ["main.ts"], outfile: "main.js",
    bundle: true, format: "esm", target: "es2023", metafile: true });
  const inputs = Object.keys(result.metafile.inputs).map(path => resolve(consumer, path));
  assert.ok(inputs.every(path => path.startsWith(consumer + "/")), "No source checkout or other Host imports");
  assert.ok(inputs.some(path => path.includes("workspace-projection")), "Actually bundle the installed artifact");
  return readFile(join(consumer, "main.js"));
}
async function serve(consumer: string, host: "Managed" | "Standalone"): Promise<string> {
  const html = await readFile(join(consumer, "index.html")), javascript = await readFile(join(consumer, "main.js"));
  const server = createServer((request, response) => {
    const url = new URL(request.url ?? "/", "http://fixture.invalid");
    if (url.pathname === "/") { response.writeHead(200, { "Content-Type": "text/html" }).end(html); return; }
    if (url.pathname === "/main.js") { response.writeHead(200, { "Content-Type": "text/javascript" }).end(javascript); return; }
    if (url.pathname !== "/snapshot") { response.writeHead(404).end(); return; }
    try {
      // Controlled presentation source only. This is not an authority endpoint.
      const binding: unknown = JSON.parse(url.searchParams.get("binding") ?? "null");
      assert.ok(binding !== null && typeof binding === "object");
      const fields = ["targetId", "principalId", "tenantId", "projectId", "targetIncarnation", "authorityRealm", "profileId"];
      const parts = fields.map(key => { const value: unknown = Reflect.get(binding, key); assert.equal(typeof value, "string"); return value; });
      response.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" })
        .end(JSON.stringify({ title: host + " " + parts.join("/"), detail: "authored TEST readback" }));
    } catch { response.writeHead(400).end(); }
  });
  servers.push(server);
  await new Promise<void>((done, reject) => { server.once("error", reject); server.listen(0, "127.0.0.1", done); });
  const address = server.address(); assert.ok(address && typeof address !== "string");
  return "http://127.0.0.1:" + String(address.port);
}
try {
  assert.equal((await pnpm(["--version"], root)).trim(), "11.28.10");
  assert.equal((await run(process.execPath, [compiler, "--version"], root)).trim(), "Version 7.0.2");
  await mkdir(output, { recursive: true });
  await pnpm(["pack", "--pack-destination", temporary], join(root, "fixture"));
  const packed = (await readdir(temporary)).filter(name => name.endsWith(".tgz"));
  assert.equal(packed.length, 1);
  const packedName = packed[0]; assert.ok(packedName);
  const artifact = join(temporary, "artifact.tgz");
  await copyFile(join(temporary, packedName), artifact);
  const archiveSha256 = digest(await readFile(artifact));
  const members = (await run("tar", ["-tzf", artifact], root)).trim().split("\n").sort();
  assert.deepEqual(members, ["package/dist/index.d.ts", "package/dist/index.js", "package/package.json"]);
  const manifest = JSON.parse(await run("tar", ["-xOf", artifact, "package/package.json"], root)) as {
    private?: boolean; name?: string; dependencies?: unknown;
  };
  assert.equal(manifest.private, true); assert.equal(manifest.name, "@frontend-research/workspace-projection");
  assert.equal(manifest.dependencies, undefined);
  const paths = ["package.json", "dist/index.js", "dist/index.d.ts"];
  const expected = new Map<string, string>();
  for (const path of paths) expected.set(path, await run("tar", ["-xOf", artifact, "package/" + path], root));
  async function assertInstalled(consumer: string): Promise<void> {
    assert.equal(digest(await readFile(artifact)), archiveSha256);
    for (const path of paths) assert.equal(await readFile(join(consumer, "node_modules/@frontend-research/workspace-projection", path), "utf8"),
      expected.get(path), "Installed bytes match the single retained archive");
  }
  const consumers: { host: string; archiveSha256: string; bundleSha256: string; bundleBytes: number }[] = [];
  const origins = { managed: "", standalone: "", mutant: "" };
  for (const host of ["managed", "standalone"] as const) {
    const source = join(root, "hosts", host), consumer = join(temporary, "hosts", host);
    await mkdir(consumer, { recursive: true });
    for (const name of ["package.json", "index.html", "main.ts"]) await copyFile(join(source, name), join(consumer, name));
    await copyFile(join(root, "hosts/controlled-source.ts"), join(consumer, "controlled-source.ts"));
    if (refresh) {
      await pnpm(["install", "--lockfile-only", "--ignore-scripts", "--config.registry=https://registry.npmjs.org/"], consumer);
      await copyFile(join(consumer, "pnpm-lock.yaml"), join(source, "pnpm-lock.yaml"));
    } else await copyFile(join(source, "pnpm-lock.yaml"), join(consumer, "pnpm-lock.yaml"));
    const lockBytes = await readFile(join(consumer, "pnpm-lock.yaml"));
    await pnpm(["install", "--frozen-lockfile", "--ignore-scripts", "--engine-strict", "--config.registry=https://registry.npmjs.org/"], consumer);
    await assertInstalled(consumer);
    await pnpm(["install", "--frozen-lockfile", "--ignore-scripts", "--engine-strict", "--config.registry=https://registry.npmjs.org/"], consumer);
    assert.deepEqual(await readFile(join(consumer, "pnpm-lock.yaml")), lockBytes);
    await assertInstalled(consumer);
    await writeFile(join(consumer, "tsconfig.json"), JSON.stringify({
      compilerOptions: { target: "ES2023", module: "NodeNext", moduleResolution: "NodeNext",
        lib: ["ES2023", "DOM", "DOM.Iterable"], types: [], strict: true,
        exactOptionalPropertyTypes: true, noUncheckedIndexedAccess: true, noUnusedLocals: true,
        noUnusedParameters: true, noImplicitReturns: true, noFallthroughCasesInSwitch: true,
        verbatimModuleSyntax: true, skipLibCheck: false, noEmit: true },
      include: ["*.ts"],
    }, null, 2));
    await run(process.execPath, [compiler, "--project", "tsconfig.json"], consumer);
    const javascript = await bundle(consumer);
    origins[host] = await serve(consumer, host === "managed" ? "Managed" : "Standalone");
    consumers.push({ host, archiveSha256, bundleSha256: digest(javascript), bundleBytes: javascript.length });
  }
  // Deliberately changed, physically separate TEST copy; never an adopted artifact.
  const mutant = join(temporary, "counterfactual");
  await cp(join(temporary, "hosts/managed"), mutant, { recursive: true, dereference: true });
  const entry = join(mutant, "node_modules/@frontend-research/workspace-projection/dist/index.js");
  const original = await readFile(entry, "utf8"), needle = "const live = () => !closed;";
  assert.equal(original.split(needle).length, 2, "Exactly one selected fence is omitted");
  await writeFile(entry, original.replace(needle, "const live = () => true;"));
  await bundle(mutant); origins.mutant = await serve(mutant, "Managed");
  await assertInstalled(join(temporary, "hosts/managed"));
  await assertInstalled(join(temporary, "hosts/standalone"));
  browser = await chromium.launch({ headless: true });
  const witnesses = await qualifyBrowser(browser, origins);
  const repository = resolve(root, "../..");
  const revision = (await run("git", ["rev-parse", "HEAD"], repository)).trim();
  const sourceState = (await run("git", ["status", "--porcelain"], repository)).trim() === "" ? "clean" : "modified";
  const sourceFiles = (await run("git", ["ls-files", "--cached", "--others", "--exclude-standard", "experiments/workspace-isolation", ".github/workflows/workspace-isolation.yml", ".github/scripts"], repository)).trim().split("\n").filter(Boolean).sort();
  const source = await Promise.all(sourceFiles.map(async path => ({ path, sha256: digest(await readFile(join(repository, path))) })));
  const evidence = { scope: "private Workspace client isolation Web experiment", revision, sourceState,
    runtime: process.version, pnpm: "11.28.10", typescript: "7.0.2", chromium: browser.version(),
    archiveSha256, source, consumers, origins, witnesses,
    unclaimed: ["product E2E", "real Orchestrator SDK", "server authority or human presence", "production admission",
      "public SPI", "credential custody", "native Fully Local V1", "remote TLS/CORS", "other browsers", "persistent draft policy"] };
  await copyFile(artifact, join(output, "candidate.tgz"));
  await writeFile(join(output, "evidence.json"), JSON.stringify(evidence, null, 2) + "\n");
  process.stdout.write(JSON.stringify(evidence, null, 2) + "\n");
} finally {
  await browser?.close();
  for (const server of servers) if (server.listening) await new Promise<void>((done, reject) =>
    server.close(error => error ? reject(error) : done()));
  await rm(temporary, { recursive: true, force: true });
}
