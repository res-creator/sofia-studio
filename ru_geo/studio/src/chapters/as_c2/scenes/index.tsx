import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { AsGrade, ScreenBg } from "../../../lib/as/Grade";
import { Depth25 } from "../../../lib/as/Depth25";
import { ChatWindow, Msg } from "../../../lib/as/Chat";
import { TokenHex, TokenMeter } from "../../../lib/as/Meter";
import { PriceTag, Stamp } from "../../../lib/as/Money";
import { AsChapterCard, BigNumber, Caption, Counter, Kicker, Tag } from "../../../lib/as/Type";
import { AS, clamp, ease } from "../../../lib/as/theme";
import { FONT } from "../../../lib/theme";
import { Chip, Darken, LampGrid } from "../../../lib/as/a/Kit";

// Chapter 2 «СТО МИЛЛИОНОВ ЭТО СКОЛЬКО». Frames are shot-local (event = word frame − shot start; see timeline.ts).

const Card: React.FC = () => <AsChapterCard number="2" title="Сто миллионов это сколько" size={84} bg={<Depth25 name="img/as/c2_books" push={0.04} slide={10} />} />;

// 2.02 SP6 «На русском это около 600 толстых книг. Каждую неделю.» — a library aisle in 2.5D (Depth25, real photo); ≈ 600 rolls on
// «600»; stamp КАЖДУЮ НЕДЕЛЮ on «каждую неделю». Our calc: 100 млн токенов ≈ 53,6 млн слов ≈ 612 книг по 300 страниц.
const Books: React.FC = () => (
  <AsGrade look="paper" id="a202" top={<>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(4,8,12,.82) 0%, rgba(4,8,12,.45) 40%, rgba(0,0,0,0) 65%)" }} />
    <Kicker text="100 МЛН ТОКЕНОВ ПО-РУССКИ" x={140} y={150} at={2} size={60} color={AS.token} />
    <Counter to={600} a={44} b={70} x={140} y={330} size={190} prefix="≈ " suffix=" книг" label="толстых · ≈ 54 млн слов" labelSize={50} />
    <Stamp text="КАЖДУЮ НЕДЕЛЮ" x={140} y={700} at={98} size={92} color={AS.rub} anchor="left" rot={-4} />
  </>}>
    <Depth25 name="img/as/c2_books" push={0.1} slide={40} lift={-8} />
  </AsGrade>
);

// 2.03 «Чтобы прочесть недельную норму одного студента, 27 человек должны читать круглые сутки.» — a desk at night (real, darkened);
// 9 × 3 desk lamps light one by one on «27 человек».
const Lamps: React.FC = () => (
  <AsGrade look="night" id="a203" top={<>
    <Kicker text="НЕДЕЛЬНАЯ НОРМА ОДНОГО СТУДЕНТА" x={960} y={110} at={24} size={64} anchor="center" />
    <LampGrid x={420} y={250} at={90} step={2} cell={120} />
    <Counter to={27} a={90} b={140} x={960} y={680} size={170} suffix=" человек" label="читают круглые сутки 7 дней" labelSize={52} anchor="center" />
  </>}>
    <Footage src="as/c2_desknight.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}><Darken a={0.72} /></Footage>
  </AsGrade>
);

// 2.04 «Самый честный отзыв дал студент из Тунцзи: недельной нормы, говорит, вполне хватает.» — library aisle (real) + our paper quote card
// (no photo, no name).
const Quote: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [16, 30], [0, 1], { ...clamp, easing: ease.out });
  const q = "«Недельной нормы вполне хватает»";
  const n = Math.round([...q].length * interpolate(f, [96, 160], [0, 1], clamp));
  return (
    <AsGrade look="campus" id="a204" top={<>
      <Darken side="left" a={0.6} />
      <Kicker text="САМЫЙ ЧЕСТНЫЙ ОТЗЫВ" x={140} y={140} at={2} size={64} color={AS.rub} />
      <div style={{ position: "absolute", left: 140, top: 300, width: 1100, opacity: k, transform: `translateX(${(1 - k) * -60}px) rotate(-1.2deg)`,
        background: `linear-gradient(170deg, ${AS.paper}, ${AS.paperShade})`, borderRadius: 16, padding: "44px 56px 50px", boxShadow: "0 30px 70px rgba(0,0,0,.55)" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, letterSpacing: 6, color: AS.tick }}>СТУДЕНТ ТУНЦЗИ</div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 84, lineHeight: 1.08, color: AS.ink, marginTop: 18, minHeight: 190 }}>
          {[...q].slice(0, n).join("")}<span style={{ opacity: 0 }}>{[...q].slice(n).join("")}</span></div>
      </div>
    </>}>
      <Footage src="as/c2_aisle.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </AsGrade>
  );
};

