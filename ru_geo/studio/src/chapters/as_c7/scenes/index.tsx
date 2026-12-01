// Chapter 7 «ДЕНЬГИ ИЛИ НЕЙРОСЕТЬ» (finale) scenes. Event frames from words.json via w(shot, film_s). Ends 0.8 s after «…токены?».
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { OutlineText } from "../../../lib/OutlineText";
import { AsGrade, ScreenBg } from "../../../lib/as/Grade";
import { ChatWindow, Notice } from "../../../lib/as/Chat";
import { TokenMeter } from "../../../lib/as/Meter";
import { PriceTag } from "../../../lib/as/Money";
import { AsChapterCard, Caption, Counter, Kicker, Tag } from "../../../lib/as/Type";
import { AS, clamp } from "../../../lib/as/theme";
import { BalanceB, Cross, Darken, VoucherCard } from "../../../lib/as/b/Bits";
import { FILM_FROM, SHOTS } from "../timeline";

const w = (name: string, s: number) => Math.round(s * 30) - FILM_FROM - SHOTS.find((x) => x.name === name)!.from;

// 7.01 card (long title → size 84, wraps to two lines) over the chapter's own world: the balance, blurred.
const Card: React.FC = () => (
  <AsChapterCard number="7" title="Деньги или нейросеть" size={84} bg={<>
    <ScreenBg glow={[50, 55]} />
    <BalanceB cx={960} cy={440} at={-40} tilt={[[0, -6]]} tokensAt={-60} leftLabel="ДЕНЬГИ" rightLabel="ТОКЕНЫ" />
  </>} />
);

// 7.02 «У такой стипендии свои правила. В Цинхуа ваучеры запрещено продавать и передавать.» — our voucher card on crumpled paper;
// ПРОДАТЬ / ПЕРЕДАТЬ struck on the words.
const Rules: React.FC = () => (
  <AsGrade look="paper" id="g702" top={<>
    <Kicker text="У ТАКОЙ СТИПЕНДИИ СВОИ ПРАВИЛА" x={960} y={110} at={-10} size={60} anchor="center" />
    <VoucherCard x={510} y={290} at={w("rules", 533.2)} title="ЦИНХУА" amount="ВАУЧЕР" sub="на вычисления, только себе" w={900}
      actions={[{ text: "ПРОДАТЬ", at: w("rules", 535.1) }, { text: "ПЕРЕДАТЬ", at: w("rules", 535.7) }]} />
  </>}>
    <Footage src="as/c7_paper.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken a={0.35} /></Footage>
  </AsGrade>
);

// 7.03 «В Шанхае обещают следить за академической честностью.» — a reader in a library, far (city tag only, no university label).
const Honesty: React.FC = () => (
  <AsGrade look="campus" id="g703" top={<>
    <Tag text="ШАНХАЙ" x={140} y={180} at={w("honesty", 536.6)} size={60} dot={AS.token} />
    <Caption text="СЛЕДИТЬ ЗА АКАДЕМИЧЕСКОЙ ЧЕСТНОСТЬЮ" x={140} y={790} at={w("honesty", 537.8)} size={80} width={1640} hl="ЧЕСТНОСТЬЮ" />
  </>}>
    <Footage src="as/c7_library.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}><Darken side="bottom" a={0.7} /></Footage>
  </AsGrade>
);

