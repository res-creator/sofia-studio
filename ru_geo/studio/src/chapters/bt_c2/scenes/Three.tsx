import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import type { Cam } from "../../../lib/three/CameraRig";
import { project } from "../../../lib/three/CameraRig";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, Kicker, Leader, Tag } from "../../../lib/bt/Type";
import { breathCycle } from "../../../lib/bt/Lungs";
import { HEAD_SLEEP, MOUTH, MishaRide, MishaSleep, mishaHead } from "../../../lib/bt/a/Misha";
import { InvoicePair3D } from "../../../lib/bt/a/Desk";
import { breaths, type Birth } from "../../../lib/bt/a/Puffs";
import { BT, C, clamp, ease, lerp3 } from "../../../lib/bt/theme";

const at = (s: number, s0: number) => Math.round((s - s0) * 30);
const Canvas: React.FC<{ children: React.ReactNode }> = ({ children }) => <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>{children}</ThreeCanvas>;
const SKY = "linear-gradient(180deg,#5d7d9c 0%,#a9bfd0 60%,#c9b9a4 100%)";
const BACK: [number, number, number] = [-0.9, 0.18, 0];

// 2.02 «Знакомьтесь, Миша. Ему 32, он развозит заказы на велосипеде, и его мы тоже придумали.» — the figurine courier rides his street at
// an easy pace (a puff every 0.9 s); the camera swings from a high front 3/4 to a low rear 3/4; «МИША, 32» on «Миша», «ПЕРСОНАЖ ПРИДУМАН».
export const Misha: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30, S0 = 138.85;
  const p = interpolate(f, [0, 184], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([2.6, 2.0, 2.4], [-1.6, 1.3, 3.6], p), target: lerp3([0.2, 1.15, 0], [0.4, 1.0, 0], p), fov: 36 };
  const head = project(mishaHead(), cam);
  return (
    <BtGrade look="air" id="g202" top={<>
      <Leader x1={head.x} y1={head.y - 40} x2={head.x + 230} y2={head.y - 190} at={at(139.5, S0)} />
      <Tag text="МИША, 32" x={head.x + 230} y={head.y - 190} at={at(139.5, S0) + 4} size={52} dot={BT.courier} />
      <Kicker text="ПЕРСОНАЖ ПРИДУМАН" x={110} y={900} at={at(144.0, S0)} size={60} color={C.lime} />
    </>}>
      <AbsoluteFill style={{ background: SKY }}>
        <Canvas><MishaRide t={t} x={8 + t * 4.0} cam={cam} cadence={1.3} births={breaths(-1.5, 8, 0.9, MOUTH, BACK)} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};

