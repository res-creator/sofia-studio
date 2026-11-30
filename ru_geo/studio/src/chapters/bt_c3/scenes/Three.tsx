import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import type { Cam } from "../../../lib/three/CameraRig";
import { project } from "../../../lib/three/CameraRig";
import { EarthScene, POP_CENTERS, ll2v, type EarthCam } from "../../../lib/bt/Earth";
import { BreathPuffs } from "../../../lib/bt/Breath3D";
import { Thermometer } from "../../../lib/bt/Objects";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, Kicker, Leader, Tag } from "../../../lib/bt/Type";
import { InvoicePair3D, MISHA_BY_CUBE, TonneCube3D, cubeTop } from "../../../lib/bt/a/Desk";
import { BT, C, FONT, clamp, ease, lerp, lerp3 } from "../../../lib/bt/theme";

const at = (s: number, s0: number) => Math.round((s - s0) * 30);
const Canvas: React.FC<{ children: React.ReactNode }> = ({ children }) => <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>{children}</ThreeCanvas>;

/** Price tag hanging on a string from a 3D point; drops in at `at` and swings to rest. */
const SwingTag: React.FC<{ x: number; y: number; at: number; text: string }> = ({ x, y, at: a, text }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const u = (f - a) / 30;
  const drop = interpolate(f, [a, a + 8], [-120, 0], { ...clamp, easing: ease.out });
  const rot = 22 * Math.exp(-u * 1.6) * Math.cos(u * 6.5);
  return (
    <div style={{ position: "absolute", left: x, top: y + drop, transform: `rotate(${rot}deg)`, transformOrigin: "0 0" }}>
      <div style={{ position: "absolute", left: -1.5, top: 0, width: 3, height: 90, background: "rgba(255,255,255,.9)" }} />
      <div style={{ position: "absolute", left: -170, top: 88, width: 340, padding: "18px 0", borderRadius: 18, background: BT.paper, border: `5px solid ${BT.ink}`,
        boxShadow: "0 18px 40px rgba(0,0,0,.5)", textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 96, color: BT.ink, lineHeight: 1 }}>
        <div style={{ position: "absolute", left: 160, top: 10, width: 20, height: 20, borderRadius: 10, background: "#1a1a1a" }} />
        <div style={{ marginTop: 14 }}>{text}</div>
      </div>
    </div>
  );
};

// 3.05 SP9 «В конце ноября 2026 года тонна стоила около 85 евро.» — a translucent cube of ONE TONNE of CO2 (≈ 8 m side at 10–15 °C,
// calc/calc.py «Куб одной тонны») rises on a plaza next to the tiny figurine Миша; on «85» a price tag drops and swings on it.
export const Cube: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30, S0 = 241.45, price = at(246.1, S0);
  const p = interpolate(f, [0, 199], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([-15, 3.2, 15], [-12, 4.2, 12.5], p), target: lerp3([-0.5, 3.6, -1.5], [0.0, 4.0, -1.8], p), fov: 42 };
  const grow = interpolate(f, [0, 22], [0.85, 1], { ...clamp, easing: ease.out });
  const top = project(cubeTop(), cam), misha = project(MISHA_BY_CUBE, cam);
  const side = interpolate(f, [price - 10, price - 2], [1, 0], clamp);
  return (
    <BtGrade look="air" id="g305" top={<>
      <Leader x1={misha.x} y1={misha.y - 20} x2={misha.x - 120} y2={misha.y - 170} at={6} />
      <Tag text="МИША" x={misha.x - 120} y={misha.y - 170} at={10} size={44} dot={BT.courier} anchor="right" />
      <Kicker text="ОДНА ТОННА CO2" x={110} y={110} at={-12} size={60} />
      <div style={{ opacity: side }}><Kicker text="куб со стороной ≈ 8 м (наш расчёт)" x={110} y={195} at={at(243.3, S0)} size={42} /></div>
      <SwingTag x={top.x} y={top.y} at={price} text="≈ 85 €" />
      <Kicker text="ЦЕНА ТОННЫ CO2 В СИСТЕМЕ КВОТ ЕС, КОНЕЦ НОЯБРЯ 2026" x={110} y={195} at={price + 6} size={40} color={C.lime} />
    </>}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#6f8fae 0%,#b4c8d8 60%,#d3c6b2 100%)" }}>
        <Canvas><TonneCube3D cam={cam} t={t} grow={grow} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};

// 3.08 SP1 «У Миши своя квитанция: около 3 600 рублей. У соседа-бухгалтера около 2 300.» — the desk again: Миша's thick stack and the
// neighbour's single sheet; each total is printed on its own word, a lime number above each.
export const TwoInvoices: React.FC = () => {
  const f = useCurrentFrame(), S0 = 260.85, a = at(263.0, S0), b = at(266.7, S0);
  const p = interpolate(f, [0, 223], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([-0.6, 2.6, 4.6], [0.5, 2.9, 4.2], p), target: lerp3([-0.1, 0.1, -0.9], [0.1, 0.1, -0.9], p), fov: 42 };
  return (
    <BtGrade look="paper" id="g308" top={<>
      <BigNumber n="≈ 3 600 ₽" label="«налог» Миши за год" x={110} y={90} at={a} size={120} labelSize={40} labelWidth={760} />
      <BigNumber n="≈ 2 300 ₽" label="соседа-бухгалтера" x={1810} y={90} at={b} size={120} labelSize={40} labelWidth={760} anchor="right" />
    </>}>
      <AbsoluteFill style={{ background: "#1a120b" }}>
        <Canvas><InvoicePair3D cam={cam} sheets={34} totalA={f >= a ? "3 600 ₽" : undefined} totalB={f >= b ? "2 300 ₽" : undefined} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};

// 3.16 «Углекислый газ из нашего выдоха планету не греет.» — the breathing Earth (SP2) with a thermometer that does not move.
export const EarthNot: React.FC = () => {
  const f = useCurrentFrame(), S0 = 299.05;
  const p = interpolate(f, [0, 106], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: EarthCam = { lat: lerp(42, 36, p), lon: lerp(-10, 20, p), dist: lerp(3.0, 2.8, p), tlat: 40, tlon: lerp(-5, 18, p), tdist: 0.25, fov: 30 };
  const emit = POP_CENTERS.map(([lat, lon, w]) => {
    const n = ll2v(lat, lon, 1);
    return { pos: ll2v(lat, lon, 1.012), dir: [n[0] * 0.22, n[1] * 0.22, n[2] * 0.22] as [number, number, number], period: 1.1, weight: 0.5 + 0.5 * w, size: 0.75 + 0.5 * w, spread: 0.05, life: 3.2 };
  });
  return (
    <BtGrade look="data" id="g316" top={<>
      <Thermometer x={1560} y={200} h={540} level={0.2 + 0.008 * Math.sin(f / 9)} at={-12} />
      <Kicker text="CO2 ИЗ ВЫДОХА" x={110} y={110} at={-12} size={60} />
      <Kicker text="ПЛАНЕТУ НЕ ГРЕЕТ" x={110} y={880} at={at(301.6, S0)} size={72} color={C.lime} />
    </>}>
      <EarthScene utc={11.4} decl={16} cam={cam} dayGain={1.45} nightBoost={2.2}
        inner={<BreathPuffs t={f / 30 + 5} emitters={emit} n={7} scale={150} opacity={0.28} maxPuffs={3} additive />} />
    </BtGrade>
  );
};
