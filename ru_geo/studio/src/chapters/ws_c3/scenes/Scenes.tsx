import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { Word3D } from "../../../lib/Word3D";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import type { Cam } from "../../../lib/three/CameraRig";
import { project } from "../../../lib/three/CameraRig";
import { EarthPoly } from "../../../lib/ws/b/Blocks";
import { WsGrade } from "../../../lib/ws/Grade";
import { Leader, Tag } from "../../../lib/ws/Type";
import { EarthScene, EarthCam, earthToScreen } from "../../../lib/ws/Earth";
import { C, FONT, WS, clamp, ease } from "../../../lib/ws/theme";
import { DioramaA, routePoint, routeYaw } from "../../../lib/ws/a/DioramaA";
import { HeadClock } from "../../../lib/ws/a/HeadClock";
import { MiniClock, Specks, litWindowCanvas } from "../../../lib/ws/a/Bits";
import * as THREE from "three";
import { useMemo } from "react";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// 3.01 card — bg: warm morning light on a windowsill (the chapter's world).
export const Card: React.FC = () => (
  <ChapterCardV2 number="3" title="Часы внутри" bg={<Footage src="ws/c3_window_cat.mp4" vignette={0} scale={[1.1, 1.14]} />} />
);

// 3.02 «Внутри у вас свои часы,» — real low morning sun on a windowsill (a cat asleep in it).
export const MorningLight: React.FC = () => (
  <WsGrade look="sun" id="g302">
    <Footage src="ws/c3_window_cat.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </WsGrade>
);

// 3.03 «…и каждый день их подводит свет. Утренний свет сдвигает их раньше, вечерний позже.» — SP7: glass head, the clock inside;
// morning light from the left turns the hands back, evening light from the right pushes them forward.
export const HeadClockShot: React.FC = () => {
  const f = useCurrentFrame();
  const morning = interpolate(f, [24, 40, 70, 84, 130, 140], [0, 0.35, 0.35, 1, 1, 0.12], clamp);
  const evening = interpolate(f, [136, 150, 198], [0, 1, 1], clamp);
  const clock = f < 95 ? 7 : f < 150 ? interpolate(f, [95, 124], [7, 6.25], { ...clamp, easing: ease.inOut }) : interpolate(f, [150, 182], [6.25, 7.75], { ...clamp, easing: ease.inOut });
  const p = f / 198;
  const cam: Cam = { pos: [lerp(-0.5, 0.45, p), lerp(1.85, 1.75, p), lerp(5.4, 4.8, p)], target: [0, 1.35, 0], fov: 30 };
  return (
    <WsGrade look="data" id="g303" top={<>
      <Tag text="УТРЕННИЙ СВЕТ" sub="часы — раньше" x={110} y={860} at={82} size={48} dot="#fff1d6" />
      <Tag text="ВЕЧЕРНИЙ СВЕТ" sub="часы — позже" x={1810} y={860} at={146} size={48} dot={WS.sun} anchor="right" />
    </>}>
      <HeadClock clock={clock} morning={morning} evening={evening} cam={cam} second={f * 2} />
      <Specks seed="p303" o={0.25} />
    </WsGrade>
  );
};

// 3.04 «Если утром темно,» — real dark snowy street.
export const DarkMorning: React.FC = () => (
  <WsGrade look="night" id="g304" top={<Tag text="УТРОМ ТЕМНО" x={110} y={950} at={6} size={52} dot={C.crimson} />}>
    <Footage src="ws/c3_night_street.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </WsGrade>
);

