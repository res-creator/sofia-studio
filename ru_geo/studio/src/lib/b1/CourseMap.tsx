import { getLength, getPointAtLength } from "@remotion/paths";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { C, FONT, MICRO, ease } from "../theme";

/**
 * Race-course map of the route (chapter «ТРАССА»): race-broadcast map style, NOT anatomy. A 3600×3000 terrain sheet
 * (tools/b1/make_map.py → public/img/b1/course_map.jpg) lies on a 3D plane under a perspective camera; the route, runner
 * GPS dots and checkpoint gates are drawn on top in map coordinates. Gates and stat flags are screen-space billboards
 * projected with the same camera (projectMap) so they stand upright and stay crisp. Tilt-shift DOF via a masked backdrop blur.
 */
export const MAP = { w: 3600, h: 3000 };
export const ROUTE = {
  main: "M1800 2900 C1800 2700 1760 2600 1790 2400 S1800 2200 1800 2100 C1800 1900 1820 1700 1800 1500 C1790 1300 1800 1150 1800 1080",
  right: "M1800 1080 C1950 1040 2150 1060 2300 1010 C2480 950 2550 1040 2700 980 C2850 920 2820 800 2960 720 C3080 650 3150 600 3250 520",
  left: "M1800 1080 C1650 1040 1450 1060 1300 1010 C1120 950 1050 1040 900 980 C750 920 780 800 640 720 C520 650 450 600 350 520",
};
export const GATES = {
  acid: { x: 1790, y: 2520, label: "КИСЛОТА", n: 1 },
  sieve: { x: 1800, y: 2150, label: "СИТО", n: 2 },
  tubeR: { x: 2300, y: 1010, label: "ТРУБА", n: 3 },
  tubeL: { x: 1300, y: 1010, label: "ТРУБА", n: 3 },
};
export const EGG = { x: 2960, y: 720 };
const LEN = { main: getLength(ROUTE.main), right: getLength(ROUTE.right), left: getLength(ROUTE.left) };
/** Point on the whole course: s in [0, main+branch] along main then right (side=1) or left (side=-1) branch. */
export const coursePoint = (s: number, side: 1 | -1 = 1) => {
  if (s <= LEN.main) return getPointAtLength(ROUTE.main, Math.max(0, s));
  const b = side === 1 ? ROUTE.right : ROUTE.left, L = side === 1 ? LEN.right : LEN.left;
  return getPointAtLength(b, Math.min(L, s - LEN.main));
};
export const COURSE_LEN = { main: LEN.main, branch: LEN.right };
/** distance along main route of a gate (approx, by y) */
export const sAtY = (y: number) => {
  let lo = 0, hi = LEN.main;
  for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (getPointAtLength(ROUTE.main, m).y > y) lo = m; else hi = m; }
  return lo;
};

