// io ch.2 «07:00 · КАК ДОБРАТЬСЯ» scenes (builder A). Event frames are FILM frames from internet_off/words.json, converted with W(shot).
import React from "react";
import { IoBg, IoGrade, Darken } from "../../../lib/io/Grade";
import { Phone, TaxiScreen, MapScreen, SubscribeCard } from "../../../lib/io/Phone";
import { PayTerminal } from "../../../lib/io/Terminal";
import { AskLink } from "../../../lib/io/Links";
import { IconChip } from "../../../lib/io/Icons";
import { Caption, Kicker, Tag } from "../../../lib/io/Type";
import { IO } from "../../../lib/io/theme";
import { SatBeam } from "../../../lib/io/a/A";
import { Card as ChCard, Real, at } from "../../../lib/io/a/Ch";
import { SHOTS, FILM_FROM } from "../timeline";

const W = at(SHOTS, FILM_FROM);

const Card: React.FC = () => <ChCard n="2" title="07:00 · КАК ДОБРАТЬСЯ" src="io/c2_morning.mp4" />;

// 2.01 «Утро. Вы открываете» — the alarm clock at 7:00 from the end of Pixabay 729 (c0 used its start). Kicker on «Утро» (3401).
const Alarm: React.FC = () => {
  const w = W("alarm");
  return <Real id="a201" look="night" src="io/c2_alarm.mp4" filter="brightness(1.3)" scale={[1.08, 1.14]} rate={0.75} startFrom={13} top={<>
    <Darken side="bottom" a={0.5} />
    <Kicker text="УТРО" x={140} y={860} at={w(3398)} size={84} color={IO.cash} />
  </>} />;
};

// 2.02 SP4 «приложение такси. Пусто. Водитель не видит заказ, а вы не видите водителя.» — our taxi app from frame 0: the car fades on «Пусто»
// (3491), «Нет связи» on «не видит» (3532). ВЫ → ВОДИТЕЛЬ line on «Водитель» (3518) snaps on «не видите» (3571); caption on «Водитель».
const Taxi: React.FC = () => {
  const w = W("taxi");
  return (
    <IoGrade look="ui" id="a202">
      <IoBg glow={[35, 50]} />
      <Phone x={500} y={540} h={860} tilt={-3}><TaxiScreen fadeAt={w(3489)} failAt={w(3530)} /></Phone>
      <Kicker text="ПРИЛОЖЕНИЕ ТАКСИ" x={900} y={120} at={-4} size={52} color={IO.net} />
      <Caption text="ПУСТО" x={900} y={190} at={w(3489)} size={96} width={560} hlColor={IO.off} hl="ПУСТО" />
      <AskLink from={[1020, 600]} to={[1560, 520]} a="person" b="taxi" la="ВЫ" lb="ВОДИТЕЛЬ" at={w(3512)} size={110} curve={-90} breakAt={w(3569)} />
      <Caption text="ВОДИТЕЛЬ НЕ ВИДИТ ЗАКАЗ" x={900} y={860} at={w(3516)} size={70} width={900} />
    </IoGrade>
  );
};

// 2.03 «Завтрак с доставкой тоже не приедет, заявку некуда отправить.» — a steaming coffee (Pixabay 3158). Caption on «Завтрак» (3613);
// the delivery bag chip on «доставкой» (3632) gets the red ✕ on «некуда» (3703).
const Coffee: React.FC = () => {
  const w = W("coffee");
  return <Real id="a203" look="evening" src="io/c2_coffee.mp4" top={<>
    <Darken side="bottom" a={0.65} />
    <IconChip name="bag" label="ДОСТАВКА" x={1560} y={560} at={w(3630)} size={130} color={IO.net} gone={w(3701)} />
    <Caption text="ЗАВТРАК С ДОСТАВКОЙ НЕ ПРИЕДЕТ" x={140} y={820} at={w(3611)} size={84} width={1300} hl="НЕ ПРИЕДЕТ" hlColor={IO.off} />
  </>} />;
};

