import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { WsGrade } from "../../../lib/ws/Grade";
import { BigNumber, Tag, rollInt, thin } from "../../../lib/ws/Type";
import { SplitFrame, SunDisc, Timetable, TripField, WinterPad } from "../../../lib/ws/Objects";
import { CityMap, MapClock } from "../../../lib/ws/CityMap";
import { C, FONT, WS, clamp, ease } from "../../../lib/ws/theme";

/** Slow snow specks over graphic scenes (keeps the winter world alive behind data). */
const Specks: React.FC<{ n?: number; o?: number }> = ({ n = 90, o = 0.5 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: o }}>
      {Array.from({ length: n }, (_, i) => {
        const x = (random(`sx${i}`) * 1980 + Math.sin(f / 40 + i) * 20) % 1980 - 30, y = ((random(`sy${i}`) * 1100 + f * (0.8 + random(`sv${i}`) * 1.4)) % 1100) - 10;
        return <circle key={i} cx={x} cy={y} r={1 + random(`sr${i}`) * 2.2} fill="#dfeaff" opacity={0.3 + random(`so${i}`) * 0.5} />;
      })}
    </svg>
  );
};

// 0.10 «Три зимы подряд оно приходило к третьему уроку, как опоздавший двоечник.» — three winter pads drop; the timetable slides in;
// the sun arrives late into «3 УРОК» and gets a red «2».
export const ThreeWinters: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 159], [1, 1.05], clamp);
  // sun path: enters from the right edge (late), dips into row 3 with a little bounce
  const sx = interpolate(f, [96, 124], [2080, 1640], { ...clamp, easing: ease.out });
  const sy = interpolate(f, [96, 112, 124], [470, 628, 606], clamp);
  const stamp = interpolate(f, [128, 134], [0, 1], { ...clamp, easing: ease.back });
  return (
    <WsGrade look="data" id="g10">
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at 45% 45%, #18273b 0%, ${WS.navyEdge} 100%)` }} />
      <Specks />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <WinterPad years="2011/12" x={250} y={560} at={10} w={300} rot={-5} />
        <WinterPad years="2012/13" x={560} y={585} at={17} w={300} rot={2} />
        <WinterPad years="2013/14" x={870} y={560} at={24} w={300} rot={6} />
        <div style={{ position: "absolute", left: 560, top: 860, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 76, color: "#fff",
          letterSpacing: 4, opacity: interpolate(f, [30, 40], [0, 1], clamp), textShadow: "0 6px 20px rgba(0,0,0,.6)" }}>ТРИ ЗИМЫ</div>
        <Timetable x={1180} y={200} at={58} rows={["1 УРОК", "2 УРОК", "3 УРОК"]} w={620} active={f > 118 ? 2 : -1} />
        {f > 92 && <SunDisc x={sx} y={sy} r={48} />}
        <div style={{ position: "absolute", left: 1700, top: 548, width: 110, height: 110, borderRadius: "50%", border: `7px solid ${C.crimsonBright}`,
          color: C.crimsonBright, fontFamily: FONT.head, fontWeight: 900, fontSize: 82, lineHeight: "96px", textAlign: "center",
          transform: `rotate(-12deg) scale(${0.4 + 0.6 * stamp})`, opacity: stamp, boxShadow: "0 0 0 2px rgba(0,0,0,.15)" }}>2</div>
      </AbsoluteFill>
    </WsGrade>
  );
};

