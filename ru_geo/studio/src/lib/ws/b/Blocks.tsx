import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { CITIES, City, LAND, RUSSIA } from "../data/russia";
import { EarthCam, earthToScreen } from "../Earth";
import { C, FONT, WS, clamp, ease, hm } from "../theme";

/**
 * Builder-B kit for ws chapters 4–7 (МИЛЛИАРД ПОХОДОВ / КАК ЖИВУТ ДРУГИЕ / НАШ РАСЧЁТ / ФИНАЛ).
 *  CityMapB    — the 173-city map with pop-in by population rank and a SUNSET mode (dot lit while the sun is still up).
 *  PeopleRow   — 10 figures = 10 townspeople; `dark` of them in night blue («4 из 10 → 9 из 10»), changes one figure at a time.
 *  DayBar      — SP12 «свет переезжает»: one daylight bar on a 6:00–20:00 clock line, slides by `shift` hours, can't stretch.
 *  CountryCard — SP10 compact country card: footage + one plate (locator globe disc + country + sub), same system everywhere.
 *  EarthPoly   — lat/lon polygon / polyline drawn over EarthScene (time-zone strips, meridians) with the same projection.
 *  JournalPage — own mock of a journal page (title text only, no logo), 2.5D on a dark desk.
 *  Figure      — small standing person silhouette (used by PeopleRow).
 */

// ───────────────────────── CityMapB ─────────────────────────
export const CityMapB: React.FC<{
  clock: number; shift?: number; cam?: [number, number, number]; shown?: number; mode?: "sunrise" | "sunset"; highlight?: (c: City) => boolean;
  children?: React.ReactNode; polar?: number; dim?: number;
}> = ({ clock, shift = 0, cam = [1, 960, 540], shown = 999, mode = "sunrise", highlight, children, polar = 0.7, dim = 0 }) => {
  const f = useCurrentFrame();
  const [k, cx, cy] = cam;
  const T = `translate(${960 - cx * k}px, ${540 - cy * k}px) scale(${k})`;
  const sorted = [...CITIES].sort((a, b) => b.pop - a.pop);
  const lc = WS.dotLit, dc = WS.dotDark;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 75% at 50% 45%, ${WS.navy} 0%, ${WS.navyEdge} 100%)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: T, transformOrigin: "0 0" }}>
        <svg width={1920} height={1080} style={{ overflow: "visible" }}>
          <defs>
            <radialGradient id="cmbGlow"><stop offset="0" stopColor={lc} stopOpacity="0.9" /><stop offset="0.35" stopColor={lc} stopOpacity="0.35" /><stop offset="1" stopColor={lc} stopOpacity="0" /></radialGradient>
            <linearGradient id="cmbLand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B3A5E" /><stop offset="1" stopColor="#10263F" /></linearGradient>
          </defs>
          <path d={LAND} fill={WS.landDim} stroke="rgba(120,160,210,0.12)" strokeWidth={1 / k} />
          <path d={RUSSIA} fill="url(#cmbLand)" stroke={WS.landEdge} strokeWidth={2.2 / k} strokeLinejoin="round" />
          {sorted.map((c, i) => {
            const app = Math.max(0, Math.min(1, shown - i));
            if (app <= 0) return null;
            const pop = app < 1 ? 1 + 0.6 * Math.sin(Math.PI * app) : 1;
            let lit = 0;
            if (mode === "sunrise") { const sr = c.sr === null ? null : c.sr + shift; lit = sr === null ? 0 : interpolate(clock, [sr - 0.02, sr + 0.06], [0, 1], clamp); }
            else { const ss = (c as any).ss === null || (c as any).ss === undefined ? null : (c as any).ss + shift; lit = ss === null ? 0 : interpolate(clock, [ss - 0.06, ss + 0.02], [1, 0], clamp); }
            const r = ((2.4 + Math.sqrt(c.pop) * 0.12) / Math.sqrt(k)) * pop * app;
            const hi = highlight ? highlight(c) : false;
            const pulse = hi ? 0.5 + 0.5 * Math.sin(f / 4 + i) : 0;
            return (
              <g key={c.n} opacity={1 - dim * (hi ? 0 : 0.75)}>
                {lit > 0 && <circle cx={c.x} cy={c.y} r={r * (3.2 + 0.8 * lit)} fill="url(#cmbGlow)" opacity={lit} />}
                {c.sr === null && polar > 0 && <circle cx={c.x} cy={c.y} r={r * 1.7} fill="none" stroke="#7FB2E8" strokeWidth={1.6 / k} strokeDasharray={`${3 / k} ${3 / k}`} opacity={polar} />}
                <circle cx={c.x} cy={c.y} r={r} fill={lit > 0.5 ? lc : dc} stroke={hi ? "#00D8D8" : "rgba(0,0,0,.5)"} strokeWidth={(hi ? 3 : 1) / k} />
                {hi && <circle cx={c.x} cy={c.y} r={r * (2 + pulse)} fill="none" stroke="#00D8D8" strokeWidth={2.2 / k} opacity={0.4 + 0.5 * (1 - pulse)} />}
              </g>
            );
          })}
        </svg>
        {children}
      </div>
    </AbsoluteFill>
  );
};
/** Screen position of a city on CityMapB with camera `cam`. */
export const cityXY = (name: string, cam: [number, number, number]) => {
  const c = CITIES.find((x) => x.n === name)!; const [k, cx, cy] = cam;
  return { x: 960 + (c.x - cx) * k, y: 540 + (c.y - cy) * k, c };
};

