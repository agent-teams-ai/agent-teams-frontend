import { createProjection, type Binding, type LocalState, type View } from "@frontend-research/workspace-projection";
import { controlledSources } from "./controlled-source.js";

const select = document.querySelector<HTMLSelectElement>("#context")!;
const draft = document.querySelector<HTMLTextAreaElement>("#draft")!;
const compact = document.querySelector<HTMLInputElement>("#compact")!;
const title = document.querySelector<HTMLOutputElement>("#title")!;
const status = document.querySelector<HTMLOutputElement>("#status")!;
const sources = controlledSources();
const values = new Map<string, LocalState>();
const base: Binding = { profileId: "managed-web", targetId: "A", targetIncarnation: "one",
  authorityRealm: "realm", principalId: "alice", tenantId: "tenant", projectId: "project" };
const contexts: Record<string, Binding> = {
  A: base, B: { ...base, targetId: "B" }, principal: { ...base, principalId: "bob" },
  tenant: { ...base, tenantId: "tenant-two" }, project: { ...base, projectId: "project-two" },
  incarnation: { ...base, targetIncarnation: "two" }, realm: { ...base, authorityRealm: "realm-two" },
  profile: { ...base, profileId: "managed-web-two" },
};
let original = { ...base };
let current: ReturnType<typeof createProjection> | undefined;
function render(view: View): void {
  title.textContent = view.snapshot?.title ?? ""; status.textContent = view.status;
  draft.value = view.draft; compact.checked = view.compact;
  draft.disabled = compact.disabled = view.status === "closed";
}
function open(): void {
  current?.close();
  const selected = contexts[select.value];
  if (!selected) throw new Error("Unknown managed membership fixture");
  original = { ...selected };
  current = createProjection({ binding: original, source: sources.create,
    local: { read: key => values.get(key), write: (key, value) => { values.set(key, value); } }, render });
  sources.track(current.refresh());
}
select.addEventListener("change", open);
document.querySelector("#refresh")!.addEventListener("click", () => { if (current) sources.track(current.refresh()); });
document.querySelector("#revoke")!.addEventListener("click", () => current?.close());
const edit = (): void => current?.edit({ draft: draft.value, compact: compact.checked });
draft.addEventListener("input", edit); compact.addEventListener("change", edit);
open();
Object.assign(globalThis, { qa: { ...sources, mutateCaller: () => { original.targetId = "mutated"; },
  close: () => current?.close(), origin: location.origin, host: "managed" } });
