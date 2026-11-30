import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, Kicker, Tag } from "../../../lib/bt/Type";
import { InvoiceCard } from "../../../lib/bt/Invoice";
import { CoinStack } from "../../../lib/bt/Coin";
import { CardA } from "../../../lib/bt/a/CardA";
import { CoinClock, ShareStrip } from "../../../lib/bt/a/Graphics";
import { BT, C, clamp } from "../../../lib/bt/theme";

const at = (s: number, s0: number) => Math.round((s - s0) * 30);

// 3.01 chapter card over the blurred power plant (where the price of a tonne comes from).
export const Card: React.FC = () => <CardA number="3" title="Наш расчёт" bg={<Footage src="bt/c3_plant.mp4" vignette={0} />} />;

// 3.02 «Цену тонны придумывать не нужно.» — a power plant reflected in a lake at dawn (real).
export const Price: React.FC = () => (
  <BtGrade look="fossil" id="g302" top={<Kicker text="ЦЕНУ ТОННЫ НЕ ПРИДУМЫВАЕМ" x={110} y={880} at={-10} size={60} color={C.lime} />}>
    <Footage src="bt/c3_plant.mp4" scale={[1.06, 1.12]} vignette={0} />
  </BtGrade>
);

// 3.03 «В Европе заводы и электростанции уже покупают…» — a row of cooling towers (real, no logos).
export const Plants: React.FC = () => (
  <BtGrade look="fossil" id="g303" top={<Tag text="ЕВРОПА: ЗАВОДЫ И ЭЛЕКТРОСТАНЦИИ" x={110} y={140} at={at(234.8, 234.55)} size={50} dot={BT.fossil} />}>
    <Footage src="bt/c3_towers.mp4" scale={[1.04, 1.1]} pan={[[20, 0], [-20, 0]]} vignette={0} />
  </BtGrade>
);

// 3.04 «…на бирже разрешения на каждую тонну углекислого газа.» — smoking stacks over a field (real); our generic permit plate (no
// exchange UI): «1 РАЗРЕШЕНИЕ = 1 ТОННА CO2».
const Permit: React.FC<{ at: number }> = ({ at: a }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [a, a + 10], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 1810, top: 650, whiteSpace: "nowrap", transform: `translate(-100%,0) translateY(${(1 - k) * 60}px) rotate(-3deg)`, opacity: k, padding: "26px 44px", borderRadius: 18,
      background: BT.paper, border: `4px dashed ${BT.inkDim}`, boxShadow: "0 20px 50px rgba(0,0,0,.55)", fontFamily: "Montserrat, sans-serif", color: BT.ink }}>
      <div style={{ fontWeight: 800, fontSize: 40, letterSpacing: 3, color: BT.inkDim }}>РАЗРЕШЕНИЕ НА ВЫБРОС</div>
      <div style={{ fontWeight: 900, fontSize: 76, lineHeight: 1.1 }}>= 1 ТОННА CO2</div>
    </div>
  );
};
export const Permits: React.FC = () => (
  <BtGrade look="fossil" id="g304" top={<>
    <Kicker text="РАЗРЕШЕНИЯ ПОКУПАЮТ НА БИРЖЕ" x={110} y={110} at={-10} size={56} />
    <Permit at={at(238.3, 237.9)} />
  </>}>
    <Footage src="bt/c3_coal.mp4" scale={[1.04, 1.1]} vignette={0} />
  </BtGrade>
);

// 3.06 «Средний человек, считая детей, выдыхает за год около 275 килограммов.» — a family walking down a sunny forest path (real, from behind).
export const Average: React.FC = () => (
  <BtGrade look="field" id="g306" top={<>
    <Kicker text="СРЕДНИЙ ЧЕЛОВЕК, СЧИТАЯ ДЕТЕЙ" x={110} y={110} at={-10} size={52} />
    <BigNumber n="≈ 275 кг" label="CO2 выдоха за год (данные 2015)" x={110} y={700} at={at(251.8, 248.1)} size={180} labelSize={42} labelWidth={900} />
  </>}>
    <Footage src="bt/c3_family.mp4" scale={[1.04, 1.12]} vignette={0} />
  </BtGrade>
);