// 2.04 «А курьер, который в обычный день развозит заказ за заказом,» — a cyclist from behind in an autumn park (Pixabay 186364, no face).
// Kicker on «курьер» (3748), caption on «развозит» (3798).
const Courier: React.FC = () => {
  const w = W("courier");
  return <Real id="a204" look="day" src="io/c2_courier.mp4" top={<>
    <Darken side="bottom" a={0.6} />
    <Kicker text="КУРЬЕР" x={140} y={740} at={w(3746)} size={56} color={IO.cash} />
    <Caption text="ОБЫЧНО — ЗАКАЗ ЗА ЗАКАЗОМ" x={140} y={820} at={w(3796)} size={88} width={1600} />
  </>} />;
};

// 2.05 «сегодня не получит ни одного. Мы к нему ещё вернёмся.» — a parked bike in the grass (Pixabay 165675). Caption on «сегодня» (3845),
// tag on «Мы» (3910).
const IdleBike: React.FC = () => {
  const w = W("idlebike");
  return <Real id="a205" look="day" src="io/c2_idlebike.mp4" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="СЕГОДНЯ — НИ ОДНОГО ЗАКАЗА" x={140} y={800} at={w(3843)} size={88} width={1600} hl="НИ ОДНОГО" hlColor={IO.off} />
    <Tag text="МЫ К НЕМУ ЕЩЁ ВЕРНЁМСЯ" x={140} y={960} at={w(3908)} size={46} dot={IO.cash} />
  </>} />;
};

// 2.06 «Зато навигатор не совсем ослеп.» — cars on a road (Pixabay 2165). Caption on «навигатор» (3986).
const Highway: React.FC = () => {
  const w = W("highway");
  return <Real id="a206" look="day" src="io/c2_highway.mp4" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="НАВИГАТОР НЕ СОВСЕМ ОСЛЕП" x={140} y={820} at={w(3984)} size={88} width={1600} hl="НЕ СОВСЕМ" hlColor={IO.works} />
  </>} />;
};

// 2.07 SP4 «Спутники шлют сигнал прямо с орбиты, интернет им не нужен. Синяя точка найдётся, пусть и не сразу, но вокруг неё пусто.»
// Our map on the phone from frame 0 (searching ring). Satellite + green waves on «Спутники» (4039), ✓ on «не нужен» (4139); the wifi chip
// struck on «Интернет» (4107). The dot fixes after «найдётся … не сразу» (4218); caption «ВОКРУГ ПУСТО» on «вокруг» (4246).
const MapS: React.FC = () => {
  const w = W("map");
  return (
    <IoGrade look="ui" id="a207">
      <IoBg glow={[60, 50]} />
      <Phone x={1280} y={560} h={860} tilt={2}><MapScreen fixAt={w(4216)} /></Phone>
      <SatBeam sx={360} sy={260} tx={1100} ty={520} at={w(4037)} okAt={w(4137)} />
      <IconChip name="wifi" label="ИНТЕРНЕТ" x={360} y={640} at={w(4100)} size={110} color={IO.net} gone={w(4110)} />
      <Caption text="ВОКРУГ ТОЧКИ ПУСТО" x={140} y={880} at={w(4244)} size={72} width={860} hl="ПУСТО" hlColor={IO.off} />
    </IoGrade>
  );
};

// 2.08 «Вы знаете, где вы, просто вокруг вас ничего нет.» — driving into fog (Pixabay 800). Caption on «Вы знаете» (4295).
const Fog: React.FC = () => {
  const w = W("fog");
  return <Real id="a208" look="day" src="io/c2_fogdrive.mp4" top={<>
    <Darken side="bottom" a={0.55} />
    <Caption text="ВЫ ЗНАЕТЕ, ГДЕ ВЫ. ВОКРУГ — НИЧЕГО" x={140} y={820} at={w(4293)} size={84} width={1640} hl="НИЧЕГО" hlColor={IO.off} />
  </>} />;
};

// 2.09 «Скачали карту заранее? Вам повезло.» — the same phone, the dot already fixed; the map fills on «карту» (4415); the map chip ✓ on
// «повезло» (4460); caption on «вам» (4451).
const MapFill: React.FC = () => {
  const w = W("mapfill");
  return (
    <IoGrade look="ui" id="a209">
      <IoBg glow={[60, 50]} />
      <Phone x={1280} y={560} h={860} tilt={2}><MapScreen fixAt={-40} fillAt={w(4413)} /></Phone>
      <IconChip name="map" label="КАРТА ЗАРАНЕЕ" x={520} y={420} at={-4} size={140} color={IO.works} ok={w(4458)} />
      <Caption text="СКАЧАЛИ ЗАРАНЕЕ? ПОВЕЗЛО" x={140} y={760} at={w(4449)} size={80} width={860} hl="ПОВЕЗЛО" hlColor={IO.works} />
    </IoGrade>
  );
};

