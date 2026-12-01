import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NdBg, NdGrade, Darken } from "../../../lib/nd/Grade";
import { DotGrid } from "../../../lib/nd/DotGrid";
import { Depth25 } from "../../../lib/nd/Depth25";
import { Bars } from "../../../lib/nd/Money";
import { BigNumber, Caption, CitationCard, Kicker, NdChapterCard, Tag } from "../../../lib/nd/Type";
import { ND, clamp } from "../../../lib/nd/theme";
import { Steps } from "../../../lib/nd/b/Kit";
import { BrandBlur } from "../../../lib/bt/BrandBlur";

const push = (f: number, n: number, to = 1.04) => interpolate(f, [0, n], [1, to], clamp);
const bottomCap = (text: string, at: number, hl?: string, size = 92, out?: number) =>
  <Caption text={text} x={960} y={830} at={at} size={size} width={1760} anchor="center" hl={hl} out={out} />;

// 5.00 chapter card over the Moscow university (blurred).
const Card: React.FC = () => <NdChapterCard number="5" title="А В РОССИИ?" size={96} bg={<Footage src="nd/c5_msu.mp4" scale={[1.1, 1.12]} vignette={0} />} />;

// 5.01 «А теперь вы. Такого большого исследования про Россию мы не нашли.» — Moscow skyline at sunset (towers far, nothing legible).
// Kicker on «вы» (375.82 → 13); caption on «не нашли» (378.78 → 101).
const Moscow: React.FC = () => (
  <NdGrade look="office" id="g501" top={<><Darken side="bottom" a={0.62} />
    <Kicker text="А ТЕПЕРЬ ВЫ" x={140} y={120} at={8} size={66} />
    {bottomCap("ТАКОГО ИССЛЕДОВАНИЯ ПРО РОССИЮ НЕТ", 98, "ПРО РОССИЮ", 84)}</>}>
    <Footage src="nd/c5_moscow.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-18, 0]]} vignette={0} />
  </NdGrade>
);

// 5.02 «Но посмотреть, сколько у нас платят с дипломом» — a university building (architecture, aerial). Tag on «платят» (381.14 → 51).
const Msu: React.FC = () => (
  <NdGrade look="office" id="g502" top={<><Darken side="bottom" a={0.55} />
    <Tag text="С ДИПЛОМОМ…" x={140} y={900} at={46} size={62} dot={ND.grad} /></>}>
    <Footage src="nd/c5_msu.mp4" startFrom={20} scale={[1.04, 1.1]} pan={[[0, 0], [0, -10]]} vignette={0} />
  </NdGrade>
);

// 5.03 «…и без – можно.» — a factory shift, workers far. Tag on «без» (382.30 → 21); caption on «можно» (382.80 → 36).
const Factory: React.FC = () => (
  <NdGrade look="work" id="g503" top={<><Darken side="bottom" a={0.6} />
    <Tag text="…И БЕЗ" x={140} y={150} at={18} size={62} dot={ND.open} />
    {bottomCap("СРАВНИТЬ МОЖНО", 34, "МОЖНО", 100)}</>}>
    <Footage src="nd/c5_factory.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
  </NdGrade>
);

