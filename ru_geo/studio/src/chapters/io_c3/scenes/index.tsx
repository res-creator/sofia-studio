// io ch.3 «09:00 · КАРТА НЕ ПРОХОДИТ» scenes (builder A). Event frames are FILM frames from internet_off/words.json, converted with W(shot).
import React from "react";
import { IoBg, IoGrade, Darken } from "../../../lib/io/Grade";
import { PayTerminal } from "../../../lib/io/Terminal";
import { AskLink } from "../../../lib/io/Links";
import { IconChip } from "../../../lib/io/Icons";
import { Bars } from "../../../lib/io/Money";
import { BigNumber, Caption, Kicker, Tag } from "../../../lib/io/Type";
import { IO } from "../../../lib/io/theme";
import { LinkKeep, PayCard, Show, TapGrid } from "../../../lib/io/a/A";
import { Card as ChCard, Real, at } from "../../../lib/io/a/Ch";
import { SHOTS, FILM_FROM } from "../timeline";

const W = at(SHOTS, FILM_FROM);

const Card: React.FC = () => <ChCard n="3" title="09:00 · КАРТА НЕ ПРОХОДИТ" src="io/c3_madrid.mp4" />;

// 3.01 «Весной 25-го в Испании и Португалии так и было.» — Madrid (Pixabay 31949, no legible signs). 28.04.2025 on «25-го» (5107).
const Madrid: React.FC = () => {
  const w = W("madrid");
  return <Real id="a301" look="day" src="io/c3_madrid.mp4" filter="blur(1.6px)" top={<>
    <Darken side="bottom" a={0.7} />
    <BigNumber n="28.04.2025" x={140} y={700} at={w(5105)} size={150} label="Испания и Португалия без света и связи" labelSize={44} labelWidth={1300} />
  </>} />;
};

// 3.02 «Там пропал свет, а с ним во многих местах и связь.» — a shaded Barcelona street (Pixabay 48686). Tags on «пропал» (5215), «связь» (5298).
const Street: React.FC = () => {
  const w = W("street");
  return <Real id="a302" look="day" src="io/c3_street.mp4" filter="blur(1.4px)" top={<>
    <Darken side="bottom" a={0.6} />
    <Tag text="ПРОПАЛ СВЕТ" x={140} y={860} at={w(5213)} size={56} dot={IO.off} />
    <Tag text="И СВЯЗЬ" x={140} y={960} at={w(5296)} size={56} dot={IO.off} />
  </>} />;
};

// 3.03 «Кто ловил такси без наличных, тех, писало агентство Рейтер,» — taxis passing (Pixabay 1052, blurred). Caption on «такси» (5335),
// source kicker on «агентство» (5398).
const Taxi: React.FC = () => {
  const w = W("taxi");
  return <Real id="a303" look="day" src="io/c3_taxi.mp4" top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="ТАКСИ БЕЗ НАЛИЧНЫХ?" x={140} y={800} at={w(5333)} size={96} width={1500} hl="БЕЗ НАЛИЧНЫХ?" hlColor={IO.off} />
    <Kicker text="ПО ДАННЫМ АГЕНТСТВА РЕЙТЕР" x={140} y={940} at={w(5396)} size={40} color="rgba(255,255,255,.8)" />
  </>} />;
};

// 3.04 «либо не сажали, либо договаривались, что заплатят потом.» — taxi lights in the evening, out of focus (Pixabay 1043). Tags on
// «не сажали» (5445), «договаривались» (5479).
const TaxiNight: React.FC = () => {
  const w = W("taxinight");
  return <Real id="a304" look="night" src="io/c3_taxinight.mp4" filter="brightness(1.15)" top={<>
    <Darken side="bottom" a={0.5} />
    <Tag text="НЕ САЖАЛИ" x={140} y={840} at={w(5443)} size={56} dot={IO.off} />
    <Tag text="ДОГОВОРИЛИСЬ: ЗАПЛАТЯТ ПОТОМ" x={140} y={950} at={w(5477)} size={56} dot={IO.cash} />
  </>} />;
};

