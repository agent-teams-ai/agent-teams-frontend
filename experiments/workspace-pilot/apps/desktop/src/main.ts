import path from "node:path";
import { mkdirSync } from "node:fs";
import { app, dialog } from "electron";
import { createAppWindow, registerAppScheme, serveApp } from "@agent-teams/electron-shell";
import { selectStartupTarget } from "./target.js";

// Separate TEST custody, selected before Electron creates its first session.
app.setName("Agent Teams Workspace Pilot TEST");
const profile = process.env.PILOT_TEST_PROFILE_ROOT ?? path.join(app.getPath("appData"), "agent-teams-workspace-pilot-test");
if (!path.isAbsolute(profile)) throw new Error("PILOT_TEST_PROFILE_INVALID");
mkdirSync(path.join(profile, "session"), { recursive: true });
app.setPath("userData", profile);
app.setPath("sessionData", path.join(profile, "session"));
const target = selectStartupTarget(process.argv.filter(value => /^--(?:target|confirm-target)=/u.test(value)));
registerAppScheme();
async function start(): Promise<void> {
await app.whenReady();
// The startup policy is immutable. Changing target requires closing all old windows and
// a confirmed fresh process; this TEST host has no renderer IPC capable of widening it.
serveApp({ root: path.resolve(import.meta.dirname, "../../universal/dist/web"), connectSrc: target.connectSrc });
try {
  const window = await createAppWindow({ title: `Workspace pilot TEST: ${target.origin ?? "local-only"}` });
  if (!window) app.quit();
} catch {
  dialog.showErrorBox("Workspace pilot TEST", "The local UI could not start. No fallback target was selected.");
  app.exit(1);
}
}
void start().catch(() => app.exit(1));
app.on("window-all-closed", () => app.quit());
