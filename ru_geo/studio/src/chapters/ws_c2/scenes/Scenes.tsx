import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { Word3D } from "../../../lib/Word3D";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { project } from "../../../lib/three/CameraRig";
import type { Cam } from "../../../lib/three/CameraRig";
import { WsGrade } from "../../../lib/ws/Grade";
import { BigNumber, ClockPlate, Leader, Tag } from "../../../lib/ws/Type";
import { EarthScene, EarthCam, earthToScreen } from "../../../lib/ws/Earth";
import { CityMap, MapLabel } from "../../../lib/ws/CityMap";
import { CITIES } from "../../../lib/ws/data/russia";
import { C, FONT, WS, clamp, ease } from "../../../lib/ws/theme";
import { DioramaA, LAMP_S, VARYA_SIDE, routePoint, routeYaw } from "../../../lib/ws/a/DioramaA";
import { DayPad, MiniClock, Specks, litWindowCanvas } from "../../../lib/ws/a/Bits";
import { glowTexture } from "../../../lib/ws/a/ClockSun";
import * as THREE from "three";
import { useMemo } from "react";
import { Timetable } from "../../../lib/ws/Objects";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// 2.01 card — bg: the same night street the mum walks in (blurred real lamps).
export const Card: React.FC = () => (
  <ChapterCardV2 number="2" title="Три зимы без перевода" bg={<Footage src="ws/c2_dark_street.mp4" vignette={0} scale={[1.1, 1.14]} startFrom={40} />} />
);

// 2.02 «Двадцать седьмого марта 2011 года страна в последний раз перевела стрелки на летнее время.» — a tear-off day calendar
// «27 МАРТ 2011» on a dark desk; the page is torn off on «в последний раз»; the clock beside it jumps one hour forward.
export const LastPage: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 215], [1.0, 1.07], clamp);
  const tear = interpolate(f, [128, 150], [0, 1], { ...clamp, easing: ease.in });
  const clock = interpolate(f, [150, 168], [2, 3], { ...clamp, easing: ease.inOut });
  return (
    <WsGrade look="data" id="g202" top={<>
      <Tag text="ПОСЛЕДНИЙ ПЕРЕВОД" x={110} y={120} at={124} size={48} dot={C.crimson} />
      <Tag text="+1 ЧАС · ЛЕТНЕЕ ВРЕМЯ" x={1210} y={860} at={176} size={46} dot={WS.sun} />
    </>}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 65% 70% at 42% 45%, #1c2b40 0%, #03070d 100%)" }} />
      <Specks seed="p202" o={0.35} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <DayPad day="27" month="МАРТ" year="2011" x={700} y={560} w={540} rot={-4} tear={tear} next={{ day: "28", month: "МАРТ", year: "2011" }} />
        <MiniClock x={1440} y={500} r={190} clock={clock} at={-10} />
      </AbsoluteFill>
    </WsGrade>
  );
};

// 2.03 «Осенью назад их не вернули.» — real old clock face, hands standing still.
export const NotBack: React.FC = () => (
  <WsGrade look="night" amount={0.6} id="g203" top={<Tag text="ОСЕНЬЮ — НЕ ВЕРНУЛИ" x={110} y={120} at={4} size={50} dot={C.crimson} />}>
    <Footage src="ws/c2_clock_macro.mp4" scale={[1.06, 1.14]} pan={[[0, 0], [-20, 10]]} vignette={0} />
  </WsGrade>
);

// 2.04 «Главный довод сторонников: сам перевод стрелок сбивает самочувствие.» — alarm clock → a man asleep in the dark.
export const Argument: React.FC = () => (
  <WsGrade look="night" amount={0.5} id="g204" top={<Tag text="ДОВОД: ПЕРЕВОД СТРЕЛОК СБИВАЕТ САМОЧУВСТВИЕ" x={110} y={950} at={18} size={44} dot={C.lime} />}>
    <Sequence durationInFrames={78}><Footage src="ws/c2_alarm_desk.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} /></Sequence>
    <Sequence from={78}><Footage src="ws/c2_sleeper.mp4" scale={[1.04, 1.1]} vignette={0} /></Sequence>
  </WsGrade>
);

