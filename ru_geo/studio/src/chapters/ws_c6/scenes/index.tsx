import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { WsGrade } from "../../../lib/ws/Grade";
import { BigNumber, ClockPlate, Leader, Tag } from "../../../lib/ws/Type";
import { MapClock } from "../../../lib/ws/CityMap";
import { EarthScene, EarthCam } from "../../../lib/ws/Earth";
import { CityMapB, DayBar, PeopleRow, cityXY } from "../../../lib/ws/b/Blocks";
import { NavyBg, Specks, lerp } from "../../../lib/ws/b/Shared";
import { C, FONT, clamp, ease } from "../../../lib/ws/theme";

const fadeOut = (f: number, a: number, d = 6) => interpolate(f, [a, a + d], [1, 0], clamp);
const SPB = { sr: 9.993, ss: 15.887 };

const Card: React.FC = () => (
  <ChapterCardV2 number="6" title="Наш расчёт" bg={<CityMapB clock={12} cam={[1.05, 940, 600]} />} />
);

/** Big two-line statement (white caps + caption), wipes in at `at`. */
const Statement: React.FC<{ text: string; sub: string; at: number; x: number; y: number; o?: number; size?: number }> = ({ text, sub, at, x, y, o = 1, size = 110 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const s = interpolate(f, [at + 5, at + 15], [0, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: o * Math.min(1, k * 2) }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, color: "#fff", lineHeight: 1, letterSpacing: 1, textShadow: "0 8px 30px rgba(0,0,0,.7)",
        clipPath: `inset(-20% ${(1 - k) * 100}% -20% 0)` }}>{text}</div>
      <div style={{ marginTop: 16, fontFamily: FONT.head, fontWeight: 700, fontSize: 44, color: "#fff", textShadow: "0 3px 14px rgba(0,0,0,.9)",
        clipPath: `inset(-20% ${(1 - s) * 100}% -20% -2%)` }}>{sub}</div>
    </div>
  );
};

// 6.02 «Взяли по данным Росстата около ста семидесяти городов, где больше ста тысяч жителей. Это семьдесят семь миллионов человек.»
// SP11: the empty map from 5.07 fills: dots pop in by population, biggest first.
const CitiesPop: React.FC = () => {
  const f = useCurrentFrame();
  const shown = interpolate(f, [8, 120], [0, 173], { ...clamp, easing: ease.inOut });
  const p = f / 260;
  return (
    <WsGrade look="data" id="g602" top={<>
      <div style={{ opacity: fadeOut(f, 178, 6) }}><BigNumber n="≈ 170 городов" label="больше 100 тыс. жителей (Росстат)" x={110} y={760} at={60} size={140} labelSize={42} labelWidth={1100} /></div>
      <BigNumber n="77 млн" label="человек живут в этих городах" x={110} y={760} at={188} size={160} labelSize={42} labelWidth={1100} />
    </>}>
      <CityMapB clock={12} shown={shown} cam={[1.06 + 0.08 * p, 960 - 30 * p, 560]} />
    </WsGrade>
  );
};

// 6.03 «Для каждого вычислили рассвет двадцать первого декабря, в самый короткий день.» — a big Russian city on a winter night.
const CityNight: React.FC = () => (
  <WsGrade look="night" amount={0.6} id="g603" top={<>
    <Tag text="РАССВЕТ — ДЛЯ КАЖДОГО ГОРОДА" x={110} y={150} at={28} size={48} dot={C.lime} />
    <ClockPlate from="21 ДЕКАБРЯ" to="21 ДЕКАБРЯ" at={62} roll={[62, 63]} x={1330} y={820} size={110} caption="самый короткий день" />
  </>}>
    <Footage src="ws/c6_moscow_night.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </WsGrade>
);

// 6.04 «Мурманск и Норильск не в счёт: там в этот день солнце не встаёт вовсе.» — a northern town in the blue polar-night noon.
const Polar: React.FC = () => (
  <WsGrade look="night" id="g604" top={<Tag text="МУРМАНСК · НОРИЛЬСК" sub="полярная ночь: солнце не встаёт" x={110} y={170} at={8} size={52} dot="#7FB2E8" />}>
    <Footage src="ws/c6_polar.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </WsGrade>
);

