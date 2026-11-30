import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import type { Cam } from "../../../lib/three/CameraRig";
import { project } from "../../../lib/three/CameraRig";
import { InvoiceDesk3D } from "../../../lib/bt/Invoice3D";
import { EarthScene, POP_CENTERS, ll2v, type EarthCam } from "../../../lib/bt/Earth";
import { BreathPuffs } from "../../../lib/bt/Breath3D";
import { CourierScene, courierHead } from "../../../lib/bt/Courier3D";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, Kicker, Leader, Tag } from "../../../lib/bt/Type";
import { BT, C, FONT, clamp, ease, lerp, lerp3 } from "../../../lib/bt/theme";

const Canvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>{children}</ThreeCanvas>
);

// 0.02 «Квитанция лежит в почтовом ящике: «Налог на дыхание. Начислено за год: две тысячи сто рублей».» — the invoice slides out of a
// kraft envelope on a warm desk, rows type in, the total is printed at «две тысячи сто»; big lime 2 100 ₽ at the right.
export const Invoice: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 202], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([0.25, 3.3, 2.0], [1.75, 5.4, 3.3], p), target: lerp3([0.0, 0, -0.8], [1.15, 0, -0.2], p), fov: 34 };
  const slide = interpolate(f, [0, 46], [0.45, 1], { ...clamp, easing: ease.out });
  const shown = Math.max(0, Math.min(4, Math.floor((f - 8) / 13) + 1));
  return (
    <BtGrade look="paper" id="g02" top={<>
      <Tag text="НАЛОГ НА ДЫХАНИЕ" x={1180} y={170} at={72} size={46} dot={BT.breathTint} />
      <BigNumber n="2 100 ₽" label="«налог на дыхание» за год (наш расчёт)" x={1180} y={600} at={156} size={170} labelSize={40} labelWidth={640} />
    </>}>
      <AbsoluteFill style={{ background: "#1a120b" }}>
        <Canvas><InvoiceDesk3D f={f} cam={cam} slide={slide} shown={shown} total={f >= 154 ? "2 100 ₽" : undefined} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};

// 0.06 «Квитанцию мы придумали.» — top-down on the same invoice; the rubber stamp slams «ВЫДУМАНО» on «придумали».
export const Stamp: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 53], [0, 1], { ...clamp, easing: ease.out });
  const shake = f >= 32 && f < 38 ? Math.sin((f - 32) * 2.5) * 0.012 * (1 - (f - 32) / 6) : 0;
  const cam: Cam = { pos: lerp3([0.35, 5.6, 2.2], [0.25, 4.8, 1.7], p).map((v, i) => (i === 1 ? v + shake : v)) as [number, number, number], target: [0.05, 0, -0.1], fov: 34 };
  return (
    <BtGrade look="paper" id="g06" top={<Kicker text="КВИТАНЦИЯ ПРИДУМАНА" x={960} y={930} at={36} size={52} anchor="center" />}>
      <AbsoluteFill style={{ background: "#1a120b" }}>
        <Canvas><InvoiceDesk3D f={f} cam={cam} slide={1} shown={4} total="2 100 ₽" stampAt={32} envelope={false} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};

// 0.09 «…сложили выдохи всех людей на Земле. За 2015 год вышло больше двух миллиардов…» — the Earth; every big population centre
// breathes (white puffs leave the surface), the camera pulls back and the puffs become one pale shell; > 2 млрд т lands.
export const EarthBreath: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 216], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: EarthCam = { lat: lerp(24, 18, p), lon: lerp(92, 62, p), dist: lerp(2.35, 3.55, p), tlat: lerp(22, 14, p), tlon: lerp(90, 66, p), tdist: lerp(0.35, 0.0, p), fov: 30 };
  const emit = POP_CENTERS.map(([lat, lon, w]) => {
    const n = ll2v(lat, lon, 1);
    return { pos: ll2v(lat, lon, 1.012), dir: [n[0] * 0.22, n[1] * 0.22, n[2] * 0.22] as [number, number, number], period: 1.1, weight: 0.5 + 0.5 * w, size: 0.75 + 0.5 * w, spread: 0.05, life: 3.2 };
  });
  const k = interpolate(f, [0, 30], [0.5, 1], clamp);
  return (
    <BtGrade look="data" id="g09" top={<>
      <Kicker text="ВЫДОХИ ВСЕХ ЛЮДЕЙ НА ЗЕМЛЕ" x={110} y={120} at={6} size={46} />
      <BigNumber n="> 2 млрд т" label="CO2 выдоха человечества за 2015 год" x={110} y={700} at={190} size={170} labelSize={42} labelWidth={1100} />
    </>}>
      <EarthScene utc={6.4} decl={12} cam={cam} dayGain={1.5} nightBoost={2.2}
        inner={<BreathPuffs t={f / 30 + 3} emitters={emit} n={7} scale={150} opacity={0.32 * k} maxPuffs={3} additive />} />
    </BtGrade>
  );
};

// 0.14 «А в конце узнаете, почему по такому налогу курьер на велосипеде платил бы больше,» — the figurine courier rides a miniature
// street, breathing hard (puffs every 0.6 s); camera tracks from a 3/4 front to a low side; «ПЛАТИЛ БЫ БОЛЬШЕ» on «больше».
export const Courier: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const p = interpolate(f, [0, 168], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([3.4, 1.55, 3.3], [0.4, 0.95, 3.9], p), target: lerp3([0.2, 1.0, 0], [-0.4, 0.95, 0], p), fov: 36 };
  const head = project(courierHead(), cam);
  return (
    <BtGrade look="air" id="g14" top={<>
      <Leader x1={head.x} y1={head.y - 40} x2={head.x - 260} y2={head.y - 200} at={12} />
      <Tag text="КУРЬЕР НА ВЕЛОСИПЕДЕ" x={head.x - 260} y={head.y - 200} at={16} size={46} anchor="right" dot={BT.courier} />
      <Kicker text="ПЛАТИЛ БЫ БОЛЬШЕ" x={110} y={900} at={150} size={64} color={C.lime} />
    </>}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#5d7d9c 0%,#a9bfd0 60%,#c9b9a4 100%)" }}>
        <Canvas><CourierScene t={t} x={t * 4.2} cam={cam} cadence={1.5} breathPeriod={0.6} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};