// 3.05 «Вы в магазине, прикладываете карту.» — a card tap at a flower stall (Pixabay 209456, trim 1 = c0_cardpay, not used in c0).
// Caption from frame 0 («Вы» 5564), label «допущение эксперимента» on «прикладываете» (5594).
const CardTap: React.FC = () => {
  const w = W("cardtap");
  return <Real id="a305" look="day" src="io/c0_cardpay.mp4" top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="ВЫ ПРИКЛАДЫВАЕТЕ КАРТУ" x={140} y={790} at={w(5562)} size={88} width={1600} />
    <Tag text="ДОПУЩЕНИЕ ЭКСПЕРИМЕНТА" x={140} y={950} at={w(5592)} size={42} dot={IO.net} />
  </>} />;
};

// 3.06 SP6 «Терминал думает и пишет: нет связи. Многие терминалы ходят в банк через интернет.» — our terminal thinking from frame 0
// («Терминал» 5651), fails on «нет» (5702). Then (5737) the line ТЕРМИНАЛ → БАНК over the internet, alive, packets; caption on «ходят» (5767).
const Terminal: React.FC = () => {
  const w = W("terminal");
  return (
    <IoGrade look="ui" id="a306">
      <IoBg glow={[40, 50]} />
      <Show to={w(5733)}>
        <PayTerminal x={560} y={560} h={800} thinkAt={-10} failAt={w(5702)} />
        <Caption text="ТЕРМИНАЛ ДУМАЕТ…" x={1000} y={380} at={-4} size={80} width={800} />
        <Caption text="НЕТ СВЯЗИ" x={1000} y={620} at={w(5702)} size={110} width={800} hl="НЕТ СВЯЗИ" hlColor={IO.off} />
      </Show>
      <Show from={w(5735)}>
        <AskLink from={[420, 560]} to={[1460, 560]} a="terminal" b="bank" la="ТЕРМИНАЛ" lb="БАНК" at={w(5737)} size={150} curve={-120} />
        <Tag text="ЧЕРЕЗ ИНТЕРНЕТ" x={940} y={380} at={w(5790)} size={46} dot={IO.net} anchor="center" />
        <Caption text="МНОГИЕ ТЕРМИНАЛЫ ХОДЯТ В БАНК ЧЕРЕЗ ИНТЕРНЕТ" x={960} y={830} at={w(5765)} size={68} width={1650} anchor="center" hl="ЧЕРЕЗ ИНТЕРНЕТ" />
      </Show>
    </IoGrade>
  );
};

// 3.07 «У крупных сетей бывают свои выделенные каналы.» — a supermarket aisle (Pixabay 20910). Tag on «крупных» (5833).
const Supermarket: React.FC = () => {
  const w = W("supermarket");
  return <Real id="a307" look="day" src="io/c3_supermarket.mp4" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="КРУПНЫЕ СЕТИ — СВОЙ КАНАЛ" x={140} y={820} at={w(5831)} size={88} width={1600} hl="СВОЙ КАНАЛ" hlColor={IO.works} />
  </>} />;
};

// 3.08 «У маленького магазина обычно нет.» — a small market stall (Pixabay 4730). Caption on «маленького» (5931).
const SmallShop: React.FC = () => {
  const w = W("smallshop");
  return <Real id="a308" look="day" src="io/c3_smallshop.mp4" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="МАЛЕНЬКИЙ МАГАЗИН — ОБЫЧНО НЕТ" x={140} y={820} at={w(5929)} size={88} width={1640} hl="ОБЫЧНО НЕТ" hlColor={IO.off} />
  </>} />;
};