// 3.05 «а вечером светло, внутренние часы уезжают на более позднее время.» — real evening light; the inner clock drifts behind the
// wall clock (lime gap grows).
export const LaterClock: React.FC = () => {
  const f = useCurrentFrame();
  const inner = interpolate(f, [40, 130], [7, 5.4], { ...clamp, easing: ease.inOut });
  return (
    <WsGrade look="sun" id="g305" top={<>
      <Tag text="ВЕЧЕРОМ СВЕТЛО" x={110} y={120} at={4} size={52} dot={WS.sun} />
      <MiniClock x={1150} y={560} r={170} clock={7} at={30} />
      <MiniClock x={1600} y={560} r={170} clock={inner} sun={7} at={36} />
      <div style={{ position: "absolute", left: 1150, top: 780, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "#fff", textShadow: "0 3px 14px rgba(0,0,0,.9)",
        opacity: interpolate(f, [34, 42], [0, 1], clamp) }}>на стене</div>
      <div style={{ position: "absolute", left: 1600, top: 780, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: C.lime, textShadow: "0 3px 14px rgba(0,0,0,.9)",
        opacity: interpolate(f, [40, 48], [0, 1], clamp), whiteSpace: "nowrap" }}>внутренние</div>
    </>}>
      <Footage src="ws/c3_evening_light.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [30, 0]]} vignette={0} filter="brightness(0.8)" />
    </WsGrade>
  );
};

// 3.06 «Будильник у Вари звонит в семь,» — real alarm clock by the pillow; «7:00».
export const Alarm: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f >= 46 ? Math.sin(f * 2.6) * 3 : 0;
  return (
    <WsGrade look="night" amount={0.5} id="g306" top={<OutlineText text="7:00" size={250} x={1450} y={330} width={800} start={44} dur={6} stroke={8} glow={0.9} />}>
      <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
        <Footage src="ws/c3_alarm.mp4" scale={[1.06, 1.12]} vignette={0} />
      </AbsoluteFill>
    </WsGrade>
  );
};

// 3.07 «а её внутренние часы уверены, что сейчас глубокая ночь.» — SP1: Varya's street seen from high up at 7:00: deep night, lamps on,
// one window lit (hers); the inner clock beside it shows the middle of the night.
const WS_S = 46, WS_Y = 8.7;
export const DeepNight: React.FC = () => {
  const f = useCurrentFrame();
  const winMap = useMemo(() => { const t = new THREE.CanvasTexture(litWindowCanvas()); t.colorSpace = THREE.SRGBColorSpace; return t; }, []);
  const p = f / 124;
  const yaw = routeYaw(WS_S) + Math.PI / 2;
  const win = routePoint(WS_S, 11 - 0.12, WS_Y);
  const cam: Cam = { pos: routePoint(WS_S - lerp(16, 12, p), lerp(-9, -7, p), lerp(13, 11.5, p)), target: routePoint(WS_S + 2, 6, 4.5), fov: 40 };
  const wp = project(win, cam);
  return (
    <WsGrade look="night" id="g307" top={<>
      <Tag text="ВНУТРЕННИЕ ЧАСЫ: ГЛУБОКАЯ НОЧЬ" x={110} y={120} at={56} size={48} dot={C.crimson} />
      <MiniClock x={1640} y={820} r={130} clock={3.5} at={60} />
      <Leader x1={wp.x} y1={wp.y} x2={wp.x - 140} y2={wp.y + 170} at={20} color={WS.lamp} />
      <Tag text="ОКНО ВАРИ" sub="7:00" x={wp.x - 140} y={wp.y + 170} at={24} size={46} dot={WS.lamp} anchor="right" />
    </>}>
      <DioramaA s={30} t={217 + f / 30} cam={cam} figure="none" fog={0.01} sky="linear-gradient(180deg, #01040b 0%, #050f22 60%, #0b1d3a 100%)" inner={
        <group position={win} rotation={[0, yaw, 0]}>
          <mesh><planeGeometry args={[1.5, 1.9]} /><meshBasicMaterial map={winMap} toneMapped={false} side={2} /></mesh>
          <pointLight position={[0, 0, 1.2]} intensity={10} distance={7} color="#ffb46a" />
        </group>
      } />
    </WsGrade>
  );
};

