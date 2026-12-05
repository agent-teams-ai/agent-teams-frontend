import assert, { AssertionError } from "node:assert/strict";
import { expect, type Browser, type Page } from "@playwright/test";

interface QA {
  holdNextRead(): void; waitHeld(): Promise<void>; releaseReads(): void;
  queueEvent(title: string): void; releaseEvents(): void; emit(title: string): void;
  failNextRead(): void; settle(): Promise<void>; mutateCaller(): void; close(): void;
  stats(): { subscriptions: number; aborts: number; reads: number; held: number;
    queued: number; tasks: number; captures: unknown[]; frozen: boolean };
}
declare global { var qa: QA; }
const managedA = "Managed A/alice/tenant/project/one/realm/managed-web";
const managedB = "Managed B/alice/tenant/project/one/realm/managed-web";
const standaloneA = "Standalone A/alice/tenant/project/one/realm/standalone-web";
async function ready(page: Page, title: string): Promise<void> {
  await expect(page.locator("#status")).toHaveText("ready");
  await expect(page.locator("#title")).toHaveText(title);
}
async function release(page: Page): Promise<void> {
  await page.evaluate(async () => { qa.releaseReads(); qa.releaseEvents(); await qa.settle(); });
}
async function hold(page: Page, event: string): Promise<void> {
  await page.evaluate(value => { qa.holdNextRead(); qa.queueEvent(value); }, event);
  await page.locator("#refresh").click();
  await page.evaluate(() => qa.waitHeld());
}
async function retiredDelivery(browser: Browser, origin: string) {
  const page = await browser.newPage();
  try {
    await page.goto(origin); await ready(page, managedA);
    await page.evaluate(() => qa.queueEvent("retired A event"));
    await page.locator("#context").selectOption("B"); await ready(page, managedB);
    const before = await page.locator("#title").textContent();
    await page.evaluate(() => qa.releaseEvents());
    const after = await page.locator("#title").textContent();
    await page.evaluate(async () => { qa.close(); await qa.settle(); });
    return { before, after };
  } finally { await page.close(); }
}

