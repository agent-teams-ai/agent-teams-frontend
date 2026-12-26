# Agent Teams Frontend

Open product frontend for Agent Teams: Web, Desktop and Mobile clients with
shared product features and platform-appropriate shells.

## Direction

One open frontend source base for managed SaaS and self-hosted use, with
selective reuse across Web, Desktop and Mobile. Deployment target and client
surface are independent: a supported client can connect to the selected SaaS,
self-hosted or applicable Fully Local backend. The self-hosted distribution
packages the common frontend; it does not implement a second product UI.

Own product Workspace, team/task/run/chat views, product navigation, client
Target selection, interaction and presentation state, local preferences, and
native shell adapters. Consume public backend SDKs and open reusable modules;
never reproduce backend authority, orchestration, execution or billing logic.
Native UX and privilege boundaries remain target-specific where needed.

## Related owners

- [UI Foundation](https://github.com/agent-teams-ai/ui-foundation): independent
  reusable UI primitives, headless interaction, tokens and compatible adapters.
- [Management](https://github.com/agent-teams-ai/agent-teams-management):
  neutral administration, authority, SDK and reusable functional admin UI.
- [Orchestrator](https://github.com/agent-teams-ai/agent-teams-orchestrator):
  collaboration, operational policy, public SDK and backend application behavior.
- [Runtime](https://github.com/agent-teams-ai/agent-runtime): technical execution
  and permissions; no renderer dependency.
- [Identity](https://github.com/agent-teams-ai/identity): authentication/account
  integration; the frontend owns only the appropriate client/session adapter.
- [Platform](https://github.com/agent-teams-ai/agent-teams-platform): commercial
  SaaS contributions and composition; no private dependencies in the open UI.
- Product distribution (proposed working name `agent-teams-self-hosted`):
  installation, compatible release manifest, packaging and product E2E; its exact
  repository and scope remain open.

## Start here

- [Documentation catalog](docs/README.md)

- [Architecture and ownership](docs/architecture/vision.md)
- [Research and qualification plan](docs/research/frontend-plan.md)
- [Private Workspace isolation experiment](docs/research/workspace-target-isolation-web-discriminator.md)
- [Workspace pilot TEST and integration gates](docs/research/workspace-pilot-and-owner-integration-gates.md)
- [Repository bootstrap and Docs Protocol](BOOTSTRAP.md)
- [Agent instructions](AGENTS.md)
- [Central ecosystem map](https://github.com/agent-teams-ai/.github/blob/main/docs/architecture/ecosystem-vision.md)

**Status:** owner-selected repository boundary (2026-12-02), documentation and a
private controlled Workspace qualification experiment. The [shared UI library is selected and built](docs/research/cross-platform-headless-architecture.md#decided-since-the-review-2026-12-26)
in UI Foundation. This repository has no production frontend, license, published
package, supported native profile or repository admission is claimed. The
legacy desktop frontend is a behavior/UX reference, not a source baseline or an
instruction to migrate it. Existing CLI/SDK ownership remains unchanged.
