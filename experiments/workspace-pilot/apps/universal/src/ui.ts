import { createUiConfig } from "@agent-teams/ui-tamagui/config";
import { checkContrast, createTheme } from "@agent-teams/ui-theme";
import { createTamagui } from "tamagui";

const light = createTheme({ surface: "#f4f8fc", panel: "#ffffff", text: "#142538",
  muted: "#4b5f75", accent: "#0754a5", onAccent: "#ffffff", border: "#cbd9e7",
  controlBorder: "#788a9e", focus: "#0754a5", danger: "#ae2537" });
if (checkContrast(light).length) throw new Error("Pilot palette contrast failed");
const base = createUiConfig({ themes: { light } });
export const config = createTamagui({ ...base, settings: { ...base.settings, onlyAllowShorthands: false } });
type Config = typeof config;
declare module "tamagui" { interface TamaguiCustomConfig extends Config {} }
