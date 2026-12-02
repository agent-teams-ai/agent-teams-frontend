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
adapters can differ. No promise of identical rendering. No chosen frontend
framework, BFF, state library, micro-frontend system or plugin renderer.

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

## Extension and UI foundation

Use [UI Foundation](https://github.com/agent-teams-ai/ui-foundation)
selectively; Management owns reusable admin screens, not a generic button
collection. Frontend owns product feature modules and shell composition.
Use existing [headless and custom UI research](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/architecture/headless-plugins-and-ui.md)
and qualified Get Modular/Extension Foundation/LMU seams. Host owns
capability admission and privilege boundaries; optional trusted components
and isolated third-party views require distinct evidence. Do not invent
an extension framework, arbitrary renderer or shared business state.

The [research plan](../research/frontend-plan.md) holds unresolved choices;
existing accepted backend and deployment decisions remain in force.
