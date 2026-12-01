import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NdBg, NdGrade, Darken } from "../../../lib/nd/Grade";
import { DotGrid } from "../../../lib/nd/DotGrid";
import { DeleteKey } from "../../../lib/nd/DeleteKey";
import { Bars } from "../../../lib/nd/Money";
import { BigNumber, Caption, Kicker, NdChapterCard, Tag } from "../../../lib/nd/Type";
import { ND, clamp } from "../../../lib/nd/theme";
import { JobAdB } from "../../../lib/nd/b/JobAdB";
import { WordChip } from "../../../lib/nd/b/Kit";
import { AD } from "../../nd_c0/scenes/Graphic";

const push = (f: number, n: number, to = 1.04) => interpolate(f, [0, n], [1, to], clamp);
const bottomCap = (text: string, at: number, hl?: string, size = 96, out?: number) =>
  <Caption text={text} x={960} y={830} at={at} size={size} width={1760} anchor="center" hl={hl} out={out} />;

// 7.00 chapter card over the sunrise city (blurred; same clip as 7.08, so the c0 laptop clip stays at 2 uses).
const Card: React.FC = () => <NdChapterCard number="7" title="ЦЕНА ОДНОЙ СТРОЧКИ" size={84} bg={<Footage src="nd/c7_sunrise.mp4" scale={[1.1, 1.12]} vignette={0} />} />;

// 7.01 «Так что было бы, если бы на работу брали без диплома?» — hands typing on a laptop at night (same clip as 0.01, a later trim). Caption on «брали» (526.44 → 59).
const Laptop: React.FC = () => (
  <NdGrade look="night" id="g701" top={<><Darken side="bottom" a={0.6} />{bottomCap("А ЕСЛИ БЫ БРАЛИ БЕЗ ДИПЛОМА?", 56, "БЕЗ ДИПЛОМА?", 88)}</>}>
    <Footage src="nd/c7_laptop.mp4" startFrom={30} scale={[1.04, 1.1]} pan={[[0, 0], [-18, 0]]} vignette={0} />
  </NdGrade>
);

// 7.02 (the 700 dots of «всех наймов» are on screen from frame 0) «Те, кого правда взяли, в среднем получали на тысячи долларов больше похожих людей. Но лишних людей без диплома по всей стране
// набралось меньше одного на 700 наймов.» — one continuous recap: tag from frame 0; «+ тысячи $» on «тысячи» (530.54 → 79); 700 dots fill on
// «лишних» (533.30 → 162); one green on «одного» (536.78 → 266); «1 из 700» on «700» (537.58 → 290).
const Recap: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g702">
      <NdBg glow={[40, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 325, 1.03)})` }}>
        <Tag text="ТЕ, КОГО ПРАВДА ВЗЯЛИ" x={140} y={140} at={-8} size={46} dot={ND.open} />
        <BigNumber n="+ тысячи $" x={140} y={210} at={77} size={104} label="в среднем, к похожим людям" labelSize={44} labelWidth={760} />
        <Tag text="ПО ВСЕЙ СТРАНЕ" x={1000} y={140} at={158} size={46} dot={ND.twin} />
        <DotGrid x={1000} y={200} at={-20} n={700} cols={28} cell={28} fill={20} lit={[389]} litAt={264} />
        <BigNumber n="1 из 700" x={140} y={560} at={288} size={130} label="лишних наймов без диплома" labelSize={44} labelWidth={760} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 7.03 «Строчку из объявления стирают» — a finger on a keyboard (same clip as 0.03, a later trim).
const Key: React.FC = () => (
  <NdGrade look="night" id="g703">
    <Footage src="nd/c7_key.mp4" startFrom={26} scale={[1.08, 1.14]} pan={[[0, 0], [-10, 6]]} vignette={0} />
  </NdGrade>
);

// 7.04 «одной клавишей. Из головы того, кто читает ваше резюме, так быстро её не сотрёшь.» — SP18: the c0 ad in the SAME place and size as
// 0.02/0.04 (AD constant) + the same ⌫ key: presses and backspace on «клавишей» (541.00 → 11), but with `ghost` the line's outline STAYS;
// on «Из головы» (542.14 → 45) the outline glows crimson once; «ИЗ ГОЛОВЫ / ТАК НЕ СОТРЁШЬ» under the key.
const Erase: React.FC = () => (
  <NdGrade look="ad" id="g704" top={<>
    <Kicker text="ИЗ ГОЛОВЫ" x={1560} y={790} at={45} size={56} anchor="center" color={ND.line} />
    <Kicker text="ТАК НЕ СОТРЁШЬ" x={1560} y={870} at={148} size={52} anchor="center" color={ND.line} /></>}>
    <NdBg glow={[35, 45]} />
    <AbsoluteFill style={{ transform: "scale(1.05)", transformOrigin: "30% 45%" }}>
      <JobAdB x={AD.x} y={AD.y} at={-30} role={AD.role} lines={AD.lines} hlAt={-30} eraseAt={10} eraseDur={16} ghost ghostGlowAt={45} />
      <DeleteKey x={1530} y={520} at={-12} press={[8, 15, 22]} size={260} />
    </AbsoluteFill>
  </NdGrade>
);

// 7.05 «Выходит, бумага не всё, но и не пустое место» — a carpenter's hands (same clip as 0.15, a later trim). Captions on «бумага» (548.00 → 36) and «пустое» (549.68 → 86).
const Hands: React.FC = () => (
  <NdGrade look="work" id="g705" top={<><Darken side="bottom" a={0.65} />
    {bottomCap("БУМАГА НЕ ВСЁ", 32, "НЕ ВСЁ", 104, 78)}
    {bottomCap("НО И НЕ ПУСТОЕ МЕСТО", 82, "НЕ ПУСТОЕ МЕСТО", 96)}</>}>
    <Footage src="nd/c7_hands.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -12]]} vignette={0} />
  </NdGrade>
);

// 7.06 «На одной и той же должности выпускнику пока платят больше.» — two bars: OPEN green «без диплома» from frame 0; GRAD blue «выпускник»
// grows a little higher on «выпускнику» (552.40 → 50); kicker on «платят» (553.54 → 84).
const BarsShot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g706" top={<Kicker text="ВЫПУСКНИКУ ПОКА ПЛАТЯТ БОЛЬШЕ" x={960} y={930} at={82} size={52} anchor="center" color={ND.grad} />}>
      <NdBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push(f, 119, 1.03)})` }}>
        <Kicker text="НА ОДНОЙ И ТОЙ ЖЕ ДОЛЖНОСТИ" x={960} y={110} at={-8} size={54} anchor="center" />
        <Bars x={600} y={240} at={-12} max={125} h={500} bw={300} gap={220}
          items={[{ label: "БЕЗ ДИПЛОМА", v: 100, text: "", color: ND.open, at: -12 }, { label: "ВЫПУСКНИК", v: 113, text: "", color: ND.grad, at: 48 }]} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 7.07 «А путь наверх без диплома есть.» — a man climbing a long stone staircase, aerial (editor pass: replaced the feet clip, branded sneakers). Caption on «наверх» (555.28 → 17).
