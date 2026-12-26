import assert from "node:assert/strict";
import test from "node:test";
import { createSession, type Draft } from "../src/session.ts";
import { createTestOwner } from "../src/test-owner.ts";
import type { Binding } from "../../workspace-isolation/fixture/src/index.ts";

const binding: Binding = { targetId: "A", targetIncarnation: "one", authorityRealm: "TEST",
  principalId: "alice", tenantId: "tenant", projectId: "project", profileId: "TEST" };
function harness() {
  const owner = createTestOwner(), drafts = new Map<string, Draft>();
  let id = 0;
  const open = (selected = binding) => createSession(selected, owner.api(selected), drafts, () => `op-${++id}`);
  return { owner, open };
}
void test("retained commands after close cannot read, edit or issue another write", async () => {
  const { owner, open } = harness(), session = open();
  await session.load(); session.edit("private A draft");
  const stale = { save: session.save, edit: session.edit, read: session.load };
  const detach = session.subscribe(() => {});
  session.close(); session.close();
  const counts = owner.counts();
  stale.edit("unexpected"); await stale.save(); await stale.read(); detach();
  assert.deepEqual(owner.counts(), counts);
  assert.equal(session.liveSubscriptions(), 0);
  assert.equal(session.getSnapshot().phase, "closed");
});
void test("A -> B -> A cannot apply a late completion; original operation reconciles without replay", async () => {
  const { owner, open } = harness(), a = open();
  await a.load(); a.edit("accepted A"); owner.hold();
  const pending = a.save(); assert.equal(owner.counts().writes, 1); a.close();
  const b = open({ ...binding, targetId: "B" }); await b.load(); b.edit("B draft");
  const returned = open(); await returned.load();
  assert.equal(returned.getSnapshot().phase, "unknown");
  owner.release(); await pending;
  assert.equal(returned.getSnapshot().phase, "unknown");
  assert.equal(b.getSnapshot().title, "B draft");
  await returned.reconcile();
  assert.equal(returned.getSnapshot().title, "accepted A");
  assert.equal(owner.counts().writes, 1);
  assert.equal(owner.counts().reconciliations, 1);
  b.close(); returned.close();
});
void test("lost response needs explicit original-operation recovery, and edits are reversible", async () => {
  const { owner, open } = harness(), session = open(); await session.load();
  session.edit("draft"); session.discard(); assert.equal(session.getSnapshot().title, "Workspace A");
  session.edit("kept by owner"); owner.loseNextReply(); await session.save();
  assert.equal(session.getSnapshot().phase, "unknown"); await session.save();
  assert.equal(owner.counts().writes, 1); await session.reconcile();
  assert.equal(session.getSnapshot().phase, "ready"); assert.equal(session.getSnapshot().title, "kept by owner");
  session.edit("Workspace A"); await session.save();
  assert.equal(session.getSnapshot().workspace?.revision, 3); session.close();
});
void test("conflict never overwrites owner state; offline recovery is manual and keeps a scoped draft", async () => {
  const { owner, open } = harness(), session = open(); await session.load(); session.edit("mine");
  owner.conflict(binding); await session.save(); assert.equal(session.getSnapshot().phase, "conflict");
  await session.load(); assert.equal(session.getSnapshot().workspace?.title, "Changed by another TEST client");
  assert.equal(session.getSnapshot().title, "mine");
  owner.unavailable(true); await session.load(); const counts = owner.counts();
  assert.equal(session.getSnapshot().phase, "unavailable"); await session.save();
  assert.deepEqual(owner.counts(), counts); owner.unavailable(false); await session.load();
  assert.equal(session.getSnapshot().title, "mine"); session.close();
});
void test("revocation and resume/remount close old commands; each mount makes only one read", async () => {
  const { owner, open } = harness(), first = open(); await first.load(); first.edit("draft"); first.close();
  const second = open(); await second.load(); assert.equal(owner.counts().reads, 2);
  assert.equal(second.getSnapshot().title, "draft");
  owner.revoke(); await second.load(); const counts = owner.counts(); await second.save(); await first.save();
  assert.equal(second.getSnapshot().workspace, undefined); assert.equal(second.getSnapshot().phase, "closed");
  assert.deepEqual(owner.counts(), counts); assert.equal(second.liveSubscriptions(), 0);
});
void test("an intentionally empty dirty draft survives a new selection", async () => {
  const { open } = harness(), first = open(); await first.load(); first.edit(""); first.close();
  const second = open(); await second.load(); assert.equal(second.getSnapshot().title, ""); second.close();
});
