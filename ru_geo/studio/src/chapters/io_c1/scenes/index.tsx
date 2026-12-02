// io ch.1 «00:00 · ТИШИНА» scenes (builder A). Event frames are FILM frames from internet_off/words.json, converted with W(shot).
import React from "react";
import { AbsoluteFill } from "remotion";
import { IoBg, IoGrade, Darken } from "../../../lib/io/Grade";
import { Phone, FeedFrozen, ChatScreen } from "../../../lib/io/Phone";
import { AskLink } from "../../../lib/io/Links";
import { IconChip } from "../../../lib/io/Icons";
import { DotGrid } from "../../../lib/io/DotGrid";
import { BigNumber, Caption, Kicker, Tag } from "../../../lib/io/Type";
import { IO } from "../../../lib/io/theme";
import { HubLines, LoopFix, Show } from "../../../lib/io/a/A";
import { Card as ChCard, Real, at } from "../../../lib/io/a/Ch";
import { SHOTS, FILM_FROM } from "../timeline";

const W = at(SHOTS, FILM_FROM);

// 1.00 card over the sleeping city (blurred).
const Card: React.FC = () => <ChCard n="1" title="00:00 · ТИШИНА" src="io/c1_sleepcity.mp4" filter="brightness(1.2)" />;

// 1.01 SP1 «Полночь. Лента замирает, сообщение не уходит.» — two of our phones from frame 0: the feed scrolls and freezes on «замирает»
// (1665), a spinner pops (1676); «Ты где?» turns red «не отправлено» on «уходит» (1712). Captions on «Лента» (1652) and «сообщение» (1691).
const PhoneS: React.FC = () => {
  const w = W("phone");
  return (
    <IoGrade look="ui" id="a101">
      <IoBg glow={[30, 50]} />
      <Phone x={420} y={560} h={800} tilt={-4}><FeedFrozen freezeAt={w(1665)} spinAt={w(1676)} /></Phone>
      <Phone x={860} y={580} h={800} tilt={3}><ChatScreen failAt={w(1712)} /></Phone>
      <Kicker text="ПОЛНОЧЬ" x={1180} y={300} at={-4} size={56} color={IO.net} />
      <Caption text="ЛЕНТА ЗАМИРАЕТ" x={1180} y={420} at={w(1650)} size={80} width={640} />
      <Caption text="СООБЩЕНИЕ НЕ УХОДИТ" x={1180} y={640} at={w(1689)} size={80} width={640} hl="НЕ УХОДИТ" hlColor={IO.off} />
    </IoGrade>
  );
};

// 1.02 «Большинство спит. Но по данным осени 25-го,» — a night city with dark windows (Pixabay 3134). Caption on «Большинство» (1733).
const SleepCity: React.FC = () => {
  const w = W("sleepcity");
  return <Real id="a102" look="night" src="io/c1_sleepcity.mp4" filter="brightness(1.25)" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="БОЛЬШИНСТВО СПИТ" x={140} y={830} at={w(1731)} size={96} width={1500} />
  </>} />;
};

// 1.03 «интернетом у нас пользуется 105 миллионов человек.» — 100 person-dots from frame 0, 86 of them light NET cyan on «интернетом» (1846);
// «105 млн» on «105» (1894) with the Медиаскоп label (Russian only).
const Users: React.FC = () => {
  const w = W("users");
  return (
    <IoGrade look="ui" id="a103">
      <IoBg glow={[35, 50]} />
      <DotGrid x={150} y={250} at={-20} n={100} cols={10} cell={58} lit={Array.from({ length: 86 }, (_, i) => i)} litAt={w(1846)} litStagger={0.3} litColor={IO.net} ring={false} />
      <Kicker text="ПО ДАННЫМ ОСЕНИ 2025" x={900} y={250} at={-4} size={48} color={IO.net} />
      <BigNumber n="105 млн" x={900} y={330} at={w(1894)} size={200} label="в интернете, 86 % россиян 12+, Медиаскоп, окт. 2025" labelSize={42} labelWidth={880} />
    </IoGrade>
  );
};

// 1.04 «Утром все они по привычке потянутся к телефону.» — hands with a phone in the dark (Pixabay 202987). Caption on «Утром» (1961).
const Phones: React.FC = () => {
  const w = W("phones");
  return <Real id="a104" look="night" src="io/c1_phones.mp4" filter="brightness(1.15)" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="УТРОМ — ПО ПРИВЫЧКЕ К ТЕЛЕФОНУ" x={140} y={820} at={w(1959)} size={84} width={1600} hl="К ТЕЛЕФОНУ" />
  </>} />;
};