// 3.07 «По европейской цене и курсу ЦБ на конец ноября выходит около 2 100 рублей.» — euro coins rain on a pile (real); one number at a
// time: «≈ 23 €» on «цене», then the c0 invoice slides back in with «2 100 ₽» printed on «2 100».
export const Convert: React.FC = () => {
  const f = useCurrentFrame(), S0 = 254.4, r = at(258.9, S0);
  const eur = interpolate(f, [r - 8, r], [1, 0], clamp);
  return (
    <BtGrade look="paper" id="g307" top={<>
      <div style={{ opacity: eur }}><BigNumber n="≈ 23 €" label="по цене тонны в ЕС, в год" x={110} y={110} at={at(255.8, S0)} size={170} labelSize={42} labelWidth={800} /></div>
      <BigNumber n="≈ 2 100 ₽" label="в год с человека (курс ЦБ 90,29 ₽ за €)" x={110} y={700} at={r} size={150} labelSize={40} labelWidth={900} />
      <InvoiceCard x={1220} y={110} w={540} at={r - 16} rowsAt={r - 30} totalAt={r + 2} total="2 100 ₽" />
    </>}>
      <Footage src="bt/c3_coins.mp4" scale={[1.04, 1.1]} vignette={0} filter="brightness(0.8)" />
    </BtGrade>
  );
};

// 3.09 «Миша весь день крутит педали, а платит больше.» — a cyclist on a country lane (real, other trim; uncaptioned).
export const PedalsMore: React.FC = () => (
  <BtGrade look="air" id="g309" top={<>
    <Kicker text="ВЕСЬ ДЕНЬ КРУТИТ ПЕДАЛИ" x={110} y={110} at={-10} size={56} />
    <Kicker text="…А ПЛАТИТ БОЛЬШЕ" x={110} y={880} at={at(270.9, 268.3)} size={72} color={C.lime} />
  </>}>
    <Footage src="bt/c3_legs.mp4" startFrom={6} scale={[1.06, 1.12]} vignette={0} />
  </BtGrade>
);