export type MapCam = { x: number; y: number; zoom: number; tilt: number; rot: number };
const P = 1500, OX = 960, OY = 560;
export const mixCam = (a: MapCam, b: MapCam, k: number): MapCam => ({
  x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, zoom: a.zoom * Math.pow(b.zoom / a.zoom, k), tilt: a.tilt + (b.tilt - a.tilt) * k, rot: a.rot + (b.rot - a.rot) * k,
});
/** map point → screen (x, y, scale) with the same camera as the CSS plane */
export function projectMap(mx: number, my: number, cam: MapCam, mz = 0) {
  let vx = (mx - cam.x) * cam.zoom, vy = (my - cam.y) * cam.zoom; const vz = mz * cam.zoom;
  const r = (cam.rot * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  [vx, vy] = [vx * c - vy * s, vx * s + vy * c];
  const a = (cam.tilt * Math.PI) / 180;
  const y2 = vy * Math.cos(a) - vz * Math.sin(a), z2 = vy * Math.sin(a) + vz * Math.cos(a);
  const X = vx + OX, Y = y2 + OY, k = P / (P - z2);
  return { x: OX + (X - OX) * k, y: OY + (Y - OY) * k, s: k };
}

export type Dots = { n: number; seed: string; speed: number; t: number; survive: (i: number) => number; side?: (i: number) => 1 | -1; from?: number; spread?: number };
/** GPS runner dots: dot i sits at s = from + (phase_i + t*speed_i), and vanishes past its survive(i) distance (drops out). */
const RunnerDots: React.FC<{ d: Dots }> = ({ d }) => {
  const els: React.ReactNode[] = [];
  for (let i = 0; i < d.n; i++) {
    const ph = random(`${d.seed}p${i}`), sp = 0.75 + 0.5 * random(`${d.seed}v${i}`);
    const sp0 = d.spread ?? 900; const s = (d.from ?? 0) + ((ph * sp0 + d.t * d.speed * sp) % sp0);
    const lim = d.survive(i);
    const fade = interpolate(s, [lim - 40, lim], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    if (fade <= 0) continue;
    const p = coursePoint(Math.min(s, COURSE_LEN.main + COURSE_LEN.branch), d.side ? d.side(i) : 1);
    const off = (random(`${d.seed}o${i}`) - 0.5) * 34;
    const lead = random(`${d.seed}l${i}`) < 0.06;
    els.push(<circle key={i} cx={p.x + off} cy={p.y + off * 0.6} r={lead ? 11 : 7} fill={lead ? C.lime : "#EFFFFF"} opacity={fade * (lead ? 1 : 0.85)} />);
  }
  return <g filter="url(#dotglow)">{els}</g>;
};

export const CourseMap: React.FC<{
  cam: MapCam; draw?: number; branches?: number; leftBranch?: number; dots?: Dots[]; dof?: number; dim?: number; unknown?: number;
  children?: React.ReactNode; overlay?: React.ReactNode; eggGlow?: number;
}> = ({ cam, draw = 1, branches = 1, leftBranch, dots = [], dof = 1, dim = 0, unknown = 0, children, overlay, eggGlow = 1 }) => {
  const f = useCurrentFrame();
  const dashLen = (L: number, k: number) => ({ strokeDasharray: `${L} ${L}`, strokeDashoffset: L * (1 - k) });
  const lb = leftBranch ?? branches;
  const road = (d: string, L: number, k: number, key: string, dashed = false) => (
    <g key={key}>
      <path d={d} stroke="rgba(5,10,12,.75)" strokeWidth={58} fill="none" strokeLinecap="round" style={dashLen(L, k)} />
      <path d={d} stroke="rgba(215,224,18,.22)" strokeWidth={44} fill="none" strokeLinecap="round" style={dashLen(L, k)} filter="url(#roadglow)" />
      <path d={d} stroke={C.lime} strokeWidth={14} fill="none" strokeLinecap="round" style={dashed ? { strokeDasharray: "36 30" } : dashLen(L, k)} />
      <path d={d} stroke="rgba(10,14,16,.9)" strokeWidth={3} fill="none" strokeDasharray="22 26" style={{ opacity: k > 0.98 ? 1 : 0 }} />
    </g>
  );
  const rad = (cam.rot * Math.PI) / 180;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 70%, #13232a 0%, #0a1519 60%, #050a0c 100%)", overflow: "hidden" }}>
      <AbsoluteFill style={{ perspective: P, perspectiveOrigin: `${OX}px ${OY}px` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: MAP.w, height: MAP.h, transformOrigin: "0 0",
          transform: `translate(${OX}px, ${OY}px) rotateX(${cam.tilt}deg) rotateZ(${cam.rot}deg) scale(${cam.zoom}) translate(${-cam.x}px, ${-cam.y}px)`,
          WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 72%, rgba(0,0,0,0) 100%)", maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 72%, rgba(0,0,0,0) 100%)" }}>
          <Img src={staticFile("img/b1/course_map.jpg")} style={{ position: "absolute", inset: 0, width: MAP.w, height: MAP.h }} />
          {/* warm glow where the egg waits (breathing) */}
          <div style={{ position: "absolute", left: EGG.x - 420, top: EGG.y - 420, width: 840, height: 840, borderRadius: "50%", opacity: eggGlow * (0.75 + 0.25 * Math.sin(f / 18)),
            background: `radial-gradient(circle, rgba(255,200,110,.55) 0%, rgba(255,181,71,.18) 40%, rgba(255,181,71,0) 70%)` }} />
          <svg width={MAP.w} height={MAP.h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <defs>
              <filter id="roadglow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="16" /></filter>
              <filter id="dotglow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            {road(ROUTE.main, LEN.main, draw, "m")}
            {branches > 0 && road(ROUTE.right, LEN.right, branches, "r", unknown > 0)}
            {lb > 0 && road(ROUTE.left, LEN.left, lb, "l", unknown > 0)}
            {dots.map((d, i) => <RunnerDots key={i} d={d} />)}
            {children}
          </svg>
          {/* «точной карты нет»: fog eats the far part of the map */}
          {unknown > 0 && (
            <div style={{ position: "absolute", left: 0, top: 0, width: MAP.w, height: 1400, opacity: unknown,
              background: "linear-gradient(180deg, rgba(7,16,20,1) 0%, rgba(7,16,20,.92) 45%, rgba(7,16,20,0) 100%)" }} />
          )}
        </div>
      </AbsoluteFill>
      {/* tilt-shift depth of field: far part of the plane (top of frame) defocused */}
      {dof > 0 && <AbsoluteFill style={{ backdropFilter: `blur(${7 * dof}px)`, WebkitMaskImage: "linear-gradient(180deg, #000 0%, rgba(0,0,0,.6) 22%, rgba(0,0,0,0) 46%)", maskImage: "linear-gradient(180deg, #000 0%, rgba(0,0,0,.6) 22%, rgba(0,0,0,0) 46%)" }} />}
      {dof > 0 && <AbsoluteFill style={{ backdropFilter: `blur(${4 * dof}px)`, WebkitMaskImage: "linear-gradient(0deg, #000 0%, rgba(0,0,0,0) 18%)", maskImage: "linear-gradient(0deg, #000 0%, rgba(0,0,0,0) 18%)" }} />}
      {/* atmospheric haze at the horizon + soft key light */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,60,70,.55) 0%, rgba(20,60,70,0) 30%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 60% at 45% 60%, rgba(255,240,210,.07) 0%, rgba(0,0,0,0) 60%, rgba(0,0,0,.45) 100%)" }} />
      {dim > 0 && <AbsoluteFill style={{ background: `rgba(3,8,10,${dim})` }} />}
      {overlay}
      <div style={{ display: "none" }}>{rad}</div>
    </AbsoluteFill>
  );
};

