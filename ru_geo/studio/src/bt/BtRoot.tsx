import { Composition } from "remotion";
import { fontsReady } from "../lib/fonts";
import { BT_CHAPTERS } from "./chapters";

fontsReady;
const common = { fps: 30, width: 1920, height: 1080 } as const;

// Per chapter: one edit composition (rendered) + one composition per shot (look-dev / stills: id "BT<shot id>-<name>", e.g. BT0-02-invoice).
export const BtRoot: React.FC = () => (
  <>
    {BT_CHAPTERS.map((c) => <Composition key={c.id} id={c.id} component={c.component} durationInFrames={c.total} {...common} />)}
    {BT_CHAPTERS.flatMap((c) => c.shots.map((s) => c.scenes[s.name] && (
      <Composition key={`${c.slug}-${s.id}`} id={`BT${s.id.replace(".", "-")}-${s.name}`} component={c.scenes[s.name]} durationInFrames={s.to - s.from} {...common} />
    )))}
  </>
);