// 0.12 «Учёные уже посчитали, сколько детских походов в школу уйдёт в темноту: больше миллиарда.»
export const Billion: React.FC = () => {
  const f = useCurrentFrame();
  const appear = interpolate(f, [0, 30], [0.15, 1], clamp);
  const dark = interpolate(f, [96, 150], [0, 1], { ...clamp, easing: ease.inOut });
  const n = rollInt(f, 40, 150, 1_000_000_000, 0, 3);
  const cOut = interpolate(f, [152, 158], [1, 0], clamp);
  const push = interpolate(f, [0, 204], [1.0, 1.08], clamp);
  return (
    <WsGrade look="data" id="g12" top={<>
      <div style={{ position: "absolute", left: 110, top: 600, opacity: cOut * interpolate(f, [38, 44], [0, 1], clamp), fontFamily: FONT.head, fontWeight: 900, fontSize: 130,
        color: C.lime, WebkitTextStroke: `6px ${C.limeOutline}`, paintOrder: "stroke fill", fontVariantNumeric: "tabular-nums", textShadow: "0 10px 30px rgba(0,0,0,.5)" }}>{thin(n)}</div>
      <BigNumber n="> 1 млрд" label="лишних походов в школу в темноте (США, 2026)" x={110} y={600} at={156} size={190} labelSize={44} labelWidth={1300} />
      <Tag text="1 точка = ребёнок × утро" x={110} y={130} at={20} size={40} dot={WS.lamp} />
    </>}>
      <AbsoluteFill style={{ transform: `scale(${push})` }}><TripField dark={dark} appear={appear} t={f / 30 * 6} /></AbsoluteFill>
    </WsGrade>
  );
};

// 0.13 «Сегодня вы решаете, кому отдать свет: утру или вечеру. Обоим не хватит.» — split frame: light morning | light evening;
// one sun above the divider leans to whoever gets the light.
export const Split: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [0, 12], [0, 1], { ...clamp, easing: ease.out });
  const lean = f < 131 ? interpolate(f, [56, 70, 88, 100, 110, 122], [0, 0, -0.9, -0.9, 0.9, 0.9], clamp)
    : Math.sin((f - 131) / 7) * 0.95;
  const sunX = 960 + lean * 420, sunY = 210 - Math.abs(lean) * 20;
  const lab = (t: string, x: number, at: number) => {
    const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
    return <div style={{ position: "absolute", left: x, top: 820, transform: `translateX(-50%) scale(${0.7 + 0.3 * k})`, opacity: k, fontFamily: FONT.head, fontWeight: 900,
      fontSize: 120, color: "#fff", letterSpacing: 6, textShadow: "0 8px 30px rgba(0,0,0,.7)" }}>{t}</div>;
  };
  return (
    <WsGrade look="sun" amount={0.5} id="g13" top={<>
      {f > 50 && <SunDisc x={sunX} y={sunY} r={54} o={interpolate(f, [50, 60], [0, 1], clamp)} />}
      {lab("УТРО", 480, 86)}
      {lab("ВЕЧЕР", 1440, 108)}
    </>}>
      <SplitFrame split={0.5} lean={lean} open={open}
        left={<AbsoluteFill style={{ clipPath: `inset(0 ${(1 - open) * 50}% 0 ${(1 - open) * 50}%)` }}><Footage src="ws/c0_morning_town.mp4" scale={[1.16, 1.22]} pan={[[90, 0], [60, 0]]} vignette={0} /></AbsoluteFill>}
        right={<AbsoluteFill style={{ clipPath: `inset(0 ${(1 - open) * 50}% 0 ${(1 - open) * 50}%)` }}><Footage src="ws/c0_spb_gulf_eve.mp4" scale={[1.16, 1.22]} pan={[[-60, 0], [-90, 0]]} vignette={0} /></AbsoluteFill>} />
    </WsGrade>
  );
};

// 0.14 «А в конце будет одно число из нашего расчёта, про рассвет после десяти.» — 173 cities wake up as the wall clocks run
// 8:00 → 10:00; the ones still dark at 10:00 pulse; the number stays hidden.
export const MapTeaser: React.FC = () => {
  const f = useCurrentFrame();
  const clock = interpolate(f, [6, 112], [8, 10], { ...clamp, easing: ease.inOut });
  const p = interpolate(f, [0, 163], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: [number, number, number] = [1.0 + 0.16 * p, 960 - 170 * p, 540 - 60 * p];
  const hiOn = f >= 116;
  return (
    <WsGrade look="data" id="g14" top={<>
      <MapClock clock={clock} x={90} y={80} />
      <BigNumber n="? млн" label="рассвет после 10:00 (наш расчёт)" x={1830} y={760} at={80} size={150} anchor="right" labelSize={42} labelWidth={900} />
    </>}>
      <CityMap clock={clock} cam={cam} highlight={hiOn ? (c) => c.sr !== null && c.sr >= 10 : undefined} />
    </WsGrade>
  );
};