// 3.08 «Учёные называют это социальным джетлагом:» — real night flight (city lights below the wing); the term as 3D words.
export const Jetlag: React.FC = () => (
  <WsGrade look="night" amount={0.5} id="g308">
    <Footage src="ws/c3_plane_night.mp4" scale={[1.04, 1.1]} vignette={0}>
      <Word3D text="СОЦИАЛЬНЫЙ" x={960} y={430} size={150} start={34} revealDur={8} depth={0.07} shadow={{ dx: 0, dy: 18, blur: 24, opacity: 0.6 }} />
      <Word3D text="ДЖЕТЛАГ" x={960} y={620} size={170} start={44} revealDur={8} depth={0.07} face={C.lime} side={["#9aa30c", "#4d5206"]} shadow={{ dx: 0, dy: 18, blur: 24, opacity: 0.6 }} />
    </Footage>
  </WsGrade>
);

// 3.09 «будто каждый понедельник вы прилетаете из другого пояса.» — real wing above the clouds.
export const Monday: React.FC = () => (
  <WsGrade look="sun" amount={0.5} id="g309" top={<Tag text="КАЖДЫЙ ПОНЕДЕЛЬНИК" sub="как из другого пояса" x={110} y={150} at={10} size={52} dot={C.lime} />}>
    <Footage src="ws/c3_wing.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </WsGrade>
);

// 3.10 «Это не болезнь, а разница между вами и будильником.» — dark bedroom; the alarm clock (7:00) and the inner clock side by side,
// the lime arc between them is the only thing that matters.
export const Gap: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WsGrade look="night" id="g310" top={<>
      <Tag text="НЕ БОЛЕЗНЬ" x={110} y={120} at={4} size={52} dot={C.tealBright} />
      <MiniClock x={640} y={540} r={210} clock={7} at={-8} />
      <MiniClock x={1280} y={540} r={210} clock={5.4} sun={7} at={-8} />
      <div style={{ position: "absolute", left: 640, top: 810, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 800, fontSize: 44, color: "#fff", textShadow: "0 3px 14px rgba(0,0,0,.9)" }}>будильник</div>
      <div style={{ position: "absolute", left: 1280, top: 810, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 800, fontSize: 44, color: "#fff", textShadow: "0 3px 14px rgba(0,0,0,.9)" }}>вы</div>
      <div style={{ position: "absolute", left: 960, top: 930, transform: `translateX(-50%) scale(${interpolate(f, [56, 64], [0.7, 1], { ...clamp, easing: ease.back })})`,
        opacity: interpolate(f, [56, 62], [0, 1], clamp), fontFamily: FONT.head, fontWeight: 900, fontSize: 84, color: C.lime, WebkitTextStroke: `4px ${C.limeOutline}`, paintOrder: "stroke fill",
        textShadow: "0 8px 24px rgba(0,0,0,.6)" }}>РАЗНИЦА</div>
    </>}>
      <Footage src="ws/c3_bedroom.mp4" scale={[1.1, 1.16]} vignette={0} filter="blur(8px) brightness(0.55)" />
    </WsGrade>
  );
};

// 3.11 «Учёные из Коми изучали школьников и студентов Европейского Севера.» — real northern town in winter (aerial).
export const Komi: React.FC = () => (
  <WsGrade look="night" amount={0.6} id="g311" top={<Tag text="КОМИ · ЕВРОПЕЙСКИЙ СЕВЕР" sub="школьники и студенты" x={110} y={150} at={8} size={52} dot={C.tealBright} />}>
    <Footage src="ws/c3_komi_town.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </WsGrade>
);

