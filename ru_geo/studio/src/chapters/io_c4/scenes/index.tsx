// io ch.4 «11:00 · АЭРОПОРТ И БОЛЬНИЦА» scenes (builder A). Event frames are FILM frames from internet_off/words.json, converted with W(shot).
import React from "react";
import { IoBg, IoGrade, Darken } from "../../../lib/io/Grade";
import { IconChip, IconRow } from "../../../lib/io/Icons";
import { BigNumber, Caption, Kicker, Tag } from "../../../lib/io/Type";
import { IO } from "../../../lib/io/theme";
import { DepBoard, ErrorWall, HandPass, Show, ToolChip } from "../../../lib/io/a/A";
import { Card as ChCard, Real, at } from "../../../lib/io/a/Ch";
import { SHOTS, FILM_FROM } from "../timeline";

const W = at(SHOTS, FILM_FROM);

const Card: React.FC = () => <ChCard n="4" title="11:00 · АЭРОПОРТ И БОЛЬНИЦА" src="io/c4_airport.mp4" />;

// 4.01 «Как такой день выглядит в больших системах, мир видел в июле 24-го,» — an airport window with travellers in silhouette (Pixabay 30870).
// Caption on «Как» (7943 → from frame 0), kicker «ИЮЛЬ 2024» on «июле» (8066).
const Airport: React.FC = () => {
  const w = W("airport");
  return <Real id="a401" look="day" src="io/c4_airport.mp4" filter="blur(1.5px)" top={<>
    <Darken side="bottom" a={0.7} />
    <Kicker text="ИЮЛЬ 2024" x={140} y={700} at={w(8064)} size={56} color={IO.net} />
    <Caption text="КАК ВЫГЛЯДИТ ТАКОЙ ДЕНЬ В БОЛЬШИХ СИСТЕМАХ" x={140} y={790} at={-4} size={80} width={1640} hl="В БОЛЬШИХ СИСТЕМАХ" />
  </>} />;
};

// 4.02 «тогда интернет даже не пропадал.» — an open-plan office (Pixabay 27091). Caption on «интернет» (8124), wifi chip ✓ on «пропадал» (8166).
const Office: React.FC = () => {
  const w = W("office");
  return <Real id="a402" look="day" src="io/c4_office.mp4" top={<>
    <Darken side="bottom" a={0.7} />
    <IconChip name="wifi" label="ИНТЕРНЕТ" x={1560} y={540} at={w(8116)} size={120} color={IO.net} ok={w(8164)} />
    <Caption text="ИНТЕРНЕТ ДАЖЕ НЕ ПРОПАДАЛ" x={140} y={820} at={w(8122)} size={88} width={1300} hl="НЕ ПРОПАДАЛ" hlColor={IO.works} />
  </>} />;
};

// 4.03 SP10 «Компания, которая защищает компьютеры от вирусов, выпустила обновление с ошибкой, и оно уронило по оценкам 8,5 миллионов компьютеров,»
// OUR monitors (no real screens) from frame 0. Shield «ЗАЩИТА ОТ ВИРУСОВ» on «Компания» (8192), update chip on «обновление» (8305), struck
// red on «с ошибкой» (8323); the monitors flip to OUR error card from «уронило» (8360); chips leave, «≈ 8,5 млн» on «8» (8398).
const Update: React.FC = () => {
  const w = W("update");
  return (
    <IoGrade look="ui" id="a403">
      <IoBg glow={[60, 55]} />
      <ErrorWall x={980} y={360} cols={5} rows={4} w={150} gap={18} at={-30} spreadAt={w(8358)} spreadDur={60} />
      <Show to={w(8388)}>
        <ToolChip g="shield" label="ЗАЩИТА ОТ ВИРУСОВ" x={480} y={330} at={w(8190)} size={130} color={IO.net} />
        <ToolChip g="update" label="ОБНОВЛЕНИЕ" x={480} y={720} at={w(8303)} size={130} color={IO.net} gone={w(8321)} />
      </Show>
      <BigNumber n="≈ 8,5 млн" x={140} y={420} at={w(8396)} size={140} label="компьютеров, оценка, 19.07.2024" labelSize={42} labelWidth={780} />
    </IoGrade>
  );
};

