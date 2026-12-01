// pn builder A kit (chapters 1–3). Our own 2D pieces on top of lib/pn (NO 3D, no WebGL):
//   camAt / CamMap / scr — the MapFrame camera, exposed: overlays (clocks, leaders, dots, planes) are drawn in SCREEN space at fixed size
//                          while the 2160-px NightMap moves/zooms underneath (scr(cam, lat, lon) → screen px).
//   ZoneStripes          — 24 time-zone bands (every 15°), drawn left→right by `p` (inside the map, map coords).
//   PopDots              — ~110 «people» dots placed by population regions; night-side ones turn SLEEP indigo at `nightAt`.
//   HandsClock           — analog clock face that can SPIN to any hour (SP5 «сдвинуть стрелку»); label appears whole.
//   SegBar               — the 8,3 млрд bar that splits into continents (SP4) / any stacked 100 % bar (SP12 40 %).
//   FlyDots              — 100 dots in a grid that fly to map targets (SP3 «97 из 100 — в Америках»).
//   PlaneField           — hundreds of tiny plane glyphs over the map, seeded, weighted to busy air regions (SP8).
//   MapLine              — a glowing line drawn between two map points (SP9 Москва → Сочи).
//   SubscribeBtn         — our own 2D subscribe pill (no platform UI); `pressAt` turns it into «ВЫ ПОДПИСАНЫ» (SP7).
//   FlowPlane            — dots streaming into / out of a plane chip every second (SP10 «160 в секунду»).
//   VBars                — vertical bars whose value/text can change by keyframes (SP11 sky vs metro).
//   PeopleRow            — n person icons (1 icon = 1 000 people) with a label (SP13 Антарктида < лайнер).
//   Pin                  — a small map dot with a ring (screen space).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { mapXY, isNight } from "../NightMap";
import { Icon, PnIcon } from "../Icons";
import { PN, clamp, ease, rng } from "../theme";

