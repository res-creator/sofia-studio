import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage, Plate } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, ClockPlate, Kicker, Strike, Tag } from "../../../lib/bt/Type";
import { TwoBars } from "../../../lib/bt/Bars";
import { RubleCoin } from "../../../lib/bt/Coin";
import { CardA } from "../../../lib/bt/a/CardA";
import { Wisps2D } from "../../../lib/bt/a/Puffs";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { Stamp2D, SubPill } from "../../../lib/bt/a/Graphics";
import { BT, C, clamp } from "../../../lib/bt/theme";

const at = (s: number, s0: number) => Math.round((s - s0) * 30);
const FOSSIL = "232,116,42";

// 2.01 chapter card over a blurred cyclist alley (the chapter's world).
export const Card: React.FC = () => <CardA number="2" title="Курьер платит больше" bg={<Footage src="bt/c2_cyclist.mp4" vignette={0} />} />;

// 2.03 «Квитанция у Миши толще, чем у соседа-бухгалтера.» — an accountant's desk from above: papers, calculator, laptop (real).
export const Office: React.FC = () => (
  <BtGrade look="paper" id="g203" top={<>
    <Kicker text="У МИШИ КВИТАНЦИЯ ТОЛЩЕ" x={110} y={110} at={-10} size={58} color={C.lime} />
    <Tag text="СОСЕД-БУХГАЛТЕР" x={110} y={900} at={at(146.9, 145.0)} size={50} dot={BT.paperShade} />
  </>}>
    <Footage src="bt/c2_office.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 10]]} vignette={0} />
  </BtGrade>
);

// 2.05 «Почему толще? Углекислый газ рождается…» — a cyclist's legs on a country lane (real); «ПОЧЕМУ ТОЛЩЕ?».
export const Why: React.FC = () => (
  <BtGrade look="air" id="g205" top={<OutlineText text="ПОЧЕМУ ТОЛЩЕ?" size={140} x={960} y={200} width={1700} start={at(152.8, 152.5)} dur={10} stroke={6} glow={1} />}>
    <Footage src="bt/c2_legs.mp4" scale={[1.06, 1.12]} vignette={0} />
  </BtGrade>
);