// 7.04–7.06 three fast real plans, each with a coral ✕ on its word.
const NoShot: React.FC<{ src: string; text: string; at: number; id: string; x?: number }> = ({ src, text, at, id, x = 1700 }) => (
  <AsGrade look="paper" id={id} top={<>
    <Caption text={text} x={140} y={150} at={-6} size={92} width={1500} />
    <Cross x={x} y={230} at={at} size={150} />
  </>}>
    <Footage src={src} scale={[1.06, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken side="left" a={0.55} /></Footage>
  </AsGrade>
);
const Piggy: React.FC = () => <NoShot id="g704" src="as/c7_piggy.mp4" text="НЕЛЬЗЯ ОТЛОЖИТЬ" at={w("piggy", 541.1)} />;
const Food: React.FC = () => <NoShot id="g705" src="as/c7_market.mp4" text="НЕЛЬЗЯ НА ЕДУ" at={w("food", 543.0)} />;
const Mama: React.FC = () => <NoShot id="g706" src="as/c7_phone.mp4" text="НЕЛЬЗЯ ПЕРЕВЕСТИ МАМЕ" at={w("mama", 544.4)} />;

// 7.07 «Зато они дают то, чего не купишь на стипендию: право ошибаться бесплатно.» — a hand writing and rewriting in a notebook.
const Drafts: React.FC = () => (
  <AsGrade look="paper" id="g707" top={<>
    <Kicker text="ЧЕГО НЕ КУПИШЬ НА СТИПЕНДИЮ" x={140} y={140} at={w("drafts", 546.6)} size={56} color={AS.rub} />
    <Caption text="ПРАВО ОШИБАТЬСЯ БЕСПЛАТНО" x={140} y={820} at={w("drafts", 548.4)} size={88} width={1700} hl="БЕСПЛАТНО" />
  </>}>
    <Footage src="as/c7_drafts.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}>
      {/* editor pass (Dec 1 2026): legible Latin handwriting softened (follows the hand-held camera) */}
      <BrandBlur keys={[[0, 900, 330, 460, 320, -25], [30, 930, 360, 460, 320, -25], [60, 915, 405, 460, 320, -25], [90, 960, 390, 460, 320, -25], [120, 960, 390, 460, 320, -25], [159, 970, 395, 460, 320, -25]]} blur={10} />
      <Darken side="bottom" a={0.7} />
    </Footage>
  </AsGrade>
);

// 7.08 «Сто раз переделать проект, не думая о счёте.» — keyboard + our chat; × 100 rolls, the week's meter barely moves.
const Redo: React.FC = () => (
  <AsGrade look="night" id="g708" top={<>
    <Counter to={100} a={w("redo", 550.5)} b={w("redo", 550.5) + 40} x={140} y={170} size={170} prefix="× " label="переделать проект" labelSize={48} />
    <TokenMeter x={140} y={520} w={760} h={80} at={-10} keys={[[0, 1], [100, 0.97]]} count={false} />
    <ChatWindow x={1000} y={170} w={780} h={520} at={-12} size={40} msgs={[{ who: "me", text: "переделай проект ещё раз", at: -12, type: 0 }, { who: "bot", text: "Готово. Версия 100", at: 60, type: 12 }]} />
    <Caption text="НЕ ДУМАЯ О СЧЁТЕ" x={140} y={820} at={w("redo", 552.2)} size={84} width={1600} hl="О СЧЁТЕ" />
  </>}>
    <Footage src="as/c7_keys.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken a={0.6} /></Footage>
  </AsGrade>
);

// 7.09 SP12 «Так что же выбрать? Две тысячи триста рублей, которые можно потратить на что угодно?» — the c0 balance returns; the gold tag
// 2 296 ₽ swings in on «две тысячи триста» and the money side goes down.
const Balance: React.FC = () => {
  const f = useCurrentFrame();
  const t = w("balance", 555.1);
  return (
    <AsGrade look="screen" id="g709" top={<>
      <Kicker text="ТАК ЧТО ЖЕ ВЫБРАТЬ?" x={960} y={90} at={-10} size={56} anchor="center" />
      <PriceTag x={70} y={165} at={t} price="2 296 ₽" label="стипендия в месяц" w={440} size={80} gold />{/* editor pass: clear of the beam end */}
      <Kicker text="на что угодно" x={460} y={930} at={w("balance", 558.5)} size={52} anchor="center" color={AS.rub} />
    </>}>
      <ScreenBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 177], [1, 1.03], clamp)})`, transformOrigin: "50% 60%" }}>
        <BalanceB cx={960} cy={440} at={-12} tokensAt={-60} leftLabel="ДЕНЬГИ" rightLabel="ТОКЕНЫ" labelAt={-20}
          tilt={[[0, 0], [t + 4, 0], [t + 30, -9], [177, -8]]} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 7.10 «Или сто миллионов токенов, которые стоят от трёхсот рублей до ста с лишним тысяч, смотря какая модель и как ей пользоваться.»
// — a laptop glowing in a dim room; two tags: от ≈ 300 ₽ / до 100 000+ ₽.
const Price: React.FC = () => (
  <AsGrade look="night" id="g710" top={<>
    <Kicker text="100 МЛН ТОКЕНОВ" x={140} y={140} at={w("price", 560.0)} size={64} color={AS.token} />
    <PriceTag x={140} y={360} at={w("price", 562.4)} price="от ≈ 300 ₽" w={520} size={96} />
    <PriceTag x={700} y={620} at={w("price", 563.7)} price="до 100 000+ ₽" w={640} size={96} gold rot={-3} />
    <Kicker text="СМОТРЯ КАКАЯ МОДЕЛЬ" x={140} y={900} at={w("price", 565.1)} size={56} />
  </>}>
    <Footage src="as/c7_glow.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0}><Darken a={0.55} /></Footage>
  </AsGrade>
);

// 7.11 «Они сгорают каждую неделю и, судя по первым исследованиям, помогают учиться только тому, кто думает сам.» — the balance again:
// the token pan glows ember and turns to ash; the beam wavers.
const BurnPan: React.FC = () => {
  const f = useCurrentFrame();
  const e = w("burnPan", 568.3), r = w("burnPan", 570.2);
  return (
    <AsGrade look="screen" id="g711" top={<>
      <Kicker text="СГОРАЮТ КАЖДУЮ НЕДЕЛЮ" x={960} y={90} at={e} size={64} anchor="center" color={AS.burn} out={r - 8} />
      <Kicker text="ПО ПЕРВЫМ ИССЛЕДОВАНИЯМ" x={960} y={90} at={r} size={60} anchor="center" />
      <Caption text="ПОМОГАЮТ ТОМУ, КТО ДУМАЕТ САМ" x={960} y={900} at={w("burnPan", 571.7)} size={72} width={1760} anchor="center" hl="ДУМАЕТ САМ" />
    </>}>
      <ScreenBg glow={[60, 55]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 204], [1.03, 1.06], clamp)})`, transformOrigin: "50% 60%" }}>
        <BalanceB cx={960} cy={440} at={-12} tokensAt={-60} leftLabel="ДЕНЬГИ" rightLabel="ТОКЕНЫ"
          tilt={[[0, -8], [e, -8], [e + 30, -2], [e + 60, 5], [e + 90, -4], [e + 130, 4], [204, 0]]}
          ember={[[0, 0], [e, 0], [e + 20, 1], [r + 10, 1], [r + 60, 1.7]]} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 7.12 «В следующий понедельник у студентов в Шанхае снова будет до ста миллионов токенов на неделю.» — Shanghai from night to dawn
