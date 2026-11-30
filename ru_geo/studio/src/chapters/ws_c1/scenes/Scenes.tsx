import * as THREE from "three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { Word3D } from "../../../lib/Word3D";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { project } from "../../../lib/three/CameraRig";
import type { Cam } from "../../../lib/three/CameraRig";
import { WsGrade } from "../../../lib/ws/Grade";
import { BigNumber, Leader, Tag } from "../../../lib/ws/Type";
import { EarthScene, EarthCam, earthToScreen } from "../../../lib/ws/Earth";
import { CityMap } from "../../../lib/ws/CityMap";
import { RUSSIA, CITIES } from "../../../lib/ws/data/russia";
import { SunDisc, WinterPad } from "../../../lib/ws/Objects";
import { C, FONT, WS, clamp, ease } from "../../../lib/ws/theme";
import { ClockSun } from "../../../lib/ws/a/ClockSun";
import { GlowAt, MiniClock, Specks, mapXY } from "../../../lib/ws/a/Bits";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: number[], b: number[], t: number) => a.map((v, i) => lerp(v, b[i], t)) as [number, number, number];

// 1.01 card
export const Card: React.FC = () => (
  <ChapterCardV2 number="1" title="Час, которого нет" bg={<Footage src="ws/c1_clock_tower.mp4" vignette={0} scale={[1.1, 1.14]} />} />
);

// 1.02 «Когда полдень? Часы говорят: в двенадцать. Солнце говорит: когда я выше всего.» — SP3: the wall clock; its hour hand runs to
// 12:00 while the sun (a second "hand" under the glass, SOLAR time) lags behind; the sun reaches the top only when the clock says ~13:00.
const LAG = 0.93; // Petersburg, 21 Dec: solar noon ≈ 12:56 on the clock
export const ClockSunShot: React.FC = () => {
  const f = useCurrentFrame();
  const clock = f < 66 ? interpolate(f, [0, 66], [11.2, 12], { ...clamp, easing: ease.inOut })
    : f < 95 ? 12 : interpolate(f, [95, 150], [12, 12 + LAG], { ...clamp, easing: ease.inOut });
  const sun = clock - LAG;
  const p = f / 176;
  const cam: Cam = { pos: [lerp(1.25, 0.85, p), lerp(0.28, 0.1, p), lerp(4.7, 4.2, p)], target: [lerp(0.55, 0.5, p), 0.02, 0], fov: 30 };
  const rot = new THREE.Euler(0.04, -0.3, 0);
  const P = (x: number, y: number, z = 0.06) => { const v = new THREE.Vector3(x, y, z).applyEuler(rot); return project([v.x, v.y, v.z], cam); };
  const ha = ((clock % 12) / 12) * Math.PI * 2, sa = ((sun % 12) / 12) * Math.PI * 2;
  const hand = P(Math.sin(ha) * 0.5, Math.cos(ha) * 0.5);
  const sp = P(Math.sin(sa) * 0.62, Math.cos(sa) * 0.62);
  const handTagO = interpolate(f, [92, 100], [1, 0], clamp);
  return (
    <WsGrade look="sun" amount={0.6} id="g102" top={<>
      <div style={{ opacity: handTagO }}>
        <Leader x1={hand.x} y1={hand.y} x2={1260} y2={300} at={44} />
        <Tag text="ЧАСЫ" sub="в 12:00" x={1260} y={300} at={48} size={50} dot="#fff" />
      </div>
      <Leader x1={sp.x} y1={sp.y} x2={1260} y2={760} at={100} color={WS.sun} />
      <Tag text="СОЛНЦЕ" sub="выше всего — позже" x={1260} y={760} at={104} size={48} dot={WS.sun} />
    </>}>
      <ClockSun clock={clock} sun={sun} sunO={interpolate(f, [80, 100], [0.55, 1], clamp)} gap={interpolate(f, [30, 46], [0, 0.95], clamp)} cam={cam}
        clockRot={[rot.x, rot.y, rot.z]}
        bg={<Footage src="ws/c1_clock_tower.mp4" startFrom={60} scale={[1.18, 1.24]} pan={[[40, 0], [-20, 0]]} vignette={0} filter="blur(7px) brightness(0.62) saturate(0.9)" />} />
    </WsGrade>
  );
};

