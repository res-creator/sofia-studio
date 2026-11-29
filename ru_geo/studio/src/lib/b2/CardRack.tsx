import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Grain, Vignette } from "../Backgrounds";
import { OutlineText } from "../OutlineText";
import { WhiteFlash } from "../Transitions";
import { C, FONT, ease } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * ChapterCardV2 layout (same numeral / title / lime rule as lib/ChapterCardV2) but WITHOUT a separate background render:
 * the card sits over the chapter's first real shot (`children`, rendered once), which is defocused and darkened while the
 * card holds and then RACK-FOCUSES into the shot as the card lifts off (blur 14 → 0, tint out, numeral drifts and fades).
 * So the chapter card «bg = the chapter's own world» and the cut into the strongest shot are one move.
 *   hold: frames the card is fully on; out: frames of the rack focus.
 */
export const CardRack: React.FC<{ number: string; title: string; hold?: number; out?: number; children: React.ReactNode; tint?: string }> = ({
  number, title, hold = 36, out = 14, children, tint = "rgba(4,8,12,0.55)",
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [hold, hold + out], [0, 1], { ...clamp, easing: ease.inOut }); // 0 = card on, 1 = shot
  const push = interpolate(f, [0, hold + out], [1.0, 1.04], clamp);
  const rule = interpolate(f, [6, 16], [0, 1], { ...clamp, easing: ease.out });
  const ttl = interpolate(f, [8, 18], [0, 1], { ...clamp, easing: ease.out });
  const T = title.toLocaleUpperCase("ru-RU");
  const fs = T.length > 10 ? 104 : 128;
  const blur = 14 * (1 - k);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#05080b" }}>
      <AbsoluteFill style={{ transform: `scale(${1 + 0.06 * (1 - k)})`, filter: blur > 0.3 ? `blur(${blur}px) saturate(${0.85 + 0.15 * k})` : undefined }}>{children}</AbsoluteFill>
      {k < 1 && <>
        <AbsoluteFill style={{ background: tint, opacity: 1 - k }} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 70% at 30% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,.55) 100%)", opacity: 1 - k }} />
        <AbsoluteFill style={{ transform: `scale(${push + 0.08 * k})`, opacity: 1 - k, filter: k > 0.02 ? `blur(${k * 10}px)` : undefined }}>
          <OutlineText text={number} size={620} x={560 + 20 * (f / (hold + out)) - 120 * k} y={560} width={900} start={0} dur={8} mode="fade" stroke={11} glow={0.8} weight={800} />
          <div style={{ position: "absolute", left: 930 + 80 * k, top: 420, width: 900 }}>
            <div style={{ height: 10, width: 220 * rule, background: C.lime, marginBottom: 34 }} />
            <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: fs, lineHeight: 0.95, color: "#fff", letterSpacing: 2,
              clipPath: `inset(-10% ${(1 - ttl) * 100}% -10% 0)`, textShadow: "0 8px 30px rgba(0,0,0,.6)", transform: `translateX(${(1 - ttl) * -30}px)` }}>{T}</div>
          </div>
        </AbsoluteFill>
        <Vignette strength={0.45 * (1 - k)} />
        <Grain id={`cr${number}`} opacity={0.035 * (1 - k)} />
      </>}
      <WhiteFlash at={0} hold={2} decay={8} />
    </AbsoluteFill>
  );
};
