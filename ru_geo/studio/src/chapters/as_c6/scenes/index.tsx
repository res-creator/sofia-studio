// Chapter 6 «РЕПЕТИТОР» scenes. Event frames from words.json via w(shot, film_s). Caveats stay on screen: Harvard = vs an ACTIVE-learning
// class (not a lecture), 2 lessons; Nigeria = the World Bank's own estimate, working paper, total gain (English + AI + digital skills).
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { AsGrade, ScreenBg } from "../../../lib/as/Grade";
import { ChatWindow } from "../../../lib/as/Chat";
import { Bars, Stamp } from "../../../lib/as/Money";
import { AsChapterCard, BigNumber, Caption, CitationCard, Kicker, Tag } from "../../../lib/as/Type";
import { AS, clamp } from "../../../lib/as/theme";
import { Darken, WeekStrip } from "../../../lib/as/b/Bits";
import { FILM_FROM, SHOTS } from "../timeline";

const w = (name: string, s: number) => Math.round(s * 30) - FILM_FROM - SHOTS.find((x) => x.name === name)!.from;
const GREY = "#8A98A5";

// 6.01 card over the chapter's own world: the tutor chat, blurred.
const Card: React.FC = () => (
  <AsChapterCard number="6" title="Репетитор" bg={<>
    <ScreenBg glow={[60, 45]} />
    <ChatWindow x={980} y={200} w={800} h={620} at={-40} size={42} title="репетитор"
      msgs={[{ who: "me", text: "как решить?", at: -40, type: 0 }, { who: "bot", text: "Шаг 1: что известно?", at: -40, type: 0 }, { who: "bot", text: "Шаг 2: какая формула?", at: -40, type: 0 }]} />
  </>} />
);

// 6.02 «Но бывает и по-другому.» — a student at a laptop in a sunny room (far, side; 2nd trim of c5_homework).
const Library: React.FC = () => (
  <AsGrade look="campus" id="g602" top={<>
    <Caption text="НО БЫВАЕТ И ПО-ДРУГОМУ" x={140} y={830} at={-10} size={88} width={1600} hl="ПО-ДРУГОМУ" hlColor={AS.good} />
  </>}>
    <Footage src="as/c6_library.mp4" scale={[1.04, 1.1]} vignette={0}><Darken side="bottom" a={0.6} /></Footage>
  </AsGrade>
);

// 6.03 «В Гарварде первокурсникам на физике дали репетитора-нейросеть, которого настроили сами преподаватели.» — chalkboard + card.
const Harvard: React.FC = () => (
  <AsGrade look="paper" id="g603" top={<>
    <Tag text="ФИЗИКА, ПЕРВЫЙ КУРС" x={140} y={900} at={w("harvard", 469.9)} size={52} dot={AS.token} />
    <CitationCard x={900} y={170} at={w("harvard", 468.4)} kicker="ЭКСПЕРИМЕНТ" big="Гарвард, физика"
      lines={["Kestin и др.,", "Scientific Reports, 2025", "репетитора настроили", "преподаватели"]} w={860} />
  </>}>
    <Footage src="as/c6_board.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}><Darken side="right" a={0.55} /></Footage>
  </AsGrade>
);

// 6.04 «Он вёл по шагам и не выдавал ответ.» — a student at a desk (side, far) + our tutor chat: steps, no answer.
const Steps: React.FC = () => (
  <AsGrade look="night" id="g604" top={<>
    <Kicker text="ПО ШАГАМ" x={140} y={160} at={-10} size={72} color={AS.token} />
    <ChatWindow x={980} y={140} w={820} h={700} at={-12} size={40} title="репетитор"
      msgs={[{ who: "me", text: "как найти ускорение?", at: -12, type: 0 }, { who: "bot", text: "Шаг 1: что известно?", at: 2, type: 8 },
        { who: "bot", text: "Шаг 2: какая формула?", at: 24, type: 8 }, { who: "bot", text: "Шаг 3: попробуй сам", at: 46, type: 8 }]} />
    <Stamp text="БЕЗ ОТВЕТА" x={480} y={640} at={w("steps", 475.9)} size={92} color={AS.burn} />
  </>}>
    <Footage src="as/c6_steps.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken a={0.55} /></Footage>
  </AsGrade>
);

