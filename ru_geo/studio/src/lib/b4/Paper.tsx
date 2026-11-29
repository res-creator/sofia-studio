import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { clamp } from "./util";

/**
 * History world helpers (warm paper / amber light), b4 kit.
 *  <Desk/>            warm dark room: amber light pool from a window (upper left), soft falloff, wood-dark edges
 *  <Dust/>            dust motes drifting through the light beam (parallax by size), deterministic
 *  <Sheet/>           a real archive page/print as a physical sheet: paper border, soft curl shading, cast shadow,
 *                     3D tilt (rx, ry), drift; `children` are drawn in page pixel coordinates (inside the same transform)
 *  <Magnifier/>       a round glass lens over any content: magnified copy clipped to the lens, rim, highlight, edge blur
 */
export const Desk: React.FC<{ light?: [number, number]; warmth?: number }> = ({ light = [28, 18], warmth = 1 }) => (
  <AbsoluteFill style={{ background: "#120b06" }}>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 85% at ${light[0]}% ${light[1]}%, rgba(255,196,120,${0.42 * warmth}) 0%, rgba(150,88,40,${0.22 * warmth}) 38%, rgba(18,11,6,0) 75%)` }} />
    <AbsoluteFill style={{ background: "linear-gradient(115deg, rgba(255,214,150,.10) 0%, rgba(255,214,150,0) 35%, rgba(255,214,150,.06) 45%, rgba(0,0,0,0) 60%)" }} />
  </AbsoluteFill>
);

export const Dust: React.FC<{ n?: number; seed?: string; color?: string; opacity?: number; drift?: [number, number] }> = ({ n = 70, seed = "dust", color = "255,226,180", opacity = 0.7, drift = [0.6, -0.25] }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const r = (k: string) => random(`${seed}${k}${i}`);
        const z = r("z"), s = 2 + z * z * 9, sp = 0.3 + z * 1.2;
        const x = ((r("x") * 2200 + f * drift[0] * sp + Math.sin(f / (30 + r("p") * 40) + r("q") * 6) * 20) % 2200) - 140;
        const y = ((r("y") * 1300 + f * drift[1] * sp + 1300) % 1300) - 110;
        const blur = z > 0.75 ? (z - 0.75) * 18 : 0;
        const a = opacity * (0.25 + 0.75 * Math.abs(Math.sin(f / (25 + r("t") * 30) + r("o") * 6))) * (0.4 + 0.6 * z);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", background: `rgba(${color},${a})`, filter: blur ? `blur(${blur}px)` : undefined }} />;
      })}
    </AbsoluteFill>
  );
};

export const Sheet: React.FC<{
  src: string; x: number; y: number; w: number; h: number; rx?: number; ry?: number; rz?: number; scale?: number; paper?: string; border?: number;
  children?: React.ReactNode; imgFilter?: string; shadow?: number; curl?: number; z?: number; perspective?: number; origin?: string;
}> = ({ src, x, y, w, h, rx = 0, ry = 0, rz = 0, scale = 1, paper = "#efe3c8", border = 34, children, imgFilter = "sepia(.25) contrast(1.05)", shadow = 0.6, curl = 1, perspective = 2400, origin = "50% 50%" }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, perspective, perspectiveOrigin: `${x}px ${y}px` }}>
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transformOrigin: origin,
      transform: `scale(${scale}) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`, transformStyle: "preserve-3d" }}>
      <div style={{ position: "absolute", inset: 0, background: paper, boxShadow: `0 ${40 * shadow}px ${90 * shadow}px rgba(0,0,0,${0.55 * shadow}), 0 4px 10px rgba(0,0,0,${0.3 * shadow})` }} />
      <Img src={staticFile(src)} style={{ position: "absolute", left: border, top: border, width: w - 2 * border, height: h - 2 * border, objectFit: "cover", filter: imgFilter, mixBlendMode: "multiply" }} />
      {/* paper fibre + curl shading */}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(100deg, rgba(0,0,0,${0.16 * curl}) 0%, rgba(0,0,0,0) 9%, rgba(255,255,255,${0.06 * curl}) 52%, rgba(0,0,0,0) 88%, rgba(0,0,0,${0.2 * curl}) 100%)` }} />
      <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 60px rgba(120,80,30,.35)" }} />
      {children}
    </div>
  </div>
);

