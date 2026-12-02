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
| P0 | Renderer and UX strategy | Compare established Web, Desktop and native Mobile options with actual shared headless and presentation boundaries, accessibility, startup/size/native UX, platform APIs, licensing; no universal renderer by default |
| P0 | Product UI/SDK ownership | Identify product feature packages, renderer adapters, client state, Management and UI Foundation imports; prove dependency direction and public export closure; use existing Orchestrator SDK contract |
| P0 | Target/session/settings isolation | Map explicit target identity, client registration and credential custody, logout/revocation, cache and event ownership, server and local preferences; qualify independent SaaS/self-hosted sessions and applicable local mode |
| P1 | Shared shell and commercial contributions | Compose same Web/feature artifacts in standalone and SaaS; extend navigation/layout/branding via explicit supported contributions without private imports from open code |
| P1 | Desktop/Mobile and offline behavior | Evaluate native shell and transport/notification/storage adapters, compatible presentation, offline owner contracts and Sync Foundation where qualified; no local bypass of backend rights |
| P1 | Product distribution | Select assembly owner/name and compatible release manifest, Web packaging, installation/upgrade/rollback ownership; product E2E distinct from component qualification |
| P1 | Extensibility | Reuse existing GM/Extension Foundation/LMU qualified mechanisms; optional feature contributions, lifecycle, isolation and permissions; do not select a new generic plugin framework |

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
