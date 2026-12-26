# Workspace pilot TEST

An isolated application, with one Expo UI for web, iOS and Android and a small
Electron Host. It uses released UI Foundation packages. Its data, identities,
title writes and operation receipts are controlled TEST fixtures, not a backend
or authentication implementation. The exact UI pair is `ui-theme@0.2.0` and
`ui-tamagui@0.2.0`, with the existing safe-area peer `5.11.1` and Electron shell
`0.2.1`. The web Host installs theme CSS under its explicit
`agent-teams-workspace-pilot-test` owner key. See the [owner integration gates](../../docs/research/workspace-pilot-and-owner-integration-gates.md).

```sh
pnpm install --frozen-lockfile --prefer-offline --ignore-scripts --config.engine-strict=true --strict-peer-dependencies
pnpm check
pnpm web
pnpm exec playwright install chromium firefox webkit
pnpm test:web
pnpm native
pnpm --dir apps/desktop exec install-electron
pnpm test:desktop
```

`pnpm check` includes retained callbacks after close, A -> B -> A with a held
write, one original operation after response loss, conflict, an explicitly
reversed title edit, manual offline recovery, revocation and remount. The UI
starts only when its route is focused and closes its session on blur or native
background. The root Host owns the fixture and nonpersistent partitioned drafts.
No data is read before entering the Workspace route.

The web check cold-loads `/workspace`, navigates through the unchanged entry,
checks independent tabs, switches fixture selections, reverses an edit and
recovers its original operation after a lost response. The desktop check opens
the local export, allows only its confirmed startup target, refuses a third
server, closes A's window before restarting for B and refuses fallback when B
is unavailable. Evidence is written under `.qualification/`.

For a manual desktop startup use `pnpm --dir apps/desktop start`. It defaults to
local-only. A confirmed TEST destination is selected before the first window:

```sh
pnpm --dir apps/desktop start -- --target=https://test.example --confirm-target=https://test.example
```

This command only sets connection policy; it does not authenticate to that
destination or select a production data adapter. No renderer message can change
the policy. Close the process and explicitly confirm a new startup target to
change it. Drafts and the TEST owner are in-memory for one application instance;
a process restart intentionally clears them. The test runner uses a disposable
profile. Manual runs use the separate `agent-teams-workspace-pilot-test` profile.

The portable code and desktop Host use full declaration checking. The Expo app
retains its SDK's `skipLibCheck` setting and strict source checking. Native
exports are not device qualification, and the development Electron run is not
an installed/signed package. The experiment is private and unreleased. Remove
its entry/workflow to roll it back; no production data migration is introduced.
