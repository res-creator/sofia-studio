// pn ch.2 «ГОРОД В НЕБЕ» scenes (builder A). Event frames: chapter-local word frames (round(s × 30) − 4686) via L(shot)(c).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { PnGrade, PnBg, Darken } from "../../../lib/pn/Grade";
import { NightMap } from "../../../lib/pn/NightMap";
import { CityClock } from "../../../lib/pn/Clock";
import { BigNumber, Caption, CitationCard, Kicker, PnChapterCard, Tag } from "../../../lib/pn/Type";
import { PN } from "../../../lib/pn/theme";
import { CamMap, FlowPlane, MW, MapLine, Pin, PlaneField, camAt, scr } from "../../../lib/pn/a/A";
import { SHOTS } from "../timeline";

const L = (name: string) => { const s = SHOTS.find((x) => x.name === name)!; return (c: number) => c - s.from; };

// 2.00 card over the blurred sky (same clip as 2.01).
const Card: React.FC = () => <PnChapterCard number="2" title="ГОРОД В НЕБЕ" size={96} bg={<Footage src="pn/c2_contrail.mp4" vignette={0} />} />;

// 2.01 «…небо.» — a jet high in a blue sky with its contrail (real, the plane is a speck: no livery).
const Contrail: React.FC = () => (
  <PnGrade look="sky" id="a201" top={<>
    <Darken side="bottom" a={0.45} />
    <Kicker text="ТЕПЕРЬ — НЕБО" x={140} y={820} at={-4} size={80} color="#fff" />
  </>}>
    <Footage src="pn/c2_contrail.mp4" startFrom={30} scale={[1.06, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </PnGrade>
);

// 2.02 «Международная ассоциация воздушного транспорта, ИАТА, считает, сколько километров за месяц налетали все пассажиры мира.» — gate
// silhouettes against the window (real); source card on «Международная» (68); 799 млрд on «километров» (205).
const Iata: React.FC = () => {
  const l = L("iata");
  return (
    <PnGrade look="sky" id="a202" top={<>
      <Darken side="right" a={0.6} />
      <CitationCard x={140} y={130} at={l(64)} w={900} lines={["Международная ассоциация", "воздушного транспорта (ИАТА)"]} />
      <BigNumber n="799 млрд" x={1780} y={560} at={l(203)} size={160} anchor="right" label="пассажиро-километров за декабрь 2025" labelSize={44} labelWidth={900} />
    </>}>
      <Footage src="pn/c2_waiting.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(1.3) contrast(0.96)" />
    </PnGrade>
  );
};

// 2.03 «Делим на часы и на скорость самолёта, около восьмисот километров в час.» — a wing over the clouds (real); the formula builds on the words:
// «Делим» (311), «часы» (327), «800» (395); footnote «наше допущение».
const Formula: React.FC = () => {
  const l = L("formula");
  return (
    <PnGrade look="sky" id="a203" top={<>
      <Darken side="left" a={0.75} />
      <Tag text="799 МЛРД КМ" x={140} y={330} at={l(309)} size={64} dot={C_LIME} />
      <Tag text="÷ 744 ЧАСА ДЕКАБРЯ" x={140} y={460} at={l(325)} size={64} dot={PN.sky} />
      <Tag text="÷ ≈ 800 КМ/Ч" x={140} y={590} at={l(393)} size={64} dot={PN.sky} />
      <Kicker text="скорость 800 км/ч — наше допущение" x={140} y={720} at={l(412)} size={40} color="rgba(255,255,255,.8)" />
    </>}>
      <Footage src="pn/c2_wing.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [24, 0]]} vignette={0} />
    </PnGrade>
  );
};
const C_LIME = "#D7E012";

// 2.04 SP8 «Скорость мы взяли сами, поэтому честно будет так: от 1 260 000 до 1 430 000 человек. Примерно один из шести тысяч жителей Земли.»
// ~540 plane glyphs fill the busy air of the map; ≈ 1,3 млн on «миллиона» (565); the range on «430» (638); «1 из 6 000» on «один» (716).
const Planes: React.FC = () => {
  const f = useCurrentFrame(); const l = L("planes");
  const cam = camAt(f, { focus: [10, 25], zoom: [1.0, 1.05], dur: 345 });
  return (
    <PnGrade look="map" id="a204" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(3,6,14,.92) 0%, rgba(3,6,14,.6) 28%, rgba(0,0,0,0) 48%)" }} />
      <Kicker text="СКОРОСТЬ МЫ ВЗЯЛИ САМИ" x={140} y={110} at={l(453)} size={52} out={l(560)} />
      <BigNumber n="≈ 1,3 млн" x={140} y={700} at={l(563)} size={150} label="человек в воздухе прямо сейчас (наш расчёт)" labelSize={42} labelWidth={1000} />
      <Kicker text="РАЗБРОС: ОТ 1,26 ДО 1,43 МЛН" x={140} y={610} at={l(636)} size={50} color={PN.sky} out={l(706)} />
      <Kicker text="≈ 1 ИЗ 6 000 ЖИТЕЛЕЙ ЗЕМЛИ" x={140} y={610} at={l(714)} size={50} color={PN.sky} />
    </>}>
      <CamMap cam={cam}><NightMap id="m204" w={MW} dayDim={0.25} /></CamMap>
      <PlaneField cam={cam} at={-30} spread={70} size={1.25} />
    </PnGrade>
  );
};