export async function qualifyBrowser(browser: Browser, origins: { managed: string; standalone: string; mutant: string }) {
  const context = await browser.newContext();
  const managed = await context.newPage(), standalone = await context.newPage();
  const errors: string[] = [], requests: { host: string; url: string }[] = [], passed: string[] = [];
  for (const [host, page] of [["managed", managed], ["standalone", standalone]] as const) {
    page.on("pageerror", error => errors.push(host + ": " + error.message));
    page.on("request", request => requests.push({ host, url: request.url() }));
  }
  try {
    assert.notEqual(origins.managed, origins.standalone);
    await Promise.all([managed.goto(origins.managed), standalone.goto(origins.standalone)]);
    await ready(managed, managedA); await ready(standalone, standaloneA);
    await managed.locator("#draft").fill("managed unsaved"); await managed.locator("#compact").check();
    await expect(standalone.locator("#draft")).toHaveValue("");
    await expect(standalone.locator("#compact")).not.toBeChecked();
    passed.push("independent-origins-and-useful-read");

    const scopes = [
      ["B", managedB],
      ["principal", "Managed A/bob/tenant/project/one/realm/managed-web"],
      ["tenant", "Managed A/alice/tenant-two/project/one/realm/managed-web"],
      ["project", "Managed A/alice/tenant/project-two/one/realm/managed-web"],
      ["incarnation", "Managed A/alice/tenant/project/two/realm/managed-web"],
      ["realm", "Managed A/alice/tenant/project/one/realm-two/managed-web"],
      ["profile", "Managed A/alice/tenant/project/one/realm/managed-web-two"],
    ] as const;
    for (const [scope, title] of scopes) {
      await managed.locator("#context").selectOption(scope); await ready(managed, title);
      await expect(managed.locator("#draft")).toHaveValue("");
      await expect(managed.locator("#compact")).not.toBeChecked();
      await managed.locator("#draft").fill(scope + " private draft");
      await managed.locator("#context").selectOption("A"); await ready(managed, managedA);
      await expect(managed.locator("#draft")).toHaveValue("managed unsaved");
      await expect(managed.locator("#compact")).toBeChecked();
      passed.push("local-state-partition-" + scope);
    }

    await hold(managed, "retired A event");
    await managed.locator("#context").selectOption("B"); await ready(managed, managedB);
    await release(managed); await ready(managed, managedB);
    await expect(managed.locator("#draft")).toHaveValue("B private draft");
    assert.equal((await managed.evaluate(() => qa.stats())).subscriptions, 1);
    passed.push("held-read-and-captured-event-A-to-B");

    await managed.locator("#context").selectOption("A"); await ready(managed, managedA);
    await hold(managed, "retired same-key A event");
    await managed.locator("#context").selectOption("B"); await ready(managed, managedB);
    await managed.locator("#context").selectOption("A"); await ready(managed, managedA);
    await managed.evaluate(() => qa.emit("fresh A generation"));
    await release(managed); await ready(managed, "fresh A generation");
    passed.push("same-key-A-B-A-generation-fence");

    await hold(managed, "unused capture");
    await managed.evaluate(() => { qa.releaseEvents(); qa.emit("newer subscription result"); });
    await release(managed); await ready(managed, "newer subscription result");
    passed.push("newer-event-wins-over-held-read");

    for (const page of [managed, standalone]) {
      await page.evaluate(() => qa.mutateCaller());
      await page.locator("#refresh").click();
      await ready(page, page === managed ? managedA : standaloneA);
      assert.equal((await page.evaluate(() => qa.stats())).frozen, true);
      const captures = (await page.evaluate(() => qa.stats())).captures;
      assert.deepEqual(captures.at(-1), { profileId: page === managed ? "managed-web" : "standalone-web",
        targetId: "A", targetIncarnation: "one", authorityRealm: "realm",
        principalId: "alice", tenantId: "tenant", projectId: "project" });
    }
    passed.push("immutable-caller-binding-in-both-hosts");

    await hold(managed, "revoked response"); await managed.locator("#revoke").click();
    await release(managed);
    await expect(managed.locator("#status")).toHaveText("closed");
    await expect(managed.locator("#title")).toHaveText("");
    await expect(managed.locator("#draft")).toBeDisabled();
    const closedReads = (await managed.evaluate(() => qa.stats())).reads;
    await managed.locator("#refresh").click();
    assert.equal((await managed.evaluate(() => qa.stats())).reads, closedReads);
    passed.push("revocation-closes-admission-and-late-delivery");

    await standalone.locator("#draft").fill("standalone unsaved");
    await standalone.locator("#compact").check();
    const priorReads = (await standalone.evaluate(() => qa.stats())).reads;
    await standalone.evaluate(() => qa.failNextRead()); await standalone.locator("#refresh").click();
    await standalone.evaluate(() => qa.settle());
    await expect(standalone.locator("#status")).toHaveText("unavailable");
    await expect(standalone.locator("#title")).toHaveText("");
    await expect(standalone.locator("#draft")).toHaveValue("standalone unsaved");
    await expect(standalone.locator("#compact")).toBeChecked();
    assert.equal((await standalone.evaluate(() => qa.stats())).reads, priorReads + 1);
    await standalone.locator("#refresh").click(); await ready(standalone, standaloneA);
    passed.push("unavailable-owner-manual-recovery-and-dirty-draft");

    await hold(standalone, "logged-out response"); await standalone.locator("#logout").click();
    await release(standalone);
    await expect(standalone.locator("#status")).toHaveText("closed");
    await expect(standalone.locator("#title")).toHaveText("");
    passed.push("standalone-logout-fences-held-delivery");
    for (const page of [managed, standalone]) {
      await page.evaluate(() => qa.close());
      const stats = await page.evaluate(() => qa.stats());
      assert.equal(stats.subscriptions, 0); assert.equal(stats.held, 0);
      assert.equal(stats.queued, 0); assert.equal(stats.tasks, 0); assert.ok(stats.aborts > 0);
    }
    for (const request of requests) assert.equal(new URL(request.url).origin,
      request.host === "managed" ? origins.managed : origins.standalone, "no cross-Host source fallback");
    assert.deepEqual(errors, []);
    passed.push("cleanup-and-own-origin-only-requests");

    const baseline = await retiredDelivery(browser, origins.managed);
    assert.deepEqual(baseline, { before: managedB, after: managedB });
    const mutant = await retiredDelivery(browser, origins.mutant);
    assert.equal(mutant.before, managedB);
    assert.throws(() => assert.equal(mutant.after, mutant.before), error =>
      error instanceof AssertionError && error.actual === "retired A event" && error.expected === managedB);
    passed.push("omitted-live-fence-counterfactual-rejected");
    assert.equal(new Set(passed).size, 17);
    assert.equal(passed.length, 17);
    return { passed, requests: requests.length, baseline, mutant, errors };
  } finally { await context.close(); }
}
