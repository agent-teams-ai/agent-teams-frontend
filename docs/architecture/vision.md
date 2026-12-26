---
id: architecture.vision
type: architecture
status: proposed
owner: "frontend/maintainers"
summary: Open product frontend ownership and client qualification.
---

# Agent Teams Frontend architecture

Owner-selected product frontend boundary, 2026-12-02. It is one open
product source base across deployment modes, not an accepted renderer,
technology stack, package graph or release profile.

## Ownership and dependency direction

```mermaid
flowchart TD
  Web["Web app"] --> Features["Shared Agent Teams frontend features"]
  Desktop["Desktop shell"] --> Features
  Mobile["Mobile shell"] --> Features
  Features --> UI["UI Foundation"]
  Features --> Admin["Management admin modules"]
  Features --> SDK["Public owner SDKs"]
  Admin --> UI
  SDK --> Target["Selected SaaS / self-hosted / local APIs"]
  SaaS["Platform commercial composition"] --> Features
  Dist["Self-hosted distribution"] --> Web
```

| Owner | Scope |
| --- | --- |
| Frontend | Workspace, agent/team/task/run/chat/timeline views, navigation, target selection, client state/preferences, shared interaction logic, Web/Desktop/Mobile entrypoints and qualified native adapters |
| UI Foundation | Product-neutral accessible controls, tokens, headless and compatible presentation mechanisms |
| Management | Product-neutral member/role/tenant administration, authority, SDK and reusable functional admin views |
| Orchestrator | Teams, Tasks, Runs, organizations, policies, operational budgets and API/SDK; headless |
| Runtime | Execution, custody, isolation and technical permissions; never a UI dependency except an applicable owned public integration contract |
| Identity | Account and authentication integration; no product role ledger |
| Platform | Commercial customer/plan/billing/managed-service UI contributions and hosted composition |
| Distribution (proposed separate owner) | Exact compatible release assembly, co-deployed Web artifact, installation, upgrade, recovery and product E2E |

