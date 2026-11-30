import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { WsGrade } from "../../../lib/ws/Grade";
import { BigNumber, ClockPlate, Leader, Tag, rollInt, thin } from "../../../lib/ws/Type";
import { TripField } from "../../../lib/ws/Objects";
import { EarthScene, EarthCam, earthToScreen } from "../../../lib/ws/Earth";
import { CoinScene } from "../../../lib/ws/b/Coin3D";
import { CountryCard, DeskBg, EarthPoly, JournalPage } from "../../../lib/ws/b/Blocks";
import { lerp } from "../../../lib/ws/b/Shared";
import { C, FONT, clamp, ease } from "../../../lib/ws/theme";

const fadeOut = (f: number, a: number, d = 6) => interpolate(f, [a, a + d], [1, 0], clamp);
const COIN_A = { word: "УТРО", up: true, sub: "АВАРИИ" };
const COIN_B = { word: "ВЕЧЕР", up: false, sub: "АВАРИИ" };

// 4.01 card
const Card: React.FC = () => (
  <ChapterCardV2 number="4" title="Миллиард походов в школу" bg={<Footage src="ws/c4_school_aerial.mp4" scale={[1.1, 1.12]} vignette={0} />} />
);

// 4.02 «Исследование вышло в конце октября 26-го года в научном журнале «Каррент Байолоджи».» — own mock of the journal page on a
// desk under a lamp (title text only, no logo); the page settles, camera pushes in; tag in Russian.
const Journal: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 182], [0, 1], { ...clamp, easing: ease.inOut });
  return (
    <WsGrade look="data" id="g402" top={<>
      <Tag text="НАУЧНЫЙ ЖУРНАЛ" sub="конец октября 2026" x={110} y={170} at={50} size={48} dot={C.lime} />
    </>}>
      <DeskBg />
      <JournalPage at={0} rot={[lerp(30, 20, p), lerp(-14, -6, p), lerp(6, 3, p)]} scale={lerp(0.86, 1.02, p)} x={lerp(1180, 1150, p)} y={lerp(600, 560, p)} highlight={interpolate(f, [120, 140], [0, 1], clamp)} />
    </WsGrade>
  );
};

// coarse conterminous-US outline (lat, lon) for the glow over the Earth
const US: [number, number][] = [[48.4, -124.6], [49, -123], [49, -95.2], [48, -89.5], [46.5, -84.5], [45, -82.5], [43, -82.4], [42, -83], [41.7, -81], [42.8, -79], [43.5, -76.5],
  [45, -74.7], [45, -71.5], [47.4, -69.2], [44.8, -66.9], [41.5, -70], [40.6, -74], [38.9, -74.9], [37, -76], [35.2, -75.5], [32, -80.9], [30.4, -81.4], [27, -80.1], [25.2, -80.4],
  [26, -81.8], [29.8, -83.6], [30.1, -85.6], [30.3, -88.8], [29.1, -90], [29.7, -93.8], [28, -97.2], [26, -97.4], [29.8, -101.4], [31.8, -106.5], [31.3, -108.2], [31.3, -111],
  [32.5, -114.8], [32.7, -117.1], [34.4, -120.5], [37.5, -122.4], [40.4, -124.4], [43, -124.4], [46.3, -124]];

