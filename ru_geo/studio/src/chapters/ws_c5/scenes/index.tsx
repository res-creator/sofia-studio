import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { OutlineText } from "../../../lib/OutlineText";
import { WsGrade } from "../../../lib/ws/Grade";
import { BigNumber, ClockPlate, Leader, Tag } from "../../../lib/ws/Type";
import { EarthScene, EarthCam, earthToScreen } from "../../../lib/ws/Earth";
import { CityMapB, CountryCard, EarthPoly, llBox, meridian } from "../../../lib/ws/b/Blocks";
import { lerp } from "../../../lib/ws/b/Shared";
import { C, FONT, clamp, ease } from "../../../lib/ws/theme";

const fadeOut = (f: number, a: number, d = 6) => interpolate(f, [a, a + d], [1, 0], clamp);
const C0: [number, number] = [960, 540];

const Card: React.FC = () => (
  <ChapterCardV2 number="5" title="Как живут другие" bg={<Footage src="ws/c5_madrid.mp4" scale={[1.1, 1.12]} vignette={0} />} />
);

/** Pin + leader + tag on the Earth, hidden when the point is behind the globe. */
const Pin: React.FC<{ lat: number; lon: number; cam: EarthCam; at: number; text: string; sub?: string; dx?: number; dy?: number; dot?: string; f: number }> = ({ lat, lon, cam, at, text, sub, dx = 140, dy = -140, dot = C.lime, f }) => {
  const p = earthToScreen(lat, lon, cam);
  if (!p.visible || f < at) return null;
  return <>
    <Leader x1={p.x} y1={p.y} x2={p.x + dx} y2={p.y + dy} at={at} />
    <Tag text={text} sub={sub} x={p.x + dx} y={p.y + dy} at={at + 3} size={44} dot={dot} anchor={dx < 0 ? "right" : "left"} />
  </>;
};

// 5.02 «В Испании солнце тоже опаздывает. С сорокового года она живёт по времени Центральной Европы, хотя по долготе ей ближе Лондон.»
// SP2: Europe at 8:30 Madrid clock time (Spain still in the night band); the Central-European clock strip lights up and visibly
// overhangs Spain; then the Greenwich meridian (dashed) runs from London straight down through Spain.
const SpainEarth: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 240], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: EarthCam = { lat: lerp(40, 42, p), lon: lerp(-6, 1, p), dist: lerp(2.3, 2.05, p), tlat: lerp(43, 45, p), tlon: lerp(-2, 3, p), tdist: 0.1, fov: 30 };
  const strip = interpolate(f, [128, 146], [0, 1], clamp);
  const mer = interpolate(f, [200, 214], [0, 1], clamp);
  const lab = earthToScreen(56, 16, cam);
  return (
    <WsGrade look="data" id="g502" top={<>
      <Pin f={f} lat={40.42} lon={-3.7} cam={cam} at={6} text="ИСПАНИЯ" sub="с 1940 года" dx={-170} dy={150} />
      {f > 140 && <Tag text="ВРЕМЯ ЦЕНТРАЛЬНОЙ ЕВРОПЫ" x={lab.x} y={lab.y - 40} at={140} size={42} dot="#FFC46B" anchor="center" />}
      <Pin f={f} lat={51.5} lon={-0.13} cam={cam} at={204} text="ЛОНДОН" sub="по долготе — рядом" dx={-190} dy={-120} dot={C.tealBright} />
    </>}>
      <EarthScene utc={7.5} cam={cam} dots={false} nightBoost={3.2}>
        <EarthPoly pts={llBox(36, 56, -9.8, 24)} cam={cam} fill="rgba(255,196,107,0.16)" stroke="#FFC46B" width={3} o={strip} />
        <EarthPoly pts={meridian(0, 34, 60)} cam={cam} closed={false} stroke={C.tealBright} width={4} dash="14 10" o={mer} />
      </EarthScene>
    </WsGrade>
  );
};

