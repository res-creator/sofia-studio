// nd ch.1 «БУМАЖНЫЙ ПОТОЛОК» scenes (builder A). Event frames come from film seconds (no_diploma/words.json) via W(shot)(t).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { Footage } from "../../../lib/Footage";
import { NdGrade, NdBg, Darken } from "../../../lib/nd/Grade";
import { JobAd } from "../../../lib/nd/JobAd";
import { DotGrid } from "../../../lib/nd/DotGrid";
import { Bars } from "../../../lib/nd/Money";
import { BigNumber, Caption, Kicker, Leader, NdChapterCard, Tag } from "../../../lib/nd/Type";
import { ND, clamp } from "../../../lib/nd/theme";
import { Ceiling, Cross, SubButton, UsTiles, tileCenter, wf } from "../../../lib/nd/a/A";
import { SHOTS, FILM_FROM } from "../timeline";

const W = (name: string) => { const s = SHOTS.find((x) => x.name === name)!; return (t: number) => wf(t, FILM_FROM, s.from); };
const Out: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const f = useCurrentFrame(); return <div style={{ position: "absolute", inset: 0, opacity: interpolate(f, [at, at + 8], [1, 0], clamp) }}>{children}</div>;
};

// 1.00 card over the crowd from above (same trim as 1.01, blurred by the card).
const Card: React.FC = () => <NdChapterCard number="1" title="БУМАЖНЫЙ ПОТОЛОК" size={96} bg={<Footage src="nd/c1_crowd.mp4" vignette={0} />} />;

