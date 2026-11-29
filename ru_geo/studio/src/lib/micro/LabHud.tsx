import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, MICRO, ease } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const kk = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: ease.out });

/**
 * Lab-instrument HUD for the micro world (like a microscope camera overlay): thin cyan frame corners, scale bar with
 * ticks, live readouts. Legible: values ≥ 30 px. Everything draws on (no pop).
 */
export const ScaleBar: React.FC<{ x: number; y: number; px: number; label: string; start?: number; color?: string }> = ({ x, y, px, label, start = 0, color = MICRO.hud }) => {
  const f = useCurrentFrame(); const k = kk(f, start, 14);
  return (
    <div style={{ position: "absolute", left: x, top: y, filter: "drop-shadow(0 2px 6px rgba(0,0,0,.7))" }}>
      <svg width={px + 20} height={40} style={{ overflow: "visible" }}>
        <path d={`M0 10V30M${px * k} 10V30M0 20H${px * k}`} stroke={color} strokeWidth={4} fill="none" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${(px * (i + 1)) / 10} 15V25`} stroke={color} strokeWidth={2} opacity={k > (i + 1) / 10 ? 0.8 : 0} />)}
      </svg>
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 32, color, opacity: k, marginTop: 4 }}>{label}</div>
    </div>
  );
};

export const LabFrame: React.FC<{ start?: number; readouts?: string[]; mag?: string; color?: string; inset?: number }> = ({ start = 0, readouts = [], mag = "×400", color = MICRO.hud, inset = 48 }) => {
  const f = useCurrentFrame(); const k = kk(f, start, 12);
  const L = 70 * k;
  const c = (x: number, y: number, sx: number, sy: number) => `M${x} ${y + sy * L}V${y}H${x + sx * L}`;
  const W = 1920 - inset, H = 1080 - inset;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: 0.85 }}>
        <path d={[c(inset, inset, 1, 1), c(W, inset, -1, 1), c(inset, H, 1, -1), c(W, H, -1, -1)].join("")} stroke={color} strokeWidth={3} fill="none" />
        <path d={`M960 ${540 - 22 * k}V${540 + 22 * k}M${960 - 22 * k} 540H${960 + 22 * k}`} stroke={color} strokeWidth={2} opacity={0.35} />
      </svg>
      <div style={{ position: "absolute", right: inset + 26, top: inset + 18, textAlign: "right", fontFamily: FONT.head, color, filter: "drop-shadow(0 2px 6px rgba(0,0,0,.7))" }}>
        <div style={{ fontWeight: 900, fontSize: 40, opacity: k }}>{mag}</div>
        {readouts.map((r, i) => <div key={i} style={{ fontWeight: 700, fontSize: 30, opacity: kk(f, start + 6 + i * 4), color: MICRO.hudDim }}>{r}</div>)}
      </div>
    </>
  );
};

/** Instrument-style status card (e.g. «НАВИГАЦИЯ: нет»): rows draw on one by one; struck rows get a crimson strike. */
export const StatusCard: React.FC<{ x: number; y: number; title: string; rows: { k: string; v: string; strike?: boolean; at: number }[]; start?: number; w?: number; accent?: string }> = ({
  x, y, title, rows, start = 0, w = 560, accent = C.lime,
}) => {
  const f = useCurrentFrame(); const k = kk(f, start, 10);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`, background: "rgba(2,16,22,.72)", backdropFilter: "blur(10px)",
      border: `2px solid rgba(143,243,255,.35)`, fontFamily: FONT.head, color: "#fff", filter: "drop-shadow(0 14px 30px rgba(0,0,0,.5))" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 22px", borderBottom: "2px solid rgba(143,243,255,.25)" }}>
        <div style={{ width: 14, height: 14, background: accent }} />
        <div style={{ fontWeight: 900, fontSize: 32, letterSpacing: 2 }}>{title}</div>
      </div>
      {rows.map((r, i) => {
        const a = kk(f, r.at, 8); const s = kk(f, r.at + 8, 7);
        return (
          <div key={i} style={{ position: "relative", display: "flex", justifyContent: "space-between", padding: "14px 22px", opacity: a, transform: `translateX(${(1 - a) * 20}px)` }}>
            <span style={{ fontWeight: 700, fontSize: 36, color: MICRO.hudDim }}>{r.k}</span>
            <span style={{ fontWeight: 900, fontSize: 40, color: r.strike ? C.crimsonBright : "#fff" }}>{r.v}</span>
            {r.strike && <div style={{ position: "absolute", left: 18, top: "50%", height: 5, width: (w - 36) * s, background: C.crimsonBright, opacity: 0.9 }} />}
          </div>
        );
      })}
    </div>
  );
};
