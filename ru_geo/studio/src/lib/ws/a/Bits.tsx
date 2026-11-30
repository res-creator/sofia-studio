import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { PROJ } from "../data/russia";
import { C, FONT, WS, clamp, ease } from "../theme";

/** Builder A helpers (ws chapters 1–3): small analog clock, tear-off day page, map projection, snow specks, glow points. */

/** Albers (same as tools/ws/make_map.py) → CityMap pixel coords. */
export const mapXY = (lon: number, lat: number): [number, number] => {
  const R = Math.PI / 180, L0 = PROJ.lon0 * R, P1 = PROJ.p1 * R, P2 = PROJ.p2 * R;
  const n = (Math.sin(P1) + Math.sin(P2)) / 2, Cc = Math.cos(P1) ** 2 + 2 * n * Math.sin(P1);
  const r0 = Math.sqrt(Cc - 2 * n * Math.sin(60 * R)) / n;
  if (lon < -150) lon += 360;
  const th = n * (lon * R - L0), r = Math.sqrt(Math.max(0, Cc - 2 * n * Math.sin(lat * R))) / n;
  const x = r * Math.sin(th), y = r0 - r * Math.cos(th);
  return [PROJ.ox + PROJ.k * x, PROJ.oy - PROJ.k * y];
};

/** Slow snow specks (keeps the winter world alive over graphic scenes). */
export const Specks: React.FC<{ n?: number; o?: number; seed?: string }> = ({ n = 90, o = 0.5, seed = "a" }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: o, pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const x = (random(`${seed}x${i}`) * 1980 + Math.sin(f / 40 + i) * 20) % 1980 - 30, y = ((random(`${seed}y${i}`) * 1100 + f * (0.8 + random(`${seed}v${i}`) * 1.4)) % 1100) - 10;
        return <circle key={i} cx={x} cy={y} r={1 + random(`${seed}r${i}`) * 2.2} fill="#dfeaff" opacity={0.3 + random(`${seed}o${i}`) * 0.5} />;
      })}
    </svg>
  );
};

/** Warm glow (street lamp / window) that can switch on: `on` 0..1. */
export const GlowAt: React.FC<{ x: number; y: number; r: number; on: number; color?: string }> = ({ x, y, r, on, color = "255,190,110" }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: on, pointerEvents: "none", mixBlendMode: "screen",
    background: `radial-gradient(circle, rgba(255,246,225,1) 0%, rgba(${color},0.85) 12%, rgba(${color},0.28) 38%, rgba(${color},0) 70%)` }} />
);

/**
 * Small analog clock (SVG) for pins on the Earth / map: hands = clock time; optional sun on the rim at the SOLAR position
 * (`sun` hours; at solar noon the sun sits at 12). No digits on the dial (numbers live in the label).
 */