// 5.04 «По обследованиям Росстата, с 2005 по 2017 год человек с высшим образованием получал почти на три четверти больше, чем похожий на
// него человек только со школой.» — paper card from frame 0; «2005–2017» on «2005» (386.14 → 62); school bar on «человек» (389.16 → 150);
// the higher bar grows on «высшим» → «+70–75 %» lands on «три четверти» (392.52 → 254).
const Rosstat: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g504">
      <NdBg glow={[40, 50]} />
      {/* editor pass: a 12.7 s graphic — after the caption lands the camera eases in toward the high bar + caption (second move) */}
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 250, 382], [1, 1.025, 1.11], { ...clamp, easing: Easing.inOut(Easing.sin) })})`, transformOrigin: "52% 58%" }}>
        <Bars x={230} y={170} at={-10} max={180} h={540} bw={260} gap={160}
          items={[{ label: "ТОЛЬКО ШКОЛА", v: 100, text: "", color: ND.twin, at: 148 }, { label: "ВЫСШЕЕ", v: 173, text: "+70–75 %", color: ND.grad, at: 236 }]} />
        <CitationCard x={1150} y={170} at={-12} w={640} big="Росстат" lines={["обследования зарплат", "похожие люди:", "высшее против школы"]} />
        <Tag text="2005–2017" x={1150} y={650} at={60} size={56} dot={ND.twin} />
        <Caption text="ПОЧТИ НА ТРИ ЧЕТВЕРТИ БОЛЬШЕ" x={1130} y={740} at={256} size={66} width={700} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 5.05 «Так посчитал экономист Ростислав Капелюшников.» — hands writing figures (real, no face). Name tag on «экономист» (397.64 → 25).
const Kapel: React.FC = () => (
  <NdGrade look="paper" id="g505" top={<><Darken side="bottom" a={0.65} />
    <Tag text="РАСЧЁТ: РОСТИСЛАВ КАПЕЛЮШНИКОВ" sub="экономист, ВШЭ" x={140} y={880} at={22} size={54} dot={ND.grad} /></>}>
    <Footage src="nd/c4_desk.mp4" startFrom={170} scale={[1.1, 1.15]} pan={[[0, 0], [16, 0]]} vignette={0} />
  </NdGrade>
);

// 5.06 «По более свежим данным,» — graduation caps thrown into the sky (no crest, no faces).
const Caps: React.FC = () => (
  <NdGrade look="office" id="g506" top={<Tag text="БОЛЕЕ СВЕЖИЕ ДАННЫЕ" x={140} y={140} at={2} size={56} dot={ND.grad} />}>
    <Footage src="nd/c5_caps.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -12]]} vignette={0} />
  </NdGrade>
);

// 5.07 «с 2019 по 2021 год у молодых каждая ступень высшего образования связана примерно с пятой частью прибавки.» — «2019–2021» tag on
// «2019» (401.70 → 8); base step from frame 0; «МОЛОДЫЕ» on «молодых» (405.52 → 123); БАКАЛАВР on «ступень» (406.46 → 151); МАГИСТР on
// «высшего» (406.88 → 163); «≈ +1/5» on «пятой» (409.42 → 240).
const StepsShot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g507">
      <NdBg glow={[50, 60]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 294, 1.03)})` }}>
        <Tag text="2019–2021" x={140} y={130} at={6} size={52} dot={ND.twin} />
        <Tag text="МОЛОДЫЕ" x={140} y={220} at={121} size={52} dot={ND.grad} />
        <Steps x={420} y={900} at={-12} w={340} gap={60} items={[
          { label: "БЕЗ ВУЗА", h: 240, at: -12, color: ND.twin },
          { label: "БАКАЛАВР", h: 330, at: 149, color: ND.grad },
          { label: "МАГИСТР", h: 420, at: 163, color: ND.grad },
        ]} />
        <BigNumber n="≈ +1/5" x={1180} y={110} at={238} size={130} anchor="center" label="к зарплате за каждую ступень" labelSize={46} labelWidth={760} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 5.08 «Социолог Наталья Тихонова из Высшей школы экономики сравнила, сколько в среднем за час получали в 2022 году специалисты.» — a clock
// on a desk (real; the maker's name on the dial is blurred). Paper card from frame 0 (no photo of the person); caption on «за час» (416.48 → 158).
const Clock: React.FC = () => (
  <NdGrade look="work" id="g508" top={<><Darken side="left" a={0.8} />
    <CitationCard x={130} y={170} at={-12} w={820} kicker="ИССЛЕДОВАНИЕ · 2025" big="Наталья Тихонова" lines={["социолог, ВШЭ", "оплата часа, 2022"]} />
    <Caption text="СКОЛЬКО СТОИТ ЧАС РАБОТЫ" x={140} y={740} at={156} size={84} width={900} hl="ЧАС" /></>}>
    <Footage src="nd/c5_clock.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
    <BrandBlur keys={[[0, 1375, 440, 240, 110, 0], [137, 1390, 448, 240, 110, 0], [275, 1392, 446, 240, 110, 0]]} blur={14} />
  </NdGrade>
);

// 5.09–5.12 «Инженеры, врачи, учителя, экономисты.» — four quick real shots, one per word, a tag on each from frame 0.
const prof = (src: string, label: string, id: string, look: "office" | "work" | "paper", startFrom = 0) => () => (
  <NdGrade look={look} id={id} top={<><Darken side="bottom" a={0.55} /><Tag text={label} x={140} y={900} at={-4} size={66} dot={ND.grad} /></>}>
    <Footage src={src} startFrom={startFrom} scale={[1.06, 1.12]} pan={[[0, 0], [-14, 0]]} vignette={0} />
  </NdGrade>
);
const Eng = prof("nd/c5_plan.mp4", "ИНЖЕНЕРЫ", "g509", "paper");
const Doc = prof("nd/c5_doctor.mp4", "ВРАЧИ", "g510", "office");
const Teach = prof("nd/c5_class.mp4", "УЧИТЕЛЯ", "g511", "office");
const Econ = prof("nd/c5_files.mp4", "ЭКОНОМИСТЫ", "g512", "paper");

