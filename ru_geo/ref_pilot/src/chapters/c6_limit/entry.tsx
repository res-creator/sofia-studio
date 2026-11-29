// Stand-alone Remotion entry for chapter 6 only (agent D): look-dev stills and the chapter render keep working
// even while other chapters in the shared registry are mid-edit. Same compositions/ids as src/Root.tsx.
import { Composition, registerRoot } from "remotion";
import { fontsReady } from "../../lib/fonts";
import { chapter } from "./index";

fontsReady;
const common = { fps: 30, width: 1920, height: 1080 } as const;
const C6Root: React.FC = () => (
  <>
    <Composition id={chapter.id} component={chapter.component} durationInFrames={chapter.total} {...common} />
    {chapter.shots.map((s) => chapter.scenes[s.name] && (
      <Composition key={s.id} id={`S${s.id.replace(".", "-")}-${s.name}`} component={chapter.scenes[s.name]} durationInFrames={s.to - s.from} {...common} />
    ))}
  </>
);
registerRoot(C6Root);