// 4.04 «а картина вышла та же.» — an airport crowd from behind (Pixabay 36510). Caption on «картина» (8482).
const Queue: React.FC = () => {
  const w = W("queue");
  return <Real id="a404" look="day" src="io/c4_queue.mp4" top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="А КАРТИНА ВЫШЛА ТА ЖЕ" x={140} y={820} at={w(8472)} size={92} width={1600} hl="ТА ЖЕ" hlColor={IO.off} />
  </>} />;
};

// 4.05 «В некоторых аэропортах посадочные талоны выписывали от руки.» — a hand writing with a pencil (Pixabay 8256). Kicker on «аэропортах»
// (8567), caption on «посадочные» (8588).
const HandWrite: React.FC = () => {
  const w = W("handwrite");
  return <Real id="a405" look="day" src="io/c4_handwrite.mp4" top={<>
    <Darken side="bottom" a={0.65} />
    <Kicker text="В НЕКОТОРЫХ АЭРОПОРТАХ" x={140} y={720} at={w(8565)} size={52} color={IO.works} />
    <Caption text="ПОСАДОЧНЫЕ ТАЛОНЫ — ОТ РУКИ" x={140} y={800} at={w(8586)} size={92} width={1640} hl="ОТ РУКИ" hlColor={IO.works} />
  </>} />;
};

// 4.06 SP11 «Один пассажир в Индии выложил фото и подписал: мой первый рукописный посадочный.» — OUR handwritten pass (no airline, no barcode),
// fields written one by one from frame 0; kicker on «Индии» (8713); the quote on «мой» (8780).
const Pass: React.FC = () => {
  const w = W("pass");
  return (
    <IoGrade look="ui" id="a406">
      <IoBg glow={[50, 45]} />
      <HandPass x={960} y={470} at={6} step={10} />
      <Kicker text="ПАССАЖИР В ИНДИИ ВЫЛОЖИЛ ФОТО" x={140} y={110} at={w(8711)} size={48} color={IO.works} />
      <Caption text="«МОЙ ПЕРВЫЙ РУКОПИСНЫЙ ПОСАДОЧНЫЙ»" x={960} y={830} at={w(8778)} size={76} width={1700} anchor="center" hl="РУКОПИСНЫЙ" hlColor={IO.works} />
    </IoGrade>
  );
};

// 4.07 «Одна американская авиакомпания за 5 дней отменила» — planes far on an apron (Pixabay 47339; no livery legible). Caption on «Одна»
// (8865), tag on «5» (8934).
const Planes: React.FC = () => {
  const w = W("planes");
  return <Real id="a407" look="day" src="io/c4_planes.mp4" scale={[1.06, 1.12]} filter="blur(3px)" top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="ОДНА АВИАКОМПАНИЯ ИЗ США" x={140} y={790} at={w(8863)} size={88} width={1600} />
    <Tag text="ЗА 5 ДНЕЙ" x={140} y={960} at={w(8932)} size={50} dot={IO.off} />
  </>} />;
};

// 4.08 SP11 «около 7000 рейсов и оценила ущерб примерно в полмиллиарда долларов.» — OUR departures board, rows flip whole to «ОТМЕНЁН»
// from «около» (8969); «≈ 7 000» on «7000» (8979); then (9080) it gives way to «≈ 500 млн $» on «полмиллиарда» (9089) with the ruble line.
const Board: React.FC = () => {
  const w = W("board");
  return (
    <IoGrade look="ui" id="a408">
      <IoBg glow={[40, 50]} />
      <DepBoard x={140} y={250} at={-20} w={780} cancelAt={[0, 1, 2, 3, 4, 5, 6].map((i) => w(8969) + i * 5)} />
      <Show to={w(9080)}>
        <BigNumber n="≈ 7 000" x={1000} y={380} at={w(8977)} size={170} label="рейсов отменено за 5 дней" labelSize={44} labelWidth={820} />
      </Show>
      <Show from={w(9086)}>
        <BigNumber n="≈ 500 млн $" x={1000} y={380} at={w(9087)} size={120} label="ущерб, оценка компании (≈ 40 млрд ₽ по курсу 01.12.2026)" labelSize={42} labelWidth={820} />
      </Show>
    </IoGrade>
  );
};

