import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { WorldGrade } from "../../../lib/Grade";
import { HudBug, HudStat } from "../../../lib/race/Hud";
import { SplitFlap } from "../../../lib/SplitFlap";
import { CameraRig } from "../../../lib/three/CameraRig";
import { GLSetup } from "../../../lib/three/env";
import { Hdri } from "../../../lib/three/Hdri";
import { Medal } from "../../../lib/three/Medal";
import { C, FONT, ease } from "../../../lib/theme";
import { SHOTS } from "../timeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;

// 0.04 «Приз получает один.» — a real gold medal (PBR + Poly Haven HDRI reflections) swings into the race, which falls out of focus.
export const MedalShot: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [0, 14], [0, 1], { ...clamp, easing: ease.back });
  const swing = 0.5 * Math.exp(-f / 22) * Math.sin(f / 4.2) + 0.12 * Math.sin(f / 15);
  const spin = interpolate(f, [0, 48], [-0.9, 0.35], { ...clamp, easing: ease.out });
  return (
    <WorldGrade world="race" id="d" top={<>
      <HudBug title="ЗАБЕГ · ПРЯМОЙ ЭФИР" start={-30} clockFrom={from("medal") / 30} />
      <HudStat label="приз" value="один" x={110} y={700} size={110} start={6} />
    </>}>
      <AbsoluteFill style={{ filter: "blur(16px) brightness(0.62) saturate(1.1)", transform: "scale(1.1)" }}>
        <Footage src="c0_behind.mp4" startFrom={60} scale={[1.05, 1.1]} vignette={0} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 45% 60% at 62% 45%, rgba(255,220,150,.22) 0%, rgba(0,0,0,0) 70%)" }} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig pos={[0, 0.2, 7.2 - 0.4 * (f / 48)]} target={[0, 0.25, 0]} fov={30} />
        <GLSetup exposure={1.15} />
        <Hdri file="studio_small_09_1k.hdr" intensity={1.5} rotation={1.2 + f * 0.01} />
        <directionalLight position={[-4, 6, 5]} intensity={1.6} color="#fff1d6" />
        <group position={[1.15, 0.15 + (1 - drop) * 4, 0]} rotation={[0.08, spin, swing]} scale={1.05}>
          <group position={[0, -0.0, 0]}><Medal label="1" /></group>
        </group>
      </ThreeCanvas>
    </WorldGrade>
  );
};

// 0.12 «В конце я назову число, которое объясняет,» — a stadium split-flap board: the headline lands, the number keeps scrambling.
export const SplitFlapShot: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 82], [1, 1.07], clamp);
  const sweep = interpolate(f, [10, 70], [-40, 140], clamp);
  return (
    <WorldGrade world="race" id="l">
      <AbsoluteFill style={{ filter: "blur(18px) brightness(0.35) saturate(0.9)", transform: "scale(1.12)" }}>
        <Footage src="c0_medellin.mp4" scale={[1.0, 1.04]} vignette={0} />
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${push})`, perspective: 2200 }}>
        <div style={{ position: "absolute", left: 210, top: 170, width: 1500, height: 740, transform: "rotateY(-14deg) rotateX(4deg)", transformStyle: "preserve-3d",
          background: "linear-gradient(180deg,#1a1d21,#0c0e10)", borderRadius: 26, boxShadow: "0 60px 120px rgba(0,0,0,.7), inset 0 2px 0 rgba(255,255,255,.08), inset 0 -3px 0 rgba(0,0,0,.6)",
          border: "6px solid #2a2e33" }}>
          <div style={{ position: "absolute", left: 70, top: 56, fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: C.lime, letterSpacing: 6 }}>ТАБЛО · ФИНИШ</div>
          <SplitFlap text="ГЛАВНОЕ ЧИСЛО" x={70} y={120} cellW={84} cellH={124} gap={9} start={0} every={3} settle={8} stagger={1} seed="h" />
          <SplitFlap text="?????????" charset="0123456789" x={70} y={300} cellW={136} cellH={206} gap={14} start={6} every={3} settle={14} stagger={2} flips={4} seed="n" />
          <div style={{ position: "absolute", left: 70, bottom: 60, fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "#fff", opacity: interpolate(f, [24, 34], [0, 1], clamp) }}>
            ПОКАЖЕМ <span style={{ color: C.lime }}>В КОНЦЕ ВЫПУСКА</span>
          </div>
          {/* specular sweep across the glass front */}
          <div style={{ position: "absolute", inset: 0, borderRadius: 20, background: `linear-gradient(105deg, rgba(255,255,255,0) ${sweep - 12}%, rgba(255,255,255,.10) ${sweep}%, rgba(255,255,255,0) ${sweep + 12}%)` }} />
        </div>
      </AbsoluteFill>
    </WorldGrade>
  );
};