// 3.09 SP7 «По данным Банка России, каждую секунду в стране около 2000 раз прикладывают карту,» — 2 000 dots fill in one second, again and
// again, from «секунду» (6070); «≈ 2 000» on «2000» (6113). Kicker «БАНК РОССИИ» on «банка» (6028).
const Taps: React.FC = () => {
  const w = W("taps");
  return (
    <IoGrade look="ui" id="a309">
      <IoBg glow={[30, 50]} />
      <Kicker text="ПО ДАННЫМ БАНКА РОССИИ" x={140} y={110} at={-4} size={48} color={IO.net} />
      <TapGrid x={140} y={220} at={w(6068)} cell={15} inAt={-10} />
      <BigNumber n="≈ 2 000" x={1000} y={360} at={w(6111)} size={190} label="оплат картой в секунду · Россия, наш расчёт по данным ЦБ, II кв. 2026" labelSize={42} labelWidth={820} />
    </IoGrade>
  );
};

// 3.10 «а это около 150 миллиардов рублей покупок за сутки.» — shoppers out of focus (Pixabay 3626). «≈ 150 млрд ₽» on «150» (6217).
const Shoppers: React.FC = () => {
  const w = W("shoppers");
  return <Real id="a310" look="day" src="io/c3_shoppers.mp4" top={<>
    <Darken side="all" a={0.45} />
    <BigNumber n="≈ 150 млрд ₽" x={140} y={620} at={w(6215)} size={150} label="покупок картой за сутки · наш расчёт" labelSize={44} labelWidth={1300} />
  </>} />;
};

// 3.11 SP8 «И это только карты. Кьюар-коды и переводы по номеру телефона тоже встанут.» — caption on «И это» (6323); our QR screen on
// «Кьюар» (6368), our transfer screen on «переводы» (6410); both grey out with ✕ on «встанут» (6470).
const Qr: React.FC = () => {
  const w = W("qr");
  return (
    <IoGrade look="ui" id="a311">
      <IoBg glow={[50, 50]} />
      <Caption text="И ЭТО ТОЛЬКО КАРТЫ" x={960} y={80} at={-4} size={76} width={1100} anchor="center" />
      <PayCard kind="qr" label="КОД ДЛЯ ОПЛАТЫ" x={640} y={560} at={-8} greyAt={w(6466)} w={400} />
      <PayCard kind="transfer" label="ПЕРЕВОД ПО НОМЕРУ" x={1280} y={560} at={w(6408)} greyAt={w(6470)} w={400} />
    </IoGrade>
  );
};

// 3.12 «Почему терминал сдаётся?» — the card tap again, another trim (Pixabay 209456, trim 2). Caption on «Почему» (6507).
const Tap2: React.FC = () => {
  const w = W("tap2");
  return <Real id="a312" look="day" src="io/c3_terminal.mp4" scale={[1.1, 1.18]} top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="ПОЧЕМУ ТЕРМИНАЛ СДАЁТСЯ?" x={140} y={820} at={w(6505)} size={92} width={1640} hl="СДАЁТСЯ?" hlColor={IO.off} />
  </>} />;
};

// 3.13 SP6 «При каждой покупке он спрашивает банк. Деньги есть? Карта не чужая? Без связи спросить некого.» — ТЕРМИНАЛ → БАНК alive from
// frame 0; questions on «Деньги» (6641), «карта» (6681); the line SNAPS on «некого» (6758); caption on «без связи» (6721).
// «Чип на карте умеет платить и без сети, но на небольшие суммы.» — then (6783) the card chip ✓ on «без сети» (6844), «небольшие» (6883).
const Ask: React.FC = () => {
  const w = W("ask");
  return (
    <IoGrade look="ui" id="a313">
      <IoBg glow={[50, 55]} />
      <Show to={w(6776)}>
        <AskLink from={[420, 620]} to={[1460, 620]} a="terminal" b="bank" la="ТЕРМИНАЛ" lb="БАНК" at={-30} size={150} curve={-120} breakAt={w(6756)} />
        <Kicker text="СПРАШИВАЕТ БАНК" x={140} y={110} at={w(6609)} size={52} color={IO.net} />
        <Tag text="ДЕНЬГИ ЕСТЬ?" x={560} y={290} at={w(6639)} size={50} dot={IO.net} />
        <Tag text="КАРТА НЕ ЧУЖАЯ?" x={960} y={370} at={w(6679)} size={50} dot={IO.net} />
        <Caption text="БЕЗ СВЯЗИ СПРОСИТЬ НЕКОГО" x={960} y={880} at={w(6719)} size={80} width={1600} anchor="center" hl="НЕКОГО" hlColor={IO.off} />
      </Show>
      <Show from={w(6779)}>
        <IconChip name="card" label="ЧИП НА КАРТЕ" x={520} y={500} at={w(6781)} size={170} color={IO.cash} ok={w(6842)} />
        <Caption text="ЧИП ПЛАТИТ И БЕЗ СЕТИ" x={820} y={360} at={w(6806)} size={84} width={880} hl="БЕЗ СЕТИ" hlColor={IO.works} />
        <Tag text="ТОЛЬКО НЕБОЛЬШИЕ СУММЫ" x={820} y={680} at={w(6881)} size={48} dot={IO.cash} />
      </Show>
    </IoGrade>
  );
};

