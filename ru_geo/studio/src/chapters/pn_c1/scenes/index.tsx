// pn ch.1 «КТО СПИТ» scenes (builder A). Event frames: chapter-local word frames from people_now/words.json (round(s × 30) − 1617) via L(shot)(c).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { PnGrade, PnBg, Darken } from "../../../lib/pn/Grade";
import { NightMap, MapFrame, mapXY } from "../../../lib/pn/NightMap";
import { CityClock } from "../../../lib/pn/Clock";
import { IconChip } from "../../../lib/pn/Icons";
import { DotGrid } from "../../../lib/pn/DotGrid";
import { BigNumber, Caption, Kicker, PnChapterCard, Strike, Tag } from "../../../lib/pn/Type";
import { PN, clamp, ease, kf, rng } from "../../../lib/pn/theme";
import { CamMap, FlyDots, HandsClock, Lead, MW, Pin, PopDots, SegBar, SubscribeBtn, ZoneStripes, camAt, scr } from "../../../lib/pn/a/A";
import { SHOTS } from "../timeline";

const L = (name: string) => { const s = SHOTS.find((x) => x.name === name)!; return (c: number) => c - s.from; };
const Out: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const f = useCurrentFrame(); return <div style={{ position: "absolute", inset: 0, opacity: interpolate(f, [at, at + 8], [1, 0], clamp) }}>{children}</div>;
};
const In: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const f = useCurrentFrame(); return <div style={{ position: "absolute", inset: 0, opacity: interpolate(f, [at, at + 10], [0, 1], clamp) }}>{children}</div>;
};
const Src: React.FC<{ text: string; at?: number }> = ({ text, at = 0 }) => <Kicker text={text} x={1840} y={990} at={at} size={38} color="rgba(255,255,255,.7)" anchor="right" />;

// 1.00 card over the blurred night map.
const Card: React.FC = () => <PnChapterCard number="1" title="КТО СПИТ" size={96} bg={<MapFrame focus={[0, 20]} zoom={[1, 1]} drift={[0, 0]} dur={30}><NightMap id="c1card" w={MW} /></MapFrame>} />;

// 1.01 SP1 «В Москве полдень, в Лондоне девять утра. А в Нью-Йорке четыре часа ночи, в Лос-Анджелесе час ночи, в Сан-Паулу шесть утра.»
// The night map; each city's clock pops on its word (Москве 36, Лондоне 75, Нью 129, Лос 187, Сан 242). São Paulo at 06:00 is already past
// sunrise (≈ 05:15 in December) — the map shows it in daylight, so its clock carries the sun.
const C1 = { focus: [0, 20] as [number, number], zoom: [1.0, 1.04] as [number, number], dur: 270 };
const Clocks: React.FC = () => {
  const f = useCurrentFrame(); const l = L("clocks"); const cam = camAt(f, C1);
  const city = (lat: number, lon: number) => scr(cam, lat, lon);
  const M = city(55.75, 37.6), Lo = city(51.5, -0.1), N = city(40.7, -74), LA = city(34, -118.2), SP = city(-23.5, -46.6);
  return (
    <PnGrade look="map" id="a101" top={<>
      <Lead x1={M.x} y1={M.y} x2={1300} y2={150} at={l(34)} />
      <Lead x1={Lo.x} y1={Lo.y} x2={930} y2={215} at={l(73)} />
      <Lead x1={N.x} y1={N.y} x2={600} y2={330} at={l(127)} />
      <Lead x1={LA.x} y1={LA.y} x2={300} y2={470} at={l(185)} />
      <Lead x1={SP.x} y1={SP.y} x2={790} y2={760} at={l(240)} />
      <Pin x={M.x} y={M.y} at={l(34)} color={PN.life} /><Pin x={Lo.x} y={Lo.y} at={l(73)} color={PN.life} />
      <Pin x={N.x} y={N.y} at={l(127)} color={PN.sleep} /><Pin x={LA.x} y={LA.y} at={l(185)} color={PN.sleep} /><Pin x={SP.x} y={SP.y} at={l(240)} color={PN.life} />
      <CityClock x={1300} y={150} at={l(34)} city="МОСКВА" time="12:00" size={50} />
      <CityClock x={930} y={215} at={l(73)} city="ЛОНДОН" time="09:00" size={50} anchor="right" />
      <CityClock x={600} y={330} at={l(127)} city="НЬЮ-ЙОРК" time="04:00" night size={50} />
      <CityClock x={110} y={470} at={l(185)} city="ЛОС-АНДЖЕЛЕС" time="01:00" night size={50} />
      <CityClock x={790} y={760} at={l(240)} city="САН-ПАУЛУ" time="06:00" size={50} />
    </>}>
      <CamMap cam={cam}><NightMap id="m101" w={MW} /></CamMap>
    </PnGrade>
  );
};

