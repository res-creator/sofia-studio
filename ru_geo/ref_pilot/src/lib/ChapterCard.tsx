import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { GraphiteBackground, Grain, Vignette } from "./Backgrounds";
import { StudioEnv, GLSetup } from "./three/env";
import { CameraRig } from "./three/CameraRig";
import { FONT, ease } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Г7 «Карточка главы» (ref 8:11–8:13): graphite, giant OUTLINE chapter number (≈60% of frame height, silver-gradient
 * stroke + soft glow), a 3D icon in front of it that pops in 0.3 s (ease-out-back) and turns slowly, the chapter word
 * in white bold typed letter by letter (each letter fades + rises) across the lower part of the number, slow 3% push-in.
 * Put an `out: "flash"` on the previous shot (П2) so the card starts on the white flash.
 *
 *   <ChapterCard number="1" word="ТРОС" icon={<RopeCoil turns={5} />} />
 * `icon` = three.js nodes, centred at the origin, about 2 units tall (camera looks at the origin from z≈7).
 * `iconY` moves the icon on screen (px, default slightly above centre); `wordY` = baseline area of the word (px).
 */
export const ChapterCard: React.FC<{
  number: string; word: string; icon?: React.ReactNode; iconScale?: number; iconY?: number; wordY?: number; wordSize?: number;
  iconSpin?: number; iconStart?: number; wordStart?: number; numberX?: number; exposure?: number; envIntensity?: number;
}> = ({ number, word, icon, iconScale = 0.5, iconY = -60, wordY = 650, wordSize = 112, iconSpin = 0.5, iconStart = 3, wordStart = 7, numberX = 0, exposure = 1.1, envIntensity = 1.6 }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1, 1.03], clamp);
  const numIn = interpolate(f, [0, 6], [0, 1], { ...clamp, easing: ease.out });
  const pop = interpolate(f, [iconStart, iconStart + 9], [0, 1], { ...clamp, easing: ease.back });
  const spin = interpolate(f, [iconStart, durationInFrames], [-0.6, iconSpin], { ...clamp, easing: ease.out });
  const chars = [...word];
  const per = Math.min(2.2, 18 / Math.max(1, chars.length)); // whole word typed in ≤ 0.6 s
  const numSize = 840;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        {/* giant outline number. The outline (agent C's fix) is made from the FILLED glyph with an SVG morphology filter
            (dilate − original), so variable-font glyphs with overlapping contours (e.g. Montserrat «4») show no inner lines. */}
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <filter id={`ccout${number}`} x="-10%" y="-10%" width="120%" height="120%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="6" result="d" />
            <feMorphology in="SourceAlpha" operator="erode" radius="6" result="e" />
            <feComposite in="d" in2="e" operator="out" result="ring" />
            <feFlood floodColor="#ffffff" />
            <feComposite in2="ring" operator="in" result="w" />
            <feGaussianBlur in="w" stdDeviation="9" result="g" />
            <feMerge><feMergeNode in="g" /><feMergeNode in="w" /></feMerge>
          </filter>
        </svg>
        <div style={{ position: "absolute", left: 960 + numberX, top: 540, transform: `translate(-50%,-50%) scale(${1.06 - 0.06 * numIn})`, opacity: numIn }}>
          <div style={{ position: "absolute", inset: 0, fontFamily: FONT.head, fontWeight: 800, fontSize: numSize, lineHeight: 1, color: "transparent", WebkitTextStroke: "16px rgba(0,0,0,.45)", filter: "blur(10px)", transform: "translate(10px, 14px)", whiteSpace: "pre" }}>{number}</div>
          <div style={{ position: "relative", fontFamily: FONT.head, fontWeight: 800, fontSize: numSize, lineHeight: 1, color: "#fff", filter: `url(#ccout${number})`, whiteSpace: "pre" }}>{number}</div>
          <div style={{ position: "absolute", inset: 0, fontFamily: FONT.head, fontWeight: 800, fontSize: numSize, lineHeight: 1, color: "rgba(255,255,255,0.03)", whiteSpace: "pre" }}>{number}</div>
        </div>
        {/* 3D icon in front of the number */}
        {icon && (
          <AbsoluteFill style={{ transform: `translateY(${iconY}px)` }}>
            <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
              <CameraRig pos={[0, 0.6, 7]} target={[0, 0, 0]} fov={30} />
              <GLSetup exposure={exposure} />
              <StudioEnv intensity={envIntensity} />
              <directionalLight position={[-5, 8, 6]} intensity={2.6} color="#fff4e6" />
              <directionalLight position={[6, 2, -5]} intensity={1.8} color="#b9d4ff" />
              <ambientLight intensity={0.35} />
              <group scale={Math.max(0.001, pop * iconScale)} rotation={[0.12, spin, 0]}>{icon}</group>
            </ThreeCanvas>
          </AbsoluteFill>
        )}
        {/* chapter word, typed letter by letter */}
        <div style={{ position: "absolute", left: 0, right: 0, top: wordY, textAlign: "center", whiteSpace: "pre" }}>
          {chars.map((ch, i) => {
            const t0 = wordStart + i * per;
            const k = interpolate(f, [t0, t0 + 4], [0, 1], { ...clamp, easing: ease.out });
            return (
              <span key={i} style={{
                display: "inline-block", fontFamily: FONT.head, fontWeight: 900, fontSize: wordSize, lineHeight: 1, color: "#fff",
                letterSpacing: wordSize * 0.01, opacity: k, transform: `translateY(${(1 - k) * wordSize * 0.18}px)`,
                textShadow: "0 6px 18px rgba(0,0,0,.65), 0 0 2px rgba(0,0,0,.5)",
              }}>{ch === " " ? " " : ch}</span>
            );
          })}
        </div>
      </AbsoluteFill>
      <Vignette strength={0.5} />
      <Grain id={`cc${number}`} opacity={0.03} />
    </AbsoluteFill>
  );
};
