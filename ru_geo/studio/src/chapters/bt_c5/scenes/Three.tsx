import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import type { Cam } from "../../../lib/three/CameraRig";
import { project } from "../../../lib/three/CameraRig";
import { EarthScene, earthToScreen, ll2v, type EarthCam } from "../../../lib/bt/Earth";
import { BreathPuffs } from "../../../lib/bt/Breath3D";
import { WindowHouse3D, HOUSE_WINDOWS, DOOR_INDEX } from "../../../lib/bt/b/WindowHouse3D";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, ClockPlate, Kicker, Leader, Tag } from "../../../lib/bt/Type";
import { BT, C, FONT, clamp, ease, lerp, lerp3 } from "../../../lib/bt/theme";
import { at } from "../timeline";

const Canvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>{children}</ThreeCanvas>
);
/** Orange methane puffs rising from a few farm points around (lat, lon). */
const farmPuffs = (pts: [number, number][], t: number, k: number) => (
  <BreathPuffs t={t} additive opacity={0.5 * k} n={8} scale={170} maxPuffs={3} color={BT.fossil}
    emitters={pts.map(([la, lo]) => { const n = ll2v(la, lo, 1); return { pos: ll2v(la, lo, 1.004), dir: [n[0] * 0.06, n[1] * 0.06, n[2] * 0.06] as [number, number, number], period: 0.9, size: 0.5, spread: 0.012, life: 2.4 }; })} />
);
const DK: [number, number][] = [[56.2, 9.0], [55.5, 9.7], [56.9, 9.9], [55.4, 11.8], [57.2, 10.2], [55.8, 8.6]];
const NZ: [number, number][] = [[-38.5, 175.5], [-40.3, 175.6], [-43.6, 172.0], [-45.5, 169.5], [-37.8, 175.3], [-41.5, 173.0]];

// 5.02 «Это Дания. С 2030 года фермеры будут платить за выбросы скота.» — the Earth swings in over Europe and settles on Denmark;
// orange (methane) puffs rise from its farms; pin ДАНИЯ, the year rolls 2026 → 2030.
export const Denmark: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 120], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: EarthCam = { lat: lerp(38, 52, p), lon: lerp(-6, 9, p), dist: lerp(3.0, 1.75, p), tlat: lerp(40, 56, p), tlon: lerp(-2, 10, p), tdist: lerp(0.3, 0.86, p), fov: 30 };
  const pin = earthToScreen(56.0, 10.0, cam);
  const k = interpolate(f, [20, 60], [0, 1], clamp);
  return (
    <BtGrade look="data" id="g502" top={<>
      <Leader x1={pin.x} y1={pin.y} x2={pin.x + 220} y2={pin.y - 170} at={14} color={BT.fossil} />
      <Tag text="ДАНИЯ" x={pin.x + 220} y={pin.y - 170} at={18} size={56} dot={BT.fossil} />
      <ClockPlate from="2026" to="2030" at={at("denmark", 396.9)} roll={[at("denmark", 397.1), at("denmark", 397.9)]} x={1500} y={760} size={120} caption="фермеры платят за выбросы скота" />
    </>}>
      <EarthScene utc={11.3} decl={20} cam={cam} dayGain={1.9} nightBoost={2.0} inner={farmPuffs(DK, f / 30 + 2, k)} />
    </BtGrade>
  );
};

// 5.07 «В Новой Зеландии коров и овец в 6 с лишним раз больше, чем людей.» — whip around the planet to New Zealand; pin; × 6+.
export const Nz: React.FC = () => {
  const f = useCurrentFrame();
  const w = interpolate(f, [0, 34], [0, 1], { ...clamp, easing: ease.inOut });
  const s = interpolate(f, [34, 136], [0, 1], { ...clamp, easing: ease.out });
  const cam: EarthCam = { lat: lerp(lerp(-5, -30, w), -36, s), lon: lerp(lerp(135, 160, w), 172, s), dist: lerp(lerp(2.4, 3.2, Math.sin(w * Math.PI)), 2.5, s),
    tlat: lerp(lerp(-8, -35, w), -41, s), tlon: lerp(lerp(135, 165, w), 173, s), tdist: lerp(0.4, 0.8, s), fov: 30 };
  const pin = earthToScreen(-41.3, 174.0, cam);
  const k = interpolate(f, [30, 70], [0, 1], clamp);
  return (
    <BtGrade look="data" id="g507" top={<>
      {pin.visible && <><Leader x1={pin.x} y1={pin.y} x2={pin.x - 240} y2={pin.y - 190} at={40} color={BT.fossil} />
        <Tag text="НОВАЯ ЗЕЛАНДИЯ" x={pin.x - 240} y={pin.y - 190} at={44} size={52} anchor="right" dot={BT.fossil} /></>}
      <BigNumber n="× 6+" label="коров и овец больше, чем людей" x={110} y={680} at={at("nz", 421.0)} size={170} labelSize={44} labelWidth={900} />
    </>}>
      <EarthScene utc={0.7} cam={cam} dayGain={1.75} nightBoost={2.0} inner={farmPuffs(NZ, f / 30 + 2, k)} />
    </BtGrade>
  );
};