// 1.01 «Почти две трети взрослых американцев,» — a crowd from above (faces far). Kicker on «две трети».
const Crowd: React.FC = () => {
  const w = W("crowd");
  return (
    <NdGrade look="office" id="a101" top={<>
      <Darken side="bottom" a={0.65} />
      <Caption text="ПОЧТИ ДВЕ ТРЕТИ ВЗРОСЛЫХ В США" x={960} y={830} at={w(66.8)} size={74} width={1760} anchor="center" hl="ДВЕ ТРЕТИ" />
    </>}>
      <Footage src="nd/c1_crowd.mp4" startFrom={30} scale={[1.06, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </NdGrade>
  );
};

// SP2 layout: 100 dots, 10 × 10, cell 66 at (180, 170). Top 38 = diploma holders (GRAD blue, dim), the 62 below = without (grey-white).
const GX = 180, GY = 170, CELL = 66;
const LIT62 = Array.from({ length: 62 }, (_, i) => 38 + i);
const ceilingPath: [number, number][] = [[GX - 30, GY + 4 * CELL], [GX + 8 * CELL, GY + 4 * CELL], [GX + 8 * CELL, GY + 3 * CELL], [GX + 10 * CELL + 30, GY + 3 * CELL]];

// 1.02 «62 %, не имеют диплома бакалавра.» — 100 people-dots from frame 0; on «62» the bottom 62 turn grey-white; 62 % lands.
const Dots: React.FC = () => {
  const w = W("dots"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 110], [1, 1.04], clamp);
  return (
    <NdGrade look="ad" id="a102">
      <NdBg glow={[30, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "30% 50%" }}>
        <DotGrid x={GX} y={GY} at={-30} n={100} cols={10} cell={CELL} color="rgba(91,155,232,.55)" litColor="#E8ECF2" lit={LIT62} litAt={w(68.82) - 2} litStagger={0.25} ring={false} />
        <BigNumber n="62 %" x={980} y={250} at={w(68.82)} size={200} label="взрослых в США" labelSize={52} labelWidth={760} />
        <Kicker text="БЕЗ ДИПЛОМА" x={980} y={560} at={w(70.6)} size={64} color="#E8ECF2" />
        <Kicker text="БАКАЛАВРА" x={980} y={640} at={w(70.96)} size={64} color="#E8ECF2" />
        <Tag text="С ДИПЛОМОМ" x={980} y={800} at={w(71.0)} size={44} dot={ND.grad} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 1.03 «Для них одна строчка в вакансии может закрыть дверь ещё до собеседования.» — a lit doorway closes (clip reversed, 0.8×).
const Door: React.FC = () => {
  const w = W("door");
  return (
    <NdGrade look="night" id="a103" top={<>
      <Darken side="bottom" a={0.55} />
      <Tag text="ОДНА СТРОЧКА В ВАКАНСИИ" x={140} y={150} at={w(73.3)} size={48} dot={ND.line} />
      <Caption text="ЗАКРЫТЬ ДВЕРЬ ДО СОБЕСЕДОВАНИЯ" x={960} y={830} at={w(75.0)} size={86} width={1760} anchor="center" hl="ДВЕРЬ" />
    </>}>
      <Footage src="nd/c1_door.mp4" rate={0.8} scale={[1.02, 1.1]} pan={[[0, 0], [0, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 1.04 «В США это прозвали «бумажным потолком».» — the same dots (62 lit from frame 0); on «бумажным» the crimson ceiling drops onto the 62.
const CeilingShot: React.FC = () => {
  const w = W("ceiling"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 106], [1.04, 1.08], clamp);
  return (
    <NdGrade look="ad" id="a104">
      <NdBg glow={[30, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "30% 50%" }}>
        <DotGrid x={GX} y={GY} at={-60} n={100} cols={10} cell={CELL} color="rgba(91,155,232,.55)" litColor="#E8ECF2" lit={LIT62} litAt={-40} litStagger={0} ring={false} />
        <Ceiling at={w(79.0)} path={ceilingPath} />
      </AbsoluteFill>
      <Tag text="В США ЭТО ПРОЗВАЛИ" x={1010} y={380} at={w(77.6)} size={48} dot={ND.twin} />
      <Kicker text="БУМАЖНЫЙ" x={1010} y={450} at={w(79.06)} size={104} color={ND.line} />
      <Kicker text="ПОТОЛОК" x={1010} y={580} at={w(79.96)} size={104} color={ND.line} />
    </NdGrade>
  );
};

// 1.05 «Иногда он висит ниже, чем нужно.» — warehouse racks from low (real). Caption on «ниже».
const Racks: React.FC = () => {
  const w = W("racks");
  return (
    <NdGrade look="work" id="a105" top={<>
      <Darken side="bottom" a={0.65} />
      <Caption text="НИЖЕ, ЧЕМ НУЖНО" x={960} y={840} at={w(82.2)} size={96} width={1700} anchor="center" hl="НИЖЕ" />
    </>}>
      <Footage src="nd/c1_racks.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [0, -14]]} vignette={0} />
    </NdGrade>
  );
};

// 1.06–1.08 enumeration: hands planning · a forklift («складам») · a highway from above («дорогам»).
const Plan: React.FC = () => {
  const w = W("plan");
  return (
    <NdGrade look="paper" id="a106" top={<>
      <Darken side="bottom" a={0.7} />
      <Caption text="ЛОГИСТЫ" x={140} y={850} at={w(84.0)} size={96} width={1200} hl="ЛОГИСТЫ" />
    </>}>
      <Footage src="nd/c1_plan.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [-14, 0]]} vignette={0} />
    </NdGrade>
  );
};
const Forklift: React.FC = () => {
  const w = W("forklift");
  return (
    <NdGrade look="work" id="a107" top={<><Darken side="bottom" a={0.6} /><Tag text="СКЛАДЫ" x={140} y={900} at={w(86.96) - 2} size={56} dot={ND.open} /></>}>
      <Footage src="nd/c1_forklift.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-16, 0]]} vignette={0} />
    </NdGrade>
  );
};
const Trucks: React.FC = () => {
  const w = W("trucks");
  return (
    <NdGrade look="work" id="a108" top={<><Darken side="bottom" a={0.55} /><Tag text="ДОРОГИ" x={140} y={900} at={w(87.58) - 4} size={56} dot={ND.open} /></>}>
      <Footage src="nd/c1_trucks.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 1.09 SP3 «Диплом требовали в 76 % объявлений. А у самих логистов диплом только у 46 %.» — two bars: crimson «в объявлениях» on «76»,
// blue «у самих логистов» on «46»; the gap between the tops is marked with a dashed bracket (no third number on screen).
const BarsShot: React.FC = () => {
  const w = W("bars"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 240], [1, 1.04], clamp);
  const gap = interpolate(f, [w(94.66) + 20, w(94.66) + 30], [0, 1], clamp);
  const H = 560, X0 = 520, BW = 260, G = 360, Y0 = 220;
  const top = (v: number) => Y0 + H - (v / 100) * H;
  return (
    <NdGrade look="ad" id="a109" top={<Kicker text="ЛОГИСТЫ: ДИПЛОМ БАКАЛАВРА" x={960} y={90} at={-10} size={56} anchor="center" />}>
      <NdBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Bars x={X0} y={Y0} at={-10} max={100} h={H} bw={BW} gap={G} items={[
          { label: "требуют в объявлениях", v: 76, text: "76 %", color: ND.line, at: w(89.72) - 2 },
          { label: "есть у самих логистов", v: 46, text: "46 %", color: ND.grad, at: w(93.56) - 2 },
        ]} />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: gap }}>
          <line x1={X0 + BW + G} y1={top(76)} x2={X0 + 2 * BW + G + 40} y2={top(76)} stroke="rgba(255,255,255,.6)" strokeWidth={4} strokeDasharray="14 10" />
          <line x1={X0 + 2 * BW + G + 40} y1={top(76)} x2={X0 + 2 * BW + G + 40} y2={top(46)} stroke={ND.line} strokeWidth={8} strokeLinecap="round" />
        </svg>
      </AbsoluteFill>
    </NdGrade>
  );
};

// 1.10 «Выходит,» — a warehouse aisle (real, 1 s).
const Aisle: React.FC = () => (
  <NdGrade look="work" id="a110">
    <Footage src="nd/c1_aisle.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, 0]]} vignette={0} />
  </NdGrade>
);

// 1.11 «больше половины логистов … не прошли бы по трём объявлениям из четырёх. Потом строчку начали стирать.» — 4 small logistics ads (ours);
// on «трём» three get a crimson ✕; «3 ИЗ 4» on «из четырёх»; on «Потом строчку…» the camera pushes into ad 1, the ✕s fade and its line is backspaced
// on «стирать» (caret only, no ⌫ key — the key is reserved for c0/c7).
const LOG = { role: "Логист", lines: ["Опыт от 1 года", "Складской учёт", "Планирование рейсов"] };
const Ads: React.FC = () => {
  const w = W("ads"); const f = useCurrentFrame();
  const zoom = interpolate(f, [w(104.0) - 4, w(104.0) + 22], [0, 1], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
  const S = 0.36, AW = 1060 * S, GAP = 40, X0 = 140, Y0 = 330;
  const xs = [0, 1, 2, 3].map((i) => X0 + i * (AW + GAP));
  const xAt = [w(101.82), w(101.82) + 7, w(101.82) + 14];
  const fadeX = interpolate(f, [w(104.0) - 4, w(104.0) + 6], [1, 0], clamp);
  return (
    <NdGrade look="ad" id="a111">
      <NdBg glow={[40, 50]} />
      <AbsoluteFill style={{ transform: `translate(${-zoom * 40}px, ${-zoom * 150}px) scale(${1 + zoom * 1.25})`, transformOrigin: `${xs[0]}px ${Y0}px` }}>
        {xs.map((x, i) => <JobAd key={i} x={x} y={Y0} at={-14 + i * 2} scale={S} rot={i % 2 ? 1 : -1} role={LOG.role} lines={LOG.lines} noKey={i === 3} hlAt={i < 3 ? -10 : undefined}
          eraseAt={i === 0 ? w(105.2) : undefined} eraseDur={18} />)}
        <div style={{ position: "absolute", inset: 0, opacity: fadeX }}>
          {[0, 1, 2].map((i) => <Cross key={i} x={xs[i] + AW / 2} y={Y0 + 120} size={240} at={xAt[i]} />)}
        </div>
      </AbsoluteFill>
      <Out at={w(104.0) - 6}>
        <Caption text="БОЛЬШЕ ПОЛОВИНЫ ЛОГИСТОВ НЕ ПРОШЛИ БЫ" x={960} y={110} at={-6} size={72} width={1760} anchor="center" hl="НЕ ПРОШЛИ БЫ" />
        <BigNumber n="3 из 4" x={960} y={720} at={w(102.96) - 2} size={150} anchor="center" label="объявлений" labelSize={46} labelWidth={600} />
      </Out>
      <Kicker text="ПОТОМ СТРОЧКУ НАЧАЛИ СТИРАТЬ" x={960} y={900} at={w(104.62)} size={62} anchor="center" color={ND.open} />
    </NdGrade>
  );
};

// 1.12 «В 2022 году первым стал» — a state-house chamber (architecture, empty). «2022» on «2022».
const Capitol: React.FC = () => {
  const w = W("capitol");
  return (
    <NdGrade look="office" id="a112" top={<>
      <Darken side="left" a={0.72} />
      <BigNumber n="2022" x={140} y={330} at={w(106.38)} size={190} label="первым стал один штат" labelSize={50} />
    </>}>
      <Footage src="nd/c1_capitol.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-10, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 1.13 SP4 «штат Мэриленд: примерно на половине госдолжностей диплом разрешили заменить опытом. К 2024 году так сделали больше 20 штатов.»
// Our tile-grid map (50 equal squares, no letters). Maryland lights first; «≈ ½ из 38 000 госдолжностей»; then tiles light one by one; «20+ штатов».
const LIT = ["UT", "PA", "CO", "VA", "NJ", "AK", "NC", "MN", "MA", "CA", "DE", "AZ", "RI", "LA", "MT", "CT", "KS", "ND", "TN", "WI", "IN", "MO", "OH"];
const MX = 110, MY = 210;
const MapShot: React.FC = () => {
  const w = W("map"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 325], [1, 1.04], clamp);
  const [mx, my] = tileCenter("MD", MX, MY);
  const half = interpolate(f, [w(114.5), w(114.5) + 8], [1, 0], clamp);
  return (
    <NdGrade look="ad" id="a113">
      <NdBg glow={[40, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "35% 50%" }}>
        <UsTiles x={MX} y={MY} at={-30} firstAt={w(109.54)} lit={LIT} litAt={w(114.98) + 4} litStagger={3.6} />
        <Leader x1={mx + 46} y1={my} x2={1300} y2={300} at={w(109.54) + 4} color={ND.open} />
      </AbsoluteFill>
      <Tag text="МЭРИЛЕНД, 2022" x={1290} y={300} at={w(109.54) + 8} size={44} dot={ND.open} />
      <div style={{ position: "absolute", inset: 0, opacity: half }}>
        <BigNumber n="≈ ½" x={1300} y={400} at={w(110.98)} size={150} label="из 38 000 госдолжностей" labelSize={44} labelWidth={560} />
        <Kicker text="ДИПЛОМ → ОПЫТ" x={1300} y={700} at={w(113.38)} size={56} color={ND.open} />
      </div>
      <BigNumber n="20+" x={1300} y={420} at={w(118.06) - 2} size={170} label="штатов к 2024 году" labelSize={48} labelWidth={560} />
    </NdGrade>
  );
};

// 1.14–1.16 «И крупные частные компании, от айти, до банков.» — a lobby (blurred) · server racks · a stone colonnade; tags on the words.
const Lobby: React.FC = () => {
  const w = W("lobby");
  return (
    <NdGrade look="office" id="a114" top={<><Darken side="bottom" a={0.6} /><Tag text="КРУПНЫЕ ЧАСТНЫЕ КОМПАНИИ" x={140} y={900} at={w(119.42) - 2} size={52} dot={ND.open} /></>}>
      <Footage src="nd/c1_lobby.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
    </NdGrade>
  );
};
const Server: React.FC = () => (
  <NdGrade look="night" id="a115" top={<><Darken side="bottom" a={0.3} /><Tag text="АЙТИ" x={140} y={900} at={0} size={60} dot={ND.open} /></>}>
    <Footage src="nd/c1_server.mp4" filter="brightness(3.1) contrast(0.96) saturate(1.15)" scale={[1.06, 1.12]} pan={[[0, 0], [-16, 0]]} vignette={0} />
  </NdGrade>
);
const Hall: React.FC = () => (
  <NdGrade look="office" id="a116" top={<><Darken side="bottom" a={0.6} /><Tag text="БАНКИ" x={140} y={900} at={0} size={60} dot={ND.open} /></>}>
    <Footage src="nd/c1_hall.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, 0]]} vignette={0} />
  </NdGrade>
);

// 1.17 «Убрать строчку легко. Но изменилось ли что-то для людей?» — a man at a bright window, from behind (no face).
const Window: React.FC = () => {
  const w = W("window");
  return (
    <NdGrade look="office" id="a117" top={<>
      <Darken a={0.38} />
      <Darken side="bottom" a={0.6} />
      <Caption text="УБРАТЬ СТРОЧКУ ЛЕГКО" x={960} y={820} at={w(123.44)} size={92} width={1760} anchor="center" hl="ЛЕГКО" out={w(125.06) - 6} />
      <Caption text="А ДЛЯ ЛЮДЕЙ?" x={960} y={820} at={w(125.28) + 3} size={110} width={1760} anchor="center" hl="ДЛЯ ЛЮДЕЙ?" />
    </>}>
      <Footage src="nd/c1_window.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -10]]} vignette={0} />
    </NdGrade>
  );
};

// 1.18 SP5 «Ответ сейчас будет. А пока: в правилах этого канала строчки «высшее образование обязательно» нет. Подписаться может любой.»
// The same kind of ad, titled with the channel name; role «Подписчик»; the key line lights on «строчки» and is struck on «нет»; our own button pops
// on «Подписаться» and gets pressed (no platform UI).
const Channel: React.FC = () => {
  const w = W("channel"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 270], [1, 1.04], clamp);
  return (
    <NdGrade look="ad" id="a118" top={<Caption text="ПОДПИСАТЬСЯ МОЖЕТ ЛЮБОЙ" x={960} y={880} at={w(135.56)} size={80} width={1760} anchor="center" hl="ЛЮБОЙ" />}>
      <NdBg glow={[35, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "30% 40%" }}>
        <JobAd x={140} y={130} at={-12} scale={0.86} title="МЫСЛЕННЫЙ ЭКСПЕРИМЕНТ" role="Подписчик" lines={["Любопытство", "Свободные 10 минут", "Любой возраст"]} hlAt={w(131.2)} strikeAt={w(133.82) - 2} />
      </AbsoluteFill>
      <Tag text="ОТВЕТ СЕЙЧАС БУДЕТ" x={1780} y={240} at={-6} size={44} dot={ND.twin} anchor="right" />
      <SubButton x={1500} y={560} at={w(134.96) - 2} press={w(135.86)} />
    </NdGrade>
  );
};

// 1.19 (no voice) a US street in black and white → П2 flash into the ch.2 card.
const Street: React.FC = () => (
  <NdGrade look="office" id="a119">
    <Footage src="nd/c1_street.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
    {/* editor pass: two shop banners (Latin brand names) on the left building */}
    <BrandBlur keys={[[0, 632, 470, 220, 340, 0], [67, 616, 470, 220, 340, 0]]} blur={14} />
  </NdGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, crowd: Crowd, dots: Dots, door: Door, ceiling: CeilingShot, racks: Racks, plan: Plan, forklift: Forklift, trucks: Trucks, bars: BarsShot,
  aisle: Aisle, ads: Ads, capitol: Capitol, map: MapShot, lobby: Lobby, server: Server, hall: Hall, window: Window, channel: Channel, street: Street,
};
