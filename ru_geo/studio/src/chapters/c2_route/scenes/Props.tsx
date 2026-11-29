import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { WorldGrade } from "../../../lib/Grade";
import { Die, Felt, Stopwatch, faceUp } from "../../../lib/b1/Props3D";
import { clamp, ramp } from "../../../lib/b1/util";
import { CameraRig } from "../../../lib/three/CameraRig";
import { GLSetup } from "../../../lib/three/env";
import { Hdri } from "../../../lib/three/Hdri";
import { C, FONT, ease } from "../../../lib/theme";
import { Kicker, at } from "./Map";

// 2.14 «Поэтому гонка тянется не минуты, а дни. Запомните это, скоро станет понятно, почему оно так важно.»
// A real-looking chrome stopwatch (PBR + HDRI) over the night route: the hand races; on «а дни» the watch flips over and its dial
// is now counted in DAYS; on «запомните» it freezes inside a lime bracket, flagged for later (it returns in «ОКНО»).
export const StopwatchShot: React.FC = () => {
  const f = useCurrentFrame();
  const flipA = at("stopwatch", 166.2), frz = at("stopwatch", 167.4);
  const flip = interpolate(f, [flipA, flipA + 24], [0, 1], { ...clamp, easing: ease.inOut });
  const days = flip > 0.5 ? 1 : 0;
  const tf = Math.min(f, frz);
  const sec = tf * 0.045 + (flip > 0 ? flip * 1.5 : 0), big = tf * 0.004 + flip * 0.3;
  const settle = f > frz ? Math.exp(-(f - frz) / 6) * Math.sin((f - frz) * 1.3) * 0.004 : 0;
  const br = ramp(f, frz, 10, ease.back);
  const push = interpolate(f, [0, 234], [0, 1], clamp);
  return (
    <WorldGrade world="race" id="c214" amount={0.6} top={<>
      <Kicker text="НЕ МИНУТЫ," x={110} y={300} start={at("stopwatch", 165.4)} size={84} />
      <Kicker text="А ДНИ" x={110} y={390} start={at("stopwatch", 166.5)} size={150} color={C.lime} />
      <div style={{ position: "absolute", left: 1262 - 480, top: 590 - 440, width: 960, height: 880, opacity: br, pointerEvents: "none" }}>
        <svg width={960} height={880} style={{ overflow: "visible", filter: "drop-shadow(0 0 10px rgba(215,224,18,.6))" }}>
          {[[60, 40, 1, 1], [900, 40, -1, 1], [60, 840, 1, -1], [900, 840, -1, -1]].map(([x, y, sx, sy], i) =>
            <path key={i} d={`M${x} ${y + sy * 90 * br}V${y}H${x + sx * 90 * br}`} stroke={C.lime} strokeWidth={8} fill="none" />)}
        </svg>
        <div style={{ position: "absolute", left: 900, top: 40, transform: "translate(-100%, -120%)", background: C.lime, color: "#0B0F14", fontFamily: FONT.head, fontWeight: 900, fontSize: 48, padding: "6px 22px" }}>ЗАПОМНИТЕ</div>
      </div>
      <Kicker text="скоро станет понятно, почему это важно" x={110} y={960} start={at("stopwatch", 168.7)} size={40} />
    </>}>
      <AbsoluteFill style={{ filter: "blur(18px) brightness(.55) saturate(1.1)", transform: "scale(1.15)" }}><Footage src="b2_tent.mp4" vignette={0} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 45% 55% at 60% 52%, rgba(255,200,140,.18) 0%, rgba(0,0,0,0) 60%, rgba(0,0,0,.5) 100%)" }} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig pos={[0.2 * push, 0.15, 6.2 - 0.5 * push]} target={[0, 0.05, 0]} fov={30} />
        <GLSetup exposure={1.1} />
        <Hdri file="studio_small_09_1k.hdr" intensity={1.4} rotation={0.6 + f * 0.004} />
        <directionalLight position={[-3, 5, 6]} intensity={1.4} color="#fff1d6" />
        <group position={[0.92, -0.12, 0]} rotation={[-0.12 + settle, -0.35 + flip * Math.PI * 2 + 0.06 * Math.sin(f / 40), 0.05]} scale={0.95}>
          <Stopwatch days={days} sec={f > frz ? Math.min(f, frz) * 0.045 + 1.5 : sec} big={f > frz ? frz * 0.004 + 0.3 : big} />
        </group>
      </ThreeCanvas>
    </WorldGrade>
  );
};