// 1.03 «И эти двое редко договариваются.» — real winter noon: the sun low, shadows long; the small clock keeps its lime gap.
export const NoonShadow: React.FC = () => (
  <WsGrade look="sun" id="g103" top={<>
    <MiniClock x={1620} y={300} r={140} clock={12} sun={12 - LAG} at={4} />
    <Tag text="ПОЛДЕНЬ ПО ЧАСАМ" x={120} y={140} at={8} size={46} dot={WS.sun} />
  </>}>
    <Footage src="ws/c1_noon_shadow.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </WsGrade>
);

// 1.04 «Земля поворачивается на градус за четыре минуты, поэтому в каждом городе свой солнечный полдень.» — Earth from above the
// pole; the terminator sweeps as the planet turns; a 1° wedge lights in lime; the warm NOON meridian slides across Russia.
const meridian = (lon: number, cam: EarthCam, lat0 = 0, lat1 = 88) => {
  const pts: string[] = [];
  for (let la = lat0; la <= lat1; la += 2) { const s = earthToScreen(la, lon, cam); if (s.visible) pts.push(`${s.x.toFixed(1)},${s.y.toFixed(1)}`); }
  return pts.join(" ");
};
export const EarthTurn: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 192], [0, 1], clamp);
  const utc = lerp(4.6, 7.6, p);
  const cam: EarthCam = { lat: lerp(70, 66, p), lon: lerp(72, 82, p), dist: lerp(2.85, 2.55, p), tlat: lerp(62, 58, p), tlon: lerp(72, 80, p), tdist: 0.35, fov: 32, roll: 0 };
  const noonLon = (12 - utc) * 15;
  const wedgeA = earthToScreen(0, 60, cam);
  const wedge = [...Array.from({ length: 45 }, (_, i) => earthToScreen(i * 2, 60, cam)), ...Array.from({ length: 45 }, (_, i) => earthToScreen(88 - i * 2, 61, cam))]
    .filter((s) => s.visible).map((s) => `${s.x.toFixed(1)},${s.y.toFixed(1)}`).join(" ");
  const wk = interpolate(f, [30, 44], [0, 1], clamp);
  const nk = interpolate(f, [138, 150], [0, 1], clamp);
  const lab = earthToScreen(52, 61, cam);
  const nl = earthToScreen(60, noonLon, cam);
  return (
    <WsGrade look="data" id="g104" top={<>
      <BigNumber n="1° = 4 мин" label="Земля поворачивается на градус" x={110} y={700} at={72} size={150} labelSize={42} />
      {nk > 0 && nl.visible && <Tag text="СОЛНЕЧНЫЙ ПОЛДЕНЬ" x={nl.x + 24} y={nl.y - 30} at={146} size={42} dot={WS.sun} />}
    </>}>
      <EarthScene utc={utc} clockMsk={utc + 3} cam={cam} dotScale={1.0}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: 24 }, (_, i) => <polyline key={i} points={meridian(i * 15, cam)} fill="none" stroke="rgba(190,215,255,0.22)" strokeWidth={1.6} />)}
          <polygon points={wedge} fill={C.lime} opacity={0.85 * wk} style={{ filter: `drop-shadow(0 0 10px ${C.lime})` }} />
          <polyline points={meridian(noonLon, cam, 30, 88)} fill="none" stroke={WS.sun} strokeWidth={6} opacity={nk} style={{ filter: "drop-shadow(0 0 12px #FFB547)" }} />
        </svg>
        {/* editor: the «1 ГРАДУС» label leaves before «СОЛНЕЧНЫЙ ПОЛДЕНЬ» arrives (they overlapped at the end of the shot) */}
        {wk > 0 && lab.visible && f < 140 && <AbsoluteFill style={{ opacity: interpolate(f, [128, 138], [1, 0], clamp) }}>
          <Leader x1={lab.x} y1={lab.y} x2={lab.x + 220} y2={lab.y - 170} at={40} color={C.lime} />
          <Tag text="1 ГРАДУС" x={lab.x + 220} y={lab.y - 170} at={44} size={44} />
        </AbsoluteFill>}
      </EarthScene>
    </WsGrade>
  );
};

