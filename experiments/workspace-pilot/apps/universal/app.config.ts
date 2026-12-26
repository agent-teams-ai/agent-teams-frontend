import type { ExpoConfig } from "expo/config";
const config: ExpoConfig = {
  name: "Workspace pilot TEST", slug: "workspace-pilot-test", scheme: "workspace-pilot-test",
  userInterfaceStyle: "automatic", plugins: ["expo-router"],
  web: { bundler: "metro", output: "single" },
};
export default config;
