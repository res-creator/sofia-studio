// Chapter 5 «КОСТЫЛЬ» scenes. Event frames come from words.json via w(shot, film_s) = round(s × 30) − FILM_FROM − shot.from.
// Real shots carry graphics inside (Darken multiply layer first, never a CSS filter on <Footage>); 2D shots never follow each other.
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { AsGrade, ScreenBg } from "../../../lib/as/Grade";
import { ChatWindow } from "../../../lib/as/Chat";
import { Bars, Stamp } from "../../../lib/as/Money";
import { AsChapterCard, BigNumber, Caption, CitationCard, Counter, Kicker, Tag } from "../../../lib/as/Type";
import { AS, clamp } from "../../../lib/as/theme";
import { BrainNet, Crutch, Darken, EegWaves, LoopArrows, PeopleRow } from "../../../lib/as/b/Bits";
import { FILM_FROM, SHOTS } from "../timeline";

const w = (name: string, s: number) => Math.round(s * 30) - FILM_FROM - SHOTS.find((x) => x.name === name)!.from;
const GREY = "#8A98A5";

// 5.01 card over the chapter's own world: the test bars, blurred.
const Card: React.FC = () => (
  <AsChapterCard number="5" title="Костыль" bg={<>
    <ScreenBg glow={[50, 60]} />
    <Bars x={600} y={290} at={-40} max={160} h={500} bw={260} gap={200}
      items={[{ label: "", v: 83, text: "", color: AS.bad, at: -40 }, { label: "", v: 100, text: "", color: GREY, at: -40 }]} />
  </>} />
);

// 5.02 «В России нейросети в учёбе уже обычное дело.» — lecture seats from behind (no faces).
const Lecture: React.FC = () => (
  <AsGrade look="campus" id="g502" top={<>
    <Kicker text="РОССИЯ" x={140} y={140} at={-10} size={64} color={AS.token} />
    <Caption text="НЕЙРОСЕТЬ В УЧЁБЕ: ОБЫЧНОЕ ДЕЛО" x={140} y={820} at={w("lecture", 362.9)} size={80} width={1640} hl="ОБЫЧНОЕ ДЕЛО" />
  </>}>
    <Footage src="as/c5_lecture.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}><Darken side="bottom" a={0.7} /></Footage>
  </AsGrade>
);

// 5.03 «Экономисты петербургской Высшей школы экономики опросили больше пятисот студентов из разных городов.» — typing + citation card.
const Survey: React.FC = () => (
  <AsGrade look="night" id="g503" top={<>
    <Kicker text="ОПРОС" x={140} y={140} at={-10} size={64} />
    <CitationCard x={960} y={190} at={w("survey", 364.7)} kicker="ОПРОС" big="НИУ ВШЭ, Санкт-Петербург"
      lines={["больше 500 студентов", "из разных городов", "опубликовано в январе 2026"]} w={820} />
  </>}>
    <Footage src="as/c5_survey.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}><Darken side="right" a={0.6} /></Footage>
  </AsGrade>
);