// 3.12 «Самый большой разрыв между внутренними часами и будильником нашли как раз в годы вечного летнего времени.» — two glass
// bars (no axis, no values: the study is known from its abstract): «другие годы» vs «вечное летнее время», the second taller.
export const Bars: React.FC = () => {
  const f = useCurrentFrame();
  const h1 = interpolate(f, [10, 50], [90, 330], { ...clamp, easing: ease.out });
  const h2 = interpolate(f, [96, 136], [90, 470], { ...clamp, easing: ease.out });
  const push = interpolate(f, [0, 212], [1.0, 1.06], clamp);
  const Bar: React.FC<{ x: number; h: number; color: string; label: string; sub?: string; at: number }> = ({ x, h, color, label, sub, at }) => (
    <>
      <div style={{ position: "absolute", left: x - 130, top: 820 - h, width: 260, height: h, borderRadius: "18px 18px 4px 4px",
        background: `linear-gradient(90deg, ${color}cc 0%, ${color} 45%, ${color}99 100%)`, boxShadow: `0 0 40px ${color}55, inset 0 2px 0 rgba(255,255,255,.5)` }} />
      <div style={{ position: "absolute", left: x, top: 846, transform: "translateX(-50%)", textAlign: "center", opacity: interpolate(f, [at, at + 8], [0, 1], clamp), whiteSpace: "nowrap" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 46, color: "#fff" }}>{label}</div>
        {sub && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: "rgba(255,255,255,.75)" }}>{sub}</div>}
      </div>
    </>
  );
  return (
    <WsGrade look="data" id="g312" top={<Tag text="РАЗРЫВ: ВНУТРЕННИЕ ЧАСЫ ↔ БУДИЛЬНИК" x={110} y={120} at={6} size={46} dot={C.lime} />}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at 50% 55%, #18273b 0%, ${WS.navyEdge} 100%)` }} />
      <Specks seed="p312" />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 80%" }}>
        <div style={{ position: "absolute", left: 420, top: 820, width: 1080, height: 4, background: "rgba(255,255,255,.5)" }} />
        <Bar x={720} h={h1} color="#5D86B8" label="другие годы" at={-8} />
        <Bar x={1200} h={h2} color={C.lime} label="вечное летнее время" sub="(три тёмные зимы)" at={-8} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 1500, top: 290, opacity: interpolate(f, [140, 150], [0, 1], clamp), fontFamily: FONT.head, fontWeight: 900, fontSize: 76, color: C.lime,
        WebkitTextStroke: `4px ${C.limeOutline}`, paintOrder: "stroke fill", textShadow: "0 8px 24px rgba(0,0,0,.6)" }}>больше всего</div>
    </WsGrade>
  );
};

// 3.13 «Разница небольшая, но заметная.» — real students.
export const Students: React.FC = () => (
  <WsGrade look="sun" amount={0.4} id="g313" top={<Tag text="НЕБОЛЬШАЯ, НО ЗАМЕТНАЯ" x={110} y={950} at={8} size={52} dot={C.lime} />}>
    <Footage src="ws/c3_students_class.mp4" scale={[1.04, 1.1]} vignette={0} />
  </WsGrade>
);

// 3.14 «А что будет с детьми, если тёмное утро сделать законом?» — real people crossing a snowy square from above.
export const DarkLaw: React.FC = () => (
  <WsGrade look="night" amount={0.7} id="g314" top={<Tag text="ТЁМНОЕ УТРО — ЗАКОНОМ?" x={110} y={950} at={40} size={56} dot={C.crimson} />}>
    <Footage src="ws/c3_snow_walk.mp4" scale={[1.04, 1.1]} vignette={0} filter="brightness(0.6) saturate(0.7)" />
  </WsGrade>
);

