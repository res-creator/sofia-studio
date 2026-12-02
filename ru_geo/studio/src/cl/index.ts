// Separate Remotion entry for «Мир без наличных. Вы в минусе?» (cl): registers only cl chapters, so this episode never touches the shared
// src/Root.tsx. Bundle with tools/cl/bundle_cl_lowdisk.mjs.
import { registerRoot } from "remotion";
import { ClRoot } from "./ClRoot";
registerRoot(ClRoot);