// 4.03 «Учёные из Вашингтонского университета взяли 14 штатов, которые уже проголосовали за вечное летнее время.» — SP2: the Earth
// swings over the Atlantic to the USA in the early morning (terminator across the country); UW pin in Seattle; «14 штатов».
export const UsEarth: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 120], [0, 1], { ...clamp, easing: ease.inOut });
  const q = interpolate(f, [120, 234], [0, 1], clamp);
  const cam: EarthCam = { lat: lerp(48, 38, p), lon: lerp(-45, -100, p) - 4 * q, dist: lerp(3.1, 2.35, p) - 0.08 * q, tlat: lerp(45, 37, p), tlon: lerp(-50, -97, p) - 4 * q, tdist: 0.1, fov: 30 };
  const sea = earthToScreen(47.65, -122.3, cam);
  const glow = interpolate(f, [80, 110], [0, 1], clamp);
  return (
    <WsGrade look="data" id="g403" top={<>
      {sea.visible && f > 26 && <Leader x1={sea.x} y1={sea.y} x2={sea.x + 120} y2={sea.y - 150} at={28} />}
      {sea.visible && f > 26 && <Tag text="ВАШИНГТОНСКИЙ УНИВЕРСИТЕТ" x={sea.x + 120} y={sea.y - 150} at={30} size={42} />}
      <BigNumber n="14 штатов" label="уже проголосовали за вечное летнее время" x={1830} y={760} at={92} size={150} anchor="right" labelSize={42} labelWidth={1000} />
    </>}>
      <EarthScene utc={12.9} cam={cam} dots={false} nightBoost={3.2}>
        <EarthPoly pts={US} cam={cam} fill="rgba(215,224,18,0.10)" stroke={C.lime} width={3} o={glow} />
      </EarthScene>
    </WsGrade>
  );
};

// 4.04 «Для каждой школы учли адрес, число детей и начало уроков. Предположили, что дети выходят из дома около восьми.»
const SchoolAerial: React.FC = () => {
  const f = useCurrentFrame();
  const o = fadeOut(f, 150, 8);
  return (
    <WsGrade look="sun" amount={0.4} id="g404" top={<>
      <div style={{ opacity: o }}>
        <Tag text="АДРЕС" x={110} y={170} at={52} size={50} dot={C.lime} />
        <Tag text="ЧИСЛО ДЕТЕЙ" x={110} y={270} at={68} size={50} dot={C.lime} />
        <Tag text="НАЧАЛО УРОКОВ" x={110} y={370} at={106} size={50} dot={C.lime} />
      </div>
      <BigNumber n="≈ 8:00" label="дети выходят из дома (допущение авторов)" x={110} y={660} at={190} size={170} labelSize={44} labelWidth={1100} />
    </>}>
      <Footage src="ws/c4_school_aerial.mp4" scale={[1.06, 1.16]} pan={[[0, 0], [-40, 10]]} vignette={0} filter="brightness(0.82) saturate(0.85)" />
    </WsGrade>
  );
};

// 4.05 «Сами авторы говорят, что оценка скорее занижена.» — a real dark bus stop / street at night.
const BusNight: React.FC = () => (
  <WsGrade look="night" id="g405" top={<Tag text="ОЦЕНКА СКОРЕЕ ЗАНИЖЕНА" sub="говорят сами авторы" x={110} y={830} at={44} size={52} dot={C.crimson} />}>
    <Footage src="ws/c4_bus_night.mp4" scale={[1.08, 1.14]} pan={[[20, 0], [-20, 0]]} vignette={0} />
  </WsGrade>
);

// 4.06 «Один поход в школу здесь — это один ребёнок в одно утро.» — real children walking to school; the unit defined on them.
const Walkers: React.FC = () => (
  <WsGrade look="night" amount={0.6} id="g406" top={<Tag text="1 ПОХОД = 1 РЕБЁНОК × 1 УТРО" x={110} y={150} at={66} size={52} dot={C.lime} />}>
    <Footage src="ws/c4_school_walk.mp4" scale={[1.04, 1.12]} vignette={0} filter="brightness(0.72) saturate(0.8) hue-rotate(-8deg)" />
  </WsGrade>
);