// 4.09 «Правда, другие авиакомпании поднялись за день-два.» — a plane taking off (Pixabay 166059, from 0.8 s, slowed, blurred: no livery). Tag on «другие» (9158).
const Takeoff: React.FC = () => {
  const w = W("takeoff");
  return <Real id="a409" look="day" src="io/c4_takeoff.mp4" scale={[1.04, 1.12]} startFrom={24} rate={0.75} filter="blur(2.5px)" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="ДРУГИЕ ПОДНЯЛИСЬ ЗА 1–2 ДНЯ" x={140} y={820} at={w(9156)} size={88} width={1640} hl="ЗА 1–2 ДНЯ" hlColor={IO.works} />
  </>} />;
};

// 4.10 «У этой дольше всех не оживала своя система расписания экипажей.» — an empty airport walkway (Pixabay 3593). Caption on «дольше» (9265).
const Crew: React.FC = () => {
  const w = W("crew");
  return <Real id="a410" look="day" src="io/c4_escalator.mp4" top={<>
    <Darken side="bottom" a={0.65} />
    <Caption text="ДОЛЬШЕ ВСЕХ НЕ ОЖИВАЛО РАСПИСАНИЕ ЭКИПАЖЕЙ" x={140} y={780} at={w(9263)} size={80} width={1640} hl="НЕ ОЖИВАЛО" hlColor={IO.off} />
  </>} />;
};

// 4.11 «В Германии университетская клиника в двух городах отменила на день все плановые операции,» — an empty dim corridor (Pixabay 20837,
// no patients). Kicker on «Германии» (9407), caption on «отменила» (9492).
const Clinic: React.FC = () => {
  const w = W("clinic");
  return <Real id="a411" look="night" src="io/c4_hallway.mp4" filter="brightness(1.4)" top={<>
    <Darken side="bottom" a={0.55} />
    <Kicker text="ГЕРМАНИЯ · КЛИНИКА В ДВУХ ГОРОДАХ" x={140} y={720} at={w(9405)} size={48} color={IO.net} />
    <Caption text="ОТМЕНИЛА ВСЕ ПЛАНОВЫЕ ОПЕРАЦИИ" x={140} y={800} at={w(9490)} size={88} width={1640} hl="ОТМЕНИЛА" hlColor={IO.off} />
  </>} />;
};

// 4.12 SP12 «больше 130. Экстренных больных, по словам клиники, принимали.» — «≈ 137» on «больше» (9571); the hospital chip with a green ✓ on
// «Экстренных» (9619) / «принимали» (9691).
const Ops: React.FC = () => {
  const w = W("ops");
  return (
    <IoGrade look="ui" id="a412">
      <IoBg glow={[50, 40]} />
      <BigNumber n="≈ 137" x={960} y={200} at={-3} size={220} anchor="center" label="плановых операций отменено за день, Германия" labelSize={44} labelWidth={1200} />
      <IconChip name="hospital" label="ЭКСТРЕННЫХ ПРИНИМАЛИ" x={960} y={740} at={w(9617)} size={130} color={IO.works} ok={w(9689)} />
    </IoGrade>
  );
};

