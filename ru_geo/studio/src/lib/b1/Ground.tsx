import { interpolate, random, useCurrentFrame } from "remotion";
import { C, FONT, ease } from "../theme";
import { clamp } from "./util";

/**
 * Graphics painted INTO footage/photos: a projective (homography) CSS transform maps a flat w×h layer onto any 4-point quad
 * on the ground (road, track, table). `quadTransform` returns the matrix3d; <OnGround> renders children in that plane.
 */
type Pt = [number, number];
function solve(A: number[][], b: number[]) { // gaussian elimination, 8x8
  const n = b.length; const M = A.map((r, i) => [...r, b[i]]);
  for (let i = 0; i < n; i++) {
    let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r;
    [M[i], M[p]] = [M[p], M[i]];
    for (let r = 0; r < n; r++) if (r !== i) { const k = M[r][i] / M[i][i]; for (let c = i; c <= n; c++) M[r][c] -= k * M[i][c]; }
  }
  return M.map((r, i) => r[n] / r[i]);
}
export function quadTransform(w: number, h: number, q: [Pt, Pt, Pt, Pt]) { // q = TL, TR, BR, BL
  const src: Pt[] = [[0, 0], [w, 0], [w, h], [0, h]];
  const A: number[][] = [], b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i], [u, v] = q[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
  }
  const [a, bb, c, d, e, f, g, hh] = solve(A, b);
  return `matrix3d(${a},${d},0,${g},${bb},${e},0,${hh},0,0,1,0,${c},${f},0,1)`;
}
export const OnGround: React.FC<{ w: number; h: number; quad: [Pt, Pt, Pt, Pt]; children: React.ReactNode; blend?: string; opacity?: number }> = ({ w, h, quad, children, blend, opacity = 1 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transformOrigin: "0 0", transform: quadTransform(w, h, quad), mixBlendMode: blend as any, opacity }}>{children}</div>
);

/** Road-paint look for text/shapes: slightly worn edges (SVG turbulence mask), soft multiply into the surface. */
export const PaintFilter: React.FC<{ id: string; seed?: number }> = ({ id, seed = 3 }) => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035 0.09" numOctaves={3} seed={seed} result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -2.2 1.9" result="m" />
      <feComposite in="SourceGraphic" in2="m" operator="in" result="worn" />
      <feGaussianBlur in="worn" stdDeviation="0.8" />
    </filter>
  </svg>
);

