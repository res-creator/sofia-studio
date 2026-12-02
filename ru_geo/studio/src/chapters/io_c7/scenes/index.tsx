import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { IoBg, IoGrade, Darken } from "../../../lib/io/Grade";
import { BigNumber, Caption, CitationCard, IoChapterCard, Kicker, Tag } from "../../../lib/io/Type";
import { IO, clamp } from "../../../lib/io/theme";
import { DayBar, MoveBlock, XChip, XRow, atOf } from "../../../lib/io/b/Kit";
import { SHOTS, FILM_FROM } from "../timeline";

const T = (id: string) => atOf(SHOTS, FILM_FROM, id);
const Push: React.FC<{ len: number; children: React.ReactNode; a?: number; b?: number }> = ({ len, children, a = 1, b = 1.04 }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, len], [a, b], clamp)})` }}>{children}</AbsoluteFill>;
};

// 7.00 card over the dusk city (blurred). The HUD clock jumps to 22:00.
const Card: React.FC = () => <IoChapterCard number="7" title="22:00 · ЦЕНА ОДНИХ СУТОК" size={84}
  bg={<Footage src="io/c7_dusk.mp4" scale={[1.1, 1.12]} vignette={0} />} />;

// 7.01 «Так во сколько обойдётся наш день?» — a city at dusk from above (Pixabay 85784). Caption from frame 0.
const Dusk: React.FC = () => (
  <IoGrade look="evening" id="g701" top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="ВО СКОЛЬКО ОБОЙДЁТСЯ НАШ ДЕНЬ?" x={140} y={820} at={-12} size={92} width={1650} hl="ВО СКОЛЬКО" hlColor={IO.cash} />
  </>}>
    <Footage src="io/c7_dusk.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
  </IoGrade>
);

// 7.02 «Есть известная оценка консалтинговой компании. Её заказала одна крупная соцсеть.» — a calculator under a hand (Pixabay 286930) + OUR paper
// source card (no company name, no logo) on «Есть» (505.68); tag on «заказала» (509.78).
const Estimate: React.FC = () => {
  const t = T("7.02");
  return (
    <IoGrade look="day" id="g702" top={<>
      <Darken side="left" a={0.6} />
      <CitationCard x={140} y={300} at={t(505.6)} kicker="ИЗВЕСТНАЯ ОЦЕНКА" lines={["консалтинговая компания, 2016", "сутки без интернета: сколько стоят стране"]} w={800} />
      <Tag text="ЗАКАЗАЛА КРУПНАЯ СОЦСЕТЬ" x={140} y={950} at={t(509.7)} size={50} dot={IO.cash} />
    </>}>
      <Footage src="io/c7_calc.mp4" scale={[1.3, 1.36]} pan={[[-260, 60], [-300, 60]]} vignette={0} filter="blur(1.5px)" />
    </IoGrade>
  );
};

// 7.03 «По ней сутки без интернета стоят стране от одного до почти 2 % того, что она зарабатывает за день.» — 2D: the bar «ВВП страны за
// день» from frame 0; the red sliver and «1–1,9 %» on «от» (514.62); the hedge tag on «того» (516.52).
const Pct: React.FC = () => {
  const t = T("7.03");
  return (
    <IoGrade look="ui" id="g703">
      <IoBg glow={[50, 45]} />
      <Push len={213}>
        <Kicker text="ПО ЭТОЙ ОЦЕНКЕ СУТКИ БЕЗ ИНТЕРНЕТА СТОЯТ" x={140} y={110} at={-12} size={50} color={IO.off} />
        <BigNumber n="1–1,9 %" x={140} y={190} at={t(514.6)} size={170} label="дневного ВВП за сутки без интернета" labelSize={44} labelWidth={1200} />
        <DayBar x={160} y={560} w={1600} at={-8} sliverAt={t(514.6)} pct={1.9} label="ВСЁ, ЧТО СТРАНА ЗАРАБАТЫВАЕТ ЗА ДЕНЬ" />
        <Tag text="ОЦЕНКА КОНСАЛТИНГОВОЙ КОМПАНИИ, 2016 (ОРИЕНТИР)" x={160} y={920} at={t(516.45)} size={42} dot={IO.off} />
      </Push>
    </IoGrade>
  );
};

// 7.04 «Оценка старая, 2016 года. С тех пор мы живём в сети ещё больше,» — hands with a phone in the dark (Pixabay 202987, no screen content).
// Caption from frame 0; tag on «С тех пор» (522.66).
const Old: React.FC = () => {
  const t = T("7.04");
  return (
    <IoGrade look="night" id="g704" top={<>
      <Darken side="bottom" a={0.65} />
      <Caption text="ОЦЕНКА СТАРАЯ: 2016 ГОД" x={140} y={790} at={-12} size={92} width={1650} hl="СТАРАЯ" hlColor={IO.cash} />
      <Tag text="С ТЕХ ПОР МЫ В СЕТИ ЕЩЁ БОЛЬШЕ" x={140} y={950} at={t(522.6)} size={48} dot={IO.net} />
    </>}>
      <Footage src="io/c7_phone.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 7.05 «но для коротких отключений авторы считают её скорее потолком. Так что это ориентир, а не точная цена.» — 2D: the same bar, a dashed
// ceiling on «потолком» (528.22), caption «ОРИЕНТИР, А НЕ ТОЧНАЯ ЦЕНА» on «ориентир» (529.84).
const Ceiling: React.FC = () => {
  const t = T("7.05");
  return (
    <IoGrade look="ui" id="g705">
      <IoBg glow={[60, 45]} />
      <Push len={210} a={1.03} b={1}>
        <Kicker text="ДЛЯ КОРОТКИХ ОТКЛЮЧЕНИЙ" x={140} y={130} at={-12} size={56} color={IO.net} />
        <Caption text="СКОРЕЕ ПОТОЛОК" x={140} y={220} at={t(527.6)} size={110} width={1300} hl="ПОТОЛОК" hlColor={IO.off} />
        <DayBar x={160} y={480} w={1600} at={-30} sliverAt={-20} pct={1.9} label="ВСЁ, ЧТО СТРАНА ЗАРАБАТЫВАЕТ ЗА ДЕНЬ" ceilAt={t(528.1)} ceilText="ПОТОЛОК" />
        <Caption text="ОРИЕНТИР, А НЕ ТОЧНАЯ ЦЕНА" x={960} y={850} at={t(529.8)} size={84} width={1700} anchor="center" hl="ОРИЕНТИР" hlColor={IO.cash} />
      </Push>
    </IoGrade>
  );
};

// 7.06 «Если приложить эту оценку к нашему ВВП, выходит от 6 до 11 миллиардов рублей потерь за сутки.» — a night city from above (Pixabay
// 85781). Kicker from frame 0; «6–11 млрд ₽» on «от» (536.24).
const Gdp: React.FC = () => {
  const t = T("7.06");
  return (
    <IoGrade look="night" id="g706" top={<>
      <Darken side="left" a={0.72} />
      <Kicker text="ЕСЛИ ПРИЛОЖИТЬ К НАШЕМУ ВВП" x={140} y={250} at={-12} size={54} color={IO.cash} />
      <BigNumber n="6–11 млрд ₽" x={140} y={350} at={t(536.2)} size={170} label="потери ВВП за сутки (наш расчёт)" labelSize={44} labelWidth={1100} />
    </>}>
      <Footage src="io/c7_night.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} filter="brightness(1.35)" />
    </IoGrade>
  );
};

// 7.07 «Для города-миллионника, если грубо поделить по числу жителей, от 40 до почти 80 миллионов.» — evening traffic into the sun (Pixabay
// 84970). Kicker from frame 0; «40–80 млн ₽» on «от» (543.66).
const City: React.FC = () => {
  const t = T("7.07");
  return (
    <IoGrade look="evening" id="g707" top={<>
      <Darken side="left" a={0.72} />
      <Kicker text="ГОРОД-МИЛЛИОННИК" x={140} y={250} at={-12} size={58} color={IO.cash} />
      <BigNumber n="40–80 млн ₽" x={140} y={350} at={t(543.6)} size={170} label="за сутки, грубо по числу жителей (наш расчёт)" labelSize={44} labelWidth={1200} />
    </>}>
      <Footage src="io/c7_road.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 7.08 «Подождите, а как же 150 миллиардов покупок по картам? Часть из них пройдёт по выделенным каналам, а большая часть остального не
// пропадёт, а отложится.» — 2D SP19: the gold «≈ 150 млрд ₽» block in СЕГОДНЯ on «150» (548.90); the green slice on «выделенным» (552.84);
// caption on «не пропадёт» (555.46); the rest slides into ЗАВТРА on «отложится» (556.58).
const Postpone: React.FC = () => {
  const t = T("7.08");
  return (
    <IoGrade look="ui" id="g708">
      <IoBg glow={[50, 50]} />
      <Caption text="А КАК ЖЕ ПОКУПКИ ПО КАРТАМ?" x={140} y={110} at={-12} size={80} width={1300} hl="ПО КАРТАМ?" hlColor={IO.cash} />
      <MoveBlock at={t(548.85)} splitAt={t(552.8)} moveAt={t(556.5)} y={400} />
      <Caption text="НЕ ПРОПАДЁТ, А ОТЛОЖИТСЯ" x={960} y={900} at={t(555.4)} size={84} width={1700} anchor="center" hl="ОТЛОЖИТСЯ" hlColor={IO.works} />
    </IoGrade>
  );
};

// 7.09 «В Испании на следующий день наличных сняли вдвое больше обычного, и покупки по картам тоже подросли.» — hands counting banknotes
// (Pixabay 172893, notes out of focus). Kicker from frame 0; «×2» on «вдвое» (559.88); tag on «покупки» (561.66).
const Cash: React.FC = () => {
  const t = T("7.09");
  return (
    <IoGrade look="day" id="g709" top={<>
      <Darken side="left" a={0.72} />
      <Kicker text="ИСПАНИЯ, НА СЛЕДУЮЩИЙ ДЕНЬ" x={140} y={250} at={-12} size={54} color={IO.cash} />
      <BigNumber n="×2" x={140} y={350} at={t(559.8)} size={220} label="снятие наличных на следующий день, Испания, 29.04.2025" labelSize={42} labelWidth={1200} />
      <Tag text="ПОКУПКИ ПО КАРТАМ ТОЖЕ ПОДРОСЛИ" x={140} y={950} at={t(561.6)} size={46} dot={IO.works} />
    </>}>
      <Footage src="io/c7_cash.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-24, 0]]} vignette={0} filter="blur(3px)" />
    </IoGrade>
  );
};

// 7.10 «Пропадёт то, что нельзя перенести: рейс, поездка, свежие продукты.» — 2D: caption from frame 0; three chips on the three words (566.92,
// 567.78, 568.70), each struck.
const Lost: React.FC = () => {
  const t = T("7.10"); const a = [t(566.85), t(567.7), t(568.6)];
  return (
    <IoGrade look="ui" id="g710">
      <IoBg glow={[50, 50]} />
      <Caption text="ПРОПАДЁТ ТО, ЧТО НЕЛЬЗЯ ПЕРЕНЕСТИ" x={140} y={120} at={-12} size={84} width={1300} hl="НЕЛЬЗЯ ПЕРЕНЕСТИ" hlColor={IO.off} />
      <XRow y={580} at={[-10, -6, -2]} names={["plane", "ticket", "bread"]} labels={["РЕЙС", "ПОЕЗДКА", "СВЕЖИЕ ПРОДУКТЫ"]} gap={500} size={150}
        colors={[IO.net, IO.net, IO.cash]} gone={a.map((x) => x + 4)} labelSize={44} />
    </IoGrade>
  );
};

// 7.11 «И сильнее всех потеряют те, кто зарабатывает каждый день. Как тот курьер из семи утра.» — the c2 courier again: the same cyclist from
// behind (Pixabay 186364, other trim than c2 2.04: 3.5–10.0 s vs 12–15.8 s). Kicker from frame 0; tag on «зарабатывает» (572.26); caption on «Как» (574.12).
const Courier: React.FC = () => {
  const t = T("7.11");
  return (
    <IoGrade look="day" id="g711" top={<>
      <Darken side="bottom" a={0.75} />
      <Darken side="left" a={0.6} />
      <Kicker text="СИЛЬНЕЕ ВСЕХ ПОТЕРЯЮТ" x={140} y={120} at={-12} size={58} color={IO.off} />
      <Tag text="ТЕ, КТО ЗАРАБАТЫВАЕТ КАЖДЫЙ ДЕНЬ" x={140} y={250} at={t(572.2)} size={48} dot={IO.cash} />
      <Caption text="КАК ТОТ КУРЬЕР ИЗ 07:00" x={140} y={830} at={t(574.05)} size={96} width={1650} hl="КУРЬЕР ИЗ 07:00" hlColor={IO.cash} />
    </>}>
      <Footage src="io/c7_courier.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 7.12 «Его смену никто не перенесёт.» — 2D: the courier chip with «07:00» from frame 0; caption on «Его» (576.50); the chip is struck on
// «никто» (577.36); holds through the voice gap → П2 flash into the 24:00 card.
const Shift: React.FC = () => {
  const t = T("7.12");
  return (
    <IoGrade look="ui" id="g712">
      <IoBg glow={[50, 45]} />
      <Push len={141}>
        <XChip name="courier" label="СМЕНА С 07:00" x={960} y={430} at={-8} size={200} color={IO.cash} gone={t(577.3)} labelSize={52} />
        <Caption text="ЕГО СМЕНУ НИКТО НЕ ПЕРЕНЕСЁТ" x={960} y={820} at={t(576.45)} size={92} width={1700} anchor="center" hl="НИКТО" hlColor={IO.off} />
      </Push>
    </IoGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, dusk: Dusk, estimate: Estimate, pct: Pct, old: Old, ceiling: Ceiling, gdp: Gdp, city: City, postpone: Postpone, cash: Cash, lost: Lost,
  courier: Courier, shift: Shift,
};