// 2.05 «Примерьте на себя. Курсовая на 30 страниц весит около 16 тысяч токенов.» — someone with printed pages, from above (real).
const Pages: React.FC = () => (
  <AsGrade look="paper" id="a205" top={<>
    <Darken side="left" a={0.62} />
    <Kicker text="ПРИМЕРЬТЕ НА СЕБЯ" x={140} y={140} at={2} size={70} color={AS.token} />
    <Tag text="КУРСОВАЯ · 30 СТРАНИЦ" x={140} y={330} at={42} size={52} dot={AS.rub} />
    <Counter to={16000} a={108} b={132} x={140} y={480} size={170} prefix="≈ " label="токенов" labelSize={52} />
  </>}>
    <Footage src="as/c2_pages.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [20, 0]]} vignette={0} />
  </AsGrade>
);

// 2.06 SP7 «Даже если вы 100 раз попросите нейросеть прочитать и заново написать её, каждый раз в новом чате, уйдёт около 3 % недельной
// нормы.» — our chat window; every request is a NEW chat (ghost windows stack behind, counter × 1 → × 100); the meter loses only ≈ 3 %.
const NewChat: React.FC = () => {
  const f = useCurrentFrame();
  const stack = Math.round(interpolate(f, [24, 170], [0, 7], clamp));
  return (
    <AsGrade look="screen" id="a206" top={<>
      <Kicker text="КАЖДЫЙ РАЗ НОВЫЙ ЧАТ" x={140} y={110} at={140} size={60} color={AS.token} />
    </>}>
      <ScreenBg glow={[35, 50]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 285], [1, 1.04], clamp)})` }}>
        {Array.from({ length: stack }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 140 + (stack - i) * 16, top: 220 - (stack - i) * 14, width: 880, height: 520, borderRadius: 28,
            background: AS.ui, border: `1.5px solid ${AS.uiEdge}`, opacity: 0.25 + 0.08 * i }} />
        ))}
        <ChatWindow x={140} y={220} w={880} h={520} at={-12} size={40} tokens="новый чат"
          msgs={[{ who: "me", text: "прочитай и перепиши курсовую", at: -10 }, { who: "bot", text: "Готово: 30 страниц заново", at: 4, type: 12, tok: "≈ 33 тыс. токенов" }]} />
        <Counter to={100} from={1} a={24} b={170} x={140} y={800} size={120} prefix="× " label="раз" labelSize={46} />
        <TokenMeter x={1110} y={360} w={680} h={100} at={-10} keys={[[0, 1], [196, 1], [216, 0.967]]} count={false} days />
        <BigNumber n="≈ 3 %" label="недельной нормы на 100 переписываний" x={1110} y={580} at={210} size={160} labelSize={44} labelWidth={680} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 2.07 «Кстати, подписка на этот канал стоит 0 токенов, даже на самой дорогой модели.» — a finger taps a phone (real); our own minimal
// button (not any platform's UI) + chip «0 токенов» + gold tag «0 ₽».
const Subscribe: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [24, 34], [0, 1], { ...clamp, easing: ease.back });
  const press = interpolate(f, [60, 64, 70], [1, 0.92, 1], clamp);
  const done = f >= 64;
  return (
    <AsGrade look="campus" id="a207" top={<>
      <Darken side="left" a={0.55} />
      <Kicker text="КСТАТИ" x={140} y={140} at={2} size={70} color={AS.rub} />
      <div style={{ position: "absolute", left: 140, top: 300, opacity: Math.min(1, k * 2), transform: `scale(${k * press})`, transformOrigin: "0 50%",
        display: "flex", alignItems: "center", gap: 24, background: done ? "#16303A" : AS.token, border: `4px solid ${AS.token}`, borderRadius: 60, padding: "26px 54px 26px 34px",
        boxShadow: `0 20px 60px rgba(0,0,0,.5), 0 0 40px ${AS.tokenGlow}` }}>
        <svg width={70} height={70}><TokenHex x={35} y={35} r={28} color={done ? AS.token : "#05252A"} glow={0} /></svg>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 72, color: done ? AS.token : "#05252A", letterSpacing: 2 }}>{done ? "ВЫ ПОДПИСАНЫ" : "ПОДПИСАТЬСЯ"}</div>
      </div>
      <Chip text="0 токенов" x={160} y={500} at={70} size={56} />
      <PriceTag x={1000} y={520} at={120} price="0 ₽" w={420} size={130} gold label="на самой дорогой модели" />
    </>}>
      <Footage src="as/c2_tap.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </AsGrade>
  );
};

// 2.08 SP7b «А вот в одном чате те же 100 раз съели бы почти всю неделю. Машина каждый раз заново перечитывает всю переписку.» — ONE chat:
// the transcript keeps growing, each answer re-reads everything (cost chip), the meter drains to ≈ 84 % used.
const ONE: Msg[] = Array.from({ length: 14 }, (_, i) => i % 2 === 0
  ? { who: "me", text: "перепиши ещё раз", at: 2 + i * 9 }
  : { who: "bot", text: "Готово", at: 2 + i * 9, type: 4, tok: "↻ перечитала всю переписку" });
const OneChat: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [0, 110], [1, 100], { ...clamp, easing: ease.in }));
  return (
    <AsGrade look="screen" id="a208" top={<>
      <Kicker text="А В ОДНОМ ЧАТЕ" x={140} y={110} at={0} size={64} color={AS.burn} />
      <Caption text="ПЕРЕЧИТЫВАЕТ ВСЮ ПЕРЕПИСКУ" x={960} y={900} at={130} size={76} width={1700} anchor="center" hl="ВСЮ" hlColor={AS.burn} />
    </>}>
      <ScreenBg glow={[35, 50]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 232], [1, 1.04], clamp)})` }}>
        <ChatWindow x={140} y={200} w={880} h={640} at={-12} size={38} tokens={`запрос № ${n}`} msgs={ONE} />
        <TokenMeter x={1110} y={330} w={680} h={100} at={-10} keys={[[0, 1], [16, 1], [110, 0.16]]} burn count={false} days />
        <BigNumber n="≈ 84 %" label="недельной нормы: те же 100 раз в одном чате" x={1110} y={560} at={92} size={160} labelSize={44} labelWidth={680} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 2.09 «Поэтому токены тают быстрее, чем кажется.» — hourglass macro (real) with a teal tint.
