import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BtGrade } from "../../../lib/bt/Grade";
import { Kicker } from "../../../lib/bt/Type";
import { BreathGauge, Lungs, breathCycle } from "../../../lib/bt/Lungs";
import { Wisps2D } from "../../../lib/bt/a/Puffs"; // editor pass: soft wisps instead of Puffs2D
import { BT, C, clamp, ease } from "../../../lib/bt/theme";

// 0.13 «Сегодня вы попробуете этот налог заплатить и даже уменьшить.» — lungs breathe over a blurred real crowd; the tariff gauge
// swings up on «заплатить», then drops into the green on «уменьшить» (breathing slows at the same time).
export const Meter: React.FC = () => {
  const f = useCurrentFrame();
  const slow = interpolate(f, [100, 130], [0, 1], clamp);
  const b = breathCycle(f / 30, 24 - 10 * slow);
  const needle = f < 70 ? interpolate(f, [6, 26], [0.3, 0.55], { ...clamp, easing: ease.out }) : f < 100 ? interpolate(f, [70, 82], [0.55, 0.86], { ...clamp, easing: ease.back })
    : interpolate(f, [100, 120], [0.86, 0.22], { ...clamp, easing: ease.inOut });
  return (
    <BtGrade look="data" id="g13" top={<>
      <Kicker text="ЗАПЛАТИТЬ" x={1290} y={160} at={70} size={60} color={BT.bad} />
      <Kicker text="…И УМЕНЬШИТЬ" x={1290} y={250} at={100} size={60} color={C.lime} />
    </>}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 70% at 35% 45%, ${BT.air2} 0%, ${BT.air0} 70%, ${BT.navyEdge} 100%)` }} />
      <Lungs x={560} y={470} size={560} breath={b} at={-10} />
      <Wisps2D points={[[560, 230]]} rate={(24 - 10 * slow) / 60} dir={[0, -150]} size={110} opacity={0.4} seed="mt" life={2.2} />
      <BreathGauge x={1450} y={560} size={600} needle={needle} label="ТАРИФ НА ВЫДОХ" at={-10} />
    </BtGrade>
  );
};