const Stairs: React.FC = () => (
  <NdGrade look="work" id="g707" top={<><Darken side="bottom" a={0.6} />{bottomCap("ПУТЬ НАВЕРХ ЕСТЬ", 14, "ЕСТЬ", 104)}</>}>
    <Footage src="nd/c7_stairs2.mp4" scale={[1.05, 1.14]} pan={[[0, 0], [0, -18]]} vignette={0} />
  </NdGrade>
);

// 7.08 «Он просто уже и дольше.» — sunrise over a city. Caption on «уже» (557.90 → 20).
const Sunrise: React.FC = () => (
  <NdGrade look="work" id="g708" top={<><Darken side="bottom" a={0.6} />{bottomCap("ПРОСТО УЖЕ И ДОЛЬШЕ", 16, "ДОЛЬШЕ", 104)}</>}>
    <Footage src="nd/c7_sunrise.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-12, 0]]} vignette={0} />
  </NdGrade>
);

// 7.09 «А в вашей профессии диплом сегодня пропуск или просто бумага? Напишите в комментариях профессию и одно слово.» — the c0 ad stays
// faintly behind with the line's outline (ghost); question from frame 0; ПРОПУСК on «пропуск» (561.80 → 66), ИЛИ, БУМАГА? on «бумага» (563.16 → 107);
// «ПРОФЕССИЯ + ОДНО СЛОВО» on «напишите» (563.72 → 122). Holds to the film's last frame (17031).
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <NdGrade look="ad" id="g709">
      <NdBg glow={[50, 50]} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.1, filter: "blur(3px)", transform: `scale(${1.05 * push(f, 243, 1.03)})`, transformOrigin: "30% 45%" }}>
        <JobAdB x={AD.x} y={AD.y} at={-40} role={AD.role} lines={AD.lines} hlAt={-40} eraseAt={-40} eraseDur={2} ghost />
      </div>
      <AbsoluteFill style={{ transform: `scale(${push(f, 243, 1.03)})` }}>
        <Caption text="ДИПЛОМ В ВАШЕЙ ПРОФЕССИИ:" x={960} y={140} at={-6} size={76} width={1760} anchor="center" />
        <WordChip x={500} y={480} at={64} text="ПРОПУСК" icon="doorOpen" color={ND.open} size={80} />
        <Kicker text="ИЛИ" x={960} y={450} at={86} size={58} anchor="center" color={ND.twin} />
        <WordChip x={1430} y={480} at={105} text="БУМАГА?" icon="diploma" color={ND.twin} size={80} />
        <Caption text="НАПИШИТЕ: ПРОФЕССИЯ + ОДНО СЛОВО" x={960} y={760} at={120} size={68} width={1760} anchor="center" hl="ОДНО СЛОВО" />
      </AbsoluteFill>
    </NdGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, laptop: Laptop, recap: Recap, key: Key, erase: Erase, hands: Hands, bars: BarsShot, stairs: Stairs, sunrise: Sunrise, ask: Ask,
};
