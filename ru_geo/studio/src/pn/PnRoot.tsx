import { Composition } from "remotion";
import { fontsReady } from "../lib/fonts";
import { PN_CHAPTERS } from "./chapters";
import { KitTest } from "./KitTest";
import { EarthTest } from "./EarthTest";

fontsReady;
const common = { fps: 30, width: 1920, height: 1080 } as const;

// Per chapter: one edit composition (rendered) + one composition per shot (look-dev / stills: id "PN<shot id>-<name>", e.g. PN0-03-freeze).
// PN-Kit: look-dev board of the episode kit (night map, stop clock, city clocks, dots, icons) — never rendered into the film.
export const PnRoot: React.FC = () => (
  <>
    {PN_CHAPTERS.map((c) => <Composition key={c.id} id={c.id} component={c.component} durationInFrames={c.total} {...common} />)}
    {PN_CHAPTERS.flatMap((c) => c.shots.map((s) => c.scenes[s.name] && (
      <Composition key={`${c.slug}-${s.id}`} id={`PN${s.id.replace(".", "-")}-${s.name}`} component={c.scenes[s.name]} durationInFrames={s.to - s.from} {...common} />
    )))}
    <Composition id="PN-EarthTest" component={EarthTest} durationInFrames={120} {...common} />
    <Composition id="PN-Kit" component={KitTest} durationInFrames={150} {...common} />
  </>
);