// 6.05 «С ним студенты усвоили больше чем вдвое против живого занятия, причём хорошего, где учили активно, а не просто читали лекцию.
// И быстрее.» — bars: with the tutor × 2,3 vs an ACTIVE-learning class; tag «не лекция»; clock chip «и быстрее».
const X23: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="g605" top={<>
      <Kicker text="УСВОИЛИ ЗА ЗАНЯТИЕ" x={960} y={100} at={-10} size={64} anchor="center" />
      <Tag text="живое занятие: учили активно, не лекция" x={960} y={960} at={w("x23", 482.5)} size={42} anchor="center" dot={AS.rub} />
      <Tag text="И БЫСТРЕЕ" x={1780} y={250} at={w("x23", 485.5)} size={56} anchor="right" dot={AS.good} />
    </>}>
      <ScreenBg glow={[50, 60]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 285], [1, 1.05], clamp)})` }}>
        <Bars x={600} y={230} at={-10} max={260} h={500} bw={260} gap={200}
          items={[{ label: "С РЕПЕТИТОРОМ", v: 233, text: "× 2,3", color: AS.token, at: w("x23", 479.0) },
            { label: "АКТИВНОЕ ЗАНЯТИЕ", v: 100, text: "", color: GREY, at: -10 }]} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 6.06 «Правда, это гарвардские студенты, и проверяли всего два занятия.» — lecture seats from behind (generic, not labelled) + caveat card.
const Caveat: React.FC = () => (
  <AsGrade look="campus" id="g606" top={<>
    <CitationCard x={960} y={220} at={w("caveat", 487.3)} kicker="ОГОВОРКИ" lines={["только студенты Гарварда", "проверили всего 2 занятия"]} w={820} rot={-1.5} />
    <Caption text="ВСЕГО 2 ЗАНЯТИЯ" x={140} y={840} at={w("caveat", 489.7)} size={84} width={1100} hl="2 ЗАНЯТИЯ" hlColor={AS.rub} />
  </>}>
    <Footage src="as/c6_lecture.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [24, 0]]} vignette={0}><Darken a={0.5} /></Footage>
  </AsGrade>
);

// 6.07 «В Нигерии школьникам дали нейросеть на шесть недель на занятиях по-английскому после уроков вместе с учителем.» — two people at a
// laptop, hands only (no Nigerian classroom footage without faces was found: hands stand in, the place is on the tag).
const Nigeria: React.FC = () => (
  <AsGrade look="paper" id="g607" top={<>
    <Tag text="НИГЕРИЯ, 2024" x={140} y={180} at={w("nigeria", 491.7)} size={60} dot={AS.good} />
    <Tag text="6 НЕДЕЛЬ ПОСЛЕ УРОКОВ" x={140} y={290} at={w("nigeria", 493.8)} size={50} dot={AS.token} />
    <Caption text="ВМЕСТЕ С УЧИТЕЛЕМ" x={140} y={830} at={w("nigeria", 496.7)} size={88} width={1400} hl="С УЧИТЕЛЕМ" hlColor={AS.good} />
  </>}>
    <Footage src="as/c6_nigeria.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}><Darken side="left" a={0.6} /></Footage>
  </AsGrade>
);

// 6.08 «По оценке самого Всемирного банка, который вёл программу, они продвинулись примерно как за полтора-два года обычной учёбы,»
// — 6 week cells light, then a strip of 104 weeks fills (78 = 1,5 года … 104 = 2 года); «6 недель ≈ 1,5–2 года».
const Calendar: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="g608" top={<>
      <Kicker text="ОЦЕНКА САМОГО ВСЕМИРНОГО БАНКА" x={960} y={100} at={-10} size={60} anchor="center" />
    </>}>
      <ScreenBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 229], [1, 1.04], clamp)})` }}>
        <WeekStrip x={175} y={250} at={-10} weeksAt={2} longAt={w("calendar", 503.3)} longDur={36} />
        <BigNumber n="6 недель ≈ 1,5–2 года" x={960} y={680} at={w("calendar", 504.0)} size={110} anchor="center" labelSize={44} labelWidth={1600}
          label="обычной учёбы: общий прирост, Нигерия, 2024" />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 6.09 «если сложить английский, работу с нейросетью и цифровые навыки.» — laptop from above, three chips add up.