/** Upright checkpoint gate (inflatable race arch look) standing on the map at (mx,my); `lit` 0..1 turns it on. */
export const MapGate: React.FC<{ cam: MapCam; mx: number; my: number; label: string; n?: number; lit?: number; start?: number; width?: number; color?: string; sub?: string }> = ({
  cam, mx, my, label, n, lit = 1, start = 0, width = 260, color = C.lime, sub,
}) => {
  const f = useCurrentFrame();
  const pop = interpolate(f, [start, start + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.back });
  const a = projectMap(mx - width / 2, my, cam), b = projectMap(mx + width / 2, my, cam), top = projectMap(mx, my, cam, 150);
  const cx = (a.x + b.x) / 2, w = Math.hypot(b.x - a.x, b.y - a.y), h = Math.max(30, (a.y + b.y) / 2 - top.y);
  if (pop <= 0) return null;
  const s = Math.max(0.8, Math.min(2.0, w / 260));
  return (
    <div style={{ position: "absolute", left: cx, top: (a.y + b.y) / 2, transform: `translate(-50%, -100%) scaleY(${pop})`, transformOrigin: "50% 100%", width: w, height: h * 1.25 }}>
      <svg width={w} height={h * 1.25} style={{ position: "absolute", inset: 0, overflow: "visible", filter: `drop-shadow(0 0 ${14 * lit}px ${color})` }}>
        <path d={`M${w * 0.04} ${h * 1.25}V${h * 0.3}Q${w * 0.04} ${h * 0.05} ${w * 0.2} ${h * 0.05}H${w * 0.8}Q${w * 0.96} ${h * 0.05} ${w * 0.96} ${h * 0.3}V${h * 1.25}`}
          stroke={lit > 0.5 ? color : "rgba(255,255,255,.6)"} strokeWidth={Math.max(5, 10 * s)} fill="none" strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: "50%", top: -h * 0.02, transform: `translate(-50%, -60%) scale(${s})`, transformOrigin: "50% 100%", whiteSpace: "nowrap",
        display: "flex", alignItems: "stretch", fontFamily: FONT.head, filter: "drop-shadow(0 8px 16px rgba(0,0,0,.6))" }}>
        {n !== undefined && <div style={{ background: lit > 0.5 ? color : "#cfd6d8", color: "#0B0F14", fontWeight: 900, fontSize: 38, padding: "6px 14px" }}>{n}</div>}
        <div style={{ background: "rgba(8,12,18,.88)", color: "#fff", fontWeight: 900, fontSize: 36, padding: "4px 18px", letterSpacing: 2 }}>{label}</div>
      </div>
      {sub && <div style={{ position: "absolute", left: "50%", top: h * 1.3, transform: `translateX(-50%) scale(${s})`, transformOrigin: "50% 0", whiteSpace: "nowrap", fontFamily: FONT.head,
        fontWeight: 800, fontSize: 38, color: "#fff", textShadow: "0 3px 10px rgba(0,0,0,.9)" }}>{sub}</div>}
    </div>
  );
};