export const MW = 2160;
export type Cam = { cx: number; cy: number; z: number };
export type CamSpec = { focus: [number, number]; zoom?: [number, number]; drift?: [number, number]; dur: number; from?: number };
/** Same maths as lib/pn/NightMap MapFrame (focus [lon, lat], zoom [from, to], drift px over dur, clamped to the map edges). */
export const camAt = (f: number, s: CamSpec): Cam => {
  const zoom = s.zoom ?? [1, 1.05], drift = s.drift ?? [0, 0];
  const t = interpolate(f, [s.from ?? 0, (s.from ?? 0) + s.dur], [0, 1], { ...clamp, easing: ease.inOut });
  const z = zoom[0] + (zoom[1] - zoom[0]) * t;
  const p = mapXY(s.focus[1], s.focus[0], MW);
  const tx = 960 - p.x * z + drift[0] * t, ty = 540 - p.y * z + drift[1] * t;
  return { cx: Math.min(0, Math.max(1920 - MW * z, tx)), cy: Math.min(0, Math.max(1080 - (MW / 2) * z, ty)), z };
};
export const scr = (c: Cam, lat: number, lon: number) => { const p = mapXY(lat, lon, MW); return { x: c.cx + p.x * c.z, y: c.cy + p.y * c.z }; };
export const CamMap: React.FC<{ cam: Cam; children: React.ReactNode }> = ({ cam, children }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${cam.cx}px, ${cam.cy}px) scale(${cam.z})`, transformOrigin: "0 0" }}>{children}</div>
  </AbsoluteFill>
);

/** Map dot with a ring (screen space). */
export const Pin: React.FC<{ x: number; y: number; at: number; color?: string; s?: number }> = ({ x, y, at, color = PN.sky, s = 1 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  if (k <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y }}>
    <div style={{ position: "absolute", left: -10 * s, top: -10 * s, width: 20 * s, height: 20 * s, borderRadius: "50%", background: color, boxShadow: `0 0 ${22 * s}px ${color}`, transform: `scale(${k})` }} />
    <div style={{ position: "absolute", left: -20 * s, top: -20 * s, width: 40 * s, height: 40 * s, borderRadius: "50%", border: `3px solid ${color}`, opacity: 0.8 * k }} />
  </div>;
};

/** Thin leader from a pin to a chip (screen space), draws in at `at`. */
export const Lead: React.FC<{ x1: number; y1: number; x2: number; y2: number; at: number; color?: string }> = ({ x1, y1, x2, y2, at, color = "rgba(255,255,255,.8)" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.out });
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
    <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * k} y2={y1 + (y2 - y1) * k} stroke={color} strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round" opacity={k > 0 ? 1 : 0} />
  </svg>;
};

/** 24 time-zone bands in MAP coords (put inside NightMap children). `p` 0..1 draws them left→right. */
export const ZoneStripes: React.FC<{ p: number; w?: number; label?: number }> = ({ p, w = MW, label = 0 }) => {
  const h = w / 2, bw = w / 24;
  return <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
    {Array.from({ length: 24 }, (_, i) => {
      const a = Math.max(0, Math.min(1, p * 26 - i));
      return <g key={i} opacity={a}>
        <rect x={i * bw} y={0} width={bw} height={h * a} fill={i % 2 ? "rgba(255,255,255,0.10)" : "rgba(124,140,255,0.10)"} />
        <line x1={i * bw} y1={0} x2={i * bw} y2={h * a} stroke="rgba(255,255,255,.55)" strokeWidth={2} strokeDasharray="6 8" />
      </g>;
    })}
    {label > 0 && Array.from({ length: 24 }, (_, i) => {
      const off = i - 12; // UTC offset of the band centred at lon (i*15 - 172.5)
      return <text key={`t${i}`} x={i * bw + bw / 2} y={h - 26} textAnchor="middle" fontFamily={FONT.head} fontWeight={800} fontSize={20} fill="#fff" opacity={label * 0.85}>
        {off > 0 ? `+${off}` : off === 0 ? "0" : `−${-off}`}</text>;
    })}
  </svg>;
};

// Population regions (lat0, lat1, lon0, lon1, dots) — ~1 dot ≈ 78 млн people (UN WPP 2024, rough regional split).
const POP: [number, number, number, number, number][] = [
  [22, 40, 104, 121, 20], [24, 30, 106, 120, 2], [10, 30, 73, 87, 20], [22, 26, 88, 91, 2], [26, 34, 67, 74, 3], [-8, 20, 96, 124, 9], [33, 39, 127, 140, 3],
  [26, 38, 35, 56, 4], [38, 42, 28, 44, 1], [42, 56, -4, 28, 8], [52, 58, 30, 50, 2], [5, 13, -10, 9, 5], [-8, 8, 28, 40, 5], [26, 31, 4, 32, 2],
  [-30, -24, 24, 31, 1], [-4, 6, 14, 26, 2], [8, 14, 30, 40, 1], [31, 43, -96, -74, 4], [33, 38, -122, -116, 1], [17, 23, -103, -97, 2], [8, 15, -91, -84, 1],
  [-24, -6, -48, -36, 3], [-16, 6, -78, -72, 2], [-36, -30, -64, -58, 1], [-36, -28, 140, 152, 1],
];
export type PopDot = { lat: number; lon: number; d: number };
export const popDots = (seed = 3): PopDot[] => {
  const R = rng(seed); const out: PopDot[] = [];
  POP.forEach(([a, b, c, d, n]) => { for (let i = 0; i < n; i++) out.push({ lat: a + (b - a) * R(), lon: c + (d - c) * R(), d: R() }); });
  return out;
};
/** People dots on the map (screen space). Pop in from `at` (staggered), night-side dots (sun below the horizon at `utc`) turn indigo at `nightAt`. */
export const PopDots: React.FC<{ cam: Cam; at: number; nightAt: number; utc?: number; dimDayAt?: number; r?: number }> = ({ cam, at, nightAt, utc = 9, dimDayAt, r = 11 }) => {
  const f = useCurrentFrame();
  const D = React.useMemo(() => popDots(), []);
  const n = interpolate(f, [nightAt, nightAt + 12], [0, 1], clamp);
  const dd = dimDayAt !== undefined ? interpolate(f, [dimDayAt, dimDayAt + 12], [1, 0.35], clamp) : 1;
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    {D.map((p, i) => {
      const s = scr(cam, p.lat, p.lon); const k = interpolate(f, [at + p.d * 24, at + p.d * 24 + 8], [0, 1], { ...clamp, easing: ease.back });
      const night = isNight(p.lat, p.lon, utc);
      const col = night && n > 0.5 ? PN.sleep : "#F4F1EA";
      return <g key={i} opacity={k * (night ? 1 : dd)}>
        {night && n > 0 && <circle cx={s.x} cy={s.y} r={r * 2.6 * n} fill={PN.sleep} opacity={0.25 * n} />}
        <circle cx={s.x} cy={s.y} r={r * k} fill={col} stroke="rgba(0,0,0,.55)" strokeWidth={2} />
      </g>;
    })}
  </svg>;
};

/** Analog clock that can spin to any hour. h = hours (float, 0..∞), e.g. kf(f, [[a, 12], [b, 25]]) spins 12:00 → 01:00. */
export const HandsClock: React.FC<{ x: number; y: number; h: number; size?: number; label?: string; labelAt?: number; color?: string; at?: number; night?: boolean }> = ({
  x, y, h, size = 300, label, labelAt = 0, color = PN.sky, at = -99, night,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const la = interpolate(f, [labelAt, labelAt + 6], [0, 1], clamp);
  const hd = ((h % 12) / 12) * 360, md = (h % 1) * 360;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 1.5), display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
    <svg width={size} height={size} viewBox="-100 -100 200 200" style={{ overflow: "visible" }}>
      <circle r={96} fill={night ? "rgba(10,12,34,.92)" : "rgba(6,10,18,.88)"} stroke="#fff" strokeWidth={5} />
      <circle r={96} fill="none" stroke={color} strokeWidth={10} opacity={0.45} style={{ filter: "blur(4px)" }} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-86} x2={0} y2={-72} stroke="#fff" strokeWidth={5} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={10} x2={0} y2={-46} stroke="#fff" strokeWidth={9} strokeLinecap="round" transform={`rotate(${hd})`} />
      <line x1={0} y1={12} x2={0} y2={-70} stroke={color} strokeWidth={6} strokeLinecap="round" transform={`rotate(${md})`} />
      <circle r={7} fill={color} />
    </svg>
    {label && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(44, size * 0.17), color: "#fff", letterSpacing: 2, whiteSpace: "nowrap", opacity: la,
      textShadow: "0 4px 18px rgba(0,0,0,.9)" }}>{label}</div>}
  </div>;
};

export type Seg = { label: string; v: number; color: string; at?: number; text?: string; textAt?: number; hot?: number };
/** Horizontal stacked bar (100 %). Before `splitAt` it is one grey bar (labelled `whole`); then segments take their colours left→right.
 * Segment texts (lime, whole) appear at textAt above the bar; labels under it (≥ 38 px, hidden when the segment is too narrow). */
export const SegBar: React.FC<{ x: number; y: number; w: number; h?: number; at: number; splitAt: number; segs: Seg[]; whole?: string; total?: number }> = ({
  x, y, w, h = 120, at, splitAt, segs, whole, total,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease.out });
  const sp = interpolate(f, [splitAt, splitAt + 12], [0, 1], { ...clamp, easing: ease.out });
  const T = total ?? segs.reduce((a, s) => a + s.v, 0);
  let acc = 0;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
    <div style={{ position: "absolute", inset: 0, width: w * k, borderRadius: 18, overflow: "hidden", background: "rgba(220,226,236,.85)", boxShadow: "0 18px 40px rgba(0,0,0,.45)" }}>
      {segs.map((s, i) => {
        const x0 = (acc / T) * w; acc += s.v; const sw = (s.v / T) * w;
        const g = interpolate(f, [s.at ?? splitAt, (s.at ?? splitAt) + 10], [0, 1], clamp) * sp;
        const hot = s.hot !== undefined ? interpolate(f, [s.hot, s.hot + 6, s.hot + 22], [0, 1, 0.4], clamp) : 0;
        return <div key={i} style={{ position: "absolute", left: x0, top: 0, width: sw, height: h, background: s.color, opacity: g, borderRight: "3px solid rgba(6,10,18,.8)",
          boxShadow: hot > 0 ? `inset 0 0 ${40 * hot}px rgba(255,255,255,.7)` : undefined }} />;
      })}
    </div>
    {whole && <div style={{ position: "absolute", left: 0, top: -84, fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: "#fff", whiteSpace: "nowrap", opacity: k,
      textShadow: "0 4px 18px rgba(0,0,0,.8)" }}>{whole}</div>}
    {(() => {
      let a2 = 0;
      return segs.map((s, i) => {
        const x0 = (a2 / T) * w; a2 += s.v; const sw = (s.v / T) * w;
        const g = interpolate(f, [s.at ?? splitAt, (s.at ?? splitAt) + 10], [0, 1], clamp) * sp;
        const t = s.textAt !== undefined ? interpolate(f, [s.textAt, s.textAt + 8], [0, 1], { ...clamp, easing: ease.back }) : 0;
        return <React.Fragment key={i}>
          {sw >= 150 && <div style={{ position: "absolute", left: x0 + sw / 2, top: h + 18, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "#fff",
            whiteSpace: "nowrap", opacity: g, textShadow: "0 3px 14px rgba(0,0,0,.85)" }}>{s.label}</div>}
          {s.text && t > 0 && <div style={{ position: "absolute", left: x0 + sw / 2, top: -20, transform: `translate(-50%,-100%) scale(${0.6 + 0.4 * t})`, opacity: Math.min(1, t * 1.4),
            fontFamily: FONT.head, fontWeight: 900, fontSize: 120, color: C.lime, whiteSpace: "nowrap", WebkitTextStroke: `6px ${C.limeOutline}`, paintOrder: "stroke fill",
            textShadow: "0 10px 30px rgba(0,0,0,.55)" }}>{s.text}</div>}
        </React.Fragment>;
      });
    })()}
  </div>;
};

/** 100 dots in a grid (screen) that fly to targets at `flyAt` (staggered). `targets[i]` = screen point or null (stays, dims). */
export const FlyDots: React.FC<{ x: number; y: number; cols: number; cell: number; n: number; color: string; flyAt: number; targets: ({ x: number; y: number } | null)[]; at?: number; r?: number }> = ({
  x, y, cols, cell, n, color, flyAt, targets, at = -99, r,
}) => {
  const f = useCurrentFrame();
  const rr = r ?? cell * 0.3;
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    {Array.from({ length: n }, (_, i) => {
      const gx = x + (i % cols) * cell + cell / 2, gy = y + Math.floor(i / cols) * cell + cell / 2;
      const a = interpolate(f, [at + (i % cols), at + (i % cols) + 6], [0, 1], clamp);
      const t = targets[i];
      const p = t ? interpolate(f, [flyAt + (i % 17) * 0.9, flyAt + (i % 17) * 0.9 + 20], [0, 1], { ...clamp, easing: ease.inOut }) : 0;
      const px = t ? gx + (t.x - gx) * p : gx, py = t ? gy + (t.y - gy) * p - Math.sin(p * Math.PI) * 120 : gy;
      const sc = 1 - 0.45 * p;
      return <g key={i} opacity={a}>
        <circle cx={px} cy={py} r={rr * sc * 2.2} fill={color} opacity={0.18} />
        <circle cx={px} cy={py} r={rr * sc} fill={color} stroke="rgba(0,0,0,.5)" strokeWidth={2} />
      </g>;
    })}
  </svg>;
};

// Air-traffic weight boxes (lat0, lat1, lon0, lon1, count): busy day-side corridors + the night Americas.
const AIR: [number, number, number, number, number][] = [
  [36, 60, -10, 40, 90], [42, 60, -55, -12, 46], [26, 48, -124, -72, 78], [20, 45, 100, 142, 82], [10, 36, 44, 90, 44], [-10, 20, 95, 125, 30],
  [-34, 5, -74, -36, 20], [-30, 30, -10, 45, 22], [-38, -14, 115, 153, 14], [25, 52, 150, 180, 8], [22, 52, -180, -132, 8], [50, 66, 40, 130, 14],
];
const PLANE = "M 0 -10 C 1.4 -10 1.4 -6 1.4 -3 L 10 2 L 10 4 L 1.4 1.5 L 1.4 6.5 L 4 8.5 L 4 10 L 0 9 L -4 10 L -4 8.5 L -1.4 6.5 L -1.4 1.5 L -10 4 L -10 2 L -1.4 -3 C -1.4 -6 -1.4 -10 0 -10 Z";
export const PlaneField: React.FC<{ cam: Cam; at: number; spread?: number; size?: number; color?: string; seed?: number; dimNightAt?: number }> = ({ cam, at, spread = 50, size = 1.25, color = PN.sky, seed = 11 }) => {
  const f = useCurrentFrame();
  const P = React.useMemo(() => { const R = rng(seed); const o: { lat: number; lon: number; h: number; d: number }[] = [];
    AIR.forEach(([a, b, c, d, n]) => { for (let i = 0; i < n; i++) o.push({ lat: a + (b - a) * R(), lon: c + (d - c) * R(), h: R() * 360, d: R() }); }); return o; }, [seed]);
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    {P.map((p, i) => {
      const s = scr(cam, p.lat, p.lon);
      const k = interpolate(f, [at + p.d * spread, at + p.d * spread + 6], [0, 1], clamp);
      if (k <= 0) return null;
      const mv = (f - at) * 0.35; const rad = (p.h * Math.PI) / 180;
      return <path key={i} d={PLANE} transform={`translate(${s.x + Math.sin(rad) * mv},${s.y - Math.cos(rad) * mv}) rotate(${p.h}) scale(${size * cam.z * (0.6 + 0.4 * k)})`} fill={color} opacity={0.92 * k}
        stroke="rgba(0,0,0,.45)" strokeWidth={0.8} />;
    })}
  </svg>;
};

/** Glowing line a→b (screen points) drawn from `at` over `dur`. */
export const MapLine: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; at: number; dur?: number; color?: string; dash?: boolean }> = ({ a, b, at, dur = 30, color = PN.sky, dash = true }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.inOut });
  if (k <= 0) return null;
  const x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k;
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <line x1={a.x} y1={a.y} x2={x} y2={y} stroke={color} strokeWidth={22} strokeLinecap="round" opacity={0.25} style={{ filter: "blur(6px)" }} />
    <line x1={a.x} y1={a.y} x2={x} y2={y} stroke={color} strokeWidth={8} strokeLinecap="round" strokeDasharray={dash ? "1 16" : undefined} />
    <circle cx={x} cy={y} r={12} fill="#fff" />
  </svg>;
};

/** Our own 2D subscribe pill (no platform UI, no logos). */
export const SubscribeBtn: React.FC<{ x: number; y: number; at: number; pressAt?: number; size?: number }> = ({ x, y, at, pressAt, size = 1 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const pr = pressAt !== undefined ? interpolate(f, [pressAt, pressAt + 4, pressAt + 10], [0, 1, 0], clamp) : 0;
  const done = pressAt !== undefined && f >= pressAt + 3;
  const bg = done ? PN.work : PN.care;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${(0.6 + 0.4 * k) * size * (1 - 0.08 * pr)})`, opacity: Math.min(1, k * 1.5),
    display: "flex", alignItems: "center", gap: 22, padding: "26px 54px", borderRadius: 60, background: bg, boxShadow: `0 20px 50px rgba(0,0,0,.55), 0 0 ${60 + 40 * pr}px ${bg}88` }}>
    <Icon name={done ? "check" : "person"} size={64} color="#fff" width={9} />
    <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: "#fff", letterSpacing: 2, whiteSpace: "nowrap" }}>{done ? "ВЫ ПОДПИСАНЫ" : "ПОДПИСАТЬСЯ"}</div>
  </div>;
};

