import { useCallback, useRef, useState } from "react";
import { AppState } from "react-native";
import { Link, useFocusEffect } from "expo-router";
import { Button, TextField } from "@agent-teams/ui-tamagui";
import { ScrollView, Text, XStack, YStack } from "tamagui";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createSession, type Session, type View } from "../../../../src/session.ts";
import { useRuntime } from "../Runtime/Runtime";

const initial: View = { phase: "loading", title: "", workspace: undefined };
export function Workspace() {
  const runtime = useRuntime(), insets = useSafeAreaInsets();
  const [target, setTarget] = useState("A");
  const [view, setView] = useState(initial);
  const [session, setSession] = useState<Session>();
  const current = useRef<Session | undefined>(undefined);
  useFocusEffect(useCallback(() => {
    let unsubscribe = () => {};
    function start() {
      unsubscribe(); current.current?.close();
      const binding = { profileId: "test", targetId: target, targetIncarnation: "one",
        authorityRealm: "TEST", principalId: "test-alice", tenantId: "test-tenant", projectId: target === "empty" ? "empty" : "test-project" };
      const next = createSession(binding, runtime.owner.api(binding), runtime.drafts, runtime.nextId);
      current.current = next; setSession(next); setView(next.getSnapshot());
      unsubscribe = next.subscribe(() => setView(next.getSnapshot()));
      void next.load();
    }
    start();
    const lifecycle = AppState.addEventListener("change", state => {
      if (state === "active") start();
      else current.current?.close();
    });
    return () => { lifecycle.remove(); unsubscribe(); current.current?.close(); current.current = undefined; };
  }, [target, runtime]));
  const select = (next: string) => { current.current?.close(); setTarget(next); };
  const pending = view.phase === "saving";
  return <YStack flex={1} backgroundColor="surface" paddingTop={insets.top}>
    <ScrollView automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled">
      <YStack maxWidth={860} width="100%" alignSelf="center" padding={24} paddingBottom={32 + insets.bottom} gap={16}>
        <Text color="text" fontSize={24}>Workspace pilot TEST</Text>
        <Text color="text">Fixture target {target}. No production account or backend.</Text>
        <Link href="/">Return to previous entry</Link>
        <XStack gap={8} flexWrap="wrap">
          <Button label="Target A" onPress={() => select("A")} size="lg" />
          <Button label="Target B" onPress={() => select("B")} size="lg" />
          <Button label="Empty workspace" onPress={() => select("empty")} size="lg" />
        </XStack>
        <Text color="text" testID="phase" accessibilityLiveRegion="polite">{view.phase}</Text>
        <Text color="text" testID="saved-title">{view.workspace?.title ?? "No protected projection"}</Text>
        <TextField label="Workspace title TEST" value={view.title} onChange={title => session?.edit(title)}
          readOnly={view.phase !== "ready"} onSubmit={() => void session?.save()} size="lg" />
        <XStack gap={8} flexWrap="wrap">
          <Button label="Save TEST edit" onPress={() => void session?.save()} pending={pending} disabled={view.phase !== "ready" && !pending} size="lg" />
          <Button label="Discard draft" onPress={() => session?.discard()} disabled={view.phase !== "ready"} size="lg" />
          <Button label="Read current owner" onPress={() => void session?.load()} disabled={pending || view.phase === "unknown" || view.phase === "closed"} size="lg" />
          <Button label="Reconcile original operation" onPress={() => void session?.reconcile()} disabled={view.phase !== "unknown"} size="lg" />
        </XStack>
        <Text color="text">A conflict keeps the draft. Read the current owner before an explicit save. An unknown write is never replayed.</Text>
        <XStack gap={8} flexWrap="wrap">
          <Button label="TEST lose next reply" onPress={() => runtime.owner.loseNextReply()} />
          <Button label="TEST offline" onPress={() => { runtime.owner.unavailable(true); void session?.load(); }} />
          <Button label="TEST online" onPress={() => runtime.owner.unavailable(false)} />
          <Button label="TEST revoke" onPress={() => { runtime.owner.revoke(); current.current?.close(); }} />
        </XStack>
      </YStack>
    </ScrollView>
  </YStack>;
}
