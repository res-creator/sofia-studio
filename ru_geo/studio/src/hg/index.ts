// Separate Remotion entry for «Что если бы к врачу вас водил наёмный «внук»?» (hg): registers only hg chapters, so this episode
// never touches the shared src/Root.tsx / src/chapters/index.ts of becoming_dad. Bundle with tools/hg/bundle_hg.mjs.
import { registerRoot } from "remotion";
import { HgRoot } from "./HgRoot";
registerRoot(HgRoot);