// 5.04 «Почти девять из десяти пишут с нейросетью работы или ответы на экзаменах.» — 10 pictograms, 9 light teal; ≈ 89 %.
const Nine: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="g504" top={<>
      <Kicker text="ОПРОС ВШЭ" x={960} y={110} at={-10} size={60} anchor="center" />
    </>}>
      <ScreenBg glow={[50, 45]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 151], [1, 1.04], clamp)})` }}>
        <PeopleRow x={285} y={500} lit={9} at={-12} litAt={w("nine", 371.1)} stagger={3} h={230} gap={150} />
        <BigNumber n="≈ 89 %" x={960} y={590} at={w("nine", 371.9)} size={150} anchor="center" labelSize={46} labelWidth={1600}
          label="пишут с нейросетью работы или ответы на экзаменах" />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 5.05 «Опрос не по всей стране, но картина ясная.» — hands typing.
const NotAll: React.FC = () => (
  <AsGrade look="campus" id="g505" top={<>
    <Tag text="ОПРОС НЕ ПО ВСЕЙ СТРАНЕ" x={140} y={200} at={-10} size={56} dot={AS.burn} />
    <Caption text="НО КАРТИНА ЯСНАЯ" x={140} y={830} at={w("notAll", 377.62)} size={84} width={1400} hl="ЯСНАЯ" />
  </>}>
    <Footage src="as/c5_typing.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken side="bottom" a={0.65} /></Footage>
  </AsGrade>
);

// 5.06 «Учит ли это чему-нибудь? Вот обещанный эксперимент.» — a hand at a whiteboard.
const Board: React.FC = () => (
  <AsGrade look="campus" id="g506" top={<>
    <Caption text="УЧИТ ЛИ ЭТО ЧЕМУ-НИБУДЬ?" x={140} y={180} at={-10} size={88} width={1500} hl="УЧИТ" />
    <Kicker text="ОБЕЩАННЫЙ ЭКСПЕРИМЕНТ" x={140} y={860} at={w("board", 381.6)} size={64} color={AS.token} />
  </>}>
    <Footage src="as/c5_board.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}><Darken a={0.5} /></Footage>
  </AsGrade>
);

// 5.07 «В Турции почти тысяче старшеклассников на уроках математики дали чат-бота.» — whiteboard (other trim) + citation card.
const Turkey: React.FC = () => (
  <AsGrade look="campus" id="g507" top={<>
    <Tag text="ТУРЦИЯ" x={140} y={180} at={w("turkey", 383.2)} size={60} dot={AS.token} />
    <CitationCard x={960} y={170} at={w("turkey", 384.2)} kicker="ЭКСПЕРИМЕНТ" big="≈ 1 000 старшеклассников"
      lines={["уроки математики", "Bastani и др., PNAS, 2025"]} w={820} />
    <Caption text="ДАЛИ ЧАТ-БОТА" x={140} y={840} at={w("turkey", 387.2)} size={84} width={900} hl="ЧАТ-БОТА" />
  </>}>
    <Footage src="as/c5_board2.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [30, 0]]} vignette={0}><Darken a={0.55} /></Footage>
  </AsGrade>
);

// 5.08 SP11 «Одним обычного, который сразу выдаёт ответ. Другим настроенного как репетитор: он подсказывает, но решение не говорит.»
// — two of OUR chat windows over a student's desk: left answers at once, right only hints.
const TwoBots: React.FC = () => (
  <AsGrade look="night" id="g508" top={<>
    <ChatWindow x={110} y={150} w={810} h={640} at={-12} size={42} title="обычный бот"
      msgs={[{ who: "me", text: "реши: 3x + 4 = 40", at: -12, type: 0 }, { who: "bot", text: "Ответ: x = 12", at: w("twoBots", 390.6), type: 10 }]} />
    <ChatWindow x={1000} y={150} w={810} h={640} at={w("twoBots", 391.7)} size={42} title="бот-репетитор"
      msgs={[{ who: "me", text: "реши: 3x + 4 = 40", at: w("twoBots", 391.7) + 4, type: 0 },
        { who: "bot", text: "Подсказка: что будет, если вычесть 4?", at: w("twoBots", 394.3), type: 22 },
        { who: "bot", text: "Дальше реши сам", at: w("twoBots", 396.0), type: 10 }]} />
    <Kicker text="СРАЗУ ОТВЕТ" x={515} y={850} at={w("twoBots", 390.7)} size={60} anchor="center" color={AS.burn} />
    <Kicker text="ТОЛЬКО ПОДСКАЗКИ" x={1405} y={850} at={w("twoBots", 394.3)} size={60} anchor="center" color={AS.token} />
  </>}>
    <Footage src="as/c5_bots.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-24, 0]]} vignette={0}><Darken a={0.62} /></Footage>
  </AsGrade>
);

// 5.09 «На тренировках с обычным ботом школьники решали на 48 % лучше группы без бота.» — bars (vs the no-bot group).
const Bars48: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="g509" top={<>
      <Kicker text="ТРЕНИРОВКИ" x={960} y={110} at={-10} size={64} anchor="center" />
      <Tag text="PNAS, 2025 · сравнение с группой без бота" x={960} y={955} at={10} size={40} anchor="center" dot={AS.token} />
    </>}>
      <ScreenBg glow={[50, 60]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 183], [1, 1.04], clamp)})` }}>
        <Bars x={600} y={300} at={-10} max={170} h={460} bw={260} gap={200}
          items={[{ label: "С ОБЫЧНЫМ БОТОМ", v: 148, text: "+48 %", color: AS.token, at: w("bars48", 400.4) }, { label: "БЕЗ БОТА", v: 100, text: "", color: GREY, at: -10 }]} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 5.10 «Потом бота забрали и дали контрольную.» — hands writing a test.