// 5.13 «С заочным дипломом – час дороже, чем без высшего, меньше чем на пятую часть. С очным дипломом не по профилю почти наполовину. По
// профилю больше чем наполовину.» — SP16 ladder of hourly pay (Тихонова, 2022): 212 ₽/ч from frame 0; 250 on «дороже» (425.52 → 46);
// 308 on «не по профилю» (430.00 → 180, 250 dims); 344 on «по профилю» (432.08 → 242, 308 dims). Old values dim: ≤ 2 bright numbers + baseline.
const Ladder: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g513">
      <NdBg glow={[50, 60]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 324, 1.03)})` }}>
        <Kicker text="СРЕДНЯЯ ОПЛАТА ЧАСА · СПЕЦИАЛИСТЫ · 2022" x={960} y={100} at={-8} size={46} anchor="center" />
        <Steps x={200} y={880} at={-12} w={330} gap={60} textSize={70} textColor={ND.rub} labelSize={40} items={[
          { label: "БЕЗ ВУЗА", h: 290, text: "212 ₽/ч", at: -12, color: ND.twin },
          { label: "ЗАОЧНО", h: 345, text: "250 ₽/ч", sub: "меньше +1/5", at: 44, dimAt: 178, color: ND.grad },
          { label: "НЕ ПО ПРОФИЛЮ", h: 420, text: "308 ₽/ч", sub: "почти +1/2", at: 178, dimAt: 240, color: ND.grad },
          { label: "ПО ПРОФИЛЮ", h: 470, text: "344 ₽/ч", sub: "больше +1/2", at: 240, color: ND.open },
        ]} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 5.14 «Это не чистая цена диплома.» — inside a night tram, street lights passing (real; editor pass: the earlier clip was AI-generated, replaced). Caption on «не чистая» (435.10 → 9).
const Train: React.FC = () => (
  <NdGrade look="night" id="g514" top={<><Darken side="bottom" a={0.6} />{bottomCap("НЕ ЧИСТАЯ ЦЕНА ДИПЛОМА", 6, "НЕ ЧИСТАЯ", 96)}</>}>
    <Footage src="nd/c5_tram.mp4" filter="brightness(1.35)" scale={[1.04, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
  </NdGrade>
);

// 5.15 «Такие люди могут работать в других профессиях и городах.» — the Moscow skyline, later trim (dusk). Caption on «других» (438.42 → 45).
const Cities: React.FC = () => (
  <NdGrade look="office" id="g515" top={<><Darken side="bottom" a={0.6} />{bottomCap("ДРУГИЕ ПРОФЕССИИ, ДРУГИЕ ГОРОДА", 42, "ДРУГИЕ ГОРОДА", 88)}</>}>
    <Footage src="nd/c5_moscow.mp4" startFrom={150} scale={[1.12, 1.18]} pan={[[0, 0], [20, 0]]} vignette={0} />
  </NdGrade>
);

// 5.16 «Но у нас диплом связан с деньгами, даже там, где им не пользуются. А не пользуются многие.» — 2.5D photo: a diploma scroll lying on
// cloth, unused. Captions on «связан» (441.36 → 34), «даже» (442.64 → 72), «многие» (445.90 → 145).
const Drawer: React.FC = () => (
  <NdGrade look="paper" id="g516" top={<><Darken a={0.22} /><Darken side="bottom" a={0.75} />
    {bottomCap("ДИПЛОМ СВЯЗАН С ДЕНЬГАМИ", 30, "С ДЕНЬГАМИ", 90, 66)}
    {bottomCap("ДАЖЕ ТАМ, ГДЕ ИМ НЕ ПОЛЬЗУЮТСЯ", 72, "НЕ ПОЛЬЗУЮТСЯ", 86, 136)}
    {bottomCap("А НЕ ПОЛЬЗУЮТСЯ МНОГИЕ", 142, "МНОГИЕ", 92)}</>}>
    <Depth25 name="img/nd/c5_diploma" push={0.08} slide={30} />
  </NdGrade>
);

// 5.17 «По ноябрьскому опросу пользователей «ХэдХантера» строго по специальности работает чуть больше четверти людей с высшим.» — source
// tag + 100 dots from frame 0; «СТРОГО ПО СПЕЦИАЛЬНОСТИ» on «строго» (449.54 → 88); 28 dots light blue on «четверти» (451.94 → 160); «28 %».
const Hh: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g517">
      <NdBg glow={[40, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 274, 1.03)})` }}>
        <Tag text="ОПРОС ПОЛЬЗОВАТЕЛЕЙ «ХЭДХАНТЕРА»" sub="ноябрь 2026, не вся страна" x={160} y={140} at={-8} size={46} dot={ND.twin} />
        <DotGrid x={180} y={260} at={-24} n={100} cols={10} cell={66} fill={14} lit={Array.from({ length: 28 }, (_, i) => i)} litAt={158} litStagger={0.6} ring={false} litColor={ND.grad} />
        <Kicker text="СТРОГО ПО СПЕЦИАЛЬНОСТИ" x={1380} y={290} at={86} size={50} anchor="center" color={ND.grad} />
        <BigNumber n="28 %" x={1380} y={390} at={160} size={220} anchor="center" label="людей с высшим образованием" labelSize={46} labelWidth={760} />
      </AbsoluteFill>
    </NdGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, moscow: Moscow, msu: Msu, factory: Factory, rosstat: Rosstat, kapel: Kapel, caps: Caps, steps: StepsShot, clock: Clock,
  eng: Eng, doc: Doc, teach: Teach, econ: Econ, ladder: Ladder, train: Train, cities: Cities, drawer: Drawer, hh: Hh,
};
