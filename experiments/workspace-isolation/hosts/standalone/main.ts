import { createProjection, type Binding, type LocalState } from "@frontend-research/workspace-projection";
import { controlledSources } from "./controlled-source.js";

// Independently composed same-origin shell; it does not use managed membership.
const sources = controlledSources();
const values = new Map<string, LocalState>();
const textarea = document.querySelector<HTMLTextAreaElement>("#draft")!;
const checkbox = document.querySelector<HTMLInputElement>("#compact")!;
const deployment: Binding = { profileId: "standalone-web", targetId: "A", targetIncarnation: "one",
  authorityRealm: "realm", principalId: "alice", tenantId: "tenant", projectId: "project" };
let original = { ...deployment };
let session: ReturnType<typeof createProjection>;
function mount(): void {
  session?.close();
  original = { ...deployment };
  session = createProjection({ binding: original, source: binding => sources.create(binding),
    local: { read: key => values.get(key), write: (key, value) => { values.set(key, value); } },
    render(view) {
      document.querySelector("#title")!.textContent = view.snapshot?.title ?? "";
      document.querySelector("#status")!.textContent = view.status;
      textarea.value = view.draft; checkbox.checked = view.compact;
      textarea.disabled = checkbox.disabled = view.status === "closed";
    },
  });
  sources.track(session.refresh());
}
document.querySelector("#connect")!.addEventListener("click", mount);
document.querySelector("#refresh")!.addEventListener("click", () => sources.track(session.refresh()));
document.querySelector("#logout")!.addEventListener("click", () => session.close());
textarea.addEventListener("input", () => session.edit({ draft: textarea.value, compact: checkbox.checked }));
checkbox.addEventListener("change", () => session.edit({ draft: textarea.value, compact: checkbox.checked }));
mount();
Object.assign(globalThis, { qa: { ...sources, mutateCaller: () => { original.targetId = "mutated"; },
  close: () => session.close(), origin: location.origin, host: "standalone" } });
