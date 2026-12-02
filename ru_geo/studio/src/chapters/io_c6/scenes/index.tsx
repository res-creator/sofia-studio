import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { IoBg, IoGrade, Darken } from "../../../lib/io/Grade";
import { IconChip } from "../../../lib/io/Icons";
import { AskLink } from "../../../lib/io/Links";
import { BigNumber, Caption, IoChapterCard, Kicker, Tag } from "../../../lib/io/Type";
import { IO, clamp } from "../../../lib/io/theme";
import { PctRing, Photo, XChip, XRow, atOf } from "../../../lib/io/b/Kit";
import { SHOTS, FILM_FROM } from "../timeline";

const T = (id: string) => atOf(SHOTS, FILM_FROM, id);

// 6.00 card over the vintage radio (blurred). The HUD clock jumps to 18:00.
const Card: React.FC = () => <IoChapterCard number="6" title="18:00 · ЧТО РАБОТАЕТ" size={84}
  bg={<Footage src="io/c5_radio.mp4" scale={[1.1, 1.12]} vignette={0} />} />;

// 6.01 «Вечер. Откуда узнать, что вообще происходит?» — blocks of flats at dusk, windows lit (Pixabay 9400). Kicker from frame 0; caption on «Откуда» (406.94).
const Evening: React.FC = () => {
  const t = T("6.01");
  return (
    <IoGrade look="evening" id="g601" top={<>
      <Darken side="bottom" a={0.7} />
      <Kicker text="ВЕЧЕР" x={140} y={120} at={-12} size={64} color={IO.radio} />
      <Caption text="ОТКУДА УЗНАТЬ, ЧТО ПРОИСХОДИТ?" x={140} y={820} at={t(406.9)} size={88} width={1650} hl="ЧТО ПРОИСХОДИТ?" hlColor={IO.radio} />
    </>}>
      <Footage src="io/c6_windows.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 6.02 «Из радио. В Испании в тот самый день, по сообщениям информагентств,» — a vintage radio, dial glowing (Pixabay 171435). Radio chip ✓ on
// «радио» (409.92); tags on «Испании» (410.78) and «сообщениям» (412.20).
const Radio: React.FC = () => {
  const t = T("6.02");
  return (
    <IoGrade look="evening" id="g602" top={<>
      <Darken side="left" a={0.55} />
      <IconChip name="radio" label="РАДИО" x={330} y={420} at={-4} size={150} color={IO.works} ok={t(409.9)} />
      <Tag text="ИСПАНИЯ, 28.04.2025" x={140} y={790} at={t(410.7)} size={50} dot={IO.radio} />
      <Tag text="ПО СООБЩЕНИЯМ ИНФОРМАГЕНТСТВ" x={140} y={900} at={t(412.1)} size={46} dot={IO.radio} />
    </>}>
      <Footage src="io/c5_radio.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(1.2)" />
    </IoGrade>
  );
};

// 6.03 «приёмники на батарейках сметали с полок.» — a busy shop till, timelapse blur (Pixabay 21117, no faces readable). Caption from frame 0.
const Shop: React.FC = () => (
  <IoGrade look="day" id="g603" top={<>
    <Darken side="bottom" a={0.75} />
    <Caption text="ПРИЁМНИКИ НА БАТАРЕЙКАХ СМЕТАЛИ С ПОЛОК" x={140} y={780} at={-12} size={84} width={1650} hl="СМЕТАЛИ С ПОЛОК" hlColor={IO.radio} />
  </>}>
    <Footage src="io/c6_shop.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [-20, 0]]} vignette={0} filter="blur(3px)" />
  </IoGrade>
);

// 6.04 «Люди слушали новости в машинах» — evening traffic (Pixabay 19627). Caption on «слушали» (417.52).
const Cars: React.FC = () => {
  const t = T("6.04");
  return (
    <IoGrade look="evening" id="g604" top={<>
      <Darken side="bottom" a={0.7} />
      <Caption text="НОВОСТИ СЛУШАЛИ В МАШИНАХ" x={140} y={820} at={t(417.45)} size={88} width={1650} hl="В МАШИНАХ" hlColor={IO.radio} />
    </>}>
      <Footage src="io/c6_traffic.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 6.05 «и собирались вокруг старых приёмников прямо на улице.» — a pedestrian street from above, people far (Pixabay 2121). Caption on «вокруг» (419.86).
const Crowd: React.FC = () => {
  const t = T("6.05");
  return (
    <IoGrade look="day" id="g605" top={<>
      <Darken side="bottom" a={0.72} />
      <Caption text="СОБИРАЛИСЬ ВОКРУГ ПРИЁМНИКОВ НА УЛИЦЕ" x={140} y={780} at={t(419.8)} size={84} width={1650} hl="НА УЛИЦЕ" hlColor={IO.radio} />
    </>}>
      <Footage src="io/c6_crowd.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} filter="blur(3px)" />
    </IoGrade>
  );
};

// 6.06 «Как будто вернулось время, когда вся страна слушала одно и то же.» — the radio again (other trim). Kicker from frame 0; caption on
// «вся» (424.64). Text ends with the shot (426.90) — the music pause after it stays wordless.
const Nation: React.FC = () => {
  const t = T("6.06");
  return (
    <IoGrade look="evening" id="g606" top={<>
      <Darken side="bottom" a={0.65} />
      <Kicker text="КАК БУДТО ВЕРНУЛОСЬ ВРЕМЯ" x={140} y={120} at={-12} size={56} color={IO.radio} />
      <Caption text="ВСЯ СТРАНА СЛУШАЛА ОДНО И ТО ЖЕ" x={140} y={820} at={t(424.55)} size={88} width={1650} hl="ОДНО И ТО ЖЕ" hlColor={IO.radio} />
    </>}>
      <Footage src="io/c5_radio.mp4" startFrom={140} scale={[1.12, 1.2]} pan={[[20, 0], [-20, 0]]} vignette={0} filter="brightness(1.2)" />
    </IoGrade>
  );
};

// 6.07 MUSIC PAUSE: a candle flame (Pixabay 8389). No text.
const Candle: React.FC = () => (
  <IoGrade look="evening" id="g607">
    <Footage src="io/c6_candle.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-16, 0]]} vignette={0} />
  </IoGrade>
);

// 6.08 MUSIC PAUSE: the radio in the lamp-lit room (5.12 source, other trim). No text.
const Lamp: React.FC = () => (
  <IoGrade look="evening" id="g608">
    <Footage src="io/c5_radioroom.mp4" startFrom={150} scale={[1.12, 1.04]} pan={[[-20, 0], [10, 0]]} vignette={0} />
  </IoGrade>
);

// 6.09 «Старый приёмник сегодня ценнее телефона. Только батарейки к нему, скорее всего, придётся покупать из тех самых 500 рублей.» — 2D: the
// radio chip ✓ big vs the phone chip (struck on «телефона» 434.38); batteries pop on «батарейки» (435.46); caption on «покупать» (437.70) and a
// gold dashed line to the HUD wallet, which shrinks at 439.16 (clock.ts). No price on screen.
const Battery: React.FC = () => {
  const t = T("6.09"); const f = useCurrentFrame();
  const ln = interpolate(f, [t(438.3), t(439.1)], [0, 1], clamp);
  return (
    <IoGrade look="ui" id="g609">
      <IoBg glow={[35, 55]} />
      <Caption text="СТАРЫЙ ПРИЁМНИК ЦЕННЕЕ ТЕЛЕФОНА" x={140} y={110} at={-12} size={80} width={1300} hl="ЦЕННЕЕ" hlColor={IO.works} />
      <IconChip name="radio" label="ПРИЁМНИК" x={520} y={540} at={-8} size={200} color={IO.works} ok={4} />
      <IconChip name="phone" label="ТЕЛЕФОН" x={1140} y={560} at={-4} size={130} color={IO.net} gone={t(434.3)} />
      <XRow y={860} at={[t(435.4), t(435.7)]} names={["battery", "battery"]} cx={520} gap={220} size={90} colors={[IO.cash, IO.cash]} />
      <Caption text="БАТАРЕЙКИ — ИЗ ВАШЕГО КОШЕЛЬКА" x={860} y={800} at={t(437.65)} size={72} width={900} hl="ВАШЕГО КОШЕЛЬКА" hlColor={IO.cash} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d="M 1420 790 C 1560 600, 1660 460, 1700 330" fill="none" stroke={IO.cash} strokeWidth={6} strokeDasharray="14 14" pathLength={1}
          style={{ strokeDasharray: `${ln} 1` }} opacity={0.9} />
      </svg>
    </IoGrade>
  );
};

// 6.10 «Работает эфирное телевидение. 20 бесплатных каналов приходят по воздуху на обычную антенну.» — a TV transmitter tower at dusk (Pixabay
// 371751). Kicker from frame 0; «20 каналов» on «20» (443.02); antenna chip ✓ on «антенну» (446.14).
const Tv: React.FC = () => {
  const t = T("6.10");
  return (
    <IoGrade look="evening" id="g610" top={<>
      <Darken side="left" a={0.7} />
      <Kicker text="РАБОТАЕТ ЭФИРНОЕ ТВ" x={140} y={250} at={-12} size={56} color={IO.works} />
      <BigNumber n="20 каналов" x={140} y={350} at={t(442.95)} size={170} label="бесплатное эфирное ТВ (РТРС)" labelSize={44} labelWidth={1000} />
      <IconChip name="antenna" label="ОБЫЧНАЯ АНТЕННА" x={330} y={850} at={t(446.05)} size={100} color={IO.works} ok={t(446.4)} />
    </>}>
      <Footage src="io/c6_tvtower.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 6.11 «Работают наличные и бумажная карта. Домашний телефон на старой линии работает. Если он подключён через роутер, может замолчать.» —
// SP16 the green row: TV ✓ (from 0), cash ✓ «наличные» (448.22), map ✓ «бумажная» (449.20), landline ✓ «работает» (452.02), router ✕
// «роутер» (454.40). Two tags for the landline line.
const Works: React.FC = () => {
  const t = T("6.11");
  const at = [-8, t(448.15), t(449.15), t(450.55), t(453.8)];
  return (
    <IoGrade look="ui" id="g611">
      <IoBg glow={[50, 45]} />
      <Caption text="ЧТО РАБОТАЕТ" x={140} y={110} at={-12} size={96} width={1200} hl="РАБОТАЕТ" hlColor={IO.works} />
      <XRow y={500} at={at} names={["tv", "cash", "map", "landline", "router"]} labels={["ТВ", "НАЛИЧНЫЕ", "КАРТА", "ТЕЛЕФОН", "РОУТЕР"]} gap={330} size={120}
        colors={[IO.works, IO.works, IO.works, IO.works, IO.net]} ok={[2, at[1] + 8, at[2] + 8, t(452.0), undefined]} gone={[undefined, undefined, undefined, undefined, t(454.35)]} labelSize={40} />
      <Tag text="ДОМАШНИЙ ТЕЛЕФОН НА СТАРОЙ ЛИНИИ — РАБОТАЕТ" x={140} y={830} at={t(451.95)} size={46} dot={IO.works} />
      <Tag text="ЧЕРЕЗ РОУТЕР — МОЖЕТ ЗАМОЛЧАТЬ" x={140} y={940} at={t(454.35)} size={46} dot={IO.off} />
    </IoGrade>
  );
};

// 6.12 «Но мы-то знаем, что через сутки всё вернётся. А если нет?» — a dark ocean horizon (Pixabay 87211). First caption from frame 0, swapped
// for «А ЕСЛИ НЕТ?» on «А» (460.34).
const IfNot: React.FC = () => {
  const t = T("6.12");
  return (
    <IoGrade look="island" id="g612" top={<>
      <Darken side="bottom" a={0.6} />
      <Caption text="ЧЕРЕЗ СУТКИ ВСЁ ВЕРНЁТСЯ" x={140} y={820} at={-12} size={84} width={1650} out={t(460.2)} />
      <Caption text="А ЕСЛИ НЕТ?" x={960} y={440} at={t(460.3)} size={140} width={1600} anchor="center" hl="НЕТ?" hlColor={IO.off} />
    </>}>
      <Footage src="io/c6_sea.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 6.13 «В январе 22 года у берегов Тонги взорвался подводный вулкан.» — the eruption plume seen from the ISS, 16.01.2022 (NASA, public domain;
// from far, nothing on the ground). Kicker on «январе» (461.70); caption on «взорвался» (464.48).
const Tonga: React.FC = () => {
  const t = T("6.13");
  return (
    <IoGrade look="island" id="g613" top={<>
      <Darken side="bottom" a={0.55} />
      <Kicker text="ТОНГА · ЯНВАРЬ 2022" x={140} y={130} at={t(461.6)} size={60} color={IO.net} />
      <Caption text="ВЗОРВАЛСЯ ПОДВОДНЫЙ ВУЛКАН" x={140} y={720} at={t(464.4)} size={92} width={1650} hl="ПОДВОДНЫЙ ВУЛКАН" hlColor={IO.off} />
      <Tag text="ВИД С МКС · ФОТО НАСА" x={140} y={960} at={-8} size={38} dot={IO.net} />
      <Tag text="ОБЛАКО ПЕПЛА" x={860} y={400} at={t(462.4)} size={44} dot={IO.off} />
    </>}>
      <Photo src="img/io/b/c6_tonga_iss.jpg" scale={[1.02, 1.12]} pan={[[0, 0], [-30, 10]]} />
    </IoGrade>
  );
};

// 6.14 «Цунами смыло дома на нескольких островах, погибли люди.» — rough sea from far (Pixabay 233772); NO ruins, NO victims. Two quiet tags.
const Tsunami: React.FC = () => {
  const t = T("6.14");
  return (
    <IoGrade look="island" id="g614" top={<>
      <Darken side="bottom" a={0.6} />
      <Tag text="ЦУНАМИ НА НЕСКОЛЬКИХ ОСТРОВАХ" x={140} y={830} at={t(466.7)} size={50} dot={IO.off} />
      <Tag text="ПОГИБЛИ ЛЮДИ" x={140} y={950} at={t(469.55)} size={50} dot={IO.off} />
    </>}>
      <Footage src="io/c6_storm.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 6.15 «А ещё извержение перебило единственный кабель, который связывал страну с миром.» — 2D: the island → world line (alive from 0) SNAPS on
// «перебило» (471.32); caption on «единственный» (472.16).
const Cable: React.FC = () => {
  const t = T("6.15"); const f = useCurrentFrame();
  return (
    <IoGrade look="ui" id="g615">
      <IoBg glow={[40, 55]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 165], [1, 1.04], clamp)})` }}>
        <AskLink from={[400, 600]} to={[1420, 470]} a="island" b="globe" la="ТОНГА" lb="МИР" at={-24} breakAt={t(471.3)} size={140} curve={140} />
      </AbsoluteFill>
      <Caption text="ПЕРЕБИТ ЕДИНСТВЕННЫЙ КАБЕЛЬ" x={140} y={120} at={t(471.3)} size={84} width={1300} hl="ЕДИНСТВЕННЫЙ" hlColor={IO.off} />
      <Tag text="КОТОРЫЙ СВЯЗЫВАЛ СТРАНУ С МИРОМ" x={140} y={940} at={t(474.0)} size={46} dot={IO.net} />
    </IoGrade>
  );
};

// 6.16 «Нормальный интернет вернулся только через 38 дней.» — a ship at sea in silhouette (Pixabay 129181; the cable had to be repaired by sea).
// Kicker from frame 0; «38 дней» on «38» (478.42).
const Ship: React.FC = () => {
  const t = T("6.16");
  return (
    <IoGrade look="island" id="g616" top={<>
      <Darken side="left" a={0.6} />
      <Kicker text="ИНТЕРНЕТ ВЕРНУЛСЯ ТОЛЬКО ЧЕРЕЗ" x={140} y={260} at={-12} size={54} color={IO.net} />
      <BigNumber n="38 дней" x={140} y={360} at={t(478.35)} size={200} label="Тонга без полного интернета, 2022" labelSize={44} labelWidth={1000} />
    </>}>
      <Footage src="io/c6_ship.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 6.17 «Для многих семей Тонги очень важны переводы от родственников из-за границы.» — a tropical island from above (Pixabay 219241). Kicker
// from frame 0; caption on «переводы» (482.68).
const Island: React.FC = () => {
  const t = T("6.17");
  return (
    <IoGrade look="island" id="g617" top={<>
      <Darken side="bottom" a={0.68} />
      <Kicker text="ДЛЯ МНОГИХ СЕМЕЙ ТОНГИ" x={140} y={120} at={-12} size={58} color={IO.net} />
      <Caption text="ВАЖНЫ ПЕРЕВОДЫ ОТ РОДНЫХ ИЗ-ЗА ГРАНИЦЫ" x={140} y={800} at={t(482.6)} size={84} width={1650} hl="ПЕРЕВОДЫ" hlColor={IO.cash} />
    </>}>
      <Footage src="io/c6_island.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </IoGrade>
  );
};

// 6.18 «Всего это около 40 % ВВП страны. А сервисы денежных переводов первые недели просто не работали.» — 2D: the ring fills to ≈ 40 % on
// «около» (486.28 → 487.0); the transfer chip pops on «сервисы» (489.72) and is struck on «не работали» (492.98).
const Remit: React.FC = () => {
  const t = T("6.18");
  return (
    <IoGrade look="ui" id="g618">
      <IoBg glow={[30, 50]} />
      <Kicker text="ПЕРЕВОДЫ ИЗ-ЗА ГРАНИЦЫ" x={140} y={110} at={-12} size={56} color={IO.cash} />
      <PctRing x={480} y={540} r={200} pct={40} a={t(486.2)} b={t(487.1)} text="≈ 40 %" show={-8} />
      <div style={{ position: "absolute", left: 140, top: 820, width: 760, fontFamily: "Montserrat", fontWeight: 700, fontSize: 40, lineHeight: 1.2, color: "#fff",
        textShadow: "0 3px 14px rgba(0,0,0,.85)", opacity: interpolate(useCurrentFrame(), [t(486.6), t(487.0)], [0, 1], clamp) }}>
        к ВВП Тонги · Всемирный банк, 2022–2024</div>
      <XChip name="cash" label="ДЕНЕЖНЫЕ ПЕРЕВОДЫ" x={1300} y={470} at={t(489.65)} size={140} color={IO.cash} gone={t(492.9)} labelSize={42} />
      <Caption text="ПЕРВЫЕ НЕДЕЛИ НЕ РАБОТАЛИ" x={1300} y={760} at={t(491.95)} size={72} width={900} anchor="center" hl="НЕ РАБОТАЛИ" hlColor={IO.off} />
    </IoGrade>
  );
};

// 6.19 «Страна справилась,» — a calm ocean sunset (Pixabay 169443). Caption from frame 0.
const Coped: React.FC = () => (
  <IoGrade look="island" id="g619" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="СТРАНА СПРАВИЛАСЬ" x={140} y={820} at={-12} size={96} width={1650} hl="СПРАВИЛАСЬ" hlColor={IO.works} />
  </>}>
    <Footage src="io/c6_sunset.mp4" scale={[1.04, 1.08]} pan={[[0, 0], [-16, 0]]} vignette={0} />
  </IoGrade>
);

// 6.20 «но этот случай показал, как опасно, когда к миру ведёт одна нить.» — 2D: ONE thin line island → world, alive from frame 0; caption on
// «когда» (497.98); the line SNAPS on «нить» (499.52). Holds through the voice gap, П2 flash at 502.21.
const Thread: React.FC = () => {
  const t = T("6.20"); const f = useCurrentFrame();
  return (
    <IoGrade look="ui" id="g620">
      <IoBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 207], [1.04, 1])})` }}>
        <AskLink from={[360, 560]} to={[1460, 560]} a="island" b="globe" la="ТОНГА" lb="МИР" at={-24} breakAt={t(499.45)} size={130} curve={0} />
      </AbsoluteFill>
      <Kicker text="ЭТОТ СЛУЧАЙ ПОКАЗАЛ" x={140} y={120} at={-12} size={54} color={IO.net} />
      <Caption text="ОПАСНО, КОГДА К МИРУ ВЕДЁТ ОДНА НИТЬ" x={960} y={820} at={t(497.9)} size={84} width={1700} anchor="center" hl="ОДНА НИТЬ" hlColor={IO.off} />
    </IoGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, evening: Evening, radio: Radio, shop: Shop, cars: Cars, crowd: Crowd, nation: Nation, candle: Candle, lamp: Lamp, battery: Battery, tv: Tv,
  works: Works, ifnot: IfNot, tonga: Tonga, tsunami: Tsunami, cable: Cable, ship: Ship, island: Island, remit: Remit, coped: Coped, thread: Thread,
};