export const MiniClock: React.FC<{ x: number; y: number; r: number; clock: number; sun?: number; at?: number; gap?: boolean }> = ({ x, y, r, clock, sun, at = 0, gap = true }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
  if (k <= 0) return null;
  const ang = (h: number) => ((((h % 12) + 12) % 12) / 12) * 360;
  const pt = (deg: number, rr: number) => [Math.sin((deg * Math.PI) / 180) * rr, -Math.cos((deg * Math.PI) / 180) * rr];
  const ha = ang(clock), ma = (((clock * 60) % 60) / 60) * 360;
  const [hx, hy] = pt(ha, r * 0.5), [mx, my] = pt(ma, r * 0.78);
  let arc = "";
  if (sun !== undefined && gap) {
    const sa = ang(sun); let d = ha - sa; if (d < 0) d += 360;
    const [ax, ay] = pt(sa, r * 0.9), [bx, by] = pt(sa + d, r * 0.9);
    arc = `M${ax},${ay} A${r * 0.9},${r * 0.9} 0 ${d > 180 ? 1 : 0} 1 ${bx},${by}`;
  }
  const [sx, sy] = sun !== undefined ? pt(ang(sun), r * 1.12) : [0, 0];
  return (
    <svg width={r * 3} height={r * 3} viewBox={`${-r * 1.5} ${-r * 1.5} ${r * 3} ${r * 3}`}
      style={{ position: "absolute", left: x - r * 1.5, top: y - r * 1.5, overflow: "visible", transform: `scale(${k})`, filter: "drop-shadow(0 8px 18px rgba(0,0,0,.6))" }}>
      <circle r={r} fill="#f3efe6" stroke="#d9dde2" strokeWidth={r * 0.09} />
      {Array.from({ length: 12 }, (_, i) => { const [a, b] = pt(i * 30, r * 0.8), [c, d] = pt(i * 30, r * 0.92); return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#1b2028" strokeWidth={i % 3 ? r * 0.04 : r * 0.08} />; })}
      {arc && <path d={arc} fill="none" stroke={C.lime} strokeWidth={r * 0.12} strokeLinecap="round" opacity={0.95} />}
      <line x1={0} y1={0} x2={hx} y2={hy} stroke="#101317" strokeWidth={r * 0.11} strokeLinecap="round" />
      <line x1={0} y1={0} x2={mx} y2={my} stroke="#101317" strokeWidth={r * 0.07} strokeLinecap="round" />
      <circle r={r * 0.07} fill="#101317" />
      {sun !== undefined && <>
        <circle cx={sx} cy={sy} r={r * 0.42} fill="rgba(255,170,70,0.35)" />
        <circle cx={sx} cy={sy} r={r * 0.22} fill={WS.sun} stroke={WS.sunCore} strokeWidth={r * 0.05} />
      </>}
    </svg>
  );
};

/**
 * Tear-off DAY calendar page block (2.5D): red header with the month, big day number, year under it. `tear` 0..1 rips the top page
 * away (rotates + lifts off the binding, revealing the next page `next`); `back` 0..1 brings a page DOWN onto the block.
 */
export const DayPad: React.FC<{
  day: string; month: string; year: string; x: number; y: number; w?: number; rot?: number; tear?: number; back?: number;
  next?: { day: string; month: string; year: string };
}> = ({ day, month, year, x, y, w = 520, rot = 0, tear = 0, back = 1, next }) => {
  const h = w * 1.18;
  const Page: React.FC<{ d: string; m: string; yy: string; shade?: number }> = ({ d, m, yy, shade = 0 }) => (
    <div style={{ position: "absolute", inset: 0, borderRadius: 16, overflow: "hidden", background: "linear-gradient(180deg,#fbfaf6,#ebe6da)",
      boxShadow: "0 2px 0 rgba(255,255,255,.8) inset" }}>
      <div style={{ height: h * 0.2, background: "linear-gradient(180deg,#C8384A,#A42737)", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: FONT.head, fontWeight: 900, fontSize: w * 0.12, color: "#fff", letterSpacing: w * 0.01 }}>{m}</div>
      <div style={{ position: "absolute", top: h * 0.24, width: "100%", textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: w * 0.5, lineHeight: 1,
        color: "#1B2430", letterSpacing: -4 }}>{d}</div>
      <div style={{ position: "absolute", top: h * 0.74, width: "100%", textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: w * 0.15, color: "#5d636b" }}>{yy}</div>
      <AbsoluteFill style={{ background: "#000", opacity: shade }} />
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `translate(-50%,-50%) rotate(${rot}deg)`, perspective: 1600 }}>
      <div style={{ position: "absolute", left: w * 0.05, top: h * 0.95, width: w, height: w * 0.16, borderRadius: "50%", background: "rgba(0,0,0,.55)", filter: "blur(20px)" }} />
      <div style={{ position: "absolute", left: 10, top: 14, width: w, height: h, borderRadius: 16, background: "repeating-linear-gradient(180deg,#d9d5cc 0 3px,#bdb8ae 3px 5px)",
        boxShadow: "inset -6px -6px 14px rgba(0,0,0,.25), 0 24px 50px rgba(0,0,0,.45)" }} />
      {next && <Page d={next.day} m={next.month} yy={next.year} shade={0.12 * (1 - tear)} />}
      <div style={{ position: "absolute", inset: 0, transformOrigin: "50% 0%",
        transform: `translateY(${-tear * 320 - (1 - back) * 420}px) translateX(${tear * 380}px) rotateX(${tear * 55 + (1 - back) * -40}deg) rotateZ(${tear * 24}deg)`,
        opacity: Math.min(1 - Math.max(0, tear - 0.7) / 0.3, back * 2) }}>
        <Page d={day} m={month} yy={year} />
      </div>
      {[0.22, 0.5, 0.78].map((p) => <div key={p} style={{ position: "absolute", left: w * p - 11, top: -14, width: 22, height: 36, borderRadius: 11, background: "linear-gradient(90deg,#555,#ddd,#555)" }} />)}
    </div>
  );
};

/** Canvas texture for a lit window seen from the street: warm lamp-lit room, curtains at the sides, a cross frame. */
let winTex: any = null;
export const litWindowCanvas = () => {
  if (winTex) return winTex;
  const c = document.createElement("canvas"); c.width = 256; c.height = 320; const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(128, 120, 10, 128, 160, 200); gr.addColorStop(0, "#fff1cf"); gr.addColorStop(0.45, "#ffc277"); gr.addColorStop(1, "#a8582a");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
  g.fillStyle = "rgba(120,40,40,0.75)"; g.beginPath(); g.moveTo(0, 0); g.lineTo(70, 0); g.quadraticCurveTo(40, 160, 60, 320); g.lineTo(0, 320); g.fill();
  g.beginPath(); g.moveTo(256, 0); g.lineTo(186, 0); g.quadraticCurveTo(216, 160, 196, 320); g.lineTo(256, 320); g.fill();
  g.fillStyle = "#2a1e16"; g.fillRect(122, 0, 12, 320); g.fillRect(0, 110, 256, 10); g.lineWidth = 16; g.strokeStyle = "#2a1e16"; g.strokeRect(0, 0, 256, 320);
  winTex = c; return c;
};
