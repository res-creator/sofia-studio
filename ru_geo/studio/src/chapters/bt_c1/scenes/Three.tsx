import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import type { Cam } from "../../../lib/three/CameraRig";
import { project } from "../../../lib/three/CameraRig";
import { EarthScene, POP_CENTERS, ll2v, type EarthCam } from "../../../lib/bt/Earth";
import { BreathPuffs } from "../../../lib/bt/Breath3D";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, ClockPlate, Kicker, Leader, Tag } from "../../../lib/bt/Type";
import { BreathScale3D, SCALE_PAN_L, SCALE_PAN_R } from "../../../lib/bt/a/Desk";
import { breaths } from "../../../lib/bt/a/Puffs";
import { PuffList3D } from "../../../lib/bt/a/Puffs";
import { BT, clamp, ease, lerp, lerp3 } from "../../../lib/bt/theme";

const at = (s: number, s0: number) => Math.round((s - s0) * 30);
const Canvas: React.FC<{ children: React.ReactNode }> = ({ children }) => <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>{children}</ThreeCanvas>;

// 1.02 «Один спокойный выдох уносит 30 или 40 миллиграммов углекислого газа. Примерно как пара рисовых зёрнышек.» — a tiny brass balance
// on the desk; one exhale drifts in and settles on the left pan (the beam dips), «≈ 30–40 мг» lands on «миллиграммов»; two rice
// grains drop on the right pan on «рисовых» and the beam levels.
export const Scale: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30, S0 = 58.10;
  const riceA = interpolate(f, [at(64.6, S0), at(64.6, S0) + 9], [0, 1], clamp), riceB = interpolate(f, [at(65.0, S0), at(65.0, S0) + 9], [0, 1], clamp);
  const settle = interpolate(f, [8, 40], [0, 1], { ...clamp, easing: ease.out });
  const tilt = f < at(64.9, S0) ? lerp(0, 0.16, settle) + 0.01 * Math.sin(t * 2) : interpolate(f, [at(64.9, S0), at(65.5, S0) + 8], [0.16, 0.0], { ...clamp, easing: ease.back });
  const p = interpolate(f, [0, 236], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([-0.6, 1.55, 2.9], [0.55, 1.25, 2.45], p), target: lerp3([-0.35, 0.85, 0], [0.35, 0.82, 0], p), fov: 34 };
  const rice = project(SCALE_PAN_R(tilt), cam);
  return (
    <BtGrade look="paper" id="g102" top={<>
      <Kicker text="ОДИН СПОКОЙНЫЙ ВЫДОХ" x={110} y={110} at={0} size={48} />
      <BigNumber n="≈ 30–40 мг" label="CO2 в одном спокойном выдохе (наш расчёт)" x={110} y={760} at={at(61.2, S0)} size={150} labelSize={40} labelWidth={900} />
      <Leader x1={rice.x} y1={rice.y - 20} x2={1700} y2={250} at={at(64.3, S0)} />
      <Tag text="≈ ПАРА РИСОВЫХ ЗЁРНЫШЕК" x={1810} y={210} at={at(64.3, S0) + 4} size={46} dot="#F6F1E4" anchor="right" />
    </>}>
      <AbsoluteFill style={{ background: "#1a120b" }}>
        <Canvas>
          <BreathScale3D cam={cam} t={t} tilt={tilt} puff={interpolate(f, [10, 40], [0.2, 1], { ...clamp, easing: ease.out })} rice={[riceA, riceB]} />
          {/* the exhale arrives from the left and dissolves into the cloud on the pan */}
          <PuffList3D t={t} births={[{ t0: -0.3, pos: [-2.0, 1.1, 0.4], dir: [1.15, -0.35, -0.4], size: 1.5, life: 1.6 }]} scale={900} opacity={0.5} />
          {/* soft vapour keeps curling off the settled puff */}
          <PuffList3D t={t} births={breaths(0.6, 9, 0.7, SCALE_PAN_L(tilt), [0.05, 0.35, 0], { size: 0.5, life: 2.2 })} scale={900} opacity={0.3} spread={0.12} />
        </Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};

// 1.11 «В 1985 году человечество выдыхало чуть больше миллиарда тонн в год. Через 30 лет…» — the breathing Earth (SP2): thin puffs
// (1985), «1,18 млрд т» on «миллиарда»; on «Через 30 лет» the year plate rolls 1985 → 2015 and the puffs thicken.
export const Earth: React.FC = () => {
  const f = useCurrentFrame(), S0 = 94.55;
  const p = interpolate(f, [0, 222], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: EarthCam = { lat: lerp(30, 20, p), lon: lerp(40, 85, p), dist: lerp(3.3, 2.75, p), tlat: lerp(24, 18, p), tlon: lerp(45, 82, p), tdist: lerp(0.0, 0.25, p), fov: 30 };
  const thick = interpolate(f, [at(100.9, S0), at(101.9, S0)], [0, 1], { ...clamp, easing: ease.inOut });
  const emit = POP_CENTERS.map(([lat, lon, w]) => {
    const n = ll2v(lat, lon, 1);
    return { pos: ll2v(lat, lon, 1.012), dir: [n[0] * 0.22, n[1] * 0.22, n[2] * 0.22] as [number, number, number], period: 1.1, weight: 0.5 + 0.5 * w, size: 0.75 + 0.5 * w, spread: 0.05, life: 3.2 };
  });
  return (
    <BtGrade look="data" id="g111" top={<>
      <ClockPlate from="1985" to="2015" at={0} roll={[at(100.9, S0), at(101.7, S0)]} x={1580} y={190} size={110} caption="год" />
      <div style={{ opacity: interpolate(f, [at(100.8, S0), at(101.1, S0)], [1, 0], clamp) }}>
        <BigNumber n="≈ 1,18 млрд т" label="выдох человечества за год, 1985" x={110} y={760} at={at(99.1, S0)} size={140} labelSize={40} labelWidth={1000} />
      </div>
    </>}>
      <EarthScene utc={7.6} decl={12} cam={cam} dayGain={1.5} nightBoost={2.2}
        inner={<BreathPuffs t={f / 30 + 3} emitters={emit} n={7} scale={150} opacity={0.14 + 0.2 * thick} maxPuffs={3} additive />} />
    </BtGrade>
  );
};
