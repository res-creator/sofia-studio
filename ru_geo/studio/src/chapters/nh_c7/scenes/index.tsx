// Chapter 7 «А КАК В РОССИИ» scenes (Builder B). Reference, not legal advice: article numbers on screen only. Event frames are shot-local
// (words.json, see timeline.ts). Russian queues (ГК РФ ст. 1142–1145) written out completely; the 7th = п. 3 ст. 1145: пасынки, падчерицы,
// отчим и мачеха. NO 3D.
import React from "react";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NhGrade, NhBg, Darken } from "../../../lib/nh/Grade";
import { Stamp } from "../../../lib/nh/Money";
import { Caption, CitationCard, Kicker, NhChapterCard, Plate, Tag } from "../../../lib/nh/Type";
import { C, FONT } from "../../../lib/theme";
import { NH, clamp, ease } from "../../../lib/nh/theme";
import { Fork, Ladder, LRow, PaperCard } from "../../../lib/nh/b/Kit";
import { Photo, Real, TopShade } from "../../../lib/nh/b/Shots";

const Card: React.FC = () => <NhChapterCard number="7" title="А КАК В РОССИИ" size={96} bg={<Footage src="nh/c7_blocks.mp4" scale={[1.1, 1.12]} vignette={0} />} />;
/** small persistent reminder in the corner of the law graphics */
const Ref: React.FC<{ at?: number }> = ({ at = -10 }) => <Tag text="СПРАВКА, НЕ ЮРИДИЧЕСКИЙ СОВЕТ" x={1840} y={110} at={at} size={38} dot={NH.ru} anchor="right" />;

// 7.02 «А как у нас? Коротко, по Гражданскому кодексу,» — Russian apartment blocks, snow (real). РОССИЯ on «у нас» (11), ГК РФ on «гражданскому» (59).
const Blocks: React.FC = () => (
  <Real id="g702" look="dusk" src="nh/c7_blocks.mp4" pan={[[0, 0], [-16, 0]]} top={<>
    <TopShade />
    <Darken side="bottom" a={0.6} />
    <Tag text="РОССИЯ" x={140} y={140} at={9} size={60} dot={NH.ru} />
    <Caption text="ПО ГРАЖДАНСКОМУ КОДЕКСУ" x={140} y={820} at={57} size={88} width={1700} hl="ГРАЖДАНСКОМУ КОДЕКСУ" />
  </>} />
);

// 7.03 «на конец 26-го года. Это справка, не юридический совет.» — snow falling under street lamps at night (real). «НА КОНЕЦ 2026 ГОДА» on
// «26-го» (25); the plate «СПРАВКА, НЕ ЮРИДИЧЕСКИЙ СОВЕТ» from 48 (on screen 3.1 s here + kept in the corner of 7.04 / 7.06).
const Advice: React.FC = () => (
  <Real id="g703" look="dusk" src="nh/c7_snow_lamp.mp4" pan={[[0, 0], [0, -12]]} top={<>
    <Kicker text="ГК РФ · НА КОНЕЦ 2026 ГОДА" x={960} y={300} at={23} size={56} anchor="center" />
    <Plate x={960} y={470} at={48} anchor="center" pad={44}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 76, color: "#fff", whiteSpace: "nowrap", letterSpacing: 1 }}>СПРАВКА,</div>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 76, color: NH.kin, whiteSpace: "nowrap", letterSpacing: 1 }}>НЕ ЮРИДИЧЕСКИЙ СОВЕТ</div>
    </Plate>
  </>} />
);

