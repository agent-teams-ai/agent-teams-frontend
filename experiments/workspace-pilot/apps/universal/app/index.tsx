import { Link } from "expo-router";
import { Text, YStack } from "tamagui";
export default function Entry() {
  return <YStack padding={24} gap={20} backgroundColor="surface" flex={1}>
    <Text color="text" fontSize={24}>Workspace pilot TEST</Text>
    <Text color="text">Controlled data only. No account or production API is connected.</Text>
    <Link href="/workspace">Open isolated workspace</Link>
  </YStack>;
}
