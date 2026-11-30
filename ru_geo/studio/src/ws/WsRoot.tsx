import { Composition } from "remotion";
import { fontsReady } from "../lib/fonts";
import { WS_CHAPTERS } from "./chapters";
import { KitTest } from "../lib/ws/KitTest";

fontsReady;
const common = { fps: 30, width: 1920, height: 1080 } as const;

// Per chapter: one edit composition (rendered) + one composition per shot (look-dev / stills: id "WS<shot id>-<name>").
export const WsRoot: React.FC = () => (
  <>
    {WS_CHAPTERS.map((c) => <Composition key={c.id} id={c.id} component={c.component} durationInFrames={c.total} {...common} />)}
    {WS_CHAPTERS.flatMap((c) => c.shots.map((s) => c.scenes[s.name] && (
      <Composition key={`${c.slug}-${s.id}`} id={`WS${s.id.replace(".", "-")}-${s.name}`} component={c.scenes[s.name]} durationInFrames={s.to - s.from} {...common} />
    )))}
    <Composition id="WS-KitTest" component={KitTest} durationInFrames={120} {...common} />
  </>
);
