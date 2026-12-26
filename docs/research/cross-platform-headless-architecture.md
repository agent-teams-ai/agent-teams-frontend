---
id: research.cross-platform-headless-architecture
type: study
status: proposed
owner: "frontend/maintainers"
summary: One Agent Teams product frontend across Web, Desktop and Mobile on the shared UI library, with owned headless features and existing plugin/authority mechanisms.
---

# One product frontend across Web, Desktop and Mobile: headless and plugin architecture

**Evidence review:** 2026-12-03. **Status:** proposed design and qualification plan for the product. The shared UI stack was decided on 2026-12-25, see [below](#decided-since-the-review-2026-12-26). This repository still has **no** product application, plugin SDK or production package. The accepted [org ecosystem ownership map](https://github.com/agent-teams-ai/.github/blob/main/docs/architecture/ecosystem-vision.md), [Frontend vision](../architecture/vision.md), [UI Foundation boundary](https://github.com/agent-teams-ai/ui-foundation/blob/main/docs/architecture/vision.md) and [LMU headless/custom UI](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/architecture/headless-plugins-and-ui.md) remain authoritative. The product-specific follow-up complements [UI Foundation PR #3](https://github.com/agent-teams-ai/ui-foundation/pull/3) and [library comparison](headless-ui-library-comparison.md).

## Decided since the review (2026-12-26)

The owner accepted one shared UI library for web, desktop and mobile. This replaces the
preference of this study for React DOM with Zag or Ark on web and desktop and a separate
native kit on mobile. Where older text below still compares those options, it is the
record of the research, not the current direction.

| Part | State |
| --- | --- |
| [`@agent-teams/ui-theme`](https://github.com/agent-teams-ai/ui-foundation/blob/main/packages/theme/README.md) | Built and [on npm](https://www.npmjs.com/package/@agent-teams/ui-theme): color roles, validation, contrast check, DTCG conversion |
| [`@agent-teams/ui-tamagui`](https://github.com/agent-teams-ai/ui-foundation/blob/main/packages/ui-tamagui/README.md) | Built and [on npm](https://www.npmjs.com/package/@agent-teams/ui-tamagui): text field, dialog and button for web, Electron and Expo from one package |
| [`@agent-teams/electron-shell`](https://github.com/agent-teams-ai/ui-foundation/blob/main/packages/electron-shell/README.md) | Built and [on npm](https://www.npmjs.com/package/@agent-teams/electron-shell): local protocol, content policy, safe window |
| [TypeScript frontend template](https://github.com/agent-teams-ai/typescript-frontend-template) | Uses all three in one Expo application for web and mobile, and in an Electron host |
| Agent Teams product screens in this repository | Not started |
| Wallet | Not started. It is not part of the library or the template |
| Component catalog | Not started. The fixtures of the library only show its three components |

- **Decisions:** [Tamagui as the single UI base](https://github.com/agent-teams-ai/ui-foundation/blob/main/docs/decisions/0001-tamagui-as-the-single-ui-base.md),
  [packages and layers](https://github.com/agent-teams-ai/ui-foundation/blob/main/docs/decisions/0002-ui-packages-layers-and-plugin-boundary.md) and the
  [template stack](https://github.com/agent-teams-ai/typescript-frontend-template/blob/main/docs/decisions/0003-frontend-stack-and-template-scope.md).
- **Condition for this product:** the [dense screen measurement](https://github.com/agent-teams-ai/ui-foundation/blob/main/docs/architecture/ui-packages-plan.md#dense-screen-measurement)
  ran on a Linux server on 2026-12-25. Table rows stay on Tamagui for now, and opening the whole
  screen in web was over the limit. Repeat it on a Mac before Agent Teams Frontend moves to the
  library, and measure again in the real application. An element that is too slow gets a DOM web
  part inside the same library, not a second library.
- **Not checked yet:** see the [open risks](https://github.com/agent-teams-ai/ui-foundation/blob/main/docs/architecture/ui-packages-plan.md#open-risks) of the library.

## Short recommendation

Build **one open Agent Teams product frontend source base**, with one owned feature/application model and **separate, optional presentation and platform adapters**:

1. **Web**: React feature views, shared unchanged between self-hosted and SaaS, using the shared `ui-tamagui` controls.
2. **Desktop**: the same Web renderer/features in Electron through `electron-shell`. IPC, keys, updates and signing stay in the product. Desktop can choose a remote SaaS/self-hosted target or a separately qualified Fully Local host; no silent fallback.
3. **Mobile**: Expo/React Native with the same `ui-tamagui` controls for concise agent/team/run/chat/status/approval workflows, consuming the same owner SDKs, headless product feature logic, semantics and tokens. Layout and navigation can differ from Web.
4. **Plugin capability**: share *semantic capability contracts and behavior*, not arbitrary UI components. Use **existing** Get Modular for outer composition, Extension Foundation for artifact admission/trust, LMU for qualified replacement; optional approved catalog UI and custom surfaces belong to a product-owned Host with actual authority.
5. **Portability seam**: the stable part is the product action semantics, owner SDKs, target/account scope, sync/offline policy and design token definitions. React components and most layouts remain replaceable **presenters**, not falsely portable business logic.

This is a source-base and ownership strategy, **not** a promise of one binary, one layout or 100% identical UI code across platforms.

## Three different "headless" boundaries — never merge them

| Layer | Example | Allowed runtime dependence | Must never be mistaken for |
| --- | --- | --- | --- |
| **Product/domain headless** | Workspace selection, run commands, task state projection, user-draft state machine, typed errors and cancellation | TypeScript/domain data and *public owner SDK contracts*; explicit injected ports for actual network/storage | A UI component, React hook, backend authority or universal client store |
| **Accessible control** | Dialog focus/ARIA, field error, later Select typeahead or tree keyboard roving | Tamagui inside `ui-tamagui`, with a DOM web part there if a dense control needs it | Product action semantics, mobile native UI, permission grant, plugin loader |
| **Headless plugin capability** | A third-party review formatter that exposes a typed result and/or command independent of a view | Consumer-owned capability contract; plugin Host's admitted runtime where applicable | Extension identity, framework component ABI or automatically sandboxed code |

An optional **presentation/controller model** may be extracted only when two real views need shared interaction semantics, such as a running-operation state projection used by a Web timeline and native Mobile status. Ordinary local form state stays in the renderer; no mandatory MVVM wrapper, component-controller factory, generic reducer engine or extra versioning for every field.

## Ownership and dependency diagram (logical; not required npm packages)

```mermaid
flowchart TB
  Web["Web entry: SaaS and self-hosted"] --> WView["Web feature presentation"]
  Desktop["Desktop native shell"] --> WView
  Mobile["Mobile native entry"] --> MView["Native feature presentation"]
  WView --> F["Product-owned headless feature behavior / optional controllers"]
  MView --> F
  WView --> UI["UI Foundation: ui-tamagui and ui-theme"]
  MView --> UI
  Desktop --> Shell["UI Foundation: electron-shell"]
  F --> SDK["Public owner SDK interfaces / narrow adapters"]
  SDK --> Back["Identity, Management, Orchestrator and other actual owners"]
  Host["Frontend extension Host"] --> F
  Host --> WView
  Host --> MView
  Host --> GM["Get Modular composition"]
  Host --> EF["Extension Foundation admission"]
  Host --> LMU["Qualified Live Module Updates"]
  SaaS["Platform-managed, commercial composition"] --> Web
```

**Dependency rules:**

- Core feature and owner SDK packages do **not** import React, DOM, native-shell APIs, Tamagui, UI Foundation packages, plugin Host internals or Platform-private modules.
- UI Foundation is **product-neutral** and never imports Agent Teams models, product permissions or backends. It owns generic accessibility/tokens/optional adapters, not feature routes or account/role rules.
- Frontend owns Workspace and product feature UI; **Management** owns neutral membership/roles admin UI and SDK. Import qualified Management views or compose its headless capability; do not clone it in Frontend.
- The **Platform** can add SaaS contributions through admitted public integration points; public frontend never imports private Platform code. The self-hosted distribution packages the **same** open Web UI artifact, not its own fork.
- An agent action, hidden button, theme or plugin-manifest claim never authorizes a backend mutation. Real owner SDK and selected backend enforce authorization, policy, idempotency and effects.
- The concrete Get Modular adapter may import GM, but portable domain/feature behavior does not. Neither UI Foundation nor Frontend invents EF catalog or LMU live-update engines.

## Reuse across platforms: what actually works

| Work product | Web | Desktop | Mobile |
| --- | --- | --- | --- |
| Domain/feature action semantics and projections | Shared | Shared | Shared if runtime-compatible |
| Typed public owner SDKs, validation and error/cancellation mapping | Shared | Shared with native transport/credential custody | Shared with supported native transport/session |
| Design tokens (DTCG-compatible source), brand conventions, localization values | Shared | Shared | Shared after platform-specific token conversion |
| Shared `ui-tamagui` controls | Shared | Shared inside the Web renderer | Shared, native variant of the same package |
| Native navigation, gestures, accessibility trees, safe areas, OS notifications | Browser-specific | Desktop shell adapter | Native UI/OS adapters |
| Native privileged APIs or local backend supervisor | Not available by default | Privileged host with validated IPC | Platform-scoped native APIs only |
| Arbitrary plugin-supplied UI | Only with qualified trust profile | Only with qualified renderer/native privileges | Mobile-specific **app-store and isolation** qualification; semantic host UI by default |

**Desktop candidate comparison (2026-12-03, Electron is selected since):** Electron offers a controlled bundled Chromium renderer and established Web reuse but greater update/bundle footprint and strictly sandboxed main/preload/renderer IPC obligations ([Electron security](https://www.electronjs.org/docs/latest/tutorial/security/)). Tauri 2 uses OS WebViews/Rust-native host and capability-scoped frontend permissions, but cross-platform WebView differences and a new native boundary require real E2E ([Tauri architecture](https://v2.tauri.app/concept/architecture/), [capabilities](https://v2.tauri.app/security/capabilities/)). Do not select based on legacy familiarity.

**Mobile candidate comparison (2026-12-03, Expo with Tamagui is selected since):** [Expo Web/React Native](https://docs.expo.dev/workflow/web/) supports platform-specific views; [Expo native UI](https://docs.expo.dev/versions/latest/sdk/ui/universal/) can share specific controls across Web/iOS/Android while rendering native SwiftUI/Jetpack Compose equivalents. But its API is still React-oriented; it does **not** solve future replacement of React or universalize Ark DOM widgets. [Expo DOM components](https://docs.expo.dev/guides/dom-components/) run Web content in a separate WebView/JS environment, with async JSON bridges and no shared live JS state: useful for specialized read-only/rich content, **not** a substitute for a fast native default. [Capacitor](https://capacitorjs.com/docs) maximizes actual Web UI reuse but inherently chooses a WebView mobile experience, with platform constraints to verify. [Tamagui](https://tamagui.dev/docs/intro/introduction) is a universal React Web/Native challenger for qualified **controls**, but ties more UI source to React and its newer native optimization path needs separate evidence. No single universal-renderer choice is made here.

## User-facing extension architecture, mapped to existing owners

One plugin may provide a headless capability and any **optional** UI contribution, but these are independent host-admitted interfaces. For one result ("analyze task changes"), the same meaning and permission check apply to:

- **Headless-only** capability called by CLI, automation, existing tools, Web or Mobile via the correct host/SDK.
- **Host-rendered contribution**: declarative supported form/card/action, using the host's shared UI components; first choice for common settings, commands, previews and status. A2UI is an **optional standards candidate** for this vocabulary, **not** a published internal protocol.
- **Trusted custom slot**: explicitly admitted in-process Web/native-compatible component with declared dependencies, lifecycle and host tokens; a separately built React component is **not** automatically a Vue/Native one.
- **Untrusted custom view**: independent origin/iframe/WebView or qualified containment, with validated typed messages and host-mediated narrow actions; isolated code gets neither cookies, backend tokens, filesystem, Electron preload, native bridge nor arbitrary access to core DOM.

The Host handles contribution naming/placement only for **selected** surfaces, e.g. a command, a settings section, an artifact preview, a run detail panel. Avoid declaring a universal slot registry, router, container or service locator to support hypothetical plugins. No direct arbitrary plugin routing into canonical owner state. EF owns immutable signed artifact identities and compatibility; GM owns deterministic composition; LMU owns qualified change/drain/rollback; the product Host owns active grants, resource scopes, data and actual UI action/IPC decisions. See [EF accepted extension model](https://github.com/agent-teams-ai/extension-foundation/blob/main/docs/architecture/extension-model.md) and [GM consumer guide](https://github.com/agent-teams-ai/get-modular/blob/main/docs/guides/consumer-quickstart.md).

**Mobile store distribution risk:** Apple's [2.5.2 and 4.7 guidelines](https://developer.apple.com/app-store/review/guidelines/) allow certain HTML5/JS mini-apps and plugins but impose content, metadata, consent, privacy and native-API restrictions; they do **not** imply unrestricted native-code loading. [Google Play](https://support.google.com/googleplay/android-developer/answer/16559646) forbids downloading dex/JAR/native executable code outside permitted mechanisms and subjects interpreted code to policy. Therefore **mobile default** is a host-rendered, allowlisted semantic contribution with server-/host-executed plugins. Separately qualify any downloadable custom UI or code for each store and target: no shared Desktop execution assumption.

## Scope-specific client state / offline and agent UI

- **Explicit target:** session, cached projections, drafts, subscriptions and mutation queues are partitioned by verified target installation/server, principal and authorized scope. No silent SaaS/self-hosted/fully-local fallback, credentials mixed across targets, or optimistic action outliving revoked access. The server is the authority for membership and execution. Use owner Identity/Management/Orchestrator contracts.
- **Offline:** local navigation and device preferences are client owned; queue/settlement/conflict semantics of protected edits must come from the actual owner contract. [Sync Foundation](https://github.com/agent-teams-ai/sync-foundation) is promising but currently a **private TEST candidate**, not a production dependency or grant to replay stale writes. Do not invent an independent sync engine.
- **State libraries:** React state, Zustand, signals or other platform stores are **adapters**, not canonical feature/domain state. Use one store only where observed interaction complexity justifies it; no mandatory global cache bus, feature store per package or generic client event-sourcing.
- **Generative UI:** [A2UI](https://github.com/a2ui-project/a2ui) describes catalog-bound UI; [AG-UI](https://github.com/ag-ui-protocol/ag-ui) can carry agent lifecycle/progress events. Neither replaces the shared UI components nor backend owner SDKs. [OpenUI](https://github.com/thesysdev/openui) has its own language/profile that is not wire-identical to standard A2UI JSON components. [WebMCP](https://developer.chrome.com/docs/modern-web-guidance/guides/webmcp/webmcp) is a browser-facing optional agent-tool adapter. Use only when one real feature demonstrates interoperability and avoids a second transport/authority owner. See [protocol study](agent-ui-protocols-and-plugins.md).

## Three architectural alternatives (initial estimates, not benchmarked)

**Outcome:** this comparison is history. The accepted direction is closest to B, with the DOM fallback inside the shared library for the dense screens that B is weak at.

**Comparison scope:** first usable one-team Workspace screen, one neutral member/role dialog, one headless plugin result shown on Web/Desktop/Mobile, same owned backend fixture, no production application. Scores are estimates; complexity 10 is more difficult; reliability 10 is more predictable, confidence 10 is better evidenced.

| Candidate shell/render plan | Implementation complexity /10 | Expected reliability /10 | Confidence /10 | Rough handwritten integration TS/TSX LOC (not tests) | Reason to qualify |
| --- | ---: | ---: | ---: | ---: | --- |
| **A: React DOM Web/Desktop + native Expo/RN Mobile, shared headless feature logic/tokens** | 6 | **8** | **8** | 1,000–2,000 | Preferred on 2026-12-03: native Mobile UX with high reuse of actual logic and Web/Desktop. UI code is intentionally not 100% shared. |
| **B: Expo/React Native Web universal views for all shells** | 7 | 7 | 6 | 800–1,700 | Shared simple views, but desktop-heavy DOM/terminal/editor and native behavior diverge; locks more UI rendering to React. |
| **C: React Web/Desktop + Capacitor WebView Mobile** | **4** | 7 | 7 | **600–1,300** | Maximum markup reuse and quick implementation, but touch/navigation, accessibility, offline/native integration and marketplace plugin profiles may suffer. |

Estimates exclude backend owners, actual plugin admission, CI setup, secure Desktop runtime, app-store submission, test fixtures and release engineering. Count **real** handwritten LOC and agent rework rather than treating lower code volume alone as a success. A native Mobile wrapper around Web content is not a native interaction test.

## A narrow implementation shape (illustrative, not mandatory packages)

```text
apps/web/                     open common Web entry for SaaS/self-hosted
apps/desktop/                 native shell, IPC/permission boundary, Web renderer
apps/mobile/                  qualified native Mobile entry
features/workspace/
  core/                       meaningful product actions and projections
  adapters/                   typed owner SDK/session/storage adapters
  ui/                         actual feature view on ui-tamagui, with platform files only where layouts differ
features/runs/                another independent vertical slice when needed
composition/                  application root/host capability bindings
```

Do **not** precreate those directories or packages before the first accepted real slice. The UI Foundation's own theme, component and Electron packages live in its repository. Reuse Management's independently consumable admin feature UI and owned SDK instead of adding a second membership implementation here. FMS/EF profiles track *actual* feature ownership; a folder named `core` is not proof of Clean Architecture.

## Representative end-to-end qualification

**First product slice:** Workspace team/run overview plus a Management member/role flow, with a small headless plugin-produced artifact preview. Start from the same packed public contracts and fixture-capability across two independently wired hosts, then adopt exact artifacts in the product. For all supported profiles verify:

1. Web SaaS and self-hosted use the **same built open product Web artifact** with distinct configured endpoints; no SaaS-private import in the open build, no cloud requirement for the self-hosted target.
2. Desktop remote and Fully Local (only if qualified) run the same feature semantics; deny malicious/malformed IPC and unexpected native API access. Native shell selection is a separate decision.
3. Mobile native checks real iOS/Android build, startup, navigation, touch, VoiceOver/TalkBack, background/reconnect and platform session custody. Mobile Fully Local is **not** implied by Web/Desktop support.
4. Switching accounts/servers and revocation clear only the relevant caches/drafts/subscriptions, deny stale queued effects, and never merge unrelated identities.
5. Headless plugin runs without UI; host-rendered contribution is visible in Web and Mobile according to the admitted catalog; an unsupported required UI fails explicitly. Untrusted custom UI cannot read host cookies/tokens/Node APIs; denied actions have **no side effect**; dispose/reload cleans up overlays and subscriptions.
6. **Agent authorship**: fixed instructions and agent/model budget generate a view with the shared components; record typecheck (TypeScript `>=7.0.2` strict), actual source LOC, corrections, focus/accessibility, browser E2E and memory. No brittle timeouts or disabled tests to make a candidate green.
7. Offline/read-only/stale/error states and an interrupted command show authoritative state, not a false success; distinguish reload, installation target, owner state and local preference.

Use the existing [Frontend plan](frontend-plan.md), [UI Foundation qualification](https://github.com/agent-teams-ai/ui-foundation/blob/main/docs/research/ui-foundation-plan.md) and [Engineering Foundation onboarding](https://github.com/agent-teams-ai/.github/blob/main/docs/repository-admission.md) to gate production adoption. **A green documentation check only validates the docs, not a UI package or native Host.**

## Two critique passes and falsifiers

**Review 1 — is this over-engineered?** It would be if each widget got a generic controller, every feature a separately published package, or one universal plugin view language were invented up front. Countermeasure: start with **one vertical slice**, only the narrow existing owner ports, shared controls used directly in views, no mandatory UI controller and no new resolver. Product-side headless extraction needs actual second consumer/host evidence; simple screen-local state stays local.

**Review 2 — does shared TypeScript equal shared running software?** No. The web variant of a control uses DOM, the native one uses native views, Electron and Tauri have privileged bridge semantics, mobile plugin stores impose policy. Even the same pure headless code may depend on ambient Web APIs or accidentally share one account's cache across servers. Countermeasure: exact installed artifact + 2 independent consumers, real browser/desktop/native profiles, negative scope/authority tests and constrained external UI. No native, Fully Local, third-party sandbox or multiversion claim from unit tests alone.

**Decision reversal rules:** If the dense screen measurement fails for an element, give it a DOM web part inside the shared library. Replacing Tamagui itself affects the provider, config and themes of every product, so it needs a new decision in UI Foundation. If the future React replacement is Solid/Vue/Svelte, expect rewriting presentation markup but reusing actual headless features, actions and tokens. Do not promise zero-cost migration.

## Decision status and follow-up

**Selected since 2026-12-25:** React, Expo, Electron and the shared Tamagui library, see [above](#decided-since-the-review-2026-12-26). **Not selected:** A2UI/AG-UI, plugin UI ABI or production deployment. UI Foundation owns its library and neutral fixtures; Frontend owns its first product feature and client/profile conformance; Extension Foundation/GM/LMU retain their corresponding decisions. No other repository's protocol, admission or accepted decision is changed by this study.

## Paradev implementation reference (2026-12-02; advisory)

[Central source-pinned research dossier](https://github.com/agent-teams-ai/engineering-research/blob/bac02d07ee3bce3a0b4b2efd318ce0510c9597e7/docs/competitors/competitor-watchlist.md#paradev-targeted-source-audit-2026-12-02) (PD-02–04, PD-08, PD-10–13, PD-17). Study the integrated desktop/Web/mobile agent journey, remote host reconnect, status/attention, worktree and diff/browser preview, and provider-specific chat UX. Compare the existing headless client and native-adapter seams. Preserve explicit installation/target scope, backend ownership and authorization; no universal renderer, legacy migration or new product scope is implied.

Reference only: inspected source and documented claims, no executed competitor benchmark or adoption. Reconcile current owner evidence, existing contracts and counterexamples before considering a change; no new implementation is authorized by this link.