// 2.04 «Все цифры про Мишу дальше мы посчитали сами, по данным учёных.» — the warm desk: Миша's invoice is a growing stack of pages, the
// neighbour's one sheet; «≈ × 1,5» lands on «посчитали».
export const Stack: React.FC = () => {
  const f = useCurrentFrame(), S0 = 148.1;
  const p = interpolate(f, [0, 132], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([1.2, 2.2, 4.6], [-0.4, 2.5, 4.4], p), target: lerp3([0.0, 0.1, -0.6], [0.0, 0.1, -0.7], p), fov: 40 };
  const k = interpolate(f, [0, 40], [0.35, 1], { ...clamp, easing: ease.out });
  return (
    <BtGrade look="paper" id="g204" top={<BigNumber n="≈ × 1,5" label="выдох курьера на велосипеде против офисного дня (наш расчёт)" x={110} y={90} at={at(150.0, S0)} size={130} labelSize={40} labelWidth={1200} />}>
      <AbsoluteFill style={{ background: "#1a120b" }}>
        <Canvas><InvoicePair3D cam={cam} sheets={34} stackK={k} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};

// 2.09 «…тем больше еды сгорает и тем больше он выдыхает. Миша решает схитрить и задерживает дыхание, бесполезно.» — the street tilts
// uphill, cadence and puffs speed up (every 0.42 s → faster); on «задерживает» the puffs STOP and his cheeks swell; «БЕСПОЛЕЗНО».
export const Uphill: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30, S0 = 164.2, hold = (170.0 - S0);
  const slope = 0.13;
  const p = interpolate(f, [0, 240], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([0.2, 1.4, 4.4], [1.9, 1.6, 3.6], p), target: lerp3([0.0, 1.1, 0], [0.2, 1.3, 0], p), fov: 36 };
  const cheeks = interpolate(t, [hold + 0.1, hold + 0.6], [0, 1], { ...clamp, easing: ease.out });
  const births: Birth[] = breaths(-1.2, hold, 0.45, MOUTH, BACK, { accel: 0.97, size: 1.1 });
  const head = project(mishaHead(slope), cam);
  return (
    <BtGrade look="air" id="g209" top={<>
      <div style={{ opacity: interpolate(f, [at(169.8, S0), at(170.0, S0)], [1, 0], clamp) }}><Kicker text="В ГОРУ: ВЫДОХ ЧАЩЕ" x={110} y={110} at={-10} size={56} /></div>
      <Leader x1={head.x} y1={head.y - 30} x2={head.x + 160} y2={Math.max(200, head.y - 200)} at={at(170.0, S0)} color={BT.bad} />
      <Tag text="ЗАДЕРЖАЛ ДЫХАНИЕ" x={Math.min(head.x + 160, 1810 - 560)} y={Math.max(200, head.y - 200)} at={at(170.0, S0) + 4} size={50} dot={BT.bad} />
      <Kicker text="БЕСПОЛЕЗНО" x={110} y={900} at={at(171.3, S0)} size={72} color={C.lime} />
    </>}>
      <AbsoluteFill style={{ background: SKY }}>
        <Canvas><MishaRide t={t} x={20 + t * 3.0 * (t < hold ? 1 : 0.85)} cam={cam} cadence={1.9} slope={slope} births={births} cheeks={cheeks} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};

// 2.11 «За следующую минуту-две Миша выдохнет всё, что накопил.» — cheeks deflate, one BIG burst of vapour, then fast deep breaths.
export const Burst: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30, S0 = 177.5;
  const p = interpolate(f, [0, 120], [0, 1], { ...clamp, easing: ease.out });
  const cam: Cam = { pos: lerp3([2.4, 1.75, 1.6], [2.9, 1.6, 2.6], p), target: lerp3([0.0, 1.45, 0], [-0.4, 1.35, 0], p), fov: 36 };
  const cheeks = interpolate(t, [0.1, 0.4], [1, 0], clamp);
  const births: Birth[] = [{ t0: 0.25, pos: MOUTH, dir: [-1.6, 0.35, 0.3], size: 3.2, life: 2.8, w: 1.1 }, ...breaths(1.0, 4.2, 0.38, MOUTH, BACK, { size: 1.4, life: 2.0 })];
  return (
    <BtGrade look="air" id="g211" top={<Kicker text="ВЫДОХНЕТ ВСЁ" x={110} y={900} at={at(179.6, S0)} size={72} color={C.lime} />}>
      <AbsoluteFill style={{ background: SKY }}>
        <Canvas><MishaRide t={t} x={40 + t * 3.2} cam={cam} cadence={1.5} births={births} cheeks={cheeks} puffScale={800} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};

// 2.13 «Тогда Миша решает больше спать. Это самый дешёвый тариф.» — Миша asleep in a small bedroom at night; the blanket rises and falls,
// one slow puff per breath; «САМЫЙ ДЕШЁВЫЙ ТАРИФ».
export const Sleep: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30, S0 = 188.2;
  const p = interpolate(f, [0, 126], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([1.9, 2.0, 2.9], [1.3, 1.6, 2.3], p), target: lerp3([-0.5, 0.65, 0], [-0.7, 0.7, 0], p), fov: 38 };
  const mouth: [number, number, number] = [HEAD_SLEEP[0] + 0.02, HEAD_SLEEP[1] + 0.1, HEAD_SLEEP[2] + 0.06];
  const births = breaths(-1.0, 5, 3.0, mouth, [0.25, 0.45, 0.25], { size: 0.9, life: 2.8 });
  const head = project(HEAD_SLEEP, cam);
  return (
    <BtGrade look="air" id="g213" top={<>
      <Leader x1={head.x} y1={head.y - 30} x2={head.x - 160} y2={head.y - 240} at={4} />
      <Tag text="МИША СПИТ" x={head.x - 160} y={head.y - 240} at={8} size={48} dot={BT.courier} anchor="right" />
      <Kicker text="САМЫЙ ДЕШЁВЫЙ ТАРИФ" x={110} y={900} at={at(191.3, S0)} size={64} color={C.lime} />
    </>}>
      <AbsoluteFill style={{ background: "#0b1220" }}>
        <Canvas><MishaSleep t={t} cam={cam} births={births} breath={breathCycle(t + 0.6, 20)} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};
