# Agent navigation

**Live-update-first:** before applicable module design, implementation or review,
read the [organization rule and maintained executable examples](https://github.com/agent-teams-ai/.github/blob/main/docs/engineering-quality-standard.md#live-update-first-start-here).
Check their current source, contracts and qualification before using them.

Read [README](README.md), [architecture](docs/architecture/vision.md),
[research plan](docs/research/frontend-plan.md) and [BOOTSTRAP](BOOTSTRAP.md).
Follow the [organization Engineering Quality Standard](https://github.com/agent-teams-ai/.github/blob/main/docs/engineering-quality-standard.md)
and [ecosystem vision](https://github.com/agent-teams-ai/.github/blob/main/docs/architecture/ecosystem-vision.md).

- One open source base for SaaS and self-hosted Web. Reuse product feature UI
  and headless client logic across compatible Web/Desktop/Mobile profiles;
  native UX and platform capabilities stay in adapters. No forced universal
  renderer. Do not duplicate common UI in Platform or distribution.
- Consume owner SDKs/contracts and relevant open Management/UI Foundation
  modules. No reverse dependency from backend, neutral foundation or
  Management onto this product. No private Platform package in open code.
- Own presentation, local client state, session adapters and selected target;
  backend operations, authoritative settings, access and execution stay at
  the actual owner. Never interpret hidden UI or token roles as authorization.
- Separate credentials, caches, drafts, subscriptions and preferences by
  explicit target and scope; no silent target fallback or cross-installation
  identity merging. Keep secrets in approved platform custody.
- Host/renderer integration and extension trust follow existing Get Modular,
  Extension Foundation and LMU boundaries. No homemade module engine or
  arbitrary plugin access to privileged native APIs.
- Read legacy Desktop only for UX/behavior evidence; no legacy migration,
  moved CLI owner or change to backend wire contracts implied.
- Compare alternatives with complexity, reliability, confidence /10 and
  scoped handwritten LOC, critique twice, qualify actual artifacts and
  renderer profiles before selecting production dependencies.
- Follow BOOTSTRAP for portable documentation and separate production admission. No empty packages,
  fake qualification, copied dependency pins or new unrelated service.

<!-- agent-teams-docs:route/v1 begin -->
Use [.agents/skills/docs-authoring/SKILL.md](.agents/skills/docs-authoring/SKILL.md) for documentation.
<!-- agent-teams-docs:route/v1 end -->