/** A plane chip with a stream of dots going in (dir=1) or out (dir=-1); a pulse every second from `at`. */
export const FlowPlane: React.FC<{ x: number; y: number; at: number; dir: 1 | -1; color: string; label: string; big: string; bigAt: number }> = ({ x, y, at, dir, color, label, big, bigAt }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const b = interpolate(f, [bigAt, bigAt + 8], [0, 1], { ...clamp, easing: ease.back });
  const sec = Math.max(0, f - at) % 30; const pulse = f >= at ? interpolate(sec, [0, 4, 20], [0, 1, 0], clamp) : 0;
  const dots = Array.from({ length: 14 }, (_, i) => {
    const ph = ((f - at) / 30 + i / 14) % 1; const t = f >= at ? ph : 0;
    const dx = dir === 1 ? -380 + 300 * t : 80 + 300 * t; const op = dir === 1 ? 1 - t * 0.6 : 0.4 + 0.6 * (1 - t);
    return { dx, dy: Math.sin((i * 2.1 + t * 3)) * 26, op };
  });
  return <div style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, k * 1.4) }}>
    <svg width={1} height={1} style={{ position: "absolute", overflow: "visible" }}>
      {dots.map((d, i) => <circle key={i} cx={d.dx} cy={d.dy} r={12} fill={color} opacity={d.op * k} />)}
    </svg>
    <div style={{ position: "absolute", left: -95, top: -95, width: 190, height: 190, borderRadius: 46, background: PN.plate, border: `2px solid ${PN.plateEdge}`, display: "flex", alignItems: "center",
      justifyContent: "center", transform: `scale(${(0.6 + 0.4 * k) * (1 + 0.06 * pulse)})`, boxShadow: `0 0 ${20 + 50 * pulse}px ${color}88` }}>
      <div style={{ transform: dir === 1 ? "rotate(90deg)" : "rotate(90deg)" }}><Icon name="plane" size={130} color={color} /></div>
    </div>
    <div style={{ position: "absolute", left: 0, top: 130, transform: `translateX(-50%) scale(${0.6 + 0.4 * b})`, opacity: Math.min(1, b * 1.4), textAlign: "center" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 130, lineHeight: 1, color: C.lime, whiteSpace: "nowrap", WebkitTextStroke: `6px ${C.limeOutline}`, paintOrder: "stroke fill" }}>{big}</div>
      <div style={{ marginTop: 12, fontFamily: FONT.head, fontWeight: 800, fontSize: 44, color: "#fff", whiteSpace: "nowrap", textShadow: "0 3px 14px rgba(0,0,0,.85)" }}>{label}</div>
    </div>
  </div>;
};