// 2.05 «А потом пришёл декабрь. В Москве рассвет сдвинулся к десяти. В Петербурге к одиннадцати.» — SP2 Earth on 21.12.2012 with
// the 2012 clocks (one hour ahead of today): dots wake as the terminator arrives; plates roll today's sunrise → 2012's.
export const Earth2012: React.FC = () => {
  const f = useCurrentFrame();
  const utc = f < 122 ? interpolate(f, [0, 122], [5.55, 5.96], clamp) : interpolate(f, [122, 176], [5.96, 7.0], clamp);
  const p = interpolate(f, [0, 198], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: EarthCam = { lat: lerp(46, 50, p), lon: lerp(42, 36, p), dist: lerp(2.25, 1.95, p), tlat: 58, tlon: lerp(40, 35, p), tdist: 0.6, fov: 30 };
  const msk = earthToScreen(55.75, 37.62, cam), spb = earthToScreen(59.94, 30.31, cam);
  return (
    <WsGrade look="data" id="g205" top={<Tag text="ДЕКАБРЬ 2012 · ЧАСЫ БЕЗ ПЕРЕВОДА" x={110} y={120} at={6} size={44} dot={C.crimson} />}>
      <EarthScene utc={utc} clockMsk={utc + 3} shift={1} cam={cam} dotScale={1.15}>
        <Leader x1={msk.x} y1={msk.y} x2={1330} y2={700} at={100} />
        <ClockPlate from="8:57" to="9:57" at={104} roll={[110, 124]} x={1450} y={760} size={96} caption="Москва" />
        <Leader x1={spb.x} y1={spb.y} x2={640} y2={420} at={160} />
        <ClockPlate from="10:00" to="11:00" at={162} roll={[166, 180]} x={520} y={360} size={96} caption="Петербург" />
      </EarthScene>
    </WsGrade>
  );
};

// 2.06 «В Архангельске, по нашему расчёту, почти к 11:20.» — real snowy northern city; plate → the three numbers in one line.
export const Arkhangelsk: React.FC = () => {
  const f = useCurrentFrame();
  const plateO = interpolate(f, [100, 108], [1, 0], clamp);
  return (
    <WsGrade look="night" amount={0.7} id="g206" top={<>
      <div style={{ opacity: plateO }}><ClockPlate from="10:19" to="11:19" at={58} roll={[80, 94]} x={960} y={420} size={170} caption="Архангельск, наш расчёт" /></div>
      <BigNumber n="9:57 / 11:00 / 11:19" label="рассвет 21.12.2012: Москва, Петербург, Архангельск" x={110} y={640} at={104} size={140} labelSize={42} labelWidth={1500} />
    </>}>
      <Footage src="ws/c3_north_town.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-30, -10]]} vignette={0} />
    </WsGrade>
  );
};

// 2.07 «Варя тогда только родилась. Её мама гуляла с коляской в девять утра, и фонари ещё горели.» — SP1 variant: the same street,
// mum (taller figurine) pushes a pram under the lamps; «9:00»; on «фонари ещё горели» the lamps pulse.
const SM = (fl: number) => 40 + fl * 0.035; // mum's slower walk (m per frame)
export const Pram: React.FC = () => {
  const f = useCurrentFrame();
  const t = 140 + f / 30, s = SM(f);
  const p = f / 207;
  const cam: Cam = { pos: routePoint(s + lerp(4.8, 3.6, p), lerp(-4.2, -3.2, p), lerp(2.2, 1.8, p)), target: routePoint(s - 0.6, VARYA_SIDE + 0.4, 1.15), fov: 38 };
  const counted = LAMP_S.map((ls) => { const d = Math.abs(ls - s); return f >= 163 ? f - 163 - Math.round(d / 6) : -1; });
  const head = project(routePoint(s, VARYA_SIDE, 2.15), cam);
  return (
    <WsGrade look="night" id="g207" top={<>
      <OutlineText text="9:00" size={240} x={1460} y={260} width={800} start={128} dur={8} stroke={8} glow={0.9} />
      <Leader x1={head.x} y1={head.y} x2={head.x - 200} y2={head.y - 150} at={40} />
      <Tag text="МАМА С КОЛЯСКОЙ" sub="Варя только родилась" x={head.x - 200} y={head.y - 150} at={44} size={46} anchor="right" />
    </>}>
      <DioramaA s={s} t={t} cam={cam} figure="mum" counted={counted} />
    </WsGrade>
  );
};

// 2.08 «Родители жаловались: ребёнка в садик ведёшь ночью, забираешь тоже почти ночью.» — real dark street (morning) → night lights (evening).
export const NightKids: React.FC = () => (
  <WsGrade look="night" id="g208" top={<>
    <Sequence durationInFrames={106}><Tag text="В САДИК — НОЧЬЮ" x={110} y={950} at={50} size={52} dot={C.crimson} /></Sequence>
    <Sequence from={106}><Tag text="ИЗ САДИКА — ПОЧТИ НОЧЬЮ" x={110} y={950} at={6} size={52} dot={C.crimson} /></Sequence>
  </>}>
    <Sequence durationInFrames={106}><Footage src="ws/c2_dark_street.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0} /></Sequence>
    <Sequence from={106}><Footage src="ws/c2_night_bokeh.mp4" scale={[1.04, 1.1]} vignette={0} /></Sequence>
  </WsGrade>
);

// 2.09 «Кое-где школы и предприятия сами сдвигали начало дня на час позже.» — the school timetable board slides one row down; the
// clock beside it moves the start one hour later (no digits: the narration says «на час»).
export const StartLater: React.FC = () => {
  const f = useCurrentFrame();
  const slide = interpolate(f, [70, 92], [0, 1], { ...clamp, easing: ease.inOut });
  const clock = interpolate(f, [70, 92], [8.5, 9.5], { ...clamp, easing: ease.inOut });
  const push = interpolate(f, [0, 149], [1.0, 1.06], clamp);
  return (
    <WsGrade look="data" id="g209" top={<Tag text="НАЧАЛО ДНЯ — НА ЧАС ПОЗЖЕ" x={110} y={950} at={74} size={52} dot={C.lime} />}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 70% at 45% 45%, #1a2a2a 0%, #03080a 100%)" }} />
      <Specks seed="p209" o={0.3} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <div style={{ position: "absolute", left: 0, top: slide * 150 }}>
          <Timetable x={330} y={150} at={-20} rows={["1 УРОК", "2 УРОК", "3 УРОК"]} w={640} />
        </div>
        <MiniClock x={1400} y={470} r={220} clock={clock} at={-10} />
      </AbsoluteFill>
    </WsGrade>
  );
};

// 2.10 «То есть часы переводили обратно, только вручную.» — real watch, hands running backwards; ВРУЧНУЮ.
export const Manual: React.FC = () => (
  <WsGrade look="night" amount={0.5} id="g210">
    <Footage src="ws/c2_watch.mp4" scale={[1.06, 1.14]} vignette={0} filter="brightness(0.85)">
      <Word3D text="ВРУЧНУЮ" x={1250} y={540} size={160} start={64} revealDur={8} depth={0.07} shadow={{ dx: 0, dy: 18, blur: 24, opacity: 0.6 }} />
    </Footage>
  </WsGrade>
);

// 2.11 «По опросам ВЦИОМ, в феврале 11-го года, ещё до первой тёмной зимы, решение одобряли почти три человека из четырёх. Через два
// года примерно треть.» — SP6: a real block of flats at dusk; 12 windows are marked; 9 of 12 light up (≈ 3 of 4), whip to 2013:
// only 4 of 12 stay lit (≈ a third). Numbers roll in the corner.
export const WIN: [number, number][] = [];
const WX = [610, 760, 1050, 1150], WY = [470, 565, 660];
for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) WIN.push([WX[c], WY[r]]);
const LIT11 = [0, 1, 2, 4, 5, 7, 8, 9, 11];
const LIT13 = [1, 5, 8, 10];
export const Poll: React.FC = () => {
  const f = useCurrentFrame();
  const whip = interpolate(f, [262, 272], [0, 1], clamp);
  const pre = f < 267;
  const wk = (i: number) => {
    if (pre) { const j = LIT11.indexOf(i); return j < 0 ? 0 : interpolate(f, [196 + j * 3, 202 + j * 3], [0, 1], clamp); }
    return LIT13.includes(i) ? 1 : interpolate(f, [267, 280], [1, 0], clamp) * (LIT11.includes(i) ? 1 : 0);
  };
  const frameO = interpolate(f, [30, 44], [0, 1], clamp);
  const blur = Math.sin(whip * Math.PI) * 18;
  return (
    <WsGrade look="night" amount={0.3} id="g211" top={<>
      <Tag text={pre ? "ВЦИОМ · ФЕВРАЛЬ 2011" : "ВЦИОМ · 2013"} x={110} y={120} at={pre ? 10 : 268} size={48} dot={C.tealBright} />
      {pre && <Tag text="ЕЩЁ ДО ПЕРВОЙ ТЁМНОЙ ЗИМЫ" x={110} y={210} at={110} size={42} dot="" />}
      {f < 296 && <BigNumber n="73 %" label="одобряли отмену перевода часов" x={110} y={790} at={204} size={150} labelSize={42} />}
      <BigNumber n="73 % → 34 %" label="одобряли отмену перевода часов (ВЦИОМ, 2011 → 2013)" x={110} y={790} at={296} size={150} labelSize={42} labelWidth={1400} />
    </>}>
      <Footage src="ws/c2_blocks.mp4" scale={[1.08, 1.14]} vignette={0} filter={`brightness(1.75) contrast(1.12) saturate(0.95) blur(${blur}px)`}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, filter: blur ? `blur(${blur}px)` : undefined }}>
          {WIN.map(([x, y], i) => {
            const k = wk(i);
            return (
              <g key={i}>
                <rect x={x - 32} y={y - 38} width={64} height={76} rx={4} fill={`rgba(255,196,107,${0.85 * k})`} stroke={`rgba(220,235,255,${0.75 * frameO})`} strokeWidth={4} />
                {k > 0 && <rect x={x - 70} y={y - 76} width={140} height={152} rx={30} fill="rgba(255,180,90,0.22)" opacity={k} style={{ filter: "blur(18px)" }} />}
                {k > 0 && <rect x={x - 3} y={y - 38} width={6} height={76} fill={`rgba(90,60,30,${0.5 * k})`} />}
              </g>
            );
          })}
        </svg>
      </Footage>
    </WsGrade>
  );
};

