import { interpolate, random, useCurrentFrame } from "remotion";
import { FONT } from "./theme";

/**
 * Split-flap display (stadium/station board) in CSS 3D: dark flaps with hinge gap, lit from above, each cell flips every
 * `every` frames through random characters, then lands on its target at `settle + i*stagger` (or keeps scrambling if
 * `settle` is undefined). Physical-looking: gradient flaps, inner shadow, falling flap with motion darkening, specular sweep.
 */
const CH = "0123456789АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯ?#%";
const Cell: React.FC<{ ch: string; next: string; t: number; w: number; h: number }> = ({ ch, next, t, w, h }) => {
  const face = (c: string, half: "top" | "bot", extra?: React.CSSProperties) => (
    <div style={{ position: "absolute", left: 0, width: w, height: h / 2, top: half === "top" ? 0 : h / 2, overflow: "hidden",
      background: half === "top" ? "linear-gradient(180deg,#2c3036,#1b1e22)" : "linear-gradient(180deg,#16181b,#24272c)",
      borderRadius: half === "top" ? "10px 10px 2px 2px" : "2px 2px 10px 10px", backfaceVisibility: "hidden", ...extra }}>
      <div style={{ position: "absolute", left: 0, width: w, height: h, top: half === "top" ? 0 : -h / 2, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: FONT.head, fontWeight: 800, fontSize: h * 0.72, color: "#F4F1E8", textShadow: "0 2px 0 rgba(0,0,0,.4)" }}>{c}</div>
    </div>
  );
  // static: top half = NEXT char (revealed behind the falling flap), bottom half = CURRENT char (covered when the flap lands)
  // flap: top-half box hinged at its bottom edge, front = current top half, back = next bottom half
  return (
    <div style={{ position: "relative", width: w, height: h, perspective: 900, filter: "drop-shadow(0 10px 14px rgba(0,0,0,.55))" }}>
      {face(t > 0 ? next : ch, "top")}
      {face(ch, "bot")}
      {t > 0 && t < 1 && (
        <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h / 2, transformStyle: "preserve-3d", transformOrigin: "50% 100%", transform: `rotateX(${-180 * t}deg)` }}>
          {face(ch, "top", { filter: `brightness(${1 - 0.55 * t})` })}
          {face(next, "bot", { top: 0, transform: "rotateX(180deg)", filter: `brightness(${0.5 + 0.5 * t})` })}
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: h / 2 - 2, height: 4, background: "#07080a" }} />
    </div>
  );
};
export const SplitFlap: React.FC<{ charset?: string; text: string; x: number; y: number; cellW?: number; cellH?: number; gap?: number; start?: number; every?: number; settle?: number; stagger?: number; seed?: string }> = ({
  text, x, y, cellW = 120, cellH = 180, gap = 14, start = 0, every = 4, settle, stagger = 3, seed = "sf", charset = CH,
}) => {
  const f = useCurrentFrame();
  const chars = [...text];
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", gap }}>
      {chars.map((target, i) => {
        if (target === " ") return <div key={i} style={{ width: cellW * 0.4 }} />;
        const lf = f - start - i * 1.3;
        const stop = settle !== undefined ? settle + i * stagger - start - i * 1.3 : Infinity;
        const n = Math.floor(Math.max(0, Math.min(lf, stop)) / every);
        const pick = (k: number) => (settle !== undefined && k * every >= stop ? target : charset[Math.floor(random(`${seed}${i}_${k}`) * charset.length)]);
        const done = lf >= stop + every;
        const t = done || lf < 0 ? 0 : ((Math.max(0, lf) % every) / every);
        const cur = lf < 0 ? " " : done ? target : pick(n);
        const nxt = done ? target : pick(n + 1);
        return <Cell key={i} ch={cur} next={nxt} t={interpolate(t, [0, 1], [0, 1])} w={cellW} h={cellH} />;
      })}
    </div>
  );
};
