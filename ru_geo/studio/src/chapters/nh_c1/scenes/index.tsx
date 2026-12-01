import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { Bars } from "../../../lib/as/Money";
import { NhGrade, NhBg, Darken } from "../../../lib/nh/Grade";
import { Depth25 } from "../../../lib/nh/Depth25";
import { Stamp } from "../../../lib/nh/Money";
import { IconChip } from "../../../lib/nh/Icons";
import { BigNumber, Caption, CitationCard, Kicker, NhChapterCard, Plate, Tag } from "../../../lib/nh/Type";
import { NH, clamp, FONT } from "../../../lib/nh/theme";
import { wf, DayRing, CellGrid, TreeLines } from "../../../lib/nh/a/A";
import { SHOTS, FILM_FROM } from "../timeline";
import { C, FONT as F0 } from "../../../lib/theme";

// Film seconds → frame local to the named shot.
const W = (name: string) => { const s = SHOTS.find((x) => x.name === name)!; return (t: number) => wf(t, FILM_FROM, s.from); };
const Cause: React.FC<{ n: string; text: string; at: number }> = ({ n, text, at }) => (
  <Plate x={140} y={800} at={at} pad={34}>
    <div style={{ display: "flex", alignItems: "center", gap: 26, fontFamily: FONT.head, fontWeight: 900, fontSize: 80, color: "#fff", whiteSpace: "nowrap" }}>
      <span style={{ width: 92, height: 92, borderRadius: 46, background: NH.kin, color: NH.ink, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 60 }}>{n}</span>
      {text}
    </div>
  </Plate>
);

const Card: React.FC = () => <NhChapterCard number="1" title="Рекорд казны" size={104} bg={<Footage src="nh/c1_tokyo_day.mp4" vignette={0} />} />;

// 1.02 «В 13 финансовом году,» — Supreme Court of Japan (architecture only, 2.5D). Source tag from frame 0, «2013» on «13».
const Court: React.FC = () => {
  const w = W("court");
  return (
    <NhGrade look="dusk" id="a102" top={<>
      <Darken side="bottom" a={0.65} />
      <Tag text="ДАННЫЕ ВЕРХОВНОГО СУДА ЯПОНИИ" x={140} y={140} at={-8} size={44} dot={NH.treasury} />
      <Caption text="2013 ФИНАНСОВЫЙ ГОД" x={140} y={820} at={w(60.0)} size={96} width={1600} hl="2013" />
    </>}>
      <Depth25 name="img/nh/c1_court" push={0.08} slide={36} lift={-6} />
    </NhGrade>
  );
};

