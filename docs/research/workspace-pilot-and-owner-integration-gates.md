---
id: research.workspace-pilot
type: study
status: proposed
owner: frontend/maintainers
summary: Private TEST client qualification and exact blockers to the real Workspace API pilot.
---

# Workspace pilot and owner integration gates

## Scope and status

The private [Workspace pilot](../../experiments/workspace-pilot/README.md) is an
isolated TEST consumer of the released UI packages. It exercises one read-only
workspace and a reversible title edit against a controlled TEST owner. It is not
a product API implementation, an authenticated session, a production adoption,
an installed native release or a completed product rollout. No existing product
route is replaced. The ordinary entry remains available separately from the
experimental `/workspace` route.

The product pilot remains pending. The exact missing owner contracts below must
be supplied and qualified before replacing the TEST adapter. The Mac dense-screen
measurement is a separate prerequisite, followed by the actual product load.

## Owner contract check, 2026-12-26

Current sources were read through `gh`, rather than inferred from the old local
Orchestrator checkout. No other repository was changed.

| Owner and pinned source | Available contract | Missing join for this pilot |
| --- | --- | --- |
| [Orchestrator `fb7c4bc5df14815d130de2161a33317e762b0d66`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/fb7c4bc5df14815d130de2161a33317e762b0d66) | Sandbox-manifest and local-host-discovery implementations; control/team/run/task Protobuf under `scripts/orchestration-specs/fixtures/desktop-first-slice-v1` | No implemented/published Workspace query, reversible mutation or handwritten capability SDK. Fixture Protobuf is not a production endpoint. [Implementation gates](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/fb7c4bc5df14815d130de2161a33317e762b0d66/docs/architecture/implementation-readiness-gates.md) retain public SDK, target, authority and deployment qualification. |
| [Management `7781a3f75d1443be6612153c1204c529a7af6c41`](https://github.com/agent-teams-ai/agent-teams-management/tree/7781a3f75d1443be6612153c1204c529a7af6c41) | Architecture and research; root manifest explicitly describes documentation tooling, no production package | Product-principal, authorized scope and reusable administration implementation are not an executable session source for this pilot. |
| [Identity `9e180fff936440bd12915de2cba0fe4de1cfbfc7`](https://github.com/agent-teams-ai/identity/tree/9e180fff936440bd12915de2cba0fe4de1cfbfc7) | Released `@agent-teams/identity-contracts@0.1.0`, `ResolveSelf`, `GetSelfStatus`, `GetAccountStatus`, `pinConsumerSession` and `observeConsumerStatus` | The [consumer contract](https://github.com/agent-teams-ai/identity/blob/9e180fff936440bd12915de2cba0fe4de1cfbfc7/packages/contracts/README.md) requires the owning BFF/worker to authenticate the channel, retain request timing, enforce local roles and revoke sessions on denial. A frontend TEST DTO cannot manufacture that evidence or derive Workspace permission from identity status. The first service consumer is GetTok. |

The organization repository inventory was also checked for a separate Control or
Agent Teams Contracts owner. The actual Control contract is the Orchestrator
fixture above; no additional deployed Workspace service was discovered. A future
integration uses the selected owner's exact released SDK and real authorized TEST
server, without importing internal domain models, legacy Desktop IPC or an
invented HTTP endpoint. Pending work is not satisfied by another mock server.

## Architecture and ownership

- UI Foundation owns the installed controls, theme roles and Electron policy
  mechanism. This consumer pins `ui-theme` and `ui-tamagui` together at `0.2.0`,
  and `electron-shell` at `0.2.1`. The lockfile owns resolved versions and integrity.
- Frontend owns the narrow selection lifetime, draft partition, route focus,
  renderer state, explicit target confirmation and restart decision. Portable
  session behavior imports neither React nor Electron. The Host injects the
  TEST adapter; controls receive labels and callbacks, never authority facts.
- The real backend owner will own accepted mutations, revisions, revocation,
  operation identity and reconciliation. A close/abort only revokes new client
  dispatch and view delivery; it cannot undo an already accepted server effect.
- Reusable option evaluated: continue using the existing UI packages and the
  existing isolation experiment's binding vocabulary. Keep about 300 lines of
  product-specific TEST session/target policy here, plus its UI and tests. A
  shared application/session manager would couple unrelated navigation,
  credentials and storage lifetimes without a proven owner contract. No new
  public contract, Get Modular graph node, loader or plugin runtime is created.

The session is created per focused route and live selection. Leaving a route,
backgrounding or changing target closes it synchronously. Returning to A after
B creates a new lifetime even though A's data partition is the same. All seven
partition fields remain explicit: target, incarnation, realm, principal, tenant,
project and profile. An empty dirty draft is distinct from an uninitialized one.
The TEST draft map is per mounted application and is not persisted. It qualifies
no production draft retention or credential storage policy.

An unknown mutation retains its original TEST operation ID across selection
changes. Only explicit operation reconciliation can settle it. The client never
automatically sends a second write, retries through another target or treats
cancellation as proof that the owner did nothing. Conflict readback preserves
the draft and requires a new explicit save with the observed revision.

The Electron main process selects one exact origin before `serveApp`. A nonlocal
origin needs the matching explicit confirmation. There is no renderer IPC to
change the allowlist. Changing a real target will require operation settlement,
closing old windows and a new confirmed process. The TEST host proves the policy
with two loopback servers and a refused third origin; it does not connect those
servers to a production account or broaden frame/navigation permissions.

## Qualification and pending rollout

Run the commands in the experiment README from a clean frozen installation.
`pnpm check` covers strict portable/Host typing, renderer source typing and the
selection/outcome regressions. The application keeps Expo's declaration-checking
exception; it grants no production admission. Browser and Electron witnesses
are written under the ignored `.qualification/` directory. Native export proves
bundling, not touch, reader, suspend/resume or release-build behavior.

| Gate | Current disposition and next required proof |
| --- | --- |
| Read-only product API | Pending exact owner SDK, authorized TEST server and current session/scope. Exercise loading, error, empty and revoked responses through that adapter. |
| Reversible real edit | Pending owner revision and operation/outcome contract. Prove unknown-write reconciliation against the original owner and rollback with compatible stored data. |
| Desktop connected session | TEST startup/confirmation/restart policy only. Product must join real session custody, pending-operation reconciliation and final packaged cold launch. |
| Independent upgrade | This TEST client upgrades the exact released UI pair from `0.1.1` to `0.2.0` with a new frozen lock and repeated renderer checks. UI Foundation retains separate lagging-consumer and candidate-archive evidence. Roll back source, lock and assets together; independent production client/server upgrades remain pending owner contracts. |
| Web | Controlled TEST browser qualification only. Authenticated deep links, real server failures, logout, two authorized principals and deployment rollback remain pending. |
| Desktop release | Development TEST policy checks and a private unsigned macOS arm64 `.app` cold launch with basic Workspace TEST pass. Signed/notarized distribution, installation/upgrade and supported Windows/Linux/macOS release profiles remain pending. |
| iOS/Android | Bundle exports only. Native release builds, physical devices, resume after revocation, real IME, VoiceOver/TalkBack and process-death recovery remain pending. |
| Performance | Mac neutral stand and representative product Workspace budgets must be retained separately before product adoption. |

Do not enable protected product commands while those owner joins are pending.
The new CI workflow qualifies only the isolated TEST consumer. Source commit,
lock digest, actual packages, artifact, target, device and outstanding owner gates
must be attached to each future rollout record; a green TEST job is not that record.

### Retained 0.1.1 TEST baseline, 2026-12-26

macOS arm64, Node 26.15.1, pnpm 11.29.1, implementation retained in commit
[`99e6da8c7fe1266df4c0d035ff512aaa9b7f6978`](https://github.com/agent-teams-ai/agent-teams-frontend/commit/99e6da8c7fe1266df4c0d035ff512aaa9b7f6978):

- Frozen dependencies resolve to the released `0.1.1` UI pair and Electron shell
  `0.2.1`. Lock SHA-256 is
  `93f67db9a87376fc2d8e1690c3f95dd46a482dfb5ce7f71eea7e6a6c31edeef0`.
- `pnpm check` passes source/declaration checks at the declared boundaries and
  all eight lifecycle, outcome and target regression tests.
- `pnpm web` and `pnpm test:web` pass nine scenarios in each of Chromium
  161.0.8219.4, Firefox 162.0.1 and WebKit 27.2, with no page errors.
- `pnpm test:desktop` passes four policy scenarios on Electron 45.8.2: local-only,
  approved A/refused third, A closed before confirmed B, and unavailable B with
  no fallback. No Node version or `require` is exposed by the renderer. Expo's
  browser `process` shim is not evidence of Node integration.
- `pnpm native` exports iOS and Android Hermes bundles. Final bundle identifiers
  are `entry-d772f30ab72424060a0aee7419718a35.hbc` and
  `entry-3689d29fe8ef1cf014734790958703d8.hbc`. No device or signed package ran.
- `pnpm docs:check` validates all ten registered documents. It establishes no
  production SDK, service authorization, platform admission or deployment.

The browser run exposed cached routes remaining mounted. The final integration
uses Expo Router's focus cleanup, rather than assuming a route unmount. The
Electron startup uses an async start function; awaiting `app.whenReady()` at the
ESM entry's top level stalled startup and was corrected before the policy run.
These are TEST integration corrections, not changes to the shared UI packages.


### 0.2.0 TEST migration, 2026-12-26

The delta from the retained `99e6da8` baseline upgrades both exact UI pins to
`0.2.0` from npm and adds the explicit `agent-teams-workspace-pilot-test` CSS
owner key required by the new styles API. The existing safe-area peer remains
`5.11.1`; Electron shell remains `0.2.1`. No TEST session or target policy changes.
UI Foundation source is
[`9cd9d3fd56d3dba35b9aed167d94f15c5f51667f`](https://github.com/agent-teams-ai/ui-foundation/commit/9cd9d3fd56d3dba35b9aed167d94f15c5f51667f), published by
[run 51973075157](https://github.com/agent-teams-ai/ui-foundation/actions/runs/51973075157).

On the same macOS arm64, Node 26.15.1 and pnpm 11.29.1 profile:

- The final frozen strict-peer installation passes with only the exact `0.2.0`
  UI pair admitted by the release-age exceptions. The temporary `0.1.1`
  exceptions used to refresh the previous lock are absent. Lock SHA-256 is
  `8b34e8a6e13c8dfbcb4bc37406e3a680715fbb360f8fd1b6e2f8e123bdb91e91`.
- Both npm SHA-512 integrities match the retained main-build archives and the
  consumer lock. All 12 theme and 52 Tamagui package files in the actual
  installation match those archives byte for byte.
- `pnpm check` passes all eight regression tests and the portable, renderer and
  desktop typing boundaries. Web export and the same nine browser scenarios
  pass in Chromium, Firefox and WebKit without page errors. The four Electron
  target-policy scenarios pass on 45.8.2.
- `pnpm native` exports both Hermes bundles, iOS
  `entry-891ca05230889bb99c99efb7e2f8fc3b.hbc` and Android
  `entry-a107fc394e4724763f50063a30abcee7.hbc`. No emulator or physical device ran.
- A private unsigned macOS arm64 `.app` was assembled in isolated scratch using
  the existing `@electron/packager@20.3.1` CLI. Cold launch verifies
  `app.isPackaged`, an isolated TEST profile, Workspace readiness, a reversible
  fixture title edit and a second cold launch that clears a process-local draft.
  Both processes close normally without page errors. The packaged `app.asar`
  SHA-256 is `eea6ff6035ca8e350b7a775f5b6e31a70ddef25f029092210a93c5fc4aab706d`.
  No signing, notarization or installed release support is claimed.

Reproduce the consumer checks from `experiments/workspace-pilot` using the
[README commands](../../experiments/workspace-pilot/README.md). Run
`node tests/artifacts.ts` afterwards to retain bundle and lock digests alongside
browser and desktop witnesses in ignored `.qualification/`. The
[Workspace pilot TEST workflow](../../.github/workflows/workspace-pilot.yml)
runs the same consumer checks and uploads `workspace-pilot-test-evidence`;
its Linux run does not reproduce the local macOS `.app` observation above.
This is an updated TEST consumer, not a real Workspace API integration. All
pending owner and production gates above remain open.
