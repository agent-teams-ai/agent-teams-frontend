import type { Binding } from "../../workspace-isolation/fixture/src/index.ts";
import { partition, type EditResult, type ReadResult, type TestWorkspaceApi, type Workspace } from "./session.ts";

/** Controlled owner for isolated TEST only; deliberately no token, auth or real backend. */
export function createTestOwner() {
  const workspaces = new Map<string, Workspace>();
  const operations = new Map<string, EditResult>();
  let reads = 0, writes = 0, reconciliations = 0;
  let unavailable = false, revoked = false, loseReply = false;
  let release: (() => void) | undefined;
  let held: Promise<void> | undefined;
  return {
    api(binding: Binding): TestWorkspaceApi {
      const key = partition(binding);
      if (!workspaces.has(key)) workspaces.set(key, { title: `Workspace ${binding.targetId}`, revision: 1 });
      return Object.freeze({
        async read(_signal: AbortSignal): Promise<ReadResult> {
          reads++;
          if (revoked) return { status: "revoked" };
          if (unavailable) return { status: "unavailable" };
          if (binding.projectId === "empty") return { status: "empty" };
          const workspace = workspaces.get(key)!;
          return { status: "found", workspace: { ...workspace } };
        },
        async rename(input: Parameters<TestWorkspaceApi["rename"]>[0], _signal: AbortSignal): Promise<EditResult> {
          writes++;
          const receiptKey = JSON.stringify([key, input.operationId]);
          const previous = operations.get(receiptKey);
          if (previous) return previous;
          let result: EditResult;
          const current = workspaces.get(key)!;
          if (revoked) result = { status: "revoked" };
          else if (unavailable) result = { status: "unknown" };
          else if (input.revision !== current.revision) result = { status: "conflict" };
          else {
            const workspace = { title: input.title, revision: current.revision + 1 };
            workspaces.set(key, workspace); result = { status: "accepted", workspace };
          }
          operations.set(receiptKey, result);
          // Simulate accepted work completing despite abort. Closing a view is not rollback.
          if (held) await held;
          if (loseReply) { loseReply = false; throw new Error("TEST reply lost"); }
          return result;
        },
        async operation(id: string, _signal: AbortSignal): Promise<EditResult> {
          reconciliations++;
          return revoked ? { status: "revoked" } : operations.get(JSON.stringify([key, id])) ?? { status: "unknown" };
        },
      });
    },
    unavailable(value: boolean) { unavailable = value; },
    revoke() { revoked = true; },
    loseNextReply() { loseReply = true; },
    hold() { held = new Promise<void>(resolve => { release = resolve; }); },
    release() { release?.(); held = undefined; release = undefined; },
    conflict(binding: Binding) {
      const key = partition(binding), old = workspaces.get(key)!;
      workspaces.set(key, { title: "Changed by another TEST client", revision: old.revision + 1 });
    },
    counts: () => ({ reads, writes, reconciliations }),
  };
}