// 4.07 «Таких лишних тёмных походов вышло больше миллиарда. А на всю страну, по оценке авторов, не меньше двух миллиардов.»
// SP8 again, now from CLOSE (a few walkers big) pulling back to the whole field while night sweeps in; > 1 млрд → ≥ 2 млрд.
const TripFieldShot: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 130], [3.2, 1.04], { ...clamp, easing: ease.inOut });
  const dark = interpolate(f, [10, 110], [0.05, 1], { ...clamp, easing: ease.inOut });
  const n = rollInt(f, 22, 80, 1_000_000_000, 0, 3);
  const c1 = Math.min(interpolate(f, [20, 26], [0, 1], clamp), fadeOut(f, 80, 5));
  const b1 = fadeOut(f, 200, 6);
  return (
    <WsGrade look="data" id="g407" top={<>
      <div style={{ position: "absolute", left: 110, top: 640, opacity: c1, fontFamily: FONT.head, fontWeight: 900, fontSize: 130, color: C.lime, WebkitTextStroke: `6px ${C.limeOutline}`,
        paintOrder: "stroke fill", fontVariantNumeric: "tabular-nums", textShadow: "0 10px 30px rgba(0,0,0,.5)" }}>{thin(n)}</div>
      <div style={{ opacity: b1 }}><BigNumber n="> 1 млрд" label="лишних тёмных походов в школу (14 штатов)" x={110} y={640} at={84} size={190} labelSize={44} labelWidth={1300} /></div>
      <BigNumber n="≥ 2 млрд" label="на всю страну (оценка авторов)" x={110} y={640} at={210} size={190} labelSize={44} labelWidth={1300} />
      <Tag text="1 точка = ребёнок × утро" x={110} y={140} at={8} size={40} dot="#FFC46B" />
    </>}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "62% 88%" }}>
        <TripField dark={dark} appear={1} t={40 + f / 30 * 6} />
      </AbsoluteFill>
    </WsGrade>
  );
};

// 4.08 SP10 card «Миссисипи»: «Представьте американскую Варю в Миссисипи. Сейчас … около двух миллионов тёмных поездок … при вечном
// летнем времени стало бы больше двадцати миллионов. В соседней Алабаме так же.» — rural road at dawn → misty road; 2 млн → 20+ млн.
const Mississippi: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WsGrade look="sun" amount={0.5} id="g408" top={<>
      <CountryCard img="ws/b/loc_us.jpg" pos={LOC.ms} title="МИССИСИПИ" sub="США · американская Варя" at={8} />
      <div style={{ opacity: fadeOut(f, 287, 6) }}><BigNumber n="≈ 2 млн" label="тёмных поездок в школу — сейчас" x={110} y={680} at={146} size={170} labelSize={44} labelWidth={1200} /></div>
      <BigNumber n="2 млн → 20+ млн" label="тёмных поездок в школу при вечном летнем времени" x={110} y={680} at={292} size={150} labelSize={44} labelWidth={1500} />
      <Tag text="АЛАБАМА — ТАК ЖЕ" x={1810} y={170} at={352} size={46} anchor="right" dot={C.lime} />
    </>}>
      <Sequence durationInFrames={222}><Footage src="ws/c4_ms_road.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(0.8)" /></Sequence>
      <Sequence from={222}><Footage src="ws/c4_ms_mist.mp4" scale={[1.06, 1.12]} pan={[[20, 0], [-10, 0]]} vignette={0} filter="brightness(0.78)" /></Sequence>
    </WsGrade>
  );
};

// 4.09 «Ещё ориентир от авторов. По американской статистике аварий, риск смертельного наезда на школьника-пешехода в тёмное утро
// примерно вдвое выше, чем после рассвета. Подробностей расчёта в пресс-релизе нет.» — headlights in night rain → night intersection from above; quiet.
const Risk: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WsGrade look="night" amount={0.7} id="g409" top={<>
      <div style={{ opacity: fadeOut(f, 180, 6) }}><Tag text="ОРИЕНТИР ОТ АВТОРОВ" x={110} y={150} at={20} size={46} dot={C.lime} /></div>
      <BigNumber n="≈ ×2" label="риск смертельного наезда на школьника: тёмное утро против светлого (США)" x={110} y={620} at={246} size={190} labelSize={42} labelWidth={1250} />
      <Tag text="подробностей расчёта в пресс-релизе нет" x={110} y={150} at={322} size={40} dot="" />
    </>}>
      <Sequence durationInFrames={190}><Footage src="ws/c4_rain_lights.mp4" scale={[1.04, 1.1]} vignette={0} filter="brightness(0.75)" /></Sequence>
      <Sequence from={190}><Footage src="ws/c4_intersection.mp4" scale={[1.08, 1.16]} pan={[[0, 0], [0, -20]]} vignette={0} filter="brightness(0.85)" /></Sequence>
    </WsGrade>
  );
};