const TestPaper: React.FC = () => (
  <AsGrade look="paper" id="g510" top={<>
    <Kicker text="БОТА ЗАБРАЛИ" x={140} y={140} at={-10} size={64} color={AS.burn} />
    <Caption text="КОНТРОЛЬНАЯ" x={140} y={840} at={w("testPaper", 405.1)} size={88} width={1200} />
  </>}>
    <Footage src="as/c5_testpap.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken side="left" a={0.6} /></Footage>
  </AsGrade>
);

// 5.11 «Эта группа написала на 17 % хуже тех, у кого бота не было вовсе.» — the bot bar sinks below «без бота», crimson: +48 % → −17 %.
const Sink: React.FC = () => {
  const f = useCurrentFrame();
  const s = w("sink", 407.5);
  const v = interpolate(f, [s, s + 26], [148, 83], clamp);
  return (
    <AsGrade look="screen" id="g511" top={<>
      <Kicker text="КОНТРОЛЬНАЯ БЕЗ БОТА" x={960} y={110} at={-10} size={64} anchor="center" />
      <Caption text="ХУЖЕ, ЧЕМ ВООБЩЕ БЕЗ БОТА" x={960} y={890} at={w("sink", 409.2)} size={72} width={1700} anchor="center" hl="ХУЖЕ" hlColor={AS.bad} />
    </>}>
      <ScreenBg glow={[50, 60]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 151], [1.02, 1.05], clamp)})` }}>
        <Bars x={600} y={300} at={-10} max={170} h={460} bw={260} gap={200} base={100}
          items={[{ label: "С ОБЫЧНЫМ БОТОМ", v, text: f > s + 14 ? "−17 %" : "+48 %", color: f > s + 10 ? AS.bad : AS.token, at: -30 },
            { label: "БЕЗ БОТА", v: 100, text: "", color: GREY, at: -30 }]} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 5.12 «Учёные назвали это костылём: пока он есть, вы идёте быстро.» — a knee in pain (no face) + our drawn crutch + stamp.
const CrutchShot: React.FC = () => (
  <AsGrade look="campus" id="g512" top={<>
    <Crutch x={1560} y={930} h={600} at={w("crutch", 412.0)} />
    <Stamp text="КОСТЫЛЬ" x={560} y={250} at={w("crutch", 412.9)} size={120} color={AS.burn} />
    <Caption text="ПОКА ОН ЕСТЬ, ВЫ ИДЁТЕ БЫСТРО" x={140} y={800} at={w("crutch", 413.8)} size={76} width={1200} hl="БЫСТРО" />
  </>}>
    <Footage src="as/c5_knee.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}><Darken side="left" a={0.62} /></Footage>
  </AsGrade>
);

// 5.13 «Убрали, и оказалось, что ходить вы не научились.» — feet stepping in the dark; the crutch tips over.
const Walk: React.FC = () => (
  <AsGrade look="night" id="g513" top={<>
    <Crutch x={1500} y={900} h={560} at={-30} fallAt={w("walk", 416.4)} dir={-1} />
    <Caption text="ХОДИТЬ ВЫ НЕ НАУЧИЛИСЬ" x={960} y={150} at={w("walk", 418.0)} size={88} width={1700} anchor="center" hl="НЕ НАУЧИЛИСЬ" hlColor={AS.bad} />
  </>}>
    <Footage src="as/c5_walk.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

// 5.14 «А группа с ботом-репетитором на тренировках решала больше чем вдвое лучше, но на контрольной написала так же, как без бота.»
// — tutor bar grows to +127 %, then on «контрольной» falls back to the no-bot line: 0.
const Tutor: React.FC = () => {
  const f = useCurrentFrame();
  const g = w("tutor", 422.0), s = w("tutor", 426.5);
  const v = interpolate(f, [s, s + 24], [227, 100], clamp);
  const ctl = f >= w("tutor", 425.3);
  return (
    <AsGrade look="screen" id="g514" top={<>
      <Kicker text="БОТ-РЕПЕТИТОР" x={960} y={100} at={-10} size={64} anchor="center" color={AS.token} />
      <Kicker text="ТРЕНИРОВКИ" x={110} y={430} at={-10} size={56} out={w("tutor", 425.3) - 8} />
      <Kicker text="КОНТРОЛЬНАЯ" x={110} y={430} at={w("tutor", 425.3)} size={56} color={AS.rub} />
      <Caption text="ТАК ЖЕ, КАК БЕЗ БОТА" x={960} y={900} at={w("tutor", 426.6)} size={72} width={1700} anchor="center" />
    </>}>
      <ScreenBg glow={[50, 60]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 234], [1, 1.04], clamp)})` }}>
        <Bars x={760} y={300} at={-10} max={250} h={440} bw={260} gap={200} base={100}
          items={[{ label: "С РЕПЕТИТОРОМ", v: ctl ? v : 227, text: f > s + 12 ? "0" : "+127 %", color: AS.token, at: g },
            { label: "БЕЗ БОТА", v: 100, text: "", color: GREY, at: -10 }]} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 5.15 «Не навредил, но и чуда не случилось.» — a student at a laptop, far, daylight.