export type VBar = { label: string; color: string; at: number; keys: [number, number, string][] };
/** Vertical bars; each bar's height/text follow keyframes [frame, value, text] (text switches whole at its key). */
export const VBars: React.FC<{ x: number; y: number; h: number; max: number; bars: VBar[]; bw?: number; gap?: number }> = ({ x, y, h, max, bars, bw = 300, gap = 220 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, width: bars.length * (bw + gap), height: h + 120 }}>
    <div style={{ position: "absolute", left: -40, width: bars.length * (bw + gap) - gap + 80, top: h, height: 4, background: "rgba(255,255,255,.6)" }} />
    {bars.map((b, i) => {
      const g = interpolate(f, [b.at, b.at + 16], [0, 1], { ...clamp, easing: ease.out });
      let v = b.keys[0][1], text = b.keys[0][2];
      for (let j = 1; j < b.keys.length; j++) { const [kf0, kv, kt] = b.keys[j]; const t = interpolate(f, [kf0, kf0 + 14], [0, 1], { ...clamp, easing: ease.inOut }); v = v + (kv - v) * t; if (f >= kf0 + 4) text = kt; }
      const bh = (v / max) * h * g;
      return <div key={i} style={{ position: "absolute", left: i * (bw + gap), top: 0, width: bw, height: h + 120 }}>
        <div style={{ position: "absolute", top: h - bh, width: bw, height: bh, background: `linear-gradient(180deg, ${b.color}, ${b.color}AA)`, borderRadius: "16px 16px 0 0", boxShadow: `0 0 40px ${b.color}55` }} />
        <div style={{ position: "absolute", top: h - bh - 108, width: bw + gap, left: -gap / 2, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 96, color: C.lime, opacity: g,
          WebkitTextStroke: `5px ${C.limeOutline}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{text}</div>
        <div style={{ position: "absolute", top: h + 22, width: bw + gap, left: -gap / 2, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 48, color: b.color, opacity: g, whiteSpace: "nowrap",
          textShadow: "0 3px 14px rgba(0,0,0,.85)" }}>{b.label}</div>
      </div>;
    })}
  </div>;
};

/** n person icons in a row (1 icon = 1 000 people), a title over them and a number. */
export const PeopleRow: React.FC<{ x: number; y: number; at: number; n: number; color: string; title: string; num: string; icon?: PnIcon; anchor?: "left" | "right" }> = ({
  x, y, at, n, color, title, num, icon = "person", anchor = "left",
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  return <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${anchor === "right" ? "-100%" : "0"})`, opacity: k, display: "flex", flexDirection: "column",
    alignItems: anchor === "right" ? "flex-end" : "flex-start", gap: 10, padding: "26px 34px", borderRadius: 26, background: PN.plate, border: `2px solid ${PN.plateEdge}` }}>
    <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 46, color: "#fff", whiteSpace: "nowrap" }}>{title}</div>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 84, color: C.lime, whiteSpace: "nowrap", WebkitTextStroke: `4px ${C.limeOutline}`, paintOrder: "stroke fill" }}>{num}</div>
    </div>
    <div style={{ display: "flex", gap: 4 }}>
      {Array.from({ length: n }, (_, i) => {
        const a = interpolate(f, [at + 4 + i * 2, at + 10 + i * 2], [0, 1], { ...clamp, easing: ease.back });
        return <div key={i} style={{ transform: `scale(${a})`, opacity: a }}><Icon name={icon} size={86} color={color} width={8} /></div>;
      })}
    </div>
  </div>;
};