// 6.05 «Из остальных самый поздний рассвет в Новом Уренгое, около половины одиннадцатого. Следом Северодвинск, Архангельск, Березники
// и Петрозаводск.» — the map at 10:00 on every wall clock: almost all dots are lit; the few still dark are exactly these five, they
// get named one by one (only the first carries a time).
const LATE: { n: string; at: number; dx: number; dy: number; text: string; sub?: string }[] = [
  { n: "Новый Уренгой", at: 72, dx: 80, dy: 110, text: "НОВЫЙ УРЕНГОЙ", sub: "рассвет ≈ 10:30" },
  { n: "Северодвинск", at: 182, dx: -100, dy: -60, text: "СЕВЕРОДВИНСК" },
  { n: "Архангельск", at: 213, dx: 100, dy: -60, text: "АРХАНГЕЛЬСК" },
  { n: "Березники", at: 242, dx: 90, dy: 100, text: "БЕРЕЗНИКИ" },
  { n: "Петрозаводск", at: 269, dx: 70, dy: 120, text: "ПЕТРОЗАВОДСК" },
];
const Latest: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 297], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: [number, number, number] = [lerp(1.8, 2.0, p), lerp(700, 680, p), lerp(470, 480, p)];
  return (
    <WsGrade look="data" id="g605" top={<>
      <MapClock clock={10} x={90} y={70} label="на всех часах" />
      {LATE.map((l) => {
        if (f < l.at) return null;
        const c = cityXY(l.n, cam);
        return <div key={l.n}>
          <Leader x1={c.x} y1={c.y} x2={c.x + l.dx} y2={c.y + l.dy} at={l.at} color={C.tealBright} />
          <Tag text={l.text} sub={l.sub} x={c.x + l.dx} y={c.y + l.dy} at={l.at + 3} size={42} dot="" anchor={l.dx < 0 ? "right" : "left"} />
        </div>;
      })}
    </>}>
      <CityMapB clock={10} cam={cam} highlight={(c) => LATE.some((l) => l.n === c.n && f >= l.at)} />
    </WsGrade>
  );
};

// 6.06 «Самый ранний в Дербенте, в семь одиннадцать.» — real southern mountains at sunrise.
const Derbent: React.FC = () => (
  <WsGrade look="sun" id="g606" top={<>
    <Tag text="ДЕРБЕНТ" sub="юг, берег Каспия" x={110} y={170} at={6} size={52} dot={C.lime} />
    <BigNumber n="7:11" label="самый ранний рассвет, 21 декабря" x={110} y={660} at={52} size={200} labelSize={44} labelWidth={1100} />
  </>}>
    <Footage src="ws/c6_caspian_sunrise.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} filter="saturate(0.85) brightness(0.95)" />
  </WsGrade>
);

// 6.07 «Сейчас рассвет после девяти встречают четверо горожан из десяти.» — map clock 8:00 → 9:00 (dots light up), then the row of
// ten townspeople: four stay in night blue.
const FourOfTen: React.FC = () => {
  const f = useCurrentFrame();
  const clock = interpolate(f, [0, 44], [8, 9], { ...clamp, easing: ease.inOut });
  const dim = interpolate(f, [46, 60], [0, 0.55], clamp);
  return (
    <WsGrade look="data" id="g607" top={<>
      <MapClock clock={clock} x={90} y={70} />
      <PeopleRow x={780} y={980} w={1060} h={180} dark={interpolate(f, [62, 84], [0, 4], clamp)} appear={interpolate(f, [40, 62], [0, 1], clamp)} />
      <BigNumber n="4 из 10" label="встречают рассвет после 9:00" x={110} y={620} at={106} size={170} labelSize={44} labelWidth={700} />
    </>}>
      <CityMapB clock={clock} cam={[1.12, 980, 580]} dim={dim} highlight={() => false} />
      {/* editor v2: a real winter city under the people row breaks the run of map shots (6.05 → 6.11) */}
      {f >= 40 && <AbsoluteFill style={{ opacity: interpolate(f, [40, 54], [0, 1], clamp) }}>
        <Sequence from={40} layout="none"><Footage src="ws/c6_city_morning.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-25, 0]]} vignette={0} filter="brightness(0.62) saturate(0.8)" /></Sequence>
      </AbsoluteFill>}
      <AbsoluteFill style={{ background: "rgba(2,7,13,1)", opacity: dim * 0.35 }} />
    </WsGrade>
  );
};

// 6.08 «Переведите все часы на час вперёд, для большинства регионов так и было с одиннадцатого по четырнадцатый год,» — SP2: the
// Earth over Russia at 9:00 on every wall clock; «+1 ч» and the city dots go dark across the country.
const PlusEarth: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 189], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: EarthCam = { lat: lerp(57, 60, p), lon: lerp(70, 82, p), dist: lerp(2.7, 2.45, p), tlat: lerp(58, 60, p), tlon: lerp(72, 82, p), tdist: 0.15, fov: 30 };
  const shift = interpolate(f, [34, 62], [0, 1], { ...clamp, easing: ease.inOut });
  return (
    <WsGrade look="data" id="g608" top={<>
      <MapClock clock={9} x={90} y={70} label="на всех часах" />
      <BigNumber n="+1 ч" label="все часы на час вперёд" x={1830} y={640} at={30} size={170} anchor="right" labelSize={42} labelWidth={800} />
      <Tag text="ТАК И БЫЛО В 2011–2014" sub="в большинстве регионов" x={1830} y={930} at={112} size={42} anchor="right" dot="" />
    </>}>
      <EarthScene utc={6.0} localClock={9} shift={shift} cam={cam} dotScale={1.25} />
    </WsGrade>
  );
};

