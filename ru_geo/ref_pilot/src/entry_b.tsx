// Agent B entry: registers only chapters 2 and 5 (so look-dev stills and renders don't depend on other agents' WIP code).
import { Composition, registerRoot } from "remotion";
import { fontsReady } from "./lib/fonts";
import { chapter as c2 } from "./chapters/c2_weight";
import { chapter as c5 } from "./chapters/c5_wright";

fontsReady;
const common = { fps: 30, width: 1920, height: 1080 } as const;
const CH = [c2, c5];
const Root: React.FC = () => (
  <>
    {CH.map((c) => <Composition key={c.id} id={c.id} component={c.component} durationInFrames={c.total} {...common} />)}
    {CH.flatMap((c) => c.shots.map((s) => c.scenes[s.name] && (
      <Composition key={`${c.slug}-${s.id}`} id={`S${s.id.replace(".", "-")}-${s.name}`} component={c.scenes[s.name]} durationInFrames={s.to - s.from} {...common} />
    )))}
  </>
);
registerRoot(Root);
