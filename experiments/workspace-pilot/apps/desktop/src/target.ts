export interface StartupTarget { readonly origin: string | undefined; readonly connectSrc: readonly string[] }
/** Main-process startup input, never a renderer message. No credentials are accepted here. */
export function selectStartupTarget(arguments_: readonly string[]): StartupTarget {
  const options = new Map<string, string>();
  for (const argument of arguments_) {
    const match = /^--(target|confirm-target)=(.+)$/u.exec(argument);
    if (!match || options.has(match[1]!)) throw new Error("PILOT_TARGET_OPTIONS_INVALID");
    options.set(match[1]!, match[2]!);
  }
  const requested = options.get("target") ?? "local-only";
  if (requested === "local-only") {
    if (options.has("confirm-target")) throw new Error("PILOT_TARGET_CONFIRMATION_INVALID");
    return Object.freeze({ origin: undefined, connectSrc: Object.freeze([]) });
  }
  if (requested !== options.get("confirm-target")) throw new Error("PILOT_TARGET_CONFIRMATION_REQUIRED");
  if (!URL.canParse(requested)) throw new Error("PILOT_TARGET_ORIGIN_INVALID");
  const url = new URL(requested);
  if (url.origin !== requested || url.username || url.password
    || !/^(?:https:\/\/[a-z0-9.-]+(?::\d+)?|http:\/\/127\.0\.0\.1:\d+)$/u.test(requested)) {
    throw new Error("PILOT_TARGET_ORIGIN_INVALID");
  }
  return Object.freeze({ origin: requested,
    connectSrc: Object.freeze([requested, requested.replace(/^http/u, "ws")]) });
}
