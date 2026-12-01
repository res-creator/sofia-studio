// nd ch.2 «ЭКСПЕРИМЕНТ НА ПОЛМИЛЛИОНА» scenes (builder A). Event frames from film seconds (no_diploma/words.json) via W(shot)(t).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NdGrade, NdBg, Darken } from "../../../lib/nd/Grade";
import { JobAd } from "../../../lib/nd/JobAd";
import { IconChip } from "../../../lib/nd/Icons";
import { UsdRubTag } from "../../../lib/nd/Money";
import { BigNumber, Caption, CitationCard, Counter, Kicker, NdChapterCard, Tag } from "../../../lib/nd/Type";
import { ND, clamp, ease } from "../../../lib/nd/theme";
import { CalSheets, DoorStairs, LineChart, TwinStage, wf } from "../../../lib/nd/a/A";
import { SHOTS, FILM_FROM } from "../timeline";

const W = (name: string) => { const s = SHOTS.find((x) => x.name === name)!; return (t: number) => wf(t, FILM_FROM, s.from); };

// 2.00 card over the campus (same trim as 2.01, blurred by the card).
const Card: React.FC = () => <NdChapterCard number="2" title="ЭКСПЕРИМЕНТ НА ПОЛМИЛЛИОНА" size={80} bg={<Footage src="nd/c2_campus.mp4" vignette={0} />} />;

