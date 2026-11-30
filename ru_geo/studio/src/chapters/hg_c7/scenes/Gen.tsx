// SP14 «Весы поколений» (3D, light studio): ceramic figurines of people 15–64 on the left pan, one 65+ (amber, with a cane) on the
// right. Fractions are literal: «4,5» = four figures + one cut in half; «1,5» = one + a half; «2,25» = two + a quarter.
// 7.07 China: > 4,5 → ≈ 1,5 (three figures lift away on «через тридцать лет»).  7.09 Russia: 3,5 → ≈ 2,25.
// 7.08 «Вот оно, это число: полтора.» — the frosted plate of the cold open clears and shows «1,5».
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { StudioBackground, Vignette } from "../../../lib/Backgrounds";
import { CounterPlate } from "../../../lib/CounterPlate";
import { LimeNumber, SourceCredit } from "../../../lib/Type";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { FONT, ease } from "../../../lib/theme";
import { HG, PERSONA, clamp } from "../../../lib/hg/theme";
import { Balance, BalanceStage, Figurine, panPos, swing, lerp3 } from "../../../lib/hg/b/Balance3D";
import { FrostPlate } from "../../../lib/hg/b/Ui";
import { at } from "../timeline";

const K = 4.2;
const tiltOf = (l: number) => Math.max(-14, Math.min(14, -K * (l - 1)));
const SPOTS: [number, number][] = [[-0.22, 0.14], [0.05, 0.2], [-0.27, -0.16], [0.02, -0.24], [0.28, -0.12]];
const SRC = "ООН, World Population Prospects 2024, средний вариант; расчёт канала";