// 1.02 «Мы взяли каждую страну, её часовой пояс и обычный сон:» — the same map; 24 time-zone bands draw left→right on «часовой пояс» (371),
// chips globe/clock/moon on «страну» (341), «пояс» (385), «сон» (419).
const Zones: React.FC = () => {
  const f = useCurrentFrame(); const l = L("zones");
  const cam = camAt(f, { focus: [0, 20], zoom: [1.04, 1.08], dur: 135 });
  const p = interpolate(f, [l(330), l(392)], [0, 1], clamp);
  return (
    <PnGrade look="map" id="a102" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(3,6,14,.85) 0%, rgba(3,6,14,.5) 22%, rgba(0,0,0,0) 40%)" }} />
      <Kicker text="НАША МОДЕЛЬ СНА" x={960} y={110} at={l(310)} size={60} anchor="center" />
      <IconChip name="globe" label="КАЖДАЯ СТРАНА" x={520} y={850} at={l(339)} size={100} color={PN.sky} />
      <IconChip name="clock" label="ЧАСОВОЙ ПОЯС" x={960} y={850} at={l(383)} size={100} color={PN.life} />
      <IconChip name="moon" label="ОБЫЧНЫЙ СОН" x={1400} y={850} at={l(417)} size={100} color={PN.sleep} />
    </>}>
      <CamMap cam={cam}><NightMap id="m102" w={MW}><ZoneStripes p={p} /></NightMap></CamMap>
    </PnGrade>
  );
};

// 1.03 «взрослые ложатся около одиннадцати и спят часов семь-восемь, дети дольше.» — night towers (real, New York), the clock turns to 23:00
// on «одиннадцати» (478); tags on «семь-восемь» (538) and «дети» (573).
const Window: React.FC = () => {
  const f = useCurrentFrame(); const l = L("window");
  return (
    <PnGrade look="night" id="a103" top={<>
      <Darken side="right" a={0.75} />
      <Kicker text="ВЗРОСЛЫЕ ЛОЖАТСЯ ОКОЛО" x={1460} y={130} at={l(440)} size={50} anchor="center" />
      <HandsClock x={1460} y={420} h={kf(f, [[0, 21.4], [l(478), 23]], ease.out)} size={280} label="23:00" labelAt={l(476)} color={PN.sleep} night />
      <Tag text="СПЯТ 7–8 ЧАСОВ" x={1460} y={740} at={l(536)} size={54} dot={PN.sleep} anchor="center" />
      <Tag text="ДЕТИ — ДОЛЬШЕ" x={1460} y={840} at={l(571)} size={54} dot={PN.life} anchor="center" />
    </>}>
      <Footage src="pn/c1_nyc_night.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(1.45) contrast(1.1)" />
    </PnGrade>
  );
};