// 6.09 «и таких станет девять из десяти.» — the people row again: 4 → 9 in night blue.
const NineOfTen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WsGrade look="data" id="g609" top={<>
      <PeopleRow x={420} y={560} w={1080} h={230} dark={interpolate(f, [10, 34], [4, 9], clamp)} />
      <BigNumber n="4 из 10 → 9 из 10" label="встречали бы рассвет после 9:00 (наш расчёт, +1 ч)" x={960} y={640} at={24} size={150} anchor="center" labelSize={42} labelWidth={1400} />
    </>}>
      <NavyBg /><Specks />
    </WsGrade>
  );
};

// 6.10 «Зато закаты.» — real winter sunset over a big city.
const SunsetCity: React.FC = () => (
  <WsGrade look="sun" id="g610" top={<Tag text="ЗАКАТЫ" x={110} y={150} at={2} size={60} dot="#FFC46B" />}>
    <Footage src="ws/c6_sunset_city.mp4" scale={[1.06, 1.1]} vignette={0} />
  </WsGrade>
);

// 6.11 «Сейчас у половины горожан солнце садится раньше четырёх часов дня. С лишним часом почти ни у кого.» — the map in SUNSET mode
// at 16:00: dots glow while the sun is still up; half are already dark → «+1 ч» → almost all glow.
const SunsetMap: React.FC = () => {
  const f = useCurrentFrame();
  const shift = interpolate(f, [133, 152], [0, 1], { ...clamp, easing: ease.inOut });
  return (
    <WsGrade look="data" id="g611" top={<>
      <MapClock clock={16} x={90} y={70} />
      <Statement text="У ПОЛОВИНЫ" sub="солнце садится раньше 16:00" at={20} x={110} y={740} o={fadeOut(f, 156, 6)} />
      <Statement text="ПОЧТИ НИ У КОГО" sub="с лишним часом (+1 ч)" at={163} x={110} y={740} />
    </>}>
      <CityMapB clock={16} shift={shift} mode="sunset" polar={0} cam={[1.18, 1000, 560]} />
    </WsGrade>
  );
};

// 6.12 «Это тридцать три миллиона человек, которым достался бы светлый вечер.» — people walking in low evening sun.
const Evening33: React.FC = () => (
  <WsGrade look="sun" id="g612" top={<BigNumber n="≈ 33 млн" label="закат стал бы позже 16:00 (наш расчёт, +1 ч)" x={110} y={660} at={12} size={190} labelSize={44} labelWidth={1200} />}>
    <Footage src="ws/c6_evening_walk.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </WsGrade>
);

// 6.13 «Свет никуда не исчезает, он просто переезжает.» — SP12: Petersburg's daylight bar on the clock line slides one hour later.
const LightMoves: React.FC = () => {
  const f = useCurrentFrame();
  const shift = interpolate(f, [74, 106], [0, 1], { ...clamp, easing: ease.inOut });
  const times = Math.min(interpolate(f, [10, 18], [0, 1], clamp), Math.max(interpolate(f, [66, 72], [1, 0], clamp), interpolate(f, [108, 116], [0, 1], clamp)));
  return (
    <WsGrade look="data" id="g613" top={<>
      <Tag text="ПЕТЕРБУРГ, 21 ДЕКАБРЯ" x={110} y={150} at={4} size={46} dot={C.lime} />
      <Statement text="СВЕТ ПЕРЕЕЗЖАЕТ" sub="на час позже — и утром, и вечером" at={110} x={110} y={780} size={96} />
    </>}>
      <NavyBg /><Specks o={0.35} />
      <DayBar sr={SPB.sr} ss={SPB.ss} shift={shift} y={500} open={interpolate(f, [0, 14], [0.2, 1], { ...clamp, easing: ease.out })} showTimes={times} />
    </WsGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, citiesPop: CitiesPop, cityNight: CityNight, polar: Polar, latest: Latest, derbent: Derbent, fourOfTen: FourOfTen,
  plusEarth: PlusEarth, nineOfTen: NineOfTen, sunsetCity: SunsetCity, sunsetMap: SunsetMap, evening33: Evening33, lightMoves: LightMoves,
};
