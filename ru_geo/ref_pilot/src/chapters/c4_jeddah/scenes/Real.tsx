import { AbsoluteFill, Img, interpolate, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Footage, Plate } from "../../../lib/Footage";
import { Word3D } from "../../../lib/Word3D";
import { CounterPlate } from "../../../lib/CounterPlate";
import { MapSatellite, MapPin, CountryPop, DashedRoute, FlagPin } from "../../../lib/MapSatellite";
import { TechBackground, GraphiteBackground, Vignette, Grain } from "../../../lib/Backgrounds";
import { Pill, SourceCredit } from "../../../lib/Type";
import { io, clamp } from "../../../lib/c/Stage";
import { C, FONT, ease } from "../../../lib/theme";
import map from "../../../data/arabia_map.json";

/** Г11 plate over a darkened, blurred background (П6). */
const PlateOver: React.FC<{ children: React.ReactNode; text: string; caption?: string; credit?: string; size?: number }> = ({ children, text, caption, credit, size = 150 }) => {
  const f = useCurrentFrame();
  const dim = io(f, [0, 9], [0, 1], ease.out);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ filter: `blur(${dim * 8}px) brightness(${1 - dim * 0.6})`, transform: "scale(1.06)" }}>{children}</AbsoluteFill>
      <CounterPlate x={960} y={520} text={text} start={5} size={size} caption={caption} />
      <Vignette strength={0.4} />
      {credit && <SourceCredit text={credit} />}
    </AbsoluteFill>
  );
};

export const S401Fireworks: React.FC = () => <Footage src="c4_01_fireworks.mp4" scale={[1.04, 1.1]} />;
/** 4.02 «…в январе две тысячи десятого года.» — the shot darkens and blurs, silver plate «январь 2010». */
export const S402Plate2010: React.FC = () => (
  <PlateOver text="январь 2010" size={128}><Footage src="c4_02_fireworks_bg.mp4" scale={[1.1, 1.12]} vignette={0} /></PlateOver>
);
export const S403BurjUp: React.FC = () => <Footage src="c4_03_burj_up.mp4" scale={[1.04, 1.1]} pan={[[0, 20], [0, -20]]} />;
export const S406Dubai: React.FC = () => <Footage src="c4_06_dubai.mp4" scale={[1.12, 1.18]} pan={[[0, 30], [0, 30]]} />;

/** 4.08 «В Джидде строят башню…» — Г9+Г12 closer than 0.16: drift from Dubai across the peninsula to Jeddah. Saudi Arabia
 * pops as a flat accent fill (no flag fill), small round flag pin, route, pin «Джидда» on the Red Sea coast. */
export const S408Map: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const p = io(f, [0, D], [0, 1], ease.inOut);
  const { dubai, jeddah } = map.pins as Record<string, number[]>;
  const cam = { cx: interpolate(p, [0, 1], [2350, jeddah[0] + 140]), cy: interpolate(p, [0, 1], [1250, jeddah[1] - 40]), zoom: interpolate(p, [0, 1], [1.0, 1.9]) };
  const ss = (1920 / map.w) * cam.zoom;
  const CC = map.countries as Record<string, { d: string; bbox: number[] }>;
  return (
    <MapSatellite src="img/arabia_s2.jpg" w={map.w} h={map.h} cam={cam} tiltDeg={5} credit="Снимок: Sentinel-2 cloudless 2016, EOX, CC BY 4.0">
      <CountryPop id="sau4" d={CC.SAU.d} bbox={CC.SAU.bbox} fill="#3CC8B4" start={2} height={14} />
      <MapPin x={dubai[0]} y={dubai[1] - 18} text="Дубай" start={2} screenScale={ss} />
      <DashedRoute a={dubai} b={jeddah} start={8} dur={34} arch={-0.12} width={9} />
      <FlagPin x={(CC.SAU.bbox[0] + CC.SAU.bbox[2]) / 2} y={(CC.SAU.bbox[1] + CC.SAU.bbox[3]) / 2 - 60} flag="img/flag_sa.png" start={12} screenScale={ss} size={70} />
      <MapPin x={jeddah[0]} y={jeddah[1] - 18} text="Джидда" start={34} screenScale={ss} side="left" />
    </MapSatellite>
  );
};