// 2.06 SP7 «…не в лёгких, а в клетках, когда тело сжигает еду.» — living cells under a microscope (real); «НЕ В ЛЁГКИХ» is struck out,
// «В КЛЕТКАХ» appears, and on «сжигает» a warm «stove» glow pulses inside the cells.
export const Cells: React.FC = () => {
  const f = useCurrentFrame(), S0 = 156.0, g = at(158.6, S0);
  const glow = interpolate(f, [g, g + 10, g + 40], [0, 1, 0.7], clamp) * (0.85 + 0.15 * Math.sin(f / 4));
  return (
    <BtGrade look="field" id="g206" top={<>
      <Kicker text="НЕ В ЛЁГКИХ" x={110} y={110} at={-10} size={64} />
      <Strike x={100} y={150} w={570} at={4} rot={-3} thick={18} />
      <Kicker text="А В КЛЕТКАХ" x={110} y={210} at={at(157.2, S0)} size={72} color={C.lime} />
      <Tag text="ЕДА СГОРАЕТ → CO2" x={1810} y={900} at={g} size={50} dot={BT.fossil} anchor="right" />
    </>}>
      <Footage src="bt/c2_cells.mp4" scale={[1.06, 1.14]} vignette={0} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 62% 52%, rgba(255,150,40,${0.55 * glow}) 0%, rgba(255,90,20,${0.25 * glow}) 28%, rgba(0,0,0,0) 55%)`, mixBlendMode: "screen" }} />
    </BtGrade>
  );
};

// 2.08 «Чем больше Миша крутит педали,» — a cyclist from behind on a leafy lane (real, uncaptioned: Миша stays a figurine).
export const Pedal: React.FC = () => (
  <BtGrade look="air" id="g208" top={<Kicker text="БОЛЬШЕ ПЕДАЛЕЙ — БОЛЬШЕ ВЫДОХ" x={110} y={900} at={-6} size={56} />}>
    <Footage src="bt/c2_pedal.mp4" scale={[1.08, 1.16]} vignette={0}>
      <Wisps2D points={[[960, 330]]} rate={1.2} dir={[0, -140]} size={110} opacity={0.3} seed="p28" />
    </Footage>
  </BtGrade>
);

// 2.10 «Газ никуда не делся, он ждёт в крови, как квитанция в почтовом ящике.» — a watch close-up (real); a breath-hold timer rolls
// 0:00 → 0:40; «CO2 ЖДЁТ В КРОВИ»; «КАК КВИТАНЦИЯ В ЯЩИКЕ».
export const Waiting: React.FC = () => {
  const S0 = 172.2;
  return (
    <BtGrade look="paper" id="g210" top={<>
      <ClockPlate from="0:00" to="0:40" at={-12} roll={[4, 150]} x={1440} y={260} size={130} caption="не дышит" />
      <Kicker text="CO2 ЖДЁТ В КРОВИ" x={110} y={760} at={at(174.6, S0)} size={64} color={C.lime} />
      <Tag text="КАК КВИТАНЦИЯ В ЯЩИКЕ" x={110} y={890} at={at(175.4, S0)} size={48} dot={BT.stamp} />
    </>}>
      <Footage src="bt/c2_watch.mp4" scale={[1.08, 1.14]} pan={[[-40, 0], [0, 0]]} vignette={0} />
      {/* editor pass: the dial brand is softened (no real brands on screen) */}
      <BrandBlur keys={[[0, 1488, 440, 400, 200, 64], [159, 1500, 445, 400, 200, 64]]} blur={14} />
    </BtGrade>
  );
};

// 2.12 «Пока Миша не дышит, подпишитесь на канал. По нашему тарифу это единственное, что бесплатно.» — under water, bubbles rise (real:
// the held breath); our own pill «ПОДПИСАТЬСЯ» is clicked; a green «0 ₽» stamp lands on «бесплатно».
export const Subscribe: React.FC = () => {
  const S0 = 181.5;
  return (
    <BtGrade look="air" id="g212" top={<>
      <Kicker text="ПОКА МИША НЕ ДЫШИТ" x={110} y={110} at={-10} size={56} />
      <SubPill x={960} y={500} at={at(183.2, S0)} clickAt={at(184.0, S0)} />
      <Stamp2D text="0 ₽" x={1480} y={800} at={at(187.1, S0)} size={150} color={BT.leaf} />
      <Kicker text="ЕДИНСТВЕННОЕ БЕСПЛАТНОЕ" x={110} y={900} at={at(186.0, S0)} size={52} color={C.lime} />
    </>}>
      <Footage src="bt/c2_underwater.mp4" scale={[1.04, 1.1]} vignette={0} />
    </BtGrade>
  );
};

// 2.14 «За всю ночь около 180 граммов,» — a real sleeper in the dark (other trim); «≈ 180 г» on «180».
export const Night: React.FC = () => (
  <BtGrade look="air" id="g214" top={<BigNumber n="≈ 180 г" label="CO2 за ночь сна (наш расчёт)" x={1810} y={660} at={at(193.6, 192.4)} size={170} labelSize={42} labelWidth={900} anchor="right" />}>
    <Footage src="bt/c2_sleep.mp4" scale={[1.06, 1.1]} vignette={0} filter="brightness(1.25)">
      <Wisps2D points={[[330, 360]]} rate={0.6} dir={[140, -190]} size={170} opacity={0.45} seed="n214" />
    </Footage>
  </BtGrade>
);

// 2.16 «Марафон потянет примерно на килограмм.» — a marathon field from behind (real); «≈ 1 кг».
export const Marathon: React.FC = () => (
  <BtGrade look="air" id="g216" top={<>
    <Kicker text="МАРАФОН" x={110} y={110} at={-10} size={64} />
    <BigNumber n="≈ 1 кг" label="CO2 за марафон (наш расчёт)" x={110} y={700} at={at(201.4, 199.6)} size={180} labelSize={42} labelWidth={900} />
  </>}>
    <Footage src="bt/c2_marathon.mp4" scale={[1.04, 1.1]} vignette={0} />
  </BtGrade>
);

// 2.17 «А стадион на 80 тысяч зрителей за матч выдыхает около 6 тонн, даже крик «Гол!» идёт в квитанцию.» — a stand full of fans (real,
// far); big soft breath wisps rise over the crowd; «≈ 6 т» on «6»; «ГОЛ!» flashes on «Гол».
const STANDS: [number, number][] = [[260, 760], [620, 640], [980, 780], [1340, 660], [1700, 760], [440, 980], [1160, 980], [1560, 960]];
export const Stadium: React.FC = () => {
  const f = useCurrentFrame(), S0 = 202.3, g = at(208.2, S0);
  const gk = interpolate(f, [g, g + 6, g + 30, g + 40], [0, 1, 1, 0], clamp);
  return (
    <BtGrade look="air" id="g217" top={<>
      <Kicker text="СТАДИОН: 80 000 ЗРИТЕЛЕЙ" x={110} y={110} at={at(203.4, S0)} size={56} />
      <BigNumber n="≈ 6 т" label="выдох 80 тысяч зрителей за матч (наш расчёт)" x={110} y={680} at={at(206.6, S0)} size={190} labelSize={42} labelWidth={1100} />
      <div style={{ opacity: gk }}><OutlineText text="ГОЛ!" size={200} x={1400} y={420} width={900} start={g} dur={6} stroke={8} glow={1} /></div>
    </>}>
      <Footage src="bt/c2_stadium.mp4" scale={[1.04, 1.1]} vignette={0} filter="brightness(0.9)">
        <Wisps2D points={STANDS} rate={0.28 + 0.4 * gk} size={200} opacity={0.36} seed="st17" life={3.4} />
      </Footage>
    </BtGrade>
  );
};

// 2.18 «И всё равно это меньше, чем обычный пассажирский лайнер выбрасывает за час полёта.» — a real airliner engine in flight; ORANGE
// (fuel) puffs stream from it; two bars СТАДИОН < ЛАЙНЕР; «≈ 7,6 т / ч» on «за час».
export const Liner: React.FC = () => {
  const S0 = 209.6;
  return (
    <BtGrade look="fossil" id="g218" top={<>
      <TwoBars x={160} y={210} h={420} at={at(211.4, S0)} a={{ name: "СТАДИОН", v: 0.76, color: BT.breath }} b={{ name: "ЛАЙНЕР", v: 1, color: BT.fossil }} bw={170} gap={80} />
      <BigNumber n="≈ 7,6 т / ч" label="CO2 лайнера типа A320 за час полёта (наш расчёт)" x={110} y={780} at={at(214.6, S0)} size={130} labelSize={40} labelWidth={1100} />
    </>}>
      <Footage src="bt/c2_airliner.mp4" scale={[1.04, 1.1]} vignette={0}>
        <Wisps2D points={[[1700, 560]]} rate={2.2} dir={[260, 40]} size={170} opacity={0.6} color={FOSSIL} seed="l18" life={1.6} blur={8} />
      </Footage>
    </BtGrade>
  );
};

// 2.19 «По тоннам, но не по градусам: тонны лайнера пришли из нефти.» — flying through the clouds (real); orange wisps; «ИЗ НЕФТИ».
export const FromOil: React.FC = () => {
  const S0 = 215.6;
  return (
    <BtGrade look="fossil" id="g219" top={<>
      <Kicker text="ПО ТОННАМ — НО НЕ ПО ГРАДУСАМ" x={110} y={110} at={-10} size={56} />
      <Tag text="ТОННЫ ЛАЙНЕРА — ИЗ НЕФТИ" x={110} y={900} at={at(219.2, S0)} size={54} dot={BT.fossil} />
    </>}>
      <Footage src="bt/c2_clouds.mp4" scale={[1.04, 1.1]} vignette={0}>
        <Wisps2D points={[[1500, 640], [600, 700]]} rate={0.8} dir={[120, -60]} size={180} opacity={0.35} color={FOSSIL} seed="o19" />
      </Footage>
    </BtGrade>
  );
};

// 2.20 «Получается странный налог. Спортсмены и курьеры платят больше всех,» — a hard rope workout (real).
export const Athletes: React.FC = () => (
  <BtGrade look="air" id="g220" top={<>
    <Kicker text="СТРАННЫЙ НАЛОГ" x={110} y={110} at={-10} size={64} color={C.lime} />
    <Tag text="СПОРТСМЕНЫ И КУРЬЕРЫ ПЛАТЯТ БОЛЬШЕ ВСЕХ" x={110} y={900} at={at(222.3, 220.5)} size={46} dot={BT.bad} />
  </>}>
    <Footage src="bt/c2_rope.mp4" scale={[1.08, 1.14]} vignette={0}>
      <Wisps2D points={[[1320, 330]]} rate={1.1} dir={[-80, -150]} size={110} opacity={0.3} seed="a20" />
    </Footage>
  </BtGrade>
);

// 2.21 «а дешевле всего лежать на диване.» — a hand with a TV remote on a sofa (real).
export const Sofa: React.FC = () => (
  <BtGrade look="paper" id="g221" top={<Tag text="ДЕШЕВЛЕ ВСЕГО — ЛЕЖАТЬ НА ДИВАНЕ" x={110} y={900} at={-4} size={50} dot={BT.leaf} />}>
    <Footage src="bt/c2_remote.mp4" scale={[1.06, 1.12]} vignette={0} filter="brightness(1.3)" />
  </BtGrade>
);

// 2.22 «Но сколько это в рублях?» — the warm desk (wood plate); a ruble coin spins down on «в рублях» → flash into chapter 3.
export const Rubles: React.FC = () => (
  <BtGrade look="paper" id="g222" top={<Kicker text="СКОЛЬКО ЭТО В РУБЛЯХ?" x={960} y={860} at={-8} size={72} anchor="center" color={C.lime} />}>
    <Plate src="bt/tex/wood_diff.jpg" scale={[1.0, 1.06]} filter="brightness(0.55) saturate(0.9)" />
    <RubleCoin x={960} y={460} size={420} at={at(228.4, 227.4)} spin={2} />
  </BtGrade>
);
