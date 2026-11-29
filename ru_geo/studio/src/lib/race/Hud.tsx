import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, RACE, ease } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const k = (f: number, a: number, d: number, e = ease.out) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: e });

/**
 * Race-broadcast HUD (race world). Screen-locked like a real TV sports graphic; big and legible (no tiny pills):
 * smallest text 28 px, values 64–120 px. All parts wipe in (clip-path) instead of popping, and keep a slow internal motion.
 */

/** Top-left "bug": red LIVE dot, event title, running race clock (hh:mm:ss.t from `clockFrom` seconds). */
export const HudBug: React.FC<{ title: string; start?: number; clockFrom?: number; x?: number; y?: number; clock?: boolean }> = ({
  title, start = 0, clockFrom = 0, x = 64, y = 56, clock = true,
}) => {
  const f = useCurrentFrame();
  const w = k(f, start, 10);
  const t = Math.max(0, clockFrom + f / 30); // clock = film time of the shot start + local time (continuous across cuts)
  const hh = Math.floor(t / 3600), mm = Math.floor((t % 3600) / 60), ss = Math.floor(t % 60), ds = Math.floor((t * 10) % 10);
  const p2 = (n: number) => String(n).padStart(2, "0");
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "stretch", height: 72, clipPath: `inset(0 ${100 - w * 100}% 0 0)`,
      fontFamily: FONT.head, filter: "drop-shadow(0 8px 18px rgba(0,0,0,.45))" }}>
      <div style={{ background: RACE.live, color: "#fff", display: "flex", alignItems: "center", gap: 10, padding: "0 18px", fontWeight: 900, fontSize: 34, letterSpacing: 1 }}>
        <div style={{ width: 14, height: 14, borderRadius: 7, background: "#fff", opacity: 0.55 + 0.45 * Math.sin(f / 5) ** 2 }} />LIVE
      </div>
      <div style={{ background: RACE.panel, color: "#fff", display: "flex", alignItems: "center", padding: "0 24px", fontWeight: 800, fontSize: 36, letterSpacing: 0.5,
        borderTop: `1px solid ${RACE.panelEdge}`, borderBottom: `1px solid ${RACE.panelEdge}`, backdropFilter: "blur(6px)" }}>{title}</div>
      {clock && <div style={{ background: "rgba(255,255,255,0.94)", color: "#0B0F14", display: "flex", alignItems: "center", padding: "0 22px", fontWeight: 800, fontSize: 36,
        fontVariantNumeric: "tabular-nums" }}>{`${p2(hh)}:${p2(mm)}:${p2(ss)}.${ds}`}</div>}
    </div>
  );
};

/** Rolling number (odometer). `to` value reached at `start+dur`; formatted with thin spaces; `suffix` in smaller type. */
export const rollValue = (f: number, start: number, dur: number, from: number, to: number, e = ease.out) =>
  from + (to - from) * interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: e });
export const fmt = (n: number) => Math.round(n).toLocaleString("ru-RU").replace(/ |,/g, " ");

/** Stat panel: lime accent bar + label + big value. `value` is a string (already formatted / rolled by the caller). */
export const HudStat: React.FC<{ label: string; value: string; sub?: string; x: number; y: number; start?: number; size?: number; accent?: string; align?: "left" | "right"; width?: number }> = ({
  label, value, sub, x, y, start = 0, size = 96, accent = C.lime, align = "left", width,
}) => {
  const f = useCurrentFrame();
  const w = k(f, start, 12);
  const v = k(f, start + 5, 10);
  return (
    <div style={{ position: "absolute", left: align === "left" ? x : undefined, right: align === "right" ? 1920 - x : undefined, top: y, width,
      clipPath: `inset(0 ${align === "left" ? 100 - w * 100 : 0}% 0 ${align === "right" ? 100 - w * 100 : 0}%)`, filter: "drop-shadow(0 10px 24px rgba(0,0,0,.5))" }}>
      <div style={{ display: "flex", background: RACE.panel, backdropFilter: "blur(8px)", borderTop: `1px solid ${RACE.panelEdge}` }}>
        <div style={{ width: 12, background: accent }} />
        <div style={{ padding: "16px 30px 18px 24px" }}>
          <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 36, color: RACE.dim, letterSpacing: 2, textTransform: "uppercase" }}>{label}</div>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, lineHeight: 1, color: "#fff", fontVariantNumeric: "tabular-nums", marginTop: 6,
            opacity: v, transform: `translateY(${(1 - v) * 18}px)`, whiteSpace: "nowrap" }}>{value}</div>
          {sub && <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: 36, color: RACE.dim, marginTop: 8 }}>{sub}</div>}
        </div>
      </div>
    </div>
  );
};

/**
 * Route progress strip (bottom third): start flag → finish flag, tick marks, a runner marker at `pos` (0..1),
 * optional waypoints [{at, label, color}] that drop in at their own frames.
 */
export const HudProgress: React.FC<{
  x?: number; y?: number; w?: number; pos: number; start?: number; from?: string; to?: string; runner?: string;
  waypoints?: { at: number; label: string; color?: string; start: number }[];
}> = ({ x = 160, y = 900, w = 1600, pos, start = 0, from = "СТАРТ", to = "ФИНИШ", runner, waypoints = [] }) => {
  const f = useCurrentFrame();
  const draw = k(f, start, 18, ease.inOut);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 120, filter: "drop-shadow(0 8px 18px rgba(0,0,0,.55))" }}>
      <div style={{ position: "absolute", left: 0, top: 56, height: 10, width: w * draw, background: "rgba(255,255,255,.35)", borderRadius: 5 }} />
      <div style={{ position: "absolute", left: 0, top: 56, height: 10, width: w * Math.min(draw, pos), background: C.lime, borderRadius: 5 }} />
      {Array.from({ length: 21 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (w * i) / 20 - 1, top: i % 5 === 0 ? 40 : 48, width: 3, height: i % 5 === 0 ? 42 : 26,
          background: "rgba(255,255,255,.7)", opacity: draw > i / 20 ? 1 : 0 }} />
      ))}
      {[[0, from], [1, to]].map(([p, l]) => (
        <div key={String(l)} style={{ position: "absolute", left: w * (p as number), top: 92, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 40, color: "#fff",
          opacity: draw > (p as number) * 0.98 ? 1 : 0, letterSpacing: 1 }}>{l as string}</div>
      ))}
      {waypoints.map((wp, i) => {
        const a = k(f, wp.start, 10, ease.back);
        return (
          <div key={i} style={{ position: "absolute", left: w * wp.at, top: -64, transform: `translateX(-50%) translateY(${(1 - a) * -30}px)`, opacity: a, textAlign: "center" }}>
            <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 46, color: "#0B0F14", background: wp.color ?? C.lime, padding: "6px 16px", borderRadius: 6 }}>{wp.label}</div>
            <div style={{ width: 4, height: 50, background: wp.color ?? C.lime, margin: "0 auto" }} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: w * Math.min(draw, pos), top: 61, transform: "translate(-50%,-50%)", opacity: draw > 0.05 ? 1 : 0 }}>
        <div style={{ width: 34, height: 34, borderRadius: 17, background: "#fff", border: `6px solid ${C.lime}`, boxShadow: `0 0 0 ${6 + 4 * Math.sin(f / 4)}px rgba(215,224,18,.25)` }} />
        {runner && <div style={{ position: "absolute", left: "50%", top: -70, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 42, color: "#fff", whiteSpace: "nowrap" }}>{runner}</div>}
      </div>
    </div>
  );
};
