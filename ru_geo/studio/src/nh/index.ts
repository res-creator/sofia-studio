// Separate Remotion entry for «Наследников нет. Кому достанутся квартира и кот?» (nh): registers only nh chapters, so this episode
// never touches the shared src/Root.tsx. Bundle with tools/nh/bundle_nh_lowdisk.mjs.
import { registerRoot } from "remotion";
import { NhRoot } from "./NhRoot";
registerRoot(NhRoot);
