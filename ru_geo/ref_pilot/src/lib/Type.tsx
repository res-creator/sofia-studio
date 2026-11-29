import { useId } from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { C, FONT, ease } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** How many characters are visible when typing at `perChar` frames per char from `start`. */
export const typed = (frame: number, start: number, n: number, perChar = 2.4) =>
  Math.max(0, Math.min(n, Math.floor((frame - start) / perChar) + 1));

/**
 * Г2 / §2 «залитое число»: lime fill, dark outline (≈6% of glyph height), soft shadow, typed per character
 * (0.08 s/char) with a small pop on each new glyph — as "12,2 m", "374 m", "400 m" in the reference.
 */
export const LimeNumber: React.FC<{
  text: string; size?: number; start?: number; perChar?: number; color?: string; x?: number; y?: number;
  anchor?: "left" | "center" | "right"; style?: React.CSSProperties;
}> = ({ text, size = 86, start = 0, perChar = 2.4, color = C.lime, x = 0, y = 0, anchor = "left", style }) => {
  const f = useCurrentFrame();
  const chars = [...text];
  const n = typed(f, start, chars.length, perChar);
  const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${tx}, -100%)`, whiteSpace: "pre", ...style }}>
      {chars.map((ch, i) => {
        const t0 = start + i * perChar;
        const k = interpolate(f, [t0, t0 + 4], [0, 1], { ...clamp, easing: ease.back });
        return (
          <span key={i} style={{
            display: "inline-block", fontFamily: FONT.head, fontWeight: 800, fontSize: size, lineHeight: 1,
            color, WebkitTextStroke: `${Math.max(2, size * 0.06)}px ${C.limeOutline}`, paintOrder: "stroke fill",
            textShadow: "0 6px 14px rgba(0,0,0,.55)", letterSpacing: size * -0.01,
            opacity: i < n ? 1 : 0, transform: `translateY(${(1 - k) * size * 0.25}px) scale(${0.7 + 0.3 * k})`,
            transformOrigin: "50% 100%",
          }}>{ch === " " ? " " : ch}</span>
        );
      })}
    </div>
  );
};

/**
 * Clean outline filter (Г6 / Г7): the outline is built from the FILLED glyph shape (SVG morphology: dilate − erode of the
 * glyph alpha), never from the font's contours. Montserrat is a variable font whose glyphs are made of overlapping
 * contours; a plain stroke (WebkitTextStroke / SVG stroke) draws every contour, so extra lines appear inside «Д», across
 * «4», inside «%», on the «1»… With this filter every glyph gets exactly one outer outline plus clean outlines of its holes.
 * Render the text FILLED (any opaque colour) and apply `filter: url(#id)`; `width` = full outline width in px.
 */
export const OutlineFilter: React.FC<{ id: string; width: number; color?: string }> = ({ id, width, color = "#fff" }) => {
  const r = Math.max(1, width / 2);
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
      <filter id={id} x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius={r} result="d" />
        <feMorphology in="SourceAlpha" operator="erode" radius={r} result="e" />
        <feComposite in="d" in2="e" operator="out" result="ring" />
        <feFlood floodColor={color} />
        <feComposite in2="ring" operator="in" />
      </filter>
    </svg>
  );
};

/** Stable, CSS-safe id for SVG filters (one per component instance). */
export const useSafeId = (prefix: string) => `${prefix}${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

/**
 * Г6 «контурное число/знак»: white outline only, soft glow, glyphs pop in random order (scale 120% → 100%).
 * Ref 17:04 "$2700". Outline = OutlineFilter (one clean contour per glyph, no inner overlap lines).
 */
export const OutlineGlyphs: React.FC<{
  text: string; size?: number; start?: number; step?: number; x?: number; y?: number; strokeW?: number; glow?: number;
  seed?: string; style?: React.CSSProperties; color?: string;
}> = ({ text, size = 300, start = 0, step = 2.7, x = 960, y = 540, strokeW, glow = 1, seed = "o", style, color = "#fff" }) => {
  const f = useCurrentFrame();
  const fid = useSafeId("og");
  const chars = [...text];
  const order = chars.map((_, i) => ({ i, r: random(`${seed}${i}`) })).sort((a, b) => a.r - b.r).map((o) => o.i);
  const sw = strokeW ?? Math.max(3, size * 0.022);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", whiteSpace: "pre", ...style }}>
      <OutlineFilter id={fid} width={sw} color={color} />
      {chars.map((ch, i) => {
        const t0 = start + order.indexOf(i) * step;
        const k = interpolate(f, [t0, t0 + 5], [0, 1], { ...clamp, easing: ease.out });
        const o = interpolate(f, [t0, t0 + 2], [0, 1], clamp);
        return (
          <span key={i} style={{
            display: "inline-block", fontFamily: FONT.head, fontWeight: 700, fontSize: size, lineHeight: 1,
            color: "#fff", opacity: o,
            filter: `url(#${fid}) drop-shadow(0 0 ${size * 0.035 * glow}px rgba(255,255,255,.55)) drop-shadow(0 0 ${size * 0.012 * glow}px rgba(255,255,255,.8))`,
            transform: `scale(${1.2 - 0.2 * k})`,
          }}>{ch === " " ? " " : ch}</span>
        );
      })}
    </div>
  );
};