// 1.03 SP4 «… в казну ушло около 34 миллиардов иен, теперь почти вчетверо больше.» Bars: 2013 grows on «34», 2023 (no label) on «теперь»,
// 2024 «129» on «вчетверо»; «× 4 · почти вчетверо» lands right after.
const BarsScene: React.FC = () => {
  const f = useCurrentFrame(); const w = W("bars");
  const push = interpolate(f, [0, 222], [1, 1.05], clamp);
  return (
    <NhGrade look="tree" id="a103" top={<>
      <Kicker text="УШЛО В КАЗНУ ЯПОНИИ, МЛРД ИЕН" x={140} y={110} at={-12} size={52} color={NH.treasury} />
    </>}>
      <NhBg glow={[40, 60]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "30% 70%" }}>
        <Bars x={220} y={300} at={-10} max={140} h={500} bw={220} gap={110} items={[
          { label: "2013", v: 33.6, text: "", color: NH.treasuryDeep, at: w(62.3) },
          { label: "2023", v: 101.6, text: "", color: NH.treasuryDeep, at: w(66.9) },
          { label: "2024", v: 129.2, text: "129", color: NH.treasury, at: w(67.9) },
        ]} />
        {/* editor pass (Dec 1 2026): the 2013 bar grows on «начали считать» (no 3 s empty axis); its «≈ 34» still lands on «34» */}
        <div style={{ position: "absolute", left: 220, top: 300, width: 220, height: 620, opacity: interpolate(f, [w(64.55), w(64.55) + 8], [0, 1], clamp) }}>
          <div style={{ position: "absolute", bottom: 120 + (33.6 / 140) * 500 + 14, width: 220, textAlign: "center", fontFamily: F0.head, fontWeight: 900, fontSize: 72,
            color: C.lime, WebkitTextStroke: `3px ${C.limeOutline}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>≈ 34</div>
        </div>
        <IconChip name="bank" label="КАЗНА" x={1530} y={300} at={-12} size={110} color={NH.treasury} />
        <BigNumber n="× 4" label="почти вчетверо больше" x={1360} y={500} at={w(68.1)} size={170} labelSize={48} labelWidth={500} color={NH.kin} />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 1.04 «Если разложить по дням, в среднем выходит около 180 миллионов рублей в сутки, по тому же курсу.» Tokyo (second trim of the c0 clip),
// ring fills on «по дням»; «≈ 180 млн ₽» on «180»; footnote on «по тому же курсу».
const Day: React.FC = () => {
  const w = W("day");
  return (
    <NhGrade look="dusk" id="a104" top={<>
      <Darken side="left" a={0.78} />
      <Kicker text="ЕСЛИ РАЗЛОЖИТЬ ПО ДНЯМ…" x={140} y={150} at={w(69.6)} size={56} color={NH.rub} />
      <BigNumber n="≈ 180 млн ₽" label="в среднем каждые сутки" x={140} y={330} at={w(72.4)} size={140} labelSize={52} labelWidth={1000} color={NH.rub} />
      <Kicker text="≈ 183 млн ₽ · курс ЦБ РФ на 28.11.2026 · наш расчёт" x={140} y={620} at={w(75.5)} size={38} color="rgba(255,255,255,.75)" />
      <DayRing x={1540} y={760} r={150} at={w(70.2)} dur={150} />
    </>}>
      <Footage src="nh/c1_tokyo_day.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </NhGrade>
  );
};

// 1.05 «Для бюджета Японии это капля – около 0,1 % его расходов за год.» 1 000 cells = the year's budget; ONE cell lights on «капля».
const Budget: React.FC = () => {
  const f = useCurrentFrame(); const w = W("budget");
  const push = interpolate(f, [0, 174], [1, 1.04], clamp);
  return (
    <NhGrade look="tree" id="a105" top={<>
      <Kicker text="БЮДЖЕТ ЯПОНИИ ЗА ГОД = 1 000 КЛЕТОК" x={140} y={110} at={-12} size={46} color={NH.treasury} />
    </>}>
      <NhBg glow={[35, 55]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "35% 55%" }}>
        <CellGrid x={140} y={210} at={-12} litAt={w(78.35)} lit={612} />
        <Caption text="КАПЛЯ" x={1200} y={230} at={w(78.35)} size={110} width={600} />
        <BigNumber n="≈ 0,1 %" label="расходов бюджета за год · наш расчёт" x={1200} y={400} at={w(79.5)} size={140} labelSize={40} labelWidth={600} />
        <CitationCard x={1200} y={700} at={w(80.9)} w={580} lines={["Верховный суд Японии", "Минфин Японии, 2024 ф. г."]} />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 1.06 «Откуда столько?» — a quiet Kyoto street at night (2.5D).
const Why: React.FC = () => (
  <NhGrade look="dusk" id="a106" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="ОТКУДА СТОЛЬКО?" x={960} y={810} at={W("why")(82.8)} size={110} width={1700} anchor="center" hl="СТОЛЬКО?" />
  </>}>
    <Depth25 name="img/nh/c1_street" push={0.07} slide={30} />
  </NhGrade>
);
// SP5 three causes, one plate per cause on its words.
const Long: React.FC = () => (
  <NhGrade look="dusk" id="a107" top={<><Darken side="bottom" a={0.55} /><Cause n="1" text="ЖИВУТ ДОЛГО" at={W("long")(84.3)} /></>}>
    <Depth25 name="img/nh/c1_couple" push={0.08} slide={-20} lift={-8} />
  </NhGrade>
);
const Kids: React.FC = () => (
  <NhGrade look="dusk" id="a108" top={<><Darken side="bottom" a={0.55} /><Cause n="2" text="ДЕТЕЙ МАЛО" at={W("kids")(86.35)} /></>}>
    <Footage src="nh/c1_swing.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
  </NhGrade>
);
const Single: React.FC = () => (
  <NhGrade look="dusk" id="a109" top={<><Darken side="bottom" a={0.4} /><Cause n="3" text="НЕ ВСТУПАЮТ В БРАК" at={W("single")(88.9)} /></>}>
    <Depth25 name="img/nh/c1_window" push={0.08} slide={24} base={1.1} />
  </NhGrade>
);
// 1.10 «А бывает, что родные есть, но сами уже пожилые.» — two elderly people's hands (2.5D; no faces).
const Elders: React.FC = () => (
  <NhGrade look="home" id="a110" top={<>
    <Darken side="bottom" a={0.62} />
    <Caption text="РОДНЫЕ ТОЖЕ ПОЖИЛЫЕ" x={960} y={830} at={W("elders")(92.5)} size={92} width={1700} anchor="center" hl="ПОЖИЛЫЕ" />
  </>}>
    <Depth25 name="img/nh/c4_hands2" push={0.08} slide={-24} lift={-10} />
  </NhGrade>
);
// 1.11 «Некоторые отказываются от наследства.» — boxes in an emptied room; a soft stamp ОТКАЗ on «отказываются».
const Refuse: React.FC = () => (
  <NhGrade look="home" id="a111" top={<>
    <Darken side="all" a={0.25} />
    <Kicker text="НАСЛЕДСТВО" x={960} y={300} at={-8} size={72} anchor="center" />
    <Stamp text="ОТКАЗ" x={960} y={420} at={W("refuse")(94.95)} size={140} color={NH.cut} rot={-6} />
  </>}>
    <Depth25 name="img/nh/c1_boxes" push={0.07} slide={30} />
  </NhGrade>
);
// 1.12 «Разбирать дом и бумаги родственника им уже не по силам.» — someone (from behind) sorting papers on the floor.
const Papers: React.FC = () => {
  const w = W("papers");
  return (
    <NhGrade look="paper" id="a112" top={<>
      <Darken side="bottom" a={0.65} />
      <Kicker text="РАЗОБРАТЬ ДОМ И БУМАГИ" x={140} y={130} at={w(97.0)} size={56} />
      <Caption text="УЖЕ НЕ ПО СИЛАМ" x={960} y={830} at={w(99.7)} size={96} width={1700} anchor="center" hl="НЕ ПО СИЛАМ" />
    </>}>
      <Footage src="nh/c1_papers.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
    </NhGrade>
  );
};
// 1.13 «Но есть и причина, которой нет в России. Она спрятана в семейном дереве.» — bare branches at dawn (2.5D); on «семейном дереве» amber
// family-tree lines draw over the branches → П2 flash into ch.2.
const Branches: React.FC = () => {
  const w = W("branches");
  return (
    <NhGrade look="dusk" id="a113" top={<>
      <Darken side="all" a={0.35} />
      <Kicker text="ПРИЧИНА, КОТОРОЙ НЕТ В РОССИИ" x={140} y={90} at={w(102.1)} size={56} color={NH.ru} />
      <TreeLines at={w(104.9)} dur={36} cy={580} />
      <Caption text="СПРЯТАНА В СЕМЕЙНОМ ДЕРЕВЕ" x={960} y={900} at={w(105.8)} size={84} width={1760} anchor="center" hl="СЕМЕЙНОМ ДЕРЕВЕ" />
    </>}>
      <Depth25 name="img/nh/c1_branches" push={0.06} slide={20} />
    </NhGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, court: Court, bars: BarsScene, day: Day, budget: Budget, why: Why, long: Long, kids: Kids, single: Single, elders: Elders,
  refuse: Refuse, papers: Papers, branches: Branches,
};
