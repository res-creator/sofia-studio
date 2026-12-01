import { Composition } from "remotion";
import { fontsReady } from "../lib/fonts";
import { ND_CHAPTERS } from "./chapters";
import { KitTest } from "./KitTest";

fontsReady;
const common = { fps: 30, width: 1920, height: 1080 } as const;

// Per chapter: one edit composition (rendered) + one composition per shot (look-dev / stills: id "ND<shot id>-<name>", e.g. ND0-03-erase).
// ND-Kit: look-dev board of the episode kit (job ad, delete key, twins, dot grid, tags, icons) — never rendered into the film.
export const NdRoot: React.FC = () => (
  <>
    {ND_CHAPTERS.map((c) => <Composition key={c.id} id={c.id} component={c.component} durationInFrames={c.total} {...common} />)}
    {ND_CHAPTERS.flatMap((c) => c.shots.map((s) => c.scenes[s.name] && (
      <Composition key={`${c.slug}-${s.id}`} id={`ND${s.id.replace(".", "-")}-${s.name}`} component={c.scenes[s.name]} durationInFrames={s.to - s.from} {...common} />
    )))}
    <Composition id="ND-Kit" component={KitTest} durationInFrames={150} {...common} />
  </>
);
