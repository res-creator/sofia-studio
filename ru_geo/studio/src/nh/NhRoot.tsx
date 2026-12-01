import { Composition } from "remotion";
import { fontsReady } from "../lib/fonts";
import { NH_CHAPTERS } from "./chapters";
import { KitTest } from "./KitTest";

fontsReady;
const common = { fps: 30, width: 1920, height: 1080 } as const;

// Per chapter: one edit composition (rendered) + one composition per shot (look-dev / stills: id "NH<shot id>-<name>", e.g. NH0-03-tree).
// NH-Kit: look-dev board of the episode kit (tree, ladder, estate path, map, tags, icons) — never rendered into the film.
export const NhRoot: React.FC = () => (
  <>
    {NH_CHAPTERS.map((c) => <Composition key={c.id} id={c.id} component={c.component} durationInFrames={c.total} {...common} />)}
    {NH_CHAPTERS.flatMap((c) => c.shots.map((s) => c.scenes[s.name] && (
      <Composition key={`${c.slug}-${s.id}`} id={`NH${s.id.replace(".", "-")}-${s.name}`} component={c.scenes[s.name]} durationInFrames={s.to - s.from} {...common} />
    )))}
    <Composition id="NH-Kit" component={KitTest} durationInFrames={150} {...common} />
  </>
);