/** Race bib (paper, safety-pin corners) with a rolling odometer number + «МЛН»; `roll` 0..1 speed (1 = blurred spin). */
export const RollingBib: React.FC<{ x: number; y: number; s: number; seed: string; start?: number; reroll?: number; w?: number; o?: number }> = ({ x, y, s, seed, start = 0, reroll = 1e9, w = 150, o = 1 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 8], [0, 1], { ...clamp, easing: ease.back });
  const h = w * 0.62;
  // two digits roll: fast spin, slow down to a value, then a jolt at `reroll` (spin again, settle on another value)
  const phase = f < reroll ? f - start : f - reroll;
  const v0 = 20 + Math.floor(random(seed + (f < reroll ? "a" : "b")) * 70);
  const settle = interpolate(phase, [0, 40], [0, 1], { ...clamp, easing: ease.out });
  const pos = v0 + (1 - settle) * 40 * (1 + random(seed + "s"));
  const digit = (p: number, i: number) => {
    const val = Math.floor(p / Math.pow(10, i)) % 10, frac = (p / Math.pow(10, i)) % 1;
    const blur = i === 0 ? Math.min(4, (1 - settle) * 6) : 0;
    return (
      <div key={i} style={{ position: "relative", width: w * 0.2, height: h * 0.62, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: (i === 0 ? -frac : 0) * h * 0.62, filter: blur > 0.3 ? `blur(${blur}px)` : undefined }}>
          {[val, (val + 1) % 10].map((d, j) => <div key={j} style={{ height: h * 0.62, lineHeight: `${h * 0.62}px`, textAlign: "center" }}>{d}</div>)}
        </div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s * k}) rotate(${-2 + 4 * random(seed + "r")}deg)`, opacity: o,
      width: w, height: h, background: "linear-gradient(170deg,#ffffff,#e9ece9)", borderRadius: 4, boxShadow: "0 6px 14px rgba(0,0,0,.35)", fontFamily: FONT.head,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#101317", fontWeight: 900 }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: h * 0.16, background: C.lime }} />
      <div style={{ display: "flex", alignItems: "baseline", fontSize: h * 0.56, marginTop: h * 0.1 }}>
        <div style={{ display: "flex" }}>{digit(pos, 1)}{digit(pos, 0)}</div>
        <span style={{ fontSize: h * 0.26, marginLeft: 4 }}>МЛН</span>
      </div>
      {[[6, 6], [w - 12, 6], [6, h - 12], [w - 12, h - 12]].map(([px, py], i) => (
        <div key={i} style={{ position: "absolute", left: px, top: py, width: 6, height: 6, borderRadius: 3, background: "#9aa0a6", boxShadow: "inset 0 1px 1px rgba(0,0,0,.5)" }} />
      ))}
    </div>
  );
};

/** Car fuel gauge (chrome bezel, glass, warm backlight) — needle angle from `level` (0 = E … 1 = F … >1 = into the reserve). */
export const FuelGauge: React.FC<{ x: number; y: number; r: number; level: number; reserve?: number; label?: string }> = ({ x, y, r, level, reserve = 0, label = "ЗАПАС" }) => {
  const a0 = -130, a1 = 50, aR = 100; // E … F … end of the reserve arc
  const ang = a0 + (a1 - a0) * Math.min(level, 1) + (level > 1 ? (aR - a1) * Math.min(1, level - 1) : 0);
  const pol = (a: number, rr: number) => [x + Math.sin((a * Math.PI) / 180) * rr, y - Math.cos((a * Math.PI) / 180) * rr];
  const arc = (from: number, to: number, rr: number) => { const [sx, sy] = pol(from, rr), [ex, ey] = pol(to, rr); return `M${sx} ${sy}A${rr} ${rr} 0 ${to - from > 180 ? 1 : 0} 1 ${ex} ${ey}`; };
  const [nx, ny] = pol(ang, r * 0.8), [tx, ty] = pol(ang + 180, r * 0.16);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id="fgface" cx="50%" cy="38%" r="70%"><stop offset="0%" stopColor="#1d2226" /><stop offset="100%" stopColor="#07090b" /></radialGradient>
        <linearGradient id="fgchrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#f4f6f8" /><stop offset="35%" stopColor="#7d858c" /><stop offset="55%" stopColor="#e2e6ea" /><stop offset="100%" stopColor="#3b4045" /></linearGradient>
        <linearGradient id="fgglass" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0%" stopColor="rgba(255,255,255,.22)" /><stop offset="45%" stopColor="rgba(255,255,255,0)" /></linearGradient>
        <filter id="fgglow"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      <circle cx={x} cy={y + 18} r={r * 1.14} fill="rgba(0,0,0,.55)" filter="url(#fgglow)" />
      <circle cx={x} cy={y} r={r * 1.12} fill="url(#fgchrome)" />
      <circle cx={x} cy={y} r={r * 1.0} fill="url(#fgface)" />
      {/* reserve arc (lime, beyond F) */}
      <path d={arc(a1 + 2, a1 + 2 + (aR - a1 - 2) * reserve, r * 0.86)} stroke={C.lime} strokeWidth={r * 0.1} fill="none" filter="url(#fgglow)" opacity={0.7} />
      <path d={arc(a1 + 2, a1 + 2 + (aR - a1 - 2) * reserve, r * 0.86)} stroke={C.lime} strokeWidth={r * 0.07} fill="none" />
      {Array.from({ length: 9 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / 8; const [p1x, p1y] = pol(a, r * 0.9), [p2x, p2y] = pol(a, i % 4 === 0 ? r * 0.7 : r * 0.78);
        return <path key={i} d={`M${p1x} ${p1y}L${p2x} ${p2y}`} stroke={i === 0 ? "#ff5a3c" : "#f3eee4"} strokeWidth={i % 4 === 0 ? 7 : 4} strokeLinecap="round" />; })}
      {[["E", a0], ["½", (a0 + a1) / 2], ["F", a1]].map(([t, a]) => { const [px, py] = pol(a as number, r * 0.55); return <text key={t as string} x={px} y={py + r * 0.06} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={r * 0.17} fill="#f3eee4">{t as string}</text>; })}
      {reserve > 0.05 && (() => { const [px, py] = pol(a1 + (aR - a1) * 0.55, r * 1.32); return <text x={px} y={py} textAnchor="start" fontFamily={FONT.head} fontWeight={900} fontSize={r * 0.2} fill={C.lime} opacity={Math.min(1, reserve * 2)}>{label}</text>; })()}
      <path d={`M${tx} ${ty}L${nx} ${ny}`} stroke="#ff6a2a" strokeWidth={r * 0.035} strokeLinecap="round" filter="url(#fgglow)" opacity={0.7} />
      <path d={`M${tx} ${ty}L${nx} ${ny}`} stroke="#ff7a3a" strokeWidth={r * 0.025} strokeLinecap="round" />
      <circle cx={x} cy={y} r={r * 0.09} fill="url(#fgchrome)" />
      <ellipse cx={x - r * 0.15} cy={y - r * 0.35} rx={r * 0.75} ry={r * 0.5} fill="url(#fgglass)" />
    </svg>
  );
};