// 2.05 «Представьте, что все они встали в очередь на посадку, по метру на человека.» — passengers waiting at a gate window (silhouettes).
const Queue: React.FC = () => {
  const l = L("queue");
  return (
    <PnGrade look="sky" id="a205" top={<>
      <Darken side="bottom" a={0.7} />
      <Caption text="ВСЕ ОНИ — В ОЧЕРЕДЬ НА ПОСАДКУ" x={140} y={800} at={l(858)} size={88} width={1650} hl="В ОЧЕРЕДЬ" />
      <Tag text="ПО 1 МЕТРУ НА ЧЕЛОВЕКА" x={140} y={700} at={l(902)} size={50} dot={PN.sky} />
    </>}>
      <Footage src="pn/c2_gate.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} filter="brightness(1.05)" />
    </PnGrade>
  );
};

// 2.06 SP9 «Очередь протянулась бы от Красной площади почти до Сочи.» — our map over European Russia; the line draws Москва → Сочи on
// «протянулась» (961); ≈ 1 300 км lands with «Сочи» (1034).
const Sochi: React.FC = () => {
  const f = useCurrentFrame(); const l = L("sochi");
  const cam = camAt(f, { focus: [40, 50.5], zoom: [4.1, 4.3], dur: 115 });
  const M = scr(cam, 55.75, 37.62), S = scr(cam, 43.6, 39.73);
  return (
    <PnGrade look="map" id="a206" top={<>
      <AbsoluteFill style={{ background: "rgba(3,6,14,.35)" }} />
      <MapLine a={M} b={S} at={l(959)} dur={l(1030) - l(959)} color={PN.sky} />
      <Pin x={M.x} y={M.y} at={-6} color={PN.care} /><Tag text="КРАСНАЯ ПЛОЩАДЬ" x={M.x - 40} y={M.y} at={l(984)} size={46} dot={PN.care} anchor="right" />
      <Pin x={S.x} y={S.y} at={l(1030)} color={PN.sky} /><Tag text="СОЧИ" x={S.x - 40} y={S.y} at={l(1032)} size={46} dot={PN.sky} anchor="right" />
      <BigNumber n="≈ 1 300 км" x={1780} y={300} at={l(1030)} size={140} anchor="right" label="очередь по 1 м на человека (наш расчёт); по прямой ≈ 1 360 км" labelSize={40} labelWidth={760} />
    </>}>
      <CamMap cam={cam}><NightMap id="m206" w={MW} line={0} /></CamMap>
    </PnGrade>
  );
};

