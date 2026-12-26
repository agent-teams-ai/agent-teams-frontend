import { createContext, useContext, useState, type ReactNode } from "react";
import { createTestOwner } from "../../../../src/test-owner.ts";
import type { Draft } from "../../../../src/session.ts";

function createRuntime() {
  let id = 0;
  return { owner: createTestOwner(), drafts: new Map<string, Draft>(), nextId: () => `pilot-test-${++id}` };
}
const Context = createContext<ReturnType<typeof createRuntime> | undefined>(undefined);
export function Runtime({ children }: { readonly children: ReactNode }) {
  const [runtime] = useState(createRuntime);
  return <Context.Provider value={runtime}>{children}</Context.Provider>;
}
export function useRuntime() {
  const runtime = useContext(Context);
  if (!runtime) throw new Error("Pilot runtime is missing");
  return runtime;
}
