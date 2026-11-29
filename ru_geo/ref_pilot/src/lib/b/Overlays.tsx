import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { C, FONT, ease } from "../theme";
import { GraphiteBackground, Grain, Vignette } from "../Backgrounds";
import { CameraRig } from "../three/CameraRig";
import { GLSetup, StudioEnv } from "../three/env";
import { typed } from "../Type";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Г7 «Карточка главы» (ref 8:11–8:13): white flash 2–3 frames, graphite, huge OUTLINE chapter digit (~60% of frame height,
 * silver-gradient stroke + soft glow), a 3D icon pops in front of it (0.3 s, ease-out-back), the chapter word (white, bold,
 * shadow, 7%) types over the lower part of the digit in 0.6 s; slow 3% push-in over the whole card.
 */
export const ChapterCardB: React.FC<{ num: string; word: string; icon: (f: number) => React.ReactNode; dur: number; id: string; iconCam?: { pos: [number, number, number]; target: [number, number, number]; fov?: number } }> = ({
  num, word, icon, dur, id, iconCam = { pos: [0, 0.4, 7], target: [0, 0.2, 0], fov: 30 } }) => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, dur], [1, 1.035], clamp);
  const flash = f < 3 ? 1 : interpolate(f, [3, 10], [1, 0], clamp);
  const numIn = interpolate(f, [1, 9], [0, 1], { ...clamp, easing: ease.out });
  const wordStart = 10;
  const n = typed(f, wordStart, word.length, 18 / Math.max(1, word.length));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: numIn }}>
          <defs>
            <linearGradient id={`cg-${id}`} x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#b9bec4" /><stop offset="0.7" stopColor="#eef1f3" /><stop offset="1" stopColor="#8d949b" />
            </linearGradient>
            <filter id={`cgl-${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          <text x={960} y={540 + 250} textAnchor="middle" fontFamily={FONT.head} fontWeight={800} fontSize={880}
            fill="none" stroke={`url(#cg-${id})`} strokeWidth={13} filter={`url(#cgl-${id})`} opacity={0.92}
            style={{ transform: `scale(${1.06 - 0.06 * numIn})`, transformOrigin: "960px 540px" }}>{num}</text>
        </svg>
        <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
          <CameraRig {...iconCam} />
          <GLSetup exposure={1.0} />
          <StudioEnv intensity={1.1} />
          <directionalLight position={[-5, 8, 7]} intensity={3} color="#fff4e6" />
          <directionalLight position={[6, 3, -5]} intensity={2} color="#a9cbff" />
          <ambientLight intensity={0.35} />
          {icon(f)}
        </ThreeCanvas>
        <div style={{
          position: "absolute", left: 0, right: 0, top: 735, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 84,
          color: "#fff", textShadow: "0 6px 18px rgba(0,0,0,.75), 0 2px 4px rgba(0,0,0,.6)", letterSpacing: -1, whiteSpace: "pre",
        }}>{word.slice(0, n)}<span style={{ opacity: 0 }}>{word.slice(n)}</span></div>
      </AbsoluteFill>
      <Vignette strength={0.5} />
      <Grain id={id} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, #fff 0%, #fff 60%, #d8eef6 100%)", opacity: flash, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

/**
 * Г11 «Счётчик в серебряной плашке»: silver metal pill opens from a thin strip (0.3 s), digits roll like a counter (0.8 s)
 * and stop; letters are typed. Caption below in Golos. x,y = centre.
 */
export const SilverPlaque: React.FC<{ text: string; caption?: string; x?: number; y?: number; size?: number; start?: number; seed?: string }> = ({
  text, caption, x = 960, y = 540, size = 120, start = 0, seed = "pl" }) => {
  const f = useCurrentFrame();
  const open = interpolate(f, [start, start + 9], [0, 1], { ...clamp, easing: ease.out });
  const chars = [...text];
  const h = size * 1.35;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{
        height: h, padding: `0 ${size * 0.5}px`, borderRadius: h / 2, display: "flex", alignItems: "center", overflow: "hidden",
        background: "linear-gradient(180deg,#fbfcfd 0%,#dfe3e7 22%,#a9b0b7 50%,#d9dde1 74%,#f3f5f7 100%)",
        boxShadow: "0 18px 40px rgba(0,0,0,.55), inset 0 2px 0 rgba(255,255,255,.9), inset 0 -3px 6px rgba(0,0,0,.25)",
        border: "2px solid rgba(255,255,255,.6)", transform: `scale(${0.35 + 0.65 * open}, ${0.06 + 0.94 * open})`, opacity: Math.min(1, open * 3),
      }}>
        {chars.map((ch, i) => {
          const isDigit = /[0-9]/.test(ch);
          const t0 = start + 6 + i * Math.min(2, 16 / chars.length);
          if (!isDigit) {
            const on = f >= t0;
            return <span key={i} style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: "#1b1e22", opacity: on ? 1 : 0, whiteSpace: "pre", lineHeight: 1 }}>{ch}</span>;
          }
          const d = Number(ch);
          const spins = 1 + Math.floor(random(`${seed}${i}`) * 2);
          const p = interpolate(f, [t0, t0 + 12 + i * 2], [0, 1], { ...clamp, easing: ease.out });
          const pos = (spins * 10 + d) * p; // in digits
          return (
            <span key={i} style={{ display: "inline-block", height: size * 1.05, overflow: "hidden", fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: "#1b1e22", lineHeight: 1.05 }}>
              <span style={{ display: "block", transform: `translateY(${-(pos % 10) * size * 1.05 - (pos % 1 === 0 ? 0 : 0)}px)` }}>
                {Array.from({ length: 11 }, (_, k) => <span key={k} style={{ display: "block", height: size * 1.05, filter: p > 0 && p < 1 ? `blur(${(1 - p) * 3}px)` : undefined }}>{k % 10}</span>)}
              </span>
            </span>
          );
        })}
      </div>
      {caption && <div style={{ marginTop: size * 0.22, fontFamily: FONT.small, fontWeight: 600, fontSize: size * 0.32, color: "#fff", opacity: interpolate(f, [start + 14, start + 22], [0, 0.9], clamp), textShadow: C.textShadow }}>{caption}</div>}
    </div>
  );
};

