import { installThemeStyles } from "@agent-teams/ui-tamagui/styles";
import { config } from "./ui";
export const stylesInstalled = installThemeStyles(() => config.getCSS());
