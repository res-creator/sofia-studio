import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NdBg, NdGrade, Darken } from "../../../lib/nd/Grade";
import { IconChip, IconRow } from "../../../lib/nd/Icons";
import { BigNumber, Caption, CitationCard, Kicker, NdChapterCard, Tag } from "../../../lib/nd/Type";
import { ND, clamp } from "../../../lib/nd/theme";
import { JobAdB } from "../../../lib/nd/b/JobAdB";
import { Checklist, Licence, WordChip } from "../../../lib/nd/b/Kit";
import { AD } from "../../nd_c0/scenes/Graphic";

const push = (f: number, n: number, to = 1.04) => interpolate(f, [0, n], [1, to], clamp);
const bottomCap = (text: string, at: number, hl?: string, size = 92, out?: number) =>
  <Caption text={text} x={960} y={830} at={at} size={size} width={1760} anchor="center" hl={hl} out={out} />;

// 6.00 chapter card over gloved hands (blurred).
const Card: React.FC = () => <NdChapterCard number="6" title="ГДЕ ДИПЛОМ НЕ ОБОЙТИ" size={84} bg={<Footage src="nd/c6_gloves.mp4" startFrom={40} scale={[1.1, 1.12]} vignette={0} />} />;

// 6.01 «Теперь о работе, где строчку не уберёт ни одна компания. Её пишет закон.» — OUR ad (c0 layout), the line lit from frame 0; a caret
// blinks at its end on «не уберёт» (458.72 → 60) but nothing erases; on «закон» (461.28 → 136) the line turns into a steel LAW plate + chip.
const Law: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g601" top={<Kicker text="ЭТУ СТРОЧКУ ПИШЕТ ЗАКОН" x={960} y={930} at={136} size={52} anchor="center" color={ND.law} />}>
      <NdBg glow={[35, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 170, 1.04)})`, transformOrigin: "30% 45%" }}>
        <JobAdB x={AD.x} y={AD.y - 40} at={-14} role={AD.role} lines={AD.lines} hlAt={-14} caretAt={[60, 134]} lawAt={134} />
        <IconChip name="law" label="ЗАКОН" x={1560} y={500} at={136} size={200} color={ND.law} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 6.02 «Врач в России может лечить, только если у него высшее медицинское образование и пройденная аккредитация.» — a doctor's hands at a
// blood-pressure check (no face, no blood). Tags on «высшее» (465.50 → 93) and «аккредитация» (468.24 → 175).
const Doctor: React.FC = () => (
  <NdGrade look="office" id="g602" top={<><Darken side="bottom" a={0.7} />
    <Kicker text="ВРАЧ В РОССИИ" x={140} y={120} at={2} size={62} />
    <Tag text="ВЫСШЕЕ МЕДИЦИНСКОЕ" x={140} y={770} at={91} size={60} dot={ND.law} />
    <Tag text="+ АККРЕДИТАЦИЯ" x={140} y={890} at={173} size={60} dot={ND.law} /></>}>
    <Footage src="nd/c5_doctor.mp4" startFrom={75} scale={[1.08, 1.14]} pan={[[0, 0], [-18, 0]]} vignette={0} />
  </NdGrade>
);

// 6.03 «Золотые руки без диплома в операционную не пустят. И никакое тестовое задание диплом не заменит.» — hands put on surgical gloves
// (slowed, white backdrop). Captions on «операционную» (470.96 → 47) and «тестовое» (473.24 → 115).
const Gloves: React.FC = () => (
  <NdGrade look="office" id="g603" top={<><Darken a={0.3} /><Darken side="bottom" a={0.8} />
    {bottomCap("В ОПЕРАЦИОННУЮ НЕ ПУСТЯТ", 44, "НЕ ПУСТЯТ", 96, 106)}
    {bottomCap("ТЕСТОВОЕ НЕ ЗАМЕНИТ", 113, "НЕ ЗАМЕНИТ", 100)}</>}>
    <Footage src="nd/c6_gloves.mp4" startFrom={8} rate={0.96} scale={[1.04, 1.1]} pan={[[0, 0], [-12, 0]]} vignette={0} />
  </NdGrade>
);

// 6.04 «Главный инженер проекта здания должен быть в государственном реестре.» — a tower under construction with a crane. Tags from frame 0 and on «реестре» (479.62 → 107).
const Crane: React.FC = () => (
  <NdGrade look="work" id="g604" top={<><Darken side="left" a={0.6} />
    <Tag text="ГЛАВНЫЙ ИНЖЕНЕР ПРОЕКТА" x={140} y={140} at={-4} size={58} dot={ND.law} />
    <Tag text="ТОЛЬКО ИЗ ГОСРЕЕСТРА" x={140} y={250} at={84} size={58} dot={ND.law} /></>}>
    <Footage src="nd/c6_crane.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
  </NdGrade>
);

// 6.05 «Туда берут только с профильным высшим образованием. Стажем в строительстве от 5 до 10 лет и с данным экзаменом на квалификацию.» —
// checklist from frame 0; ticks on «профильным» (481.82 → 41), «5» (485.20 → 142), «экзаменом» (487.10 → 199); law card «ГрК РФ, ст. 55.5-1».
const Check: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g605">
      <NdBg glow={[40, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 266, 1.03)})` }}>
        <Kicker text="В РЕЕСТР БЕРУТ ТОЛЬКО С:" x={140} y={150} at={-8} size={54} />
        <Checklist x={140} y={330} at={-10} size={62} gap={180} color={ND.law} rows={[
          { text: "ПРОФИЛЬНОЕ ВЫСШЕЕ", at: 39 }, { text: "СТАЖ 5–10 ЛЕТ", at: 140 }, { text: "ЭКЗАМЕН НА КВАЛИФИКАЦИЮ", at: 197 }]} />
        <CitationCard x={1300} y={130} at={-12} w={520} kicker="ЗАКОН" big="ГрК РФ" lines={["статья 55.5-1"]} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 6.06 «В США похожий барьер это лицензия от государства.» — a US avenue from above (real); OUR licence card lands on «лицензия» (491.20 → 56), stamped (74).
