import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { C, FONT, WS, clamp, ease } from "./theme";

/**
 * «ТРИ ЗИМЫ» — the physical object for 2011–2014: three tear-off calendar pads (CSS 3D blocks with paper edges, red header,
 * soft shadow) that drop onto the table one after another. Used in the cold open and in ТРИ ЗИМЫ БЕЗ ПЕРЕВОДА
 * (tear a page off, darken the pads, etc. — pass `torn`/`dark`).
 */
export const WinterPad: React.FC<{ years: string; x: number; y: number; at: number; w?: number; rot?: number; dark?: number; sub?: string }> = ({
  years, x, y, at, w = 380, rot = 0, dark = 0, sub = "ЗИМА",
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const o = interpolate(f, [at, at + 3], [0, 1], clamp);
  const h = w * 1.12, d = w * 0.16;
  const drop = (1 - k) * -260;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `translate(-50%,-50%) translateY(${drop}px) rotate(${rot}deg)`, opacity: o }}>
      {/* contact shadow */}
      <div style={{ position: "absolute", left: w * 0.05, top: h * 0.92 + d * 0.4, width: w * 1.0, height: d * 0.9, borderRadius: "50%", background: "rgba(0,0,0,.55)", filter: "blur(18px)", transform: `scale(${0.6 + 0.4 * k})` }} />
      {/* page stack (side) */}
      <div style={{ position: "absolute", left: d * 0.35, top: d * 0.45, width: w, height: h, borderRadius: 14,
        background: "repeating-linear-gradient(180deg,#d9d5cc 0 3px,#bdb8ae 3px 5px)", boxShadow: "inset -6px -6px 14px rgba(0,0,0,.25)" }} />
      {/* front page */}
      <div style={{ position: "absolute", inset: 0, borderRadius: 14, overflow: "hidden", background: "linear-gradient(180deg,#fbfaf6,#ebe7de)",
        boxShadow: "0 2px 0 rgba(255,255,255,.8) inset, 0 20px 40px rgba(0,0,0,.35)" }}>
        <div style={{ height: h * 0.2, background: "linear-gradient(180deg,#C8384A,#A42737)", display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: FONT.head, fontWeight: 900, fontSize: w * 0.13, color: "#fff", letterSpacing: w * 0.012 }}>{sub}</div>
        {/* binding rings */}
        {[0.2, 0.5, 0.8].map((p) => <div key={p} style={{ position: "absolute", left: w * p - 9, top: -10, width: 18, height: 30, borderRadius: 9, background: "linear-gradient(90deg,#666,#ddd,#666)" }} />)}
        <div style={{ position: "absolute", top: h * 0.27, width: "100%", textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: w * 0.3, lineHeight: 1,
          color: "#1B2430", letterSpacing: -2 }}>{years.split("/")[0]}</div>
        <div style={{ position: "absolute", top: h * 0.6, width: "100%", textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: w * 0.17, color: "#6b6f76" }}>
          {years.split("/")[1] ? `– ${years.split("/")[1]}` : ""}</div>
        <AbsoluteFill style={{ background: "#061428", opacity: dark, mixBlendMode: "multiply" }} />
      </div>
    </div>
  );
};

/** Warm low-sun disc (glow + soft corona). Reused everywhere the sun "is a character" (late pupil, lagging clock hand). */
export const SunDisc: React.FC<{ x: number; y: number; r: number; o?: number; glow?: number }> = ({ x, y, r, o = 1, glow = 1 }) => (
  <div style={{ position: "absolute", left: x - r * 4, top: y - r * 4, width: r * 8, height: r * 8, opacity: o, pointerEvents: "none" }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle, rgba(255,181,71,${0.45 * glow}) 0%, rgba(255,140,50,${0.18 * glow}) 25%, rgba(255,120,40,0) 60%)` }} />
    <div style={{ position: "absolute", left: r * 3, top: r * 3, width: r * 2, height: r * 2, borderRadius: "50%",
      background: `radial-gradient(circle at 42% 38%, ${WS.sunCore} 0%, #FFD58A 35%, ${WS.sun} 70%, ${WS.sunDeep} 100%)`,
      boxShadow: `0 0 ${r * 0.8}px rgba(255,200,120,.9), 0 0 ${r * 2}px rgba(255,150,60,.6)` }} />
  </div>
);