// 1.05 «А часы делят страну на пояса. Широкие полосы с одним временем на всех.» — map of Russia; wide time-zone strips wipe in
// (illustrative bands, not exact borders); every city in the Moscow band shows the same clock.
const BANDS: [number, number][] = [[19, 26], [26, 49], [49, 55], [55, 66], [66, 77], [77, 97], [97, 112], [112, 133], [133, 148], [148, 162], [162, 192]];
const bandPath = (a: number, b: number) => {
  const L: string[] = [];
  for (let la = 38; la <= 84; la += 2) L.push(mapXY(a, la).join(","));
  for (let la = 84; la >= 38; la -= 2) L.push(mapXY(b, la).join(","));
  return "M" + L.join(" L") + "Z";
};
export const Zones: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 136], [1.0, 1.08], clamp);
  const msk = interpolate(f, [62, 72], [0, 1], clamp);
  const mskCities = CITIES.filter((c) => c.off === 3 && c.lon > 26 && c.lon < 49);
  return (
    <WsGrade look="data" id="g105" top={<>
      <Tag text="ЧАСОВЫЕ ПОЯСА" x={110} y={120} at={2} size={48} dot={C.tealBright} />
      <Tag text="ОДНО ВРЕМЯ НА ВСЕХ" x={110} y={950} at={70} size={52} dot={C.lime} />
    </>}>
      <CityMap clock={12} cam={[push, 960, 540]}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs><clipPath id="ruClip"><path d={RUSSIA} /></clipPath></defs>
          <g clipPath="url(#ruClip)">
            {BANDS.map(([a, b], i) => {
              const k = interpolate(f, [4 + i * 4, 14 + i * 4], [0, 1], clamp);
              const isM = i === 1;
              return <path key={i} d={bandPath(a, b)} fill={isM ? `rgba(215,224,18,${0.1 + 0.22 * msk})` : i % 2 ? "rgba(120,175,240,0.26)" : "rgba(120,175,240,0.1)"}
                stroke="rgba(200,225,255,0.75)" strokeWidth={2.2} opacity={k} />;
            })}
          </g>
          {mskCities.map((c, i) => <circle key={c.n} cx={c.x} cy={c.y} r={9 + 5 * Math.sin(f / 4 + i)} fill="none" stroke={C.lime} strokeWidth={2.5} opacity={msk * 0.8} />)}
        </svg>
        <div style={{ position: "absolute", left: 300, top: 300, opacity: msk }}><MiniClock x={70} y={70} r={58} clock={12} at={62} /></div>
      </CityMap>
    </WsGrade>
  );
};

// 1.06 «В Москве зимой солнце выше всего около 12:30. В Петербурге почти в час дня.» — Earth glides over the west of Russia;
// clock faces pinned to the cities show the clock at the moment the sun stands highest (sun at the top of the dial).
export const EarthNoon: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 183], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: EarthCam = { lat: lerp(47, 49, p), lon: lerp(30, 46, p), dist: lerp(1.95, 1.85, p), tlat: lerp(56.5, 57.5, p), tlon: lerp(35, 48, p), tdist: 0.6, fov: 30 };
  const msk = earthToScreen(55.75, 37.62, cam), spb = earthToScreen(59.94, 30.31, cam);
  return (
    <WsGrade look="data" id="g106">
      <EarthScene utc={9.5} clockMsk={12.5} cam={cam} dotScale={1.1} dayGain={1.55}>
        <MiniClock x={msk.x + 40} y={msk.y + 160} r={88} clock={12.45} sun={12} at={8} />
        <Leader x1={msk.x} y1={msk.y} x2={msk.x + 40} y2={msk.y + 80} at={6} />
        <Tag text="МОСКВА" sub="солнце выше всего ≈ 12:30" x={msk.x + 150} y={msk.y + 160} at={12} size={46} dot={WS.sun} />
        <MiniClock x={spb.x + 200} y={spb.y - 20} r={88} clock={12.94} sun={12} at={128} />
        <Leader x1={spb.x} y1={spb.y} x2={spb.x + 110} y2={spb.y - 20} at={126} />
        <Tag text="ПЕТЕРБУРГ" sub="почти 13:00" x={spb.x + 310} y={spb.y - 20} at={132} size={46} dot={WS.sun} />
      </EarthScene>
    </WsGrade>
  );
};