// 2.12 «Осенью 14-го года большинство регионов по новому закону перевели часы на час назад,» — the page comes BACK down onto the
// block: «26 ОКТЯБРЬ 2014»; the clock rolls one hour back.
export const Page2014: React.FC = () => {
  const f = useCurrentFrame();
  const back = interpolate(f, [4, 22], [0, 1], { ...clamp, easing: ease.out });
  const clock = interpolate(f, [128, 150], [2, 1], { ...clamp, easing: ease.inOut });
  const push = interpolate(f, [0, 185], [1.06, 1.0], clamp);
  return (
    <WsGrade look="data" id="g212" top={<>
      <Tag text="ПО НОВОМУ ЗАКОНУ" x={110} y={120} at={60} size={46} dot={C.tealBright} />
      <Tag text="−1 ЧАС" x={1290} y={860} at={146} size={56} dot={C.tealBright} />
    </>}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 65% 70% at 42% 45%, #2a2216 0%, #05070a 100%)" }} />
      <Specks seed="p212" o={0.25} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <DayPad day="26" month="ОКТЯБРЬ" year="2014" x={700} y={560} w={540} rot={3} back={back} next={{ day: "25", month: "ОКТЯБРЬ", year: "2014" }} />
        <MiniClock x={1440} y={500} r={190} clock={clock} at={-10} />
      </AbsoluteFill>
    </WsGrade>
  );
};