// 1.04 «Модель упрощённая, без ночных смен и дневного сна.» — a plant working at night (real); two chips struck: «НОЧНЫЕ СМЕНЫ» on «смен» (673),
// «ДНЕВНОЙ СОН» on «сна» (710).
const Model: React.FC = () => {
  const l = L("model");
  return (
    <PnGrade look="night" id="a104" top={<>
      <Darken a={0.4} />
      <Kicker text="МОДЕЛЬ УПРОЩЁННАЯ:" x={960} y={180} at={l(609)} size={66} anchor="center" />
      <IconChip name="work" label="НОЧНЫЕ СМЕНЫ" x={640} y={560} at={l(652)} size={140} color={PN.under} />
      <IconChip name="bed" label="ДНЕВНОЙ СОН" x={1280} y={560} at={l(690)} size={140} color={PN.life} />
      <Strike x={470} y={685} w={340} at={l(675)} color={PN.care} />
      <Strike x={1110} y={685} w={340} at={l(712)} color={PN.care} />
      <Kicker text="НЕ УЧИТЫВАЕМ" x={960} y={850} at={l(714)} size={50} color={PN.care} anchor="center" />
    </>}>
      <Footage src="pn/c1_factory_night.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 1.05 SP2 «Вышло, что спит около миллиарда человек. При разных допущениях от 11 до 14 %, примерно каждый восьмой.» — people-dots on the map,
// night-side ones turn indigo on «спит» (759); ≈ 1 млрд on «миллиарда» (779); 11–14 % on «11» (869); then 100 dots, 12 lit: «1 из 8» on «каждый» (947).
const Billion: React.FC = () => {
  const f = useCurrentFrame(); const l = L("billion");
  const cam = camAt(f, { focus: [0, 20], zoom: [1.0, 1.03], dur: 263 });
  const sw = l(918);
  return (
    <PnGrade look="map" id="a105" top={<>
      <Out at={sw}>
        <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(3,6,14,.9) 0%, rgba(3,6,14,.55) 25%, rgba(0,0,0,0) 45%)" }} />
        <BigNumber n="≈ 1 млрд" x={140} y={790} at={l(777)} size={140} label="спят в 12:00 по Москве, среда" labelSize={40} labelWidth={900} />
        <Tag text="11–14 % ПРИ РАЗНЫХ ДОПУЩЕНИЯХ" x={140} y={700} at={l(867)} size={46} dot={PN.sleep} />
      </Out>
      <In at={sw}>
        <PnBg />
        <Kicker text="ПРИМЕРНО КАЖДЫЙ ВОСЬМОЙ" x={960} y={150} at={sw + 2} size={64} anchor="center" />
        <DotGrid x={300} y={280} at={sw - 20} n={100} cols={20} cell={66} lit={Array.from({ length: 12 }, (_, i) => i * 8 + 3)} litAt={l(945)} litStagger={1} litColor={PN.sleep} ring={false} dim={0.28} dimAt={l(945)} />
        <BigNumber n="1 из 8" x={960} y={660} at={l(945)} size={150} anchor="center" />
        <Src text="наш расчёт: ООН (WPP 2024) + модель сна" at={sw + 4} />
      </In>
    </>}>
      <CamMap cam={cam}><NightMap id="m105" w={MW} /></CamMap>
      <PopDots cam={cam} at={-4} nightAt={l(757)} dimDayAt={l(790)} />
    </PnGrade>
  );
};

// 1.06 SP3 «И почти все они, девяносто семь человек из ста, в Северной и Южной Америке.» — 100 sleeper dots; 97 fly onto the Americas on «97» (1035);
// «97 из 100» lands; tags «СЕВЕРНАЯ» on 1099, «ЮЖНАЯ АМЕРИКА» on 1121.
const AM = { focus: [-62, 8] as [number, number], zoom: [1.2, 1.22] as [number, number], dur: 175 };
const Americas: React.FC = () => {
  const f = useCurrentFrame(); const l = L("americas"); const cam = camAt(f, AM);
  const T = React.useMemo(() => {
    const R = rng(21); const c0 = camAt(0, AM); const out: ({ x: number; y: number } | null)[] = [];
    const box = (a: number, b: number, c: number, d: number) => { const p = scr(c0, a + (b - a) * R(), c + (d - c) * R()); return p; };
    for (let i = 0; i < 100; i++) {
      if (i === 0 || i === 4 || i === 7) { out.push(null); continue; }
      const k = R(); out.push(k < 0.55 ? box(28, 50, -120, -76) : k < 0.68 ? box(14, 26, -104, -88) : box(-34, 4, -72, -40));
    }
    return out;
  }, []);
  const na = scr(cam, 54, -104), sa = scr(cam, -14, -76);
  return (
    <PnGrade look="map" id="a106" top={<>
      <Kicker text="ВСЕ СПЯЩИЕ В ЭТОТ МОМЕНТ" x={1500} y={150} at={-6} size={44} anchor="center" />
      <FlyDots x={1240} y={230} cols={10} cell={52} n={100} color={PN.sleep} flyAt={l(1030)} targets={T} at={-12} />
      <Tag text="СЕВЕРНАЯ АМЕРИКА" x={na.x} y={na.y} at={l(1097)} size={44} dot={PN.sleep} anchor="center" />
      <Tag text="ЮЖНАЯ АМЕРИКА" x={sa.x - 30} y={sa.y} at={l(1119)} size={44} dot={PN.sleep} anchor="right" />
      <BigNumber n="97 из 100" x={1780} y={560} at={l(1080)} size={150} anchor="right" label="спящих — в обеих Америках (наш расчёт)" labelSize={40} labelWidth={700} />
    </>}>
      <CamMap cam={cam}><NightMap id="m106" w={MW} dayDim={0.35} /></CamMap>
      <AbsoluteFill style={{ background: "linear-gradient(270deg, rgba(3,6,14,.8) 0%, rgba(3,6,14,.5) 30%, rgba(0,0,0,0) 50%)" }} />
    </PnGrade>
  );
};

// 1.07 «Почему так мало? Всё решает, где живут люди.» — a dense crossing from above (real, far; the screen on the building cropped out).
const Crowd: React.FC = () => {
  const l = L("crowd");
  return (
    <PnGrade look="day" id="a107" top={<>
      <Darken side="bottom" a={0.7} />
      <Kicker text="ПОЧЕМУ ТАК МАЛО?" x={140} y={690} at={l(1170)} size={60} color={PN.sleep} />
      <Caption text="ВСЁ РЕШАЕТ, ГДЕ ЖИВУТ ЛЮДИ" x={140} y={780} at={l(1214)} size={96} width={1650} hl="ГДЕ ЖИВУТ ЛЮДИ" hlColor={PN.life} />
    </>}>
      <Footage src="pn/c1_crossing.mp4" scale={[1.32, 1.38]} pan={[[0, -110], [-20, -120]]} vignette={0} />
    </PnGrade>
  );
};

// 1.08 SP4 «В обеих Америках чуть больше миллиарда человек, примерно каждый восьмой житель Земли. А в Азии почти шестьдесят процентов человечества,
// и у неё сейчас день или вечер.» — the 8,3 млрд bar splits into continents on «Америках» (1289): «13 %» on «миллиарда» (1328), «59 %» on «60» (1469).
const Continents: React.FC = () => {
  const f = useCurrentFrame(); const l = L("continents");
  const am = mapXY(15, -82, MW), as = mapXY(30, 95, MW);
  const g1 = interpolate(f, [l(1289), l(1300)], [0, 1], clamp), g2 = interpolate(f, [l(1445), l(1458)], [0, 1], clamp);
  return (
    <PnGrade look="map" id="a108" top={<>
      <AbsoluteFill style={{ background: "rgba(3,6,14,.55)" }} />
      <Kicker text="8,3 МЛРД ЧЕЛОВЕК — ВСЕ ЖИТЕЛИ ЗЕМЛИ" x={960} y={130} at={-6} size={60} anchor="center" />
      <SegBar x={160} y={420} w={1600} h={110} at={-14} splitAt={l(1287)} segs={[
        { label: "АМЕРИКИ", v: 13, color: PN.sleep, text: "13 %", textAt: l(1326), hot: l(1289) },
        { label: "ЕВРОПА", v: 9, color: "#8FA3BF" },
        { label: "АФРИКА", v: 18.5, color: "#C9A26B" },
        { label: "АЗИЯ", v: 59, color: PN.life, text: "59 %", textAt: l(1467), hot: l(1445) },
        { label: "ОКЕАНИЯ", v: 0.6, color: "#6FD0B0" },
      ]} />
      <Tag text="ПРИМЕРНО КАЖДЫЙ ВОСЬМОЙ ЖИТЕЛЬ ЗЕМЛИ — В АМЕРИКАХ" x={160} y={680} at={l(1367)} size={44} dot={PN.sleep} />
      <Tag text="У АЗИИ СЕЙЧАС ДЕНЬ ИЛИ ВЕЧЕР" x={160} y={780} at={l(1560)} size={44} dot={PN.life} />
      <Src text="ООН, оценка на 2026 (WPP 2024)" at={-6} />
    </>}>
      <MapFrame focus={[0, 15]} zoom={[1.0, 1.04]} drift={[0, 0]} dur={340}>
        <NightMap id="m108" w={MW}>
          <div style={{ position: "absolute", left: am.x, top: am.y, width: 700, height: 1000, transform: "translate(-50%,-50%)", borderRadius: "50%", background: `radial-gradient(ellipse, ${PN.sleep}88 0%, rgba(0,0,0,0) 65%)`, opacity: g1 }} />
          <div style={{ position: "absolute", left: as.x, top: as.y, width: 900, height: 700, transform: "translate(-50%,-50%)", borderRadius: "50%", background: `radial-gradient(ellipse, ${PN.life}77 0%, rgba(0,0,0,0) 65%)`, opacity: g2 }} />
        </NightMap>
      </MapFrame>
    </PnGrade>
  );
};

// 1.09 «В России спать пока рано: в Калининграде одиннадцать утра, на Камчатке девять вечера.» — a mountain at dusk (real); clocks on
// «Калининграде» (1672) and «Камчатке» (1733).
const Russia: React.FC = () => {
  const l = L("russia");
  return (
    <PnGrade look="night" id="a109" top={<>
      <Darken side="left" a={0.7} />
      <Caption text="В РОССИИ СПАТЬ ПОКА РАНО" x={140} y={150} at={-4} size={84} width={1300} hl="ПОКА РАНО" hlColor={PN.life} />
      <CityClock x={140} y={700} at={l(1668)} city="КАЛИНИНГРАД" time="11:00" size={60} />
      <CityClock x={140} y={840} at={l(1729)} city="КАМЧАТКА" time="21:00" night size={60} />
    </>}>
      <Footage src="pn/c1_dusk_peak.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(1.15)" />
    </PnGrade>
  );
};

// 1.10 SP5 «Но стоит сдвинуть стрелку, и картина переворачивается. В час ночи по Москве … спят уже семь человек из десяти: ночь накрывает Индию
// и Китай.» — the clock spins 12:00 → 01:00 on «сдвинуть» (1817) and the night slides east (utc 9 → 22); «7 из 10» on «7» (2009); India/China on 2091/2107.
const Shift: React.FC = () => {
  const f = useCurrentFrame(); const l = L("shift");
  const a = l(1815), b = l(1880);
  const utc = kf(f, [[a, 9], [b, 22]], ease.inOut);
  const cam = camAt(f, { focus: [40, 20], zoom: [1.0, 1.04], dur: 342 });
  const IN = scr(cam, 22, 79), CN = scr(cam, 32, 108);
  return (
    <PnGrade look="map" id="a110" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(3,6,14,.85) 0%, rgba(3,6,14,.4) 30%, rgba(0,0,0,0) 45%)" }} />
      <Kicker text="СДВИГАЕМ СТРЕЛКУ" x={960} y={110} at={a} size={60} anchor="center" out={l(2000)} />
      <HandsClock x={330} y={360} h={kf(f, [[a, 12], [b, 25]], ease.inOut)} size={300} color={PN.sleep} night
        label={f < a ? "12:00 ПО МОСКВЕ" : f >= b ? "01:00 ПО МОСКВЕ" : undefined} labelAt={f < a ? -99 : b} />
      <Pin x={IN.x} y={IN.y} at={l(2089)} color={PN.sleep} /><Tag text="ИНДИЯ" x={IN.x + 34} y={IN.y - 30} at={l(2089)} size={44} dot={PN.sleep} />
      <Pin x={CN.x} y={CN.y} at={l(2105)} color={PN.sleep} /><Tag text="КИТАЙ" x={CN.x + 34} y={CN.y - 30} at={l(2105)} size={44} dot={PN.sleep} />
      <BigNumber n="7 из 10" x={140} y={630} at={l(2007)} size={140} label="спят в 01:00 по Москве (наша модель)" labelSize={40} labelWidth={900} />
      <DotGrid x={140} y={860} at={l(2000)} n={10} cols={10} cell={72} lit={[0, 1, 2, 3, 4, 5, 6]} litAt={l(2009)} litStagger={2} litColor={PN.sleep} ring={false} />
    </>}>
      <CamMap cam={cam}><NightMap id="m110" w={MW} utc={utc} /></CamMap>
    </PnGrade>
  );
};