Dependencies run from product shells/features to public contracts and
qualified reusable packages, not the reverse. No direct database access,
foreign aggregate import or hidden request proxy. Consumer adapters map
public backend contracts; UI DTOs never become backend contracts. Platform
may extend the open shell, but the open frontend never imports private
commercial modules. Distribution consumes the same Web source/artifact or
reproducible composition; it is not a second frontend codebase. Orchestrator
and other owners remain useful without any UI. Existing CLI ownership is
unchanged. See [Management vision](https://github.com/agent-teams-ai/agent-teams-management/blob/main/docs/architecture/vision.md#owner-selected-frontend-repository-boundaries-2026-12-02)
and [deployment profiles](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/architecture/deployment-profiles.md).

## Client and deployment are independent

| Client | Managed SaaS | Self-hosted | Fully Local |
| --- | --- | --- | --- |
| Web | Common browser app + admitted SaaS contributions | Same open Web app co-deployed by distribution | Only if an explicitly qualified local Web profile is selected |
| Desktop | Explicit remote target; no unnecessary local backend | Explicit customer target | Qualified local host/backend and native supervisor composition |
| Mobile | Intended supported target | Intended reachable customer target | No assumed local backend; separate future qualification |

This is a target design, not a statement that Mobile or any deployment
combination is supported today. A private customer server needs a
configured reachable endpoint and trust; no compulsory Agent Teams cloud
relay. Never silently redirect a failed remote session to a local or
different server. The user may select a target explicitly. Different
server profiles expose only supported capabilities; UI feature visibility
is convenience, not an authorization decision.

Reuse one Web implementation between SaaS and standalone, and compatible
presentation in Desktop where renderer, accessibility and privilege
boundaries qualify. Mobile should share owner SDKs, feature logic, action
semantics, portable state and tokens; native layout/navigation/platform
adapters can differ. No promise of identical rendering. The shared UI base is
[Tamagui through UI Foundation](https://github.com/agent-teams-ai/ui-foundation/blob/main/docs/decisions/0001-tamagui-as-the-single-ui-base.md).
No chosen BFF, state library, micro-frontend system or plugin renderer.

## Settings, sessions and authority

| Setting | Source of truth |
| --- | --- |
| Selected target, device/window layout, local keybindings, device permission, local theme override | Client/device |
| Synchronized user preferences | Explicit user-preference owner scoped to target/account if selected |
| Membership, roles, access settings | Selected Management authority |
| Team/agent/project execution policy and operational limits | Relevant Orchestrator/Runtime owners |
| Commercial plan and billing | Platform only |
| Server installation, placement, credentials, backups, upgrade configuration | Actual installation/operator owner |

One Settings interface may compose permitted views of these scopes, label
where changes apply, and call the owner API. No new global settings
aggregate. A server-side change through one client is visible to another
authorized client according to the owner contract. Local preferences
remain local unless explicitly synchronized.

Authentication is target-bound and server authorization authoritative.
Use the owning Identity/client session contract and approved native
credential custody. Browser BFF/cookie flow and native external-browser
OAuth/OIDC + PKCE are existing research directions, not new frontend
security authority. Partition session, cache, draft and event subscriptions
by verified target, principal and authorized scope; revoke/clear affected
projections on target/logout/authority change. Do not queue protected
settings/actions under stale authority or claim local offline edits applied
without owner settlement. See [Management authority review](https://github.com/agent-teams-ai/agent-teams-management/blob/main/docs/architecture/authority-and-product-boundary.md)
and [Orchestrator OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md).

## Product integration and independent evolution

The [cross-product convergence review](https://github.com/agent-teams-ai/agent-teams-management/blob/main/docs/architecture/vision.md#cross-product-architecture-convergence-review--2026-12-03)
identifies an open Agent Teams product integration/distribution owner as the
preferred candidate for shared product-specific lifecycle features and
release assembly. Frontend remains the common product UI owner; it consumes
the applicable public SDKs, never embeds project creation/preparation
authority or private Platform business rules. A standalone Orchestrator SDK
consumer is not required to deploy the entire Agent Teams product.

Before promising independently upgraded clients, qualify capability discovery
and compatibility through the existing owner SDK/target contracts: server
and target incarnation, applicable profile/feature and supported API
semantics. An older client can render an unsupported capability honestly;
it cannot silently invoke a different target or invent a fallback policy.
Keep current actor/target authorization and data disclosure with the actual
backend feature. A transport reconnect, matching version label, or cached
capability list is not permission continuity. Avoid a new global discovery
service, mandatory GraphQL gateway or universal client state registry.

Use existing scoped setting/receipt outcomes (desired, observed, applied,
unavailable, denied, pending/unknown as applicable) and explicit owner
recovery actions, not a single misleading readiness boolean. Reuse
Sync Foundation only under each feature's qualified offline policy; distinguish
an offline draft from an accepted server mutation. Close affected cached
projections/subscriptions when target or authority changes. The supported
compatibility window and release manifest belong to the product distribution
and owner contracts; do not synchronize all library releases by default.

The [joined first journey](https://github.com/agent-teams-ai/agent-teams-management/blob/main/docs/research/management-reuse-plan.md#joined-first-product-journey--2026-12-03)
provides the integration acceptance sequence without expanding this repository's
first research slice. No renderer, transport, new repository, release profile
or production implementation is selected by this refinement.

## Extension and UI foundation

Use [UI Foundation](https://github.com/agent-teams-ai/ui-foundation)
selectively; Management owns reusable admin screens, not a generic button
collection. Frontend owns product feature modules and shell composition.
Use existing [headless and custom UI research](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/architecture/headless-plugins-and-ui.md)
and qualified Get Modular/Extension Foundation/LMU seams. Host owns
capability admission and privilege boundaries; optional trusted components
and isolated third-party views require distinct evidence. Do not invent
an extension framework, arbitrary renderer or shared business state.

Product customization uses Host-owned eligible surfaces and current owner
contracts. A bounded authoring facade can discover supported capabilities,
create an editable draft, check and preview the exact candidate, request the
owner apply and project its outcome. Provenance, trust, granted effects and
execution profile remain separate: AI or local source does not confer a trusted
execution profile. Built-in configuration and external contributions may have
different supported update modes. The [bounded research journey](../research/frontend-plan.md#live-customization-and-authoring-feasibility--2026-12-04)
defines the early renderer discriminator without selecting a public SPI.

Canonical data, dirty drafts, interaction state and outstanding commands keep
their respective owners and lifetimes. A view remount cannot replay an unknown
command or grant it new authority. Keep one existing Host recovery route usable
outside the replaced surface, including after a failed startup. UI Foundation
supplies neutral interaction mechanisms, never installation or recovery policy.

For a persisted customization, its product owner retains only the origin,
relevant base/contract identity and authored source/intent needed to explain and
repair it, under an explicit retention policy. Host incompatibility preserves
that work and offers a declared repair/fallback path. Manual repair is the first
version; any later automatic repair produces a new candidate checked under
current contracts and authority. This direction selects no storage service,
global snapshot schema, renderer, universal SDK or plugin manager. The existing
[target/session isolation rules](#settings-sessions-and-authority) still apply.

The [research plan](../research/frontend-plan.md) holds unresolved choices;
existing accepted backend and deployment decisions remain in force.
