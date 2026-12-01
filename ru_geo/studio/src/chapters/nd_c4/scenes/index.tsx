import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NdBg, NdGrade, Darken } from "../../../lib/nd/Grade";
import { DotGrid } from "../../../lib/nd/DotGrid";
import { IconChip } from "../../../lib/nd/Icons";
import { BigNumber, Caption, CitationCard, Kicker, NdChapterCard, Strike, Tag } from "../../../lib/nd/Type";
import { ND, clamp, ease } from "../../../lib/nd/theme";
import { FONT } from "../../../lib/theme";
import { JobAdB } from "../../../lib/nd/b/JobAdB";
import { Arrow, Building, Head, TileWall, WordChip } from "../../../lib/nd/b/Kit";
import { AD } from "../../nd_c0/scenes/Graphic";

const push = (f: number, n: number, to = 1.04) => interpolate(f, [0, n], [1, to], clamp);

// 4.00 chapter card over the office tower (blurred; same clip as 4.06, so the meeting clip stays at 2 uses).
const Card: React.FC = () => <NdChapterCard number="4" title="ОДИН ИЗ СЕМИСОТ" size={96} bg={<Footage src="nd/c4_towers.mp4" scale={[1.1, 1.12]} vignette={0} />} />;

// 4.01 «Вот он, подвох.» — a meeting room, people out of focus (backs). Kicker on «подвох» (289.50 → local 26).
const Room: React.FC = () => (
  <NdGrade look="office" id="g401" top={<><Darken side="bottom" a={0.6} />
    <Caption text="ВОТ ОН, ПОДВОХ" x={960} y={830} at={20} size={104} width={1700} anchor="center" hl="ПОДВОХ" /></>}>
    <Footage src="nd/c4_meeting.mp4" startFrom={6} scale={[1.04, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
  </NdGrade>
);

// 4.02 «Там, где строчку убрали, среди новичков прибавился всего примерно один человек без диплома на сотню.» — 100 person-dots from frame 0;
// kicker on «убрали» (291.20 → 29); ONE dot turns green on «один» (294.44 → 126); «+1 на 100» on «сотню» (296.56 → 190).
const Plus1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g402">
      <NdBg glow={[30, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 218)})`, transformOrigin: "30% 50%" }}>
        <Kicker text="ТАМ, ГДЕ СТРОЧКУ УБРАЛИ" x={180} y={110} at={27} size={52} color={ND.open} />
        <Tag text="100 НОВИЧКОВ" x={180} y={950} at={60} size={44} dot={ND.twin} />
        <DotGrid x={180} y={210} at={-24} n={100} cols={10} cell={66} fill={14} lit={[56]} litAt={124} />
        <BigNumber n="+1 на 100" x={1370} y={360} at={188} size={170} anchor="center" label="новичков без диплома (+1,2 п.п.)" labelSize={46} labelWidth={820} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 4.03 «А по всей стране вышло ещё скромнее.» — a crowd walks down a long passage (backs, far). Caption on «скромнее» (299.34 → 55).
const Crowd: React.FC = () => (
  <NdGrade look="office" id="g403" top={<><Darken side="bottom" a={0.6} />
    <Caption text="ПО ВСЕЙ СТРАНЕ ЕЩЁ СКРОМНЕЕ" x={960} y={830} at={50} size={92} width={1760} anchor="center" hl="СКРОМНЕЕ" /></>}>
    <Footage src="nd/c4_crowd.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -10]]} vignette={0} />
  </NdGrade>
);

// 4.04 «Гарвардская школа бизнеса с коллегами посчитала: за 2023 год из всех наймов в Америке лишних людей без диплома набралось меньше
// одного из семисот.» — the crowd (other trim, slowed, darkened). Paper citation card from frame 0; «2023 ГОД» on «2023» (303.56 → 96); the
// card leaves and 700 dots fill on «наймов» (306.10 → 176); ONE dot green on «одного» (310.10 → 296); «1 из 700» on «700» (310.88 → 319).
const Harvard: React.FC = () => {
  const f = useCurrentFrame();
  const co = interpolate(f, [160, 172], [1, 0], clamp);
  return (
    <NdGrade look="office" id="g404" top={<>
      <AbsoluteFill style={{ background: "rgba(6,9,13,.74)" }} />
      <div style={{ opacity: co, position: "absolute", inset: 0 }}>
        <CitationCard x={130} y={190} at={-12} w={900} kicker="ИССЛЕДОВАНИЕ · 2024" big="Гарвардская школа бизнеса"
          lines={["и коллеги", "все наймы в США за год"]} />
      </div>
      <Tag text="2023 ГОД · ВСЯ АМЕРИКА" x={1110} y={210} at={94} size={48} dot={ND.twin} />
      <DotGrid x={130} y={200} at={172} n={700} cols={28} cell={32} fill={20} lit={[389]} litAt={294} />
      <BigNumber n="1 из 700" x={1450} y={400} at={317} size={160} anchor="center" label="≈ 97 тыс. из 77 млн наймов, 2023" labelSize={42} labelWidth={680} />
    </>}>
      <Footage src="nd/c4_crowd.mp4" startFrom={88} rate={0.7} scale={[1.08, 1.12]} vignette={0} />
    </NdGrade>
  );
};

// 4.05 «Это не спор двух цифр. Один на сотню там, где строчку убрали. А убрали её всего в трёх-четырёх должностях из ста. Поэтому на всю
// страну так мало.» — both numbers from frame 0; «НЕ СПОР ДВУХ ЦИФР» on «двух» (312.36 → 24); the 100-dot block = one job tile on «Один на
// сотню» (313.36 → 54); pull-back on «убрали её» (316.16 → 138) to a wall of 100 jobs; 3 tiles lit on «трёх-четырёх» (317.20 → 169);
// «3–4 ИЗ 100» on «из 100» (318.64 → 212); «ПОЭТОМУ ТАК МАЛО» on «так мало» (320.74 → 275).
const Wall: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g405">
      <NdBg glow={[50, 55]} />
      <BigNumber n="+1 на 100" x={140} y={90} at={-6} size={110} />
      <BigNumber n="1 из 700" x={1780} y={90} at={-4} size={110} anchor="right" labelWidth={600} />
      <Kicker text="НЕ СПОР ДВУХ ЦИФР" x={960} y={230} at={22} size={50} anchor="center" out={128} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 318, 1.03)})` }}>
        <TileWall cx={960} cy={650} at={-10} zoom={9} pullA={136} pullB={178} lit={[44, 17, 81]} litAt={168} litStagger={6} />
        <Tag text="ТАМ, ГДЕ УБРАЛИ" sub="1 клетка = 100 новичков" x={140} y={600} at={60} size={44} dot={ND.open} />
        <Tag text="3–4 ИЗ 100" sub="должностей" x={1360} y={600} at={210} size={52} dot={ND.open} />
      </AbsoluteFill>
      <Kicker text="ПОЭТОМУ ТАК МАЛО" x={1780} y={230} at={272} size={50} anchor="right" color={ND.line} />
    </NdGrade>
  );
};