// 1.11 «А около трёх-четырёх часов дня» — an afternoon street (real, legs and bags, no faces); the Moscow clock 15:00–16:00.
const Afternoon: React.FC = () => (
  <PnGrade look="day" id="a111" top={<>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,16,.6) 0%, rgba(4,8,16,0) 30%)" }} />
    <CityClock x={140} y={170} at={-2} city="МОСКВА" time="15:00–16:00" size={60} />
  </>}>
    <Footage src="pn/c1_afternoon.mp4" scale={[1.04, 1.08]} pan={[[0, 0], [-16, 0]]} vignette={0} />
  </PnGrade>
);

// 1.12 SP5 «по Москве почти никто не спит, только один человек из пятнадцати.» — the clock 01:00 → 15:30, the night runs on (utc 22 → 36.5 ≡ 12.5)
// and shrinks to the Americas/Pacific; «1 из 15» on «один» (2278).
const Fifteen: React.FC = () => {
  const f = useCurrentFrame(); const l = L("fifteen");
  const utc = kf(f, [[0, 22], [32, 36.5]], ease.inOut);
  return (
    <PnGrade look="map" id="a112" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(3,6,14,.85) 0%, rgba(3,6,14,.4) 30%, rgba(0,0,0,0) 45%)" }} />
      <HandsClock x={300} y={290} h={kf(f, [[0, 25], [32, 39.5]], ease.inOut)} size={240} color={PN.life} label="15:30 ПО МОСКВЕ" labelAt={32} />
      <Caption text="ПОЧТИ НИКТО НЕ СПИТ" x={1780} y={150} at={l(2217)} size={80} width={1000} anchor="right" hl="НЕ СПИТ" hlColor={PN.life} />
      <BigNumber n="1 из 15" x={140} y={680} at={l(2276)} size={130} label="спит в 15:00–16:00 по Москве (наша модель)" labelSize={40} labelWidth={1000} />
      <DotGrid x={140} y={900} at={l(2262)} n={15} cols={15} cell={64} lit={[7]} litAt={l(2278)} litStagger={0} litColor={PN.sleep} ring />
    </>}>
      <MapFrame focus={[0, 20]} zoom={[1.0, 1.03]} drift={[0, 0]} dur={155}><NightMap id="m112" w={MW} utc={utc} /></MapFrame>
    </PnGrade>
  );
};

