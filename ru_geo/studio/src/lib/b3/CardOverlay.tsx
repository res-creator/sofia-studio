import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Grain, Vignette } from "../Backgrounds";
import { OutlineText } from "../OutlineText";
import { WhiteFlash } from "../Transitions";
import { C, FONT, ease } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Copy of ChapterCardV2 (same layout, type and timings) as an OVERLAY: the chapter's own first shot runs underneath, blurred and
 * tinted while the card holds, then the card lifts (`outAt`, `outDur`) and the shot comes into focus — no cut between card and shot.
 * Wrap the shot with <CardBlur> for the defocus. Card length = outAt + outDur frames.
 */
export const CardOverlay: React.FC<{ number: string; title: string; outAt: number; outDur?: number; tint?: string }> = ({
  number, title, outAt, outDur = 10, tint = "rgba(4,8,12,0.55)",
}) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [outAt, outAt + outDur], [1, 0], { ...clamp, easing: ease.inOut });
  if (out <= 0) return null;
  const push = interpolate(f, [0, outAt + outDur], [1.0, 1.04], clamp);
  const rule = interpolate(f, [6, 16], [0, 1], { ...clamp, easing: ease.out });
  const ttl = interpolate(f, [8, 18], [0, 1], { ...clamp, easing: ease.out });
  const T = title.toLocaleUpperCase("ru-RU");
  const fs = T.length > 10 ? 104 : 128;
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <AbsoluteFill style={{ background: tint }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 70% at 30% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,.55) 100%)" }} />
      <AbsoluteFill style={{ transform: `scale(${push}) translateX(${(1 - out) * -40}px)` }}>
        <OutlineText text={number} size={620} x={560 + 20 * (f / (outAt + outDur))} y={560} width={900} start={0} dur={8} mode="fade" stroke={11} glow={0.8} weight={800} />
        <div style={{ position: "absolute", left: 930, top: 420, width: 900 }}>
          <div style={{ height: 10, width: 220 * rule, background: C.lime, marginBottom: 34 }} />
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: fs, lineHeight: 0.95, color: "#fff", letterSpacing: 2,
            clipPath: `inset(-10% ${(1 - ttl) * 100}% -10% 0)`, textShadow: "0 8px 30px rgba(0,0,0,.6)", transform: `translateX(${(1 - ttl) * -30}px)` }}>{T}</div>
        </div>
      </AbsoluteFill>
      <Vignette strength={0.45} />
      <Grain id={`cc2o${number}`} opacity={0.035} />
      <WhiteFlash at={0} hold={2} decay={8} />
    </AbsoluteFill>
  );
};

/** Defocus of the shot under the card: blur(14px)+1.06 scale while the card holds, racking to sharp as it lifts. */
export const CardBlur: React.FC<{ outAt: number; outDur?: number; children: React.ReactNode }> = ({ outAt, outDur = 10, children }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [outAt - 2, outAt + outDur + 4], [1, 0], { ...clamp, easing: ease.inOut });
  return <AbsoluteFill style={{ filter: k > 0.02 ? `blur(${14 * k}px) saturate(${1 - 0.15 * k})` : undefined, transform: `scale(${1 + 0.06 * k})` }}>{children}</AbsoluteFill>;
};