/** 4.10 «Так высоко не забирался ещё никто.» — above the clouds + Г5 «1 КМ» standing in the cloud sea. */
export const S410Clouds: React.FC = () => (
  <Footage src="c4_10_clouds.mp4" scale={[1.06, 1.14]} pan={[[0, 20], [0, 0]]}>
    <Word3D text="1 КМ" x={960} y={560} size={260} start={6} revealDur={8} rotX={22} perspective={1300} depth={0.08}
      extrudeDir={[0, 1]} shadow={{ dx: 0, dy: 70, blur: 26, opacity: 0.3, scaleY: 0.45 }} />
  </Footage>
);

/** 4.11 «В две тысячи восемнадцатом работы…» — 2.5D photo of the unfinished tower + silver plate «2018». */
export const S411Photo2018: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Plate src="img/c/jeddah_aerial.jpg" scale={[1.12, 1.2]} pan={[[0, 60], [0, 20]]} credit="Фото: Omar David Sandoval Sida, CC BY-SA 4.0" />
      <AbsoluteFill style={{ background: `rgba(0,0,0,${io(f, [8, 16], [0, 0.25])})` }} />
      <CounterPlate x={1460} y={330} text="2018" start={10} size={130} />
    </AbsoluteFill>
  );
};

export const S413Abandoned: React.FC = () => <Footage src="c4_13_frame.mp4" scale={[1.04, 1.1]} pan={[[30, 0], [-30, 0]]} />;
export const S414Resume: React.FC = () => <Footage src="c4_14_site.mp4" scale={[1.02, 1.06]} />;

/** 4.15 «…в две тысячи двадцать пятом,…» — plate «2025» on the blurred 2025 photo of the tower. */
export const S415Plate2025: React.FC = () => (
  <PlateOver text="2025" credit="Фото: Omarnizar05, CC0">
    <Img src={staticFile("img/c/jeddah_2025.jpg")} style={{ width: 1920, height: 1080, objectFit: "cover", objectPosition: "50% 40%" }} />
  </PlateOver>
);

/** 4.17 «Завершение планируют на две тысячи двадцать восьмой,…» — plate «2028» on the tech background. */
export const S417Plate2028: React.FC = () => (
  <AbsoluteFill><TechBackground seed={417} /><CounterPlate x={960} y={520} text="2028" start={3} size={170} caption="план завершения" /><Vignette strength={0.35} /><Grain id="g417" /></AbsoluteFill>
);

export const S418Sun: React.FC = () => <Footage src="c4_18_sun.mp4" scale={[1.04, 1.08]} />;

