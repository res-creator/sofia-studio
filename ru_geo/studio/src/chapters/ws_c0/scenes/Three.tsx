import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { EarthScene, EarthCam, earthToScreen } from "../../../lib/ws/Earth";
import { Diorama, LAMP_S, LAMP_SIDE, LAMP_H, VARYA_SIDE, routePoint } from "../../../lib/ws/Diorama";
import { project } from "../../../lib/three/CameraRig";
import type { Cam } from "../../../lib/three/CameraRig";
import { OutlineText } from "../../../lib/OutlineText";
import { ClockPlate, Leader, Tag } from "../../../lib/ws/Type";
import { WsGrade } from "../../../lib/ws/Grade";
import { C, FONT, clamp, ease } from "../../../lib/ws/theme";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: number[], b: number[], t: number) => a.map((v, i) => lerp(v, b[i], t)) as [number, number, number];

/** Lamp counter (big outline numeral, top-right) — number pops on every change. Shared by 0.05 and 0.06. */
export const LampCounter: React.FC<{ n: number; changedAt: number; f: number; x?: number; y?: number }> = ({ n, changedAt, f, x = 1610, y = 300 }) => {
  const pop = interpolate(f - changedAt, [0, 6], [1.18, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: x - 300, top: y - 200, width: 600, height: 400, transform: `scale(${pop})`, transformOrigin: "50% 50%" }}>
        <OutlineText text={String(n)} size={260} x={300} y={200} width={600} start={-30} dur={1} stroke={8} glow={0.9} />
      </div>
      <div style={{ position: "absolute", left: x, top: y + 150, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 800, fontSize: 44, color: "#fff",
        letterSpacing: 6, textShadow: "0 3px 12px rgba(0,0,0,.9)" }}>ФОНАРИ</div>
    </div>
  );
};

// 0.02 «Это не шутка, это Петербург, двадцать первое декабря.» — terminator over Russia at 8:15 MSK, dive to Petersburg.
export const EarthSpb: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 100], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: EarthCam = {
    lat: lerp(38, 54, p), lon: lerp(62, 33, p), dist: lerp(3.3, 1.62, p),
    tlat: lerp(52, 59.9, p), tlon: lerp(70, 30.3, p), tdist: lerp(0.15, 0.75, p), fov: 30, roll: lerp(-0.1, 0, p),
  };
  const spb = earthToScreen(59.94, 30.31, cam);
  return (
    <WsGrade look="data" id="g02">
      <EarthScene utc={5.25} clockMsk={8.25} cam={cam} dotScale={1.1}>
        {spb.visible && <Leader x1={spb.x} y1={spb.y} x2={spb.x + 150} y2={spb.y - 120} at={38} />}
        {spb.visible && <Tag text="САНКТ-ПЕТЕРБУРГ" x={spb.x + 150} y={spb.y - 120} at={42} size={46} />}
        <ClockPlate from="21 ДЕКАБРЯ" to="21 ДЕКАБРЯ" at={62} roll={[62, 63]} x={1500} y={880} size={92} />
      </EarthScene>
    </WsGrade>
  );
};

// Varya's walk: s(t) in metres at ~1.25 m/s; shot-local camera recipes.
const S_AT = (filmSec: number) => 24 + (filmSec - 6.8) * 1.25;

// 0.03 «Восемь пятнадцать, вы семиклассница Варя.» — front-3/4, dolly back with her; 8:15 big; tag pinned to her.
export const VaryaWalk: React.FC = () => {
  const f = useCurrentFrame();
  const t = 6.8 + f / 30, s = S_AT(t);
  const p = f / 93;
  const cam: Cam = { pos: routePoint(s + lerp(6.5, 5.2, p), lerp(-3.6, -2.6, p), lerp(2.0, 1.7, p)), target: routePoint(s + 0.4, VARYA_SIDE + 0.6, lerp(1.25, 1.1, p)), fov: 36 };
  const head = project(routePoint(s, VARYA_SIDE, 1.75), cam);
  return (
    <WsGrade look="night" id="g03" top={<>
      <OutlineText text="8:15" size={250} x={430} y={250} width={800} start={2} dur={8} stroke={8} glow={0.9} />
      <Leader x1={head.x} y1={head.y - 10} x2={head.x + 170} y2={head.y - 150} at={64} />
      <Tag text="ВАРЯ" sub="7-й класс" x={head.x + 170} y={head.y - 150} at={68} size={50} />
    </>}>
      <Diorama s={s} t={t} cam={cam} />
    </WsGrade>
  );
};

