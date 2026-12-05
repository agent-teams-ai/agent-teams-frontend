import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { classify, requireResult } from "./select-workspace-isolation.ts";

test("affected, shared, workflow and selector inputs cannot omit the experiment", () => {
  for (const path of [
    "experiments/workspace-isolation/fixture/src/index.ts", "experiments/workspace-isolation/hosts/managed/pnpm-lock.yaml",
    "experiments/workspace-isolation/tests/browser-cases.ts", ".node-version", "package.json", "pnpm-lock.yaml",
    "AGENTS.md", "BOOTSTRAP.md", "docs/architecture/vision.md", "docs/research/frontend-plan.md",
    "docs/research/workspace-target-isolation-web-discriminator.md", ".github/workflows/workspace-isolation.yml",
    ".github/scripts/select-workspace-isolation.ts", ".github/scripts/select-workspace-isolation.test.ts",
  ]) assert.equal(classify([path], true).selected, true, path);
});

test("only a complete known unrelated diff supplies an omission witness", () => {
  assert.equal(classify(["README.md", "docs/README.md", ".docs-protocol/owners.yaml"], true).selected, false);
  assert.equal(classify(["README.md"], false).selected, true);
  assert.equal(classify([], true).selected, true);
  assert.equal(classify(["new-dependency-config.toml"], true).selected, true);
});

test("deletions and either side of a rename preserve affectedness", () => {
  assert.equal(classify(["experiments/workspace-isolation/fixture/src/removed.ts"], true).selected, true);
  assert.equal(classify(["experiments/workspace-isolation/fixture/src/old.ts", "docs/moved.md"], true).selected, true);
  assert.equal(classify(["docs/old.md", "experiments/workspace-isolation/fixture/src/new.ts"], true).selected, true);
});

test("the result requires classification and every selected job", () => {
  requireResult("success", "true", "success");
  requireResult("success", "false", "skipped");
  for (const result of ["failure", "cancelled", "skipped", undefined]) {
    assert.throws(() => requireResult("success", "true", result));
  }
  assert.throws(() => requireResult("failure", "false", "skipped"));
  assert.throws(() => requireResult("success", undefined, "skipped"));
  assert.throws(() => requireResult("success", "false", "failure"));
});

test("the actual CLI classifies complete PR/push histories and deleted/renamed inputs", async () => {
  const directory = await mkdtemp(join(tmpdir(), "workspace-selection-history-"));
  const script = fileURLToPath(new URL("./select-workspace-isolation.ts", import.meta.url));
  const git = (...args: string[]): string => execFileSync("git", args, { cwd: directory, encoding: "utf8" }).trim();
  const commit = (message: string): string => {
    git("add", ".");
    git("-c", "user.name=Selector fixture", "-c", "user.email=fixture@example.invalid", "commit", "--quiet", "-m", message);
    return git("rev-parse", "HEAD");
  };
  const select = (base: string, head: string, event: "pull_request" | "push"): { selected: boolean; paths: string[]; mergeBase: string | null; head: string } =>
    JSON.parse(execFileSync(process.execPath, [script, "select"], {
      cwd: directory, encoding: "utf8",
      env: { ...process.env, BASE: base, HEAD: head, TESTED: head, EVENT_NAME: event, GITHUB_OUTPUT: join(directory, ".git/selection.output") },
    })) as { selected: boolean; paths: string[]; mergeBase: string | null; head: string };
  try {
    git("init", "--quiet");
    await mkdir(join(directory, "experiments/workspace-isolation/fixture/src"), { recursive: true });
    await mkdir(join(directory, "docs"));
    const projection = "experiments/workspace-isolation/fixture/src/projection.ts";
    const old = "experiments/workspace-isolation/fixture/src/old.ts";
    await writeFile(join(directory, projection), "export const value = 1;\n");
    await writeFile(join(directory, old), "old projection\n");
    await writeFile(join(directory, "README.md"), "baseline\n");
    const base = commit("baseline");
    await writeFile(join(directory, projection), "export const value = 2;\n");
    const implementation = commit("projection change");
    await writeFile(join(directory, "README.md"), "documentation follow-up\n");
    const candidate = commit("docs-only latest commit");
    const pr = select(base, candidate, "pull_request");
    assert.equal(pr.selected, true, "An earlier implementation change remains in the complete PR diff");
    assert.equal(pr.mergeBase, base);
    assert.equal(pr.head, candidate);
    assert.deepEqual(pr.paths.sort(), ["README.md", projection].sort());
    const push = select(implementation, candidate, "push");
    assert.equal(push.selected, false, "A known docs-only protected push has an explicit omission witness");
    git("rm", projection);
    git("mv", old, "docs/moved.md");
    const removal = commit("remove and move projection sources");
    const deleted = select(candidate, removal, "pull_request");
    assert.equal(deleted.selected, true);
    assert.ok(deleted.paths.includes(projection));
    assert.ok(deleted.paths.includes(old));
    assert.ok(deleted.paths.includes("docs/moved.md"));
    assert.equal(select("f".repeat(40), removal, "push").selected, true, "Unavailable history cannot omit the suite");
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