// 1.05 «Первыми беду заметят те, кто должен её чинить.» — a laptop over an engineer's shoulder (Pixabay 136268, no face). Caption on «Первыми» (2064).
const Fixers: React.FC = () => {
  const w = W("fixers");
  return <Real id="a105" look="day" src="io/c1_fixers.mp4" filter="blur(2px)" top={<>
    <Darken side="bottom" a={0.7} />
    <Caption text="ПЕРВЫМИ ЗАМЕТЯТ ТЕ, КТО ЧИНИТ" x={140} y={820} at={w(2062)} size={84} width={1600} hl="КТО ЧИНИТ" />
  </>} />;
};

// 1.06 SP2 «Осенью 21-го года самая большая соцсеть мира пропала больше чем на 6 часов.» — OUR hub «СЕРВЕРЫ» with NET lines to the world
// (no logo, no name); kicker on «Осенью» (2165), caption on «самая» (2221); the lines go dark one by one from «пропала» (2280); «6+ часов» on «6» (2329).
const Outage: React.FC = () => {
  const w = W("outage");
  const ends: [number, number][] = [[1080, 430], [1330, 560], [1110, 700], [1440, 780], [1660, 600], [1360, 930]];
  return (
    <IoGrade look="ui" id="a106">
      <IoBg glow={[30, 55]} />
      <HubLines hx={460} hy={520} ends={ends} at={-30} offAt={[0, 1, 2, 3, 4, 5].map((i) => w(2280) + i * 7)} />
      <Kicker text="ОСЕНЬ 2021" x={140} y={110} at={w(2163)} size={56} color={IO.net} />
      <Caption text="КРУПНЕЙШАЯ СОЦСЕТЬ ПРОПАЛА" x={140} y={190} at={w(2219)} size={72} width={1280} hl="ПРОПАЛА" hlColor={IO.off} />
      <BigNumber n="6+ часов" x={140} y={760} at={w(2327)} size={150} label="крупнейшая соцсеть офлайн, 04.10.2021" labelSize={42} labelWidth={900} />
    </IoGrade>
  );
};

// 1.07 «Одна ошибочная команда отрезала её серверы от интернета,» — a cable pulled out of a switch (Pixabay 378976). Caption on «Одна»
// (2361), tag on «отрезала» (2407).
const CableOut: React.FC = () => {
  const w = W("cableout");
  return <Real id="a107" look="server" src="io/c1_cableout.mp4" filter="brightness(1.3)" top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="ОДНА ОШИБОЧНАЯ КОМАНДА" x={140} y={800} at={w(2359)} size={84} width={1680} hl="ОШИБОЧНАЯ" hlColor={IO.off} />
    <Tag text="СЕРВЕРЫ ОТРЕЗАНЫ ОТ ИНТЕРНЕТА" x={140} y={950} at={w(2405)} size={46} dot={IO.off} />
  </>} />;
};

// 1.08 «а заодно и инструменты, которыми инженеры чинят всё удалённо.» — ИНЖЕНЕРЫ → СЕРВЕРЫ line alive from frame 0; caption on
// «инструменты» (2494); the line snaps on «удалённо» (2579).
const Tools: React.FC = () => {
  const w = W("tools");
  return (
    <IoGrade look="ui" id="a108">
      <IoBg glow={[50, 55]} />
      <AskLink from={[420, 560]} to={[1450, 560]} a="laptop" b="server" la="ИНЖЕНЕРЫ" lb="СЕРВЕРЫ" at={-30} size={140} curve={-120} breakAt={w(2577)} />
      <Caption text="И ИНСТРУМЕНТЫ ДЛЯ ПОЧИНКИ — ТОЖЕ" x={140} y={120} at={w(2492)} size={76} width={1300} hl="ТОЖЕ" hlColor={IO.off} />
      <Tag text="УДАЛЁННО — НЕЛЬЗЯ" x={960} y={930} at={w(2582)} size={50} dot={IO.off} anchor="center" />
    </IoGrade>
  );
};

// 1.09 «Пришлось ехать в дата-центры лично,» — a night road through the windshield (Pixabay 35277). Caption on «Пришлось» (2618).
const Drive: React.FC = () => {
  const w = W("drive");
  return <Real id="a109" look="night" src="io/c1_nightdrive.mp4" filter="brightness(1.5)" top={<>
    <Darken side="bottom" a={0.5} />
    <Caption text="ЕХАТЬ В ДАТА-ЦЕНТРЫ ЛИЧНО" x={140} y={820} at={w(2616)} size={88} width={1600} hl="ЛИЧНО" />
  </>} />;
};