// 2.07 «И эта летающая Эстония всё время меняет жителей.» — an airport walkway (real, people far).
const Estonia: React.FC = () => {
  const l = L("estonia");
  return (
    <PnGrade look="sky" id="a207" top={<>
      <Darken side="bottom" a={0.65} />
      <Caption text="ЛЕТАЮЩАЯ ЭСТОНИЯ ВСЁ ВРЕМЯ МЕНЯЕТ ЖИТЕЛЕЙ" x={960} y={790} at={l(1086)} size={84} width={1700} anchor="center" hl="ЭСТОНИЯ" />
    </>}>
      <Footage src="pn/c2_walkway.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [0, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 2.08 «В двадцать шестом году ИАТА ждёт пять миллиардов сто миллионов перевозок.» — gate silhouettes, other trim; 5,1 млрд on «5» (1244).
const Forecast: React.FC = () => {
  const l = L("forecast");
  return (
    <PnGrade look="sky" id="a208" top={<>
      <Darken side="left" a={0.75} />
      <Kicker text="2026 ГОД, ПРОГНОЗ ИАТА" x={140} y={260} at={l(1180)} size={52} color={PN.sky} />
      <BigNumber n="5,1 млрд" x={140} y={350} at={l(1242)} size={180} label="перевозок пассажиров (прогноз ИАТА от 7.06.2026)" labelSize={42} labelWidth={900} />
    </>}>
      <Footage src="pn/c2_waiting2.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [30, 0]]} vignette={0} filter="brightness(1.3) contrast(0.96)" />
    </PnGrade>
  );
};

// 2.09 SP10 «Каждую секунду в самолёт садятся примерно сто шестьдесят человек, а другие сто шестьдесят выходят.» — two plane chips, dots stream
// in / out with a pulse every second; «+160» on «160» (1396), «−160» on «160» (1462).
const Flow: React.FC = () => {
  const l = L("flow");
  return (
    <PnGrade look="map" id="a209" top={<>
      <Kicker text="КАЖДУЮ СЕКУНДУ" x={960} y={120} at={-8} size={64} anchor="center" />
      <FlowPlane x={580} y={430} at={-6} dir={1} color={PN.sky} big="+160" label="САДЯТСЯ В САМОЛЁТ" bigAt={l(1394)} />
      <FlowPlane x={1340} y={430} at={l(1450)} dir={-1} color={PN.life} big="−160" label="ВЫХОДЯТ" bigAt={l(1460)} />
      <Kicker text="примерно; наш расчёт по прогнозу ИАТА (5,1 млрд за год)" x={960} y={930} at={l(1400)} size={38} color="rgba(255,255,255,.72)" anchor="center" />
    </>}>
      <PnBg />
    </PnGrade>
  );
};

// 2.10 «Как раз сейчас в Лондоне и Париже, где девять-десять утра, садятся многие ночные рейсы из Америки.» — a jet on approach in soft light
// (real, silhouette, no livery); clocks on «Лондоне» (1564), «Париже» (1582); tag on «ночные» (1682).
const Landing: React.FC = () => {
  const l = L("landing");
  return (
    <PnGrade look="sky" id="a210" top={<>
      <Darken side="left" a={0.55} />
      <CityClock x={140} y={180} at={l(1562)} city="ЛОНДОН" time="09:00" size={60} />
      <CityClock x={140} y={310} at={l(1580)} city="ПАРИЖ" time="10:00" size={60} />
      <Tag text="САДЯТСЯ НОЧНЫЕ РЕЙСЫ ИЗ АМЕРИКИ" x={140} y={860} at={l(1680)} size={52} dot={PN.sleep} />
    </>}>
      <Footage src="pn/c2_landing.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [-40, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 2.11 «Кто-то проснулся прямо в кресле и ещё не знает, что в небе сейчас не самая большая толпа.» — a cabin window, morning clouds (real, no
// face); tag on «не самая» (1869) — the hook into ch.3. → П2 flash.
const Wake: React.FC = () => {
  const l = L("wake");
  return (
    <PnGrade look="sky" id="a211" top={<>
      <Darken side="left" a={0.6} />
      <Caption text="КТО-ТО ПРОСНУЛСЯ ПРЯМО В КРЕСЛЕ" x={140} y={200} at={l(1747)} size={84} width={900} hl="ПРОСНУЛСЯ" />
      <Tag text="В НЕБЕ СЕЙЧАС НЕ САМАЯ БОЛЬШАЯ ТОЛПА…" x={140} y={840} at={l(1867)} size={54} dot={PN.under} />
    </>}>
      <Footage src="pn/c2_window.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} filter="brightness(1.15)" />
    </PnGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, contrail: Contrail, iata: Iata, formula: Formula, planes: Planes, queue: Queue, sochi: Sochi, estonia: Estonia, forecast: Forecast,
  flow: Flow, landing: Landing, wake: Wake,
};
