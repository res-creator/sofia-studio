import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { GraphiteBackground, Grain, Vignette } from "../Backgrounds";
import { C, FONT, ease } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type DocLine = { text?: string; bar?: number; size?: number; bold?: boolean; mark?: boolean; color?: string; gap?: number; hand?: boolean };

/**
 * Г19 «Документ крупно» (ref 17:16–17:27): a white page tilted 10–15° in perspective on graphite with a very strong vignette;
 * the camera pushes from the whole page to one line (2 s ease-in-out), a lime marker is drawn across that line (0.5 s).
 * Lines with `bar` are grey placeholder text bars (width 0..1); `grid` gives squared exercise-book paper.
 * Only our own mock pages (paraphrase + source pill) — never a screenshot of somebody's site.
 */
export const DocPage: React.FC<{ lines: DocLine[]; grid?: boolean; markStart?: number; focus?: number; title?: string; pageW?: number; tilt?: [number, number, number]; children?: React.ReactNode }> = ({
  lines, grid = false, markStart = 14, focus = 0.6, title, pageW = 1180, tilt = [12, -14, -3], children,
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, Math.min(60, durationInFrames)], [0, 1], { ...clamp, easing: ease.inOut });
  const markIdx = lines.findIndex((l) => l.mark);
  const mk = interpolate(f, [markStart, markStart + 15], [0, 1], { ...clamp, easing: ease.out });
  const pageH = 1500;
  const s = 0.62 + 0.5 * push;
  const ty = interpolate(push, [0, 1], [0, (0.5 - focus) * pageH * 0.9]);
  return (
    <AbsoluteFill>
      <GraphiteBackground />
      <AbsoluteFill style={{ perspective: 1800 }}>
        <div style={{
          position: "absolute", left: 960 - pageW / 2, top: 540 - pageH / 2, width: pageW, height: pageH,
          transform: `translateY(${ty * s}px) scale(${s}) rotateX(${tilt[0]}deg) rotateY(${tilt[1]}deg) rotateZ(${tilt[2]}deg)`,
          background: grid
            ? "linear-gradient(#f7f8fa,#f7f8fa) padding-box, repeating-linear-gradient(0deg, rgba(90,140,200,.28) 0 2px, transparent 2px 44px), repeating-linear-gradient(90deg, rgba(90,140,200,.28) 0 2px, transparent 2px 44px)"
            : "#fbfbfa",
          backgroundBlendMode: "multiply",
          boxShadow: "0 40px 90px rgba(0,0,0,.65), 0 8px 20px rgba(0,0,0,.4)", borderRadius: 6, padding: "110px 120px", boxSizing: "border-box",
        }}>
          {grid && <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(90,140,200,.22) 0 2px, transparent 2px 44px), repeating-linear-gradient(90deg, rgba(90,140,200,.22) 0 2px, transparent 2px 44px)" }} />}
          {grid && <div style={{ position: "absolute", top: 0, bottom: 0, left: 96, width: 3, background: "rgba(214,64,88,.55)" }} />}
          {title && <div style={{ position: "relative", fontFamily: FONT.head, fontWeight: 800, fontSize: 58, color: "#1b1e22", marginBottom: 46, lineHeight: 1.15 }}>{title}</div>}
          {lines.map((l, i) => (
            <div key={i} style={{ position: "relative", marginBottom: l.gap ?? 30, minHeight: (l.size ?? 44) * 1.2 }}>
              {l.mark && (
                <div style={{ position: "absolute", left: -14, top: -4, height: (l.size ?? 44) * 1.25 + 8, width: `calc(${mk * 100}% + 28px)`, maxWidth: "calc(100% + 28px)",
                  background: C.lime, opacity: 0.85, borderRadius: 6, mixBlendMode: "multiply" }} />
              )}
              {l.bar != null ? (
                <div style={{ height: (l.size ?? 44) * 0.5, width: `${l.bar * 100}%`, background: "#c9ccd1", borderRadius: 4, marginTop: (l.size ?? 44) * 0.35 }} />
              ) : (
                <div style={{ position: "relative", fontFamily: l.hand ? FONT.small : FONT.small, fontStyle: l.hand ? "italic" : "normal", fontWeight: l.bold ? 700 : 500,
                  fontSize: l.size ?? 44, color: l.color ?? (l.hand ? "#1d3f7a" : "#23262b"), lineHeight: 1.2 }}>{l.text}</div>
              )}
            </div>
          ))}
          {void markIdx}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 62% at 50% 48%, rgba(0,0,0,0) 45%, rgba(0,0,0,.7) 100%)" }} />
      {children}
      <Vignette strength={0.35} />
      <Grain id="doc" opacity={0.03} />
    </AbsoluteFill>
  );
};