// ───────────────────────── Figure / PeopleRow ─────────────────────────
export const Figure: React.FC<{ x: number; y: number; h: number; dark: number; pop?: number }> = ({ x, y, h, dark, pop = 0 }) => {
  const warm = "#FFC861", cool = "#3B5A80";
  const col = dark > 0.5 ? cool : warm;
  const s = h / 100;
  return (
    <g transform={`translate(${x},${y}) scale(${s * (1 + 0.12 * pop)})`}>
      {dark < 0.5 && <circle cx={0} cy={-55} r={70} fill={warm} opacity={0.16} />}
      <circle cx={0} cy={-86} r={13} fill={col} />
      <path d="M-20,-68 Q0,-74 20,-68 L24,-30 L14,-30 L12,0 L2,0 L0,-24 L-2,0 L-12,0 L-14,-30 L-24,-30 Z" fill={col} />
      {dark > 0.5 && <circle cx={0} cy={-86} r={13} fill="none" stroke="#9fc2ee" strokeWidth={1.5} opacity={0.6} />}
    </g>
  );
};
/** 10 figures in a row; `dark` = how many (float: the change runs left→right one figure at a time). */
export const PeopleRow: React.FC<{ x: number; y: number; w: number; h?: number; dark: number; appear?: number }> = ({ x, y, w, h = 150, dark, appear = 1 }) => {
  const gap = w / 10;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {Array.from({ length: 10 }, (_, i) => {
        const a = Math.max(0, Math.min(1, appear * 10 - i));
        const d = Math.max(0, Math.min(1, dark - i));
        return <g key={i} opacity={a}><Figure x={x + gap * (i + 0.5)} y={y + (1 - a) * 30} h={h} dark={d} pop={Math.sin(Math.PI * d)} /></g>;
      })}
    </svg>
  );
};

