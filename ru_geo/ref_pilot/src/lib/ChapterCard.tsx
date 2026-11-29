import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { GraphiteBackground, Grain, Vignette } from "./Backgrounds";
import { StudioEnv, GLSetup } from "./three/env";
import { CameraRig } from "./three/CameraRig";
import { WhiteFlash } from "./Transitions";
import { OutlineFilter, useSafeId } from "./Type";
import { FONT, ease } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Card layout (px, 1920×1080). The digit + icon form one composition in the upper part; the title has its own band below. */
export const CARD = {
  numSize: 720, // font size of the digit (digit height ≈ 0.7 × numSize ≈ 505 px)
  numBaseline: 690, // digit spans ≈ y 185 … 690
  compY: 438, // vertical centre of the digit (icon is centred here)
  titleSize: 96, // UPPERCASE title, Montserrat Black
  titleBaseline: 905, // cap height ≈ 0.7 × 96 → title spans ≈ y 838 … 905 (clear of the digit + glow)
  outline: 12, // outline width of the digit
  iconStart: 3, // icon pops 3 → 12 (ease-out-back)
  titleStart: 8, // title typed letter by letter from frame 8, whole word in ≤ 0.6 s
};

export type CardCam = { pos: [number, number, number]; target: [number, number, number]; fov?: number };

/**
 * Г7 «Карточка главы» — ONE shared layout for every chapter (ref 8:11–8:13): white flash (frames 0–1, decays by frame 9),
 * graphite, giant OUTLINE chapter digit (clean outline from the filled glyph, soft glow), a 3D icon in front of the digit
 * that pops in 0.3 s (ease-out-back) and turns slowly, and the chapter title typed letter by letter on its own band
 * BELOW the composition (never over the digit or the icon), UPPERCASE, same size and timing on every card; slow 3% push-in.
 *
 *   <ChapterCard number="1" word="Трос" icon={<RopeHank />} iconScale={0.5} />
 * `icon`: three.js nodes (or (frame) => nodes), centred at the origin. Default camera looks at the origin from z = 7
 * (fov 30 → 288 px per unit at the origin). The icon is drawn centred on the digit (CARD.compY); keep it inside the digit's
 * box (≈ 500 px tall) with `iconScale` / `iconY` (px, relative to the composition centre). `iconLights={false}` when the
 * icon brings its own lights (then no studio env/lights are added).
 */
export const ChapterCard: React.FC<{
  number: string; word: string; icon?: React.ReactNode | ((f: number) => React.ReactNode);
  iconScale?: number; iconX?: number; iconY?: number; iconSpin?: number; iconSpinFrom?: number; iconTilt?: number;
  iconCam?: CardCam; iconLights?: boolean; exposure?: number; envIntensity?: number; flash?: boolean;
}> = ({
  number, word, icon, iconScale = 0.5, iconX = 0, iconY = 0, iconSpin = 0.5, iconSpinFrom = -0.6, iconTilt = 0.12,
  iconCam = { pos: [0, 0.6, 7], target: [0, 0, 0], fov: 30 }, iconLights = true, exposure = 1.1, envIntensity = 1.6, flash = true,
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const fid = useSafeId("ccnum");
  const sid = useSafeId("ccsh");
  const push = interpolate(f, [0, durationInFrames], [1, 1.03], clamp);
  const numIn = interpolate(f, [0, 6], [0, 1], { ...clamp, easing: ease.out });
  const pop = interpolate(f, [CARD.iconStart, CARD.iconStart + 9], [0, 1], { ...clamp, easing: ease.back });
  const spin = interpolate(f, [CARD.iconStart, durationInFrames], [iconSpinFrom, iconSpin], { ...clamp, easing: ease.out });
  const title = word.toLocaleUpperCase("ru-RU");
  const chars = [...title];
  const per = Math.min(2.2, 18 / Math.max(1, chars.length)); // whole title typed in ≤ 0.6 s
  // each layer is its own <svg> (an HTML-level element) so CSS filter chains (url + blur/drop-shadow) apply reliably
  const numLayer = (fill: string, filter: string, extra?: React.CSSProperties) => (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", filter, ...extra }}>
      <text x={960} y={CARD.numBaseline} textAnchor="middle" fontFamily={FONT.head} fontWeight={800} fontSize={CARD.numSize} fill={fill}>{number}</text>
    </svg>
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        {/* the composition: giant outline digit (+ its soft dark shadow) … */}
        <OutlineFilter id={fid} width={CARD.outline} color="#ffffff" />
        <OutlineFilter id={sid} width={CARD.outline + 8} color="rgba(0,0,0,0.5)" />
        <div style={{
          position: "absolute", inset: 0, opacity: numIn,
          transform: `scale(${1.06 - 0.06 * numIn})`, transformOrigin: `960px ${CARD.compY}px`,
        }}>
          {numLayer("#fff", `url(#${sid}) blur(9px)`, { transform: "translate(10px, 14px)" })}
          {numLayer("#fff", `url(#${fid}) drop-shadow(0 0 16px rgba(255,255,255,.45)) drop-shadow(0 0 4px rgba(255,255,255,.7))`)}
          {numLayer("rgba(255,255,255,0.03)", "none")}
        </div>
        {/* … and the 3D icon in front of it */}
        {icon && (
          <AbsoluteFill style={{ transform: `translate(${iconX}px, ${CARD.compY - 540 + iconY}px)` }}>
            <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
              <CameraRig pos={iconCam.pos} target={iconCam.target} fov={iconCam.fov ?? 30} />
              <GLSetup exposure={exposure} />
              {iconLights && <>
                <StudioEnv intensity={envIntensity} />
                <directionalLight position={[-5, 8, 6]} intensity={2.6} color="#fff4e6" />
                <directionalLight position={[6, 2, -5]} intensity={1.8} color="#b9d4ff" />
                <ambientLight intensity={0.35} />
              </>}
              <group scale={Math.max(0.001, pop * iconScale)} rotation={[iconTilt, spin, 0]}>
                {typeof icon === "function" ? icon(f) : icon}
              </group>
            </ThreeCanvas>
          </AbsoluteFill>
        )}
        {/* the title: own band below the composition, typed letter by letter */}
        <div style={{
          position: "absolute", left: 60, right: 60, top: CARD.titleBaseline, transform: "translateY(-100%)",
          textAlign: "center", whiteSpace: "pre", lineHeight: 1,
        }}>
          {chars.map((ch, i) => {
            const t0 = CARD.titleStart + i * per;
            const k = interpolate(f, [t0, t0 + 4], [0, 1], { ...clamp, easing: ease.out });
            return (
              <span key={i} style={{
                display: "inline-block", fontFamily: FONT.head, fontWeight: 900, fontSize: CARD.titleSize, lineHeight: 0.74,
                color: "#fff", letterSpacing: CARD.titleSize * 0.02, opacity: k, transform: `translateY(${(1 - k) * CARD.titleSize * 0.18}px)`,
                textShadow: "0 6px 18px rgba(0,0,0,.65), 0 0 2px rgba(0,0,0,.5)",
              }}>{ch === " " ? " " : ch}</span>
            );
          })}
        </div>
      </AbsoluteFill>
      <Vignette strength={0.5} />
      <Grain id={`cc${number}`} opacity={0.03} />
      {flash && <WhiteFlash at={0} hold={2} decay={7} />}
    </AbsoluteFill>
  );
};
