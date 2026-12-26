---
id: research.frontend-plan
type: study
status: proposed
owner: "frontend/maintainers"
summary: Research questions and qualification plan for Agent Teams Frontend.
---

# Frontend research and qualification

Status: proposed research with a private controlled Workspace experiment; no
production implementation. The shared UI stack is selected, see
[what is decided and built](cross-platform-headless-architecture.md#decided-since-the-review-2026-12-26). Research proceeds foundation-first. Coordinate with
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

The [Workspace target isolation Web discriminator](workspace-target-isolation-web-discriminator.md)
implements only the bounded controlled-source readback, scoped local draft and
selection-lifetime portion in two independent Web Hosts. The same packed private
artifact and explicit stale-event control supply client evidence; actual SDK,
authority, product journey and native profile qualification remain required.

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


## Source-pinned headless UI candidate audit — 2026-12-04

**Superseded on 2026-12-25** by one shared Tamagui library, see [what is decided and built](cross-platform-headless-architecture.md#decided-since-the-review-2026-12-26). This audit stays as a dated record, its next steps are closed.

**Status: advisory P0 research, not a framework selection or package adoption.** Sources were inspected at the exact commits below on 2026-12-04. Versions are package manifests at those commits, not a promise that the package is compatible with our current renderer/toolchain. No candidate was installed, benchmarked, or executed in Agent Teams in this audit.

### Candidate comparison

| Candidate | Exact source / package evidence | Strength relevant to Agent Teams | Limit / integration cost | Preliminary fit |
|---|---|---|---|---|
| Zag | [chakra-ui/zag](https://github.com/chakra-ui/zag/tree/d722f29f78431da0c2c564904ab852aaf1d0f03b), @zag-js/core 1.49.0, MIT | Framework-neutral interaction machines; documented adapters for React, Vue, Solid, Svelte, Preact and vanilla JS; keyboard/focus/ARIA behavior is shared and Playwright-tested across adapters | Machine APIs still need a renderer/Host adapter; it does not provide a product shell or native React Native renderer. State-machine package graph and lifecycle must be measured for the selected widgets | Strongest candidate for a cross-framework behavior spike; not an automatic global dependency |
| Ark UI | [chakra-ui/ark](https://github.com/chakra-ui/ark/tree/02fe0ac4e8dcc2c7b95d1d447caea5ef0ef81fba), React/Vue/Solid 5.40.1, Svelte 5.25.2, MIT | Ready-made unstyled accessible components built on Zag; consistent component model across four web frameworks | Each framework package depends on a broad set of @zag-js component packages; package graph, tree-shaking and bundle size need a real consumer measurement. No React Native adapter established by the inspected packages | Candidate adapter layer where its composition saves work; not the neutral contract or a universal renderer |
| React Aria Components | [adobe/react-spectrum](https://github.com/adobe/react-spectrum/tree/31ed275a14724d0db4b26f4ff4b5c135c9a3d9af), react-aria-components 1.23.0, Apache-2.0 | More than 50 components; strong accessibility, adaptive interaction, internationalization and date/number/calendar support; low styling commitment | React/React DOM peer dependencies; not a shared Vue/Solid/Svelte behavior layer. Must measure integration with our chosen state and design-token approach | Strong React-specific candidate for accessibility-heavy surfaces, especially complex date/combobox interactions |
| Radix Primitives | [radix-ui/primitives](https://github.com/radix-ui/primitives/tree/eb3a2b7091293e27df8f9ba906632d8daa3d81a3), @radix-ui/react-dialog 1.3.1, MIT | Composable low-level React primitives; clear focus/portal/dismissal building blocks; incremental adoption and strong React ecosystem | React/React DOM peer dependencies; no framework-neutral behavior layer. Some primitives compose multiple lower-level packages and external utilities | Strong React-specific option if the selected product surface is DOM/React and the exact required primitives are covered |
| Headless UI | [tailwindlabs/headlessui](https://github.com/tailwindlabs/headlessui/tree/eea57cf46fd6767ed1059012f7073b88eb159fba), React 2.2.10, Vue 1.7.22, MIT | Practical unstyled components with Tailwind-friendly ergonomics; covers React and Vue | Tailwind-oriented product ergonomics; no shared state-machine core and no Solid/Svelte/vanilla adapter in the inspected packages; React/Vue package versions differ | Useful if a product already commits to Tailwind and React/Vue; weaker fit for the neutral cross-client foundation |

### What this evidence supports

1. **Do not select a universal renderer from this shortlist.** These are interaction/component libraries, not Web/Desktop/Mobile application renderers.
2. **Keep UI Foundation framework-neutral.** It should own only genuinely reusable interaction semantics, tokens and adapter contracts. It must not import Ark, Zag, Radix, React Aria or Headless UI into its neutral public core merely because one consumer uses them.
3. **Zag is the most relevant first discriminator for shared behavior.** Its state machines and adapters directly address the requirement to reuse headless behavior across several web frameworks. This is a candidate for a spike, not an adoption decision.
4. **Ark UI may be a useful presentation adapter.** It can reduce component composition work in compatible Web clients, but its large package dependency surface and actual bundle cost must be measured. Do not make every product install the full Ark package.
5. **React Aria and Radix are credible React-specific alternatives.** Prefer React Aria where internationalization and complex accessible interactions dominate; consider Radix where low-level composability and existing React integration dominate. Compare both on the same task rather than combining them by default.
6. **Headless UI is not the cross-framework answer.** It remains a valid product-level option for Tailwind-oriented React/Vue surfaces, not a neutral UI Foundation dependency.
7. **Native Mobile remains separate.** None of these inspected packages proves React Native/native rendering or mobile lifecycle. Keep semantic behavior contracts portable where possible, and qualify native adapters separately.

### Bounded P0 discriminator

Use one real Frontend-owned surface and one interaction with meaningful accessibility behavior. Prefer a Dialog plus a Combobox only if the selected surface actually needs both; otherwise choose the single smallest interaction that exposes the renderer boundary.

Compare at most:
- Zag machine + the selected framework adapter;
- one prebuilt adapter (Ark or the strongest React-specific candidate, not all libraries at once).

Run the same independent acceptance cases:
1. keyboard-only open/close and navigation;
2. focus entry, trap/containment where appropriate, return and repeated mount/unmount;
3. screen-reader roles, names, descriptions and live announcements;
4. locale, RTL and relevant date/number semantics if the widget uses them;
5. portal/overlay ownership, outside dismissal and cleanup;
6. controlled/uncontrolled state and form integration;
7. SSR/hydration and Electron renderer behavior where applicable;
8. public type/export closure and no product imports in neutral packages;
9. actual packed bundle size, startup and dependency graph;
10. a broken contribution can be removed while Host-owned recovery remains available.

A candidate passes only the tested behavior in the named framework/Host. Do not extrapolate to other frameworks or Mobile.

### Preliminary estimates and decision boundary

| Candidate profile | Complexity /10 | Expected reliability /10 after the listed tests | Confidence /10 | Scoped handwritten adapter LOC estimate | Decision |
|---|---:|---:|---:|---:|---|
| Zag machine + one adapter | 5 | 8 | 7 | 100–250 | First shared-behavior spike |
| Ark UI for one existing framework | 4 | 8 | 7 | 50–180 | Compare only if it materially reduces authored UI glue |
| React Aria for one React surface | 4 | 9 | 8 | 80–220 | Strong React-specific alternative |
| Radix for one React surface | 4 | 8 | 8 | 80–220 | Strong React-specific alternative |
| Headless UI for Tailwind React/Vue | 3 | 8 | 7 | 50–160 | Conditional product-local option |

These are ordinal planning judgments, not executed measurements or a ranking of overall project quality. Actual LOC and bundle costs must be measured in the selected consumer; no dependency is added by this research.

### Explicitly deferred

- No universal component DSL, design system rewrite or renderer abstraction.
- No new UI runtime, plugin renderer or service locator.
- No simultaneous adoption of Zag + Ark + React Aria + Radix.
- No React Native/native claim based on web adapters.
- No global focus/state migration framework; qualify the selected widget's actual preserve/reset contract.
- No dependency pin or public package adoption until the actual consumer spike, license check, bundle measurement and owner review pass.

**Next owner action:** Frontend selects the actual surface and renderer discriminator; UI Foundation reviews whether the neutral interaction contract is genuinely reusable. Until that happens, the source comparison remains advisory and no framework is selected.