// 1.13 «В среднем за сутки, конечно, выходит та самая треть.» — a city timelapse from sunset into night (real).
const Timelapse: React.FC = () => {
  const l = L("timelapse");
  return (
    <PnGrade look="night" id="a113" top={<>
      <Darken side="bottom" a={0.65} />
      <Kicker text="В СРЕДНЕМ ЗА СУТКИ" x={140} y={700} at={l(2355)} size={56} color={PN.sleep} />
      <Caption text="ВЫХОДИТ ТА САМАЯ ТРЕТЬ" x={140} y={780} at={l(2405)} size={100} width={1650} hl="ТРЕТЬ" hlColor={PN.sleep} />
    </>}>
      <Footage src="pn/c1_timelapse.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 1.14 SP6 «Мы ведь и заложили в модель сон около трети суток. Просто эта треть не размазана по планете, а бежит вокруг неё вместе с ночью.»
// The map at 12:00; on «бежит» (2659) utc runs a full 24 h in ~2.8 s: the night band sweeps the planet; a small clock spins along.
const Runs: React.FC = () => {
  const f = useCurrentFrame(); const l = L("runs");
  const a = l(2655), b = l(2738);
  const utc = kf(f, [[a, 9], [b, 33]], ease.inOut);
  return (
    <PnGrade look="map" id="a114" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(3,6,14,.85) 0%, rgba(3,6,14,.4) 28%, rgba(0,0,0,0) 42%)" }} />
      <Tag text="СОН ≈ ТРЕТЬ СУТОК — ТАК МЫ ЗАЛОЖИЛИ В МОДЕЛЬ" x={140} y={120} at={l(2477)} size={44} dot={PN.sleep} />
      <HandsClock x={1700} y={300} h={utc + 3} size={220} color={PN.sleep} />
      <Caption text="ТРЕТЬ НЕ РАЗМАЗАНА ПО ПЛАНЕТЕ" x={140} y={820} at={l(2565)} size={84} width={1650} hl="НЕ РАЗМАЗАНА" hlColor={PN.sleep} out={a - 4} />
      <Caption text="ОНА БЕЖИТ ВОКРУГ НЕЁ ВМЕСТЕ С НОЧЬЮ" x={140} y={820} at={a + 4} size={84} width={1650} hl="БЕЖИТ" hlColor={PN.sleep} />
    </>}>
      <MapFrame focus={[0, 18]} zoom={[1.0, 1.04]} drift={[0, 0]} dur={292}><NightMap id="m114" w={MW} utc={utc} /></MapFrame>
    </PnGrade>
  );
};