// 3.10 SP10 «В среднем рубль набегает примерно за 4 часа.» — a clock face; its hand sweeps 4 hours and fills a gold ruble.
export const CoinClockShot: React.FC = () => {
  const S0 = 271.8;
  return (
    <BtGrade look="data" id="g310" top={<>
      <Kicker text="1 РУБЛЬ НАБЕГАЕТ" x={1180} y={360} at={-10} size={60} />
      <BigNumber n="≈ за 4 часа" label="спокойного дыхания (наш расчёт)" x={1180} y={460} at={at(274.6, S0)} size={110} labelSize={40} labelWidth={640} />
    </>}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 70% at 35% 50%, ${BT.air2} 0%, ${BT.air0} 70%, ${BT.navyEdge} 100%)` }} />
      <CoinClock x={620} y={540} size={600} at={at(272.7, S0)} dur={at(274.7, S0) - at(272.7, S0)} />
    </BtGrade>
  );
};

// 3.11 «Пока идёт это видео, вы надышали примерно на 4 копейки.» — hands with a phone in the dark (real); a coin drops, «≈ 4 коп.».
export const Kopecks: React.FC = () => {
  const S0 = 275.4;
  return (
    <BtGrade look="air" id="g311" top={<>
      <Kicker text="ПОКА ИДЁТ ЭТО ВИДЕО" x={110} y={110} at={-10} size={56} />
      <CoinStack x={1520} y={820} n={1} at={at(277.7, S0)} size={220} />
      <BigNumber n="≈ 4 коп." label="«налог» за это видео (наш расчёт)" x={110} y={700} at={at(278.0, S0)} size={180} labelSize={42} labelWidth={900} />
    </>}>
      <Footage src="bt/c3_phone.mp4" scale={[1.06, 1.12]} vignette={0} filter="brightness(1.1)" />
    </BtGrade>
  );
};

// 3.12 «А вся Россия выдыхает около 40 миллионов тонн в год.» — a Moscow skyline at dusk (real); «≈ 40 млн т».
export const Russia: React.FC = () => (
  <BtGrade look="air" id="g312" top={<>
    <Kicker text="ВСЯ РОССИЯ" x={110} y={110} at={-10} size={64} />
    <BigNumber n="≈ 40 млн т" label="CO2 выдоха всех жителей за год (наш расчёт)" x={110} y={700} at={at(281.3, 279.3)} size={170} labelSize={42} labelWidth={1100} />
  </>}>
    <Footage src="bt/c3_moscow.mp4" scale={[1.04, 1.1]} pan={[[20, 0], [-20, 0]]} vignette={0} />
  </BtGrade>
);

// 3.13 «Это чуть больше 2 % от её выбросов от топлива и цемента.» — one long orange bar (Russia's fuel + cement CO2, 2025); the breath
// sliver lights up on «2»; «≈ 2 %».
export const Share: React.FC = () => {
  const S0 = 283.15;
  return (
    <BtGrade look="data" id="g313" top={<>
      <ShareStrip x={110} y={240} w={1700} at={-20} sliverAt={at(284.0, S0)} frac={0.023} name="ВЫБРОСЫ CO2 РОССИИ ОТ ТОПЛИВА И ЦЕМЕНТА, 2025" sliverName="ВЫДОХ ЖИТЕЛЕЙ" />
      <BigNumber n="≈ 2 %" label="чуть больше: выдох жителей от этих выбросов (наш расчёт)" x={110} y={640} at={at(284.1, S0)} size={190} labelSize={42} labelWidth={1200} />
    </>}>
      <Footage src="bt/c3_moscow.mp4" startFrom={130} vignette={0} filter="blur(16px) brightness(0.4)" />
    </BtGrade>
  );
};

// 3.14 «Выходит, налог посчитать можно. Осталось понять, за что именно мы бы платили.» — a hand writing figures (real).
export const CanCount: React.FC = () => {
  const S0 = 287.8;
  return (
    <BtGrade look="paper" id="g314" top={<>
      <Kicker text="ПОСЧИТАТЬ — МОЖНО" x={110} y={110} at={at(289.0, S0)} size={64} />
      <Kicker text="НО ЗА ЧТО ПЛАТИМ?" x={110} y={880} at={at(292.1, S0)} size={72} color={C.lime} />
    </>}>
      <Footage src="bt/c3_writing.mp4" scale={[1.06, 1.12]} vignette={0} />
    </BtGrade>
  );
};

// 3.15 «И тут есть главная оговорка, с ней согласны и авторы, и климатологи.» — two scientists talk over a tablet (real).
export const Caveat: React.FC = () => {
  const S0 = 294.2;
  return (
    <BtGrade look="air" id="g315" top={<>
      <Tag text="ГЛАВНАЯ ОГОВОРКА" x={110} y={140} at={at(294.8, S0)} size={56} dot={BT.bad} />
      <Kicker text="СОГЛАСНЫ И АВТОРЫ, И КЛИМАТОЛОГИ" x={110} y={900} at={at(296.3, S0)} size={52} />
    </>}>
      <Footage src="bt/c3_lab.mp4" scale={[1.04, 1.1]} vignette={0} />
    </BtGrade>
  );
};

// 3.17 «Почему?» — oak leaves against the sun (real: the plants that take the carbon back, teased) → flash into chapter 4.
export const Why: React.FC = () => (
  <BtGrade look="field" id="g317" top={<OutlineText text="ПОЧЕМУ?" size={200} x={960} y={520} width={1500} start={2} dur={10} stroke={8} glow={1} />}>
    <Footage src="bt/c3_leaves.mp4" scale={[1.04, 1.1]} vignette={0} filter="brightness(0.6)" />
  </BtGrade>
);
