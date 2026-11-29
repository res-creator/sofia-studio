import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** SVG pixelate filter (block = px). Works on any HTML content incl. video frames and WebGL canvases. */
export const PixelFilter: React.FC<{ id: string; block: number }> = ({ id, block }) => {
  const b = Math.max(1, Math.round(block));
  return (
    <svg width="0" height="0" style={{ position: "absolute" }}>
      <filter id={id} x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood x={b / 2} y={b / 2} width="1" height="1" floodColor="#000" result="dot" />
        <feComposite in="dot" width={b} height={b} result="cell" />
        <feTile in="cell" result="grid" />
        <feComposite in="SourceGraphic" in2="grid" operator="in" result="samples" />
        <feMorphology in="samples" operator="dilate" radius={b / 2} result="px" />
      </filter>
    </svg>
  );
};

/**
 * П1 «пиксельный распад» (ref 0:17.7, 0.25 s): A breaks into growing squares, B assembles from squares.
 * Place at the cut with A and B both mounted; `at` is the cut frame, `half` frames on each side.
 */
export const PixelDissolve: React.FC<{ at: number; half?: number; maxBlock?: number; a: React.ReactNode; b: React.ReactNode; id: string }> = ({
  at, half = 5, maxBlock = 64, a, b, id,
}) => {
  const f = useCurrentFrame();
  const pa = interpolate(f, [at - half, at], [0, 1], clamp);
  const pb = interpolate(f, [at, at + half + 2], [1, 0], clamp);
  const showA = f < at;
  const blk = showA ? 1 + Math.pow(pa, 1.6) * maxBlock : 1 + Math.pow(pb, 1.4) * maxBlock;
  const active = (showA && pa > 0) || (!showA && pb > 0);
  return (
    <AbsoluteFill>
      <PixelFilter id={id} block={blk} />
      <AbsoluteFill style={{ filter: active && blk > 1.5 ? `url(#${id})` : undefined }}>{showA ? a : b}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** П2 белая вспышка: 2–3 frames full white, then fast decay with a bluish edge falloff (ref 8:11.7). */
export const WhiteFlash: React.FC<{ at: number; hold?: number; decay?: number }> = ({ at, hold = 2, decay = 6 }) => {
  const f = useCurrentFrame();
  const o = f < at ? 0 : f < at + hold ? 1 : interpolate(f, [at + hold, at + hold + decay], [1, 0], clamp);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{
      opacity: o, pointerEvents: "none",
      background: "radial-gradient(ellipse 70% 60% at 50% 50%, #ffffff 0%, #ffffff 60%, #d8eef6 100%)",
    }} />
  );
};

/** П4/П7 whip: horizontal motion blur + slide, for `dur` frames around a cut. Wrap the content. */
export const WhipBlur: React.FC<{ at: number; dur?: number; dir?: 1 | -1; children: React.ReactNode; id: string; amount?: number }> = ({
  at, dur = 4, dir = 1, children, id, amount = 60,
}) => {
  const f = useCurrentFrame();
  const k = Math.max(0, 1 - Math.abs(f - at) / dur);
  const blur = amount * k * k;
  return (
    <AbsoluteFill>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id={id} x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation={`${blur} 0`} /></filter>
      </svg>
      <AbsoluteFill style={{ filter: blur > 0.5 ? `url(#${id})` : undefined, transform: `translateX(${dir * (f < at ? -1 : 1) * k * 120}px)` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Directional motion blur for a fast camera move (used on pull-backs / tilts). axis: "x" | "y". */
export const MotionSmear: React.FC<{ amount: number; axis?: "x" | "y"; id: string; children: React.ReactNode }> = ({ amount, axis = "y", id, children }) => (
  <AbsoluteFill>
    <svg width="0" height="0" style={{ position: "absolute" }}>
      <filter id={id} x="0" y="-5%" width="100%" height="110%"><feGaussianBlur stdDeviation={axis === "x" ? `${amount} 0` : `0 ${amount}`} /></filter>
    </svg>
    <AbsoluteFill style={{ filter: amount > 0.4 ? `url(#${id})` : undefined }}>{children}</AbsoluteFill>
  </AbsoluteFill>
);
