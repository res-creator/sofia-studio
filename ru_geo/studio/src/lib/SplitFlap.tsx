import { random, useCurrentFrame } from "remotion";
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
/**
 * Editor round 2: every held frame is readable. A cell shows its `from` character (blank by default), then makes at most
 * `flips` quick flips through random characters of `charset` and lands on its target at `settle + i*stagger`. A flip is a
 * single in-between frame (the falling flap); every other frame shows ONE whole character, never two half-glyphs.
 * Without `settle` the board settles 12 frames after `start` (no endless scramble).
 */
export const SplitFlap: React.FC<{ charset?: string; text: string; from?: string; x: number; y: number; cellW?: number; cellH?: number; gap?: number; start?: number; every?: number; settle?: number; stagger?: number; seed?: string; flips?: number }> = ({
  text, from, x, y, cellW = 120, cellH = 180, gap = 14, start = 0, every = 3, settle, stagger = 2, seed = "sf", charset = CH, flips = 3,
}) => {
  const f = useCurrentFrame();
  const chars = [...text];
  const init = [...(from ?? "")];
  const S = settle ?? start + 12;
  const ev = Math.max(2, every);
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", gap }}>
      {chars.map((target, i) => {
        const c0 = init[i] ?? " ";
        if (target === " " && c0 === " ") return <div key={i} style={{ width: cellW * 0.4 }} />;
        const stop = S + i * stagger;
        const begin = Math.max(start + i, stop - flips * ev);
        const K = c0 === target ? 0 : Math.max(1, Math.round((stop - begin) / ev));
        const seq = [c0];
        for (let k = 1; k < K; k++) seq.push(charset[Math.floor(random(`${seed}${i}_${k}`) * charset.length)]);
        seq.push(target);
        if (K === 0 || f < begin) return <Cell key={i} ch={c0} next={c0} t={0} w={cellW} h={cellH} />;
        const k = Math.floor((f - begin) / ev);
        if (k >= K) return <Cell key={i} ch={target} next={target} t={0} w={cellW} h={cellH} />;
        const p = f - begin - k * ev; // p = 0: the flap is falling (one in-between frame); p >= 1: the next character, whole
        return p === 0 ? <Cell key={i} ch={seq[k]} next={seq[k + 1]} t={0.5} w={cellW} h={cellH} /> : <Cell key={i} ch={seq[k + 1]} next={seq[k + 1]} t={0} w={cellW} h={cellH} />;
      })}
    </div>
  );
};
