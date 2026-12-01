import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { OutlineText } from "../../../lib/OutlineText";
import { AsGrade } from "../../../lib/as/Grade";
import { Depth25 } from "../../../lib/as/Depth25";
import { ChatWindow, Notice } from "../../../lib/as/Chat";
import { TokenMeter } from "../../../lib/as/Meter";
import { Bars, PriceTag, Stamp } from "../../../lib/as/Money";
import { Caption, Counter, Kicker, Tag } from "../../../lib/as/Type";
import { AS, clamp } from "../../../lib/as/theme";

/** Multiply layer to darken footage under graphics (NOT a CSS filter on <Footage>: that would also hit the graphics inside it). */
const Darken: React.FC<{ a?: number; side?: "left" | "right" | "all" }> = ({ a = 0.6, side = "all" }) => (
  <AbsoluteFill style={{ background: side === "all" ? `rgba(4,10,16,${a})` : `linear-gradient(${side === "right" ? 270 : 90}deg, rgba(4,10,16,${a}) 0%, rgba(4,10,16,${a * 0.6}) 40%, rgba(0,0,0,0) 70%)` }} />
);

// 0.01 «Представьте: понедельник, восемь утра. На ваш студенческий аккаунт приходит начисление.» — someone in bed reaches for the phone
// (real; face only in passing, never named). «ПОНЕДЕЛЬНИК 08:00» in outline on «понедельник»; our own notification card drops in on
// «приходит начисление» (no real OS/app UI, no brand).
export const Wake: React.FC = () => (
  <AsGrade look="campus" id="g01" top={<>
    <Darken side="left" a={0.55} />
    <OutlineText text="ПН · 08:00" size={170} x={560} y={250} width={1000} start={52} dur={10} stroke={6} glow={1} />
    <Notice x={140} y={640} at={162} title="НАЧИСЛЕНИЕ" body="студенческий аккаунт" time="08:00" w={860} />
  </>}>
    <Footage src="as/c0_wake.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </AsGrade>
);

// 0.03 «Если платить за них самому, на дорогой модели это больше ста тысяч рублей. В неделю.» — hands on a keyboard (real, no logo);
// a ruble price tag swings in on «больше ста тысяч рублей», a stamp В НЕДЕЛЮ on «в неделю».
export const Price: React.FC = () => (
  <AsGrade look="night" id="g03" top={<>
    <Kicker text="НА ДОРОГОЙ МОДЕЛИ" x={140} y={140} at={58} size={60} color={AS.rub} />
    <PriceTag x={960} y={300} at={98} price="> 100 000 ₽" w={880} size={104} label="если платить самому" />
    <Stamp text="В НЕДЕЛЮ" x={1400} y={700} at={136} size={96} color={AS.burn} />
  </>}>
    <Footage src="as/c0_keys.mp4" scale={[1.04, 1.12]} pan={[[20, 0], [-20, 0]]} vignette={0}><Darken side="right" a={0.55} /></Footage>
  </AsGrade>
);

// 0.04 «Чтобы прочитать столько текста, вам пришлось бы читать без сна полгода.» — a library aisle in 2.5D (Depth25, real photo, no
// WebGL); ≈ 186 суток rolls in on «без сна полгода» (our calc: 100 млн токенов ≈ 53,6 млн слов at 200 слов/мин).
export const Read: React.FC = () => (
  <AsGrade look="night" id="g04" top={<>
    <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(4,8,12,.8) 0%, rgba(4,8,12,.35) 35%, rgba(0,0,0,0) 60%)" }} />
    <Kicker text="СТОЛЬКО ТЕКСТА" x={140} y={140} at={30} size={60} />
    <Counter to={186} a={98} b={122} x={140} y={640} size={170} prefix="≈ " suffix=" суток" label="чтения без сна (наш расчёт)" labelSize={46} />
  </>}>
    <Depth25 name="img/as/c0_library" push={0.09} slide={36} lift={-10} />
  </AsGrade>
);

// 0.05 «Двадцать первого ноября такую норму объявил своим студентам и преподавателям один университет в Шанхае.» — Shanghai skyline
// over the river, day turning to dusk (real timelapse; no captions on buildings). Date tag on «двадцать первого ноября».
export const Shanghai: React.FC = () => (
  <AsGrade look="city" id="g05" top={<>
    <Tag text="21 НОЯБРЯ 2026" x={140} y={150} at={6} size={52} dot={AS.token} />
    <Tag text="НОРМА: ДО 100 МЛН ТОКЕНОВ В НЕДЕЛЮ" x={140} y={250} at={42} size={42} dot={AS.token} />
    <Caption text="ОДИН УНИВЕРСИТЕТ В ШАНХАЕ" x={960} y={860} at={138} size={84} width={1700} anchor="center" hl="ШАНХАЕ" />
  </>}>
    <Footage src="as/c0_shanghai.mp4" scale={[1.02, 1.1]} pan={[[0, 10], [-20, 0]]} vignette={0}>
      {/* editor pass (Dec 1 2026): skyline brand signs softened (static timelapse) */}
      {([[1465, 368, 150, 80], [1047, 567, 170, 60], [740, 560, 120, 100], [1305, 392, 120, 50], [1465, 485, 140, 170]] as const).map(([x, y, bw, bh], i) =>
        <BrandBlur key={i} keys={[[0, x, y, bw, bh, 0], [198, x, y, bw, bh, 0]]} blur={12} />)}
    </Footage>
  </AsGrade>
);

