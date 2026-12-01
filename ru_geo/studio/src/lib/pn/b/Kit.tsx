// pn builder B kit (chapters 4–7). Own pieces only; the director's lib/pn/* stays untouched.
//   atOf       — film-seconds → shot-local frame helper (cuts and events are written in film seconds from words.json).
//   Photo      — still photo plate with a slow push (remotion <Img>, waits for load; lib/Footage Plate uses a bare <img>).
//   RunClock   — the c0 stop clock, stopped (pause badge) until `runAt`, then the badge drops and the second hand RUNS again («стоп-кадр устарел»).
//   WorkZone   — WORK-green glow over the part of our map where it is a weekday 9:00–18:00 at 12:00 МСК (UTC−0 … UTC+8, our calc).
//   DayChart   — 24 small bars (share of people in the work zone per hour МСК, calc/calc_out.txt), the 12:00 bar peaks/glows.
//   UsaDots    — the lower-48 USA as a dot field (our own rough outline, equirectangular, cos-corrected) — «почти целые США».
//   SkyField   — a dense seeded field of tiny SKY dots (people in planes) that fills in.
//   YearRing   — a 365-tick ring that fills (Чжу Янчжу: a whole year in orbit).
//   TickRow    — n ticks lighting one by one («≈ 16 рассветов»).
//   GrowBars   — n small rising bars («7-й год подряд»).
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../../theme";
import { PN, clamp, ease, rng } from "../theme";
import { mapXY } from "../NightMap";
import type { Shot } from "../../Edit";

/** t (film seconds) → frame local to shot `id` of a chapter. */
export const atOf = (shots: Shot[], filmFrom: number, id: string) => {
  const s = shots.find((x) => x.id === id);
  const base = filmFrom + (s ? s.from : 0);
  return (t: number) => Math.round(t * 30) - base;
};

export const Photo: React.FC<{ src: string; scale?: [number, number]; pan?: [[number, number], [number, number]]; filter?: string; origin?: string }> = ({
  src, scale = [1.04, 1.12], pan = [[0, 0], [0, 0]], filter, origin = "50% 50%",
}) => {
  const f = useCurrentFrame(); const { durationInFrames } = useVideoConfig();
  const p = interpolate(f, [0, durationInFrames], [0, 1], { ...clamp, easing: ease.inOut });
  const s = scale[0] + (scale[1] - scale[0]) * p;
  const x = pan[0][0] + (pan[1][0] - pan[0][0]) * p, y = pan[0][1] + (pan[1][1] - pan[0][1]) * p;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${s})`, transformOrigin: origin, filter }}>
        <Img src={staticFile(src)} style={{ width: 1920, height: 1080, objectFit: "cover" }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PauseBars: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block" }}>
    <rect x={22} y={16} width={20} height={68} rx={5} fill="#fff" /><rect x={58} y={16} width={20} height={68} rx={5} fill="#fff" />
  </svg>
);

/** Stop clock that is stopped (badge) from its first frame and starts running again at `runAt`. */
export const RunClock: React.FC<{ x: number; y: number; at: number; runAt: number; size?: number; label?: string }> = ({ x, y, at, runAt, size = 380, label }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const run = Math.max(0, f - runAt);
  const secDeg = run * 6 * 1.2, minDeg = run * 0.12;
  const badge = interpolate(f, [runAt - 2, runAt + 8], [1, 0], { ...clamp, easing: ease.inOut });
  const ring = interpolate(f, [runAt, runAt + 6, runAt + 24], [0, 1, 0.4], clamp);
  const r = size / 2;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 1.5),
      display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} viewBox="-100 -100 200 200" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <circle r={96} fill="rgba(6,10,18,.88)" stroke="#fff" strokeWidth={5} />
          <circle r={96} fill="none" stroke={PN.care} strokeWidth={10} opacity={0.2 + 0.7 * ring} style={{ filter: "blur(4px)" }} />
          {Array.from({ length: 60 }, (_, i) => <line key={i} x1={0} y1={-86} x2={0} y2={i % 5 ? -80 : -70} stroke="#fff" strokeWidth={i % 5 ? 2 : 5}
            transform={`rotate(${i * 6})`} opacity={i % 5 ? 0.5 : 1} />)}
          <line x1={0} y1={10} x2={0} y2={-46} stroke="#fff" strokeWidth={9} strokeLinecap="round" transform={`rotate(${minDeg / 12})`} />
          <line x1={0} y1={12} x2={0} y2={-66} stroke="#fff" strokeWidth={6} strokeLinecap="round" transform={`rotate(${minDeg})`} />
          <line x1={0} y1={18} x2={0} y2={-80} stroke={PN.care} strokeWidth={3} strokeLinecap="round" transform={`rotate(${secDeg})`} />
          <circle r={6} fill={PN.care} />
        </svg>
        {badge > 0.01 && <div style={{ position: "absolute", right: -r * 0.18, bottom: -r * 0.12, width: r * 0.62, height: r * 0.62, borderRadius: "50%", background: PN.care,
          display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${badge})`, opacity: badge, boxShadow: "0 10px 30px rgba(0,0,0,.5)" }}><PauseBars size={r * 0.36} /></div>}
      </div>
      {label && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(44, size * 0.13), color: "#fff", letterSpacing: 3, whiteSpace: "nowrap",
        textShadow: "0 4px 18px rgba(0,0,0,.9)" }}>{label}</div>}
    </div>
  );
};