// 1.07 «А в Новосибирске в 13:26.» — real Siberian winter city; the latest of the three.
export const Siberia: React.FC = () => (
  <WsGrade look="sun" amount={0.5} id="g107" top={<>
    <MiniClock x={1660} y={300} r={120} clock={13 + 26 / 60} sun={12} at={30} />
    <BigNumber n="13:26" label="солнечный полдень в Новосибирске, 21 декабря" x={110} y={640} at={36} size={190} labelSize={44} labelWidth={1300} />
  </>}>
    <Footage src="ws/c1_siberia_city.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-20, -10]]} vignette={0} filter="brightness(0.85)" />
  </WsGrade>
);

// 1.08 «Почему так поздно? В 30-м году часы в стране перевели на час вперёд.» — a paper sheet «1930» under a desk lamp (own
// illustration, not a copy of the act); a stamp «+1 ЧАС» lands; the little clock on the sheet jumps one full turn.
export const Decree: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 153], [0.98, 1.05], clamp);
  const st = interpolate(f, [110, 116], [0, 1], { ...clamp, easing: ease.back });
  const clock = interpolate(f, [114, 132], [12, 13], { ...clamp, easing: ease.inOut });
  const shake = f >= 116 && f < 122 ? Math.sin(f * 3) * 4 : 0;
  return (
    <WsGrade look="data" id="g108" top={<Tag text="ВСЯ СТРАНА · 1930" x={110} y={120} at={50} size={46} dot={C.crimson} />}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 70% at 55% 45%, #3a2c1d 0%, #120c07 75%)" }} />
      <AbsoluteFill style={{ transform: `scale(${push}) translateY(${shake}px)`, perspective: 1800 }}>
        <div style={{ position: "absolute", left: 600, top: 90, width: 780, height: 900, transform: "rotateX(24deg) rotateZ(-6deg)", transformOrigin: "50% 30%",
          background: "linear-gradient(170deg,#efe4cc 0%,#e2d4b4 60%,#cfbf9b 100%)", boxShadow: "0 40px 80px rgba(0,0,0,.65)", borderRadius: 6 }}>
          <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(90,70,40,0.05) 0 2px, rgba(0,0,0,0) 2px 7px)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: "Courier New, monospace", fontWeight: 700, fontSize: 190, color: "#2b2219", letterSpacing: 8 }}>1930</div>
          {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: "absolute", left: 80, top: 320 + i * 44, height: 16, width: 610 - (i % 3) * 110 - (i === 6 ? 260 : 0), background: "rgba(60,45,30,0.32)", borderRadius: 4 }} />)}
          <div style={{ position: "absolute", left: 520, top: 600 }}><MiniClock x={90} y={90} r={92} clock={clock} at={-10} /></div>
          <div style={{ position: "absolute", left: 80, top: 640, width: 400, height: 160, border: `10px solid ${C.crimsonBright}`, borderRadius: 18, color: C.crimsonBright,
            fontFamily: FONT.head, fontWeight: 900, fontSize: 104, lineHeight: "150px", textAlign: "center", transform: `rotate(-9deg) scale(${2.2 - 1.2 * st})`, opacity: st * 0.92,
            mixBlendMode: "multiply" }}>+1 ЧАС</div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 45% 55% at 40% 25%, rgba(255,210,140,0.22), rgba(0,0,0,0) 70%)", mixBlendMode: "screen" }} />
    </WsGrade>
  );
};

