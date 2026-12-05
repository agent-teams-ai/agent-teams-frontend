---
id: research.agent-ui-protocols-and-plugins
type: study
status: proposed
owner: "frontend/maintainers"
summary: Distinguish headless widgets, A2UI, AG-UI, OpenUI, WebMCP and cross-framework plugins; identify bounded evaluation without adopting a new agent protocol.
---

# Agent-generated UI, transports and cross-framework plugin presentation

**Reviewed:** 2026-12-03. **Status:** comparative research, not an adopted protocol, plugin SDK, host renderer, trust profile or backend event contract. Read [UI primitives comparison](headless-ui-library-comparison.md) for Zag/Ark/Radix/Base/React Aria/UI SDK.

## These technologies solve different problems

| Technology | What it does | What it explicitly **does not** solve |
| --- | --- | --- |
| **Zag.js / Ark UI, Radix, Base UI, React Aria** | Implement interaction widgets: focus, keys, selection, dialogs, accessible parts | They do not define agent transport, agent-generated screens or plugin permissions. |
| **Vercel UI SDK** | Implements composable headless UI behaviors and framework adapters, plus agent-facing discovery/actions | Its agent bridge is not a general host-plugin protocol or backend authorization. |
| **A2UI 1.0** | Defines JSON message/surface, data and component/catalog descriptions that an agent can stream to a compatible renderer | The host must implement approved components and actions; A2UI does not supply our design system, sandbox or backend authority. |
| **AG-UI 1.0** | Standard event interaction stream between agent backend and app (run lifecycle, text, tools, state, activity, subagents) | AG-UI does not choose widget library or require A2UI to be useful. |
| **OpenUI / OpenUI Lang** | Alternative generative UI description language, parsers, renderers and toolchain | Its A2UI-related profile is **not** a drop-in replacement for standard JSON-component A2UI messages. |
| **WebMCP** | Browser-page-defined tools that agents can discover/invoke in supported browser sessions | Not an A2UI renderer, AG-UI event transport or safe permission bypass; browser implementation is in early preview. |
| **A2A / MCP** | Agent-to-agent interoperability / model tools and data | Neither is the accessible component implementation or product UI by itself. |