const Sand: React.FC = () => (
  <AsGrade look="night" id="a209" top={<>
    <AbsoluteFill style={{ background: "rgba(20,120,120,.35)", mixBlendMode: "color" }} />
    <Darken side="bottom" a={0.6} />
    <Caption text="ТОКЕНЫ ТАЮТ БЫСТРЕЕ, ЧЕМ КАЖЕТСЯ" x={960} y={860} at={26} size={80} width={1700} anchor="center" hl="ТАЮТ" />
  </>}>
    <Footage src="as/c2_sand.mp4" scale={[1.06, 1.14]} vignette={0} />
  </AsGrade>
);

// 2.10 «Остаётся главный вопрос. Сколько такая неделя стоит в рублях?» — the meter fades, a gold tag «? ₽» swings in on «в рублях» → flash.
const Price: React.FC = () => {
  const f = useCurrentFrame();
  const m = interpolate(f, [70, 92], [1, 0.25], clamp);
  return (
    <AsGrade look="screen" id="a210" top={<>
      <Kicker text="ГЛАВНЫЙ ВОПРОС" x={140} y={130} at={0} size={70} color={AS.rub} />
      <Caption text="СКОЛЬКО СТОИТ НЕДЕЛЯ В РУБЛЯХ?" x={140} y={820} at={38} size={80} width={1700} hl="В РУБЛЯХ" hlColor={AS.rub} />
    </>}>
      <ScreenBg glow={[50, 45]} />
      <AbsoluteFill style={{ opacity: m }}>
        <TokenMeter x={140} y={330} w={1100} at={-12} keys={[[0, 1]]} label="токенов" countSize={110} days />
      </AbsoluteFill>
      <PriceTag x={1180} y={280} at={98} price="? ₽" w={520} size={190} gold label="неделя" />
    </AsGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, books: Books, lamps: Lamps, quote: Quote, pages: Pages, newchat: NewChat, subscribe: Subscribe, onechat: OneChat, sand: Sand, price: Price,
};