// 3.15 «В Америке это посчитали по каждой школе.» — SP2: the Earth swings west to the USA before dawn; schools light up as dots.
const US: [number, number, number][] = [
  [40.7, -74, 3], [34.05, -118.2, 3], [41.9, -87.6, 2.5], [29.8, -95.4, 2.5], [33.45, -112.1, 2], [39.95, -75.2, 2], [29.4, -98.5, 1.6], [32.8, -96.8, 2.2],
  [37.3, -121.9, 2], [30.3, -97.7, 1.5], [30.3, -81.7, 1.5], [39.96, -83, 1.6], [35.2, -80.8, 1.6], [39.77, -86.16, 1.6], [47.6, -122.3, 1.8], [39.74, -105, 1.8],
  [38.9, -77, 2], [42.36, -71.06, 2], [36.17, -86.78, 1.4], [42.33, -83.05, 1.8], [35.47, -97.5, 1.3], [45.5, -122.7, 1.4], [36.17, -115.14, 1.4], [35.15, -90.05, 1.3],
  [38.25, -85.76, 1.2], [39.29, -76.6, 1.5], [43.04, -87.9, 1.3], [35.08, -106.65, 1.1], [32.22, -110.97, 1.1], [36.74, -119.78, 1.2], [38.58, -121.49, 1.3],
  [39.1, -94.58, 1.4], [33.75, -84.39, 2.2], [25.76, -80.19, 2], [44.98, -93.27, 1.6], [29.95, -90.07, 1.2], [41.5, -81.7, 1.4], [27.95, -82.46, 1.6], [40.44, -80, 1.3],
  [32.3, -90.18, 1.0], [33.52, -86.8, 1.1], [34.75, -92.29, 1.0], [37.54, -77.43, 1.1], [35.78, -78.64, 1.3], [43.05, -76.15, 1.0], [40.76, -111.9, 1.3], [41.26, -95.93, 1.0],
];
const SCHOOLS = US.flatMap(([la, lo, w], ci) => Array.from({ length: Math.round(w * 9) }, (_, i) => {
  const a = random(`sa${ci}-${i}`) * Math.PI * 2, r = Math.sqrt(random(`sr${ci}-${i}`)) * w * 0.9;
  return { lat: la + Math.sin(a) * r * 0.8, lon: lo + Math.cos(a) * r, at: 50 + random(`st${ci}-${i}`) * 70 };
}));
// editor: the USA outline (same points as ws_c4 4.03) so the country reads on the night side
const US_OUTLINE: [number, number][] = [[48.4, -124.6], [49, -123], [49, -95.2], [48, -89.5], [46.5, -84.5], [45, -82.5], [43, -82.4], [42, -83], [41.7, -81], [42.8, -79], [43.5, -76.5],
  [45, -74.7], [45, -71.5], [47.4, -69.2], [44.8, -66.9], [41.5, -70], [40.6, -74], [38.9, -74.9], [37, -76], [35.2, -75.5], [32, -80.9], [30.4, -81.4], [27, -80.1], [25.2, -80.4],
  [26, -81.8], [29.8, -83.6], [30.1, -85.6], [30.3, -88.8], [29.1, -90], [29.7, -93.8], [28, -97.2], [26, -97.4], [29.8, -101.4], [31.8, -106.5], [31.3, -108.2], [31.3, -111],
  [32.5, -114.8], [32.7, -117.1], [34.4, -120.5], [37.5, -122.4], [40.4, -124.4], [43, -124.4], [46.3, -124]];
export const EarthUsa: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 70], [0, 1], { ...clamp, easing: ease.inOut });
  const q = interpolate(f, [70, 153], [0, 1], clamp);
  const cam: EarthCam = { lat: lerp(42, 28, p), lon: lerp(-48, -92, p), dist: lerp(2.9, 2.35 - 0.15 * q, p), tlat: lerp(45, 38, p), tlon: lerp(-50, -93, p), tdist: 0.5, fov: 30 };
  return (
    <WsGrade look="data" id="g315" top={<Tag text="США · КАЖДАЯ ШКОЛА" x={110} y={120} at={46} size={52} dot={C.lime} />}>
      <EarthScene utc={12.6} cam={cam} dots={false} nightBoost={4.5} dayGain={1.6}>
        <EarthPoly pts={US_OUTLINE} cam={cam} fill="rgba(150,190,255,0.10)" stroke="rgba(225,235,255,0.85)" width={2.5} o={interpolate(f, [20, 50], [0, 1], clamp)} />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {SCHOOLS.map((s, i) => {
            const k = interpolate(f, [s.at, s.at + 6], [0, 1], clamp);
            if (k <= 0) return null;
            const e = earthToScreen(s.lat, s.lon, cam);
            if (!e.visible) return null;
            return <g key={i}><circle cx={e.x} cy={e.y} r={9 * k} fill={C.lime} opacity={0.18} /><circle cx={e.x} cy={e.y} r={3.2} fill={C.lime} opacity={k} /></g>;
          })}
        </svg>
      </EarthScene>
    </WsGrade>
  );
};
