---
id: research.frontend-plan
type: study
status: proposed
owner: "frontend/maintainers"
summary: Research questions and qualification plan for Agent Teams Frontend.
---

# Frontend research and qualification

Status: planned; owner-selected repository split, no selected technology
or implementation. Research proceeds foundation-first. Coordinate with
[UI Foundation](https://github.com/agent-teams-ai/ui-foundation),
[Management M3–M6](https://github.com/agent-teams-ai/agent-teams-management/blob/main/docs/research/management-reuse-plan.md)
and existing SDK/LMU work rather than duplicate their research.

| Priority | Question | Required result |
| --- | --- | --- |
| P0 | Renderer and UX strategy | Compare established Web, Desktop and native Mobile options with actual shared headless and presentation boundaries, accessibility, startup/size/native UX, platform APIs, licensing; include the bounded live-customization feasibility case below; no universal renderer by default |
| P0 | Product UI/SDK ownership | Identify product feature packages, renderer adapters, client state, Management and UI Foundation imports; prove dependency direction and public export closure; use existing Orchestrator SDK contract |
| P0 | Target/session/settings isolation | Map explicit target identity, client registration and credential custody, logout/revocation, cache and event ownership, server and local preferences; qualify independent SaaS/self-hosted sessions and applicable local mode |
| P1 | Shared shell and commercial contributions | Compose same Web/feature artifacts in standalone and SaaS; extend navigation/layout/branding via explicit supported contributions without private imports from open code |
| P1 | Desktop/Mobile and offline behavior | Evaluate native shell and transport/notification/storage adapters, compatible presentation, offline owner contracts and Sync Foundation where qualified; no local bypass of backend rights |
| P1 | Product distribution | Select assembly owner/name and compatible release manifest, Web packaging, installation/upgrade/rollback ownership; product E2E distinct from component qualification |
| P1 | Extensibility | Reuse existing GM/Extension Foundation/LMU author and management routes; optional feature contributions, lifecycle, isolation and permissions; broader public SPI/ecosystem follows the bounded P0 feasibility case, without a new generic plugin framework |

Compare meaningful alternatives with complexity, expected reliability and
confidence /10, scoped handwritten production LOC, exclusions and actual
evidence limits. Review twice; retain primary sources and rejected options
in [Engineering Research](https://github.com/agent-teams-ai/engineering-research).
No architecture choice is implementation admission.

## First qualification candidate

One common member/role administration flow and one Agent Teams Workspace
view using owner SDK contracts. Qualify same packed common artifacts in
independently wired managed and standalone Web shells, then actual
Desktop renderer and mobile/headless/native profile as applicable.
Start with controlled contract fixtures; final product adoption requires
real backend evidence. Check server setting consistency across clients,
local-only preferences, scoped access revoke, target-switch isolation,
unavailable hosted cloud for self-hosted, missing capability rendering,
commercial UI absent from open build, accessibility, responsive/native
interaction and plugin lifecycle within admitted scope.

No rollout, legacy Desktop migration, source implementation, private
commercial dependency or new supported target is implied. Follow
[BOOTSTRAP](../../BOOTSTRAP.md) before production or Docs admission.

## Live customization and authoring feasibility — 2026-12-04

The Loom/Dictator review motivates an early renderer discriminator, not another
product milestone or a prerequisite for independent EF/LMU work. Within the
candidate above, choose one Host-owned eligible built-in presentation or bounded
artifact-preview surface. Qualify its declared update mode and recovery before
freezing the renderer integration. Keep the wider extension ecosystem at P1.
The [complementary Frontend research PR](https://github.com/agent-teams-ai/agent-teams-frontend/pull/3)
remains proposed; linking it selects neither a renderer nor a protocol.

Use the existing [LMU author and management plan](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/plans/competitive-extension-implementation-plan.md)
and [EF delivery owner](https://github.com/agent-teams-ai/extension-foundation/blob/main/docs/architecture/plugin-delivery-plan.md).
The [bounded LMU Configure packet](https://github.com/agent-teams-ai/live-module-updates/blob/ca341b2a2b559e745afb94353338323b76258d79/docs/plans/configure-authoring-reference-plan-2026-12-04.md)
concerns a trusted built-in formatter and
independent Node/Chromium TEST Hosts. It does not establish a shipped editor,
arbitrary-source installation, a public UI SPI or product admission.

### One practical author journey

| Step | User-visible behavior | Actual owner boundary |
| --- | --- | --- |
| Discover and start | Show what this selected target supports and open one working example | Derive capability/contract information from the current Host; no separate global registry |
| Edit | Keep the user's source/config and intent as a draft; identify unsaved changes | Partition editing state by target/principal/scope; an edit is not an applied mutation |
| Check | Identify the invalid field, contract and corrective action | Validate supported input and compatibility without executing unadmitted author code |
| Preview | Show meaningful sample output and what will change; label sample data | Bind the review to exact candidate and owner basis; a sample is not a test on the user's live account |
| Review effects | Explain any newly requested effects, target and scope before apply | Current owner policy decides grants; AI/local authorship and an old permission choice confer no new authority |
| Apply | Explicitly request the reviewed candidate; require a fresh check/review when it changes | Existing Host revalidates current authority and uses its original update operation, without rebuilding another candidate |
| Observe | Distinguish accepted intent, committed/refused/unknown result, useful behavior and cleanup | Project actual owner outcomes and original operation identity; reconnect does not create another mutation |
| Repair or disable | Keep the draft, explain the refusal and offer the existing safe recovery action | Recovery remains outside the replaced surface; canonical data and unrelated features survive |

Keep the ordinary successful path short. Show detailed dependency/retirement
diagnostics only when they explain impact or failure. Disable Apply for a known
stale local draft, while retaining authoritative backend rejection. Never turn
an unknown result into success, a silent retry or an unexplained permanent busy
state. Manual repair is the first version; AI may later propose a new candidate
that goes through the same current checks and effect review.

### State and recovery evidence

| Concern | Required selected-profile evidence |
| --- | --- |
| Canonical data and dirty draft | Replacing a contribution neither deletes owner data nor overwrites a newer user edit; an incompatible draft is preserved for repair |
| Interaction state | Declare which focus, selection, IME composition and undo behavior is preserved or explicitly reset; qualify it in the real renderer rather than promise generic state migration |
| Outstanding command | View remount cannot repeat an uncertain effect or reinterpret a pending call under a new same-name capability; actual command owner retains identity/outcome |
| Resources | Removed overlays, portals, subscriptions and native handles finish their owned cleanup; retirement bookkeeping alone is insufficient |
| Recovery | A broken customization and startup with that customization still allow one Host-owned inspect/disable/restart route outside it; do not build a second recovery framework |
| Host upgrade | Preserve the necessary origin/base/contract and authored source/intent; report incompatibility and manual repair/fallback instead of silently resetting the customization |
| Limits | Present the owner's declared refusal, deferred work or restart boundary; finite TEST sessions and quiescent renewal do not establish uninterrupted 24/7 admission |

Before calling the selected product journey qualified, exercise a valid edit,
invalid edit with the last useful behavior preserved, edit during check/preview,
authority/target change before apply, lost response and reconnect, held command
during remount, unsupported Host upgrade and recovery outside the broken view.
Reuse the owner's existing laws and native controls; add only the missing
frontend joins. Human usability needs an actual author task and observed repair
effort, not a timing label inferred from machine E2E.

Unsupported or incompatible profiles may explicitly require restart or refuse.
No universal Replace API, automatic semantic rebase, arbitrary plugin sandbox,
new persistence owner or chosen UI framework is introduced by this plan.