// ───────────────────────── DayBar (SP12) ─────────────────────────
/** Clock line 6:00–20:00 at y; daylight bar from sr to ss (+shift). Markers: [{at, to, label}] (clock hours) drawn under the line. */
export const DayBar: React.FC<{
  sr: number; ss: number; shift: number; y?: number; x0?: number; x1?: number; t0?: number; t1?: number; open?: number;
  markers?: { at: number; to: number; label: string; color?: string; o?: number }[]; showTimes?: number; caption?: React.ReactNode;
}> = ({ sr, ss, shift, y = 560, x0 = 140, x1 = 1780, t0 = 6, t1 = 20, open = 1, markers = [], showTimes = 1, caption }) => {
  const X = (t: number) => x0 + ((t - t0) / (t1 - t0)) * (x1 - x0);
  const a = X(sr + shift), b = X(ss + shift);
  const H = 120;
  const ticks = Array.from({ length: (t1 - t0) / 2 + 1 }, (_, i) => t0 + i * 2);
  const wHalf = (b - a) / 2, mid = (a + b) / 2;
  return (
    <AbsoluteFill>
      {/* night track */}
      <div style={{ position: "absolute", left: x0, top: y - H / 2, width: (x1 - x0) * open, height: H, borderRadius: 24, background: "linear-gradient(180deg,#0b1b33,#06101f)",
        border: "2px solid rgba(140,175,225,.25)", boxShadow: "inset 0 6px 20px rgba(0,0,0,.6)" }} />
      {/* daylight */}
      <div style={{ position: "absolute", left: mid - wHalf * open, top: y - H / 2 + 8, width: 2 * wHalf * open, height: H - 16, borderRadius: 18,
        background: `linear-gradient(90deg, ${WS.sunDeep} 0%, ${WS.sun} 14%, #FFE1A6 50%, ${WS.sun} 86%, ${WS.sunDeep} 100%)`,
        boxShadow: "0 0 40px rgba(255,180,80,.55), 0 0 90px rgba(255,150,60,.3)" }} />
      {/* ticks */}
      {ticks.map((t) => (
        <div key={t} style={{ position: "absolute", left: X(t), top: y + H / 2 + 14, transform: "translateX(-50%)", textAlign: "center", opacity: open }}>
          <div style={{ width: 3, height: 18, background: "rgba(255,255,255,.55)", margin: "0 auto 6px" }} />
          <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: "rgba(255,255,255,.8)", fontVariantNumeric: "tabular-nums" }}>{t}:00</div>
        </div>
      ))}
      {/* edge times (only at rest) */}
      {showTimes > 0 && [[a, sr + shift], [b, ss + shift]].map(([px, t], i) => (
        <div key={i} style={{ position: "absolute", left: px, top: y - H / 2 - 70, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 48,
          color: "#fff", opacity: showTimes, textShadow: "0 3px 12px rgba(0,0,0,.9)", fontVariantNumeric: "tabular-nums" }}>{hm(t)}</div>
      ))}
      {markers.map((m, i) => (
        <div key={i} style={{ position: "absolute", left: X(m.at), top: y + H / 2 + 100, width: X(m.to) - X(m.at), opacity: m.o ?? 1 }}>
          <div style={{ height: 8, borderRadius: 4, background: m.color ?? C.tealBright }} />
          <div style={{ marginTop: 12, fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "#fff", whiteSpace: "nowrap", textShadow: "0 3px 12px rgba(0,0,0,.9)",
            transform: X(m.at) > 1200 ? "translateX(calc(-100% + " + (X(m.to) - X(m.at)) + "px))" : undefined }}>{m.label}</div>
        </div>
      ))}
      {caption}
    </AbsoluteFill>
  );
};

// ───────────────────────── CountryCard (SP10) ─────────────────────────
/**
 * One plate (top-left) on top of the footage: locator disc (a crop of our own Earth render, public/ws/b/loc_*.jpg) with a pin,
 * the country/place in heavy caps, one sub line. All four countries use this exact plate. `at` = local frame it unfolds.
 */
export const CountryCard: React.FC<{ img: string; pos: [number, number]; span?: number; title: string; sub?: string; at: number; x?: number; y?: number; out?: number }> = ({
  img, pos, span = 900, title, sub, at, x = 80, y = 80, out = 99999,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const o = Math.min(k, interpolate(f, [out, out + 8], [1, 0], clamp));
  const D = 170;
  const pin = interpolate(f, [at + 8, at + 16], [0, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: 28, padding: "18px 40px 18px 18px", borderRadius: D,
      background: WS.plate, border: `1.5px solid ${WS.plateEdge}`, boxShadow: "0 16px 44px rgba(0,0,0,.55)", opacity: o, transform: `translateX(${(1 - k) * -30}px)` }}>
      <div style={{ position: "relative", width: D, height: D, borderRadius: "50%", overflow: "hidden", border: "3px solid rgba(255,255,255,.35)", background: "#020610" }}>
        <Img src={staticFile(img)} style={{ position: "absolute", filter: "brightness(1.6) saturate(1.2)", width: 1920 * (D / span), left: D / 2 - pos[0] * (D / span), top: D / 2 - pos[1] * (D / span) }} />
        <div style={{ position: "absolute", left: D / 2 - 11, top: D / 2 - 11, width: 22, height: 22, borderRadius: "50%", background: C.lime, border: "3px solid #fff",
          transform: `scale(${pin})`, boxShadow: `0 0 18px ${C.lime}` }} />
      </div>
      <div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 58, color: "#fff", lineHeight: 1, letterSpacing: 1 }}>{title}</div>
        {sub && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: "rgba(255,255,255,.8)", marginTop: 8 }}>{sub}</div>}
      </div>
    </div>
  );
};

