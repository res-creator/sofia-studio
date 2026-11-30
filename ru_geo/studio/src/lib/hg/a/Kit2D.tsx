// Builder A (hg chapters 1–3): 2D/2.5D pieces that live inside footage or on the desk. Content is in frame from frame 1 unless a
// cue says otherwise; all text ≥ 36 px secondary / ≥ 65 px main.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, FONT, ease } from "../../theme";
import { CJK, HG, PERSONA, clamp } from "../theme";
import { Silhouette, type SilKind } from "../Silhouette";
import { trackAt, type Track } from "../../race/TrackedLabel";

/** Green-screen phone plate: `ui` is drawn under the keyed plate (RGBA webp sequence), placed/rotated by the screen track. */
export const GreenPhone: React.FC<{ dir: string; count: number; track: Track; ui: (w: number) => React.ReactNode; uiW?: number; pad?: number; offset?: number }> = ({
  dir, count, track, ui, uiW = 520, pad = 1.06, offset = 0,
}) => {
  const f = useCurrentFrame();
  const i = Math.max(0, Math.min(count - 1, f + offset));
  const p = track.pts[Math.min(track.pts.length - 1, i)];
  const [cx, cy, ang, sw, sh] = p;
  const sc = (sw * pad) / uiW;
  const uiH = (sh * pad) / sc;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: cx - uiW / 2, top: cy - uiH / 2, width: uiW, height: uiH, transform: `rotate(${ang}deg) scale(${sc})`, transformOrigin: "50% 50%", overflow: "hidden", background: "#F2F4F7" }}>
        {ui(uiW)}
      </div>
      <Img src={staticFile(`${dir}/${String(i).padStart(4, "0")}.webp`)} style={{ position: "absolute", inset: 0, width: 1920, height: 1080 }} />
    </AbsoluteFill>
  );
};

/** A row of silhouettes; the first `lit` light up (tint) one by one from `at`, the rest stay grey. */
export const FigureRow: React.FC<{ x: number; y: number; n: number; lit: number; at: number; h: number; gap?: number; kinds?: SilKind[]; tint?: string; dim?: string; every?: number }> = ({
  x, y, n, lit, at, h, gap = 0.42, kinds = ["elder", "elderMan"], tint = C.lime, dim = "#8A939D", every = 0,
}) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "flex-end" }}>
      {Array.from({ length: n }, (_, i) => {
        const isLit = every ? (i % every) === every - 1 : i < lit;
        const order = every ? Math.floor(i / every) : i;
        const k = isLit ? interpolate(f, [at + order * 3, at + order * 3 + 6], [0, 1], { ...clamp, easing: ease.back }) : 0;
        const inK = interpolate(f, [-12 + i * 0.8, -4 + i * 0.8], [0, 1], { ...clamp, easing: ease.out });
        return (
          <div key={i} style={{ marginLeft: i ? -h * (0.5 - gap) : 0, transform: `translateY(${(1 - inK) * 30 - k * 14}px)`, opacity: inK }}>
            <Silhouette kind={kinds[i % kinds.length]} tint={k > 0.5 ? tint : dim} height={h} shadow={false} />
          </div>
        );
      })}
    </div>
  );
};

/** Hanging wayfinding sign in the scene (Chinese + Russian), swings slightly; put inside Footage so it moves with the plate. */
export const HangingSign: React.FC<{ x: number; y: number; cn: string; ru: string; at: number; w?: number; color?: string; arrow?: "left" | "right" }> = ({ x, y, cn, ru, at, w = 760, color = "#1F6F5C", arrow = "right" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.back });
  const sw = Math.sin((f - at) / 9) * 3 * Math.exp(-Math.max(0, f - at) / 40);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - 420, width: w, transformOrigin: "50% 0", transform: `rotate(${sw}deg) translateY(${(1 - k) * -260}px)`, opacity: Math.min(1, k * 2) }}>
      <div style={{ position: "absolute", left: w * 0.18, top: 0, width: 5, height: 420, background: "linear-gradient(90deg,#666,#ccc,#666)" }} />
      <div style={{ position: "absolute", right: w * 0.18, top: 0, width: 5, height: 420, background: "linear-gradient(90deg,#666,#ccc,#666)" }} />
      <div style={{ position: "absolute", left: 0, top: 410, width: w, borderRadius: 18, background: color, boxShadow: "0 30px 50px rgba(0,0,0,.45), inset 0 3px 0 rgba(255,255,255,.25)", padding: "26px 40px",
        boxSizing: "border-box", display: "flex", alignItems: "center", gap: 34 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: CJK, fontWeight: 700, fontSize: 92, color: "#fff", lineHeight: 1.05, letterSpacing: 8 }}>{cn}</div>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 58, color: "#fff", marginTop: 8, letterSpacing: 1 }}>{ru}</div>
        </div>
        <svg width={110} height={110} viewBox="0 0 24 24" style={{ transform: arrow === "left" ? "scaleX(-1)" : undefined }}><path d="M4 12h14M12 5l7 7-7 7" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
    </div>
  );
};