const Sum: React.FC = () => (
  <AsGrade look="night" id="g609" top={<>
    <Kicker text="ЕСЛИ СЛОЖИТЬ" x={140} y={140} at={-10} size={64} color={AS.rub} />
    <Tag text="АНГЛИЙСКИЙ" x={140} y={300} at={w("sum", 506.5)} size={56} dot={AS.good} />
    <Tag text="+ РАБОТА С НЕЙРОСЕТЬЮ" x={140} y={410} at={w("sum", 507.3)} size={56} dot={AS.token} />
    <Tag text="+ ЦИФРОВЫЕ НАВЫКИ" x={140} y={520} at={w("sum", 508.7)} size={56} dot={AS.rub} />
  </>}>
    <Footage src="as/c6_topdown.mp4" scale={[1.04, 1.1]} pan={[[40, 0], [80, 0]]} vignette={0}><Darken side="left" a={0.7} /></Footage>
  </AsGrade>
);

// 6.10 «Но это пока рабочий доклад, без рецензии.» — crumpled paper (2nd trim of c7_paper) + card + stamp.
const Report: React.FC = () => (
  <AsGrade look="paper" id="g610" top={<>
    <CitationCard x={960} y={200} at={2} kicker="ВСЕМИРНЫЙ БАНК" big="рабочий доклад" lines={["De Simone и др., 2025"]} w={800} />
    <Stamp text="БЕЗ РЕЦЕНЗИИ" x={540} y={720} at={w("report", 511.5)} size={96} color={AS.burn} />
  </>}>
    <Footage src="as/c6_reader2.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken a={0.45} /></Footage>
  </AsGrade>
);

// 6.11 «Разница в одном. Там, где нейросеть помогла, её заранее настроили учителя и задали правила.» — our chat + the teacher's rules card.
const Rules: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="g611" top={<>
      <Kicker text="РАЗНИЦА В ОДНОМ" x={960} y={100} at={-10} size={64} anchor="center" color={AS.good} />
    </>}>
      <ScreenBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 201], [1, 1.04], clamp)})` }}>
        <ChatWindow x={980} y={220} w={800} h={600} at={-12} size={40}
          msgs={[{ who: "me", text: "реши за меня", at: w("rules", 514.8), type: 0 }, { who: "bot", text: "Давай по шагам. Что известно?", at: w("rules", 515.6), type: 16 }]} />
        <CitationCard x={140} y={250} at={w("rules", 516.6)} kicker="ПРАВИЛА УЧИТЕЛЯ" lines={["не давать готовый ответ", "вести по шагам", "учитель рядом"]} w={760} rot={-2} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 6.12 «Нейросеть похожа на калькулятор: если вы знаете математику, она вас ускоряет.» — calculator keys macro.
// Editor pass (Dec 1 2026): was a hand writing in a notebook (legible Latin handwriting, and no calculator on «калькулятор»);
// now the calculator is on screen for the whole sentence (c6_keys, slowed to 0.85 so the 4.7 s clip covers 5.2 s).
const Calc: React.FC = () => (
  <AsGrade look="night" id="g612" top={<>
    <Kicker text="КАК КАЛЬКУЛЯТОР" x={140} y={140} at={w("calc", 520.9)} size={68} color={AS.token} />
    <Caption text="ЗНАЕТЕ МАТЕМАТИКУ: ОНА УСКОРЯЕТ" x={140} y={830} at={w("calc", 522.3)} size={72} width={1760} hl="УСКОРЯЕТ" hlColor={AS.good} />
  </>}>
    <Footage src="as/c6_keys.mp4" rate={0.85} scale={[1.04, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0}><Darken side="bottom" a={0.5} /></Footage>
  </AsGrade>
);

// 6.13 «Если нет, она решает за вас.» — our chat again (callback to 6.11): «реши за меня» → the bot hands over the finished answer → П2 flash.
const Blank: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="g613" top={<>
      <Caption text="ЕСЛИ НЕТ, ОНА РЕШАЕТ ЗА ВАС" x={960} y={140} at={w("blank", 525.1)} size={80} width={1760} anchor="center" hl="РЕШАЕТ ЗА ВАС" hlColor={AS.bad} />
    </>}>
      <ScreenBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 139], [1, 1.05], clamp)})` }}>
        <ChatWindow x={560} y={330} w={800} h={440} at={-8} size={44}
          msgs={[{ who: "me", text: "реши за меня", at: w("blank", 525.2), type: 0 }, { who: "bot", text: "Ответ: x = 12", at: w("blank", 526.2), type: 10 }]} />
      </AbsoluteFill>
    </AsGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, library: Library, harvard: Harvard, steps: Steps, x23: X23, caveat: Caveat, nigeria: Nigeria, calendar: Calendar, sum: Sum,
  report: Report, rules: Rules, calc: Calc, blank: Blank,
};