// 7.04 «Если наследников нет, или никто не принял наследство, или все отказались, имущество называют выморочным.» — paper list ticking on the
// words (18, 62, 120); «ИМУЩЕСТВО НАЗЫВАЮТ» (171) and the stamp «ВЫМОРОЧНОЕ» on «выморочным» (194).
const Escheat: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 223], [1, 1.04], clamp);
  return (
    <NhGrade look="paper" id="g704" top={<Ref />}>
      <NhBg glow={[40, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <PaperCard x={150} y={190} at={-14} title="ЕСЛИ:" w={1060} size={54} rows={[
          { text: "НАСЛЕДНИКОВ НЕТ", at: -12, tick: 18 },
          { text: "ИЛИ НИКТО НЕ ПРИНЯЛ НАСЛЕДСТВО", at: 54, tick: 62 },
          { text: "ИЛИ ВСЕ ОТКАЗАЛИСЬ", at: 112, tick: 120 },
        ]} />
        <Kicker text="ИМУЩЕСТВО НАЗЫВАЮТ" x={1250} y={750} at={169} size={48} anchor="center" />
        <Stamp text="ВЫМОРОЧНОЕ" x={1250} y={872} at={194} size={84} color={NH.kin} rot={-6} />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 7.05 «Квартира, дом и земля переходят местной власти,» — a snowy town street at night (real). Caption on «квартира» (5), «→ МЕСТНОЙ ВЛАСТИ» (81).
const Street: React.FC = () => (
  <Real id="g705" look="dusk" src="nh/c7_street.mp4" pan={[[0, 0], [-18, 0]]} top={<>
    <Darken side="bottom" a={0.7} />
    <Caption text="КВАРТИРА, ДОМ, ЗЕМЛЯ" x={140} y={700} at={3} size={88} width={1700} hl="КВАРТИРА, ДОМ, ЗЕМЛЯ" />
    <Caption text="→ МЕСТНОЙ ВЛАСТИ" x={140} y={810} at={79} size={88} width={1700} />
  </>}>
    {/* editor pass (Dec 1 2026): Latin shop signs softened (drugstore logo right, «BRISTOL» left, yellow signs centre-right) */}
    <BrandBlur keys={[[0, 1833, 513, 270, 160, 0], [36, 1891, 503, 290, 170, 0], [52, 1975, 500, 290, 170, 0]]} blur={14} />
    <BrandBlur keys={[[0, 288, 571, 220, 100, 0], [110, 221, 571, 220, 100, 0]]} blur={12} />
    <BrandBlur keys={[[0, 1344, 513, 210, 120, 0], [110, 1382, 533, 230, 130, 0]]} blur={10} />
  </Real>
);

// 7.06 «городу или посёлку, где они находятся. Остальное, в том числе деньги, получает государство.» — 2D fork from ВЫМОРОЧНОЕ: upper branch
// to ГОРОДУ ИЛИ ПОСЁЛКУ (drawn from frame 0), note on Moscow / SPb / Sevastopol on «находятся» (62); lower branch on «остальное» (86), end
// РОССИЙСКОЙ ФЕДЕРАЦИИ on «государство» (176); ст. 1151 tag.
const ForkScene: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 213], [1, 1.04], clamp);
  return (
    <NhGrade look="tree" id="g706" top={<Ref />}>
      <NhBg glow={[45, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Fork ox={110} oy={540} origin="ВЫМОРОЧНОЕ" originAt={-12} sx={590} mx={660} ex={1040} pill={46} b={[
          { y: 300, label: "", endLabel: "ГОРОДУ ИЛИ ПОСЁЛКУ", endSub: "квартира, дом, земля", at: -14, endAt: -6, color: NH.near, icon: "flat" },
          { y: 780, label: "", endLabel: "ГОСУДАРСТВУ (РФ)", endSub: "остальное, в т. ч. деньги", at: 84, endAt: 174, color: NH.treasury, icon: "bank" },
        ]} />
        <Kicker text="в Москве, СПб и Севастополе — сам город" x={1840} y={420} at={60} size={38} anchor="right" color="rgba(255,255,255,.8)" />
        <Tag text="ст. 1151 ГК РФ" x={110} y={900} at={110} size={44} dot={NH.ru} />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 7.07 «Но круг наследников у нас намного шире японского.» — old photographs scattered on a table (2.5D; tiny vintage prints, nobody presented).
const Photos: React.FC = () => (
  <Photo id="g707" look="paper" name="img/nh/c7_photos" push={0.08} slide={30} top={<>
    <Darken a={0.35} />
    <Darken side="bottom" a={0.6} />
    <Caption text="КРУГ НАСЛЕДНИКОВ ШИРЕ" x={960} y={760} at={17} size={96} width={1760} anchor="center" hl="ШИРЕ" />
    <Kicker text="ЧЕМ В ЯПОНИИ" x={960} y={890} at={92} size={52} anchor="center" />
  </>} />
);

const RU_ROWS = (t: number[], o: Partial<LRow>[] = []): LRow[] => [
  { n: "1", label: "ДЕТИ, СУПРУГ, РОДИТЕЛИ", at: t[0] },
  { n: "2", label: "БРАТЬЯ, СЁСТРЫ, ДЕДУШКИ, БАБУШКИ", at: t[1] },
  { n: "3", label: "ДЯДИ, ТЁТИ (ВМЕСТО НИХ — ДВОЮРОДНЫЕ)", at: t[2] },
  { n: "4", label: "ПРАДЕДУШКИ, ПРАБАБУШКИ", at: t[3] },
  { n: "5", label: "ДВОЮРОДНЫЕ ДЕДУШКИ, БАБУШКИ, ВНУКИ", at: t[4] },
  { n: "6", label: "ДВОЮРОДНЫЕ ПЛЕМЯННИКИ, ПРАВНУКИ, ДЯДИ, ТЁТИ", at: t[5] },
  { n: "7", label: "ОТЧИМ, МАЧЕХА, ПАСЫНКИ, ПАДЧЕРИЦЫ", at: t[6], color: NH.kin },
].slice(0, t.length).map((r, i) => ({ ...r, ...(o[i] ?? {}) }));

// 7.08 «Двоюродные братья и сёстры могут наследовать уже в третьей очереди. Вместо своих родителей, ваших дяди или тёти, если тех уже нет
// в живых.» — RU ladder rows 1–2 at frame 0, row 3 ДЯДИ, ТЁТИ (7), highlighted on «третьей» (106); sub-line on «вместо» (138); ст. 1144 tag;
// «ЕСЛИ ИХ УЖЕ НЕТ В ЖИВЫХ» on «если тех» (245).
const LadderScene: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 303], [1, 1.04], clamp);
  return (
    <NhGrade look="tree" id="g708" top={<Ref />}>
      <NhBg glow={[45, 40]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "40% 30%" }}>
        <Ladder x={140} y={150} at={-12} title="РОССИЯ: ОЧЕРЕДИ НАСЛЕДНИКОВ" titleColor={NH.ru} w={1640} rowH={116} size={48}
          rows={RU_ROWS([-12, -8, 5], [{}, {}, { hi: 104, sub: "ДВОЮРОДНЫЕ БРАТЬЯ И СЁСТРЫ — ПО ПРАВУ ПРЕДСТАВЛЕНИЯ", subAt: 136 }])} />
        <Tag text="ст. 1144 ГК РФ" x={140} y={700} at={150} size={44} dot={NH.ru} />
        <Caption text="ЕСЛИ ДЯДИ ИЛИ ТЁТИ УЖЕ НЕТ В ЖИВЫХ" x={140} y={790} at={200} size={72} width={1700} hl="УЖЕ НЕТ В ЖИВЫХ" />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 7.09 «Дальше прадеды, двоюродные дедушки и бабушки, дети двоюродных братьев. И только в самом конце,» — scattered photos and an album
// (2.5D). Queue lines 4, 5, 6 land on their words (19, 42, 107) — «среди них» (the law lists more, see 7.10); «И ТОЛЬКО В САМОМ КОНЦЕ…» (158).
const Album: React.FC = () => (
  <Photo id="g709" look="paper" name="img/nh/c7_album" push={0.07} slide={-30} top={<>
    <Darken a={0.5} /><Darken side="left" a={0.75} />{/* editor pass: + left scrim, lighter blue — lines 4–6 were low-contrast */}
    <Kicker text="ДАЛЬШЕ, СРЕДИ ПРОЧИХ:" x={140} y={150} at={-10} size={46} color="rgba(255,255,255,.8)" />
    <Kicker text="4 · ПРАДЕДЫ" x={140} y={250} at={17} size={60} color="#9CC0FF" />
    <Kicker text="5 · ДВОЮРОДНЫЕ ДЕДУШКИ И БАБУШКИ" x={140} y={350} at={40} size={60} color="#9CC0FF" />
    <Kicker text="6 · ДЕТИ ДВОЮРОДНЫХ БРАТЬЕВ" x={140} y={450} at={105} size={60} color="#9CC0FF" />
    <Caption text="И ТОЛЬКО В САМОМ КОНЦЕ…" x={140} y={780} at={156} size={96} width={1700} hl="В САМОМ КОНЦЕ…" />
  </>} />
);

// 7.10 «…в седьмой очереди отчим, мачеха, пасынки и падчерицы. Японский закон обрывает дерево на племянниках. Российский доходит до мачехи,»
// Phase A: the full RU ladder (rows 1–6 at frame 0), row 7 slot on «седьмой» (5), its label on «отчим» (33), highlighted on «падчерицы» (117)
// with «7 ОЧЕРЕДЕЙ» and ст. 1142–1145. Phase B on «Японский» (159): RU ladder slides right, JP ladder (spouse + 3 lines) enters left; the
// crimson cut «ОБРЫВАЕТСЯ НА ПЛЕМЯННИКАХ» on «обрывает» (192), pulses from «племянниках» (236); RU row 7 pulses from «мачехи» (300).
const Ladders: React.FC = () => {
  const f = useCurrentFrame();
  const b = interpolate(f, [157, 182], [0, 1], { ...clamp, easing: ease.inOut });
  const jp = interpolate(f, [162, 180], [0, 1], { ...clamp, easing: ease.out });
  const lab = interpolate(f, [31, 41], [0, 1], clamp);
  const rows = RU_ROWS([-14, -13, -12, -11, -10, -9, 4], [{}, {}, {}, {}, {}, {}, { hi: 115, label: lab > 0.5 ? "ОТЧИМ, МАЧЕХА, ПАСЫНКИ, ПАДЧЕРИЦЫ" : "?" }]);
  return (
    <NhGrade look="tree" id="g710">
      <NhBg glow={[55, 45]} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - b, transform: `translateX(${b * 200}px)` }}>
        <Ladder x={360} y={70} at={-14} title="РОССИЯ" titleColor={NH.ru} w={1200} rowH={94} size={40} rows={rows} pulse={f >= 300 ? 300 : undefined} />
        <div style={{ position: "absolute", left: 1560, top: 80, transform: "translateX(-100%)", opacity: interpolate(f, [115, 125], [0, 1], clamp) * (1 - b),
          fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: C.lime, WebkitTextStroke: `3px ${C.limeOutline}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>7 ОЧЕРЕДЕЙ</div>
      </div>
      <Tag text="ст. 1142–1145 ГК РФ" x={140} y={960} at={118} size={40} dot={NH.ru} />
      <div style={{ position: "absolute", inset: 0, opacity: b, transform: `translateX(${(1 - b) * 120}px)` }}>
        <Ladder x={1010} y={150} at={150} title="РОССИЯ" titleColor={NH.ru} w={830} rowH={84} size={38} pulse={f >= 300 ? 300 : undefined} rows={[
          { n: "1", label: "ДЕТИ, СУПРУГ, РОДИТЕЛИ", at: 150 }, { n: "2", label: "БРАТЬЯ, СЁСТРЫ, ДЕДЫ…", at: 150 }, { n: "3", label: "ДЯДИ, ТЁТИ…", at: 150 },
          { n: "4", label: "ПРАДЕДУШКИ…", at: 150 }, { n: "5", label: "ДВОЮРОДНЫЕ ДЕДЫ…", at: 150 }, { n: "6", label: "ДВОЮРОДНЫЕ ПЛЕМЯННИКИ…", at: 150 },
          { n: "7", label: "ОТЧИМ, МАЧЕХА, ПАСЫНКИ, ПАДЧЕРИЦЫ", at: 150, color: NH.kin, hi: 150 }]} />
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: jp, transform: `translateX(${(1 - jp) * -60}px)` }}>
        <Ladder x={110} y={150} at={160} title="ЯПОНИЯ" titleColor={NH.jp} w={860} rowH={110} size={40} cutAfter={4} cutAt={190} cutLabel="ОБРЫВАЕТСЯ НА ПЛЕМЯННИКАХ"
          pulse={f >= 236 ? 236 : undefined} rows={[
            { n: "+", label: "СУПРУГ (ВСЕГДА)", at: 158, color: NH.jp },
            { n: "1", label: "ДЕТИ (И ВНУКИ)", at: 160, color: NH.jp },
            { n: "2", label: "РОДИТЕЛИ", at: 162, color: NH.jp },
            { n: "3", label: "БРАТЬЯ, СЁСТРЫ, ПЛЕМЯННИКИ", at: 164, color: NH.jp },
          ]} />
        <Kicker text="ДОХОДИТ ДО МАЧЕХИ" x={1840} y={950} at={262} size={52} color={NH.kin} anchor="right" />
      </div>
    </NhGrade>
  );
};

// 7.11 «а кота и у нас можно поручить наследнику прямо в завещании.» — a cat at a window (real; 2nd use of the c0 clip, other trim).
// Caption on «кота» (5); the ст. 1139 card on «завещании» (104). → П2 flash into «8 ФИНАЛ».
const CatWin: React.FC = () => (
  <Real id="g711" look="home" src="nh/c7_cat_window.mp4" pan={[[0, 0], [-16, 0]]} top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="КОТА МОЖНО ПОРУЧИТЬ НАСЛЕДНИКУ" x={140} y={800} at={5} size={84} width={1200} hl="ПОРУЧИТЬ НАСЛЕДНИКУ" />
    <CitationCard x={1090} y={110} at={102} w={700} kicker="ГК РФ" big="ст. 1139" lines={["в завещании можно", "обязать наследника", "содержать домашних", "животных и ухаживать", "за ними"]} />
  </>} />
);

export const SCENES: Record<string, React.FC> = {
  card: Card, blocks: Blocks, advice: Advice, escheat: Escheat, street: Street, fork: ForkScene, photos: Photos, ladder: LadderScene,
  album: Album, ladders: Ladders, catwin: CatWin,
};
