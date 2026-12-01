import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NhGrade, NhBg, Darken } from "../../../lib/nh/Grade";
import { Depth25 } from "../../../lib/nh/Depth25";
import { EstatePath, Station } from "../../../lib/nh/EstatePath";
import { IconChip } from "../../../lib/nh/Icons";
import { YenRubTag } from "../../../lib/nh/Money";
import { BigNumber, Caption, CitationCard, Counter, Kicker, NhChapterCard, Tag } from "../../../lib/nh/Type";
import { NH, clamp } from "../../../lib/nh/theme";
import { wf, HouseRow, NearBranch } from "../../../lib/nh/a/A";
import { SHOTS, FILM_FROM } from "../timeline";

const S = (name: string) => SHOTS.find((x) => x.name === name)!;
const W = (name: string) => { const s = S(name); return (t: number) => wf(t, FILM_FROM, s.from); };
const L = (t: number) => Math.round(t * 30) - FILM_FROM; // chapter-local frame of a word

// The estate path as ONE continuous state across 4.02 / 4.05 / 4.10 / 4.12 (chapter-local frames, shifted per shot).
const Y = 500, X0 = 300, X1 = 1620;
const ST = (o: number): Station[] => [
  { label: "СУД", sub: "кредитор или город", at: L(247.8) - o, icon: "court" },
  { label: "УПРАВЛЯЮЩИЙ", sub: "обычно юрист", at: L(260.0) - o },
  { label: "ОБЪЯВЛЕНИЕ", sub: "≥ 6 месяцев", at: L(263.35) - o, icon: "doc" },
  { label: "ДОЛГИ, НАЛОГИ", sub: "похороны", at: L(271.2) - o },
  { label: "КАЗНА", at: L(302.55) - o, icon: "bank", color: NH.treasury },
];
const PROG = (o: number): [number, number][] => [[L(247.8) - o, 0], [L(260.0) - o, 0.25], [L(263.35) - o, 0.5], [L(267.2) - o, 0.5], [L(268.6) - o, 0.75], [L(302.0) - o, 0.75], [L(302.6) - o, 1]];
const MONTHS = (o: number) => ({ a: 0.5, b: 0.75, n: 6, at: L(267.2) - o, dur: 40 });
const BRANCH = (o: number) => ({ from: [1500, Y] as [number, number], to: [1480, 770] as [number, number], at: L(289.25) - o, subAt: L(292.4) - o });
const Path: React.FC<{ o: number; months?: boolean; branch?: boolean; push?: number; len: number }> = ({ o, months = true, branch = false, push = 1.03, len }) => {
  const f = useCurrentFrame(); const b = BRANCH(o);
  return (
    <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, len], [1, push], clamp)})`, transformOrigin: "55% 50%" }}>
      <EstatePath y={Y} x0={X0} x1={X1} at={-30} stations={ST(o)} progress={PROG(o)} months={months ? MONTHS(o) : undefined} />
      {branch && <NearBranch from={b.from} to={b.to} at={b.at} subAt={b.subAt} label="ОСОБО БЛИЗКИЙ" sub="соседка · двоюродный брат" />}
    </AbsoluteFill>
  );
};

const Card: React.FC = () => <NhChapterCard number="4" title="Дорога в казну" size={104} bg={<><NhBg /><EstatePath y={Y} x0={X0} x1={X1} at={-30} stations={ST(99999).map((s) => ({ ...s, at: -30 }))} /></>} />;

// 4.02 «Допустим, наследников у вас нет. Сначала кто-то должен обратиться в суд, например, кредитор или город.» — the road (rail + grey stations
// on frame 0); СУД lights on «суд».
const Path1: React.FC = () => (
  <NhGrade look="tree" id="a402" top={<Kicker text="ДОПУСТИМ, НАСЛЕДНИКОВ НЕТ" x={140} y={110} at={0} size={58} color={NH.kin} />}>
    <NhBg glow={[30, 50]} /><Path o={S("path1").from} len={206} />
  </NhGrade>
);
// 4.03 «Пока этого не случилось, имущество может годами лежать без движения.» — an overgrown empty house (Tabuse, 2026).
const Akiya: React.FC = () => (
  <NhGrade look="dusk" id="a403" top={<><Darken side="bottom" a={0.6} />
    <Caption text="ГОДАМИ БЕЗ ДВИЖЕНИЯ" x={960} y={830} at={W("akiya")(253.0)} size={100} width={1700} anchor="center" hl="ГОДАМИ" /></>}>
    <Depth25 name="img/nh/c4_akiya" push={0.08} slide={30} lift={-6} />
  </NhGrade>
);
// 4.04 «Таких дел в японских судах уже больше 7 тысяч в год.» — papers spread on a floor; 7 640 rolls on «7».
const Cases: React.FC = () => {
  const w = W("cases");
  return (
    <NhGrade look="paper" id="a404" top={<>
      <Darken side="left" a={0.85} />
      <Kicker text="ТАКИХ ДЕЛ В СУДАХ ЯПОНИИ" x={140} y={150} at={2} size={56} />
      <Counter to={7640} a={w(257.1)} b={w(257.1) + 26} x={140} y={320} size={180} label="за 2025 год · больше 7 тысяч" labelSize={50} />
      <Kicker text="Верховный суд Японии" x={140} y={620} at={w(257.1) + 20} size={40} color="rgba(255,255,255,.7)" />
    </>}>
      <Footage src="nh/c4_papers.mp4" scale={[1.05, 1.1]} pan={[[0, 0], [16, 0]]} vignette={0} />
    </NhGrade>
  );
};
// 4.05 «Суд назначает управляющего, обычно юриста. Он публикует объявление. Если наследники есть, пусть откликнутся. Ждут не меньше полугода.»
const Path2: React.FC = () => {
  const w = W("path2");
  return (
    <NhGrade look="tree" id="a405">
      <NhBg glow={[50, 50]} /><Path o={S("path2").from} len={313} />
      <CitationCard x={720} y={700} at={w(264.3)} w={660} rot={-1.5} kicker="ОБЪЯВЛЕНИЕ" lines={["Если наследники есть,", "пусть откликнутся"]} />
    </NhGrade>
  );
};
// 4.06 «Потом управляющий платит ваши долги, налоги и расходы на похороны.» — a hand with a pencil over bills; three tags on the words.
const Bills: React.FC = () => {
  const w = W("bills");
  return (
    <NhGrade look="paper" id="a406" top={<>
      <Darken side="left" a={0.8} />
      <Kicker text="УПРАВЛЯЮЩИЙ ПЛАТИТ:" x={140} y={150} at={w(269.7)} size={56} />
      <Tag text="ДОЛГИ" x={140} y={340} at={w(271.2)} size={70} dot={NH.cut} />
      <Tag text="НАЛОГИ" x={140} y={480} at={w(272.0)} size={70} dot={NH.cut} />
      <Tag text="ПОХОРОНЫ" x={140} y={620} at={w(273.3)} size={70} dot={NH.cut} />
    </>}>
      <Depth25 name="img/nh/c4_bills" push={0.07} slide={-24} />
    </NhGrade>
  );
};
// 4.07 «И здесь в японском законе есть тёплое исключение.» — tea cups by a window, warm light.
const Warm: React.FC = () => (
  <NhGrade look="home" id="a407" top={<><Darken side="bottom" a={0.6} />
    <Caption text="ТЁПЛОЕ ИСКЛЮЧЕНИЕ" x={960} y={830} at={W("warm")(276.8)} size={104} width={1700} anchor="center" hl="ТЁПЛОЕ" /></>}>
    <Depth25 name="img/nh/c4_warm" push={0.08} slide={20} />
  </NhGrade>
);
// 4.08 «Представьте соседку, которая годами за вами ухаживала.» — a young hand holding old hands (no faces).
const Carer: React.FC = () => {
  const w = W("carer");
  return (
    <NhGrade look="home" id="a408" top={<>
      <Darken side="bottom" a={0.62} />
      <Caption text="ПРЕДСТАВЬТЕ СОСЕДКУ" x={960} y={760} at={2} size={96} width={1700} anchor="center" hl="СОСЕДКУ" />
      <Kicker text="годами за вами ухаживала" x={960} y={900} at={w(280.2)} size={54} anchor="center" color={NH.near} />
    </>}>
      <Depth25 name="img/nh/c4_hands1" push={0.08} slide={-20} lift={-6} />
    </NhGrade>
  );
};
// 4.09 «По закону она вам никто. Но она может прийти в суд и сказать, я была рядом.» — two old hands (2.5D, closer than in 1.10).
const Near: React.FC = () => {
  const w = W("near");
  return (
    <NhGrade look="home" id="a409" top={<>
      <Darken side="bottom" a={0.65} />
      <Kicker text="ПО ЗАКОНУ ОНА ВАМ НИКТО" x={140} y={130} at={w(282.1)} size={58} out={w(284.3)} />
      <Kicker text="НО МОЖЕТ ПРИЙТИ В СУД И СКАЗАТЬ:" x={140} y={130} at={w(284.6)} size={58} />
      <Caption text="«Я БЫЛА РЯДОМ»" x={960} y={820} at={w(286.6)} size={120} width={1700} anchor="center" hl="«Я БЫЛА РЯДОМ»" hlColor={NH.near} />
    </>}>
      <Depth25 name="img/nh/c4_hands2" push={0.1} slide={30} base={1.2} />
    </NhGrade>
  );
};
// 4.10 «И суд может отдать ей часть, а иногда и всё. Также может поступить и двоюродный брат, который был рядом.» — the green branch splits off
// on «часть» to ОСОБО БЛИЗКИЙ; «соседка · двоюродный брат» on «двоюродный брат».
const Path3: React.FC = () => (
  <NhGrade look="tree" id="a410" top={<Kicker text="СУД МОЖЕТ ОТДАТЬ ЧАСТЬ ИЛИ ВСЁ" x={140} y={100} at={W("path3")(288.0)} size={50} color={NH.near} />}>
    <NhBg glow={[70, 60]} /><Path o={S("path3").from} branch len={208} push={1.04} />
  </NhGrade>
);
// 4.11 «Только заявление нужно подать в течение трёх месяцев. И суд сам об этом не напомнит.» — a planner on a table; «3 месяца» on «трёх».
const Months: React.FC = () => {
  const w = W("months");
  return (
    <NhGrade look="paper" id="a411" top={<>
      <Darken side="left" a={0.85} />
      <Kicker text="ЗАЯВЛЕНИЕ НУЖНО ПОДАТЬ" x={140} y={150} at={2} size={56} />
      <BigNumber n="3 месяца" label="ГК Японии, ст. 958-2" x={140} y={300} at={w(296.9)} size={150} labelSize={44} labelWidth={900} color={NH.near} />
      <Caption text="СУД САМ НЕ НАПОМНИТ" x={140} y={680} at={w(298.1)} size={88} width={1000} hl="НЕ НАПОМНИТ" />
    </>}>
      <Depth25 name="img/nh/c4_planner" push={0.07} slide={-20} />
    </NhGrade>
  );
};
// 4.12 «Всё, что осталось, уходит в казну. С деньгами это просто, с домом сложнее.» — the traveller reaches КАЗНА; ДЕНЬГИ flies in on «деньгами»,
// ДОМ stays with a «?» on «домом».
const Path4: React.FC = () => {
  const w = W("path4");
  return (
    <NhGrade look="tree" id="a412" top={<>
      <Kicker text="ВСЁ, ЧТО ОСТАЛОСЬ, УХОДИТ В КАЗНУ" x={140} y={100} at={0} size={50} color={NH.treasury} />
    </>}>
      <NhBg glow={[80, 45]} /><Path o={S("path4").from} branch months={false} len={189} push={1.03} />
      <IconChip name="ruble" label="ДЕНЬГИ" x={420} y={830} at={w(303.4)} size={110} fly={{ at: w(303.4) + 14, to: [X1, Y], scale: 0.4 }} />
      <IconChip name="flat" label="ДОМ ?" x={760} y={830} at={w(305.2)} size={110} />
    </NhGrade>
  );
};
// 4.13 «По обследованию жилья 23-го года в Японии» — a village in spring (real photo, 2.5D).
const Village: React.FC = () => (
  <NhGrade look="dusk" id="a413" top={<><Darken side="bottom" a={0.55} />
    <Kicker text="ОБСЛЕДОВАНИЕ ЖИЛЬЯ, ЯПОНИЯ, 2023" x={140} y={880} at={W("village")(307.0)} size={56} /></>}>
    <Depth25 name="img/nh/c4_village" push={0.08} slide={36} />
  </NhGrade>
);
// 4.14 SP9 «пустует каждое 7-ое жильё и почти 4 миллиона домов просто стоят без дела.» — over an abandoned house: 7 houses, one goes dark on «7-ое»;
// «13,8 %» then «≈ 3,9 млн» (two numbers max).
const Houses: React.FC = () => {
  const w = W("houses");
  return (
    <NhGrade look="dusk" id="a414" top={<>
      <Darken side="all" a={0.62} />
      <HouseRow x={315} y={170} at={-30} dark={3} darkAt={w(311.45)} />
      <BigNumber n="13,8 %" label="каждое 7-е жильё пустует" x={315} y={470} at={w(311.5)} size={130} labelSize={46} labelWidth={640} />
      <BigNumber n="≈ 3,9 млн" label="домов просто стоят без дела" x={1000} y={470} at={w(312.9)} size={130} labelSize={46} labelWidth={700} />
      <Kicker text="Статистическое бюро Японии, 2023" x={315} y={860} at={w(313.8)} size={40} color="rgba(255,255,255,.7)" />
    </>}>
      <Depth25 name="img/nh/c4_abandoned" push={0.06} slide={20} />
    </NhGrade>
  );
};
// 4.15 «Бывает, что такой дом не нужен и живым наследникам.» — an empty house swallowed by bamboo (Yanai, 2026).
const Akiya2: React.FC = () => (
  <NhGrade look="dusk" id="a415" top={<><Darken side="bottom" a={0.6} />
    <Caption text="НЕ НУЖЕН И НАСЛЕДНИКАМ" x={960} y={830} at={W("akiya2")(317.9)} size={96} width={1700} anchor="center" hl="НЕ НУЖЕН" /></>}>
    <Depth25 name="img/nh/c4_akiya2" push={0.08} slide={-26} />
  </NhGrade>
);
// 4.16 «С 23-го года японцы могут отдать унаследованную землю государству.» — an empty plot.
const Land: React.FC = () => {
  const w = W("land");
  return (
    <NhGrade look="dusk" id="a416" top={<>
      <Darken side="bottom" a={0.6} />
      <Tag text="С 2023 ГОДА" x={140} y={150} at={w(320.3)} size={56} dot={NH.jp} />
      <Caption text="ЗЕМЛЮ МОЖНО ОТДАТЬ ГОСУДАРСТВУ" x={960} y={830} at={w(322.5)} size={84} width={1760} anchor="center" hl="ГОСУДАРСТВУ" />
    </>}>
      <Depth25 name="img/nh/c4_lot" push={0.07} slide={30} />
    </NhGrade>
  );
};
// 4.17 «Но дом сначала нужно снести за свой счёт.» — an excavator tears a building down (cropped: the maker's name on the arm stays out of frame).
const Demolish: React.FC = () => (
  <NhGrade look="dusk" id="a417" top={<><Darken side="bottom" a={0.6} />
    <Caption text="СНЕСТИ ЗА СВОЙ СЧЁТ" x={960} y={830} at={W("demolish")(327.2)} size={100} width={1700} anchor="center" hl="ЗА СВОЙ СЧЁТ" /></>}>
    <AbsoluteFill style={{ transform: "scale(1.8)", transformOrigin: "100% 45%" }}><Footage src="nh/c4_demolish.mp4" scale={[1.0, 1.04]} vignette={0} /></AbsoluteFill>
  </NhGrade>
);
// 4.18 «А потом ещё и доплатить государству за то, что оно эту землю возьмёт.» — an abandoned house in the snow (Mikasa, 2023).
const Pay: React.FC = () => (
  <NhGrade look="dusk" id="a418" top={<><Darken side="bottom" a={0.62} />
    <Caption text="И ЕЩЁ ДОПЛАТИТЬ ГОСУДАРСТВУ" x={960} y={830} at={W("pay")(329.8)} size={88} width={1760} anchor="center" hl="ДОПЛАТИТЬ" /></>}>
    <Depth25 name="img/nh/c4_snowhouse" push={0.08} slide={24} lift={-6} />
  </NhGrade>
);
// 4.19 «Обычно 200 тысяч иен. По тому же курсу около 100 тысяч рублей.» — the c0 Tokyo Station night clip (second, later trim; real, replaced an AI clip Dec 1 2026); ¥200 000 on «200», the ruble
// line on «100» (narrated «около ста тысяч»; exact 103 267 ₽ in the footnote) → П2 flash into ch.5.
const TagScene: React.FC = () => {
  const w = W("tag");
  return (
    <NhGrade look="dusk" id="a419" top={<>
      <Darken side="left" a={0.75} />
      <Kicker text="ПЛАТА ГОСУДАРСТВУ ЗА ЗЕМЛЮ" x={140} y={130} at={0} size={52} color={NH.rub} />
      <YenRubTag x={140} y={240} at={w(333.95)} yen="¥200 000" yenLabel="обычно, за один участок" rub="≈ 100 000 ₽" convertAt={w(337.0)}
        kicker="по тому же курсу ЦБ" note="103 267 ₽ · курс ЦБ РФ на 28.11.2026 · наш расчёт" size={120} />
      <CitationCard x={1300} y={720} at={w(338.3)} w={480} lines={["Минюст Японии"]} />
    </>}>
      <Footage src="nh/c0_station_night.mp4" startFrom={24} scale={[1.08, 1.14]} pan={[[0, 0], [20, 0]]} vignette={0} />
    </NhGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, path1: Path1, akiya: Akiya, cases: Cases, path2: Path2, bills: Bills, warm: Warm, carer: Carer, near: Near, path3: Path3,
  months: Months, path4: Path4, village: Village, houses: Houses, akiya2: Akiya2, land: Land, demolish: Demolish, pay: Pay, tag: TagScene,
};