/** Red «Подписаться» tablet (YouTube-like red, white bold text, white play-triangle chip) that pops with ease-out-back. */
export const SubscribePill: React.FC<{ x: number; y: number; start: number; size?: number }> = ({ x, y, start, size = 62 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 9], [0, 1], { ...clamp, easing: ease.back });
  const press = interpolate(f, [start + 24, start + 27, start + 31], [1, 0.92, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k * press})`, opacity: Math.min(1, k * 2),
      background: "linear-gradient(180deg,#ef2b3c,#c8102e)", borderRadius: size, padding: `${size * 0.32}px ${size * 0.8}px`, display: "flex", alignItems: "center", gap: size * 0.35,
      boxShadow: "0 16px 36px rgba(0,0,0,.35), inset 0 2px 0 rgba(255,255,255,.35)" }}>
      <div style={{ width: size * 0.62, height: size * 0.44, borderRadius: size * 0.12, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 0, height: 0, borderLeft: `${size * 0.17}px solid #c8102e`, borderTop: `${size * 0.1}px solid transparent`, borderBottom: `${size * 0.1}px solid transparent`, marginLeft: size * 0.04 }} />
      </div>
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: "#fff", whiteSpace: "nowrap", lineHeight: 1 }}>Подписаться</div>
    </div>
  );
};

/** Animated arrow (shaft + head) from a to b in 2D, drawn over `draw` frames from `start`; width w; optional dashed. */
export const Arrow2D: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; start: number; draw?: number; w?: number; color?: string; dashed?: boolean; curve?: number; opacity?: number }> = ({
  a, b, start, draw = 9, w = 8, color = C.lime, dashed = false, curve = 0, opacity = 1 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + draw], [0, 1], { ...clamp, easing: ease.out });
  if (p <= 0) return null;
  const mx = (a.x + b.x) / 2 - (b.y - a.y) * curve, my = (a.y + b.y) / 2 + (b.x - a.x) * curve;
  const q = (t: number) => ({ x: (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * mx + t * t * b.x, y: (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * my + t * t * b.y });
  const N = 24; const pts = Array.from({ length: N + 1 }, (_, i) => q((i / N) * p));
  const e = pts[N], e0 = pts[N - 1]; const ang = Math.atan2(e.y - e0.y, e.x - e0.x); const hl = w * 2.6;
  const d = pts.map((pt, i) => `${i ? "L" : "M"}${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join("");
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity }}>
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dashed ? `${w * 2} ${w * 1.6}` : undefined} style={{ filter: "drop-shadow(0 3px 6px rgba(0,0,0,.55))" }} />
      <path d={`M${e.x + Math.cos(ang) * hl * 0.6} ${e.y + Math.sin(ang) * hl * 0.6}L${e.x + Math.cos(ang + 2.5) * hl} ${e.y + Math.sin(ang + 2.5) * hl}L${e.x + Math.cos(ang - 2.5) * hl} ${e.y + Math.sin(ang - 2.5) * hl}Z`} fill={color} style={{ filter: "drop-shadow(0 3px 6px rgba(0,0,0,.55))" }} />
    </svg>
  );
};

/** Small white bold label with soft shadow (map-label style, no pin). */
export const Label: React.FC<{ text: string; x: number; y: number; start: number; size?: number; color?: string; anchor?: "left" | "center" | "right"; opacity?: number }> = ({
  text, x, y, start, size = 40, color = "#fff", anchor = "left", opacity = 1 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 8], [0, 1], { ...clamp, easing: ease.out });
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(${anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0"}, ${-50 + (1 - k) * 30}%)`, opacity: k * opacity,
    fontFamily: FONT.head, fontWeight: 800, fontSize: size, color, whiteSpace: "nowrap", textShadow: "0 3px 10px rgba(0,0,0,.75)" }}>{text}</div>;
};