// 2.13 «и сезонно их больше не переводят.» — real autumn (students under yellow trees).
export const Autumn: React.FC = () => (
  <WsGrade look="sun" amount={0.5} id="g213" top={<Tag text="БЕЗ СЕЗОННОГО ПЕРЕВОДА" x={110} y={950} at={6} size={50} dot={C.lime} />}>
    <Footage src="ws/c2_autumn.mp4" scale={[1.04, 1.1]} vignette={0} />
  </WsGrade>
);

// 2.14 «Но через пару лет несколько регионов сами попросили вернуть лишний час.» — map: the cities of the regions that moved their
// clocks one hour forward again (Новосибирск, Томск, Алтай, Астрахань, Саратов, Ульяновск, Забайкалье, Сахалин) pulse.
const BACK = ["Новосибирск", "Бердск", "Томск", "Северск", "Барнаул", "Бийск", "Рубцовск", "Ульяновск", "Димитровград", "Астрахань", "Саратов", "Энгельс", "Балаково", "Чита", "Южно-Сахалинск"];
export const Regions: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 148], [1.0, 1.04], clamp);
  const on = f >= 34;
  const k = push;
  return (
    <WsGrade look="data" id="g214" top={<Tag text="ВЕРНУЛИ ЛИШНИЙ ЧАС" x={110} y={120} at={40} size={50} dot={C.tealBright} />}>
      <CityMap clock={12} cam={[k, 960, 560]} dim={on ? 0.8 : 0} highlight={on ? (c) => BACK.includes(c.n) : undefined}>
        <MapLabel city="Новосибирск" at={50} k={k} text="Новосибирск" size={40} />
        <MapLabel city="Барнаул" at={66} k={k} text="Барнаул" side="left" size={40} />
        <MapLabel city="Саратов" at={74} k={k} text="Саратов" side="left" size={40} />
        <MapLabel city="Астрахань" at={82} k={k} text="Астрахань" size={40} />
        <MapLabel city="Ульяновск" at={90} k={k} text="Ульяновск" size={40} />
      </CityMap>
    </WsGrade>
  );
};