// 4.10 «Но у монеты есть вторая сторона.» — SP9: the heavy coin drops in spinning, shows УТРО, then flips to ВЕЧЕР.
const CoinIntro: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [0, 18], [0.8, 0], { ...clamp, easing: ease.out });
  const fl1 = interpolate(f, [0, 22], [-Math.PI * 3, 0], { ...clamp, easing: ease.out });
  const fl2 = interpolate(f, [54, 72], [0, Math.PI], { ...clamp, easing: ease.inOut });
  const hop = Math.sin(Math.PI * interpolate(f, [54, 72], [0, 1], clamp)) * 0.5;
  return (
    <WsGrade look="data" id="g410" top={<Tag text="ВТОРАЯ СТОРОНА" x={1810} y={940} at={58} size={50} anchor="right" dot={C.tealBright} />}>
      <CoinScene a={COIN_A} b={COIN_B} flip={fl1 + fl2} spin={0.25 - f * 0.002} tilt={-0.12} y={drop + hop} cam={{ pos: [0, 0.3, 4.4 - f * 0.004], target: [0, 0, 0], fov: 34 }} />
    </WsGrade>
  );
};

// 4.11 SP10 card «Британия»: «С 68-го по 71-й год Британия три зимы жила по летнему времени, почти как мы.» — evening traffic,
// year plate rolls 1968 → 1971.
const Britain: React.FC = () => (
  <WsGrade look="night" amount={0.6} id="g411" top={<>
    <CountryCard img="ws/b/loc_eu.jpg" pos={LOC.uk} title="БРИТАНИЯ" sub="три зимы на летнем времени" at={6} />
    <ClockPlate from="1968" to="1971" at={18} roll={[48, 62]} x={560} y={700} size={170} />
    <Tag text="ПОЧТИ КАК МЫ" x={1810} y={940} at={186} size={50} anchor="right" dot={C.lime} />
  </>}>
    <Footage src="ws/c4_uk_evening.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </WsGrade>
);

// 4.12 «Утром тяжёлых аварий стало больше, вечером меньше, а погибших в сумме, по поздним подсчётам, немного меньше.»
const CoinFaces: React.FC = () => {
  const f = useCurrentFrame();
  const fl = interpolate(f, [78, 96], [0, Math.PI], { ...clamp, easing: ease.inOut });
  const hop = Math.sin(Math.PI * interpolate(f, [78, 96], [0, 1], clamp)) * 0.45;
  const settle = interpolate(f, [120, 234], [0, 1], { ...clamp, easing: ease.inOut });
  const cam = { pos: [lerp(-0.6, 0.5, f / 234), lerp(0.2, 0.9, settle), lerp(3.6, 4.6, settle)] as [number, number, number], target: [0, -0.1, 0] as [number, number, number], fov: 34 };
  return (
    <WsGrade look="data" id="g412" top={<>
      <div style={{ opacity: fadeOut(f, 74, 6) }}><Tag text="УТРОМ: ТЯЖЁЛЫХ АВАРИЙ БОЛЬШЕ" x={110} y={150} at={8} size={46} dot={C.crimson} /></div>
      <div style={{ opacity: fadeOut(f, 118, 6) }}><Tag text="ВЕЧЕРОМ: МЕНЬШЕ" x={110} y={150} at={84} size={46} dot={C.tealBright} /></div>
      <Tag text="ПОГИБШИХ В СУММЕ: НЕМНОГО МЕНЬШЕ" sub="по поздним подсчётам" x={110} y={170} at={124} size={46} dot={C.lime} />
    </>}>
      <CoinScene a={COIN_A} b={COIN_B} flip={fl} spin={-0.35 + f * 0.004} tilt={-0.1 - 0.22 * settle} y={hop - 0.25 * settle} x={0.55} cam={cam} />
    </WsGrade>
  );
};

