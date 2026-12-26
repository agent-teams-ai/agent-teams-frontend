import { Stack } from "expo-router";
import { TamaguiProvider } from "tamagui";
import { Runtime } from "../src/Runtime/Runtime";
import { config } from "../src/ui";
import { stylesInstalled } from "../src/styles";

export default function Layout() {
  return <TamaguiProvider config={config} defaultTheme="light" disableInjectCSS={stylesInstalled}>
    <Runtime><Stack screenOptions={{ headerShown: false }} /></Runtime>
  </TamaguiProvider>;
}
