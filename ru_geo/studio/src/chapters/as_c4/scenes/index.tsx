import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { AsGrade, ScreenBg } from "../../../lib/as/Grade";
import { ChatWindow } from "../../../lib/as/Chat";
import { TokenMeter } from "../../../lib/as/Meter";
import { Stamp } from "../../../lib/as/Money";
import { AsChapterCard, BigNumber, Caption, ClockPlate, Counter, Kicker, Strike, Tag } from "../../../lib/as/Type";
import { AS, clamp, ease } from "../../../lib/as/theme";
import { FONT } from "../../../lib/theme";
import { Chip, Darken, Plates, SheetGrid } from "../../../lib/as/a/Kit";

// Chapter 4 «НА ЧТО ИХ ТРАТЯТ». Frames are shot-local (event = word frame − shot start; see timeline.ts).

const Card: React.FC = () => <AsChapterCard number="4" title="На что их тратят" size={104} bg={<Footage src="as/c4_team.mp4" startFrom={150} vignette={0} />} />;

// 4.02 «Вузы перечисляют одно и то же, и ищут источники.» — pages turned at a desk (hands, real).
const Search: React.FC = () => (
  <AsGrade look="paper" id="a402" top={<>
    <Darken side="left" a={0.55} />
    <Kicker text="ВУЗЫ ПЕРЕЧИСЛЯЮТ" x={140} y={140} at={0} size={70} />
    <Chip text="ИЩУТ ИСТОЧНИКИ" x={140} y={820} at={72} size={64} />
  </>}>
    <Footage src="as/c4_pages.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

// 4.03 «Чинят код,» — code on a screen (real, defocused).
const Code: React.FC = () => (
  <AsGrade look="night" id="a403" top={<Chip text="ЧИНЯТ КОД" x={140} y={820} at={-4} size={64} />}>
    <Footage src="as/c4_code.mp4" scale={[1.08, 1.12]} vignette={0} />
  </AsGrade>
);

// 4.04 «разбирают таблицы для курсовых, и собирают маленьких помощников.» — our neutral grid fills; our chat builds a helper.
const Table: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="a404" top={<>
      <Chip text="ТАБЛИЦЫ ДЛЯ КУРСОВЫХ" x={140} y={130} at={-4} size={54} />
      <Chip text="ПОМОЩНИКИ" x={1060} y={850} at={60} size={56} color={AS.good} />
    </>}>
      <ScreenBg glow={[45, 50]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 125], [1, 1.04], clamp)})` }}>
        <SheetGrid x={140} y={260} at={-10} cols={5} rows={8} cw={170} ch={66} />
        <ChatWindow x={1060} y={260} w={720} h={530} at={56} size={40}
          msgs={[{ who: "me", text: "собери помощника для курсовой", at: 58 }, { who: "bot", text: "Помощник готов", at: 74, type: 10 }]} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 4.05 «Непрограммистам советуют попробовать: юристу сделать поисковик по законам. Медику справочник.» — a book opened by candlelight (real)
// + our chat answers.
const Book: React.FC = () => (
  <AsGrade look="night" id="a405" top={<>
    <Darken side="right" a={0.6} />
    <Kicker text="НЕ ПРОГРАММИСТАМ" x={140} y={140} at={4} size={70} color={AS.rub} />
    <Chip text="ЮРИСТУ" x={140} y={700} at={58} size={60} />
    <Chip text="МЕДИКУ" x={140} y={830} at={144} size={60} />
    <ChatWindow x={1000} y={200} w={780} h={660} at={52} size={40}
      msgs={[{ who: "me", text: "сделай поисковик по законам", at: 60 }, { who: "bot", text: "Поиск по законам готов", at: 96, type: 12 },
        { who: "me", text: "а справочник для медика?", at: 146 }, { who: "bot", text: "Справочник готов", at: 166, type: 10 }]} />
  </>}>
    <Footage src="as/c4_book.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

// 4.06 «И вот что странно. В Хэфэе на начало сентября платформой пользовались больше 12 тысяч человек.» — Hefei-like night (2nd trim).
const Hefei: React.FC = () => (
  <AsGrade look="city" id="a406" top={<>
    <Darken side="left" a={0.6} />
    <Kicker text="И ВОТ ЧТО СТРАННО" x={140} y={140} at={2} size={76} color={AS.burn} />
    <Tag text="ХЭФЭЙ · НАЧАЛО СЕНТЯБРЯ" x={140} y={330} at={48} size={52} dot={AS.token} />
    <Counter to={12000} a={146} b={168} x={140} y={480} size={170} prefix="> " label="человек на платформе" labelSize={50} />
  </>}>
    <Footage src="as/c4_hefei2.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

// 4.07 «И вместе тратили около 30 миллиардов токенов в день. При норме 100 миллионов на каждого это в среднем около 2,5 %.» — a crowd
// from above (2nd trim) → each person's meter shows only ≈ 2,5 % used.
const Dots: React.FC = () => {
  const f = useCurrentFrame();
  const o1 = interpolate(f, [112, 122], [1, 0], clamp);
  return (
    <AsGrade look="campus" id="a407" top={<>
      <AbsoluteFill style={{ opacity: o1 }}>
        <BigNumber n="≈ 30 млрд" label="токенов в день на всех" x={140} y={300} at={38} size={170} labelSize={52} labelWidth={1200} />
      </AbsoluteFill>
      <Kicker text="НОРМА: 100 МЛН НА КАЖДОГО" x={140} y={140} at={120} size={64} color={AS.token} />
      <TokenMeter x={140} y={300} w={1640} h={110} at={124} keys={[[130, 0], [160, 0.025]]} count={false} />
      <BigNumber n="≈ 2,5 %" label="дневной нормы реально тратят" x={140} y={520} at={216} size={190} labelSize={52} labelWidth={1200} />
    </>}>
      <Footage src="as/c4_crowd2.mp4" scale={[1.04, 1.1]} vignette={0}><Darken a={0.62} /></Footage>
    </AsGrade>
  );
};

// 4.08 SP10 «Как будто вам дают 40 обедов, а вы съедаете один.» — 40 plates from above; one empties.
const Lunch: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="a408" top={<>
      <Kicker text="КАК БУДТО ВАМ ДАЮТ" x={210} y={80} at={0} size={60} />
      <Caption text="40 ОБЕДОВ, А СЪЕДАЕТЕ ОДИН" x={960} y={880} at={40} size={84} width={1700} anchor="center" hl="ОДИН" />
    </>}>
      <ScreenBg glow={[50, 45]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 139], [1, 1.05], clamp)})` }}>
        <Plates x={210} y={190} at={-40} eatAt={88} cols={10} rows={4} cell={150} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 4.09 «Правда, считали всех, кто хоть раз заходил.» — feet crossing a plaza (2nd trim) + tag.
