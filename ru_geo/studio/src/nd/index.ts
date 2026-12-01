// Separate Remotion entry for «Требовать диплом перестали. А без диплома всё равно не берут» (nd): registers only nd chapters, so this episode
// never touches the shared src/Root.tsx. Bundle with tools/nd/bundle_nd_lowdisk.mjs.
import { registerRoot } from "remotion";
import { NdRoot } from "./NdRoot";
registerRoot(NdRoot);
