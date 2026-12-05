import type { Binding, Snapshot, Source } from "@frontend-research/workspace-projection";

// TEST-only owner. Deliberately deliver already accepted responses after abort,
// and callbacks captured before unsubscribe. It makes no server-authority claim.
export function controlledSources() {
  let holdNext = false;
  let failNext = false;
  let subscriptions = 0;
  let aborts = 0;
  let reads = 0;
  let heldReady: (() => void) | undefined;
  let heldPromise = Promise.resolve();
  const held: (() => void)[] = [];
  const queued: (() => void)[] = [];
  const deliveries = new Set<(value: Snapshot) => void>();
  const tasks = new Set<Promise<void>>();
  const captured: Binding[] = [];
  return {
    create(binding: Binding): Source {
      captured.push(binding);
      return {
        async read(signal) {
          reads += 1;
          signal.addEventListener("abort", () => { aborts += 1; }, { once: true });
          const hold = holdNext, fail = failNext;
          holdNext = false; failNext = false;
          const response = await fetch("/snapshot?binding=" + encodeURIComponent(JSON.stringify(binding)));
          if (!response.ok) throw new Error("fixture read failed");
          const value: unknown = await response.json();
          if (typeof value !== "object" || value === null || !("title" in value) || !("detail" in value)
            || typeof value.title !== "string" || typeof value.detail !== "string") throw new Error("invalid fixture snapshot");
          const snapshot = { title: value.title, detail: value.detail };
          if (hold) await new Promise<void>(resolve => { held.push(resolve); heldReady?.(); });
          if (fail) throw new Error("fixture target unavailable");
          return snapshot;
        },
        subscribe(deliver) {
          subscriptions += 1; deliveries.add(deliver);
          let active = true;
          return () => { if (active) { active = false; subscriptions -= 1; deliveries.delete(deliver); } };
        },
      };
    },
    track(task: Promise<void>): void {
      tasks.add(task);
      void task.finally(() => tasks.delete(task));
    },
    async settle(): Promise<void> { await Promise.all([...tasks]); },
    holdNextRead(): void {
      holdNext = true;
      heldPromise = new Promise<void>(resolve => { heldReady = resolve; });
    },
    async waitHeld(): Promise<void> { await heldPromise; },
    releaseReads(): void { for (const release of held.splice(0)) release(); },
    queueEvent(title: string): void {
      for (const deliver of deliveries) queued.push(() => deliver({ title, detail: "captured before unsubscribe" }));
    },
    releaseEvents(): void { for (const deliver of queued.splice(0)) deliver(); },
    emit(title: string): void { for (const deliver of deliveries) deliver({ title, detail: "current subscription" }); },
    failNextRead(): void { failNext = true; },
    stats() { return { subscriptions, aborts, reads, held: held.length, queued: queued.length, tasks: tasks.size,
      captures: captured.map(value => ({ ...value })), frozen: captured.every(Object.isFrozen) }; },
  };
}
