import type { Binding } from "../../workspace-isolation/fixture/src/index.ts";

/** Private TEST presentation API. Not an Orchestrator SDK or wire contract. */
export interface Workspace { readonly title: string; readonly revision: number }
export type ReadResult = { readonly status: "found"; readonly workspace: Workspace }
  | { readonly status: "empty" | "unavailable" | "revoked" };
export type EditResult = { readonly status: "accepted"; readonly workspace: Workspace }
  | { readonly status: "conflict" | "unknown" | "revoked" };
export interface TestWorkspaceApi {
  readonly read: (signal: AbortSignal) => Promise<ReadResult>;
  readonly rename: (input: { readonly title: string; readonly revision: number;
    readonly operationId: string }, signal: AbortSignal) => Promise<EditResult>;
  readonly operation: (operationId: string, signal: AbortSignal) => Promise<EditResult>;
}
export interface Draft { title: string; initialized?: true; pendingOperation?: string }
export interface View {
  readonly phase: "loading" | "ready" | "empty" | "unavailable" | "saving" | "conflict" | "unknown" | "closed";
  readonly title: string;
  readonly workspace: Workspace | undefined;
}

export function partition(binding: Binding): string {
  return JSON.stringify([binding.profileId, binding.targetId, binding.targetIncarnation,
    binding.authorityRealm, binding.principalId, binding.tenantId, binding.projectId]);
}

/** A fresh object per selection, including A -> B -> A and a development remount. */
export function createSession(binding: Binding, api: TestWorkspaceApi, drafts: Map<string, Draft>,
  nextOperationId: () => string) {
  const key = partition(binding);
  const abort = new AbortController();
  const listeners = new Set<() => void>();
  const draft = drafts.get(key) ?? { title: "" };
  drafts.set(key, draft);
  let active = true;
  let ordinal = 0;
  let state: View = { phase: draft.pendingOperation ? "unknown" : "loading", title: draft.title, workspace: undefined };
  const publish = (next: View) => { state = Object.freeze(next); for (const listen of listeners) listen(); };
  const close = () => {
    if (!active) return;
    active = false; ordinal++; abort.abort();
    publish({ phase: "closed", title: "", workspace: undefined });
    listeners.clear();
  };
  const current = (token: number) => active && ordinal === token;
  function apply(result: EditResult): void {
    if (result.status === "revoked") { close(); return; }
    if (result.status === "accepted") {
      draft.title = result.workspace.title; draft.initialized = true; delete draft.pendingOperation;
      publish({ phase: "ready", title: draft.title, workspace: Object.freeze({ ...result.workspace }) });
    } else {
      // An unknown result keeps its original operation across a new selection.
      if (result.status === "conflict") delete draft.pendingOperation;
      publish({ ...state, phase: result.status });
    }
  }
  return Object.freeze({
    binding: Object.freeze({ ...binding }),
    getSnapshot: () => state,
    subscribe(listener: () => void) {
      if (!active) return () => {};
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    async load(): Promise<void> {
      if (!active || draft.pendingOperation || state.phase === "saving") return;
      const token = ++ordinal;
      publish({ ...state, phase: "loading", workspace: undefined });
      try {
        const result = await api.read(abort.signal);
        if (!current(token)) return;
        if (result.status === "revoked") { close(); return; }
        if (result.status === "found") {
          // Keep an existing unsaved draft, even after offline recovery.
          if (!draft.initialized) { draft.title = result.workspace.title; draft.initialized = true; }
          publish({ phase: "ready", title: draft.title, workspace: Object.freeze({ ...result.workspace }) });
        } else publish({ phase: result.status, title: draft.title, workspace: undefined });
      } catch {
        if (current(token)) publish({ ...state, phase: "unavailable", workspace: undefined });
      }
    },
    edit(title: string): void {
      if (!active || state.phase !== "ready") return;
      draft.title = title; draft.initialized = true; publish({ ...state, title });
    },
    async save(): Promise<void> {
      if (!active || state.phase !== "ready" || !state.workspace || draft.pendingOperation
        || !draft.title.trim() || draft.title.trim() === state.workspace.title) return;
      const token = ++ordinal;
      const operationId = nextOperationId();
      draft.pendingOperation = operationId;
      const input = { title: draft.title.trim(), revision: state.workspace.revision, operationId };
      publish({ ...state, phase: "saving" });
      try {
        const result = await api.rename(input, abort.signal);
        if (current(token)) apply(result);
      } catch {
        if (current(token)) publish({ ...state, phase: "unknown" });
      }
    },
    async reconcile(): Promise<void> {
      if (!active || !draft.pendingOperation || state.phase !== "unknown") return;
      const token = ++ordinal;
      try {
        const result = await api.operation(draft.pendingOperation, abort.signal);
        if (current(token)) apply(result);
      } catch { /* Unknown remains unknown; no automatic replay. */ }
    },
    discard(): void {
      if (!active || draft.pendingOperation || !state.workspace || state.phase !== "ready") return;
      draft.title = state.workspace.title; publish({ ...state, title: draft.title });
    },
    close,
    liveSubscriptions: () => listeners.size,
  });
}
export type Session = ReturnType<typeof createSession>;
