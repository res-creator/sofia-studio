import { AbsoluteFill, Sequence } from "remotion";
import { SHOTS } from "./timeline";
import { SCENES } from "./scenes";

export const Pilot: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map((s) => {
      const C = SCENES[s.name];
      return C ? <Sequence key={s.id} from={s.from} durationInFrames={s.to - s.from} name={`${s.id} ${s.name}`}><C /></Sequence> : null;
    })}
  </AbsoluteFill>
);