/** School timetable board (dark slate, chalk-white rows). Rows light up; the sun can "arrive late" into a row. */
export const Timetable: React.FC<{ x: number; y: number; at: number; rows: string[]; w?: number; active?: number }> = ({ x, y, at, rows, w = 760, active = -1 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const rh = 150;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translateX(${(1 - k) * 120}px)`, opacity: k }}>
      <div style={{ borderRadius: 22, padding: "26px 34px", background: "linear-gradient(180deg,#1d2a2a,#152020)", border: "10px solid #5a4630",
        boxShadow: "0 30px 60px rgba(0,0,0,.55), inset 0 0 60px rgba(0,0,0,.5)" }}>
        {rows.map((r, i) => {
          const ro = interpolate(f, [at + 6 + i * 4, at + 14 + i * 4], [0, 1], clamp);
          return (
            <div key={i} style={{ height: rh, display: "flex", alignItems: "center", borderBottom: i < rows.length - 1 ? "3px dashed rgba(235,240,230,.25)" : undefined, opacity: ro }}>
              <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 74, color: i === active ? "#fff" : "rgba(236,240,232,.86)", letterSpacing: 2 }}>{r}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Split frame: left / right worlds with an animated glowing divider. `split` 0..1 = divider position; `lean` −1..1 moves light. */
export const SplitFrame: React.FC<{ left: React.ReactNode; right: React.ReactNode; split: number; lean?: number; open?: number }> = ({ left, right, split, lean = 0, open = 1 }) => {
  const x = 1920 * split;
  const lb = 1 + 0.25 * lean - 0.55 * Math.max(0, -lean), rb = 1 - 0.25 * lean - 0.55 * Math.max(0, lean);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ clipPath: `inset(0 ${1920 - x}px 0 0)`, filter: `brightness(${lb})` }}>{left}</AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${x}px)`, filter: `brightness(${rb})` }}>{right}</AbsoluteFill>
      <div style={{ position: "absolute", left: x - 3, top: 0, width: 6, height: 1080, background: "linear-gradient(180deg,rgba(255,255,255,0),#fff 20%,#fff 80%,rgba(255,255,255,0))",
        boxShadow: "0 0 24px rgba(255,220,160,.9)", opacity: open }} />
    </AbsoluteFill>
  );
};

/**
 * «Миллиард походов в школу»: an aerial field of tiny walkers (each = one child, one morning) moving toward schools.
 * A night band sweeps over the field (`dark` 0..1 = how far the darkness has advanced from the right); walkers inside it turn
 * from warm (daylight) to cool blue with a tiny reflector glint. Purely procedural SVG, deterministic.
 */
export const TripField: React.FC<{ dark: number; appear: number; n?: number; t: number }> = ({ dark, appear, n = 1500, t }) => {
  const W = 1920, H = 1080;
  const pts = Array.from({ length: n }, (_, i) => {
    const row = random(`tr${i}`), col = random(`tc${i}`);
    const y = 120 + row * row * 980; // perspective: denser far away (top)
    const sc = 0.35 + (y / H) * 1.1;
    const speed = 6 + random(`ts${i}`) * 10;
    const x = ((col * (W + 200) + t * speed * sc) % (W + 200)) - 100;
    return { x, y, sc, show: random(`ta${i}`) < appear, ph: random(`tp${i}`) * 6.28 };
  });
  const edge = W * (1 - dark) - 200; // darkness from the right; soft 400 px edge
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#24395a 0%,#3b5a82 60%,#557aa8 100%)" }}>
      {/* night band */}
      <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(2,6,14,0) ${edge - 200}px, rgba(2,6,14,0.88) ${edge + 200}px)` }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {pts.filter((p) => p.show).map((p, i) => {
          const nk = Math.max(0, Math.min(1, (p.x - edge + 200) / 400));
          const col = nk > 0.5 ? "#6d8fbf" : "#FFD18A";
          const bob = Math.sin(t * 0.5 + p.ph) * 1.2 * p.sc;
          return (
            <g key={i} transform={`translate(${p.x.toFixed(1)},${(p.y + bob).toFixed(1)}) scale(${p.sc.toFixed(3)})`}>
              <circle cx={0} cy={-13} r={3.2} fill={col} opacity={0.95} />
              <rect x={-3} y={-10} width={6} height={10} rx={2.5} fill={col} opacity={0.95} />
              {nk > 0.5 && <rect x={2.6} y={-8} width={2} height={2} fill="#eaf6ff" opacity={0.5 + 0.5 * Math.sin(t * 0.9 + p.ph)} />}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