/** Clipboard checklist panel: rows tick (teal) at their frames. Frame-local to the parent Sequence. */
export const Checklist: React.FC<{ x: number; y: number; w?: number; rows: string[]; ticks: number[]; title?: string; o?: number }> = ({ x, y, w = 640, rows, ticks, title = "ДЕНЬ ВНУЧКИ", o = 1 }) => {
  const f = useCurrentFrame();
  const done = ticks.filter((t) => f >= t).length;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: o, filter: "drop-shadow(0 24px 40px rgba(0,0,0,.5))" }}>
      <div style={{ background: "rgba(246,243,236,.97)", borderRadius: 26, padding: "30px 36px 26px", borderTop: `14px solid ${PERSONA.lin}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: HG.ink, letterSpacing: 1 }}>{title}</div>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: PERSONA.lin }}>{done}/{rows.length}</div>
        </div>
        {rows.map((r, i) => {
          const k = interpolate(f, [ticks[i], ticks[i] + 6], [0, 1], { ...clamp, easing: ease.back });
          const act = f >= ticks[i] - 2 && f < (ticks[i + 1] ?? 1e9);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 16, padding: "6px 10px", borderRadius: 12, background: act ? "rgba(255,122,89,.14)" : "transparent" }}>
              <div style={{ width: 50, height: 50, borderRadius: 12, border: `4px solid ${k > 0 ? HG.good : "#B9B2A4"}`, background: k > 0 ? HG.good : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                {k > 0 && <svg width={38} height={38} viewBox="0 0 24 24" style={{ transform: `scale(${k})` }}><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.6" fill="none" strokeLinecap="round" /></svg>}
              </div>
              <div style={{ fontFamily: FONT.small, fontWeight: 700, fontSize: 40, color: k > 0 ? "#6E675B" : HG.ink, textDecoration: k > 0.5 ? "line-through" : undefined, textDecorationThickness: 3 }}>{r}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Press/source card (text only, no photo): kicker, name, lines, source tag. */
export const PressCard: React.FC<{ x: number; y: number; w?: number; at: number; kicker: string; name: string; lines: { t: string; at: number; lime?: boolean }[]; source: string; srcAt: number }> = ({
  x, y, w = 820, at, kicker, name, lines, source, srcAt,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const s = interpolate(f, [srcAt, srcAt + 8], [0, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: Math.min(1, k * 1.5), transform: `translateX(${(1 - k) * 120}px) rotate(${-1.5 + (1 - k) * 4}deg)`, filter: "drop-shadow(0 30px 50px rgba(0,0,0,.55))" }}>
      <div style={{ background: HG.paper, borderRadius: 20, padding: "40px 46px 40px", backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,.025) 0 2px, transparent 2px 6px)" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, letterSpacing: 3, color: PERSONA.lin }}>{kicker}</div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 104, lineHeight: 1, color: HG.ink, marginTop: 10 }}>{name}</div>
        <div style={{ height: 6, width: 160, background: HG.ink, margin: "24px 0 12px" }} />
        {lines.map((l, i) => {
          const a = interpolate(f, [l.at, l.at + 7], [0, 1], { ...clamp, easing: ease.out });
          return <div key={i} style={{ fontFamily: l.lime ? FONT.head : FONT.small, fontWeight: l.lime ? 900 : 700, fontSize: l.lime ? 64 : 46, color: l.lime ? "#1C1A17" : "#3B3730",
            marginTop: 12, opacity: a, transform: `translateY(${(1 - a) * 14}px)`, display: "flex", alignItems: "center", gap: 16 }}>
            {l.lime && <span style={{ background: C.lime, padding: "2px 18px", borderRadius: 10 }}>{l.t}</span>}{!l.lime && l.t}</div>;
        })}
        <div style={{ marginTop: 26, display: "inline-block", padding: "8px 20px", border: "3px solid rgba(28,26,23,.55)", borderRadius: 10, fontFamily: FONT.head, fontWeight: 800, fontSize: 36,
          color: "rgba(28,26,23,.8)", opacity: s, transform: `scale(${0.8 + 0.2 * s})`, transformOrigin: "0 50%" }}>{source}</div>
      </div>
    </div>
  );
};

/** Month planner page: 30 cells, `n` of them get coral order stamps quickly from `at`. */
export const MonthGrid: React.FC<{ x: number; y: number; w: number; n: number; at: number; dur: number; title: string }> = ({ x, y, w, n, at, dur, title }) => {
  const f = useCurrentFrame();
  const cell = w / 7;
  const order = Array.from({ length: 30 }, (_, i) => i).filter((i) => ![6, 13].includes(i)).slice(0, n); // two days off
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, background: "#FBF8F1", borderRadius: 18, padding: 28, boxSizing: "content-box", boxShadow: "0 30px 50px rgba(0,0,0,.45)" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 52, color: HG.ink, marginBottom: 16 }}>{title}</div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(7, ${cell}px)` }}>
        {Array.from({ length: 30 }, (_, i) => {
          const oi = order.indexOf(i);
          const t = at + (oi / Math.max(1, n - 1)) * dur;
          const k = oi >= 0 ? interpolate(f, [t, t + 4], [0, 1], { ...clamp, easing: ease.back }) : 0;
          return (
            <div key={i} style={{ height: cell * 0.82, border: "2px solid #E3DCCD", margin: -1, position: "relative" }}>
              <div style={{ position: "absolute", left: 10, top: 6, fontFamily: FONT.small, fontWeight: 700, fontSize: 30, color: "#8E8676" }}>{i + 1}</div>
              {k > 0 && <div style={{ position: "absolute", left: "50%", top: "58%", width: cell * 0.5, height: cell * 0.5, borderRadius: "50%", border: `6px solid ${PERSONA.lin}`, background: `${PERSONA.lin}33`,
                transform: `translate(-50%,-50%) scale(${1.6 - 0.6 * k}) rotate(${(i * 37) % 30 - 15}deg)`, opacity: k }} />}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Paper price tag on a string; the price line reads `price`. */
export const PriceTag: React.FC<{ x: number; y: number; w?: number; title: string; sub: string; price: string; at?: number; rot?: number }> = ({ x, y, w = 620, title, sub, price, at = -10, rot = -8 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease.back });
  const sw = Math.sin(f / 14) * 1.5;
  const h = w * 1.25;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${rot + sw + (1 - k) * 20}deg) scale(${0.7 + 0.3 * k})`, transformOrigin: "50% 0", opacity: Math.min(1, k * 2),
      filter: "drop-shadow(0 30px 40px rgba(0,0,0,.5))" }}>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
        <path d={`M${w * 0.5} 0 L${w} ${w * 0.32} L${w} ${h} L0 ${h} L0 ${w * 0.32} Z`} fill="#F4E9D2" />
        <circle cx={w * 0.5} cy={w * 0.2} r={w * 0.05} fill="#3a2a1a" />
      </svg>
      <div style={{ position: "absolute", left: w * 0.5 - 3, top: -900, width: 6, height: 900 + w * 0.2, background: "#d9cdb6" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: w * 0.36, textAlign: "center", color: HG.ink }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: w * 0.13 }}>{title}</div>
        <div style={{ fontFamily: FONT.small, fontWeight: 700, fontSize: Math.max(38, w * 0.07), color: "#5b5245", marginTop: 6 }}>{sub}</div>
        <div style={{ margin: `${w * 0.05}px auto 0`, width: w * 0.8, height: 4, background: "#bba98a" }} />
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: w * 0.3, lineHeight: 1.1, color: HG.stamp, marginTop: w * 0.04 }}>{price}</div>
      </div>
    </div>
  );
};

/** Certificate sheet (generic: no Red Cross emblem, a neutral first-aid «+» in a teal circle). */
export const Certificate: React.FC<{ x: number; y: number; w?: number; rot?: number }> = ({ x, y, w = 900, rot = -3 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.7, transform: `rotate(${rot}deg)`, background: "#FBF8F1", borderRadius: 10, boxShadow: "0 30px 50px rgba(0,0,0,.45)",
    border: "14px solid #F1EADB", outline: "3px solid #C9B78F", outlineOffset: -30, boxSizing: "border-box", padding: "56px 70px", color: HG.ink }}>
    <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
      <div style={{ width: 96, height: 96, borderRadius: 48, background: HG.good, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
        <svg width={60} height={60} viewBox="0 0 24 24"><path d="M12 4v16M4 12h16" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></svg>
      </div>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 76, letterSpacing: 4 }}>СЕРТИФИКАТ</div>
    </div>
    <div style={{ fontFamily: FONT.small, fontWeight: 700, fontSize: 42, marginTop: 34, lineHeight: 1.25 }}>сопровождающий к врачу<br />курс первой помощи · экзамен сдан</div>
    <div style={{ display: "flex", gap: 40, marginTop: 46 }}>
      <div style={{ width: 260, borderTop: "3px solid #8e8676", paddingTop: 8, fontFamily: FONT.small, fontSize: 36, color: "#6E675B", fontWeight: 600 }}>подпись</div>
      <div style={{ width: 260, borderTop: "3px solid #8e8676", paddingTop: 8, fontFamily: FONT.small, fontSize: 36, color: "#6E675B", fontWeight: 600 }}>дата</div>
    </div>
  </div>
);

/** Small analog clock badge; hands go from `from` to `to` (hours, e.g. 11.5 → 12) over [at, at+dur]. */
export const ClockBadge: React.FC<{ x: number; y: number; size?: number; from: number; to: number; at: number; dur: number; label?: string; color?: string }> = ({ x, y, size = 200, from, to, at, dur, label, color = C.lime }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + dur], [from, to], { ...clamp, easing: ease.inOut });
  const hA = (t % 12) * 30, mA = (t % 1) * 360;
  const k = interpolate(f, [-8, 4], [0, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: 26, transform: `scale(${k})`, transformOrigin: "0 50%" }}>
      <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,.5))" }}>
        <circle r="47" fill="#F7F7F5" stroke="#1b1f24" strokeWidth="4" />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1="0" y1="-41" x2="0" y2={i % 3 ? -37 : -33} stroke="#1b1f24" strokeWidth={i % 3 ? 2 : 3.5} transform={`rotate(${i * 30})`} />)}
        <line x1="0" y1="4" x2="0" y2="-24" stroke="#1b1f24" strokeWidth="5" strokeLinecap="round" transform={`rotate(${hA})`} />
        <line x1="0" y1="6" x2="0" y2="-36" stroke={HG.bad} strokeWidth="3" strokeLinecap="round" transform={`rotate(${mA})`} />
        <circle r="4" fill="#1b1f24" />
      </svg>
      {label && <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color, textShadow: "0 4px 14px rgba(0,0,0,.7)", WebkitTextStroke: color === C.lime ? `3px ${C.limeOutline}` : undefined, paintOrder: "stroke fill" }}>{label}</div>}
    </div>
  );
};

/** Speech bubble (incoming), with a small time chip above it. */
export const Bubble: React.FC<{ x: number; y: number; w?: number; text: string; at: number; chip?: string; size?: number; tail?: "left" | "right" }> = ({ x, y, w = 760, text, at, chip, size = 52, tail = "left" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${0.6 + 0.4 * k})`, transformOrigin: tail === "left" ? "0 100%" : "100% 100%", opacity: Math.min(1, k * 2), filter: "drop-shadow(0 18px 30px rgba(0,0,0,.45))" }}>
      {chip && <div style={{ display: "inline-block", marginBottom: 12, background: C.lime, color: "#111", fontFamily: FONT.head, fontWeight: 900, fontSize: 40, padding: "4px 18px", borderRadius: 10 }}>{chip}</div>}
      <div style={{ background: "#fff", borderRadius: 30, [tail === "left" ? "borderBottomLeftRadius" : "borderBottomRightRadius"]: 6, padding: "26px 36px", fontFamily: FONT.small, fontWeight: 700, fontSize: size, lineHeight: 1.18, color: HG.uiInk } as any}>{text}</div>
    </div>
  );
};

/** Ghost outline of a missing helper (dashed silhouette) — «того, кто подержит за локоть, нет». */
export const GhostHelper: React.FC<{ x: number; y: number; h: number; at: number }> = ({ x, y, h, at }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const fl = 0.75 + 0.25 * Math.sin(f / 5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: k * fl, filter: "drop-shadow(0 0 10px rgba(255,255,255,.6))" }}>
      <svg width={h * 0.48} height={h} viewBox="0 0 200 420" style={{ overflow: "visible" }}>
        <g fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="14 10">
          <circle cx="100" cy="58" r="25" />
          <path d="M68 104 C80 92 120 92 132 104 C140 114 144 150 144 200 L140 236 L60 236 L56 200 C56 150 60 114 68 104 Z" />
          <path d="M64 232 h34 l-4 166 h-22 Z M102 232 h34 l-6 166 h-22 Z" />
        </g>
      </svg>
    </div>
  );
};
export { trackAt };
