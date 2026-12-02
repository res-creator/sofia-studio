import { Composition } from "remotion";
import { fontsReady } from "../lib/fonts";
import { CL_CHAPTERS } from "./chapters";
import { KitTest } from "./KitTest";

fontsReady;
const common = { fps: 30, width: 1920, height: 1080 } as const;

// Per chapter: one edit composition (rendered) + one composition per shot (look-dev / stills: id "CL<shot id>-<name>", e.g. CL0-01-till).
// CL-Kit: look-dev board of the episode kit (terminal, ATM, card, banknotes, receipt, calculator, signs, HUD) — never rendered into the film.
export const ClRoot: React.FC = () => (
  <>
    {CL_CHAPTERS.map((c) => <Composition key={c.id} id={c.id} component={c.component} durationInFrames={c.total} {...common} />)}
    {CL_CHAPTERS.flatMap((c) => c.shots.map((s) => c.scenes[s.name] && (
      <Composition key={`${c.slug}-${s.id}`} id={`CL${s.id.replace(".", "-")}-${s.name}`} component={c.scenes[s.name]} durationInFrames={s.to - s.from} {...common} />
    )))}
    <Composition id="CL-Kit" component={KitTest} durationInFrames={150} {...common} />
  </>
);
