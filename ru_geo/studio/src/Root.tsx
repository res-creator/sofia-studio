import { Composition } from "remotion";
import { fontsReady } from "./lib/fonts";
import { CHAPTERS } from "./chapters";
import { CardTest, CutoutTest, MicroTest, PbrTest } from "./lookdev/ToolTest";

fontsReady;
const common = { fps: 30, width: 1920, height: 1080 } as const;

// Per chapter: one edit composition (what gets rendered) + one composition per shot (look-dev, stills).
export const RemotionRoot: React.FC = () => (
  <>
    {CHAPTERS.map((c) => <Composition key={c.id} id={c.id} component={c.component} durationInFrames={c.total} {...common} />)}
    {CHAPTERS.flatMap((c) => c.shots.map((s) => c.scenes[s.name] && (
      <Composition key={`${c.slug}-${s.id}`} id={`S${s.id.replace(".", "-")}-${s.name}`} component={c.scenes[s.name]} durationInFrames={s.to - s.from} {...common} />
    )))}
    <Composition id="T-Micro" component={MicroTest} durationInFrames={90} {...common} />
    <Composition id="T-Pbr" component={PbrTest} durationInFrames={90} {...common} />
    <Composition id="T-Card" component={CardTest} durationInFrames={51} {...common} />
    <Composition id="T-Cutout" component={CutoutTest} durationInFrames={60} {...common} />
  </>
);
