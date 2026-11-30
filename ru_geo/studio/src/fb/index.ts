// Separate Remotion entry for «Что если вы видите чужую дружбу лучше, чем свою?» (fb): registers only fb chapters, so this episode
// never touches the shared src/Root.tsx. Bundle with tools/fb/bundle_fb_lowdisk.mjs.
import { registerRoot } from "remotion";
import { FbRoot } from "./FbRoot";
registerRoot(FbRoot);