// 2.16 «Отбор здесь отчасти жёсткий, отчасти случайный.» — two dice (PBR, HDRI) tumble across green felt with motion smear and settle;
// the words land with them: «отчасти ЖЁСТКИЙ» · «отчасти СЛУЧАЙНЫЙ».
const roll = (f: number, a: number, d: number, from: [number, number, number], to: [number, number, number], spins: [number, number, number], end: number) => {
  const k = interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: ease.out });
  const hop = Math.abs(Math.sin(k * Math.PI * 3)) * (1 - k) * 1.2;
  const pos: [number, number, number] = [from[0] + (to[0] - from[0]) * k, 0.5 + hop, from[2] + (to[2] - from[2]) * k];
  const e = faceUp[end];
  const rot: [number, number, number] = [e[0] + spins[0] * (1 - k), e[1] + spins[1] * (1 - k), e[2] + spins[2] * (1 - k)];
  const v = Math.abs(interpolate(f + 1, [a, a + d], [0, 1], { ...clamp, easing: ease.out }) - k);
  return { pos, rot, v };
};
export const DiceShot: React.FC = () => {
  const f = useCurrentFrame();
  const a = roll(f, -6, 40, [-5.2, 0.5, 1.8], [-1.1, 0.5, 0.2], [9, 4, 6], 6);
  const b = roll(f, at("dice", 179.6), 36, [6, 0.5, 2.5], [1.2, 0.5, 0.6], [-8, 5, -7], 3);
  const smear = Math.min(14, Math.max(a.v, b.v) * 300);
  return (
    <WorldGrade world="race" id="c216" amount={0.6} top={<>
      <div style={{ position: "absolute", left: 160, top: 130, fontFamily: FONT.head, opacity: ramp(f, at("dice", 178.3), 10) }}>
        <div style={{ fontWeight: 800, fontSize: 44, color: "rgba(255,255,255,.85)" }}>отчасти</div>
        <div style={{ fontWeight: 900, fontSize: 104, color: "#fff", lineHeight: 1 }}>ЖЁСТКИЙ</div>
      </div>
      <div style={{ position: "absolute", right: 160, top: 130, textAlign: "right", fontFamily: FONT.head, opacity: ramp(f, at("dice", 179.9), 10) }}>
        <div style={{ fontWeight: 800, fontSize: 44, color: "rgba(255,255,255,.85)" }}>отчасти</div>
        <div style={{ fontWeight: 900, fontSize: 104, color: C.lime, lineHeight: 1 }}>СЛУЧАЙНЫЙ</div>
      </div>
      <Kicker text="ОТБОР" x={960 - 120} y={40} start={0} size={64} />
    </>}>
      <AbsoluteFill style={{ background: "#0a1410", filter: smear > 1 ? `blur(${smear * 0.15}px)` : undefined }}>
        <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }} shadows>
          <CameraRig pos={[0.4 + f * 0.003, 4.2 - f * 0.004, 7.2 - f * 0.006]} target={[0, 0.3, 0.4]} fov={32} />
          <GLSetup exposure={1.05} />
          <Hdri file="brown_photostudio_02_1k.hdr" intensity={0.9} rotation={1.4} />
          <spotLight position={[2, 9, 4]} angle={0.5} penumbra={0.8} intensity={260} color="#fff0dc" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
          <Felt />
          <group position={a.pos} rotation={a.rot}><Die /></group>
          {f >= at("dice", 179.6) && <group position={b.pos} rotation={b.rot}><Die /></group>}
        </ThreeCanvas>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 55% at 50% 60%, rgba(0,0,0,0) 30%, rgba(0,0,0,.75) 100%)" }} />
      </AbsoluteFill>
    </WorldGrade>
  );
};
