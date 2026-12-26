import assert from "node:assert/strict";
import test from "node:test";
import { selectStartupTarget } from "../apps/desktop/src/target.ts";

void test("local-only remains local and a destination needs an exact confirmation", () => {
  assert.deepEqual(selectStartupTarget([]).connectSrc, []);
  assert.throws(() => selectStartupTarget(["--target=https://a.example"]), /CONFIRMATION_REQUIRED/u);
  assert.throws(() => selectStartupTarget(["--target=https://a.example", "--confirm-target=https://b.example"]), /CONFIRMATION_REQUIRED/u);
  const target = selectStartupTarget(["--target=https://a.example", "--confirm-target=https://a.example"]);
  assert.deepEqual(target.connectSrc, ["https://a.example", "wss://a.example"]);
  assert.ok(Object.isFrozen(target.connectSrc));
});
void test("no paths, wildcards, credentials, insecure remote or extra options enter CSP", () => {
  for (const value of ["https://a.example/path", "https://a.example:443", "https://user:secret@a.example", "https://*.example", "http://customer.example", "file:///tmp/x"]) {
    assert.throws(() => selectStartupTarget([`--target=${value}`, `--confirm-target=${value}`]), /ORIGIN_INVALID/u);
  }
  assert.throws(() => selectStartupTarget(["--target=local-only", "--target=local-only"]), /OPTIONS_INVALID/u);
  assert.throws(() => selectStartupTarget(["--allow-all=true"]), /OPTIONS_INVALID/u);
});