// 5.03 SP10 cards: Madrid morning street ≈ 8:30 → A Coruña coast 9:03.
const Madrid: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WsGrade look="sun" amount={0.5} id="g503" top={<>
      <CountryCard img="ws/b/loc_es.jpg" pos={C0} title="МАДРИД" sub="Испания, зима" at={6} out={128} />
      <div style={{ opacity: fadeOut(f, 128, 6) }}><BigNumber n="≈ 8:30" label="рассвет в Мадриде, 21 декабря" x={110} y={680} at={92} size={170} labelSize={44} labelWidth={1100} /></div>
      <CountryCard img="ws/b/loc_es.jpg" pos={C0} title="ЛА-КОРУНЬЯ" sub="Галисия, запад Испании" at={138} />
      <BigNumber n="9:03" label="рассвет в Ла-Корунье, 21 декабря (наш расчёт)" x={110} y={680} at={166} size={190} labelSize={44} labelWidth={1200} />
    </>}>
      <Sequence durationInFrames={134}><Footage src="ws/c5_madrid.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} /></Sequence>
      <Sequence from={134}><Footage src="ws/c5_galicia.mp4" scale={[1.06, 1.12]} vignette={0} filter="brightness(0.85)" /></Sequence>
    </WsGrade>
  );
};

// 5.04 «Испанская Варя ужинает в десять вечера, и мама её не ругает. Отчасти, считают некоторые экономисты, виноваты часы, отчасти
// длинный обед.» — candle-lit restaurant table at night, guests out of focus (real, Pixabay 3152; replaced an AI clip Dec 1 2026) with a clock plate 19:00 → 22:00; then a long lunch table (hands only).
const Dinner: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WsGrade look="sun" amount={0.5} id="g504" top={<>
      <div style={{ opacity: fadeOut(f, 132, 6) }}><ClockPlate from="19:00" to="22:00" at={40} roll={[60, 74]} x={1460} y={420} size={170} caption="ужин испанской Вари" /></div>
      <Tag text="ОТЧАСТИ — ЧАСЫ" sub="считают некоторые экономисты" x={110} y={760} at={226} size={50} dot={C.lime} />
      <Tag text="ОТЧАСТИ — ДЛИННЫЙ ОБЕД" x={110} y={930} at={274} size={50} dot="#FFC46B" />
    </>}>
      <Sequence durationInFrames={138}><Footage src="ws/c5_dinner_real.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} /></Sequence>
      <Sequence from={138}><Footage src="ws/c5_lunch.mp4" scale={[1.06, 1.12]} pan={[[10, 0], [-20, 0]]} vignette={0} /></Sequence>
    </WsGrade>
  );
};

// 5.05 «В Китае с середины прошлого века одно время на всю страну, а в Кашгаре солнце в декабре, по нашему расчёту, встаёт …»
// SP2: one clock strip over the whole country (Kashgar → Shanghai); Beijing already in daylight, Kashgar still in the night band;
// the terminator crawls toward Kashgar.
const ChinaEarth: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 240], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: EarthCam = { lat: lerp(33, 37, p), lon: lerp(110, 92, p), dist: lerp(2.6, 2.2, p), tlat: lerp(34, 37, p), tlon: lerp(108, 90, p), tdist: 0.1, fov: 30 };
  const band = interpolate(f, [62, 80], [0, 1], clamp);
  const lab = earthToScreen(51, 104, cam);
  const utc = interpolate(f, [120, 240], [1.75, 2.1], clamp);
  return (
    <WsGrade look="data" id="g505" top={<>
      {f > 70 && <Tag text="ОДНО ВРЕМЯ НА ВСЮ СТРАНУ" x={lab.x} y={lab.y - 30} at={70} size={44} dot="#FFC46B" anchor="center" />}
      <Pin f={f} lat={39.9} lon={116.4} cam={cam} at={30} text="ПЕКИН" dx={150} dy={-120} dot="#FFC46B" />
      <Pin f={f} lat={39.47} lon={75.99} cam={cam} at={138} text="КАШГАР" dx={-150} dy={150} />
    </>}>
      <EarthScene utc={utc} cam={cam} dots={false} nightBoost={3.2}>
        <EarthPoly pts={llBox(20, 50, 73.5, 134.5)} cam={cam} fill="rgba(255,196,107,0.14)" stroke="#FFC46B" width={3} o={band} />
      </EarthScene>
    </WsGrade>
  );
};

