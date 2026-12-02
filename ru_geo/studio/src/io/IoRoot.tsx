import { Composition } from "remotion";
import { fontsReady } from "../lib/fonts";
import { IO_CHAPTERS } from "./chapters";
import { KitTest } from "./KitTest";

fontsReady;
const common = { fps: 30, width: 1920, height: 1080 } as const;

// Per chapter: one edit composition (rendered) + one composition per shot (look-dev / stills: id "IO<shot id>-<name>", e.g. IO0-03-wallet).
// IO-Kit: look-dev board of the episode kit (phone, terminal, links, icons, HUD) — never rendered into the film.
export const IoRoot: React.FC = () => (
  <>
    {IO_CHAPTERS.map((c) => <Composition key={c.id} id={c.id} component={c.component} durationInFrames={c.total} {...common} />)}
    {IO_CHAPTERS.flatMap((c) => c.shots.map((s) => c.scenes[s.name] && (
      <Composition key={`${c.slug}-${s.id}`} id={`IO${s.id.replace(".", "-")}-${s.name}`} component={c.scenes[s.name]} durationInFrames={s.to - s.from} {...common} />
    )))}
    <Composition id="IO-Kit" component={KitTest} durationInFrames={150} {...common} />
  </>
);
