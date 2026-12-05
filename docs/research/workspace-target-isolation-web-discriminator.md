---
id: research.workspace-target-isolation
type: study
status: proposed
owner: frontend/maintainers
summary: A private two-Host Workspace readback experiment for client target, scope and lifecycle isolation.
---

# Workspace target isolation Web discriminator

## Scope and status

This private, finite client experiment follows the
[first qualification candidate](frontend-plan.md#first-qualification-candidate).
It admits no production Frontend, renderer or Orchestrator SDK. The source is
[experiments/workspace-isolation](../../experiments/workspace-isolation).
The study remains proposed; execution evidence must name its actual revision,
archive and environment.

The missing join is a Workspace readback with a dirty local draft while a client
changes Target, principal, scope or selection generation.
[UI Foundation #7](https://github.com/agent-teams-ai/ui-foundation/pull/7) qualifies
a different primitive/renderer boundary.
[LMU #34](https://github.com/agent-teams-ai/live-module-updates/pull/34) owns signed
Configure/lifetime evidence. Neither supplies this client projection join.

## Bounded implementation

One headless private TEST package owns a disposable readback projection. Its
binding is copied and frozen before creating the source. Draft and preference
keys include profile, Target identity, Target incarnation, authority realm,
principal, tenant and project. A JSON tuple avoids separator collisions. Local
state exists only in each Host's memory; persistent draft retention, credential
storage and logout retention policy are not selected.

The managed Host chooses authored membership contexts. The standalone Host
independently composes its co-deployed source, refresh, connect and logout actions.
Each has its own installation directory, store and HTTP origin. Both consume
one tarball through the package export; no source alias, private backend import
or shared consumer node_modules supplies the artifact.

The controlled TEST source performs same-origin HTTP reads. It can hold an
already accepted result or a callback captured before unsubscribe. This checks
client retirement even when cancellation cannot retract accepted work. It
establishes no real grants or current server authority. Those checks remain
with the existing Orchestrator owners.

Retiring a selection closes it before abort and unsubscribe. Late completion
cannot write a new selection, including A→B→A with identical public identifiers.
A newer subscription result supersedes an older read within a live selection.
A failed read clears displayed source data, preserves its scoped dirty draft
and requires explicit refresh; no target fallback or mutation replay is added.

## Qualification inventory

The runner uses strict TypeScript 7.0.2, packs once, checks the closed archive
member set and manifest, then performs frozen install and frozen reinstall in
each consumer. It compares every installed package file with the tarball,
strictly compiles both actual consumers and checks the bundler input closure.
Browser assertions use independent literal expected outcomes.

| Witness | Required observation |
| --- | --- |
| Useful independent Hosts | Each shows its own source; editing managed does not change standalone |
| Seven local partitions | Change only Target, principal, tenant, project, incarnation, realm or profile; separate draft/preference, original local state on return |
| Held A after B | Old read and captured event cannot overwrite B or its draft |
| A→B→A | Retired A cannot overwrite a freshly created A with identical binding |
| Event during a read | Releasing an older accepted read preserves the newer event |
| Immutable binding | Caller mutation cannot retarget either Host's source |
| Revocation and logout | Closed admission, cleared readback, unsubscribed owner and rejected late delivery |
| Unavailable owner | Standalone retains its draft/preference, exposes failure and recovers through explicit refresh |
| Cleanup and origin | Zero subscriptions, held work, queued callbacks and tracked reads; all observed baseline requests stay on their own origin |
| Omitted fence | The original A→B assertion passes, then fails for the exact stale A value in a physically separate installed copy |

There are 17 named browser cases, including the seven partitions separately.
The counterfactual changes one live fence in a copied installed entry; it is
never repacked or presented as an adopted artifact. Genuine installations and
the archive are checked again. A timeout or unrelated error is not an accepted
negative-control result.

The [workflow](../../.github/workflows/workspace-isolation.yml) classifies the
complete PR/push diff using the reviewed base selector. Experiment, toolchain,
selection and acceptance inputs run the complete scenario; unknown, missing or
incomplete history also selects it. Only mapped unrelated documentation may
omit it. An always-reported result rejects missing, failed or unexpectedly
skipped work. Five selector tests include actual multi-commit Git histories,
deletions and both sides of a rename. It retains the tarball and diagnostic
report with source/archive/bundle hashes, actual runtime versions and the closed
witness census. Playwright 1.65.2 selects the pinned Chromium. Modified local
source is distinguished from a clean commit.

Before hosted qualification, local strict compilation, pack, frozen consumer
installation/reinstallation, installed-byte comparison and both consumer
compilations passed on Node 24.22.3. The first browser launch lacked the required
executable, and the normal pinned Chromium downloader returned HTTP 403.
This is not a browser PASS. Read back exact hosted results before merge or a
completed qualification claim.

## Alternatives and scoped cost

These are research estimates, not measured production reliability. LOC excludes
documentation, locks, generated files and upstream libraries.

| Option | Complexity /10 | Expected reliability /10 | Confidence /10 | Handwritten LOC estimate | Decision |
| --- | --- | --- | --- | --- | --- |
| One source-level mocked shell | 2 | 4 | 8 | 150–250 | Misses installed export and independent composition failures |
| One packed projection, two controlled Web Hosts | 4 | 8 | 8 | 90–120 module; 140–190 Hosts/source; 300–420 runner/browser evidence | Selected for this experiment |
| Production SDK, server auth and native shell immediately | 9 | 5 before gates | 4 | Cannot responsibly bound here | Requires separate owner contracts and qualification |

The projection adds no runtime dependency. Native HTML controls avoid selecting
a renderer library solely for this Target experiment. Research tools are
independently installed here; matching an upstream pin is not admission.

## Seven critiques and responses

1. **A fixture could masquerade as authority.** The source is explicitly TEST-only.
   Current backend authorization and human confirmation require the actual owner join.
2. **Two modes could hide one shell.** Entries, composition, stores, installation
   roots and origins are independent; only the packed feature and TEST source helper are shared.
3. **Target ID misses scope/reincarnation.** Seven one-field transitions exercise
   partitions; same-key A→B→A checks selection lifetime independently of the storage key.
4. **Abort alone could appear sufficient.** Accepted work is released after
   retirement; omitting the live fence must break the same literal assertion.
5. **Source aliases/store reuse could hide package errors.** Native frozen locks,
   reinstall, member-byte equality and consumer-local bundle closure are required.
6. **Failure could silently select another Host.** Standalone fails visibly,
   retains its draft, and uses explicit refresh; observed requests stay on its origin.
7. **Web evidence could be overextended.** This qualifies no real SDK, server
   authority, human presence, TLS/CORS, durable drafts, other browser or native
   Fully Local V1 profile. Those obligations remain with their owners.

Initial peer review confirmed a bounded client join within the fixture-first
plan. Independent source review passed for the projection, both Hosts, controlled
source, installed consumers and literal browser/negative-control assertions.
Its CI finding was corrected with the existing trusted-base selection pattern
and strict coverage. Exact browser execution remains a separate acceptance step.

## Next owner join

Replace the controlled source through the real admitted SDK/Target adapter,
preserving immutable scope and receiving-owner authority. Add the summary and
Configure journey after the owning contracts, common foundation and role gates.
Reuse EF/GM/LMU lifetime, artifacts and original operation identity.

Qualify Fully Local V1 and other selected profiles in their actual shells. This
Web experiment leaves those exits open. Production admission follows
[BOOTSTRAP](../../BOOTSTRAP.md).