// 0.04 «На рюкзаке светоотражатель, его мама пришила в сентябре.» — low behind her; a car comes from behind, the reflector flares.
export const Reflector: React.FC = () => {
  const f = useCurrentFrame();
  const t = 9.9 + f / 30, s = S_AT(t);
  const p = f / 123;
  const cam: Cam = { pos: routePoint(s - lerp(2.6, 2.0, p), VARYA_SIDE + lerp(0.9, 0.5, p), lerp(1.35, 1.2, p)), target: routePoint(s + 3, VARYA_SIDE - 0.2, 1.0), fov: 40 };
  const carS = s - 34 + f * 0.36;              // car closes in from behind and passes at the end
  const d = s - carS;                           // metres behind her
  const refl = d > 0 ? interpolate(d, [3, 9, 26], [0.15, 0.75, 0], clamp) : interpolate(d, [-4, 0], [0, 0.3], clamp);
  const r = project(routePoint(s, VARYA_SIDE, 1.08), cam);
  return (
    <WsGrade look="night" id="g04" top={<>
      <Leader x1={r.x} y1={r.y} x2={r.x + 260} y2={r.y - 210} at={24} />
      <Tag text="СВЕТООТРАЖАТЕЛЬ" x={r.x + 260} y={r.y - 210} at={28} size={48} dot={C.tealBright} />
    </>}>
      <Diorama s={s} t={t} cam={cam} car={{ s: carS, on: 1 }} reflector={refl} />
    </WsGrade>
  );
};

// 0.06 «Их двадцать три, и все горят. Варю мы придумали.» — rise over the whole route: rings ripple along the lamps 7→23, then
// push back down to her as she dissolves into a white wireframe.
export const Lamps23: React.FC = () => {
  const f = useCurrentFrame();
  const t = 16.7 + f / 30, s = S_AT(t);
  const mid = routePoint(70, 0, 0);
  const up = interpolate(f, [0, 40], [0, 1], { ...clamp, easing: ease.inOut });
  const down = interpolate(f, [72, 108], [0, 1], { ...clamp, easing: ease.inOut });
  const camA = { pos: routePoint(s - 9, 7, 7), target: routePoint(s + 14, 0, 1) };
  const camB = { pos: routePoint(s - 6, -16, 24) as number[], target: routePoint(s + 34, 2, 0) as number[] };
  const camC = { pos: routePoint(s + 5.5, -2.8, 2.4), target: routePoint(s, VARYA_SIDE, 1.0) };
  const pos = down > 0 ? lerp3(camB.pos, camC.pos, down) : lerp3(camA.pos, camB.pos, up);
  const tgt = down > 0 ? lerp3(camB.target, camC.target, down) : lerp3(camA.target, camB.target, up);
  const cam: Cam = { pos, target: tgt, fov: down > 0 ? lerp(42, 36, down) : lerp(38, 42, up) };
  // counting: lamps 1–6 were counted in 0.05; 7…23 ripple in frames 0–11 («Их двадцать три» lands at 11)
  const counted = LAMP_S.map((_, i) => (i < 6 ? -1 : f - Math.round(((i - 6) / 16) * 11)));
  const n = Math.min(23, 6 + Math.max(0, counted.filter((c) => c >= 0).length));
  const lastChange = Math.min(11, Math.max(0, f));
  const glowAll = interpolate(f, [26, 34, 60], [1, 1.35, 1], clamp);
  const wire = interpolate(f, [100, 118], [0, 1], clamp);
  const v = project(routePoint(s, VARYA_SIDE, 1.8), cam);
  return (
    <WsGrade look="night" id="g06" top={<>
      <div style={{ position: "absolute", inset: 0, opacity: interpolate(f, [70, 84], [1, 0], clamp) }}><LampCounter n={n} changedAt={lastChange} f={f} /></div>
      {f >= 104 && <Tag text="ПЕРСОНАЖ ПРИДУМАН" x={v.x - 60} y={v.y - 110} at={106} size={46} dot={C.crimson} anchor="right" />}
    </>}>
      <Diorama s={s} t={t} cam={cam} counted={counted.map((c) => (c >= 0 ? c : -1))} lampsOn={glowAll} wire={wire} fog={0.012} />
    </WsGrade>
  );
};