// 0.07 «Хватит ли вашей стипендии хотя бы на неделю такой нормы?» — a student walks away across a campus plaza (back only); a gold tag
// СТИПЕНДИЯ swings in on «стипендии» (no number yet: 2 296 ₽ is narrated in ch.3).
export const Stipend: React.FC = () => (
  <AsGrade look="campus" id="g07" top={<>
    <PriceTag x={1040} y={250} at={26} price="СТИПЕНДИЯ" w={640} size={88} gold />
    <Caption text="ХВАТИТ НА НЕДЕЛЮ?" x={140} y={850} at={56} size={84} width={1300} hl="НЕДЕЛЮ" />
  </>}>
    <Footage src="as/c0_campus_back.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

// 0.08 «Почему студенты не могут потратить и малой части?» — empty seats (real); over them the week's meter, full, burns down to ash
// (ember edge + sparks): the unused allowance expires.
export const Burn: React.FC = () => (
  <AsGrade look="night" id="g08" top={<>
    <Caption text="НЕ МОГУТ ПОТРАТИТЬ" x={960} y={820} at={30} size={84} width={1700} anchor="center" hl="ПОТРАТИТЬ" hlColor={AS.burn} />
  </>}>
    <Footage src="as/c0_seats.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}>
      <Darken a={0.5} />
    </Footage>
    <TokenMeter x={260} y={380} at={-10} keys={[[0, 1], [36, 1], [100, 0.04]]} burn count={false} days dayHi={6} />
  </AsGrade>
);

// 0.09 «И почему школьники с нейросетью решали задачи,» — hands writing in a notebook (real); our own neutral chat window answers at once.
export const School: React.FC = () => (
  <AsGrade look="paper" id="g09" top={<>
    <Kicker text="ШКОЛЬНИКИ" x={140} y={140} at={16} size={64} />
    <Kicker text="С НЕЙРОСЕТЬЮ" x={140} y={222} at={40} size={64} color={AS.token} />
    <ChatWindow x={1020} y={360} w={760} h={480} at={10} size={40}
      msgs={[{ who: "me", text: "реши задачу 5", at: 20 }, { who: "bot", text: "Ответ: x = 12", at: 44, type: 14 }]} />
  </>}>
    <Footage src="as/c0_notes.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken side="right" a={0.6} /></Footage>
  </AsGrade>
);

// 0.11 «а на контрольной написали хуже них?» — a pupil writing a test (hands, real); the «с нейросетью» bar sinks below «без неё»
// and turns crimson on «хуже».
export const Test: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [10, 40], [148, 83], { ...clamp });
  return (
    <AsGrade look="paper" id="g11" top={<>
      <Kicker text="КОНТРОЛЬНАЯ" x={140} y={140} at={4} size={64} />
      <Caption text="НА КОНТРОЛЬНОЙ ХУЖЕ" x={140} y={860} at={34} size={80} width={1300} hl="ХУЖЕ" hlColor={AS.bad} />
      <Bars x={1060} y={200} at={-8} max={160} h={420} bw={160} gap={220}
        items={[{ label: "С НЕЙРОСЕТЬЮ", v, text: "", color: f > 30 ? AS.bad : AS.token, at: -30 }, { label: "БЕЗ НЕЁ", v: 100, text: "", color: "#8A98A5", at: -30 }]} />
    </>}>
      <Footage src="as/c0_test.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken side="right" a={0.7} /></Footage>
    </AsGrade>
  );
};

// 0.12 (no voice) title over a campus park from above (real, generic, not captioned as any university) → П2 flash into the ch.1 card.
export const Title: React.FC = () => (
  <AsGrade look="campus" id="g12" top={<>
    <AbsoluteFill style={{ background: "rgba(4,10,16,.45)" }} />
    <OutlineText text="ЧТО ЕСЛИ БЫ" size={96} x={960} y={330} width={1760} start={0} dur={8} stroke={5} glow={1} />
    <OutlineText text="ВМЕСТО СТИПЕНДИИ" size={96} x={960} y={465} width={1760} start={3} dur={8} stroke={5} glow={1} />
    <OutlineText text="ВАМ ПЛАТИЛИ НЕЙРОСЕТЬЮ?" size={96} x={960} y={600} width={1760} start={6} dur={8} stroke={5} glow={1} color={AS.token} />
  </>}>
    <Footage src="as/c0_campus_park.mp4" scale={[1.04, 1.1]} vignette={0} />
  </AsGrade>
);
