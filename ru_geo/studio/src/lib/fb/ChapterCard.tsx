// fb copy of lib/bt/b/ChapterCardB.tsx (= ChapterCardV2 + optional title `size` for long Cyrillic titles: ≤ 12 chars 128 px, longer 96–104 px).
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Grain, Vignette } from "../Backgrounds";
import { OutlineText } from "../OutlineText";
import { WhiteFlash } from "../Transitions";
import { C, FONT, ease } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Chapter card v2 (one layout for the whole episode; replaces the cluttered Г7 of the previous film):
 *  - background = the chapter's OWN world, defocused and darkened (pass `bg`: footage/3D/photo node), not a generic graphite;
 *  - giant clean OutlineText numeral, offset left; title in heavy white caps on the right, one lime rule; nothing else;
 *  - flash in (П2), 3% push, the numeral drifts 20 px right, the title wipes in letter-group by group. 1.5–2 s.
 *   <ChapterCardV2 number="1" title="Старт" bg={<Footage src="..." />} />
 */
export const FbChapterCard: React.FC<{ number: string; title: string; bg?: React.ReactNode; tint?: string; flash?: boolean; kicker?: string; size?: number }> = ({
  number, title, bg, tint = "rgba(4,8,12,0.55)", flash = true, kicker, size,
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1.0, 1.04], clamp);
  const rule = interpolate(f, [6, 16], [0, 1], { ...clamp, easing: ease.out });
  const ttl = interpolate(f, [8, 18], [0, 1], { ...clamp, easing: ease.out });
  const T = title.toLocaleUpperCase("ru-RU");
  const fs = size ?? (T.length > 10 ? 104 : 128);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#05080b" }}>
      <AbsoluteFill style={{ transform: `scale(${push * 1.06})`, filter: "blur(14px) saturate(0.85)" }}>{bg}</AbsoluteFill>
      <AbsoluteFill style={{ background: tint }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 70% at 30% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,.55) 100%)" }} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <OutlineText text={number} size={620} x={560 + 20 * (f / durationInFrames)} y={560} width={900} start={0} dur={8} mode="fade" stroke={11} glow={0.8} weight={800} />
        <div style={{ position: "absolute", left: 930, top: 420, width: 900 }}>
          {kicker && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 34, color: C.lime, letterSpacing: 6, opacity: rule, marginBottom: 18 }}>{kicker}</div>}
          <div style={{ height: 10, width: 220 * rule, background: C.lime, marginBottom: 34 }} />
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: fs, lineHeight: 0.95, color: "#fff", letterSpacing: 2,
            clipPath: `inset(-10% ${(1 - ttl) * 100}% -10% 0)`, textShadow: "0 8px 30px rgba(0,0,0,.6)", transform: `translateX(${(1 - ttl) * -30}px)` }}>{T}</div>
        </div>
      </AbsoluteFill>
      <Vignette strength={0.45} />
      <Grain id={`cc2${number}`} opacity={0.035} />
      {flash && <WhiteFlash at={0} hold={2} decay={8} />}
    </AbsoluteFill>
  );
};