// 3.14 «А в Испании этим пользовались в основном некоторые крупные магазины.» — a mall atrium (Pixabay 24114). Caption on «Испании» (6929).
const BigStore: React.FC = () => {
  const w = W("bigstore");
  return <Real id="a314" look="day" src="io/c3_bigstore.mp4" filter="blur(1.6px)" top={<>
    <Darken side="bottom" a={0.7} />
    <Kicker text="ИСПАНИЯ" x={140} y={700} at={w(6927)} size={52} color={IO.net} />
    <Caption text="ЧИПОМ ПОЛЬЗОВАЛИСЬ В ОСНОВНОМ КРУПНЫЕ МАГАЗИНЫ" x={140} y={780} at={w(6951)} size={72} width={1640} hl="КРУПНЫЕ МАГАЗИНЫ" />
  </>} />;
};

// 3.15 SP8 «В тот день картой там заплатили меньше половины обычного.» — two bars: «обычный день» 100 from frame 0, «28.04.2025» grows to 45
// with «−55 %» on «меньше» (7112); caption on «картой» (7073).
const Minus55: React.FC = () => {
  const w = W("minus55");
  return (
    <IoGrade look="ui" id="a315">
      <IoBg glow={[60, 50]} />
      <Caption text="МЕНЬШЕ ПОЛОВИНЫ ОБЫЧНОГО" x={140} y={330} at={w(7071)} size={84} width={640} hl="МЕНЬШЕ ПОЛОВИНЫ" hlColor={IO.off} />
      <Bars x={920} y={360} at={-10} max={100} h={440} items={[
        { label: "ОБЫЧНЫЙ ДЕНЬ", v: 100, text: "100 %", color: IO.net, at: -30 },
        { label: "28.04.2025", v: 45, text: "−55 %", color: IO.off, at: w(7110) },
      ]} />
      <Kicker text="оплат картой, Испания, 28.04.2025 (без света и связи)" x={960} y={960} at={w(7112)} size={40} color="rgba(255,255,255,.85)" anchor="center" />
    </IoGrade>
  );
};

// 3.16 «Правда, там пропал ещё и свет, и многие магазины закрылись.» — a dark, empty restaurant hall (Pixabay 1192). Tags on «пропал» (7198)
// and «многие» (7253).
const Closed: React.FC = () => {
  const w = W("closed");
  return <Real id="a316" look="night" src="io/c3_closed.mp4" filter="brightness(1.1)" top={<>
    <Darken side="bottom" a={0.5} />
    <Tag text="ПРОПАЛ ЕЩЁ И СВЕТ" x={140} y={840} at={w(7196)} size={56} dot={IO.off} />
    <Tag text="МНОГИЕ МАГАЗИНЫ ЗАКРЫЛИСЬ" x={140} y={950} at={w(7251)} size={56} dot={IO.off} />
  </>} />;
};

