import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AsGrade, ScreenBg } from "../../../lib/as/Grade";
import { TokenMeter } from "../../../lib/as/Meter";
import { Balance, Bars, PriceTag } from "../../../lib/as/Money";
import { Caption, Kicker } from "../../../lib/as/Type";
import { AS, clamp } from "../../../lib/as/theme";

// 0.02 «Не рубли. До ста миллионов токенов нейросети.» — a ruble price tag swings in and is struck on «рубли»; on «до ста миллионов»
// the SIGNATURE token meter fills and its lime counter rolls to 100 000 000 (narration: «до»). Camera: slow push.
export const Meter: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 107], [1, 1.05], clamp);
  return (
    <AsGrade look="screen" id="g02" top={<>
      <Kicker text="В НЕДЕЛЮ КАЖДОМУ" x={260} y={760} at={70} size={64} color={AS.token} />
    </>}>
      <ScreenBg glow={[40, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <PriceTag x={1180} y={250} at={-6} price="РУБЛИ" w={560} size={96} strikeAt={10} out={24} />
        <TokenMeter x={260} y={330} at={16} keys={[[22, 0], [64, 1]]} prefix="до " label="токенов нейросети" countSize={130} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 0.06 «Деньги у них никто не забирал, токены дали сверху. Но представим, что выбор дали вам: деньги или нейросеть.» — a balance:
// rubles on the left from frame 0; on «токены дали сверху» token hexes drop onto the right pan; on «выбор дали вам» the beam wavers,
// labels ДЕНЬГИ / НЕЙРОСЕТЬ land on «деньги или нейросеть».
export const Balance0: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 235], [1.02, 1.08], clamp);
  return (
    <AsGrade look="screen" id="g06" top={<>
      <Kicker text="ТОКЕНЫ СВЕРХУ" x={960} y={110} at={70} size={64} color={AS.token} anchor="center" out={108} />
      <Kicker text="А ЕСЛИ ВЫБИРАЕТЕ ВЫ?" x={960} y={110} at={118} size={64} anchor="center" />
    </>}>
      <ScreenBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 60%" }}>
        <Balance cx={960} cy={330} at={-12} span={500} coins={6} tokens={8} tokensAt={66}
          tilt={[[0, -12], [72, -12], [100, 5], [130, 0], [150, 0], [172, 7], [192, -7], [212, 4], [235, 0]]}
          leftLabel="ДЕНЬГИ" rightLabel="НЕЙРОСЕТЬ" labelAt={172} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 0.10 «почти в полтора раза лучше тех, кто учился без неё,» — two bars: with the chat bot grows to ≈ 1,5× the one without.
export const Bars0: React.FC = () => (
  <AsGrade look="screen" id="g10" top={<>
    <Kicker text="ЗАДАЧИ НА ТРЕНИРОВКЕ" x={960} y={110} at={0} size={60} anchor="center" />
  </>}>
    <ScreenBg glow={[50, 60]} />
    <Bars x={600} y={290} at={-8} max={160} h={500} bw={260} gap={200}
      items={[{ label: "С НЕЙРОСЕТЬЮ", v: 148, text: "почти × 1,5", color: AS.token, at: 8 }, { label: "БЕЗ НЕЁ", v: 100, text: "", color: "#8A98A5", at: -8 }]} />
  </AsGrade>
);