// (other clip than c0) + ПН · 08:00 + our notice drops again.
const Monday: React.FC = () => (
  <AsGrade look="city" id="g712" top={<>
    <Tag text="ШАНХАЙ" x={140} y={160} at={-10} size={56} dot={AS.token} />
    <OutlineText text="ПН · 08:00" size={150} x={960} y={400} width={1400} start={w("monday", 575.7)} dur={10} stroke={6} glow={1} />
    <Notice x={510} y={620} at={w("monday", 578.6)} title="НАЧИСЛЕНИЕ" body="до 100 000 000 токенов" time="08:00" w={900} />
  </>}>
    <Footage src="as/c7_sunrise.mp4" scale={[1.02, 1.08]} pan={[[0, 10], [-20, 0]]} vignette={0}><Darken side="bottom" a={0.5} /></Footage>
  </AsGrade>
);

// 7.13 SP1 «И если там всё как в Хэфэе, почти все они снова сгорят.» — the full meter burns down to ash, ПН…ВС.
const BurnAll: React.FC = () => {
  const f = useCurrentFrame();
  const b = w("burnAll", 582.7);
  return (
    <AsGrade look="screen" id="g713" top={<>
      <Kicker text="КАК В ХЭФЭЕ" x={960} y={110} at={-10} size={60} anchor="center" />
      <Caption text="ПОЧТИ ВСЕ СНОВА СГОРЯТ" x={960} y={760} at={b + 4} size={88} width={1700} anchor="center" hl="СГОРЯТ" hlColor={AS.burn} />
    </>}>
      <ScreenBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 121], [1, 1.04], clamp)})` }}>
        <TokenMeter x={260} y={360} at={-10} keys={[[0, 1], [b, 1], [b + 42, 0.03]]} burn count={false} days dayHi={6} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 7.14 «А вы бы что взяли? Напишите в комментариях одно слово: деньги или токены.» — the Bund at dusk, people from behind; ДЕНЬГИ / ТОКЕНЫ
// light on their words; the film ends 0.8 s after the last word.
const Ask: React.FC = () => (
  <AsGrade look="city" id="g714" top={<>
    <AbsoluteFill style={{ background: "rgba(4,10,16,.42)" }} />
    <Kicker text="А ВЫ БЫ ЧТО ВЗЯЛИ?" x={960} y={140} at={-10} size={76} anchor="center" />
    <Kicker text="ОДНО СЛОВО В КОММЕНТАРИЯХ" x={960} y={250} at={w("ask", 587.0)} size={52} anchor="center" color={AS.token} />
    <OutlineText text="ДЕНЬГИ" size={136} x={500} y={640} width={760} start={w("ask", 589.5)} dur={8} stroke={6} glow={1} color={AS.rub} />
    <Kicker text="ИЛИ" x={960} y={610} at={w("ask", 590.1)} size={56} anchor="center" />
    <OutlineText text="ТОКЕНЫ" size={136} x={1420} y={640} width={760} start={w("ask", 590.4)} dur={8} stroke={6} glow={1} color={AS.token} />
  </>}>
    <Footage src="as/c7_dusk.mp4" scale={[1.02, 1.08]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, rules: Rules, honesty: Honesty, piggy: Piggy, food: Food, mama: Mama, drafts: Drafts, redo: Redo, balance: Balance, price: Price,
  burnPan: BurnPan, monday: Monday, burnAll: BurnAll, ask: Ask,
};