// 2.15 «Светлый вечер, видимо, оказался им дороже.» — real winter sunset over a city.
export const BrightEvening: React.FC = () => (
  <WsGrade look="sun" id="g215" top={<Tag text="СВЕТЛЫЙ ВЕЧЕР" x={110} y={950} at={8} size={52} dot={WS.sun} />}>
    <Footage src="ws/c2_sunset.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </WsGrade>
);

// 2.16 «Новосибирск, например, живёт сейчас по тем же часам, что и в 12-м году.» — real frozen river at dusk; the clock pin.
export const Novosib: React.FC = () => (
  <WsGrade look="sun" amount={0.6} id="g216" top={<>
    <Tag text="НОВОСИБИРСК" sub="часы — как в 2012 году" x={110} y={150} at={6} size={52} dot={C.tealBright} />
    <MiniClock x={1640} y={300} r={130} clock={17} at={20} />
  </>}>
    <Footage src="ws/c2_ice_river.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-25, 0]]} vignette={0} />
  </WsGrade>
);

// 2.17 «Кто же прав? Спросим у тела.» — SP1: night facade on Varya's street; the camera pushes into one lit window. → flash.
const WS_S = 62, WS_Y = 5.6;
export const Window: React.FC = () => {
  const f = useCurrentFrame();
  const winMap = useMemo(() => { const t = new THREE.CanvasTexture(litWindowCanvas()); t.colorSpace = THREE.SRGBColorSpace; return t; }, []);
  const glowMap = glowTexture();
  const p = interpolate(f, [0, 131], [0, 1], { ...clamp, easing: ease.inOut });
  const yaw = routeYaw(WS_S) + Math.PI / 2;
  const win = routePoint(WS_S, 11 - 0.12, WS_Y);
  const from = routePoint(WS_S - 7, -1.5, 2.2), to = routePoint(WS_S - 3.6, 2.2, WS_Y - 1.6);
  const cam: Cam = { pos: from.map((v, i) => lerp(v, to[i], p)) as [number, number, number], target: win, fov: lerp(40, 34, p) };
  return (
    <WsGrade look="night" id="g217" top={<div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 140,
      color: "#fff", letterSpacing: 2, textShadow: "0 8px 30px rgba(0,0,0,.75)", opacity: interpolate(f, [6, 14], [0, 1], clamp),
      transform: `translateY(${interpolate(f, [6, 14], [24, 0], clamp)}px)` }}>КТО ЖЕ ПРАВ?</div>}>
      <DioramaA s={10} t={194 + f / 30} cam={cam} figure="none" fog={0.012} inner={
        <group position={win} rotation={[0, yaw, 0]}>
          <mesh><planeGeometry args={[1.5, 1.9]} /><meshBasicMaterial map={winMap} toneMapped={false} side={2} /></mesh>
          <sprite position={[0, 0, 0.3]} scale={[4.5, 4.5, 1]}><spriteMaterial map={glowMap} color="#ffb060" transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} /></sprite>
          <pointLight position={[0, 0, 1.2]} intensity={8} distance={6} color="#ffb46a" />
        </group>
      } />
    </WsGrade>
  );
};
