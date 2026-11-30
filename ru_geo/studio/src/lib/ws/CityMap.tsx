import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CITIES, City, LAND, RUSSIA } from "./data/russia";
import { FONT, WS, clamp, ease, hm } from "./theme";

/**
 * НАШ РАСЧЁТ map: 173 Russian cities ≥100k (calc/sun_final.json), dots sized by population, LIT warm once their sunrise has
 * passed at the running clock, cool/dark before. Clock = the city's OWN local clock time (so "8:00" means 8:00 on every city's
 * wall clock — the honest way to show "who sees the sun before school"). `shift` = +1 h for the "all clocks forward" scenario.
 * `cam` = [scale, cx, cy]: the map point (cx, cy) is put at frame centre. Labels (≥ 38 px) via <MapLabel/>.
 *   <CityMap clock={9.2} shift={0} cam={[1.3, 520, 420]} highlight={(c) => c.sr! + 0 >= 10} />
 */
export const sunrise = (c: City, shift = 0) => (c.sr === null ? null : c.sr + shift);
export const CityMap: React.FC<{
  clock: number; shift?: number; cam?: [number, number, number]; highlight?: (c: City) => boolean; dim?: number; children?: React.ReactNode;
  litColor?: string; darkColor?: string; polar?: boolean;
}> = ({ clock, shift = 0, cam = [1, 960, 540], highlight, dim = 0, children, litColor = WS.dotLit, darkColor = WS.dotDark, polar = true }) => {
  const f = useCurrentFrame();
  const [k, cx, cy] = cam;
  const T = `translate(${960 - cx * k}px, ${540 - cy * k}px) scale(${k})`;
  const sorted = [...CITIES].sort((a, b) => b.pop - a.pop);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 75% at 50% 45%, ${WS.navy} 0%, ${WS.navyEdge} 100%)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: T, transformOrigin: "0 0" }}>
        <svg width={1920} height={1080} style={{ overflow: "visible" }}>
          <defs>
            <radialGradient id="cmGlow"><stop offset="0" stopColor={litColor} stopOpacity="0.9" /><stop offset="0.35" stopColor={litColor} stopOpacity="0.35" /><stop offset="1" stopColor={litColor} stopOpacity="0" /></radialGradient>
            <linearGradient id="cmLand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B3A5E" /><stop offset="1" stopColor="#10263F" /></linearGradient>
          </defs>
          <path d={LAND} fill={WS.landDim} stroke="rgba(120,160,210,0.12)" strokeWidth={1 / k} />
          <path d={RUSSIA} fill="url(#cmLand)" stroke={WS.landEdge} strokeWidth={2.2 / k} strokeLinejoin="round" style={{ filter: "drop-shadow(0 10px 24px rgba(0,0,0,.6))" }} />
          {sorted.map((c, i) => {
            const sr = sunrise(c, shift);
            const lit = sr === null ? 0 : interpolate(clock, [sr - 0.02, sr + 0.06], [0, 1], clamp);
            const r = (2.4 + Math.sqrt(c.pop) * 0.12) / Math.sqrt(k);
            const hi = highlight ? highlight(c) : false;
            const pulse = hi ? 0.5 + 0.5 * Math.sin(f / 4 + i) : 0;
            return (
              <g key={c.n} opacity={1 - dim * (hi ? 0 : 0.7)}>
                {lit > 0 && <circle cx={c.x} cy={c.y} r={r * (3.2 + 0.8 * lit)} fill="url(#cmGlow)" opacity={lit} />}
                {sr === null && polar && <circle cx={c.x} cy={c.y} r={r * 1.6} fill="none" stroke="#7FB2E8" strokeWidth={1.4 / k} strokeDasharray={`${3 / k} ${3 / k}`} opacity={0.7} />}
                <circle cx={c.x} cy={c.y} r={r} fill={lit > 0.5 ? litColor : darkColor} stroke={hi ? "#00D8D8" : "rgba(0,0,0,.5)"} strokeWidth={(hi ? 3 : 1) / k} />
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

/** City label inside the map transform: pin + name (+ time), counter-scaled so text stays ≥ `size` px on screen. */
export const MapLabel: React.FC<{ city: string; at: number; k: number; side?: "left" | "right"; text?: string; size?: number }> = ({ city, at, k, side = "right", text, size = 40 }) => {
  const f = useCurrentFrame();
  const c = CITIES.find((x) => x.n === city);
  if (!c) return null;
  const o = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.out });
  const s = 1 / k;
  return (
    <div style={{ position: "absolute", left: c.x, top: c.y, transform: `scale(${s})`, transformOrigin: "0 0", opacity: o }}>
      <div style={{ position: "absolute", left: side === "right" ? 18 : undefined, right: side === "left" ? 18 : undefined, top: -size * 0.68, whiteSpace: "nowrap",
        fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,.95), 0 0 2px #000",
        transform: `translateX(${(1 - o) * (side === "right" ? -10 : 10)}px)` }}>{text ?? `${c.n}${c.sr !== null ? "  " + hm(c.sr) : ""}`}</div>
    </div>
  );
};

/** Wall-clock plate for the map scenes («8:00» → «10:00»), digits change only on whole minutes (no blur, no glyph noise). */
export const MapClock: React.FC<{ clock: number; x?: number; y?: number; label?: string; size?: number }> = ({ clock, x = 90, y = 80, label = "время на часах", size = 96 }) => {
  const m = Math.floor(clock * 60 + 1e-6);
  const t = `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
  return (
    <div style={{ position: "absolute", left: x, top: y, padding: "14px 30px 18px", borderRadius: 26, background: WS.plate, border: `1.5px solid ${WS.plateEdge}`,
      boxShadow: "0 14px 40px rgba(0,0,0,.5)" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, color: "#fff", lineHeight: 1, fontVariantNumeric: "tabular-nums", letterSpacing: -1 }}>{t}</div>
      <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 36, color: "rgba(255,255,255,.75)", marginTop: 6 }}>{label}</div>
    </div>
  );
};
