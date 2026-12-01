// pn ch.3 «ПОД ЗЕМЛЁЙ И НА ВОДЕ» scenes (builder A). Event frames: chapter-local word frames (round(s × 30) − 6673) via L(shot)(c).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { PnGrade, PnBg, Darken } from "../../../lib/pn/Grade";
import { NightMap } from "../../../lib/pn/NightMap";
import { CityClock } from "../../../lib/pn/Clock";
import { IconChip } from "../../../lib/pn/Icons";
import { Bars } from "../../../lib/pn/Money";
import { Depth25 } from "../../../lib/pn/Depth25";
import { BigNumber, Caption, CitationCard, Kicker, PnChapterCard, Tag } from "../../../lib/pn/Type";
import { C, FONT, PN, clamp, ease } from "../../../lib/pn/theme";
import { CamMap, MW, PeopleRow, SegBar, VBars, camAt, scr } from "../../../lib/pn/a/A";
import { SHOTS } from "../timeline";

const L = (name: string) => { const s = SHOTS.find((x) => x.name === name)!; return (c: number) => c - s.from; };
const Src: React.FC<{ text: string; at?: number }> = ({ text, at = 0 }) => <Kicker text={text} x={1840} y={990} at={at} size={38} color="rgba(255,255,255,.72)" anchor="right" />;

// 3.00 card over the blurred tunnel (same clip as the lower half of 3.01).
const Card: React.FC = () => <PnChapterCard number="3" title="ПОД ЗЕМЛЁЙ И НА ВОДЕ" size={84} bg={<Footage src="pn/c3_tunnel.mp4" vignette={0} />} />;

// 3.01 SP11 «Помните вопрос: где больше людей, в небе или под землёй? Под землёй.» — the c0 split again (other trims of the same two clips);
// «В НЕБЕ?» on «небе» (109), «ПОД ЗЕМЛЁЙ?» on «под» (133); on the answer «Под землёй» (163) the metro half takes the whole frame.
const Split: React.FC = () => {
  const f = useCurrentFrame(); const l = L("split");
  const w = interpolate(f, [l(158), l(170)], [0, 1], { ...clamp, easing: ease.inOut });
  const q = interpolate(f, [l(156), l(162)], [1, 0], clamp);
  return (
    <PnGrade look="map" id="a301" top={<>
      <div style={{ position: "absolute", left: 0, top: 538 - 538 * w, width: 1920, height: 4, background: "rgba(255,255,255,.85)", boxShadow: "0 0 18px rgba(255,255,255,.6)", opacity: 1 - w }} />
      <div style={{ opacity: q }}>
        <Kicker text="ПОМНИТЕ ВОПРОС?" x={1780} y={120} at={-4} size={52} anchor="right" />
        <Caption text="В НЕБЕ?" x={140} y={320} at={l(107)} size={110} width={900} hl="В НЕБЕ?" />
        <Caption text="ПОД ЗЕМЛЁЙ?" x={140} y={860} at={l(131)} size={110} width={1100} hl="ПОД ЗЕМЛЁЙ?" hlColor={PN.under} />
      </div>
      <Caption text="ПОД ЗЕМЛЁЙ." x={960} y={460} at={l(163)} size={150} width={1700} anchor="center" hl="ПОД ЗЕМЛЁЙ." hlColor={PN.under} />
    </>}>
      <AbsoluteFill style={{ clipPath: "inset(0 0 50% 0)" }}>
        <AbsoluteFill style={{ transform: "translateY(-240px)" }}>
          <Footage src="pn/c3_clouds.mp4" scale={[1.02, 1.08]} pan={[[0, 0], [-30, 0]]} vignette={0} />
        </AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `inset(${50 * (1 - w)}% 0 0 0)` }}>
        <AbsoluteFill style={{ transform: `translateY(${270 * (1 - w)}px)`, filter: "sepia(0.35) saturate(1.3)" }}>
          <Footage src="pn/c3_tunnel.mp4" startFrom={30} scale={[1.02, 1.08]} pan={[[0, 0], [0, 0]]} vignette={0} />
        </AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "rgba(10,6,2,.35)", opacity: w }} />
    </PnGrade>
  );
};