// 4.06 «Компании разделились.» — an office tower from below (real). Caption on «разделились» (322.80 → 19).
const Towers: React.FC = () => (
  <NdGrade look="office" id="g406" top={<><Darken side="bottom" a={0.65} />
    <Caption text="КОМПАНИИ РАЗДЕЛИЛИСЬ" x={960} y={830} at={14} size={100} width={1700} anchor="center" hl="РАЗДЕЛИЛИСЬ" /></>}>
    <Footage src="nd/c4_towers.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, 10]]} vignette={0} />
  </NdGrade>
);

// 4.07 «Чуть больше трети правда стала брать людей без диплома.» — three company blocks from frame 0; the first lights green «37 %» on «трети» (324.24 → 18).
const Blocks: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g407">
      <NdBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 100, 1.03)})` }}>
        <Kicker text="ТРИ ГРУППЫ КОМПАНИЙ" x={960} y={110} at={-8} size={54} anchor="center" />
        <Building x={250} y={820} at={-14} litAt={16} pct="37 %" label={["ПРАВДА СТАЛИ", "БРАТЬ"]} />
        <Building x={810} y={820} at={-12} />
        <Building x={1370} y={820} at={-10} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 4.08 «Почти половина поменяла только текст объявления.» — fingers typing (real, close). «45 %» on «половина» (327.52 → 17).
const Typing: React.FC = () => (
  <NdGrade look="office" id="g408" top={<><Darken side="left" a={0.78} />
    <BigNumber n="45 %" x={140} y={300} at={15} size={200} label="поменяли только текст объявления" labelSize={50} labelWidth={900} /></>}>
    <Footage src="nd/c4_typing.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </NdGrade>
);

// 4.09 «Диплом больше не требуется. Но очень приветствуется. А примерно каждая пятая в итоге стала брать людей без диплома. Даже реже, чем
// раньше.» — OUR ad (c0 lines): the line is backspaced at once; «Диплом больше не требуется» types on «больше» (330.54 → 15); «Но очень
// приветствуется» (crimson) on «очень» (332.38 → 70). On «каждая пятая» (335.02 → 150) the ad dims and the third block lights crimson «18 %».
const Rewrite: React.FC = () => {
  const f = useCurrentFrame();
  const dim = interpolate(f, [128, 140], [1, 0.42], clamp);
  return (
    <NdGrade look="ad" id="g409">
      <NdBg glow={[35, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 281, 1.03)})`, transformOrigin: "30% 45%" }}>
        <div style={{ position: "absolute", inset: 0, opacity: dim }}>
          <JobAdB x={140} y={170} at={-14} scale={0.85} role={AD.role} lines={AD.lines} hlAt={-14} eraseAt={0} eraseDur={12}
            replace={[{ at: 14, text: "Диплом больше не требуется", color: ND.gradDeep }, { at: 68, text: "Но очень приветствуется", color: ND.line }]} />
        </div>
        <Kicker text="45 % · ТОЛЬКО ТЕКСТ" x={150} y={900} at={-6} size={48} color="#fff" out={128} />
        <Building x={1360} y={820} at={128} litAt={148} color={ND.line} pct="18 %" label={["ОТКАТ:", "БЕРУТ РЕЖЕ"]} />
        <Kicker text="ДАЖЕ РЕЖЕ, ЧЕМ РАНЬШЕ" x={1780} y={84} at={222} size={46} anchor="right" color={ND.line} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 4.10 «Почему так?» — the meeting room, other trim. Caption from frame 0.
