// Separate Remotion entry for «Что если бы вы платили налог за то, что дышите?» (bt): registers only bt chapters, so this episode
// never touches the shared src/Root.tsx. Bundle with tools/bt/bundle_bt_lowdisk.mjs.
import { registerRoot } from "remotion";
import { BtRoot } from "./BtRoot";
registerRoot(BtRoot);