Official specifications: [A2UI 1.0](https://github.com/a2ui-project/a2ui/blob/main/specification/v1_0/docs/a2ui_protocol.md), [AG-UI 1.0](https://github.com/ag-ui-protocol/ag-ui), [AG-UI event families](https://github.com/ag-ui-protocol/ag-ui/blob/main/docs/concepts/events.mdx), [OpenUI](https://github.com/thesysdev/openui), [WebMCP early preview](https://developer.chrome.com/docs/modern-web-guidance/guides/webmcp/webmcp), [A2A](https://github.com/a2aproject/A2A) and [MCP](https://github.com/modelcontextprotocol/modelcontextprotocol).

## Example: team-building assistant in Agent Teams

1. An agent proposes a three-member team with models, roles and tasks, **without creating it**.
2. Optional **A2UI** messages describe a card/form/preview using a catalog that the Frontend explicitly supports. The renderer maps catalog identities to our own qualified controls, perhaps Ark UI-based.
3. **AG-UI**, if adopted by the owning agent-event boundary, can transport those messages together with run progress, tool results and human-in-the-loop events. A2UI can alternatively use an A2A/MCP binding or an existing transport; **AG-UI is not required**.
4. The human reviews and confirms. The Frontend sends a typed, authorized command through the **existing owner SDK**; the relevant backend performs authority/idempotency checks. The UI protocol never creates permission.
5. Frontend renders the authoritative outcome; if capability or catalog revision is unavailable, show an explicit unsupported/error state rather than silently omitting the confirmation.

The **same** semantic action can be available in a conventional screen, chat UI and plugin host without copying the backend workflow or treating a model-generated action as trusted.

## OpenUI is useful, but its A2UI integration is not standard wire interchange

[OpenUI's own A2UI documentation](https://github.com/thesysdev/openui/blob/main/docs/content/docs/api-reference/a2ui.mdx) says `@openuidev/a2ui` preserves A2UI 1.0 surface/action/data envelopes but sends **OpenUI Lang statements** where the standard expects **JSON component objects**. An ordinary A2UI renderer therefore cannot consume these messages unchanged. The OpenUI core client can be framework-neutral and there are renderer integrations for several frameworks, but those facts do **not** establish canonical A2UI wire compatibility.

**Initial preference for interoperability:** use standard A2UI catalog messages if a product E2E shows they meet the requirement; examine OpenUI for possible token/streaming/agent-DX gains **through an explicit conversion/negotiation boundary** only if worth its cost. Vendor-reported token savings in [OpenUI's README](https://github.com/thesysdev/openui) are not a controlled independent result for our agents.

## Plugins: avoid confusing UI portability with trust or ABI stability

Follow the existing [LMU headless-plugin and UI study](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/architecture/headless-plugins-and-ui.md) and the [frontend ownership plan](../architecture/vision.md). The host must not invent a new module loader, capability manager or privileged IPC path.

- **Official author path:** one strongly supported TypeScript/React SDK/template initially; shared public **semantic capability/actions** independent of React. No obligation to maintain five first-party plugin templates.
- **Headless contributions:** reusable non-UI capability packages, tested in independently wired Hosts; UI remains host-owned when no custom view is required.
- **Declarative panels:** an explicitly negotiated, allowlisted catalog (possibly A2UI) for typical forms, cards, choices and confirmations; no arbitrary code execution from an agent/manifest.
- **Trusted custom web components:** optional framework-specific native slots or Web Components in the **same trust realm**, only with explicit compatibility, lifecycle, focus/portal tests and allowed capabilities. Web Components provide a DOM integration format, **not a security sandbox**.
- **Untrusted custom HTML/CSS/JS:** separately qualified isolated origin/iframe/webview with a bounded message bridge and host-mediated grants; no ambient DOM/cookies/credentials/Node/Electron APIs or assumed network permissions. A plugin may ask for an operation, but the authoritative owner grants it.
- **Native/mobile:** semantic data/actions may travel, but each native renderer needs its own implementation and qualification; browser standards do not imply a native UI implementation.

Avoid installing multiple independent overlay/portal stacks in one document without proving safe coexistence; [Base UI two-copy report](https://github.com/mui/base-ui/issues/6211) illustrates why.

## WebMCP is optional and currently browser-bound

Chrome's [official WebMCP guide](https://developer.chrome.com/docs/modern-web-guidance/guides/webmcp/webmcp) calls it **Early Preview** requiring a Chromium flag; it exposes client-side tools, not server-side MCP transports or a generic permissions grant. Future use should be an adapter over the *same* small semantic command/authority owner. Do not make the availability of a browser experiment a dependency of the desktop/mobile product or presume agent-visible actions are safe.

## Proposed, minimal E2E experiment

Use exactly **one** no-side-effect agent-generated team preview, without a new backend event source: (1) normal host-rendered preview, (2) strict A2UI Basic/custom catalog rendered through a chosen web adapter, and optionally (3) OpenUI profile with explicit format matching. Compare schema validation and catalog negotiation, malformed/unknown component rejection, actions denied before effect, out-of-order/duplicate event handling, streaming partial updates, interruption/restart, keyboard/screen-reader result, resource cleanup and TypeScript 7 strict checks. Separately evaluate whether AG-UI maps *existing* run/message/state semantics without inventing new owners or duplicate event streams.

**Rough incremental handwritten TypeScript/TSX, not measured:** 300–700 LOC for an A2UI client/renderer and command adapter, 300–650 for its negative tests/fixtures; 250–650 additional integration LOC plus 250–500 tests if AG-UI genuinely replaces a duplicative transport. An OpenUI comparator adds roughly 250–550 integration LOC and 200–400 fixture/test LOC. Excludes the backend, component kit, transport infrastructure, native shells, pack/release and sandbox qualification. These numbers are scope estimates, not accepted budgets.

**Qualitative option assessment (10 = high):** strict A2UI catalog approach: interoperability potential **9**, reliability expectation **7** pending host E2E, implementation complexity **5**, confidence **6**; OpenUI profile: expressive/streaming potential **9**, standard wire interoperability **3 without translation**, reliability expectation **6**, complexity **6**, confidence **6**; AG-UI event transport: interoperability potential **9**, reliability expectation **8** once mapped, integration complexity **5**, confidence **7**. These scores are estimates for the bounded preview only, **not** production certification.

**Critique pass 1:** A2UI's standard form may cost more tokens and constrain specialized interfaces; OpenUI can be useful where its measured gain outweighs conversion and vendor/profile coupling. Do not make broad schema claims from marketing alone.

**Critique pass 2:** a standard does not automatically improve error recovery, allowlists, action authorization, native performance or UX. Existing backend owner SDK/event semantics and user permissions remain authoritative; evidence must show no duplication, stale action or privilege escalation before adoption.

**Next decision:** first select the actual frontend/neutral UI slice under [Frontend research plan](frontend-plan.md) and [UI Foundation](https://github.com/agent-teams-ai/ui-foundation); treat A2UI/AG-UI/OpenUI as *optional, independent* follow-on experiments. Do not couple initial render-framework selection to adoption of any agent UI protocol.
