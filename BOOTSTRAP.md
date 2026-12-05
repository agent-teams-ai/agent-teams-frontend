# Repository bootstrap and documentation

Status: architecture/research documentation and a private controlled Workspace
qualification experiment. The owner selected this
repository boundary on 2026-12-02. Documentation tooling does not qualify a
production library, service, renderer, or deployment.

## Portable documentation workflow

Use the repository-local portable Docs Protocol. Ordinary documentation changes
need no managed cohort, per-repository central admission, or coordinated upgrade
of another repository. The exact released package is pinned to
`@agent-teams/docs-protocol@0.7.1`; the native pnpm lock records its dependency
integrity. No managed adapter or organization policy mirror is installed.

The [catalog](docs/README.md), `docs.config.yaml`, owner catalog, metadata schema
and templates in `.docs-protocol/` describe this repository's documents. The
[authoring route](.agents/skills/docs-authoring/SKILL.md) defines discovery,
preview, digest-bound creation, manual index linking, context and validation.
Existing architecture proposals keep their original decision status.

Use Node `24.22.3` or a newer supported 24.x patch, or Node `26.12.1` or a newer
supported 26.x patch, with `pnpm@11.28.10`. `.node-version` pins the CI runtime.
Install the exact dependencies without lifecycle scripts, then run the checks:

```sh
pnpm install --frozen-lockfile --ignore-scripts --engine-strict
pnpm check
pnpm docs:info -- --json
pnpm docs:find -- --text "Frontend" --json
pnpm docs:context -- --max-documents 5 --json
```

New documents use a preview and its exact returned plan digest:

```sh
pnpm docs:new -- --type study --id research.topic --title "Topic" --owner frontend/maintainers --summary "Scope of this study." --dry-run --json
pnpm docs:new -- --type study --id research.topic --title "Topic" --owner frontend/maintainers --summary "Scope of this study." --apply --expect sha256:PLAN_DIGEST_FROM_DRY_RUN --json
```

Replace the example ID, title, summary and digest with the reviewed values. If
creation returns `manual-required`, add its exact `markdownLink` to the returned
`indexPath`, then run `pnpm check`. Keep existing document identities and
semantic ownership; creating a document does not accept its proposal.

The `Documentation` workflow checks the actual catalog on pull requests and
main. Its portable E2E scenario also discovers existing material, previews and
creates a disposable document, checks the index link, and proves that invalid
metadata is rejected. It does not modify checked-in documentation during tests.
Hosted CI and local execution are separate evidence; inspect the current exact
commit's results before calling an installation complete. This check does not
claim Windows mutation support, production admission, or managed qualification.

## Managed organizational mode

Managed admission is a separate integration for consumers that need centralized
policy enforcement and specific admission evidence. It is not a dependency of
this portable authoring workflow. Existing mandatory checks in other consumers
stay authoritative until their owners qualify a replacement.

Use the existing [portable package guide](https://github.com/agent-teams-ai/engineering-foundation/blob/main/docs/reference/open-source-docs-protocol.md)
and [package-boundary ADR](https://github.com/agent-teams-ai/engineering-foundation/blob/main/docs/decisions/0043-new-only-portable-documentation-package-boundary.md).
[Central #515](https://github.com/agent-teams-ai/.github/issues/515) tracks the
portable-first onboarding and independent version-adoption direction. A future
managed integration follows the [central admission contract](https://github.com/agent-teams-ai/.github/blob/main/docs/repository-admission.md#admission-contract)
with its own exact artifact, trusted-source and owner-local evidence; do not
copy another consumer's receipts or infer admission from a published version.

## First production admission

Select a real bounded first capability, its public contract and independent
fixture consumers, then the exact compatible FMS/CMS/Engineering Foundation
profile, toolchain and native package-manager lock using the
[organization admission route](https://github.com/agent-teams-ai/.github/blob/main/docs/repository-admission.md#new-repository-bootstrap).
Follow the [Engineering Quality Standard](https://github.com/agent-teams-ai/.github/blob/main/docs/engineering-quality-standard.md),
[immutable FMS v1.1](https://github.com/agent-teams-ai/.github/blob/main/docs/architecture/feature-module-standard/v1.1.md),
and applicable [Get Modular consumer guidance](https://github.com/agent-teams-ai/get-modular/blob/main/docs/guides/consumer-quickstart.md).

TypeScript source follows the current strict TypeScript 7+ policy. Select
packages only for the real capability; preserve independently consumed public
contracts and implementation boundaries. Build, pack, install, conformance,
applicable client or renderer evidence, owner identity and required CI remain
separate from documentation initialization. No production implementation or
new supported deployment profile is admitted by this setup.