const Why: React.FC = () => (
  <NdGrade look="office" id="g410" top={<><Darken side="bottom" a={0.6} />
    <Caption text="ПОЧЕМУ ТАК?" x={960} y={820} at={-4} size={110} width={1700} anchor="center" /></>}>
    <Footage src="nd/c4_meeting.mp4" startFrom={110} scale={[1.1, 1.13]} pan={[[0, 0], [12, 0]]} vignette={0} />
  </NdGrade>
);

// 4.11 «Строчку удалили, а привычки тех, кто нанимает, остались.» — the key line as a paper strip on the left is backspaced on «удалили»
// (341.02 → 18); the head outline on the right still holds the line, which glows on «привычки» (341.98 → 46); «ПРИВЫЧКИ ОСТАЛИСЬ» on «остались» (343.68 → 97).
const HeadShot: React.FC = () => {
  const f = useCurrentFrame();
  const line = "Высшее образование обязательно"; const ch = [...line];
  const e = interpolate(f, [16, 32], [0, 1], clamp); const shown = Math.round(ch.length * (1 - e));
  const so = interpolate(f, [34, 44], [1, 0.25], clamp);
  return (
    <NdGrade look="ad" id="g411" top={<Caption text="ПРИВЫЧКИ ОСТАЛИСЬ" x={140} y={800} at={95} size={100} width={900} hl="ОСТАЛИСЬ" />}>
      <NdBg glow={[60, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 128, 1.03)})` }}>
        <div style={{ position: "absolute", left: 150, top: 300, padding: "26px 44px", transform: "rotate(-2deg)", background: `linear-gradient(170deg, ${ND.paper}, ${ND.paperShade})`,
          borderRadius: 8, boxShadow: "0 30px 70px rgba(0,0,0,.55)", fontFamily: FONT.head, fontWeight: 800, fontSize: 46, color: ND.ink, whiteSpace: "nowrap", opacity: so,
          minWidth: 300, minHeight: 56 }}>{ch.slice(0, shown).join("")}{f >= 10 && f < 44 && Math.floor(f / 6) % 2 === 0 && <span style={{ display: "inline-block", width: 5, height: 50, background: ND.ink, marginLeft: 4, verticalAlign: "middle" }} />}</div>
        <Kicker text="СТРОЧКУ УДАЛИЛИ" x={160} y={470} at={22} size={52} color={ND.open} />
        <Head x={1090} y={170} h={760} at={-16} glowAt={44} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 4.12 «В ранней версии статьи учёные нашли и намёки похуже.» — an office canteen, people out of focus. Tag from frame 0; caption on «похуже» (347.78 → 92).
const Early: React.FC = () => (
  <NdGrade look="office" id="g412" top={<><Darken side="bottom" a={0.62} />
    <Tag text="РАННЯЯ ВЕРСИЯ СТАТЬИ" x={140} y={140} at={-4} size={50} dot={ND.twin} />
    <Caption text="НАМЁКИ ПОХУЖЕ" x={960} y={830} at={88} size={104} width={1700} anchor="center" hl="ПОХУЖЕ" /></>}>
    <Footage src="nd/c4_conf.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-18, 0]]} vignette={0} />
  </NdGrade>
);

// 4.13 «Давние сотрудники встречали новичков без диплома не слишком тепло.» — hands at a lunch table (no faces). Caption on «встречали» (349.56 → 32).
const Lunch: React.FC = () => (
  <NdGrade look="work" id="g413" top={<><Darken side="bottom" a={0.65} />
    <Caption text="ВСТРЕЧАЛИ НЕ СЛИШКОМ ТЕПЛО" x={960} y={830} at={30} size={92} width={1760} anchor="center" hl="НЕ СЛИШКОМ ТЕПЛО" /></>}>
    <Footage src="nd/c4_lunch.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </NdGrade>
);

// 4.14 «А тем, кого всё-таки взяли, это пошло на пользу.» — a handshake (hands only, white backdrop). Tag on «взяли» (354.40 → 39); caption on «пользу» (355.72 → 79).
const Shake: React.FC = () => (
  <NdGrade look="office" id="g414" top={<><Darken a={0.3} /><Darken side="bottom" a={0.75} />
    <Tag text="ТЕМ, КОГО ВЗЯЛИ" x={140} y={150} at={36} size={50} dot={ND.open} />
    <Caption text="ПОШЛО НА ПОЛЬЗУ" x={960} y={830} at={74} size={104} width={1700} anchor="center" hl="НА ПОЛЬЗУ" /></>}>
    <Footage src="nd/c4_handshake.mp4" scale={[1.05, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
  </NdGrade>
);

// 4.15 «В среднем они получали примерно на четверть больше, чем на своей прошлой работе.» — hands writing at a desk (real). «+25 %» on «четверть» (358.48 → 64).
const Plus25: React.FC = () => (
  <NdGrade look="office" id="g415" top={<><Darken side="left" a={0.8} />
    <BigNumber n="+25 %" x={140} y={290} at={62} size={210} label="к своей прошлой зарплате, в среднем" labelSize={50} labelWidth={1000} /></>}>
    <Footage src="nd/c4_desk.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </NdGrade>
);

// 4.16 «Это другой подсчёт: не с двойником, а с самим собой вчерашним.» — kicker from frame 0; a «ДВОЙНИК» word chip on «двойником» (362.96 → 51)
// struck on «а с самим» (363.78 → 75); ВЫ ВЧЕРА (on «самим собой», 364.02 → 83) → arrow → ВЫ СЕГОДНЯ (on «вчерашним», 364.62 → 101). No twin figures.
const Self: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g416">
      <NdBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 131, 1.03)})` }}>
        <Kicker text="ДРУГОЙ ПОДСЧЁТ" x={960} y={120} at={-8} size={64} anchor="center" />
        <WordChip x={960} y={330} at={36} text="ДВОЙНИК" size={60} color={ND.twin} dimAt={78} />
        <Strike x={770} y={322} w={380} at={74} color={ND.line} thick={14} rot={-4} />
        <IconChip name="person" label="ВЫ ВЧЕРА" x={560} y={650} at={80} size={170} color={ND.twin} />
        <Arrow x1={760} y1={640} x2={1150} y2={640} at={92} color={ND.open} width={10} />
        <IconChip name="person" label="ВЫ СЕГОДНЯ" x={1360} y={650} at={100} size={170} color={ND.open} />
        <BigNumber n="+25 %" x={955} y={500} at={104} size={84} anchor="center" labelWidth={400} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 4.17 «А в компаниях, которые довели дело до конца,» — the canteen, other trim. Tag on «довели» (367.00 → 34).