/** WORK-green band over the map (inside NightMap children, map width w): lon −12…132, feathered. */
export const WorkZone: React.FC<{ w: number; at: number; dur?: number; id: string }> = ({ w, at, dur = 14, id }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.out });
  const a = mapXY(70, -12, w), b = mapXY(-42, 132, w);
  const sweep = a.x + (b.x - a.x) * k;
  return (
    <svg width={w} height={w / 2} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
      <defs><filter id={`wz-${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={w / 140} /></filter>
        <clipPath id={`wc-${id}`}><rect x={a.x - 60} y={0} width={Math.max(0, sweep - a.x + 60)} height={w / 2} /></clipPath></defs>
      <g clipPath={`url(#wc-${id})`}>
        <rect x={a.x} y={a.y} width={b.x - a.x} height={b.y - a.y} rx={w / 60} fill={PN.work} opacity={0.34} filter={`url(#wz-${id})`} style={{ mixBlendMode: "screen" }} />
        <rect x={a.x} y={a.y} width={b.x - a.x} height={b.y - a.y} rx={w / 60} fill="none" stroke={PN.work} strokeWidth={w / 700} strokeDasharray={`${w / 180} ${w / 260}`} opacity={0.9} />
      </g>
    </svg>
  );
};

// share of people in the work zone per hour МСК 0…23 (people_now/calc/calc_out.txt, «наш расчёт»)
export const WORK_BY_HOUR = [9.6, 8.8, 5.1, 4.4, 23.9, 28.5, 31.4, 54.1, 55.1, 65.3, 72.0, 82.8, 84.1, 64.0, 58.7, 59.1, 37.3, 40.3, 33.4, 26.9, 16.6, 12.8, 12.8, 12.9];

export const DayChart: React.FC<{ x: number; y: number; at: number; peakAt: number; w?: number; h?: number; caption?: string }> = ({ x, y, at, peakAt, w = 760, h = 230, caption }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 8], [0, 1], clamp);
  const pk = interpolate(f, [peakAt, peakAt + 8], [0, 1], { ...clamp, easing: ease.back });
  const bw = w / 24;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w + 60, padding: "26px 30px 20px", borderRadius: 22, background: PN.plate, border: `2px solid ${PN.plateEdge}`, opacity: o,
      boxShadow: "0 20px 50px rgba(0,0,0,.5)" }}>
      {caption && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: "#fff", letterSpacing: 1, marginBottom: 16, whiteSpace: "nowrap" }}>{caption}</div>}
      <svg width={w} height={h + 54} style={{ display: "block", overflow: "visible" }}>
        {WORK_BY_HOUR.map((v, i) => {
          const g = interpolate(f, [at + 2 + i * 1.2, at + 12 + i * 1.2], [0, 1], { ...clamp, easing: ease.out });
          const bh = (v / 90) * h * g; const peak = i === 12;
          return <g key={i}>
            <rect x={i * bw + 3} y={h - bh} width={bw - 6} height={bh} rx={4} fill={peak ? PN.work : "rgba(91,208,138,.42)"} opacity={peak ? 0.55 + 0.45 * pk : 1}
              style={{ filter: peak && pk > 0 ? `drop-shadow(0 0 ${14 * pk}px ${PN.work})` : undefined }} />
          </g>;
        })}
        <line x1={0} y1={h + 2} x2={w} y2={h + 2} stroke="rgba(255,255,255,.6)" strokeWidth={3} />
        {[0, 6, 12, 18].map((hh) => <text key={hh} x={hh * bw + bw / 2} y={h + 46} fill={hh === 12 ? PN.work : "rgba(255,255,255,.8)"} fontFamily={FONT.head} fontWeight={800}
          fontSize={38} textAnchor="middle">{`${String(hh).padStart(2, "0")}:00`}</text>)}
      </svg>
    </div>
  );
};

// rough lower-48 USA outline (lat, lon)
const USA: [number, number][] = [[49, -124.7], [48.4, -123], [46, -124], [42, -124.4], [40, -124.3], [34.5, -120.6], [32.5, -117.1], [32.7, -114.7], [31.3, -111],
  [31.3, -108.2], [31.8, -106.5], [29.5, -104.5], [29.8, -102], [26, -97.2], [28, -96.5], [29.5, -94.5], [29.7, -90], [30.3, -88], [30.2, -85.5], [29, -83], [25.2, -81],
  [26.8, -80], [30.5, -81.4], [32, -80.8], [35.2, -75.5], [37, -76], [39, -74.5], [41, -72], [41.5, -70], [43.5, -70], [45, -67], [47.3, -68.3], [45, -71.5], [45, -74.8],
  [43.3, -79], [42, -83], [43, -82.4], [45.5, -84], [46.5, -84.5], [47.5, -89], [48.5, -92], [49, -95]];