// 3.02 «По данным Международного союза общественного транспорта, за двадцать третий год в метро мира совершили 58 млрд поездок.» — a long metro
// escalator (real, people far); source card on «По данным» (192); 58 млрд on «58» (373).
const Escalator: React.FC = () => {
  const l = L("escalator");
  return (
    <PnGrade look="under" id="a302" top={<>
      <Darken side="right" a={0.55} />
      <CitationCard x={140} y={130} at={l(190)} w={860} lines={["Международный союз", "общественного транспорта"]} />
      <BigNumber n="58 млрд" x={1780} y={580} at={l(371)} size={170} anchor="right" label="поездок в метро мира за 2023 год" labelSize={44} labelWidth={900} />
    </>}>
      <Footage src="pn/c3_escalator.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [0, 10]]} vignette={0} />
      {/* editor pass: ad posters (Latin text) on the near left wall */}
      <BrandBlur keys={[[-10, 230, 110, 640, 380, -18], [262, 230, 110, 640, 380, -18]]} blur={18} />
    </PnGrade>
  );
};

// 3.03 «Если одна поездка в вагоне длится минут двадцать, а это наше допущение,» — inside a carriage (hands, a bag, the tunnel wall); ≈ 20 мин on «20» (510).
const Carriage: React.FC = () => {
  const l = L("carriage");
  return (
    <PnGrade look="under" id="a303" top={<>
      <Darken side="left" a={0.75} />
      <BigNumber n="≈ 20 мин" x={140} y={330} at={l(508)} size={170} label="одна поездка в вагоне — наше допущение" labelSize={44} labelWidth={900} />
    </>}>
      <Footage src="pn/c3_carriage.mp4" scale={[1.08, 1.12]} pan={[[60, 0], [30, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 3.04 SP11 «то в метро в среднем больше двух миллионов человек. Даже при пятнадцати минутах выходит больше, чем в небе.» — two bars: sky ≈ 1,3 млн
// vs metro ≈ 2,2 млн on «2» (636); on «15» (705) the metro bar sinks to ≈ 1,7 млн — still taller; caption on «больше» (755).
const BarsShot: React.FC = () => {
  const l = L("bars");
  return (
    <PnGrade look="map" id="a304" top={<>
      <Kicker text="В СРЕДНЕМ В ЛЮБОЙ МОМЕНТ" x={960} y={110} at={-6} size={56} anchor="center" out={l(740)} />
      <Caption text="ВСЁ РАВНО БОЛЬШЕ, ЧЕМ В НЕБЕ" x={960} y={90} at={l(753)} size={80} width={1700} anchor="center" hl="БОЛЬШЕ" hlColor={PN.under} />
      <VBars x={530} y={260} h={500} max={2.6} bw={300} gap={260} bars={[
        { label: "В НЕБЕ", color: PN.sky, at: -16, keys: [[0, 1.3, "≈ 1,3 млн"]] },
        { label: "В МЕТРО", color: PN.under, at: l(632), keys: [[0, 2.2, "≈ 2,2 млн"], [l(703), 1.7, "≈ 1,7 млн"]] },
      ]} />
      <Tag text="ЕСЛИ ПОЕЗДКА 15 МИН" x={1270} y={930} at={l(703)} size={44} dot={PN.under} anchor="center" />
      <Src text="наш расчёт: 58 млрд поездок за 2023 год × длительность поездки" at={0} />
    </>}>
      <PnBg />
    </PnGrade>
  );
};

// 3.05 «А сейчас их, скорее всего, ещё больше:» — a packed carriage at rush hour (real, b/w, faces in passing).
const Crowded: React.FC = () => {
  const l = L("crowded");
  return (
    <PnGrade look="under" id="a305" top={<>
      <Darken side="bottom" a={0.75} />
      <Caption text="А СЕЙЧАС ИХ, СКОРЕЕ ВСЕГО, ЕЩЁ БОЛЬШЕ" x={140} y={790} at={l(812)} size={84} width={1650} hl="ЕЩЁ БОЛЬШЕ" hlColor={PN.under} />
    </>}>
      <Footage src="pn/c3_crowded.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 3.06 «в Пекине пять вечера, в Токио шесть, там вечерний час пик.» — commuters in a station passage (real, backs); clocks on «Пекине» (906) and
// «Токио» (954) (both after sunset in December); tag on «вечерний» (994).
const RushHour: React.FC = () => {
  const l = L("rushhour");
  return (
    <PnGrade look="under" id="a306" top={<>
      <Darken side="left" a={0.6} />
      <CityClock x={140} y={180} at={l(902)} city="ПЕКИН" time="17:00" night size={60} color={PN.under} />
      <CityClock x={140} y={310} at={l(950)} city="ТОКИО" time="18:00" night size={60} color={PN.under} />
      <Tag text="ВЕЧЕРНИЙ ЧАС ПИК" x={140} y={860} at={l(990)} size={60} dot={PN.under} />
    </>}>
      <Footage src="pn/c3_commuters.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, 10]]} vignette={0} />
    </PnGrade>
  );
};

// 3.07 SP12 «А Китай и Япония вместе дают сорок процентов всех поездок в метро планеты.» — over a passing train (real, b/w): the world-trips bar,
// China lights on «Китай» (1042), Japan on «Япония» (1060), «40 %» on «40» (1104).
const Forty: React.FC = () => {
  const f = useCurrentFrame(); const l = L("forty");
  const br = interpolate(f, [l(1100), l(1110)], [0, 1], { ...clamp, easing: ease.out });
  return (
    <PnGrade look="under" id="a307" top={<>
      <Darken a={0.6} />
      <Kicker text="ВСЕ ПОЕЗДКИ В МЕТРО ПЛАНЕТЫ" x={960} y={130} at={-6} size={56} anchor="center" />
      <SegBar x={160} y={520} w={1600} h={110} at={-14} splitAt={l(1040)} segs={[
        { label: "КИТАЙ", v: 29, color: PN.under, at: l(1040) },
        { label: "ЯПОНИЯ", v: 11, color: "#F7C98A", at: l(1058) },
        { label: "ОСТАЛЬНОЙ МИР", v: 60, color: "rgba(150,160,176,.95)", at: l(1068) },
      ]} />
      <div style={{ position: "absolute", left: 160, top: 488, width: 640 * br, height: 18, borderTop: `5px solid ${C.lime}`, borderLeft: `5px solid ${C.lime}`, borderRight: br > 0.98 ? `5px solid ${C.lime}` : undefined }} />
      <BigNumber n="40 %" x={480} y={300} at={l(1102)} size={160} anchor="center" />
      <Src text="Международный союз общественного транспорта, данные 2023" />
    </>}>
      <Footage src="pn/c3_departing.mp4" scale={[1.04, 1.08]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 3.08 SP12 «На Индию приходится пять процентов всех поездок в метро мира. На Россию тоже пять. Хотя людей в Индии в десять раз больше.» —
// left: two equal metro bars «5 %» (India on 1261, Russia on 1371, «=» between); right: population bars, India 10× Russia, on «10» (1439).
const FiveFive: React.FC = () => {
  const f = useCurrentFrame(); const l = L("fivefive");
  const eq = interpolate(f, [l(1371), l(1380)], [0, 1], { ...clamp, easing: ease.back });
  return (
    <PnGrade look="map" id="a308" top={<>
      <Kicker text="ДОЛЯ ПОЕЗДОК В МЕТРО МИРА" x={560} y={130} at={-6} size={46} anchor="center" />
      <Bars x={230} y={240} at={-8} max={7} h={420} bw={200} gap={160} items={[
        { label: "ИНДИЯ", v: 5, text: "5 %", color: PN.under, at: l(1259) },
        { label: "РОССИЯ", v: 5, text: "5 %", color: PN.under, at: l(1369) },
      ]} />
      <div style={{ position: "absolute", left: 510, top: 520, transform: `translate(-50%,-50%) scale(${eq})`, fontFamily: FONT.head, fontWeight: 900, fontSize: 130, color: C.lime,
        WebkitTextStroke: `5px ${C.limeOutline}`, paintOrder: "stroke fill" }}>=</div>
      <div style={{ position: "absolute", left: 1010, top: 150, width: 4, height: 700, background: "rgba(255,255,255,.18)", opacity: interpolate(f, [l(1390), l(1400)], [0, 1], clamp) }} />
      <Kicker text="ЛЮДЕЙ" x={1440} y={130} at={l(1400)} size={46} anchor="center" />
      <Bars x={1170} y={240} at={l(1400)} max={1560} h={420} bw={200} gap={160} items={[
        { label: "ИНДИЯ", v: 1460, text: "", color: "#C9A26B", at: l(1417) },
        { label: "РОССИЯ", v: 146, text: "", color: "#C9A26B", at: l(1417) },
      ]} />
      <Caption text="В 10 РАЗ БОЛЬШЕ" x={1440} y={820} at={l(1437)} size={80} width={800} anchor="center" hl="10 РАЗ" hlColor={PN.life} />
      <Src text="МСОТ, данные 2023; население: ООН, 2026" at={l(1214)} />
    </>}>
      <PnBg />
    </PnGrade>
  );
};

// 3.09 «Причина: большая часть индийского метро построена за последнюю четверть века,» — Delhi's elevated metro, cab view (real).
const Delhi: React.FC = () => {
  const l = L("delhi");
  return (
    <PnGrade look="day" id="a309" top={<>
      <Darken side="bottom" a={0.75} />
      <Kicker text="ПРИЧИНА:" x={140} y={680} at={-4} size={60} color={PN.under} />
      <Caption text="БОЛЬШАЯ ЧАСТЬ МЕТРО ИНДИИ ПОСТРОЕНА ЗА 25 ЛЕТ" x={140} y={770} at={l(1555)} size={84} width={1650} hl="ЗА 25 ЛЕТ" hlColor={PN.under} />
      <Kicker text="метро Дели открыто в 2002 году" x={1780} y={110} at={l(1600)} size={40} color="rgba(255,255,255,.85)" anchor="right" />
    </>}>
      <Footage src="pn/c3_delhi.mp4" scale={[1.04, 1.08]} pan={[[0, 0], [0, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 3.10 «а миллионы пассажиров электричек Мумбаи в статистику метро не входят.» — long-distance/suburban trains at an Indian station from above
// (real, people far); tags on «электричек» (1667) and «не входят» (1740).
const Trains: React.FC = () => {
  const l = L("trains");
  return (
    <PnGrade look="day" id="a310" top={<>
      <Darken side="left" a={0.7} />
      <Caption text="МИЛЛИОНЫ ПАССАЖИРОВ ЭЛЕКТРИЧЕК" x={140} y={180} at={l(1663)} size={80} width={900} hl="ЭЛЕКТРИЧЕК" hlColor={PN.under} />
      <Tag text="НЕ ВХОДЯТ В СТАТИСТИКУ МЕТРО" x={140} y={860} at={l(1736)} size={56} dot={PN.care} />
    </>}>
      <Footage src="pn/c3_india_station.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} filter="brightness(1.12)" />
    </PnGrade>
  );
};

// 3.11 SP13 «Ещё около семисот тысяч человек качаются на волнах на круизных лайнерах.» — a liner seen past coastal rocks, 2.5D (our layers;
// the funnel emblem is blurred, no name legible); ≈ 700 тыс. on «700» (1801).
const Cruise: React.FC = () => {
  const l = L("cruise");
  return (
    <PnGrade look="under" id="a311" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,16,.7) 0%, rgba(4,8,16,0) 40%)" }} />
      <BigNumber n="≈ 700 тыс." x={1780} y={110} at={l(1799)} size={150} anchor="right" label="человек на круизных лайнерах (в среднем, наш расчёт)" labelSize={40} labelWidth={1000} />
    </>}>
      <Depth25 name="img/pn/c3_cruise" layers={3} push={0.08} slide={40} base={1.08} />
    </PnGrade>
  );
};

// 3.12 «Столько выходит в среднем, если 37 млн пассажиров в прошлом году плавали примерно по неделе.» — a ship's wake from the stern (real);
// 37 млн on «37» (1995), the week on «примерно» (2092).
const Wake: React.FC = () => {
  const l = L("wake");
  return (
    <PnGrade look="under" id="a312" top={<>
      <Darken side="left" a={0.8} />
      <BigNumber n="37 млн" x={140} y={260} at={l(1993)} size={170} label="пассажиров круизов за 2025 год (Междунар. ассоциация круизных линий)" labelSize={40} labelWidth={820} />
      <Tag text="КАЖДЫЙ — ПРИМЕРНО НЕДЕЛЮ" x={140} y={700} at={l(2090)} size={54} dot={PN.under} />
      <Kicker text="37 млн × 7 дней ÷ 365 — наш расчёт" x={140} y={800} at={l(2104)} size={42} color="rgba(255,255,255,.85)" />
    </>}>
      <Footage src="pn/c3_wake.mp4" scale={[1.04, 1.08]} pan={[[0, 0], [0, -14]]} vignette={0} filter="brightness(0.92)" />
    </PnGrade>
  );
};

// 3.13 «А во всей Антарктиде сейчас меньше людей,» — a gentoo penguin on Antarctic rocks (real, mirrored; the AI station clip 386879 was replaced, editor pass); the row of 5 icons (≈ 5 тыс.) on «меньше» (2202).
const Station: React.FC = () => {
  const l = L("station");
  return (
    <PnGrade look="day" id="a313" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(4,8,16,.7) 0%, rgba(4,8,16,.35) 50%, rgba(0,0,0,0) 75%)" }} />
      <Kicker text="ВО ВСЕЙ АНТАРКТИДЕ СЕЙЧАС" x={140} y={150} at={l(2149)} size={56} />
      <PeopleRow x={140} y={330} at={l(2198)} n={5} color="#BFE6FF" title="АНТАРКТИДА" num="≈ 5 тыс." />
    </>}>
      <Footage src="pn/c3_antarctica.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(0.9)" />
    </PnGrade>
  );
};

// 3.14 «чем помещается на один самый большой круизный лайнер.» — icebergs (real); the Antarctica row stays, the liner row (8 icons, ≈ 8 тыс.)
// lands on «самый» (2282); «меньше» marker between.
const Ice: React.FC = () => {
  const l = L("ice");
  return (
    <PnGrade look="day" id="a314" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(4,8,16,.75) 0%, rgba(4,8,16,.4) 55%, rgba(0,0,0,0) 80%)" }} />
      <PeopleRow x={140} y={330} at={-40} n={5} color="#BFE6FF" title="АНТАРКТИДА" num="≈ 5 тыс." />
      <Kicker text="МЕНЬШЕ, ЧЕМ" x={160} y={590} at={l(2240)} size={46} color={PN.care} />
      <PeopleRow x={140} y={650} at={l(2280)} n={8} color={PN.under} title="САМЫЙ БОЛЬШОЙ ЛАЙНЕР" num="≈ 8 тыс." icon="person" />
      <Src text="1 значок = 1 000 человек (оценки, наш расчёт)" at={l(2290)} />
    </>}>
      <Footage src="pn/c3_ice.mp4" scale={[1.04, 1.08]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 3.15 «Зато солнце у них в декабре почти не заходит.» — back to our map at 12:00 МСК, zoomed to the south: Antarctica lies wholly in daylight
// (the night is all north of the line). Sun chip on «солнце» (2358). → П2 flash into ch.4.
const Sun: React.FC = () => {
  const f = useCurrentFrame(); const l = L("sun");
  const cam = camAt(f, { focus: [10, -50], zoom: [1.25, 1.32], drift: [-30, 0], dur: 161 });
  const A = scr(cam, -80, 20);
  return (
    <PnGrade look="map" id="a315" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,6,14,.75) 0%, rgba(3,6,14,0) 35%)" }} />
      {/* editor pass: tone down the clipped white of the ice sheet along the bottom edge */}
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(14,26,52,.5) 0%, rgba(14,26,52,.3) 14%, rgba(14,26,52,0) 30%)" }} />
      <Caption text="СОЛНЦЕ ПОЧТИ НЕ ЗАХОДИТ" x={140} y={110} at={l(2356)} size={92} width={1650} hl="СОЛНЦЕ" hlColor={PN.life} />
      <Kicker text="В ДЕКАБРЕ В АНТАРКТИДЕ ЛЕТО" x={140} y={230} at={l(2382)} size={48} color={PN.life} />
      <IconChip name="sun" label="АНТАРКТИДА" x={A.x} y={A.y - 210} at={l(2360)} size={100} color={PN.life} />
    </>}>
      <CamMap cam={cam}><NightMap id="m315" w={MW} /></CamMap>
    </PnGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, split: Split, escalator: Escalator, carriage: Carriage, bars: BarsShot, crowded: Crowded, rushhour: RushHour, forty: Forty,
  fivefive: FiveFive, delhi: Delhi, trains: Trains, cruise: Cruise, wake: Wake, station: Station, ice: Ice, sun: Sun,
};