const Finish: React.FC = () => (
  <NdGrade look="office" id="g417" top={<><Darken side="bottom" a={0.6} />
    <Tag text="ТАМ, ГДЕ ДОВЕЛИ ДЕЛО ДО КОНЦА" x={140} y={900} at={30} size={54} dot={ND.open} /></>}>
    <Footage src="nd/c4_conf.mp4" startFrom={135} scale={[1.1, 1.14]} pan={[[0, 0], [16, 0]]} vignette={0} />
  </NdGrade>
);

// 4.18 «…такие люди ещё и реже уходили, чем коллеги с дипломом.» — two groups of 100 from frame 0: 58 turn green on «реже уходили» (369.80 → 41),
// 48 turn blue on «с дипломом» (371.50 → 92). Holds over the chapter gap → П2 flash.
const Stayed: React.FC = () => {
  const f = useCurrentFrame();
  const L = (n: number) => Array.from({ length: n }, (_, i) => i);
  return (
    <NdGrade look="ad" id="g418">
      <NdBg glow={[50, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 179, 1.03)})` }}>
        <Kicker text="ОСТАЛИСЬ В КОМПАНИИ ЧЕРЕЗ 2 ГОДА" x={960} y={100} at={-8} size={54} anchor="center" />
        <DotGrid x={230} y={210} at={-22} n={100} cols={10} cell={52} fill={12} lit={L(58)} litAt={38} litStagger={0.4} ring={false} />
        <DotGrid x={1170} y={210} at={-20} n={100} cols={10} cell={52} fill={12} lit={L(48)} litAt={90} litStagger={0.4} ring={false} litColor={ND.grad} />
        <BigNumber n="58 %" x={490} y={765} at={52} size={120} anchor="center" label="без диплома" labelSize={50} labelWidth={600} />
        <BigNumber n="48 %" x={1430} y={765} at={102} size={120} anchor="center" label="с дипломом" labelSize={50} labelWidth={600} color={ND.grad} />
      </AbsoluteFill>
    </NdGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, room: Room, plus1: Plus1, crowd: Crowd, harvard: Harvard, wall: Wall, towers: Towers, blocks: Blocks, typing: Typing, rewrite: Rewrite,
  why: Why, head: HeadShot, early: Early, lunch: Lunch, shake: Shake, plus25: Plus25, self: Self, finish: Finish, stayed: Stayed,
};
void ease;