const Label: React.FC<{ cam: Cam; tilt: number; side: -1 | 1; at: number; kicker: string; num?: string; color?: string; fx?: number }> = ({ cam, tilt, side, at: a, kicker, num, color = HG.studioInk, fx }) => {
  const f = useCurrentFrame();
  const p = panPos(tilt, side); const s = project([p[0], p[1] - 0.06, p[2] + 0.3], cam);
  const k = interpolate(f, [a, a + 8], [0, 1], { ...clamp, easing: ease.out });
  if (f < a) return null;
  const x = fx ?? Math.max(400, Math.min(1520, s.x)), y = Math.min(980 - (num ? 210 : 80), s.y + 30);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) translateY(${(1 - k) * 20}px)`, opacity: k, textAlign: "center" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 54, color, whiteSpace: "nowrap" }}>{kicker}</div>
      {num && <div style={{ position: "relative", height: 150 }}><LimeNumber text={num} x={0} y={146} size={140} start={a + 2} perChar={1.3} anchor="center" /></div>}
    </div>
  );
};

const Stage: React.FC<{ cam: Cam; children: React.ReactNode; top?: React.ReactNode }> = ({ cam, children, top }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <StudioBackground />
    <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }} shadows>
      <BalanceStage world="studio" cam={cam}>{children}</BalanceStage>
    </ThreeCanvas>
    <Vignette strength={0.12} />
    {top}
    <SourceCredit text={SRC} />
  </AbsoluteFill>
);

/** Left-pan crowd: `full` whole figures + one fractional figure; `leave[i]` 0..1 lifts figure i away. */
const Crowd: React.FC<{ full: number; frac: number; leave?: number[] }> = ({ full, frac, leave = [] }) => (
  <>
    {Array.from({ length: full }).map((_, i) => {
      const l = leave[i] ?? 0;
      return l < 0.99 ? <Figurine key={i} pos={[SPOTS[i][0], 0, SPOTS[i][1]]} scale={0.95} rot={0.4 * i} lift={l * 1.8} opacity={1 - l} /> : null;
    })}
    {frac > 0 && <Figurine pos={[0.3, 0, 0.2]} scale={0.95} frac={frac} rot={Math.PI / 2 + 0.45} />}
  </>
);
const Elder = () => <Figurine pos={[0, 0, 0]} scale={0.95} color={PERSONA.zhao} cane rot={-0.3} />;

// 7.07 «В Китае сейчас больше четырёх с половиной. Через тридцать лет, по среднему прогнозу, останется примерно полтора.»
export const China: React.FC = () => {
  const f = useCurrentFrame();
  const go = at(563.2, "china");
  const leave = [0, 1, 2].map((i) => interpolate(f, [go + 8 + i * 7, go + 26 + i * 7], [0, 1], { ...clamp, easing: ease.in }));
  // figures 1..3 leave (index 0 stays)
  const lv = [0, leave[0], leave[1], leave[2]];
  const tilt = swing(f, tiltOf(4.5), [{ at: go + 30, to: tiltOf(1.5) }]);
  const cam: Cam = { pos: lerp3([0.2, 1.85, 4.1], [0.05, 1.75, 3.7], f / 222), target: [0, 0.95, 0], fov: 34 };
  const swap = f >= at(566.0, "china");
  return (
    <Stage cam={cam} top={<>
      <div style={{ position: "absolute", left: 110, top: 90, fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: HG.studioInk }}>КИТАЙ</div>
      <div style={{ position: "absolute", left: 112, top: 175, fontFamily: FONT.small, fontWeight: 700, fontSize: 40, color: "#3B4048" }}>людей 15–64 на одного 65+</div>
      <CounterPlate x={1560} y={170} text="2056" from="2026" start={go} rollDur={20} size={100} caption="через 30 лет" />
      {!swap && <Label cam={cam} tilt={tilt} side={-1} at={at(561.5, "china")} kicker="СЕЙЧАС" num="> 4,5" fx={560} />}
      {swap && <Label cam={cam} tilt={tilt} side={-1} at={at(566.0, "china")} kicker="ЧЕРЕЗ 30 ЛЕТ" num="≈ 1,5" fx={560} />}
      <Label cam={cam} tilt={tilt} side={1} at={-20} kicker="65+" color={PERSONA.zhao} />
    </>}>
      <Balance tilt={tilt} world="studio" left={<Crowd full={4} frac={0.5} leave={lv} />} right={<Elder />} />
    </Stage>
  );
};

// 7.08 «Вот оно, это число: полтора.» — the cold-open plate: the frost clears on «полтора».
export const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const clear = interpolate(f, [at(568.7, "reveal") - 10, at(568.7, "reveal") + 4], [0, 1], { ...clamp, easing: ease.inOut });
  const push = interpolate(f, [0, 78], [1.0, 1.05], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioBackground />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: HG.studioInk }}>ВОТ ОНО, ЭТО ЧИСЛО</div>
        <FrostPlate x={460} y={220} w={1000} h={500} text="1,5" clear={clear} size={330} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 770, textAlign: "center", fontFamily: FONT.small, fontWeight: 700, fontSize: 46, color: "#2A3038", opacity: clear }}>людей 15–64 на одного человека 65+</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 840, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 46, color: "#2A3038", opacity: clear }}>КИТАЙ · 2056</div>
      </AbsoluteFill>
      <Vignette strength={0.12} />
      <SourceCredit text={SRC} />
    </AbsoluteFill>
  );
};

// 7.09 «А в России из трёх с половиной станет примерно два с четвертью.» — one figure leaves, the half becomes a quarter.
export const Russia: React.FC = () => {
  const f = useCurrentFrame();
  const go = at(571.8, "russia");
  const l = interpolate(f, [go, go + 18], [0, 1], { ...clamp, easing: ease.in });
  const frac = interpolate(f, [go + 8, go + 20], [0.5, 0.25], { ...clamp, easing: ease.inOut });
  const tilt = swing(f, tiltOf(3.5), [{ at: go + 16, to: tiltOf(2.25) }]);
  const cam: Cam = { pos: lerp3([-0.25, 1.85, 4.1], [-0.1, 1.75, 3.75], f / 139), target: [0, 0.95, 0], fov: 34 };
  const swap = f >= at(572.7, "russia");
  return (
    <Stage cam={cam} top={<>
      <div style={{ position: "absolute", left: 110, top: 90, fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: HG.studioInk }}>РОССИЯ</div>
      <div style={{ position: "absolute", left: 112, top: 175, fontFamily: FONT.small, fontWeight: 700, fontSize: 40, color: "#3B4048" }}>людей 15–64 на одного 65+</div>
      <CounterPlate x={1560} y={170} text="2056" from="2026" start={-30} rollDur={20} size={100} caption="через 30 лет" />
      {!swap && <Label cam={cam} tilt={tilt} side={-1} at={at(570.3, "russia")} kicker="СЕЙЧАС" num="3,5" fx={560} />}
      {swap && <Label cam={cam} tilt={tilt} side={-1} at={at(572.7, "russia")} kicker="ЧЕРЕЗ 30 ЛЕТ" num="≈ 2,25" fx={560} />}
      <Label cam={cam} tilt={tilt} side={1} at={-20} kicker="65+" color={PERSONA.zhao} />
    </>}>
      <Balance tilt={tilt} world="studio" left={<Crowd full={3} frac={frac} leave={[0, 0, l]} />} right={<Elder />} />
    </Stage>
  );
};
