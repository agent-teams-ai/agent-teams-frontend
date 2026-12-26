import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { resolve, relative } from "node:path";

const root = resolve(import.meta.dirname, "..");
const digest = async (path: string) => createHash("sha256").update(await readFile(path)).digest("hex");
async function files(directory: string): Promise<string[]> {
  const found: string[] = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (["node_modules", "dist", ".expo", ".qualification"].includes(entry.name)) continue;
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) found.push(...await files(path));
    else if (entry.isFile()) found.push(path);
  }
  return found.sort();
}
const source = await Promise.all((await files(root)).map(async path => ({ path: relative(root, path), sha256: await digest(path) })));
const outputs: { path: string; sha256: string }[] = [];
async function output(directory: string): Promise<void> {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) await output(path);
    else if (entry.isFile()) outputs.push({ path: relative(root, path), sha256: await digest(path) });
  }
}
await output(resolve(root, "apps/universal/dist/web"));
await output(resolve(root, "apps/universal/dist/native"));
const result = { scope: "Uncommitted private TEST source and export identities, not a release receipt",
  node: process.version, source, outputs: outputs.sort((a, b) => a.path.localeCompare(b.path)) };
await mkdir(resolve(root, ".qualification"), { recursive: true });
await writeFile(resolve(root, ".qualification/artifacts.json"), JSON.stringify(result, null, 2) + "\n");
process.stdout.write(`${source.length} source inputs and ${outputs.length} export files recorded\n`);