/** Stat flag pinned to a map point (leader line up to a panel), for counts at checkpoints. */
export const MapFlag: React.FC<{ cam: MapCam; mx: number; my: number; label: string; value: string; start?: number; side?: 1 | -1; up?: number; accent?: string; size?: number; to?: [number, number]; out?: number }> = ({
  cam, mx, my, label, value, start = 0, side = 1, up = 230, accent = C.lime, size = 64, to, out = 1e9,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease.out });
  const p = projectMap(mx, my, cam);
  const o = interpolate(f, [out, out + 8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (k <= 0 || o <= 0) return null;
  const ex = to ? p.x + (to[0] - p.x) * k : p.x + side * 90, ey = to ? p.y + (to[1] - p.y) * k : p.y - up * k;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", filter: "drop-shadow(0 3px 6px rgba(0,0,0,.7))" }}>
        <circle cx={p.x} cy={p.y} r={12} fill={accent} />
        <circle cx={p.x} cy={p.y} r={22 + 6 * Math.sin(f / 5)} fill="none" stroke={accent} strokeWidth={3} opacity={0.6} />
        <path d={`M${p.x} ${p.y}L${ex} ${ey}`} stroke="#fff" strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: ex, top: ey, transform: `translate(${side === 1 ? 0 : -100}%, -100%)`, clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`,
        display: "flex", background: "rgba(8,12,18,.86)", backdropFilter: "blur(6px)", filter: "drop-shadow(0 10px 24px rgba(0,0,0,.5))" }}>
        <div style={{ width: 10, background: accent }} />
        <div style={{ padding: "12px 24px 14px 18px", fontFamily: FONT.head }}>
          <div style={{ fontWeight: 800, fontSize: 38, color: "rgba(255,255,255,.66)", letterSpacing: 2 }}>{label}</div>
          <div style={{ fontWeight: 900, fontSize: size, lineHeight: 1.02, color: "#fff", whiteSpace: "nowrap" }}>{value}</div>
        </div>
      </div>
    </div>
  );
};
export const MAPCOL = { egg: MICRO.amber };