const Everyone: React.FC = () => (
  <AsGrade look="campus" id="a409" top={<>
    <Darken side="left" a={0.5} />
    <Kicker text="ПРАВДА" x={140} y={140} at={0} size={70} color={AS.rub} />
    <Tag text="СЧИТАЛИ ВСЕХ, КТО ХОТЬ РАЗ ЗАХОДИЛ" x={140} y={300} at={20} size={56} dot={AS.rub} />
  </>}>
    <Footage src="as/c4_walkers2.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

// 4.10 «Остальное сгорает в полночь.» — 23:59 → 00:00; the unused 97,5 % burns down (c0 look).
const Midnight: React.FC = () => (
  <AsGrade look="screen" id="a410" top={<>
    <Caption text="ОСТАЛЬНОЕ СГОРАЕТ" x={960} y={820} at={0} size={96} width={1700} anchor="center" hl="СГОРАЕТ" hlColor={AS.burn} />
  </>}>
    <ScreenBg glow={[50, 40]} />
    <ClockPlate from="23:59" to="00:00" at={-8} roll={[12, 26]} x={960} y={260} size={150} />
    <TokenMeter x={140} y={500} w={1640} h={120} at={-10} keys={[[0, 0.975], [22, 0.975], [72, 0]]} burn count={false} days dayHi={0} />
  </AsGrade>
);

// 4.11 «В Пекинском университете раздают бесплатного помощника для программирования, но мест мало.» — Beijing skyline (real, no campus
// captioned) + tag; stamp МЕСТ МАЛО.
const Beijing: React.FC = () => (
  <AsGrade look="city" id="a411" top={<>
    <Darken side="bottom" a={0.6} />
    <Tag text="ПЕКИНСКИЙ УНИВЕРСИТЕТ" x={140} y={180} at={12} size={56} dot={AS.token} />
    <Chip text="БЕСПЛАТНЫЙ ПОМОЩНИК ДЛЯ ПРОГРАММИРОВАНИЯ" x={140} y={820} at={64} size={52} />
    <Stamp text="МЕСТ МАЛО" x={1300} y={360} at={124} size={110} color={AS.burn} />
  </>}>
    <Footage src="as/c4_beijing.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

/** Our account card: a monthly meter at < ⅓ with the ⅓ line; it can be locked and handed to another student. */
const Account: React.FC<{ x: number; y: number; who: string; lvl: number; lockAt?: number }> = ({ x, y, who, lvl, lockAt }) => {
  const f = useCurrentFrame();
  const lk = lockAt !== undefined ? interpolate(f, [lockAt, lockAt + 8], [0, 1], { ...clamp, easing: ease.back }) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 1100, padding: "36px 44px 40px", background: "rgba(14,22,28,.94)", border: `1.5px solid ${AS.uiEdge}`, borderRadius: 30,
      boxShadow: "0 30px 70px rgba(0,0,0,.55)" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 52, color: AS.uiText, letterSpacing: 2 }}>{who}</div>
      <div style={{ position: "relative", height: 150 }}>
        <TokenMeter x={0} y={30} w={1010} h={90} at={-30} keys={[[0, lvl]]} count={false} />
        <div style={{ position: "absolute", left: 12 + 986 / 3, top: 14, height: 122, borderLeft: `4px dashed ${AS.rub}` }} />
        <div style={{ position: "absolute", left: 12 + 986 / 3 + 14, top: 128, fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: AS.rub, whiteSpace: "nowrap" }}>⅓ лимита</div>
      </div>
      {lockAt !== undefined && <div style={{ position: "absolute", right: 40, top: 30, transform: `scale(${lk})`, opacity: lk }}>
        <Chip text="ЗАБЕРУТ" x={-260} y={0} at={lockAt} size={46} icon="lock" color={AS.bad} />
      </div>}
    </div>
  );
};
// 4.12 «Кто за месяц тратит меньше трети лимита, у того аккаунт могут забрать и отдать другому.»
const Lock: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [130, 150], [0, 1], { ...clamp, easing: ease.in });
  const inn = interpolate(f, [150, 168], [0, 1], { ...clamp, easing: ease.out });
  return (
    <AsGrade look="screen" id="a412" top={<>
      <Kicker text="ЗА МЕСЯЦ МЕНЬШЕ ТРЕТИ ЛИМИТА" x={140} y={130} at={42} size={64} color={AS.rub} />
    </>}>
      <ScreenBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `translateX(${out * 1500}px)`, opacity: 1 - out * 0.8 }}>
        <Account x={410} y={330} who="АККАУНТ СТУДЕНТА" lvl={0.22} lockAt={100} />
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateX(${(1 - inn) * -1500}px)`, opacity: inn }}>
        <Account x={410} y={330} who="ТЕПЕРЬ У ДРУГОГО" lvl={0} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 4.13 «Обычно студентов ругают за нейросеть, а тут её могут отобрать за то, что пользуешься мало.» — hands on a laptop (real);
// red stamp НЕЛЬЗЯ, struck on «отобрать», then МАЛО!
const StampShot: React.FC = () => (
  <AsGrade look="paper" id="a413" top={<>
    <Darken a={0.45} />
    <Kicker text="ОБЫЧНО РУГАЮТ ЗА НЕЙРОСЕТЬ" x={140} y={140} at={2} size={66} />
    <Stamp text="НЕЛЬЗЯ" x={620} y={430} at={46} size={130} color={AS.bad} />
    <Strike x={370} y={520} w={520} at={108} thick={22} rot={-6} color={AS.burn} />
    <Stamp text="МАЛО!" x={1320} y={560} at={166} size={150} color={AS.burn} rot={6} />
  </>}>
    <Footage src="as/c4_laptop.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

// 4.14 «Похоже, большинству пока не на что тратить токены.» — a dimmed empty office (real).
const Empty: React.FC = () => (
  <AsGrade look="night" id="a414" top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="БОЛЬШИНСТВУ ПОКА НЕ НА ЧТО ТРАТИТЬ" x={140} y={790} at={16} size={88} width={1640} hl="НЕ НА ЧТО" hlColor={AS.burn} />
  </>}>
    <Footage src="as/c4_office.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
  </AsGrade>
);

// 4.15 «Хотя на конкурсе нейросетевых агентов в Хэфэе больше 600 студентов сожгли больше 340 миллиардов токенов.» — hands on keyboards
// (real) + a meter burning fast.
const Contest: React.FC = () => (
  <AsGrade look="night" id="a415" top={<>
    <Darken a={0.6} />
    <Tag text="КОНКУРС НЕЙРОСЕТЕВЫХ АГЕНТОВ · ХЭФЭЙ" x={140} y={150} at={24} size={52} dot={AS.burn} />
    <Counter to={600} a={94} b={112} x={140} y={250} size={120} prefix="> " suffix=" студентов" />
    <BigNumber n="> 340 млрд" label="токенов за один конкурс" x={140} y={440} at={150} size={150} labelSize={50} labelWidth={1200} />
    <TokenMeter x={140} y={760} w={1640} h={110} at={120} keys={[[150, 1], [205, 0.04]]} burn count={false} />
  </>}>
    <Footage src="as/c4_team.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

// 4.16 «Когда есть задача, токены кончаются быстро. Но» — a task chip, the meter drains fast.
const Task: React.FC = () => (
  <AsGrade look="screen" id="a416" top={<>
    <Chip text="ЕСТЬ ЗАДАЧА" x={140} y={190} at={-4} size={72} color={AS.burn} />
    <Caption text="ТОКЕНЫ КОНЧАЮТСЯ БЫСТРО" x={140} y={760} at={38} size={96} width={1640} hl="БЫСТРО" hlColor={AS.burn} />
  </>}>
    <ScreenBg glow={[50, 50]} />
    <TokenMeter x={140} y={450} w={1640} h={120} at={-10} keys={[[4, 1], [60, 0.06]]} burn count={false} />
  </AsGrade>
);

// 4.17 «есть вопрос пострашней. А чему всё это учит?» — a dark code screen glow (real) → П2 flash.
const Glow: React.FC = () => (
  <AsGrade look="night" id="a417" top={<>
    <Darken a={0.5} />
    <Kicker text="ВОПРОС ПОСТРАШНЕЕ" x={960} y={300} at={2} size={66} anchor="center" color={AS.burn} />
    <Caption text="А ЧЕМУ ВСЁ ЭТО УЧИТ?" x={960} y={440} at={54} size={120} width={1700} anchor="center" hl="УЧИТ?" />
  </>}>
    <Footage src="as/c4_glow.mp4" scale={[1.04, 1.12]} vignette={0} />
  </AsGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, search: Search, code: Code, table: Table, book: Book, hefei: Hefei, dots: Dots, lunch: Lunch, everyone: Everyone, midnight: Midnight,
  beijing: Beijing, lock: Lock, stamp: StampShot, empty: Empty, contest: Contest, task: Task, glow: Glow,
};