const inPoly = (x: number, y: number, P: [number, number][]) => {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [yi, xi] = P[i], [yj, xj] = P[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const USA_PTS = (() => {
  const pts: [number, number][] = [];
  for (let lat = 25.4; lat <= 49; lat += 0.95) for (let lon = -124.5; lon <= -67; lon += 0.95 / Math.cos((38 * Math.PI) / 180)) if (inPoly(lon, lat, USA)) pts.push([lat, lon]);
  return pts;
})();
export const UsaDots: React.FC<{ x: number; y: number; w: number; at: number; color?: string; dot?: number }> = ({ x, y, w, at, color = PN.work, dot = 9 }) => {
  const f = useCurrentFrame();
  const sx = w / (124.7 - 66.5), k = Math.cos((38 * Math.PI) / 180);
  const h = (49.5 - 24.8) * sx / k;
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      {USA_PTS.map(([lat, lon], i) => {
        const px = (lon + 124.7) * sx, py = (49.5 - lat) * sx / k;
        const a = interpolate(f, [at + (px / w) * 16, at + (px / w) * 16 + 6], [0, 1], clamp);
        return <circle key={i} cx={px} cy={py} r={dot / 2} fill={color} opacity={a} />;
      })}
    </svg>
  );
};

export const SkyField: React.FC<{ x: number; y: number; w: number; h: number; at: number; n?: number; color?: string; seed?: number; fill?: number }> = ({
  x, y, w, h, at, n = 1400, color = PN.sky, seed = 11, fill = 20,
}) => {
  const f = useCurrentFrame(); const R = rng(seed);
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      {Array.from({ length: n }, (_, i) => {
        const px = R() * w, py = R() * h, d = R();
        const a = interpolate(f, [at + d * fill, at + d * fill + 5], [0, 1], clamp);
        return <circle key={i} cx={px} cy={py} r={2.6} fill={color} opacity={0.75 * a} />;
      })}
    </svg>
  );
};

export const YearRing: React.FC<{ x: number; y: number; size: number; at: number; fillA: number; fillB: number; color?: string; children?: React.ReactNode }> = ({
  x, y, size, at, fillA, fillB, color = PN.life, children,
}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const p = interpolate(f, [fillA, fillB], [0, 1], { ...clamp, easing: ease.inOut });
  const lit = Math.floor(p * 365);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: size, height: size, transform: `translate(-50%,-50%) scale(${0.85 + 0.15 * o})`, opacity: o }}>
      <svg width={size} height={size} viewBox="-100 -100 200 200" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {Array.from({ length: 365 }, (_, i) => <line key={i} x1={0} y1={-96} x2={0} y2={i % 30 === 0 ? -80 : -86} strokeWidth={i % 30 === 0 ? 2.2 : 1.3}
          stroke={i < lit ? color : "rgba(255,255,255,.28)"} transform={`rotate(${(i * 360) / 365})`} style={{ filter: i < lit && i === lit - 1 ? `drop-shadow(0 0 4px ${color})` : undefined }} />)}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>{children}</div>
    </div>
  );
};

export const TickRow: React.FC<{ x: number; y: number; n: number; at: number; step?: number; size?: number; gap?: number; color?: string }> = ({ x, y, n, at, step = 2, size = 34, gap = 14, color = "#FFD08A" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", gap }}>
      {Array.from({ length: n }, (_, i) => {
        const k = interpolate(f, [at + i * step, at + i * step + 6], [0, 1], { ...clamp, easing: ease.back });
        return <div key={i} style={{ width: size, height: size, borderRadius: "50%", background: k > 0.5 ? color : "rgba(255,255,255,.15)", transform: `scale(${0.6 + 0.4 * k})`,
          boxShadow: k > 0.5 ? `0 0 ${18 * k}px ${color}` : undefined, border: "2px solid rgba(255,255,255,.35)" }} />;
      })}
    </div>
  );
};

export const GrowBars: React.FC<{ x: number; y: number; at: number; n?: number; h?: number; bw?: number; gap?: number; color?: string; labels?: string[] }> = ({
  x, y, at, n = 7, h = 360, bw = 90, gap = 30, color = PN.care, labels = [],
}) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: n * (bw + gap), height: h + 70 }}>
      <div style={{ position: "absolute", left: -20, right: gap - 20, top: h, height: 4, background: "rgba(255,255,255,.6)" }} />
      {Array.from({ length: n }, (_, i) => {
        const g = interpolate(f, [at + i * 5, at + i * 5 + 12], [0, 1], { ...clamp, easing: ease.out });
        const bh = h * (0.55 + 0.45 * (i / (n - 1))) * g;
        return <div key={i} style={{ position: "absolute", left: i * (bw + gap), top: h - bh, width: bw, height: bh, borderRadius: "10px 10px 0 0",
          background: i === n - 1 ? color : `${color}88`, boxShadow: i === n - 1 ? `0 0 26px ${color}` : undefined }}>
          {labels[i] && <div style={{ position: "absolute", top: bh + 16, width: bw + gap, left: -gap / 2, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 38,
            color: "#fff", opacity: g }}>{labels[i]}</div>}
        </div>;
      })}
    </div>
  );
};
