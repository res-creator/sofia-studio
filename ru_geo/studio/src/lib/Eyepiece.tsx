import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ease } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/**
 * World-morph transition «микроскоп»: the outgoing world (a) is seen through a closing microscope eyepiece (circular
 * aperture, soft dark surround, lens ring with chromatic fringe), refocuses (blur) and becomes (b) inside the same circle,
 * then the aperture opens onto (b). Signature transition race → micro (and back with `reverse`).
 * Timeline (local frames): close at..at+dur*0.4, swap around at+dur*0.5 (cross-dissolve through defocus), open until at+dur.
 */
export const Eyepiece: React.FC<{ a: React.ReactNode; b: React.ReactNode; at: number; dur?: number; cx?: number; cy?: number; minR?: number; ring?: string }> = ({
  a, b, at, dur = 36, cx = 960, cy = 540, minR = 440, ring = "rgba(170,240,255,.9)",
}) => {
  const f = useCurrentFrame();
  const close = interpolate(f, [at, at + dur * 0.4], [0, 1], { ...clamp, easing: ease.inOut });
  const open = interpolate(f, [at + dur * 0.6, at + dur], [0, 1], { ...clamp, easing: ease.inOut });
  const maxR = 1250;
  const r = open > 0 ? minR + (maxR - minR) * open : maxR - (maxR - minR) * close;
  const mix = interpolate(f, [at + dur * 0.38, at + dur * 0.62], [0, 1], clamp);
  const blurA = interpolate(f, [at + dur * 0.25, at + dur * 0.5], [0, 14], clamp);
  const blurB = interpolate(f, [at + dur * 0.5, at + dur * 0.75], [14, 0], clamp);
  const active = f >= at && f <= at + dur;
  // outside the aperture the world stays faintly visible (no empty black frame): 22% → 8% towards the corners
  const mask = `radial-gradient(circle ${r + 700}px at ${cx}px ${cy}px, #000 ${r - 18}px, rgba(0,0,0,.22) ${r + 6}px, rgba(0,0,0,.08) ${r + 700}px)`;
  const ringO = active ? Math.min(close, 1 - open) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ WebkitMaskImage: active ? mask : undefined, maskImage: active ? mask : undefined }}>
        {mix < 1 && <AbsoluteFill style={{ filter: blurA > 0.3 ? `blur(${blurA}px)` : undefined, transform: `scale(${1 + 0.15 * close})` }}>{a}</AbsoluteFill>}
        {mix > 0 && <AbsoluteFill style={{ opacity: mix, filter: blurB > 0.3 ? `blur(${blurB}px)` : undefined, transform: `scale(${1.12 - 0.12 * open})` }}>{b}</AbsoluteFill>}
      </AbsoluteFill>
      {ringO > 0.01 && (
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: ringO }}>
          <defs><filter id="epglow"><feGaussianBlur stdDeviation="6" /></filter></defs>
          <circle cx={cx} cy={cy} r={r - 6} fill="none" stroke={ring} strokeWidth={5} filter="url(#epglow)" />
          <circle cx={cx + 3} cy={cy} r={r - 9} fill="none" stroke="rgba(255,120,80,.35)" strokeWidth={3} />
          <circle cx={cx} cy={cy} r={r - 2} fill="none" stroke="rgba(255,255,255,.6)" strokeWidth={2} />
        </svg>
      )}
    </AbsoluteFill>
  );
};
