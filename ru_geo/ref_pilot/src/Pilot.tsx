import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { SHOTS, shot } from "./timeline";
import { SCENES } from "./scenes";
import { PixelFilter, WhiteFlash } from "./lib/Transitions";

/**
 * The cold-open edit. Every shot is a scene component in its own <Sequence>; cuts are hard (П0) except:
 *  - П1 pixel-mosaic at 0.07 → 0.08 (graphics → real footage), 0.25 s around the cut,
 *  - П2 white flash at 0.13 → 0.14 (the rope snaps → title).
 */
export const Pilot: React.FC = () => {
  const f = useCurrentFrame();
  const cut1 = shot("0.08").from; // 288
  const cut2 = shot("0.14").from; // 624
  const half = 4;
  const px = f >= cut1 - half && f < cut1 + half + 1
    ? 1 + 56 * Math.pow(1 - Math.abs(f - cut1 + 0.5) / (half + 0.5), 1.5) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <PixelFilter id="p1" block={px} />
      <AbsoluteFill style={{ filter: px > 1.5 ? "url(#p1)" : undefined }}>
        {SHOTS.map((s) => {
          const C = SCENES[s.name];
          return C ? <Sequence key={s.id} from={s.from} durationInFrames={s.to - s.from} name={`${s.id} ${s.name}`}><C /></Sequence> : null;
        })}
      </AbsoluteFill>
      <WhiteFlash at={cut2 - 1} hold={2} decay={7} />
    </AbsoluteFill>
  );
};