// ───────────────────────── EarthPoly ─────────────────────────
/** Polygon (closed) or polyline in lat/lon drawn over EarthScene with the same camera. Points behind the globe are skipped. */
export const EarthPoly: React.FC<{ pts: [number, number][]; cam: EarthCam; fill?: string; stroke?: string; width?: number; dash?: string; closed?: boolean; o?: number }> = ({
  pts, cam, fill = "none", stroke = "#fff", width = 3, dash, closed = true, o = 1,
}) => {
  const P = pts.map(([la, lo]) => earthToScreen(la, lo, cam, 0.006)).filter((p) => p.visible);
  if (P.length < 2) return null;
  const d = P.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join("") + (closed ? "Z" : "");
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: o }}>
      <path d={d} fill={fill} stroke={stroke} strokeWidth={width} strokeDasharray={dash} strokeLinejoin="round" style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,.6))" }} />
    </svg>
  );
};
/** Lat/lon rectangle densified (so edges follow the sphere). */
export const llBox = (la0: number, la1: number, lo0: number, lo1: number, n = 24): [number, number][] => {
  const out: [number, number][] = [];
  for (let i = 0; i <= n; i++) out.push([la0, lo0 + ((lo1 - lo0) * i) / n]);
  for (let i = 0; i <= n; i++) out.push([la0 + ((la1 - la0) * i) / n, lo1]);
  for (let i = 0; i <= n; i++) out.push([la1, lo1 - ((lo1 - lo0) * i) / n]);
  for (let i = 0; i <= n; i++) out.push([la1 - ((la1 - la0) * i) / n, lo0]);
  return out;
};
export const meridian = (lon: number, la0: number, la1: number, n = 30): [number, number][] => Array.from({ length: n + 1 }, (_, i) => [la0 + ((la1 - la0) * i) / n, lon]);

// ───────────────────────── JournalPage ─────────────────────────
export const JournalPage: React.FC<{ at?: number; rot?: [number, number, number]; scale?: number; x?: number; y?: number; highlight?: number }> = ({
  at = 0, rot = [24, -8, 4], scale = 1, x = 960, y = 560, highlight = 0,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const serif = "Georgia, 'Times New Roman', serif";
  const lines = Array.from({ length: 13 }, (_, i) => 0.55 + 0.45 * random(`jl${i}`));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, perspective: 1600 }}>
      <div style={{ position: "absolute", left: -380, top: -500, width: 760, height: 1000, transformStyle: "preserve-3d",
        transform: `scale(${scale}) rotateX(${rot[0]}deg) rotateY(${rot[1]}deg) rotateZ(${rot[2]}deg) translateY(${(1 - k) * 80}px)`, opacity: k }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg,#f8f6f0,#e6e1d6)", borderRadius: 6,
          boxShadow: "0 40px 80px rgba(0,0,0,.6), 0 2px 0 rgba(255,255,255,.7) inset", padding: "56px 60px", boxSizing: "border-box" }}>
          <div style={{ fontFamily: serif, fontSize: 64, fontWeight: 700, color: "#1d2a3a", letterSpacing: 1 }}>Current Biology</div>
          <div style={{ height: 5, background: "#c0392b", margin: "16px 0 30px", width: 220 }} />
          <div style={{ fontFamily: FONT.small, fontSize: 26, color: "#6b6f76", letterSpacing: 3 }}>REPORT · 29 OCTOBER 2026</div>
          <div style={{ fontFamily: serif, fontSize: 46, lineHeight: 1.16, color: "#141a22", marginTop: 26, fontWeight: 700 }}>
            Over a billion more dark-morning school commutes for K–12 children under the Sunshine Protection Act</div>
          <div style={{ fontFamily: FONT.small, fontSize: 24, color: "#5b6068", marginTop: 26 }}>University of Washington</div>
          <div style={{ marginTop: 34 }}>
            {lines.map((w, i) => <div key={i} style={{ height: 12, width: `${w * 100}%`, background: i === 9 ? `rgba(215,224,18,${0.25 + 0.6 * highlight})` : "rgba(30,40,55,.18)", borderRadius: 3, marginBottom: 14 }} />)}
          </div>
        </div>
      </div>
    </div>
  );
};

/** Soft desk-lamp pool background for paper / object close-ups. */
export const DeskBg: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 55% 60% at 50% 50%, #3a2c1e 0%, #15100b 55%, #050403 100%)" }} />
);