// 2.10 «Такси можно поймать рукой, как 20 лет назад,» — taxis passing, out of focus (Pixabay 7709). Caption on «Такси» (4496).
const Taxis: React.FC = () => {
  const w = W("taxis");
  return <Real id="a210" look="day" src="io/c2_taxis.mp4" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="ТАКСИ — РУКОЙ, КАК 20 ЛЕТ НАЗАД" x={140} y={820} at={w(4494)} size={88} width={1640} hl="РУКОЙ" />
  </>} />;
};

// 2.11 «но платить, скорее всего, придётся наличными.» — street traffic bokeh (Pixabay 3184). Caption on «платить» (4598); cash chip on
// «наличными» (4645).
const Cash: React.FC = () => {
  const w = W("cash");
  return <Real id="a211" look="day" src="io/c2_taxiblur.mp4" top={<>
    <Darken side="bottom" a={0.6} />
    <IconChip name="cash" label="НАЛИЧНЫЕ" x={1560} y={560} at={w(4643)} size={130} color={IO.cash} />
    <Caption text="ПЛАТИТЬ — СКОРЕЕ ВСЕГО НАЛИЧНЫМИ" x={140} y={820} at={w(4596)} size={84} width={1300} hl="НАЛИЧНЫМИ" hlColor={IO.cash} />
  </>} />;
};

// 2.12 «А у вас 500 рублей на весь день. Ехать или идти пешком?» — feet on a city pavement (Pixabay 7713). Caption on «500» (4688; the HUD
// wallet shakes here and on «Ехать» 4754, clock.ts); tags on «Ехать» (4754) and «идти» (4777).
const Walk: React.FC = () => {
  const w = W("walk");
  return <Real id="a212" look="day" src="io/c2_walk.mp4" top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="500 ₽ НА ВЕСЬ ДЕНЬ" x={140} y={760} at={w(4686)} size={96} width={1400} hl="500 ₽" hlColor={IO.cash} />
    <Tag text="ЕХАТЬ?" x={140} y={950} at={w(4752)} size={50} dot={IO.cash} />
    <Tag text="ИДТИ ПЕШКОМ?" x={430} y={950} at={w(4775)} size={50} dot={IO.works} />
  </>} />;
};

// 2.13 SP5 «Кстати, кнопка «Подписаться» тоже работает только через интернет. Нажмите, пока он есть.» — our terminal spinning (never
// finishes) + OUR subscribe card (no platform UI); caption on «кнопка» (4853); pressed on «Нажмите» (4943), second caption with it.
const Subscribe: React.FC = () => {
  const w = W("subscribe");
  return (
    <IoGrade look="ui" id="a213">
      <IoBg glow={[55, 55]} />
      <PayTerminal x={300} y={600} h={620} thinkAt={-10} amount="" />
      <SubscribeCard x={1130} y={560} at={-6} pressAt={w(4943)} scale={0.95} />
      <Caption text="«ПОДПИСАТЬСЯ» — ТОЖЕ ЧЕРЕЗ ИНТЕРНЕТ" x={640} y={150} at={w(4851)} size={70} width={840} />
      <Caption text="НАЖМИТЕ, ПОКА ОН ЕСТЬ" x={640} y={780} at={w(4941)} size={80} width={1100} hl="ПОКА ОН ЕСТЬ" hlColor={IO.cash} />
    </IoGrade>
  );
};

// 2.14 (no voice) a morning street (Pixabay 199) → П2 flash into «09:00».
const Morning: React.FC = () => <Real id="a214" look="day" src="io/c2_morning.mp4" filter="blur(1.5px)" scale={[1.04, 1.1]} />;

export const SCENES: Record<string, React.FC> = {
  card: Card, alarm: Alarm, taxi: Taxi, coffee: Coffee, courier: Courier, idlebike: IdleBike, highway: Highway, map: MapS, fog: Fog, mapfill: MapFill,
  taxis: Taxis, cash: Cash, walk: Walk, subscribe: Subscribe, morning: Morning,
};