// 3.17 SP9 «А сами банки в Испании выдержали, сломалось последнее звено: связь от кассы до банка.» — КАССА → БАНК alive from frame 0;
// БАНК ✓ on «выдержали» (7367); «ПОСЛЕДНЕЕ ЗВЕНО» on «последнее» (7411); the line snaps on «связь» (7438), caption with it.
const LastLink: React.FC = () => {
  const w = W("lastlink");
  return (
    <IoGrade look="ui" id="a317">
      <IoBg glow={[50, 50]} />
      <LinkKeep from={[420, 560]} to={[1460, 560]} a="terminal" b="bank" la="КАССА" lb="БАНК" at={-30} okAt={w(7365)} breakAt={w(7436)} size={150} curve={-120}
        mid="ПОСЛЕДНЕЕ ЗВЕНО" midAt={w(7409)} />
      <Caption text="БАНКИ ВЫДЕРЖАЛИ" x={140} y={110} at={w(7335)} size={84} width={1200} hl="ВЫДЕРЖАЛИ" hlColor={IO.works} />
      <Caption text="СЛОМАЛАСЬ СВЯЗЬ ОТ КАССЫ ДО БАНКА" x={960} y={870} at={w(7436)} size={76} width={1650} anchor="center" hl="СЛОМАЛАСЬ" hlColor={IO.off} />
    </IoGrade>
  );
};

// 3.18 «Банкомат тоже выдаёт деньги, только когда связан с банком.» — hands counting cash (Pixabay 59139). Caption on «Банкомат» (7514).
const Cash: React.FC = () => {
  const w = W("cash");
  return <Real id="a318" look="day" src="io/c3_cash.mp4" filter="blur(1.2px)" top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="БАНКОМАТ ВЫДАЁТ ДЕНЬГИ, ЕСЛИ СВЯЗАН С БАНКОМ" x={140} y={780} at={w(7512)} size={76} width={1640} hl="ЕСЛИ СВЯЗАН С БАНКОМ" />
  </>} />;
};

// 3.19 SP9 «Пропала у него связь, не поможет и он.» — our ATM thinking from frame 0, «БАНКОМАТ НЕ РАБОТАЕТ» on «связь» (7666); caption on «не» (7686).
const Atm: React.FC = () => {
  const w = W("atm");
  return (
    <IoGrade look="ui" id="a319">
      <IoBg glow={[40, 50]} />
      <PayTerminal x={620} y={560} h={800} atm thinkAt={-10} failAt={w(7664)} failText={"БАНКОМАТ\nНЕ РАБОТАЕТ"} tilt={-3} />
      <Caption text="НЕ ПОМОЖЕТ И ОН" x={1060} y={480} at={w(7684)} size={96} width={760} hl="НЕ ПОМОЖЕТ" hlColor={IO.off} />
    </IoGrade>
  );
};

// 3.20 «Так что ваши 500 рублей теперь самые важные деньги этого дня.» — people walking a busy pavement (Pixabay 21782). Caption on «ваши»
// (7743); the HUD wallet glows on «500» (7752, clock.ts). Then silence to the П2 flash.
const Pavement: React.FC = () => {
  const w = W("pavement");
  return <Real id="a320" look="day" src="io/c3_pavement.mp4" top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="ВАШИ 500 ₽ — САМЫЕ ВАЖНЫЕ ДЕНЬГИ ДНЯ" x={140} y={790} at={w(7741)} size={88} width={1640} hl="500 ₽" hlColor={IO.cash} />
  </>} />;
};

export const SCENES: Record<string, React.FC> = {
  card: Card, madrid: Madrid, street: Street, taxi: Taxi, taxinight: TaxiNight, cardtap: CardTap, terminal: Terminal, supermarket: Supermarket,
  smallshop: SmallShop, taps: Taps, shoppers: Shoppers, qr: Qr, tap2: Tap2, ask: Ask, bigstore: BigStore, minus55: Minus55, closed: Closed,
  lastlink: LastLink, cash: Cash, atm: Atm, pavement: Pavement,
};
