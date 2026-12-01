// Chapter 5 «КОТ И МОГИЛА» scenes (Builder B). Event frames are shot-local, measured on words.json (see timeline.ts). NO 3D.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NhGrade, NhBg, Darken } from "../../../lib/nh/Grade";
import { IconChip } from "../../../lib/nh/Icons";
import { Stamp } from "../../../lib/nh/Money";
import { JapanMap, geo } from "../../../lib/nh/JapanMap";
import { BigNumber, Caption, CitationCard, Counter, Kicker, NhChapterCard, Tag } from "../../../lib/nh/Type";
import { C, NH, clamp, ease } from "../../../lib/nh/theme";
import { BChip, CatRow, PaperCard } from "../../../lib/nh/b/Kit";
import { Photo, Real, TopShade } from "../../../lib/nh/b/Shots";
import { BrandBlur } from "../../../lib/bt/BrandBlur";

const Card: React.FC = () => <NhChapterCard number="5" title="КОТ И МОГИЛА" size={96} bg={<Footage src="nh/c5_cat_sleep.mp4" scale={[1.1, 1.12]} vignette={0} />} />;

// 5.02 «Деньги и дом закон как-то распределит.» — the motif row on graphite: ДЕНЬГИ · ДОМ · КОТ · МОГИЛА all there at frame 0.
// On «распределит» (56) money + home get the treasury-blue tag «ЗАКОН РАСПРЕДЕЛИТ»; КОТ and МОГИЛА light up amber (66) — the open questions.
const Row: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 79], [1, 1.04], clamp);
  const t = interpolate(f, [50, 62], [0, 1], { ...clamp, easing: ease.out });
  return (
    <NhGrade look="tree" id="g502">
      <NhBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <BChip icon="ruble" label="ДЕНЬГИ" x={390} y={440} at={-12} size={160} color={NH.treasury} />
        <BChip icon="flat" label="ДОМ" x={770} y={440} at={-10} size={160} color={NH.treasury} />
        <BChip icon="cat" label="КОТ" x={1150} y={440} at={-8} size={160} lit={66} />
        <BChip icon="grave" label="МОГИЛА" x={1530} y={440} at={-6} size={160} lit={70} />
        <div style={{ position: "absolute", left: 300, top: 720, width: 640, height: 6, borderRadius: 3, background: NH.treasury, transform: `scaleX(${t})`, transformOrigin: "0 50%" }} />
        <Kicker text="ЗАКОН РАСПРЕДЕЛИТ" x={600} y={750} at={52} size={50} color={NH.treasury} anchor="center" />
        <Kicker text="А ЭТО?" x={1320} y={750} at={68} size={64} color={NH.kin} anchor="center" />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 5.03 «А кот для закона вещь, наследовать он не может.» — an old cat asleep on a bed (real). Stamp «ВЕЩЬ» on «вещь» (41), gentle.
const CatSleep: React.FC = () => (
  <Real id="g503" look="home" src="nh/c5_cat_sleep.mp4" pan={[[0, 0], [-24, 0]]} top={<>
    <TopShade />
    <Darken side="bottom" a={0.5} />
    <IconChip name="cat" label="КОТ" x={250} y={230} at={-10} size={96} />
    <Stamp text="ВЕЩЬ" x={720} y={150} at={41} size={110} color={NH.paper} rot={-6} />
    <Caption text="НАСЛЕДОВАТЬ НЕ МОЖЕТ" x={960} y={850} at={57} size={84} width={1700} anchor="center" hl="НЕ МОЖЕТ" />
  </>} />
);

// 5.04 «В префектуре Канагава 7 из 10 людей, которые приносят питомца в центр защиты животных,» — the map zooms to Канагава (pin on 25);
// on «7» (43) the map dims and 10 cats appear, 7 turn amber; «7 ИЗ 10» lands; the line «СДАЮТ ПИТОМЦА…» on «приносят» (101).
const Seven: React.FC = () => {
  const f = useCurrentFrame();
  const [kx, ky] = geo(139.4, 35.45);
  const dim = interpolate(f, [46, 62], [1, 0.22], clamp); // editor pass: КАНАГАВА pin readable longer (was [38, 52] → 0.1)
  return (
    <NhGrade look="tree" id="g504">
      <NhBg glow={[55, 55]} />
      <AbsoluteFill style={{ opacity: dim }}>
        <JapanMap at={-40} zoom={[{ f: 0, cx: 1010, cy: 600, s: 1.5 }, { f: 32, cx: kx, cy: ky, s: 3.2 }]} pins={[{ lon: 139.4, lat: 35.45, label: "КАНАГАВА", at: 22, color: NH.kin }]} />
      </AbsoluteFill>
      <Tag text="ЯПОНИЯ · ПРЕФЕКТУРА КАНАГАВА" x={120} y={130} at={-6} size={46} dot={NH.jp} />
      <CatRow cx={960} y={700} at={40} lit={7} litAt={48} stagger={3} size={110} gap={160} />
      <BigNumber n="7 из 10" x={960} y={250} at={43} size={150} anchor="center" labelWidth={1400} />
      <Kicker text="СДАЮТ ПИТОМЦА В ЦЕНТР ЗАЩИТЫ ЖИВОТНЫХ" x={960} y={850} at={99} size={54} anchor="center" />
    </NhGrade>
  );
};

// 5.05 «…причиной называют возраст хозяина.» — a white cat on a blanket (real). Caption on «причиной» (3).
const Reason: React.FC = () => (
  <Real id="g505" look="home" src="nh/c5_cat_white.mp4" pan={[[0, 0], [-18, 0]]} top={<>
    <Darken side="bottom" a={0.65} />
    <Kicker text="7 ИЗ 10:" x={140} y={690} at={-10} size={64} color={C.lime} />
    <Caption text="ПРИЧИНА — ВОЗРАСТ ХОЗЯИНА" x={140} y={780} at={2} size={90} width={1700} hl="ВОЗРАСТ ХОЗЯИНА" />
    <Kicker text="центр защиты животных префектуры Канагава" x={140} y={905} at={20} size={38} color="rgba(255,255,255,.75)" />
  </>} />
);

// 5.06 «Поэтому в Японии кота можно завещать через человека.» — a hand strokes a cat (real). Caption on «завещать» (59).
const Stroke: React.FC = () => (
  <Real id="g506" look="home" src="nh/c5_cat_stroke.mp4" pan={[[0, 0], [-20, 0]]} top={<>
    <Darken side="bottom" a={0.62} />
    <Caption text="КОТА «ЗАВЕЩАЮТ» ЧЕРЕЗ ЧЕЛОВЕКА" x={960} y={820} at={56} size={88} width={1760} anchor="center" hl="ЧЕРЕЗ ЧЕЛОВЕКА" />
  </>} />
);

// 5.07 «Человеку по завещанию оставляют деньги с условием: кормить и лечить питомца до конца его дней.» — paper will card (there at frame 0):
// ДЕНЬГИ → ЧЕЛОВЕКУ on «деньги» (59), УСЛОВИЕ on «условием» (74), КОРМИТЬ И ЛЕЧИТЬ КОТА on «кормить» (90, ticked on «лечить» 119),
// ДО КОНЦА ЕГО ДНЕЙ on «конца» (154). The cat chip lights on «кормить».
const Will: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 191], [1, 1.04], clamp);
  return (
    <NhGrade look="paper" id="g507">
      <NhBg glow={[40, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <PaperCard x={150} y={170} at={-14} title="ЗАВЕЩАНИЕ" w={1060} size={54} boxes={false} rows={[
          { text: "ДЕНЬГИ → ЧЕЛОВЕКУ", at: 56, icon: "yen", color: NH.jpDeep },
          { text: "УСЛОВИЕ:", at: 72, color: NH.inkDim },
          { text: "КОРМИТЬ И ЛЕЧИТЬ КОТА", at: 88, icon: "cat", strike: undefined },
          { text: "ДО КОНЦА ЕГО ДНЕЙ", at: 152, big: true, color: NH.tick },
        ]} />
        <BChip icon="cat" label="КОТ" x={1530} y={470} at={-10} size={150} lit={90} />
        <BChip icon="heart" x={1530} y={800} at={118} size={80} color={NH.kin} />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 5.08 «Ещё одно, что некому передать, это семейная могила.» — graves and incense in 2.5D (far stones defocused: no readable names).
const Grave: React.FC = () => (
  <Photo id="g508" look="temple" name="img/nh/c5_grave" push={0.07} slide={34} top={<>
    <TopShade />
    <Darken side="bottom" a={0.55} />
    <Kicker text="ЕЩЁ, ЧТО НЕКОМУ ПЕРЕДАТЬ" x={140} y={140} at={40} size={52} />
    <IconChip name="grave" label="МОГИЛА" x={1640} y={230} at={96} size={96} />
    <Caption text="СЕМЕЙНАЯ МОГИЛА" x={140} y={840} at={-8} size={92} width={1500} hl="МОГИЛА" />
  </>} />
);

// 5.09 «В Японии за ней принято ухаживать поколениями.» — hands holding burning incense (2.5D).
const Incense: React.FC = () => (
  <Photo id="g509" look="temple" name="img/nh/c5_incense" push={0.08} slide={-30} top={<>
    <Darken side="left" a={0.6} />
    <Caption text="УХАЖИВАЮТ ПОКОЛЕНИЯМИ" x={140} y={780} at={48} size={88} width={1300} hl="ПОКОЛЕНИЯМИ" />
  </>} />
);

// 5.10 «Когда продолжателя нет или он живёт далеко, могилу закрывают, а прах переносят.» — a temple in the Koyasan cedar forest, sun rays (2.5D).
const Koyasan: React.FC = () => (
  <Photo id="g510" look="temple" name="img/nh/c5_koyasan" push={0.09} slide={40} lift={-10} top={<>
    <TopShade />
    <Darken side="bottom" a={0.6} />
    <Kicker text="НЕТ ПРОДОЛЖАТЕЛЯ — ИЛИ ОН ДАЛЕКО" x={140} y={140} at={11} size={52} />
    <Caption text="МОГИЛУ ЗАКРЫВАЮТ, ПРАХ ПЕРЕНОСЯТ" x={960} y={820} at={93} size={84} width={1760} anchor="center" hl="ПРАХ ПЕРЕНОСЯТ" />
  </>} />
);

// 5.11 «Всего переносов праха в 25-м финансовом году было больше 191 тысячи. Это новый рекорд.» — 2D: МОГИЛА → ХРАМ (an arrow, there at
// frame 0); tag «2025 ФИНАНСОВЫЙ ГОД» on «25» (52); the counter rolls 0 → 191 212 from «больше» (117) to «тысячи» (185); «≈ 524 В ДЕНЬ ·
// НОВЫЙ РЕКОРД» on «новый рекорд» (205).
const Count: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 237], [1, 1.05], clamp);
  const ar = interpolate(f, [-4, 22], [0.3, 1], { ...clamp, easing: ease.out });
  return (
    <NhGrade look="tree" id="g511">
      <NhBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <IconChip name="grave" label="МОГИЛА" x={640} y={300} at={-14} size={96} color={NH.ghost} />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <path d="M 760 290 L 1150 290" stroke={NH.kin} strokeWidth={8} strokeDasharray="22 16" fill="none" strokeLinecap="round"
            style={{ clipPath: `inset(0 ${(1 - ar) * 100}% 0 0)` }} />
          <path d="M 1130 268 L 1162 290 L 1130 312" stroke={NH.kin} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ar > 0.9 ? 1 : 0} />
        </svg>
        <BChip icon="temple" label="ХРАМ" x={1290} y={300} at={-10} size={96} />
        <Tag text="2025 ФИНАНСОВЫЙ ГОД · ЯПОНИЯ" x={960} y={520} at={50} size={46} dot={NH.jp} anchor="center" />
        <Counter to={191212} a={117} b={185} x={960} y={600} size={190} anchor="center" label="переносов праха за год" labelSize={46} />
        <Kicker text="≈ 524 В ДЕНЬ · НОВЫЙ РЕКОРД" x={960} y={900} at={203} size={56} color={NH.kin} anchor="center" />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 5.12 «Не каждый перенос значит закрытую могилу,» — the approach to a temple in autumn (real).
const TempleA: React.FC = () => (
  <Real id="g512" look="temple" src="nh/c5_temple_a.mp4" pan={[[0, 0], [0, -16]]} top={<>
    <Darken side="bottom" a={0.62} />
    <Caption text="НЕ КАЖДЫЙ ПЕРЕНОС — ЗАКРЫТАЯ МОГИЛА" x={960} y={820} at={2} size={80} width={1760} anchor="center" hl="ЗАКРЫТАЯ МОГИЛА" />
  </>} />
);

// 5.13 «но именно по этой цифре в Японии следят за закрытием могил.» — same approach, later trim (real) + the source card on «именно» (8).
const TempleB: React.FC = () => (
  <Real id="g513" look="temple" src="nh/c5_temple_b.mp4" pan={[[0, 0], [-22, 0]]} top={<>
    <Darken side="right" a={0.7} />
    <Kicker text="ПО НЕЙ СЛЕДЯТ" x={140} y={140} at={10} size={56} />
    <Kicker text="ЗА «ЗАКРЫТИЕМ МОГИЛ»" x={140} y={220} at={92} size={56} color={NH.kin} />
    <CitationCard x={960} y={330} at={6} w={820} big="191 212" lines={["переносов праха, 2025 ф. г. — рекорд", "в 2014 ф. г.: 83 574", "Минздрав Японии, 28.10.2026"]} />
  </>} />
);

// 5.14 «Кто-то заранее выбирает место при храме, где о памяти заботятся монахи.» — a monk walking away among the Koyasan graves (2.5D, from behind).
const Monk: React.FC = () => (
  <Photo id="g514" look="temple" name="img/nh/c5_monk" push={0.08} slide={-34} top={<>
    <Darken side="right" a={0.62} />
    <Caption text="МЕСТО ПРИ ХРАМЕ" x={1780} y={700} at={70} size={92} width={1000} anchor="right" hl="ПРИ ХРАМЕ" />
    <Kicker text="О ПАМЯТИ ЗАБОТЯТСЯ МОНАХИ" x={1780} y={830} at={129} size={50} anchor="right" />
  </>} />
);

// 5.15 «Там не нужен наследник, который приедет с цветами.» — white chrysanthemums at a dark stone (2.5D).
const Flowers: React.FC = () => (
  <Photo id="g515" look="temple" name="img/nh/c5_flowers" push={0.07} slide={-26} top={<>
    <Darken side="right" a={0.85} />
    <Caption text="НАСЛЕДНИК НЕ НУЖЕН" x={1780} y={420} at={14} size={92} width={900} anchor="right" hl="НЕ НУЖЕН" />
    <Kicker text="ТОТ, КТО ПРИЕДЕТ С ЦВЕТАМИ" x={1780} y={640} at={74} size={48} anchor="right" />
  </>} />
);

// 5.16 «Звучит грустно, но в Японии к этому готовятся заранее.» — a calm morning lake under cherry branches (real).
const Morning: React.FC = () => (
  <Real id="g516" look="dusk" src="nh/c5_morning.mp4" pan={[[0, 0], [-16, 0]]} top={<>
    <Darken side="bottom" a={0.55} />
    <Caption text="В ЯПОНИИ К ЭТОМУ ГОТОВЯТСЯ ЗАРАНЕЕ" x={960} y={820} at={54} size={84} width={1760} anchor="center" hl="ЗАРАНЕЕ" />
  </>} />
);

// 5.17 (no voice) hands writing in a notebook (real) → П2 flash into «6 ЯПОНСКИЙ ОТВЕТ».
// editor pass (Dec 1 2026): the English handwriting on the page is softened (BrandBlur, rendered-frame coordinates).
const Notebook: React.FC = () => (
  <Real id="g517" look="paper" src="nh/c5_notebook.mp4" pan={[[0, 0], [-14, 0]]}>
    <BrandBlur keys={[[0, 1200, 470, 1200, 540, -28], [66, 1195, 470, 1200, 540, -28]]} blur={10} />
  </Real>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, row: Row, catsleep: CatSleep, seven: Seven, reason: Reason, stroke: Stroke, will: Will, grave: Grave, incense: Incense,
  koyasan: Koyasan, count: Count, templea: TempleA, templeb: TempleB, monk: Monk, flowers: Flowers, morning: Morning, notebook: Notebook,
};