// 1.10 «а это почти крепости – охрана,» — barbed wire against the light (Pixabay 62713). Kicker on «крепости» (2702), tag on «охрана» (2731).
const Fence: React.FC = () => {
  const w = W("fence");
  return <Real id="a110" look="day" src="io/c1_fence.mp4" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="ПОЧТИ КРЕПОСТИ" x={140} y={800} at={w(2700)} size={96} width={1500} />
    <Tag text="ОХРАНА" x={140} y={960} at={w(2729)} size={46} dot={IO.off} />
  </>} />;
};

// 1.11 «пропуска, железные двери.» — entrance turnstiles (Pixabay 190168). Tags on «пропуска» (2755) and «железные» (2782).
const Turnstile: React.FC = () => {
  const w = W("turnstile");
  return <Real id="a111" look="day" src="io/c1_turnstile.mp4" top={<>
    <Darken side="bottom" a={0.6} />
    <Tag text="ОХРАНА" x={140} y={960} at={-30} size={46} dot={IO.off} />
    <Tag text="ПРОПУСКА" x={420} y={960} at={w(2753)} size={46} dot={IO.off} />
    <Tag text="ЖЕЛЕЗНЫЕ ДВЕРИ" x={790} y={960} at={w(2780)} size={46} dot={IO.off} />
  </>} />;
};

// 1.12 SP3 «Из-за этой защиты, признала потом компания, всё заняло больше времени. Выходит, чтобы починить интернет, иногда нужен интернет.»
// Lock «ЗАЩИТА» from frame 0 → clock «ДОЛЬШЕ» on «больше» (2919); caption on «признала» (2848). Then the LOOP on «Выходит» (2956): wrench
// «ПОЧИНИТЬ» → wifi «НУЖЕН ИНТЕРНЕТ» on «нужен» (3027), struck on «интернет» (3042), arrows keep running.
const Loop: React.FC = () => {
  const w = W("loop");
  return (
    <IoGrade look="ui" id="a112">
      <IoBg glow={[50, 45]} />
      <Show to={w(2946)}>
        <IconChip name="lock" label="ЗАЩИТА" x={620} y={460} at={-6} size={150} color={IO.net} />
        <IconChip name="clock" label="ДОЛЬШЕ" x={1280} y={460} at={w(2917)} size={150} color={IO.off} />
        <Caption text="ЗАЩИТА ЗАМЕДЛИЛА ПОЧИНКУ" x={960} y={790} at={w(2846)} size={84} width={1600} anchor="center" hl="ЗАМЕДЛИЛА" hlColor={IO.off} />
      </Show>
      <Show from={w(2952)}>
        <LoopFix cx={960} cy={420} r={330} at={w(2975)} secondAt={w(3025)} strikeAt={w(3040)} spinFrom={w(3045)} />
        <Caption text="ЧТОБЫ ПОЧИНИТЬ ИНТЕРНЕТ, НУЖЕН ИНТЕРНЕТ" x={960} y={800} at={w(2973)} size={80} width={1700} anchor="center" hl="НУЖЕН ИНТЕРНЕТ" />
      </Show>
    </IoGrade>
  );
};

// 1.13 «А утром проснутся остальные.» — a city timelapse going into the night (Pixabay 58580). Caption on «А утром» (3088), gone before the
// music pause (3150).
const CityEve: React.FC = () => {
  const w = W("cityeve");
  return <Real id="a113" look="night" src="io/c1_cityeve.mp4" top={<>
    <Darken side="bottom" a={0.55} />
    <Caption text="А УТРОМ ПРОСНУТСЯ ОСТАЛЬНЫЕ" x={140} y={820} at={w(3086)} size={88} width={1600} out={w(3146)} />
  </>} />;
};

// 1.14–1.16 MUSIC PAUSE (no text): dawn by the water (12127) → blocks against the sunrise (138603) → an empty early street (184) → П2 flash.
const Dawn: React.FC = () => <Real id="a114" look="night" src="io/c1_dawn.mp4" scale={[1.05, 1.12]} filter="brightness(1.7)" />;
const Blocks: React.FC = () => <Real id="a115" look="day" src="io/c1_blocks.mp4" scale={[1.05, 1.12]} pan={[[0, 0], [30, 0]]} />;
const Street: React.FC = () => <Real id="a116" look="day" src="io/c1_emptystreet.mp4" scale={[1.04, 1.1]} />;

export const SCENES: Record<string, React.FC> = {
  card: Card, phone: PhoneS, sleepcity: SleepCity, users: Users, phones: Phones, fixers: Fixers, outage: Outage, cableout: CableOut, tools: Tools,
  drive: Drive, fence: Fence, turnstile: Turnstile, loop: Loop, cityeve: CityEve, dawn: Dawn, blocks: Blocks, street: Street,
};
export { AbsoluteFill };
