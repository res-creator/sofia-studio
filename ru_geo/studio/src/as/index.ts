// Separate Remotion entry for «Что если бы вместо стипендии вам платили нейросетью?» (as): registers only as chapters, so this episode
// never touches the shared src/Root.tsx. Bundle with tools/as/bundle_as_lowdisk.mjs.
import { registerRoot } from "remotion";
import { AsRoot } from "./AsRoot";
registerRoot(AsRoot);