const NoMiracle: React.FC = () => (
  <AsGrade look="campus" id="g515" top={<>
    <Caption text="НИ ВРЕДА, НИ ЧУДА" x={140} y={830} at={-10} size={88} width={1400} hl="НИ ЧУДА" />
  </>}>
    <Footage src="as/c5_homework.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken side="bottom" a={0.65} /></Footage>
  </AsGrade>
);

// 5.16 «Ещё один опыт, в Массачусетском технологическом институте.» — hands typing an essay + citation card.
const Mit: React.FC = () => (
  <AsGrade look="night" id="g516" top={<>
    <Kicker text="ЕЩЁ ОДИН ОПЫТ" x={140} y={140} at={-10} size={64} />
    <CitationCard x={960} y={200} at={w("mit", 431.9)} kicker="ЭКСПЕРИМЕНТ" big="MIT, США" lines={["эссе с нейросетью и без", "препринт, июнь 2025"]} w={800} />
  </>}>
    <Footage src="as/c5_mit.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}><Darken side="right" a={0.6} /></Footage>
  </AsGrade>
);

// 5.17 «Люди писали эссе с нейросетью и без, а им записывали работу мозга.» — typing (other trim) + our own EEG lines.
const Eeg: React.FC = () => (
  <AsGrade look="night" id="g517" top={<>
    <Kicker text="С НЕЙРОСЕТЬЮ И БЕЗ" x={140} y={110} at={w("eeg", 436.4)} size={60} color={AS.token} />
    <EegWaves x={160} y={220} w={1600} at={-10} amp={[[0, 0.8], [60, 1.2], [162, 1]]} />
    <Caption text="ЗАПИСЫВАЛИ РАБОТУ МОЗГА" x={140} y={830} at={w("eeg", 438.6)} size={84} width={1600} hl="МОЗГА" />
  </>}>
    <Footage src="as/c5_eeg.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [24, 0]]} vignette={0}><Darken a={0.55} /></Footage>
  </AsGrade>
);

