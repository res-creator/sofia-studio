import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, WS, clamp, ease } from "./theme";

/**
 * ws type kit. Rules baked in: main numbers/words ≥ 6% of frame height (≥ 65 px), secondary captions ≥ 3.2% (≥ 35 px),
 * nothing ever shows a half-flipped / random glyph on a held frame (digits ROLL in clean columns and always settle exactly).
 */

/** Lime number (Г2 look) with a white caption under it. `at` = local frame where it lands (number pops 0.25 s, caption wipes). */
export const BigNumber: React.FC<{
  n: string; label?: string; x: number; y: number; at: number; size?: number; anchor?: "left" | "center" | "right"; labelSize?: number;
  labelWidth?: number; color?: string;
}> = ({ n, label, x, y, at, size = 150, anchor = "left", labelSize = 40, labelWidth = 900, color = C.lime }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
  const o = interpolate(f, [at, at + 3], [0, 1], clamp);
  const lw = interpolate(f, [at + 5, at + 15], [0, 1], { ...clamp, easing: ease.out });
  const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
  const ta = anchor === "center" ? "center" : anchor === "right" ? "right" : "left";
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${tx}, 0)`, textAlign: ta, width: labelWidth }}>
      <div style={{
        fontFamily: FONT.head, fontWeight: 900, fontSize: size, lineHeight: 1, color, whiteSpace: "nowrap", letterSpacing: size * -0.015,
        WebkitTextStroke: `${size * 0.05}px ${C.limeOutline}`, paintOrder: "stroke fill", textShadow: "0 10px 30px rgba(0,0,0,.55)",
        opacity: o, transform: `translateY(${(1 - k) * size * 0.2}px) scale(${0.8 + 0.2 * k})`, transformOrigin: anchor === "left" ? "0% 100%" : anchor === "right" ? "100% 100%" : "50% 100%",
      }}>{n}</div>
      {label && (
        <div style={{
          marginTop: size * 0.12, fontFamily: FONT.head, fontWeight: 700, fontSize: labelSize, lineHeight: 1.15, color: "#fff",
          textShadow: "0 3px 14px rgba(0,0,0,.85)", clipPath: `inset(-20% ${(1 - lw) * 100}% -20% -2%)`,
        }}>{label}</div>
      )}
    </div>
  );
};

/** One rolling digit column: shows `from` → `to` (0–9) rolling upward between frames a..b. Always exact at rest. */
const Roll: React.FC<{ from: number; to: number; a: number; b: number; size: number }> = ({ from, to, a, b, size }) => {
  const f = useCurrentFrame();
  const steps = (to - from + 10) % 10;
  const p = interpolate(f, [a, b], [0, 1], { ...clamp, easing: ease.inOut });
  const pos = from + steps * p; // continuous digit position
  const lh = size * 1.05;
  const digits = Array.from({ length: 21 }, (_, i) => (i + from) % 10);
  const blur = steps > 0 && p > 0.02 && p < 0.98 ? Math.min(6, steps * 1.2) * Math.sin(Math.PI * p) : 0;
  return (
    <span style={{ display: "inline-block", height: lh, overflow: "hidden", verticalAlign: "top" }}>
      <span style={{ display: "block", transform: `translateY(${-(pos - from) * lh}px)`, filter: blur ? `blur(${blur}px)` : undefined }}>
        {digits.map((d, i) => <span key={i} style={{ display: "block", height: lh, lineHeight: `${lh}px` }}>{d}</span>)}
      </span>
    </span>
  );
};

/**
 * Г11-style silver plate with a time / number that ROLLS from `from` to `to` (same length, digits and fixed chars like ':' ' ').
 * The plate unfolds from a strip (0.3 s) at `at`; digits roll between roll[0]..roll[1]. Caption below (≥ 38 px).
 */
export const ClockPlate: React.FC<{
  from: string; to: string; at: number; roll: [number, number]; x: number; y: number; size?: number; caption?: string; accent?: string;
}> = ({ from, to, at, roll, x, y, size = 170, caption, accent = "#1B2430" }) => {
  const f = useCurrentFrame();
  const open = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.out });
  const cap = interpolate(f, [at + 8, at + 18], [0, 1], { ...clamp, easing: ease.out });
  const A = [...from], B = [...to];
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", textAlign: "center" }}>
      <div style={{
        display: "inline-block", padding: `${size * 0.12}px ${size * 0.32}px`, borderRadius: size * 0.22,
        background: "linear-gradient(180deg,#F4F6F8 0%,#C9CED4 48%,#9AA2AB 52%,#DDE1E5 100%)",
        boxShadow: "0 18px 50px rgba(0,0,0,.6), inset 0 2px 0 rgba(255,255,255,.9), inset 0 -3px 6px rgba(0,0,0,.25)",
        transform: `scaleY(${0.06 + 0.94 * open})`, opacity: Math.min(1, open * 3),
      }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, color: accent, lineHeight: 1, display: "flex", letterSpacing: size * -0.01,
          fontVariantNumeric: "tabular-nums" }}>
          {B.map((ch, i) => /\d/.test(ch) && /\d/.test(A[i] ?? "")
            ? <Roll key={i} from={Number(A[i])} to={Number(ch)} a={roll[0] + i * 2} b={roll[1] + i * 2} size={size} />
            : <span key={i} style={{ display: "inline-block", height: size * 1.05, lineHeight: `${size * 1.05}px`, whiteSpace: "pre" }}>{ch === " " ? "\u00A0" : ch}</span>)}
        </div>
      </div>
      {caption && <div style={{ marginTop: 22, fontFamily: FONT.head, fontWeight: 700, fontSize: 40, color: "#fff", textShadow: "0 3px 14px rgba(0,0,0,.9)",
        opacity: cap, transform: `translateY(${(1 - cap) * 12}px)` }}>{caption}</div>}
    </div>
  );
};

/** Counter that rolls an integer up to `to` between frames a..b (digits only, thin-space thousands). Clean at rest. */
export const rollInt = (f: number, a: number, b: number, to: number, from = 0, curve = 3) => {
  const p = interpolate(f, [a, b], [0, 1], clamp);
  return Math.round(from + (to - from) * (1 - Math.pow(1 - p, curve)));
};
export const thin = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/** Dark rounded label (pill) for pins / tags. Min 38 px. */
export const Tag: React.FC<{ text: string; x: number; y: number; at: number; size?: number; dot?: string; anchor?: "left" | "center" | "right"; sub?: string }> = ({
  text, x, y, at, size = 40, dot = C.lime, anchor = "left", sub,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.out });
  const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${tx},-50%) translateX(${(1 - k) * -14}px)`, opacity: k,
      background: WS.plate, border: `1.5px solid ${WS.plateEdge}`, borderRadius: size * 0.5, padding: `${size * 0.22}px ${size * 0.55}px`,
      display: "flex", alignItems: "center", gap: size * 0.35, boxShadow: "0 8px 26px rgba(0,0,0,.45)", whiteSpace: "nowrap" }}>
      {dot && <div style={{ width: size * 0.36, height: size * 0.36, borderRadius: "50%", background: dot, boxShadow: `0 0 14px ${dot}` }} />}
      <div>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: "#fff", lineHeight: 1.05, letterSpacing: 1 }}>{text}</div>
        {sub && <div style={{ fontFamily: FONT.head, fontWeight: 600, fontSize: size * 0.88, color: "rgba(255,255,255,.78)", lineHeight: 1.1 }}>{sub}</div>}
      </div>
    </div>
  );
};

/** Leader line from an anchor point (e.g. projected 3D point) to a tag. Draws in 0.3 s. */
export const Leader: React.FC<{ x1: number; y1: number; x2: number; y2: number; at: number; color?: string }> = ({ x1, y1, x2, y2, at, color = "#fff" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.out });
  const mx = x1 + (x2 - x1) * k, my = y1 + (y2 - y1) * k;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
      <circle cx={x1} cy={y1} r={9 * Math.min(1, k * 3)} fill="none" stroke={color} strokeWidth={3} />
      <circle cx={x1} cy={y1} r={3.5} fill={color} opacity={Math.min(1, k * 3)} />
      <line x1={x1} y1={y1} x2={mx} y2={my} stroke={color} strokeWidth={3} strokeLinecap="round" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,.6))" }} />
    </svg>
  );
};
