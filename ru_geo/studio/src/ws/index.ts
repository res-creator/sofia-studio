// Separate Remotion entry for «Что если бы солнце зимой вставало в 10 утра?» (ws): registers only ws chapters, so this episode never
// touches the shared src/Root.tsx / src/chapters/index.ts. Bundle with tools/ws/bundle_ws.mjs.
import { registerRoot } from "remotion";
import { WsRoot } from "./WsRoot";
registerRoot(WsRoot);