// 5.18 «У тех, кто писал с ботом, связи в мозге были слабее всех, многие не могли процитировать собственный текст.» — 2D network thins out.
const Links: React.FC = () => {
  const f = useCurrentFrame();
  const q = w("links", 444.6);
  return (
    <AsGrade look="screen" id="g518" top={<>
      <Kicker text="ПИСАЛИ С БОТОМ" x={140} y={110} at={-10} size={60} color={AS.token} />
      <Caption text="СВЯЗИ СЛАБЕЕ ВСЕХ" x={960} y={830} at={w("links", 443.4)} size={84} width={1700} anchor="center" hl="СЛАБЕЕ" hlColor={AS.bad} out={q - 8} />
      <Caption text="НЕ МОГЛИ ПРОЦИТИРОВАТЬ СВОЙ ТЕКСТ" x={960} y={830} at={q} size={76} width={1760} anchor="center" hl="СВОЙ ТЕКСТ" />
    </>}>
      <ScreenBg glow={[50, 45]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 209], [1.04, 1])})` }}>
        <BrainNet cx={960} cy={460} at={-14} thinAt={w("links", 442.5)} keep={0.22} rx={620} ry={250} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 5.19 «Правда, участников всего пятьдесят четыре, и рецензию статья не прошла.» — someone reading papers + 54 + stamp.
const Caveat: React.FC = () => (
  <AsGrade look="paper" id="g519" top={<>
    <Kicker text="ПРАВДА" x={140} y={140} at={-10} size={64} color={AS.rub} />
    <Counter to={54} a={w("caveat", 449.1)} b={w("caveat", 449.1) + 12} x={140} y={300} size={180} label="участников, препринт" labelSize={48} />
    <Stamp text="БЕЗ РЕЦЕНЗИИ" x={1340} y={700} at={w("caveat", 450.6)} size={92} color={AS.burn} />
  </>}>
    <Footage src="as/c5_reader.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken side="left" a={0.65} /></Footage>
  </AsGrade>
);

// 5.20 «Похожего опасаются и исследователи в Китае. Они называют это пустым обучением.» — a reader in a library, far.
const China: React.FC = () => (
  <AsGrade look="campus" id="g520" top={<>
    <Kicker text="ИССЛЕДОВАТЕЛИ В КИТАЕ" x={140} y={140} at={w("china", 453.9)} size={64} />
    <OutlineText text="ПУСТОЕ ОБУЧЕНИЕ" size={150} x={960} y={840} width={1760} start={w("china", 456.8)} dur={10} stroke={6} glow={1} color={AS.token} />
  </>}>
    <Footage src="as/c5_china.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}><Darken side="bottom" a={0.7} /></Footage>
  </AsGrade>
);

// 5.21 SP11b «Задание пишет нейросеть, ответ пишет нейросеть, а не учится никто.» — two of our chat windows feed each other in a loop
// over an empty desk; → П2 flash into ch.6.
const Loop: React.FC = () => (
  <AsGrade look="night" id="g521" top={<>
    <Kicker text="ЗАДАНИЕ" x={500} y={110} at={-10} size={60} anchor="center" />
    <Kicker text="ОТВЕТ" x={1420} y={110} at={w("loop", 460.4)} size={60} anchor="center" />
    <ChatWindow x={110} y={200} w={780} h={480} at={-12} size={40} msgs={[{ who: "bot", text: "Задание: эссе на 5 страниц", at: w("loop", 459.0), type: 14 }]} />
    <ChatWindow x={1030} y={200} w={780} h={480} at={w("loop", 460.4)} size={40} msgs={[{ who: "bot", text: "Ответ: эссе готово", at: w("loop", 460.6), type: 12 }]} />
    <LoopArrows cx={960} cy={440} rx={110} ry={90} at={w("loop", 461.2)} />
    <Caption text="А НЕ УЧИТСЯ НИКТО" x={960} y={810} at={w("loop", 462.1)} size={96} width={1700} anchor="center" hl="НИКТО" hlColor={AS.bad} />
  </>}>
    <Footage src="as/c5_desk.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}><Darken a={0.6} /></Footage>
  </AsGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, lecture: Lecture, survey: Survey, nine: Nine, notAll: NotAll, board: Board, turkey: Turkey, twoBots: TwoBots, bars48: Bars48,
  testPaper: TestPaper, sink: Sink, crutch: CrutchShot, walk: Walk, tutor: Tutor, noMiracle: NoMiracle, mit: Mit, eeg: Eeg, links: Links,
  caveat: Caveat, china: China, loop: Loop,
};
