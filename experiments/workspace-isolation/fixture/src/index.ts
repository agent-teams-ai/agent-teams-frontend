// Private TEST contract. No SDK, authentication, authority or wire-protocol claim.
export interface Binding {
  readonly profileId: string;
  readonly targetId: string;
  readonly targetIncarnation: string;
  readonly authorityRealm: string;
  readonly principalId: string;
  readonly tenantId: string;
  readonly projectId: string;
}
export interface Snapshot { readonly title: string; readonly detail: string }
export interface LocalState { readonly draft: string; readonly compact: boolean }
export interface LocalStore {
  read(key: string): LocalState | undefined;
  write(key: string, value: LocalState): void;
}
export interface Source {
  read(signal: AbortSignal): Promise<Snapshot>;
  subscribe(deliver: (value: Snapshot) => void): () => void;
}
export interface View extends LocalState {
  readonly status: "loading" | "ready" | "unavailable" | "closed";
  readonly snapshot: Snapshot | undefined;
}

/** One immutable client selection, with its own disposable delivery fence. */
export function createProjection(options: {
  readonly binding: Binding;
  readonly source: (binding: Binding) => Source;
  readonly local: LocalStore;
  readonly render: (view: View) => void;
}) {
  const binding: Binding = Object.freeze({ ...options.binding });
  const key = JSON.stringify([binding.profileId, binding.targetId, binding.targetIncarnation,
    binding.authorityRealm, binding.principalId, binding.tenantId, binding.projectId]);
  const source = options.source(binding);
  const abort = new AbortController();
  let closed = false;
  let readOrdinal = 0;
  let local: LocalState = { ...(options.local.read(key) ?? { draft: "", compact: false }) };
  let status: View["status"] = "loading";
  let snapshot: Snapshot | undefined;
  const live = (): boolean => !closed;
  const render = (): void => options.render(Object.freeze({ ...local, status, snapshot }));
  const accept = (value: Snapshot): void => {
    snapshot = Object.freeze({ title: value.title, detail: value.detail });
    status = "ready";
    render();
  };
  const unsubscribe = source.subscribe(value => {
    if (!live()) return;
    readOrdinal += 1;
    accept(value);
  });
  render();
  return Object.freeze({
    binding,
    async refresh(): Promise<void> {
      if (!live()) return;
      const ordinal = ++readOrdinal;
      status = "loading";
      snapshot = undefined;
      render();
      try {
        const value = await source.read(abort.signal);
        if (live() && ordinal === readOrdinal) accept(value);
      } catch {
        if (live() && ordinal === readOrdinal) {
          status = "unavailable";
          snapshot = undefined;
          render();
        }
      }
    },
    edit(value: LocalState): void {
      if (!live()) return;
      local = Object.freeze({ draft: value.draft, compact: value.compact });
      options.local.write(key, local);
      render();
    },
    close(): void {
      if (closed) return;
      closed = true;
      readOrdinal += 1;
      abort.abort();
      unsubscribe();
      snapshot = undefined;
      status = "closed";
      render();
    },
  });
}