// 4.13 «Правда, тогда же ужесточили наказание за пьяную езду,» — real night traffic.
const Drunk: React.FC = () => (
  <WsGrade look="night" id="g413" top={<Tag text="ТОГДА ЖЕ: СТРОЖЕ ЗА ПЬЯНУЮ ЕЗДУ" x={110} y={900} at={36} size={50} dot={C.crimson} />}>
    <Footage src="ws/c4_traffic_night.mp4" scale={[1.06, 1.14]} pan={[[0, 10], [0, -10]]} vignette={0} />
  </WsGrade>
);

// 4.14 «так что вклад часов спорят до сих пор.» — the coin on its edge wobbles and never settles.
const CoinWobble: React.FC = () => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 4.2) * interpolate(f, [0, 91], [0.55, 0.4], clamp);
  return (
    <WsGrade look="data" id="g414" top={<Tag text="ВКЛАД ЧАСОВ — СПОРЯТ ДО СИХ ПОР" x={960} y={930} at={34} size={52} anchor="center" dot="" />}>
      <CoinScene a={COIN_A} b={COIN_B} flip={Math.PI / 2 + w} spin={0.5 + f * 0.012} tilt={0} y={-0.2} cam={{ pos: [0, 0.15, 3.5 - f * 0.003], target: [0, -0.1, 0], fov: 34 }} />
    </WsGrade>
  );
};

// 4.15 «Американский закон уже прошёл нижнюю палату Конгресса, теперь решает Сенат.» — Capitol exterior.
const Capitol: React.FC = () => (
  <WsGrade look="sun" amount={0.4} id="g415" top={<>
    <Tag text="ПАЛАТА ПРЕДСТАВИТЕЛЕЙ: ПРИНЯЛА" x={110} y={150} at={56} size={48} dot={C.tealBright} />
    <Tag text="СЕНАТ: РЕШАЕТ" x={110} y={250} at={115} size={48} dot={C.crimson} />
  </>}>
    <Footage src="ws/c4_capitol.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} filter="brightness(0.85) saturate(0.85)" />
  </WsGrade>
);

// 4.16 «А есть место, где солнце встаёт после десяти уже много лет, и никто ничего не голосует.» — SP2 Earth whips from America
// east over the night side to Asia; a pin with «?» glows in the far west of China (Kashgar, named in the next chapter).
const ToAsia: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 120], [0, 1], { ...clamp, easing: ease.inOut });
  const lon = lerp(-97, 76 - 360, p); // westward the long way: over the Pacific (night side)
  const cam: EarthCam = { lat: lerp(38, 36, p), lon, dist: lerp(2.5, 2.1, p) + Math.sin(Math.PI * p) * 0.9, tlat: lerp(37, 38, p), tlon: lon, tdist: 0.1, fov: 30 };
  const k = earthToScreen(39.47, 75.99, cam);
  return (
    <WsGrade look="data" id="g416" top={<>
      {k.visible && f > 118 && <Leader x1={k.x} y1={k.y} x2={k.x + 150} y2={k.y - 160} at={120} />}
      {k.visible && f > 118 && <Tag text="РАССВЕТ ПОСЛЕ 10:00" sub="уже много лет" x={k.x + 150} y={k.y - 160} at={124} size={46} dot={C.lime} />}
    </>}>
      <EarthScene utc={lerp(16.5, 26, p)} cam={cam} dots={false} nightBoost={3.4} dayGain={1.25} />
    </WsGrade>
  );
};

/** Locator positions (pixels) inside the locator stills public/ws/b/loc_*.jpg (crops of our own Earth renders). */
export const LOC = { ms: [960, 540] as [number, number], uk: [960, 540] as [number, number], es: [960, 540] as [number, number], kg: [960, 540] as [number, number] };

export const SCENES: Record<string, React.FC> = {
  card: Card, journal: Journal, usEarth: UsEarth, schoolAerial: SchoolAerial, busNight: BusNight, walkers: Walkers, tripField: TripFieldShot,
  mississippi: Mississippi, risk: Risk, coinIntro: CoinIntro, britain: Britain, coinFaces: CoinFaces, drunk: Drunk, coinWobble: CoinWobble,
  capitol: Capitol, toAsia: ToAsia,
};
