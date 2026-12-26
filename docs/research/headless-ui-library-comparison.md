---
id: research.headless-ui-library-comparison
type: study
status: proposed
owner: "frontend/maintainers"
summary: Evidence-based comparison of Zag.js/Ark UI, Radix, Base UI, React Aria and Vercel UI SDK for portable new product UI; no production stack accepted.
---

# Headless UI primitives, portability and agent-assisted authoring

**Reviewed:** 2026-12-03. **Status:** research proposal; not an accepted ADR, dependency pin, renderer selection or implementation qualification.

**Superseded on 2026-12-25:** the owner selected one shared Tamagui library for web, desktop and
mobile instead of Zag.js and Ark UI, see [what is decided and built](cross-platform-headless-architecture.md#decided-since-the-review-2026-12-26). The comparison
below stays as a dated record.

## Decision in one paragraph

**First qualification candidate: Zag.js + Ark UI for reusable web interaction primitives, owned by [UI Foundation](https://github.com/agent-teams-ai/ui-foundation), with a React web adapter as a *candidate* first product host.** Keep design tokens, public semantic actions, product behavior and client state outside the UI component library. Do **not** copy the legacy Radix dependency graph into the new frontend. **Base UI** is the strongest pragmatic alternative if same-task agent-built React UI is faster/safer; **React Aria** is the accessibility/complex-collections reference; **Vercel UI SDK** merits an explicit experimental lane for custom cross-framework behavior, not production-wide adoption on reputation alone. Existing decisions in [frontend architecture](../architecture/vision.md) and [UI Foundation research](https://github.com/agent-teams-ai/ui-foundation/blob/main/docs/research/ui-foundation-plan.md) remain authoritative.

The objective is **portable behavior where beneficial**, not an imaginary "write every component once and run everywhere" guarantee. No frontend implementation exists yet in this repository. The [old personal-account desktop app](https://github.com/777genius/agent-teams-ai/blob/main/package.json) contains multiple `@radix-ui/react-*` dependencies and local Radix patch checks: evidence of a prior production choice, **not** the new product's source baseline or evidence that a new stack must reproduce those patches.

## What is actually portable?

| Layer | Framework-independent? | Practical implication |
| --- | --- | --- |
| Business/application use cases, permissions and semantic commands | Can be, if narrow public contracts are followed | Do not import a widget machine, React hook, DOM or Electron into owners/SDKs. |
| Zag.js state machines and DOM interaction behavior | **Framework-agnostic, but web/DOM-oriented** | Existing machines and custom machine logic can be shared across supported web adapters; DOM focus/event assumptions do not automatically work in native Mobile. |
| Ark UI | **Multi-framework component implementations** | Ready unstyled components for React, Vue, Solid and Svelte, built on Zag; consuming JSX/templates, hooks, wrapper components and styling remain framework-specific. |
| Vercel UI SDK `@ui-sdk/core` definitions/behaviors | Designed to be reused by adapters | `definePrimitive` and composable behaviors make custom primitives unusually portable in principle, but adapters, component markup and CSS still need platform work. |
| Radix / Base UI / React Aria Components | React-specific | Product-level semantic contracts and tokens can be preserved, but interaction component implementations are not directly portable to Vue/Svelte. |
| Web Components | Browser-standard component boundary, not a security sandbox | Possible cross-framework guest/presentation integration, but separate framework mounting, styling, events, lifecycle, SSR/a11y and trust issues remain. |

Sources: [Zag introduction](https://zagjs.com/overview/introduction), [Zag framework adapter guide](https://www.zagjs.com/guides/framework-adapters), [Ark architecture](https://ark-ui.com/docs/overview/about), [UI SDK README](https://github.com/vercel-labs/ui/blob/main/README.md), [React Aria](https://react-aria.adobe.com/), [Radix](https://www.radix-ui.com/primitives), [Base UI](https://base-ui.com/).

## Library comparison (snapshot, 2026-12-03)

The ratings are **engineering estimates, not a common benchmark**. Complexity 10 means more integration/maintenance effort; reliability 10 means more confidence in correctness within the *web-component* scope. Agent DX reflects the likely ease of generating, inspecting and repairing UI code, **not** a measured agent success rate. Portability scores apply to **widget behavior**, not source markup, whole applications or React Native. Ratings include uncertainties and are deliberately non-absolute.

| Candidate | Production reliability /10 | Agent-authoring DX /10 | Behavior portability /10 | Complexity /10 | Confidence /10 | Relative advantage / cost |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| **Zag.js + Ark UI** | **8.0** | 7.5 | **8.5** | 5.0 | 8.0 | Shared machines and existing multi-framework wrappers; requires learning machine/part API and testing subtle cross-layer interactions. |
| **Base UI** | 8.0 | **9.0** | 2.5 | **3.0** | 8.0 | Fast modern React-only assembly; multiple runtime copies/overlays need care. |
| **React Aria Components** | **9.0** | 7.5 | 2.5 | 5.0 | 8.5 | Rich keyboard, collections, localization, accessibility discipline; React-specific patterns and sometimes heavier API. |
| **Radix Primitives** | 8.5 | 8.5 | 2.5 | 3.5 | 8.5 | Mature React pattern with plentiful public examples; prior internal adoption is **not** weighted as a selection advantage for the greenfield frontend. |
| **Vercel UI SDK** | 6.5 | 7.0 (unproven) | **9.0 (design)** | 6.0 | 6.0 | Composable custom primitives, multiple adapters, agent-facing API; fast-moving beta and fresh correctness regressions. |

Versions or releases **observed**, not new dependency recommendations: Zag `@zag-js/vanilla@1.49.0` (2026-11-22); Ark `@ark-ui/react@5.40.1` (2026-11-23); Base UI `v1.9.0` (2026-10-09); React Aria Components `v1.22.0` (2026-10-09); UI SDK `0.1.0-beta.24` (2026-12-03). Radix uses [its website changelog](https://www.radix-ui.com/primitives/docs/overview/releases) rather than GitHub Releases. Verify *actual package versions* anew before any production adoption.

Primary release sources: [Zag](https://github.com/chakra-ui/zag/releases), [Ark](https://github.com/chakra-ui/ark/releases), [Base](https://github.com/mui/base-ui/releases), [React Aria](https://github.com/adobe/react-spectrum/releases), [UI SDK](https://github.com/vercel-labs/ui/releases), [Radix releases](https://github.com/radix-ui/website/blob/main/data/primitives/docs/overview/releases.mdx). Radix/Zag/Ark/Base use MIT; UI SDK and React Aria repositories report Apache-2.0; check every selected package's own metadata and redistribution obligations during admission.

### What open issues show — and do not show

These are **dated maintainers' GitHub issue states**, not independently run reproductions or proof of prevalence. Issue counts across projects are incomparable because scope, triage and reporting differ.

| Project | Concrete risk to qualify | Snapshot and mitigation |
| --- | --- | --- |
| **Zag** | [#3695](https://github.com/chakra-ui/zag/issues/3695), open 2026-12-03: closing an unrelated popover dismisses a programmatically opened dialog (vanilla 1.49.0). | Test programmatic and nested overlays; do not trust machine architecture as an absence-of-bugs guarantee. |
| **Ark UI** | [#4379](https://github.com/chakra-ui/ark/issues/4379), open 2026-12-03: clicking a Select label opens a native dropdown in Chromium. | Browser/device coverage for labels, hidden select, keyboard and screen readers. |
| **Radix** | [#4286](https://github.com/radix-ui/primitives/issues/4286), open: force-mounted closed modal content can hide the rest of the page from assistive tech; [#4318](https://github.com/radix-ui/primitives/issues/4318), open: closed Select items can re-render with parent. | Avoid unsupported overlay patterns; test focus/a11y and large lists. |
| **Base UI** | [#6211](https://github.com/mui/base-ui/issues/6211), open: two isolated copies of Base UI can fight over `aria-hidden` when modal layers overlap. | Avoid same-DOM uncoordinated overlays from multiple plugin bundles. |
| **React Aria** | [#11074](https://github.com/adobe/react-spectrum/issues/11074), open: overlays with exit CSS transitions can retain tracking state; [#11072](https://github.com/adobe/react-spectrum/issues/11072), open: popover positioning with custom portal containers. | Real browser lifecycle, portal and resource tests still required. |
| **Vercel UI SDK** | [#1797](https://github.com/vercel-labs/ui/issues/1797), open: Tree group can remain rendered after interrupted exit; [#1801](https://github.com/vercel-labs/ui/issues/1801), open: canceled popup open can restore stale shared tooltip payload. | Do not use unqualified Tree/overlay or agent actions in privileged flows. |

**Corrected history on UI SDK:** older [#488](https://github.com/vercel-labs/ui/issues/488) (strict optional TypeScript declarations; closed 2026-11-17), [#489](https://github.com/vercel-labs/ui/issues/489) (closed-popup retained content; closed 2026-11-16), [#491](https://github.com/vercel-labs/ui/issues/491) and [#506](https://github.com/vercel-labs/ui/issues/506) are **closed**. They are historical risk signals, **not currently open blockers**. The beta's rapid fixes and rapid API growth are both positive momentum and upgrade/regression costs. Any TypeScript 7.0.2 concern must be re-tested against the **current** version, not inferred from closed reports.

### React ecosystem matters, without deciding the architecture

[shadcn/ui switched new projects to Base UI by default in July 2026](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default), while continuing Radix support; [React Aria is also a first-class shadcn base](https://ui.shadcn.com/docs/changelog/2026-07-react-aria). That is credible evidence for fast authoring and multiple viable React bases, **not** a proof of better reliability or a reason to select Radix (or any other candidate) from legacy familiarity. shadcn's [migration notes](https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/rules/base-vs-radix.md) document non-mechanical differences such as `asChild` vs `render`. A wrapper kit reduces surface churn; it does not preserve focus behavior, controlled-value contracts or source compatibility automatically.

## How to choose for real product scenarios

| Product UI slice | Initial preference | Reason / qualification |
| --- | --- | --- |
| Dialogs, selects, settings, onboarding | **Ark UI** candidate; **Base UI** challenger | Choose one primary popup/focus owner in a single React realm; validate keyboard, screen readers, SSR, virtual keyboard and touch. |
| Large Agent/Workspace trees, command palettes | **Zag/Ark** versus **React Aria** | Tree keyboard/range selection, recycling, interrupted animations and virtual scrolling need explicit E2E; use dedicated virtualization where needed. |
| Complex accessible collections | **React Aria** control candidate | Excellent specialized patterns; do not combine its overlay manager casually with another. |
| Graph editor / many draggable nodes | Specialized graph engine plus approved controls | Neither a headless kit nor UI SDK is a complete graph editor; validate thousands of nodes and edge interactions separately. |
| Custom cross-framework widgets | **Zag machine + host adapters**; UI SDK experimental comparator | Make actual behavior/state ownership portable; only claim reuse verified across **two independent hosts**. |
| Third-party UI plugins | Existing [LMU/EF/GM contracts](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/architecture/headless-plugins-and-ui.md) | The widget library neither loads nor sandboxes untrusted code. Trusted in-process slots vs isolated iframe/webview require distinct grants, versions and E2E. |
| Native Mobile | Portable semantic actions/state, optional native presentation | Do not promise Zag DOM behavior or Web Components inside native controls without a real renderer bridge. |

## Bounded experiment before accepting a production dependency

**Scope assumption for estimates:** one React Web fixture each with (1) async model/provider Select, (2) 1,000-item nested Agent tree with keyboard/multi-selection, and (3) two-layer Dialog/Popover/command selection. No styling system, graph canvas, build infrastructure, plugin loader, auth, native Mobile, release engineering or production app shell in the estimates. These are *handwritten integration code* estimates, **not observed LOC**:

| Candidate | Integration TypeScript/TSX LOC | Test/fixture TypeScript/TSX LOC (separate) |
| --- | ---: | ---: |
| Zag + Ark | 550–1,050 | 400–900 |
| Base UI | 600–1,300 (tree behavior extra) | 400–900 |
| React Aria | 500–1,100 | 400–900 |
| Radix | 850–1,550 (tree behavior extra) | 400–900 |
| UI SDK | 700–1,350 | 500–1,000 |

**E2E/agent acceptance:** same agent, model, effort, requirements, token/time budget, repo guidance and visual spec on each candidate; fresh dependency installations; TypeScript **>=7.0.2**, strict + `exactOptionalPropertyTypes`, no weakened checks. Record attempts, manual patches, generated source, build/typecheck/CI success, a11y violations, browser/device matrix, memory after repeated mount/unmount, SSR/hydration, target-switch and cleanup where relevant. Explicit tests for popup stacks, focus restoration, keyboard tree, retained DOM, HMR and error boundaries. Measure startup size, event latency and render count with identical build settings. Avoid mixing different popup libraries in one experiment.

**Foundation and product qualification are separate:** UI Foundation owns **one** neutral candidate component and **two independently wired hosts** (one outside Agent Teams); pack/install and prove export closure/adapter behavior. Only then Frontend wires a real product slice against owner SDKs and demonstrates Web SaaS/self-hosted artifact reuse; Desktop and Mobile qualify their own real profiles. Existing [research plan](frontend-plan.md), [Engineering Foundation](https://github.com/agent-teams-ai/engineering-foundation) and [bootstrap](../../BOOTSTRAP.md) govern implementation admission. No new package or empty abstraction is authorized by this study.

## Two adversarial critique passes

**Pass 1 — are we overpaying for framework independence?** Yes, potentially. App markup and many UI compositions remain framework-specific under Zag, and core machines are DOM-aware. If two-framework reuse is speculative and React delivery is significantly faster, **Base UI** can be the better production choice. Guard against lock-in instead through portable domain/feature contracts, semantic actions and design tokens. Do not wrap every simple button in custom layers.

**Pass 2 — does a framework-independent machine ensure correctness or safer plugins?** No. Zag [#3695](https://github.com/chakra-ui/zag/issues/3695) and Ark [#4379](https://github.com/chakra-ui/ark/issues/4379) show overlay/DOM defects. Different framework builds can diverge. Plugin code in the same DOM can collide over focus, overlays and event handlers; Web Components do not isolate security. An independent Plugin API, capability mediation and permitted isolation profiles are separate and must reuse existing owners. Likewise UI SDK's agent bridge does not authorize backend operations.

**Falsifiers:** If Ark/Zag fails reproducible keyboard/overlay/TypeScript/SSR acceptance or agents need materially more corrections than Base UI, select Base UI for the first React Web slice and retain portability at semantic boundaries. If UI SDK clears the strict typecheck, tree, overlays, full browser E2E, regressions and agent-editability comparison, reconsider it **without rewriting product logic**. No status other than `proposed` until an owner accepts a corresponding decision.

## Follow-up, deliberately limited

Have UI Foundation run the bounded comparison and publish exact source/head/CI/independent-host evidence; have Frontend select **one** product integration only after those results. Keep a single main UI interaction stack per realm, allow exceptional specialized libraries only when scoped and tested, and do not fork or reimplement Zag/Radix/Base by default. Review this research when a material UI SDK stable release, a change in target renderer, or a measured agent-codegen result changes the choice.
