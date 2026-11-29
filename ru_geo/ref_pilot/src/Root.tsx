import { Composition } from "remotion";
import { fontsReady } from "./lib/fonts";
import { SHOTS, TOTAL } from "./timeline";
import { SCENES } from "./scenes";
import { Pilot } from "./Pilot";
import { TestRope } from "./scenes/TestRope";

fontsReady;
const common = { fps: 30, width: 1920, height: 1080 } as const;
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Pilot" component={Pilot} durationInFrames={TOTAL} {...common} />
    {SHOTS.map((s) => SCENES[s.name] && (
      <Composition key={s.id} id={`S${s.id.replace(".", "-")}-${s.name}`} component={SCENES[s.name]} durationInFrames={s.to - s.from} {...common} />
    ))}
    <Composition id="TestRope" component={TestRope} durationInFrames={60} {...common} />
  </>
);