// 5.13 «А в Англии 155 лет брали налог с окон. Чем больше окон, тем больше платишь.» — a miniature Georgian brick house; 1696–1851;
// on «чем больше окон» every window gets a lime tax badge, one after another.
export const WindowTax: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 205], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([-6.4, 2.6, 11.4], [-5.0, 2.8, 10.6], p), target: lerp3([-2.6, 2.5, 0], [-2.4, 2.5, 0], p), fov: 36 };
  const b0 = at("windowTax", 447.0);
  return (
    <BtGrade look="paper" id="g513" top={<>
      <Tag text="АНГЛИЯ" x={110} y={140} at={at("windowTax", 443.2)} size={52} dot={BT.stamp} />
      <BigNumber n="1696–1851" label="налог на окна: 155 лет" x={110} y={760} at={at("windowTax", 443.7)} size={130} labelSize={44} labelWidth={800} />
      {HOUSE_WINDOWS.map((w, i) => {
        if (i === DOOR_INDEX) return null;
        const a = b0 + i * 3, k = interpolate(f, [a, a + 6], [0, 1], { ...clamp, easing: ease.back });
        const s = project([w[0], w[1] + 0.45, w[2] + 0.1], cam);
        return k > 0 ? <div key={i} style={{ position: "absolute", left: s.x - 30, top: s.y - 30, width: 60, height: 60, borderRadius: "50%", transform: `scale(${k})`,
          background: C.lime, border: `4px solid ${C.limeOutline}`, fontFamily: FONT.head, fontWeight: 900, fontSize: 44, lineHeight: "50px", textAlign: "center", color: "#1a1a1a",
          boxShadow: "0 6px 14px rgba(0,0,0,.5)" }}>+</div> : null;
      })}
      <Kicker text="БОЛЬШЕ ОКОН —" x={110} y={230} at={at("windowTax", 447.0)} size={56} />
      <Kicker text="БОЛЬШЕ ПЛАТИШЬ" x={110} y={310} at={at("windowTax", 448.2)} size={56} color={C.lime} />
    </>}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#8fa6b8 0%,#c9d3d8 60%,#b9b2a6 100%)" }}>
        <Canvas><WindowHouse3D cam={cam} bricked={[]} lit={0.6} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};

// 5.15 «Окна закладывали кирпичом и жили в полутьме.» — closer on the same house: windows brick up one after another, the rooms go dark.
export const Bricking: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 104], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([2.6, 2.4, 6.6], [1.6, 2.3, 5.6], p), target: lerp3([0.2, 2.3, 0], [0.0, 2.3, 0], p), fov: 38 };
  const b0 = at("bricking", 453.0), order = [11, 13, 5, 8, 14, 0, 6, 12, 3, 9, 1, 10, 4, 7];
  const bricked = HOUSE_WINDOWS.map((_, i) => { const o = order.indexOf(i); return o < 0 ? 0 : interpolate(f, [b0 + o * 3.2, b0 + o * 3.2 + 9], [0, 1], clamp); });
  const dark = interpolate(f, [b0 + 10, at("bricking", 455.3)], [0, 1], clamp);
  return (
    <BtGrade look="paper" id="g515" top={<>
      <Kicker text="ОКНА ЗАКЛАДЫВАЛИ КИРПИЧОМ" x={110} y={110} at={b0} size={60} />
      <Kicker text="…И ЖИЛИ В ПОЛУТЬМЕ" x={110} y={880} at={at("bricking", 454.9)} size={66} color={BT.ruble} />
    </>}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg,${dark > 0.5 ? "#5d6b78" : "#8fa6b8"} 0%,#a9b0b4 60%,#9a9387 100%)` }}>
        <Canvas><WindowHouse3D cam={cam} bricked={bricked} lit={0.7 * (1 - dark)} dusk={0.6 * dark} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};
