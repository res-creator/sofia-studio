import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { GraphiteBackground, Grain, Vignette } from "../Backgrounds";
import { GLSetup } from "../three/env";
import { CameraRig } from "../three/CameraRig";
import { WhiteFlash } from "../Transitions";
import { FONT, ease } from "../theme";
import { TypedWord } from "./overlays";
import { useTexturesReady } from "./space";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Г7 «Карточка главы» (ref 8:11–8:13): white flash 2–3 frames → graphite, huge outline chapter number (≈60% of frame height,
 * silver-gradient stroke + soft glow), a 3D icon popping in front of it (0.3 s, ease-out-back), the chapter word typed
 * letter by letter (0.6 s) over the lower part of the digit, slow 3% push on everything.
 * `icon` is any react-three-fiber content (rendered in its own canvas, camera at z=4 looking at the origin).
 */
export const ChapterCard: React.FC<{ n: string; word: string; icon?: React.ReactNode; flash?: boolean; iconScale?: number }> = ({ n, word, icon, flash = true, iconScale = 1 }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1, 1.035], clamp);
  const numK = interpolate(f, [0, 6], [0, 1], { ...clamp, easing: ease.out });
  const iconK = interpolate(f, [4, 13], [0, 1], { ...clamp, easing: ease.back });
  const size = 800;
  const ready = useTexturesReady();
  return (
    <AbsoluteFill>
      <GraphiteBackground />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        {/* outline number with silver gradient stroke */}
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: numK }}>
          <defs>
            <linearGradient id="cc-silver" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#b8bec6" /><stop offset="0.6" stopColor="#f4f6f8" /><stop offset="1" stopColor="#8b939c" />
            </linearGradient>
            <filter id="cc-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="9" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <text x={960} y={585 + size * 0.36} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={size}
            fill="none" stroke="url(#cc-silver)" strokeWidth={9} filter="url(#cc-glow)" style={{ transform: `scale(${1.06 - 0.06 * numK})`, transformOrigin: "960px 585px" }}>{n}</text>
        </svg>
        {/* 3D icon */}
        {icon && ready && (
          <AbsoluteFill style={{ transform: `translateY(-40px) scale(${iconK * iconScale})`, opacity: Math.min(1, iconK * 2) }}>
            <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
              <CameraRig pos={[0, 0, 4]} target={[0, 0, 0]} fov={30} />
              <GLSetup exposure={1.0} />
              {icon}
            </ThreeCanvas>
          </AbsoluteFill>
        )}
        <TypedWord text={word} x={960} y={790} size={86} start={8} perChar={Math.max(1.2, 18 / word.length)} />
      </AbsoluteFill>
      <Vignette strength={0.35} />
      <Grain id="cc" opacity={0.03} />
      {flash && <WhiteFlash at={0} hold={2} decay={7} />}
    </AbsoluteFill>
  );
};
