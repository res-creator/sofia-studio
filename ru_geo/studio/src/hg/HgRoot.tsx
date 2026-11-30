import { Composition } from "remotion";
import { fontsReady } from "../lib/fonts";
import { HG_CHAPTERS } from "./chapters";

fontsReady;
const common = { fps: 30, width: 1920, height: 1080 } as const;

// Per chapter: one edit composition (rendered) + one composition per shot (look-dev / stills: id "HG-<shot id>-<name>").
export const HgRoot: React.FC = () => (
  <>
    {HG_CHAPTERS.map((c) => <Composition key={c.id} id={c.id} component={c.component} durationInFrames={c.total} {...common} />)}
    {HG_CHAPTERS.flatMap((c) => c.shots.map((s) => c.scenes[s.name] && (
      <Composition key={`${c.slug}-${s.id}`} id={`HG${s.id.replace(".", "-")}-${s.name}`} component={c.scenes[s.name]} durationInFrames={s.to - s.from} {...common} />
    )))}
  </>
);
