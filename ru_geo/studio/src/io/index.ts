// Separate Remotion entry for «Интернет выключили на сутки. Что сломается первым?» (io): registers only io chapters, so this episode
// never touches the shared src/Root.tsx. Bundle with tools/io/bundle_io_lowdisk.mjs.
import { registerRoot } from "remotion";
import { IoRoot } from "./IoRoot";
registerRoot(IoRoot);