// 2.01 «Трое американских исследователей взяли огромную базу объявлений о работе.» — a university campus (far, no crest); three university tags.
const Campus: React.FC = () => {
  const w = W("campus");
  return (
    <NdGrade look="office" id="a201" top={<>
      <Darken side="left" a={0.7} />
      <Kicker text="ТРОЕ ИССЛЕДОВАТЕЛЕЙ ИЗ США" x={140} y={260} at={w(140.12)} size={60} />
      <Tag text="УНИВЕРСИТЕТ КЕНТУККИ" x={140} y={420} at={w(140.84)} size={46} dot={ND.grad} />
      <Tag text="УНИВЕРСИТЕТ ИЛЛИНОЙСА" x={140} y={510} at={w(140.84) + 7} size={46} dot={ND.grad} />
      <Tag text="МТИ" x={140} y={600} at={w(140.84) + 14} size={46} dot={ND.grad} />
      <Caption text="+ ОГРОМНАЯ БАЗА ВАКАНСИЙ" x={140} y={760} at={w(142.2)} size={72} width={1400} hl="БАЗА ВАКАНСИЙ" />
    </>}>
      <Footage src="nd/c2_campus.mp4" startFrom={30} scale={[1.03, 1.08]} pan={[[0, 0], [-16, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 2.02 «И сверили её с данными Бюро переписи США: кого на самом деле наняли и сколько ему потом платили.» — our ad stack (left) is joined to a
// census paper card (right) by dashed lines on «переписи»; two tags on «наняли» / «сколько … платили».
const Merge: React.FC = () => {
  const w = W("merge"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 220], [1, 1.04], clamp);
  const ln = interpolate(f, [w(146.74), w(146.74) + 14], [0, 1], { ...clamp, easing: ease.out });
  return (
    <NdGrade look="ad" id="a202">
      <NdBg glow={[50, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Kicker text="ОБЪЯВЛЕНИЯ" x={140} y={130} at={-10} size={48} color={ND.twin} />
        {[0, 1, 2].map((i) => <JobAd key={i} x={140 + i * 34} y={220 + i * 34} at={-14 + i * 3} scale={0.5} rot={-2 + i * 1.5} role={["Логист", "Менеджер проектов", "Аналитик"][i]} />)}
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {[320, 420, 520].map((y, i) => <line key={i} x1={760} y1={y} x2={760 + 260 * ln} y2={y + (i - 1) * 10 * ln} stroke={ND.open} strokeWidth={5} strokeDasharray="16 12" />)}
        </svg>
        <CitationCard x={1040} y={210} at={w(146.38) - 4} w={740} rot={1.5} kicker="БЮРО ПЕРЕПИСИ США" big="Данные о работниках" lines={["кто куда устроился", "сколько получал потом"]} />
      </AbsoluteFill>
      <Tag text="КОГО НАНЯЛИ" x={140} y={860} at={w(149.4) - 4} size={56} dot={ND.open} />
      <Tag text="СКОЛЬКО ПЛАТИЛИ" x={1040} y={860} at={w(150.3) - 2} size={56} dot={ND.open} />
    </NdGrade>
  );
};

// 2.03 «Первый вывод: работодатели правда уступили.» — an office, people out of focus. Caption on «уступили».
const Meeting: React.FC = () => {
  const w = W("meeting");
  return (
    <NdGrade look="office" id="a203" top={<>
      <Darken side="bottom" a={0.7} />
      <Kicker text="ПЕРВЫЙ ВЫВОД" x={960} y={700} at={w(152.46)} size={52} anchor="center" color={ND.twin} />
      <Caption text="РАБОТОДАТЕЛИ УСТУПИЛИ" x={960} y={790} at={w(154.6)} size={100} width={1760} anchor="center" hl="УСТУПИЛИ" />
    </>}>
      <Footage src="nd/c2_meeting.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 2.04 «С 2011 по 2021 год доля объявлений с требованием диплома упала больше чем на 10 %.» — a falling line (no axis values; only the drop
// is the number): years on «2011» / «2021», «−10 %+» on «10 %».
const Chart: React.FC = () => {
  const w = W("chart"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 267], [1, 1.04], clamp);
  return (
    <NdGrade look="ad" id="a204" top={<Kicker text="ДОЛЯ ОБЪЯВЛЕНИЙ С «НУЖЕН ДИПЛОМ»" x={960} y={910} at={-10} size={54} anchor="center" />}>
      <NdBg glow={[50, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <LineChart x={260} y={290} w={1400} h={460} at={-12} dur={w(162.4) + 12} years={["2011", "2021"]} yearsAt={[-8, w(157.76) - 2]}
          pts={[0.86, 0.85, 0.83, 0.81, 0.78, 0.76, 0.74, 0.72, 0.69, 0.67, 0.64]} />
        <BigNumber n="−10 %+" x={1660} y={80} at={w(163.22) - 2} size={150} anchor="right" label="за 10 лет" labelSize={46} labelWidth={600} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 2.05 «Представьте, что у вас есть» — people walking away from the camera (backs).
const Walk: React.FC = () => (
  <NdGrade look="office" id="a205" top={<><Darken side="bottom" a={0.6} />
    <Caption text="ПРЕДСТАВЬТЕ…" x={960} y={830} at={0} size={100} width={1760} anchor="center" /></>}>
    <Footage src="nd/c2_walk.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -10]]} vignette={0} />
  </NdGrade>
);

// 2.06 TWIN 1 «двойник – тот же возраст, тот же опыт, и диплома у него тоже нет. Вы устроились туда, где строчку про диплом недавно стёрли.
// А двойник туда, где её не было никогда. Учёные сравнивали именно таких, похожих людей без диплома.»
// ВЫ is on screen at frame 0; ДВОЙНИК appears on «двойник»; three chips on the three facts (ДИПЛОМ crossed on «нет»); the doors come; ВЫ walks to
// the left door (its line struck on «стёрли»), the twin to the plain door on «А двойник»; tags; both doors open on «похожих».
const Twin1: React.FC = () => {
  const w = W("twin1"); const f = useCurrentFrame();
  const chips = interpolate(f, [w(170.94) - 4, w(170.94) + 4], [1, 0], clamp);
  const push = interpolate(f, [0, 506], [1, 1.03], clamp);
  return (
    <NdGrade look="ad" id="a206">
      <NdBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <TwinStage at={-12} twinAt={w(166.52) - 3} ax={800} bx={1120} y={900} h={400}
          doors={{ at: w(170.94) - 2, xs: [380, 1540], h: 460, openAt: w(181.02), strikeAt: w(174.58) - 2 }}
          youWalk={{ at: w(171.62), dur: 55, to: 380 }} twinWalk={{ at: w(175.78), dur: 55, to: 1540 }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, opacity: chips }}>
        <IconChip name="person" label="ВОЗРАСТ =" x={560} y={190} at={w(167.76)} size={100} color={ND.twin} />
        <IconChip name="resume" label="ОПЫТ =" x={960} y={190} at={w(168.78)} size={100} color={ND.twin} />
        <IconChip name="diploma" label="ДИПЛОМ" x={1360} y={190} at={w(169.54)} size={100} color={ND.twin} gone={w(170.64)} />
      </div>
      <Tag text="СТРОЧКУ НЕДАВНО СТЁРЛИ" x={140} y={260} at={w(174.58)} size={42} dot={ND.open} />
      <Tag text="ЕЁ НЕ БЫЛО НИКОГДА" x={1780} y={260} at={w(177.74) - 4} size={42} dot={ND.twin} anchor="right" />
      <Kicker text="УЧЁНЫЕ СРАВНИВАЛИ ИМЕННО ТАКИХ ЛЮДЕЙ" x={960} y={110} at={w(178.68)} size={54} anchor="center" />
    </NdGrade>
  );
};

// 2.07 «Вы в среднем получали бы примерно на 4 600 долларов в год больше двойника.» — hands count dollars (new clip, not c0's); the tag lands on «4600».
const Cash: React.FC = () => {
  const w = W("cash");
  return (
    <NdGrade look="office" id="a207" top={<>
      <Darken side="left" a={0.78} />
      <Tag text="ВЫ, В СРЕДНЕМ" x={140} y={140} at={w(184.08) - 4} size={46} dot={ND.open} />
      <UsdRubTag x={140} y={220} at={w(185.9) - 2} usd="+4 600 $" usdLabel="в год больше двойника" size={130} />
    </>}>
      <Footage src="nd/c2_cash.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 2.08 «По курсу на конец ноября это около 31,5 тыс. рублей в месяц, до налогов.» — same tag, same place; converts on «тридцати одной».
const Rub: React.FC = () => {
  const w = W("rub");
  return (
    <NdGrade look="office" id="a208" top={<>
      <Darken a={0.35} />
      <Darken side="left" a={0.8} />
      <Tag text="ВЫ, В СРЕДНЕМ" x={140} y={140} at={-20} size={46} dot={ND.open} />
      <UsdRubTag x={140} y={220} at={-20} usd="+4 600 $" usdLabel="в год больше двойника" size={130} rub="≈ 31 500 ₽ в месяц" convertAt={w(191.6) - 2}
        note="≈ +13 %, до налогов · курс ЦБ на 28.11.2026 · наш расчёт" />
    </>}>
      <Footage src="nd/c2_cash2.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-16, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 2.09 TWIN 2 «Разница держалась минимум 5 лет, за это время набегает около 23 000 долларов. Это мы посчитали сами, грубо и без инфляции.»
// The two figures far apart; between them a coin stack grows while 5 calendar sheets land and the counter rolls 0 → ≈ 23 000 $.
const Twin2: React.FC = () => {
  const w = W("twin2"); const f = useCurrentFrame();
  const a = w(197.88) - 4, b = w(200.42) + 6;
  const p = interpolate(f, [a, b], [0, 1], { ...clamp, easing: ease.inOut });
  const coins = Math.round(14 * p);
  const push = interpolate(f, [0, 303], [1, 1.03], clamp);
  return (
    <NdGrade look="ad" id="a209">
      <NdBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <TwinStage at={-12} twinAt={-12} ax={420} bx={1500} y={960} h={360} />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: coins }, (_, i) => <g key={i}>
            <ellipse cx={960} cy={952 - i * 20 + 8} rx={70} ry={20} fill={ND.rubDeep} />
            <ellipse cx={960} cy={952 - i * 20} rx={70} ry={20} fill="#E7D27A" stroke="#FFF1B8" strokeWidth={2} />
          </g>)}
        </svg>
      </AbsoluteFill>
      <CalSheets x={533} y={110} at={[a, a + 14, a + 28, a + 42, a + 56]} />
      {/* editor pass: the counter fades in only once it rolls (it used to show «≈ 0 $» for 4 frames) */}
      <AbsoluteFill style={{ opacity: interpolate(f, [a, a + 4], [0, 1], clamp) }}>
        <Counter to={23000} a={a} b={b} x={960} y={310} size={140} prefix="≈ " suffix=" $" label="за 5 лет" labelSize={46} anchor="center" />
      </AbsoluteFill>
      <Tag text="НАШ ГРУБЫЙ РАСЧЁТ, БЕЗ ИНФЛЯЦИИ" x={960} y={630} at={w(202.84)} size={42} dot={ND.rub} anchor="center" />
    </NdGrade>
  );
};

// 2.10 «Почему так много?» — escalator stairs going up (real).
const Up: React.FC = () => (
  <NdGrade look="office" id="a210" top={<><Darken side="bottom" a={0.65} />
    <Caption text="ПОЧЕМУ ТАК МНОГО?" x={960} y={830} at={2} size={100} width={1760} anchor="center" hl="ТАК МНОГО?" /></>}>
    <Footage src="nd/c2_up.mp4" scale={[1.04, 1.14]} pan={[[0, 10], [0, -20]]} vignette={0} />
  </NdGrade>
);

// 2.11 SP8 «Работа «для выпускников» обычно и платит больше. Стерев строчку, компания открывает дверь на ступеньку повыше.» — a stair of doors;
// the top one «ДЛЯ ВЫПУСКНИКОВ» (its sign has the line), a pay chip; the line is struck on «стерев строчку», the door opens on «дверь» and
// three small green person-dots walk up into it.
const Walker: React.FC<{ at: number; i: number }> = ({ at, i }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at + i * 6, at + i * 6 + 46], [0, 1], { ...clamp, easing: ease.inOut });
  const path: [number, number][] = [[150, 930], [640, 930], [640, 760], [1080, 760], [1080, 590], [1200 - 30 + i * 22, 590]];
  const segs = path.length - 1; const n = p * segs; const k = Math.min(segs - 1, Math.floor(n)); const t = n - k;
  const x = path[k][0] + (path[k + 1][0] - path[k][0]) * t, y = path[k][1] + (path[k + 1][1] - path[k][1]) * t;
  const o = interpolate(f, [at + i * 6 - 4, at + i * 6], [0, 1], clamp) * (p >= 1 ? 0.0 + 1 : 1);
  return <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: o }}>
    <circle cx={x} cy={y - 52} r={13} fill={ND.open} /><path d={`M ${x - 20} ${y} C ${x - 20} ${y - 36}, ${x + 20} ${y - 36}, ${x + 20} ${y} Z`} fill={ND.open} />
  </svg>;
};
const Stairs: React.FC = () => {
  const w = W("stairs"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 221], [1, 1.04], clamp);
  const openAt = w(212.92) - 4;
  return (
    <NdGrade look="ad" id="a211" top={<Kicker text="РАБОТА «ДЛЯ ВЫПУСКНИКОВ» ПЛАТИТ БОЛЬШЕ" x={960} y={88} at={w(208.0) - 2} size={52} anchor="center" />}>
      <NdBg glow={[60, 40]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "60% 40%" }}>
        <DoorStairs at={-16} x={200} strikeAt={w(210.74)} openAt={openAt} />
        <Tag text="ДЛЯ ВЫПУСКНИКОВ" x={1200} y={210} at={w(208.12) - 2} size={44} dot={ND.grad} anchor="center" />
        <IconChip name="dollar" label="ПЛАТЯТ БОЛЬШЕ" x={1600} y={410} at={w(209.7) - 2} size={90} color={ND.open} />
        {[0, 1, 2].map((i) => <Walker key={i} at={openAt + 8} i={i} />)}
      </AbsoluteFill>
      <Caption text="НА СТУПЕНЬКУ ПОВЫШЕ" x={140} y={300} at={w(213.52) - 2} size={72} width={560} hl="ПОВЫШЕ" />
    </NdGrade>
  );
};

// 2.12 «И входят в неё чаще, чем их предшественники, женщины, чернокожие и латиноамериканцы.» — an open office, people far; three tags on the words.
const Team: React.FC = () => {
  const w = W("team");
  return (
    <NdGrade look="office" id="a212" top={<>
      <Darken side="left" a={0.78} />
      <Caption text="ВХОДЯТ ЧАЩЕ, ЧЕМ ПРЕДШЕСТВЕННИКИ" x={140} y={150} at={w(215.04)} size={76} width={1000} hl="ЧАЩЕ" />
      <Tag text="ЖЕНЩИНЫ" x={140} y={560} at={w(218.02) - 2} size={52} dot={ND.open} />
      <Tag text="ЧЕРНОКОЖИЕ" x={140} y={650} at={w(218.8) - 2} size={52} dot={ND.open} />
      <Tag text="ЛАТИНОАМЕРИКАНЦЫ" x={140} y={740} at={w(219.9) - 2} size={52} dot={ND.open} />
    </>}>
      <Footage src="nd/c2_team.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 2.13 (no voice) office bokeh → П2 flash into the ch.3 card.
const Office: React.FC = () => (
  <NdGrade look="office" id="a213">
    <Footage src="nd/c2_office.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
  </NdGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, campus: Campus, merge: Merge, meeting: Meeting, chart: Chart, walk: Walk, twin1: Twin1, cash: Cash, rub: Rub, twin2: Twin2, up: Up,
  stairs: Stairs, team: Team, office: Office,
};