// 5.06 SP10 card Kashgar: «… встаёт в десять двенадцать по пекинским часам. Вот оно, наше название, только в Китае.» — low sun over
// desert; 10:12; then the film's own title comes back over the sunrise and its «ЧТО ЕСЛИ БЫ» gets struck out.
const Kashgar: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [86, 100], [0, 1], { ...clamp, easing: ease.out });
  const k2 = interpolate(f, [92, 106], [0, 1], { ...clamp, easing: ease.out });
  const strike = interpolate(f, [146, 158], [0, 1], { ...clamp, easing: ease.out });
  const line: React.CSSProperties = { fontFamily: FONT.head, fontWeight: 900, color: "#fff", lineHeight: 1.05, textShadow: "0 10px 40px rgba(0,0,0,.75)", letterSpacing: 1 };
  return (
    <WsGrade look="sun" id="g506" top={<>
      <CountryCard img="ws/b/loc_kg.jpg" pos={C0} title="КАШГАР" sub="Китай · пекинские часы" at={4} out={78} />
      <div style={{ opacity: fadeOut(f, 78, 6) }}><BigNumber n="10:12" label="рассвет в Кашгаре, 21 декабря (наш расчёт)" x={110} y={660} at={8} size={200} labelSize={44} labelWidth={1200} /></div>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={{ ...line, fontSize: 96, clipPath: `inset(-20% ${(1 - k) * 100}% -20% 0)` }}>
          <span style={{ position: "relative", display: "inline-block" }}>ЧТО ЕСЛИ БЫ
            <span style={{ position: "absolute", left: -10, top: "52%", height: 16, width: `calc(${strike * 100}% + 20px)`, borderRadius: 8, background: C.crimsonBright, transform: "rotate(-3deg)", boxShadow: "0 4px 14px rgba(0,0,0,.5)" }} />
          </span> СОЛНЦЕ ЗИМОЙ</div>
        <div style={{ ...line, fontSize: 120, marginTop: 6, clipPath: `inset(-20% ${(1 - k2) * 100}% -20% 0)` }}>
          ВСТАВАЛО В <span style={{ color: C.lime, WebkitTextStroke: `6px ${C.limeOutline}`, paintOrder: "stroke fill" }}>10</span> УТРА?</div>
      </AbsoluteFill>
      <Tag text="В КИТАЕ — УЖЕ ТАК" x={960} y={850} at={150} size={50} anchor="center" dot={C.lime} />
    </>}>
      <Footage src="ws/c5_desert_sun.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [0, -20]]} vignette={0} filter={`brightness(${lerp(1, 0.7, k)})`} />
    </WsGrade>
  );
};

// 5.07 «А как у нас? Такой карты для России мы не нашли» — the Russia map with no dots yet; a big question mark.
const OurMap: React.FC = () => {
  const f = useCurrentFrame();
  const p = f / 117;
  return (
    <WsGrade look="data" id="g507" top={<>
      <OutlineText text="?" size={420} x={1480} y={430} width={600} start={4} dur={8} stroke={9} glow={0.9} />
      <Tag text="ТАКОЙ КАРТЫ ДЛЯ РОССИИ НЕ НАШЛИ" x={110} y={940} at={48} size={50} dot={C.crimson} />
    </>}>
      <CityMapB clock={0} shown={0} cam={[1.0 + 0.06 * p, 940, 600]} />
    </WsGrade>
  );
};

// 5.08 «и посчитали сами.» — real close-up: calculator and notes on a desk.
const Calc: React.FC = () => (
  <WsGrade look="sun" amount={0.4} id="g508" top={<Tag text="ПОСЧИТАЛИ САМИ" x={110} y={150} at={4} size={56} dot={C.lime} />}>
    <Footage src="ws/c5_calc.mp4" scale={[1.06, 1.14]} pan={[[0, 0], [-20, 10]]} vignette={0} filter="brightness(0.85)" />
  </WsGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, spainEarth: SpainEarth, madrid: Madrid, dinner: Dinner, chinaEarth: ChinaEarth, kashgar: Kashgar, ourMap: OurMap, calc: Calc,
};
