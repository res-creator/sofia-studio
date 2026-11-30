import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { BtGrade } from "../../../lib/bt/Grade";
import { Kicker } from "../../../lib/bt/Type";
import { Lungs, breathCycle } from "../../../lib/bt/Lungs";
import { Balance2D } from "../../../lib/bt/a/Graphics";
import { Wisps2D } from "../../../lib/bt/a/Puffs";
import { BT, C, clamp, ease } from "../../../lib/bt/theme";

const at = (s: number, s0: number) => Math.round((s - s0) * 30);

// 2.07 SP7 «Лёгкие только выносят его наружу.» — CO2 dots ride the blood up a vessel from a warm cell (bottom) into the lungs, which
// breathe them out as puffs at the top. Over the blurred cells footage.
export const LungsOut: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30;
  const b = breathCycle(t + 0.3, 30);
  const dots = Array.from({ length: 9 }, (_, i) => {
    const u = ((t * 0.55 + i / 9) % 1);
    const y = 1000 - u * 560, x = 960 + Math.sin(u * 7 + i) * 14;
    return <circle key={i} cx={x} cy={y} r={14} fill={BT.fossil} opacity={Math.min(1, u * 6) * (1 - Math.max(0, u - 0.85) * 6)} style={{ filter: `drop-shadow(0 0 8px ${BT.fossil})` }} />;
  });
  return (
    <BtGrade look="data" id="g207" top={<Kicker text="ЛЁГКИЕ ТОЛЬКО ВЫНОСЯТ" x={110} y={110} at={-10} size={60} color={C.lime} />}>
      <Footage src="bt/c2_cells.mp4" startFrom={20} vignette={0} filter="blur(16px) brightness(0.35) saturate(0.8)" />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 100%, rgba(255,140,40,0.45) 0%, rgba(0,0,0,0) 30%)` }} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d="M960 1080 L960 430" stroke="rgba(200,60,60,.55)" strokeWidth={34} strokeLinecap="round" />
        {dots}
      </svg>
      <Lungs x={960} y={420} size={560} breath={b} at={-20} />
      <Wisps2D points={[[960, 170]]} rate={1} dir={[0, -140]} size={130} opacity={0.4} seed="l207" life={2} />
    </BtGrade>
  );
};

// 2.15 SP8 «а час бега в среднем темпе обходится дороже, чем вся ночь.» — a balance: НОЧЬ СНА 180 г vs ЧАС БЕГА 240 г; the beam tips
// toward the run on «дороже».
export const Balance: React.FC = () => {
  const f = useCurrentFrame(), S0 = 195.3, d = at(198.1, S0);
  const tilt = interpolate(f, [d - 4, d + 10], [0, 0.75], { ...clamp, easing: ease.back });
  return (
    <BtGrade look="data" id="g215" top={<Kicker text="ДОРОЖЕ, ЧЕМ ВСЯ НОЧЬ" x={960} y={110} at={d} size={60} anchor="center" color={C.lime} />}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 70% at 50% 45%, ${BT.air2} 0%, ${BT.air0} 70%, ${BT.navyEdge} 100%)` }} />
      <Balance2D x={960} y={340} w={1000} tilt={tilt} at={-20} a={{ name: "НОЧЬ СНА", v: "180 г", at: -14, color: BT.breath }} b={{ name: "ЧАС БЕГА", v: "240 г", at: at(196.1, S0), color: BT.courier }} />
    </BtGrade>
  );
};
