import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { LimeNumber } from "../Type";
import { C, FONT, ease } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type P = { x: number; y: number };

/**
 * Г2 dimension line between two screen points (any angle): white line with end ticks, draws from `a` to `b` in 0.35 s,
 * then a lime number typed beside its middle (offset along the normal by `off` px).
 */
export const DimLine: React.FC<{ a: P; b: P; start?: number; text: string; off?: number; size?: number; color?: string; tick?: number; w?: number; numStart?: number; anchor?: "left" | "center" | "right"; shift?: number }> = ({
  a: a0, b: b0, shift = 0, start = 0, text, off = 70, size = 84, color = C.lime, tick = 22, w = 5, numStart, anchor = "left",
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + 10], [0, 1], { ...clamp, easing: ease.out });
  const dx = b0.x - a0.x, dy = b0.y - a0.y, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L;
  const a = { x: a0.x + nx * shift, y: a0.y + ny * shift }, b = { x: b0.x + nx * shift, y: b0.y + ny * shift };
  const e = { x: a.x + dx * p, y: a.y + dy * p };
  const t1 = `M${a.x - nx * tick} ${a.y - ny * tick}L${a.x + nx * tick} ${a.y + ny * tick}`;
  const t2 = p > 0.98 ? `M${b.x - nx * tick} ${b.y - ny * tick}L${b.x + nx * tick} ${b.y + ny * tick}` : "";
  const m = { x: (a.x + b.x) / 2 + nx * off, y: (a.y + b.y) / 2 + ny * off };
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={`M${a.x} ${a.y}L${e.x} ${e.y}${t1}${t2}`} fill="none" stroke="#fff" strokeWidth={w} strokeLinecap="round" opacity={p > 0 ? 1 : 0}
          style={{ filter: "drop-shadow(0 2px 5px rgba(0,0,0,.6))" }} />
      </svg>
      <LimeNumber text={text} size={size} start={numStart ?? start + 8} color={color} x={m.x} y={m.y + size * 0.5} anchor={anchor} />
    </>
  );
};

/** Big white word / caption with soft shadow, typed by letter (chapter words, names). */
export const TypedWord: React.FC<{ text: string; x: number; y: number; size?: number; start?: number; perChar?: number; weight?: number; anchor?: "left" | "center"; color?: string; style?: React.CSSProperties }> = ({
  text, x, y, size = 76, start = 0, perChar = 1.6, weight = 800, anchor = "center", color = "#fff", style,
}) => {
  const f = useCurrentFrame();
  const chars = [...text];
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${anchor === "center" ? "-50%" : "0"}, -50%)`, whiteSpace: "pre", ...style }}>
      {chars.map((ch, i) => {
        const t0 = start + i * perChar;
        const k = interpolate(f, [t0, t0 + 5], [0, 1], { ...clamp, easing: ease.out });
        return (
          <span key={i} style={{
            display: "inline-block", fontFamily: FONT.head, fontWeight: weight, fontSize: size, lineHeight: 1, color, opacity: k,
            transform: `translateY(${(1 - k) * size * 0.18}px)`, textShadow: "0 4px 14px rgba(0,0,0,.65), 0 1px 3px rgba(0,0,0,.5)",
          }}>{ch === " " ? " " : ch}</span>
        );
      })}
    </div>
  );
};

/** Pill with a custom fill colour for the text background (Л «заявлен», М «не проверен», etc.). */
export const TagPill: React.FC<{ text: string; x: number; y: number; start?: number; size?: number; bg?: string; fg?: string; anchor?: "left" | "center" }> = ({
  text, x, y, start = 0, size = 46, bg = "#fff", fg = "#16181b", anchor = "left",
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 8], [0, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{
      position: "absolute", left: x, top: y, transform: `translate(${anchor === "center" ? "-50%" : "0"}, -50%) scale(${0.6 + 0.4 * k})`,
      opacity: Math.min(1, k * 1.5), background: bg, borderRadius: size, padding: `${size * 0.26}px ${size * 0.6}px`,
      fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: fg, whiteSpace: "nowrap", lineHeight: 1.05,
      boxShadow: "0 10px 30px rgba(0,0,0,.45), 0 2px 6px rgba(0,0,0,.3)", transformOrigin: anchor === "center" ? "50% 50%" : "0% 50%",
    }}>{text}</div>
  );
};

/** Big lime/crimson check or cross mark that pops with a bounce (Г18 «галочка/крестик»). */
export const Mark: React.FC<{ kind: "check" | "cross"; x: number; y: number; size?: number; start?: number; color?: string }> = ({ kind, x, y, size = 120, start = 0, color }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 8], [0, 1], { ...clamp, easing: ease.back });
  const d = interpolate(f, [start, start + 9], [0, 1], { ...clamp, easing: ease.out });
  const col = color ?? (kind === "check" ? C.teal : C.crimson);
  const path = kind === "check" ? "M18 52 L42 76 L84 26" : "M24 24 L76 76 M76 24 L24 76";
  const len = kind === "check" ? 100 : 150;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: size, height: size, transform: `translate(-50%,-50%) scale(${0.5 + 0.5 * k})`, opacity: k > 0 ? 1 : 0 }}>
      <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: "visible", filter: "drop-shadow(0 6px 12px rgba(0,0,0,.55))" }}>
        <circle cx="50" cy="50" r="46" fill={col} stroke="#fff" strokeWidth="5" />
        <path d={path} fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - d)} />
      </svg>
    </div>
  );
};

/** Desaturate + grain look for callbacks («помните…»): wrap content. */
export const Callback: React.FC<{ amount: number; children: React.ReactNode }> = ({ amount, children }) => (
  <AbsoluteFill style={{ filter: amount > 0.01 ? `saturate(${1 - 0.8 * amount}) contrast(${1 + 0.08 * amount}) sepia(${0.15 * amount})` : undefined }}>{children}</AbsoluteFill>
);
