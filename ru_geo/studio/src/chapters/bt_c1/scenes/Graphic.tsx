import { AbsoluteFill } from "remotion";
import { Footage } from "../../../lib/Footage";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, Kicker, Tag } from "../../../lib/bt/Type";
import { TwoBars } from "../../../lib/bt/Bars";
import { RankBars, TracerBody } from "../../../lib/bt/a/Graphics";
import { BT, C } from "../../../lib/bt/theme";

const at = (s: number, s0: number) => Math.round((s - s0) * 30);
const Air: React.FC = () => <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 70% at 40% 45%, ${BT.air2} 0%, ${BT.air0} 70%, ${BT.navyEdge} 100%)` }} />;

// 1.09 SP5 «Одна метка уходит из тела только с водой, другая ещё и с углекислым газом.» — a body silhouette full of tagged atoms; teal
// (водород) leaves only as drops of water, orange (кислород) leaves as water AND as breath puffs from the mouth.
export const Tracer: React.FC = () => {
  const S0 = 84.5;
  return (
    <BtGrade look="data" id="g109" top={<>
      <Tag text="ТОЛЬКО С ВОДОЙ" x={1080} y={430} at={at(86.6, S0)} size={50} dot={BT.breathTint} />
      <Tag text="С ВОДОЙ И С CO2" x={1080} y={590} at={at(89.0, S0)} size={50} dot={BT.fossil} />
    </>}>
      <Footage src="bt/c1_water.mp4" startFrom={120} vignette={0} filter="blur(18px) brightness(0.35)" />
      <TracerBody x={700} y={150} h={780} at={-10} outAt={8} n={18} />
    </BtGrade>
  );
};

// 1.13 «Почти нет. Каждый стал выдыхать лишь на седьмую часть больше.» — per-person bars 1985 vs 2015 are almost equal; «+1/7».
export const PerPerson: React.FC = () => {
  const S0 = 105.5;
  return (
    <BtGrade look="data" id="g113" top={<>
      <Kicker text="ВЫДОХ НА ЧЕЛОВЕКА" x={110} y={110} at={-12} size={52} />
      <Kicker text="ПОЧТИ НЕТ" x={110} y={190} at={1} size={72} color={C.lime} />
      <BigNumber n="+ 1/7" label="на человека за 30 лет" x={1180} y={400} at={at(107.9, S0)} size={170} labelSize={42} labelWidth={620} />
    </>}>
      <Air />
      <TwoBars x={360} y={330} h={520} at={-24} a={{ name: "1985", v: 0.875, color: BT.breath }} b={{ name: "2015", v: 1, color: BT.breathTint }} bw={200} gap={110} />
    </BtGrade>
  );
};

// 1.16 SP6 «В списке стран по выбросам от топлива и цемента за 2025 год она стояла бы четвёртой: после Китая, США и Индии. Впереди России.»
// Ranked bars (CO2 from fuel and cement, 2025: China ≈ 12.4, USA ≈ 5.0, India ≈ 3.2, Russia ≈ 1.77 bn t); the breath row
// (2.05 bn t) slides in at № 4 on «четвёртой» and pushes Russia to № 5.
export const Rank: React.FC = () => {
  const S0 = 118.95, ins = at(124.9, S0);
  return (
    <BtGrade look="data" id="g116" top={<>
      <Kicker text="ВЫБРОСЫ CO2 ОТ ТОПЛИВА И ЦЕМЕНТА, 2025" x={110} y={100} at={-12} size={46} />
      <BigNumber n="№ 4" label="место «страны выдоха» (наш расчёт по Global Carbon Project)" x={1380} y={560} at={ins + 4} size={170} labelSize={38} labelWidth={440} />
    </>}>
      <Air />
      <RankBars x={110} y={230} w={1180} rowH={140} lab={420} rows={[
        { name: "Китай", v: 1, at: -16, rankFrom: 0 },
        { name: "США", v: 0.4, at: -10, rankFrom: 1 },
        { name: "Индия", v: 0.26, at: 0, rankFrom: 2 },
        { name: "Россия", v: 0.143, at: 8, rankFrom: 3, rankTo: 4, moveAt: ins - 4 },
        { name: "ВЫДОХ ЛЮДЕЙ", v: 0.165, at: ins, rankFrom: 3, breath: true },
      ]} />
    </BtGrade>
  );
};