// 1.15 «В нашем стоп-кадре почти миллиард человек спит,» — a December town at night from above (real); ≈ 1 млрд on «миллиард» (2797).
const CityNight: React.FC = () => {
  const l = L("citynight");
  return (
    <PnGrade look="night" id="a115" top={<>
      <Darken side="left" a={0.75} />
      <Kicker text="В НАШЕМ СТОП-КАДРЕ" x={140} y={330} at={l(2749)} size={56} color={PN.care} />
      <BigNumber n="≈ 1 млрд" x={140} y={420} at={l(2795)} size={170} label="человек спит" labelSize={48} labelWidth={800} />
    </>}>
      <Footage src="pn/c1_city_night.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} filter="brightness(1.55)" />
    </PnGrade>
  );
};

// 1.16 SP7 «и при всём желании не может подписаться на канал. У вас такой отговорки нет.» — the map, night side dimmed; a moon chip over the Americas;
// our 2D subscribe pill pops on the day side on «подписаться» (2908), the tag on «У вас» (2954), the pill is pressed on «нет» (2992). → П2 flash.
const Subscribe: React.FC = () => {
  const f = useCurrentFrame(); const l = L("subscribe");
  const cam = camAt(f, { focus: [0, 18], zoom: [1.02, 1.08], dur: 217 });
  const am = scr(cam, 40, -100);
  return (
    <PnGrade look="map" id="a116" top={<>
      <IconChip name="moon" label="СПЯТ" x={am.x} y={am.y} at={-6} size={110} color={PN.sleep} />
      <SubscribeBtn x={1250} y={470} at={l(2906)} pressAt={l(2990)} />
      <Tag text="У ВАС ТАКОЙ ОТГОВОРКИ НЕТ" x={1250} y={640} at={l(2952)} size={56} dot={PN.care} anchor="center" />
    </>}>
      <CamMap cam={cam}><NightMap id="m116" w={MW} nightTint="#000" dayDim={-0.05} /></CamMap>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 40% 50% at 65% 45%, rgba(0,0,0,0) 0%, rgba(2,4,10,.35) 100%)" }} />
    </PnGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, clocks: Clocks, zones: Zones, window: Window, model: Model, billion: Billion, americas: Americas, crowd: Crowd, continents: Continents,
  russia: Russia, shift: Shift, afternoon: Afternoon, fifteen: Fifteen, timelapse: Timelapse, runs: Runs, citynight: CityNight, subscribe: Subscribe,
};
