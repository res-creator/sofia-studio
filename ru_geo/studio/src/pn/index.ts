// Separate Remotion entry for «Мы остановили время. Где сейчас все 8 миллиардов людей?» (pn): registers only pn chapters, so this episode
// never touches the shared src/Root.tsx. Bundle with tools/pn/bundle_pn_lowdisk.mjs.
import { registerRoot } from "remotion";
import { PnRoot } from "./PnRoot";
registerRoot(PnRoot);
