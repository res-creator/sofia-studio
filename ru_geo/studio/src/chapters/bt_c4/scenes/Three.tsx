import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import type { Cam } from "../../../lib/three/CameraRig";
import { project } from "../../../lib/three/CameraRig";
import { CarbonLoop, CL_POINTS, loopParamOf } from "../../../lib/bt/b/CarbonLoop";
import { BtGrade } from "../../../lib/bt/Grade";
import { Kicker, Tag } from "../../../lib/bt/Type";
import { BT, C, clamp, ease, lerp3 } from "../../../lib/bt/theme";
import { at } from "../timeline";

const Canvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>{children}</ThreeCanvas>
);
const SKY = "linear-gradient(180deg,#6f9cc4 0%,#b9d3e6 55%,#e9dcc2 100%)";
const P = { bun: loopParamOf(CL_POINTS.bun), misha: loopParamOf(CL_POINTS.misha), air: loopParamOf(CL_POINTS.air), field: loopParamOf(CL_POINTS.field) };
const fwd = (a: number, b: number) => (b >= a ? b : b + 1); // forward distance on the closed loop
const GREEN = "#7EE06A";

// 4.06 «Миша выдохнул этот углерод обратно. Воздух просто забрал своё, одолженное прошлым летом.» — the diorama: the green dot goes
// bun → Миша (eats) → out with his breath on «выдохнул» → up into the air on «Воздух забрал» → down into the wheat; «ДОЛГ ВОЗВРАЩЁН».
export const Loop: React.FC = () => {
  const f = useCurrentFrame();
  const pm = fwd(P.bun, P.misha), pa = fwd(P.bun, P.air), pf = fwd(P.bun, P.field + (P.field < P.bun ? 1 : 0));
  const e1 = at("loop", 317.6), e2 = at("loop", 318.9), e3 = at("loop", 319.8), e4 = at("loop", 322.6);
  const p = f < 14 ? interpolate(f, [0, 14], [P.bun, pm], { ...clamp, easing: ease.inOut })
    : f < e1 ? pm : f < e3 ? interpolate(f, [e1, e2 + 10], [pm, pa], { ...clamp, easing: ease.inOut }) : interpolate(f, [e3, e4], [pa, pf], { ...clamp, easing: ease.inOut });
  const k = interpolate(f, [0, 195], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([3.3, 2.5, 5.0], [1.7, 2.0, 5.5], k), target: lerp3([-0.4, 1.0, 0.2], [-0.6, 1.25, 0.1], k), fov: 38 };
  const lab = (pt: [number, number, number], dy = -70) => { const s = project(pt, cam); return { x: s.x, y: s.y + dy }; };
  const L = { field: lab(CL_POINTS.field, -90), bun: lab(CL_POINTS.bun, 90), misha: lab(CL_POINTS.misha, -110), air: lab(CL_POINTS.air, -60) };
  return (
    <BtGrade look="field" id="g406" top={<>
      <Tag text="ПОЛЕ" x={L.field.x} y={L.field.y} at={2} size={40} anchor="center" dot={BT.wheat} />
      <Tag text="БУЛКА" x={L.bun.x} y={L.bun.y} at={4} size={40} anchor="center" dot={BT.ruble} />
      <Tag text="МИША" x={L.misha.x} y={L.misha.y} at={6} size={40} anchor="center" dot={BT.courier} />
      <Tag text="ВОЗДУХ" x={L.air.x} y={L.air.y} at={at("loop", 319.8)} size={40} anchor="center" dot={BT.breathTint} />
      <Kicker text="ДОЛГ ВОЗВРАЩЁН" x={110} y={110} at={at("loop", 321.8)} size={80} color={C.lime} />
    </>}>
      <AbsoluteFill style={{ background: SKY }}>
        <Canvas><CarbonLoop t={f / 30} cam={cam} loopP={p} misha={f >= e1 ? 1 : 0} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};

// 4.09 «Сжигая их, мы добавляем в воздух углерод, которого там давно не было.» — the cut: orange dots climb out of the oil lens up the
// well and PILE UP above the block; the green dot keeps circling its loop. Camera low on the geological cut, rising.
export const Fossil: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 152], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([4.6, 0.9, 6.0], [3.8, 2.2, 7.4], k), target: lerp3([1.4, -0.6, 0.6], [1.0, 1.2, 0.2], k), fov: 40 };
  const n = interpolate(f, [at("fossil", 330.4), 152], [0, 60], clamp);
  const oil = project(CL_POINTS.oil, cam), cloud = project(CL_POINTS.cloud, cam);
  return (
    <BtGrade look="fossil" id="g409" top={<>
      <Tag text="НЕФТЬ · МИЛЛИОНЫ ЛЕТ" x={Math.min(1810, oil.x + 140)} y={Math.min(980, oil.y + 90)} at={-10} size={42} anchor="right" dot={BT.fossil} />
      <Kicker text="ДОБАВЛЯЕМ В ВОЗДУХ" x={110} y={110} at={at("fossil", 331.7)} size={60} color={BT.fossil} />
      <Tag text="НЕ ВОЗВРАЩАЕТСЯ" x={Math.min(1810, cloud.x + 380)} y={Math.min(700, cloud.y + 200)} at={at("fossil", 334.0)} size={48} anchor="right" dot={BT.bad} />
    </>}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#5d6f84 0%,#a9a49a 60%,#c7a98a 100%)" }}>
        <Canvas><CarbonLoop t={f / 30} cam={cam} loopP={P.field + f / 150} fossil={1} fossilN={n} exposure={0.95} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};