const Usa: React.FC = () => (
  <NdGrade look="office" id="g606" top={<><Darken side="right" a={0.6} />
    <Tag text="США" x={140} y={140} at={-4} size={62} dot={ND.law} />
    <Licence x={1180} y={250} at={54} w={580} rot={-4} stampAt={74} /></>}>
    <Footage src="nd/c6_city.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
  </NdGrade>
);

// 6.07 «В 2024 году она была больше, чем у пятой части работающих американцев. У врачей, медсестёр, электриков, инженеров, которые
// подписывают проекты.» — the licence (small) from frame 0; «21,6 %» on «пятой части» (496.34 → 103); chips on «врачей» (498.62 → 172),
// «медсестёр» (499.12 → 187), «электриков» (500.22 → 220), «инженеров» (501.10 → 246).
const Lic: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g607">
      <NdBg glow={[50, 40]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 315, 1.03)})` }}>
        <Licence x={150} y={130} at={-12} w={580} rot={-4} stampAt={-12} scale={0.85} />
        <Kicker text="США · 2024" x={1260} y={110} at={0} size={50} anchor="center" color={ND.law} />
        <BigNumber n="21,6 %" x={1260} y={190} at={101} size={200} anchor="center" label="занятых в США с лицензией" labelSize={46} labelWidth={900} />
        <IconRow y={770} at={[170, 185, 218, 244]} names={["steth", "person", "bolt", "helmet"]} labels={["ВРАЧИ", "МЕДСЁСТРЫ", "ЭЛЕКТРИКИ", "ИНЖЕНЕРЫ"]}
          colors={[ND.law, ND.law, ND.law, ND.law]} size={130} gap={420} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 6.08 «Но лицензия не всегда значит диплом. Электрик» — an electrician at a panel (from behind). Caption on «не всегда» (504.52 → 34).
const Electric: React.FC = () => (
  <NdGrade look="work" id="g608" top={<><Darken side="bottom" a={0.65} />{bottomCap("ЛИЦЕНЗИЯ НЕ ВСЕГДА ДИПЛОМ", 30, "НЕ ВСЕГДА", 96)}</>}>
    <Footage src="nd/c6_electric.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
  </NdGrade>
);

// 6.09 «…получает её через годы ученичества и экзамен, без вуза.» — hands wiring a board. Caption on «годы» (507.84 → 50); «БЕЗ ВУЗА» on «без вуза» (509.82 → 110).
const Wiring: React.FC = () => (
  <NdGrade look="work" id="g609" top={<><Darken side="bottom" a={0.7} /><Darken side="left" a={0.4} />
    <Tag text="ЭЛЕКТРИК" x={140} y={140} at={-4} size={58} dot={ND.law} />
    <Kicker text="БЕЗ ВУЗА" x={140} y={230} at={108} size={74} color={ND.open} />
    {bottomCap("ГОДЫ УЧЕНИЧЕСТВА + ЭКЗАМЕН", 46, "+ ЭКЗАМЕН", 88)}</>}>
    <Footage src="nd/c6_wiring.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-18, 0]]} vignette={0} />
  </NdGrade>
);

// 6.10 «Когда ошибка может стоить жизни, нужен не просто умелый человек, а проверенный.» — a steel bridge from the air. Captions from frame 2
// and on «проверенный» (515.62 → 135).
const Bridge: React.FC = () => (
  <NdGrade look="office" id="g610" top={<><Darken side="bottom" a={0.62} />
    {bottomCap("КОГДА ОШИБКА МОЖЕТ СТОИТЬ ЖИЗНИ", 2, "ЖИЗНИ", 84, 118)}
    {bottomCap("НУЖЕН ПРОВЕРЕННЫЙ", 128, "ПРОВЕРЕННЫЙ", 100)}</>}>
    <Footage src="nd/c6_bridge.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
  </NdGrade>
);

// 6.11 «Иногда проверка – это диплом. Иногда экзамен и годы практики.» — kicker from frame 0; ДИПЛОМ chip on «диплом» (518.10 → 46); «ИЛИ»;
// ЭКЗАМЕН + ГОДЫ ПРАКТИКИ on «экзамен» (519.28 → 81). Holds over the chapter gap → П2 flash.
const Two: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g611">
      <NdBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 207, 1.03)})` }}>
        <Kicker text="ПРОВЕРКА ЭТО…" x={960} y={150} at={-6} size={64} anchor="center" />
        <WordChip x={960} y={400} at={34} text="ДИПЛОМ" icon="diploma" color={ND.grad} size={84} />
        <Kicker text="ИЛИ" x={960} y={530} at={66} size={58} anchor="center" color={ND.twin} />
        <WordChip x={960} y={720} at={79} text="ЭКЗАМЕН + ГОДЫ ПРАКТИКИ" icon="wrench" color={ND.open} size={72} />
      </AbsoluteFill>
    </NdGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, law: Law, doctor: Doctor, gloves: Gloves, crane: Crane, check: Check, usa: Usa, lic: Lic, electric: Electric, wiring: Wiring, bridge: Bridge, two: Two,
};