// 4.13 «Электронные медкарты, запись к врачу, рецепты споткнутся и у нас.» — hands at a keyboard with a pen (Pixabay 1046). Three chips on the
// three words (9725, 9770, 9808), all struck on «споткнутся» (9825); caption with it.
const Records: React.FC = () => {
  const w = W("records");
  return <Real id="a413" look="day" src="io/c4_keyboard.mp4" top={<>
    <Darken side="all" a={0.5} />
    <IconRow y={400} at={[w(9723), w(9768), w(9806)]} names={["laptop", "clock", "ticket"]} labels={["МЕДКАРТЫ", "ЗАПИСЬ К ВРАЧУ", "РЕЦЕПТЫ"]} gone={[w(9823), w(9827), w(9831)]}
      size={120} gap={460} />
    <Caption text="СПОТКНУТСЯ И У НАС" x={960} y={790} at={w(9823)} size={92} width={1600} anchor="center" hl="СПОТКНУТСЯ" hlColor={IO.off} />
  </>} />;
};

// 4.14 «Если вы сегодня записаны к врачу, скорее всего, он вас примет, только запишет всё ручкой.» — a doctor in scrubs, torso only
// (Pixabay 133903, no face). Caption on «скорее» (9941); pen chip ✓ on «ручкой» (10026).
const Doctor: React.FC = () => {
  const w = W("doctor");
  return <Real id="a414" look="day" src="io/c4_doctor.mp4" top={<>
    <Darken side="bottom" a={0.65} />
    <IconChip name="pen" label="РУЧКОЙ" x={1560} y={540} at={w(10020)} size={130} color={IO.works} ok={w(10030)} />
    <Caption text="ВРАЧ, СКОРЕЕ ВСЕГО, ПРИМЕТ" x={140} y={820} at={w(9939)} size={88} width={1300} hl="ПРИМЕТ" hlColor={IO.works} />
  </>} />;
};

// 4.15 «А скорую по-прежнему вызывают обычным звонком.» — an old telephone (Pixabay 119507). Caption on «скорую» (10058), landline ✓ on «звонком» (10128).
const PhoneS: React.FC = () => {
  const w = W("phone");
  return <Real id="a415" look="day" src="io/c4_phone.mp4" top={<>
    <Darken side="bottom" a={0.65} />
    <IconChip name="landline" label="ЗВОНОК" x={1560} y={540} at={w(10095)} size={130} color={IO.works} ok={w(10126)} />
    <Caption text="СКОРУЮ ВЫЗЫВАЮТ ОБЫЧНЫМ ЗВОНКОМ" x={140} y={820} at={w(10056)} size={84} width={1300} hl="ОБЫЧНЫМ ЗВОНКОМ" hlColor={IO.works} />
  </>} />;
};

// 4.16 «А днём сломается то, чего вы обычно даже не видите.» — a glass tower reflecting the sky (Pixabay 339317). Caption on «днём» (10170), gone by the pause (10263).
const Towers: React.FC = () => {
  const w = W("towers");
  return <Real id="a416" look="day" src="io/c4_skyline.mp4" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="А ДНЁМ СЛОМАЕТСЯ ТО, ЧЕГО ВЫ НЕ ВИДИТЕ" x={140} y={790} at={w(10168)} size={88} width={1640} hl="НЕ ВИДИТЕ" out={w(10258)} />
  </>} />;
};

// 4.17–4.19 MUSIC PAUSE (no text): glass facades + clouds (287390) → clouds (3186) → roofs from above (4385) → П2 flash.
const Glass: React.FC = () => <Real id="a417" look="day" src="io/c4_glass.mp4" scale={[1.05, 1.12]} />;
const Clouds: React.FC = () => <Real id="a418" look="day" src="io/c4_clouds.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [30, 0]]} />;
const Roofs: React.FC = () => <Real id="a419" look="day" src="io/c4_roofs.mp4" scale={[1.04, 1.12]} />;

export const SCENES: Record<string, React.FC> = {
  card: Card, airport: Airport, office: Office, update: Update, queue: Queue, handwrite: HandWrite, pass: Pass, planes: Planes, board: Board,
  takeoff: Takeoff, crew: Crew, clinic: Clinic, ops: Ops, records: Records, doctor: Doctor, phone: PhoneS, towers: Towers, glass: Glass, clouds: Clouds,
  roofs: Roofs,
};