/** Round magnifying glass over `content` (the same node is rendered twice). cx, cy, r in px; zoom ≥ 1. */
export const Magnifier: React.FC<{ content: React.ReactNode; cx: number; cy: number; r: number; zoom?: number; opacity?: number; rim?: string }> = ({
  content, cx, cy, r, zoom = 1.8, opacity = 1, rim = "rgba(255,236,200,.95)",
}) => (
  <>
    <AbsoluteFill style={{ clipPath: `circle(${r}px at ${cx}px ${cy}px)`, opacity }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: `${cx}px ${cy}px` }}>{content}</AbsoluteFill>
      {/* barrel distortion hint: darker, slightly blurred edge band + inner glare */}
      <AbsoluteFill style={{ background: `radial-gradient(circle ${r}px at ${cx}px ${cy}px, rgba(0,0,0,0) 72%, rgba(40,20,5,.35) 94%, rgba(0,0,0,.55) 100%)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse ${r * 0.55}px ${r * 0.3}px at ${cx - r * 0.35}px ${cy - r * 0.5}px, rgba(255,255,255,.35), rgba(255,255,255,0) 70%)` }} />
    </AbsoluteFill>
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity, overflow: "visible" }}>
      <circle cx={cx} cy={cy} r={r + 7} fill="none" stroke="rgba(0,0,0,.45)" strokeWidth={16} style={{ filter: "blur(6px)" }} />
      <circle cx={cx} cy={cy} r={r + 2} fill="none" stroke={rim} strokeWidth={6} />
      <circle cx={cx} cy={cy} r={r - 4} fill="none" stroke="rgba(255,255,255,.35)" strokeWidth={2} />
    </svg>
  </>
);

/** Odometer-style year/number counter on a brass plate: digits roll from `from` to `to` (integers) between frames a..a+d. */
export const RollNumber: React.FC<{ from: number; to: number; a: number; d: number; x: number; y: number; size?: number; digits?: number; color?: string; plate?: boolean; easing?: (t: number) => number }> = ({
  from, to, a, d, x, y, size = 220, digits = 4, color = "#2a1a0c", plate = true, easing = (t) => 1 - Math.pow(1 - t, 3),
}) => {
  const f = useCurrentFrame();
  const k = easing(interpolate(f, [a, a + d], [0, 1], clamp));
  const v = from + (to - from) * k;
  const cw = size * 0.66, ch = size * 1.18;
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", gap: size * 0.06, padding: plate ? size * 0.14 : 0, borderRadius: size * 0.08,
      background: plate ? "linear-gradient(180deg,#e9c77f 0%,#c9974a 45%,#a8742f 55%,#d7aa5c 100%)" : undefined,
      boxShadow: plate ? `0 ${size * 0.12}px ${size * 0.3}px rgba(0,0,0,.55), inset 0 2px 0 rgba(255,240,200,.7), inset 0 -3px 0 rgba(80,45,10,.6)` : undefined }}>
      {Array.from({ length: digits }, (_, i) => {
        const p = Math.pow(10, digits - 1 - i);
        // continuous odometer: each wheel position = v / p, the low digits spin, the high ones step when the lower wheel passes 9
        const wv = v / p;
        const base = Math.floor(wv), fr = wv - base;
        const lower = (v % p) / p; // progress of the lower wheels within this digit
        const roll = i === digits - 1 ? fr : lower > 0.9 ? (lower - 0.9) / 0.1 : 0;
        const dTop = ((base % 10) + 10) % 10, dNext = (dTop + 1) % 10;
        return (
          <div key={i} style={{ position: "relative", width: cw, height: ch, overflow: "hidden", borderRadius: size * 0.05,
            background: "linear-gradient(180deg,#d9ccb0 0%,#f6efe0 30%,#f6efe0 70%,#cbbd9e 100%)", boxShadow: "inset 0 6px 14px rgba(0,0,0,.45), inset 0 -6px 14px rgba(0,0,0,.4)" }}>
            {[dTop, dNext].map((dg, j) => (
              <div key={j} style={{ position: "absolute", left: 0, width: cw, height: ch, top: (j - roll) * -ch, display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "Montserrat", fontWeight: 900, fontSize: size, color, fontVariantNumeric: "tabular-nums" }}>{dg}</div>
            ))}
          </div>
        );
      })}
    </div>
  );
};