/** 4.19 «…привыкли двигаться.» — the «2028» plate jerks, slides right and is left as a dashed outline (no new date). */
export const S419Slip2028: React.FC = () => {
  const f = useCurrentFrame();
  const jerk = f < 14 ? Math.sin(f * 2.4) * 10 * (f / 14) : 0;
  const slide = io(f, [14, 26], [0, 520], ease.in);
  const ghost = io(f, [16, 24], [0, 1]);
  return (
    <AbsoluteFill>
      <TechBackground seed={417} />
      <div style={{ position: "absolute", left: 960 - 290, top: 520 - 120, width: 580, height: 230, border: "6px dashed rgba(255,255,255,.75)", borderRadius: 26, opacity: ghost }} />
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${jerk + slide}px)`, filter: slide > 40 ? `blur(${Math.min(12, slide / 40)}px)` : undefined, opacity: 1 - io(f, [22, 30], [0, 1]) }}>
        <CounterPlate x={960} y={520} text="2028" start={-40} size={170} />
      </div>
      <Vignette strength={0.35} /><Grain id="g419" />
    </AbsoluteFill>
  );
};

/** 4.20 «Лифты на смотровую площадку Джидды…» — view from high up, the city "falls away" (vertical pan = rising cab). */
export const S420GlassLift: React.FC = () => <Footage src="c4_20_rise_view.mp4" scale={[1.3, 1.36]} pan={[[0, -170], [0, 170]]} easing={(t) => t} />;

/** 4.23 «…занимает чуть больше минуты.» — stopwatch dial (one lap + a bit) + silver plate «чуть больше 1 мин». */
export const S423Minute: React.FC = () => {
  const f = useCurrentFrame();
  const a = io(f, [4, 44], [0, 380], ease.inOut);
  const r = 190, cx = 520, cy = 520;
  const arc = (deg: number) => { const d = Math.min(359.9, deg); const rad = ((d - 90) * Math.PI) / 180; return `M${cx} ${cy - r}A${r} ${r} 0 ${d > 180 ? 1 : 0} 1 ${cx + Math.cos(rad) * r} ${cy + Math.sin(rad) * r}`; };
  return (
    <AbsoluteFill>
      <TechBackground seed={423} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <circle cx={cx} cy={cy} r={r + 26} fill="#0b1824" stroke="#dfe5eb" strokeWidth={10} style={{ filter: "drop-shadow(0 18px 30px rgba(0,0,0,.6))" }} />
        <rect x={cx - 26} y={cy - r - 70} width={52} height={36} rx={8} fill="#dfe5eb" />
        {Array.from({ length: 60 }, (_, i) => { const t = (i / 60) * Math.PI * 2; const l = i % 5 ? 12 : 26; return <line key={i} x1={cx + Math.sin(t) * (r - l)} y1={cy - Math.cos(t) * (r - l)} x2={cx + Math.sin(t) * r} y2={cy - Math.cos(t) * r} stroke="#9fb3c6" strokeWidth={i % 5 ? 2 : 4} />; })}
        <path d={arc(a)} fill="none" stroke={C.teal} strokeWidth={14} strokeLinecap="round" />
        {a > 360 && <path d={`M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx + Math.sin(((a - 360) * Math.PI) / 180) * r} ${cy - Math.cos(((a - 360) * Math.PI) / 180) * r}`} fill="none" stroke={C.lime} strokeWidth={18} strokeLinecap="round" />}
        <line x1={cx} y1={cy} x2={cx + Math.sin((a * Math.PI) / 180) * (r - 20)} y2={cy - Math.cos((a * Math.PI) / 180) * (r - 20)} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={14} fill="#fff" />
      </svg>
      <CounterPlate x={1290} y={520} text="чуть больше 1 мин" start={8} size={96} />
      <Vignette strength={0.35} /><Grain id="g423" />
    </AbsoluteFill>
  );
};

export const S424Coffee: React.FC = () => <Footage src="c4_24_coffee.mp4" scale={[1.08, 1.14]} pan={[[60, 0], [60, 0]]} />;

/** 4.25 «…и это по данным открытых описаний проекта,…» — Г19 our own mock page; lime marker over «до 10 м/с»; crimson pill «не замер». */
export const S425Doc: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const s = io(f, [0, D], [0.95, 1.22]);
  const mk = io(f, [24, 40], [0, 100], ease.inOut);
  const line = (w: number, k: number) => <div key={k} style={{ height: 16, width: `${w}%`, background: "#d5d9de", borderRadius: 3, margin: "18px 0" }} />;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <AbsoluteFill style={{ transform: `scale(${s}) translate(${io(f, [0, D], [0, -90])}px, ${io(f, [0, D], [0, -60])}px) perspective(1800px) rotateX(10deg) rotateZ(-6deg)`, alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 1000, background: "#fbfbfc", padding: "60px 70px", borderRadius: 4, boxShadow: "0 50px 100px rgba(0,0,0,.7)" }}>
          <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 50, color: "#16181b" }}>Башня Джидды: описание проекта</div>
          <div style={{ fontFamily: FONT.small, fontSize: 24, color: "#7a8087", margin: "10px 0 26px" }}>открытые материалы застройщика и архитекторов (пересказ)</div>
          {[92, 84, 88].map(line)}
          <div style={{ position: "relative", fontFamily: FONT.head, fontWeight: 700, fontSize: 34, color: "#16181b", margin: "26px 0", whiteSpace: "nowrap" }}>
            <span style={{ position: "absolute", left: -10, top: 6, bottom: 2, width: `calc(${mk}% + 20px)`, maxWidth: 860, background: C.lime, opacity: 0.9 }} />
            <span style={{ position: "relative" }}>Лифты на смотровую площадку: до 10 м/с</span>
          </div>
          {[90, 76, 86, 60].map(line)}
        </div>
      </AbsoluteFill>
      <Pill text="не замер" x={1350} y={860} start={40} size={50} dot={C.crimson} />
      <Vignette strength={0.55} /><Grain id="g425" />
    </AbsoluteFill>
  );
};

export const S426Doors: React.FC = () => <Footage src="c4_26_doors.mp4" scale={[1.0, 1.08]} />;
export const S427Piling: React.FC = () => <Footage src="c4_27_piling.mp4" scale={[1.2, 1.3]} pan={[[0, 60], [-40, 40]]} />;
export const S429Roots: React.FC = () => <Footage src="c4_29_roots.mp4" scale={[1.04, 1.1]} />;
export const S432Shaft: React.FC = () => <Footage src="c4_32_shaft.mp4" scale={[1.06, 1.14]} credit="Видео: Sebastian Wallroth, CC BY 3.0" />;