/** Label pill «Тимур, выдуманный лифтёр»: white tablet, dark bold text, lime dot on the left. Pops 0.25 s. */
export const Pill: React.FC<{ text: string; x: number; y: number; start?: number; size?: number; dot?: string; anchor?: "left" | "center" }> = ({
  text, x, y, start = 0, size = 44, dot = C.lime, anchor = "left",
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 8], [0, 1], { ...clamp, easing: ease.back });
  const reveal = interpolate(f, [start + 2, start + 12], [0, 100], { ...clamp, easing: ease.out });
  return (
    <div style={{
      position: "absolute", left: x, top: y, transform: `translate(${anchor === "center" ? "-50%" : "0"}, -50%) scale(${0.6 + 0.4 * k})`,
      transformOrigin: "0% 50%", opacity: Math.min(1, k * 1.5), display: "flex", alignItems: "center", gap: size * 0.4,
      background: "#fff", borderRadius: size, padding: `${size * 0.28}px ${size * 0.62}px ${size * 0.28}px ${size * 0.4}px`,
      boxShadow: "0 10px 30px rgba(0,0,0,.45), 0 2px 6px rgba(0,0,0,.3)",
    }}>
      <div style={{ width: size * 0.5, height: size * 0.5, borderRadius: "50%", background: dot, boxShadow: `0 0 0 ${size * 0.08}px ${C.limeOutline}` }} />
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: "#16181b", lineHeight: 1.05, whiteSpace: "nowrap", clipPath: `inset(-20% ${100 - reveal}% -20% 0)` }}>{text}</div>
    </div>
  );
};

/** Map / place label (§4 «подпись на карте»): white bold with shadow + white pin dot in a ring. */
export const PinLabel: React.FC<{ text: string; x: number; y: number; start?: number; size?: number; side?: "right" | "left" }> = ({
  text, x, y, start = 0, size = 40, side = "right",
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 8], [0, 1], { ...clamp, easing: ease.back });
  const t = interpolate(f, [start + 3, start + 11], [0, 1], { ...clamp, easing: ease.out });
  const ring = size * 0.72;
  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      <div style={{
        position: "absolute", left: -ring / 2, top: -ring / 2, width: ring, height: ring, borderRadius: "50%",
        border: `${size * 0.09}px solid #fff`, background: "rgba(255,255,255,.18)", transform: `scale(${k})`,
        boxShadow: "0 3px 10px rgba(0,0,0,.6)", display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ width: ring * 0.36, height: ring * 0.36, borderRadius: "50%", background: "#fff" }} />
      </div>
      <div style={{
        position: "absolute", top: 0, [side === "right" ? "left" : "right"]: ring * 0.75, transform: `translateY(-52%) translateX(${(1 - t) * (side === "right" ? -14 : 14)}px)`,
        opacity: t, fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: "#fff", whiteSpace: "nowrap",
        textShadow: "0 3px 10px rgba(0,0,0,.75), 0 0 2px rgba(0,0,0,.6)",
      } as React.CSSProperties}>{text}</div>
    </div>
  );
};

/**
 * Г2 callout: thin white line from an anchor point at 45°, then horizontal; number typed on the shelf.
 * dir: which way the shelf goes. Draws in 0.3 s.
 */
export const Callout: React.FC<{
  from: { x: number; y: number }; rise?: number; shelf?: number; dir?: 1 | -1; up?: 1 | -1; start?: number; text: string;
  color?: string; size?: number; lineW?: number;
}> = ({ from, rise = 90, shelf = 260, dir = 1, up = -1, start = 0, text, color = C.lime, size = 80, lineW = 4 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + 9], [0, 1], { ...clamp, easing: ease.out });
  const k = { x: from.x + dir * rise, y: from.y + up * rise };
  const e = { x: k.x + dir * shelf, y: k.y };
  const len1 = Math.SQRT2 * rise, len = len1 + shelf;
  const d = `M${from.x} ${from.y}L${k.x} ${k.y}L${e.x} ${e.y}`;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={d} fill="none" stroke="#fff" strokeWidth={lineW} strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray={len} strokeDashoffset={len * (1 - p)} style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,.5))" }} />
        <circle cx={from.x} cy={from.y} r={lineW * 1.6 * Math.min(1, p * 4)} fill="#fff" />
      </svg>
      <LimeNumber text={text} size={size} start={start + 7} color={color}
        x={dir === 1 ? k.x + 14 : e.x + 4} y={k.y - 10} />
    </>
  );
};

/**
 * Г4 bracket «┐ … ┘»: white vertical bracket next to an object, from yTop to yBottom at x; draws from the bottom up.
 * yTop can be animated by the caller (the "bracket extends" beat).
 */
export const Bracket: React.FC<{ x: number; yTop: number; yBottom: number; start?: number; tick?: number; w?: number; dashedTop?: boolean; side?: 1 | -1 }> = ({
  x, yTop, yBottom, start = 0, tick = 34, w = 5, side = 1,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + 10], [0, 1], { ...clamp, easing: ease.out });
  const yT = yBottom + (yTop - yBottom) * p;
  const d = `M${x - side * tick} ${yBottom}H${x}V${yT}H${x - side * tick}`;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d={d} fill="none" stroke="#fff" strokeWidth={w} strokeLinejoin="miter" style={{ filter: "drop-shadow(0 2px 5px rgba(0,0,0,.6))" }} />
    </svg>
  );
};

/** Small source credit (§4: 1.8% of frame, white 55%, bottom-right) — required on every CC-licensed clip. */
export const SourceCredit: React.FC<{ text: string }> = ({ text }) => (
  <div style={{
    position: "absolute", right: 28, bottom: 18, fontFamily: FONT.small, fontWeight: 500, fontSize: 19,
    color: "rgba(255,255,255,.62)", textShadow: "0 1px 3px rgba(0,0,0,.8)",
  }}>{text}</div>
);