// 1.09 «С коротким перерывом так и живём. Это называют декретным временем.» — real winter street with a tram and panel blocks;
// the words ДЕКРЕТНОЕ ВРЕМЯ stand over it.
export const DecreeLife: React.FC = () => (
  <WsGrade look="night" amount={0.5} id="g109" top={<Tag text="ТАК И ЖИВЁМ" x={110} y={120} at={8} size={46} dot={C.lime} />}>
    <Footage src="ws/c1_tram_blocks.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0}>
      <Word3D text="ДЕКРЕТНОЕ ВРЕМЯ" x={960} y={560} size={124} start={88} revealDur={8} depth={0.07} shadow={{ dx: 0, dy: 18, blur: 24, opacity: 0.55 }} />
    </Footage>
  </WsGrade>
);

// 1.10 «Дальше будут три зимы,» — the three pads close up; the sun rises late behind them.
export const PadsPreview: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 54], [1.04, 1.12], clamp);
  return (
    <WsGrade look="data" id="g110">
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at 50% 60%, #1a2a40 0%, ${WS.navyEdge} 100%)` }} />
      <SunDisc x={1500} y={interpolate(f, [0, 54], [760, 600], clamp)} r={70} o={0.9} />
      <Specks seed="p110" />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <WinterPad years="2011/12" x={520} y={560} at={-30} w={360} rot={-6} dark={0.25} />
        <WinterPad years="2012/13" x={900} y={590} at={-30} w={360} rot={2} dark={0.25} />
        <WinterPad years="2013/14" x={1280} y={560} at={-30} w={360} rot={7} dark={0.25} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 960, top: 900, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 84, color: "#fff", letterSpacing: 4,
        textShadow: "0 6px 20px rgba(0,0,0,.6)", opacity: interpolate(f, [4, 12], [0, 1], clamp) }}>ТРИ ЗИМЫ</div>
    </WsGrade>
  );
};

// 1.11 «…когда солнце в Петербурге приходило к третьему уроку.» — real frost on a window with the low sun; «3-Й УРОК» (rhymes with
// the cold open's «2-Й УРОК»).
export const FrostWindow: React.FC = () => (
  <WsGrade look="sun" amount={0.5} id="g111" top={<OutlineText text="3-Й УРОК" size={190} x={1180} y={560} width={1300} start={58} dur={8} stroke={7} glow={1.1} />}>
    <Footage src="ws/c1_frost_window.mp4" scale={[1.08, 1.16]} pan={[[20, 0], [-20, 0]]} vignette={0} filter="brightness(0.62) contrast(1.1)" />
  </WsGrade>
);

// 1.12 «Подпишитесь, пока светло. В Петербурге в декабре это ненадолго.» — canal at dusk: the warm light drains away while the
// line is said; on «ненадолго» the street lamps come on (wit). → flash.
export const LAMPS: [number, number, number][] = [[120, 250, 46], [192, 290, 40], [248, 314, 34], [290, 330, 30], [340, 346, 28]];
export const Canal: React.FC = () => {
  const f = useCurrentFrame();
  const day = interpolate(f, [0, 100], [1, 0], { ...clamp, easing: ease.inOut });
  const on = interpolate(f, [104, 112], [0, 1], clamp);
  return (
    <WsGrade look="night" amount={1 - day * 0.7} id="g112" top={<Tag text="ПОДПИШИТЕСЬ, ПОКА СВЕТЛО" x={1810} y={120} anchor="right" at={4} size={50} dot={C.crimson} />}>
      <Footage src="ws/c1_canal_dusk.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-25, 0]]} vignette={0} filter={`brightness(${0.62 + 0.5 * day}) saturate(${0.85 + 0.3 * day})`}>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,170,90,0.32), rgba(255,140,60,0.05) 60%)", opacity: day, mixBlendMode: "soft-light" }} />
        <SunDisc x={1560} y={interpolate(f, [0, 110], [330, 520], clamp)} r={44} o={day} glow={day} />
        {LAMPS.map(([x, y, r], i) => <GlowAt key={i} x={x} y={y} r={r * 2.4} on={on * (0.9 + 0.1 * Math.sin(f / 3 + i))} />)}
      </Footage>
    </WsGrade>
  );
};
