import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { Word3D } from "../../../lib/Word3D";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, Kicker, Strike, Tag } from "../../../lib/bt/Type";
import { Thermometer } from "../../../lib/bt/Objects";
import { Wisps2D } from "../../../lib/bt/a/Puffs"; // editor pass: soft wisps instead of the speck-like Puffs2D
import { Lungs, breathCycle } from "../../../lib/bt/Lungs";
import { TwoBars } from "../../../lib/bt/Bars";
import { BT, C, FONT, clamp, ease } from "../../../lib/bt/theme";

// 0.01 «Вам пришёл счёт за воздух.» — a woman breathes slowly outdoors (real); «СЧЁТ ЗА ВОЗДУХ» contour words.
export const Breath: React.FC = () => (
  <BtGrade look="air" id="g01" top={<OutlineText text="СЧЁТ ЗА ВОЗДУХ" size={150} x={960} y={190} width={1700} start={22} dur={10} stroke={6} glow={1} />}>
    <Footage src="bt/c0_breath.mp4" scale={[1.12, 1.04]} pan={[[0, 30], [0, 0]]} vignette={0} />
    <Wisps2D points={[[900, 470]]} rate={0.5} dir={[-60, -170]} size={130} opacity={0.4} seed="b1" />
  </BtGrade>
);

// 0.03 «Вы перечитываете её дважды.» — from above: someone reads papers on the floor (real); «ДВАЖДЫ» rolls 1 → 2 on the second read.
export const Reading: React.FC = () => {
  const f = useCurrentFrame();
  const two = f >= 30;
  const pop = interpolate(f, [30, 36], [1.25, 1], { ...clamp, easing: ease.out });
  return (
    <BtGrade look="paper" id="g03" top={<>
      <Kicker text="ПЕРЕЧИТЫВАЕТЕ" x={1810} y={120} at={2} size={46} anchor="right" />
      <div style={{ position: "absolute", right: 110, top: 200, transform: `scale(${two ? pop : 1})`, transformOrigin: "100% 0", fontFamily: FONT.head, fontWeight: 900, fontSize: 200,
        color: C.lime, WebkitTextStroke: `10px ${C.limeOutline}`, paintOrder: "stroke fill", lineHeight: 1 }}>{two ? "× 2" : "× 1"}</div>
    </>}>
      <Footage src="bt/c0_reading.mp4" scale={[1.08, 1.16]} pan={[[0, 0], [-30, 10]]} vignette={0} />
    </BtGrade>
  );
};

// 0.04 «Вы ничего не покупали и никуда не летали.» — a supermarket (back view) gets struck out; then an airplane window, struck out.
export const ShopPlane: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <BtGrade look="air" id="g04">
      <Sequence durationInFrames={46}>
        <Footage src="bt/c0_shop.mp4" scale={[1.06, 1.12]} vignette={0} />
        <AbsoluteFill><Kicker text="ПОКУПКИ" x={960} y={430} at={4} size={110} anchor="center" /><Strike x={610} y={512} w={700} at={22} rot={-3} thick={24} /></AbsoluteFill>
      </Sequence>
      <Sequence from={46}>
        <Footage src="bt/c0_plane_window.mp4" scale={[1.1, 1.18]} vignette={0} />
        <AbsoluteFill><Kicker text="ПЕРЕЛЁТЫ" x={960} y={430} at={2} size={110} anchor="center" /><Strike x={590} y={512} w={740} at={18} rot={-3} thick={24} /></AbsoluteFill>
      </Sequence>
    </BtGrade>
  );
};

// 0.05 «Вы просто дышали.» — the same woman, head back, breathing; translucent lungs inflate in rhythm with her breath.
export const JustBreath: React.FC = () => {
  const f = useCurrentFrame();
  const b = breathCycle(f / 30 + 0.4, 22);
  return (
    <BtGrade look="air" id="g05" top={<Kicker text="ПРОСТО ДЫШАЛИ" x={110} y={900} at={8} size={64} />}>
      <Footage src="bt/c0_breath2.mp4" scale={[1.1, 1.16]} pan={[[-40, 0], [0, 0]]} vignette={0} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.75 }}><Lungs x={1590} y={470} size={440} breath={b} at={0} /></div>
    </BtGrade>
  );
};

// 0.07 «А вот тонны настоящие.» — a real crowd (metro platform from above); every walker leaves a faint breath puff; 3D word.
const CROWD = [[700, 600], [820, 760], [1000, 520], [1130, 700], [1290, 880], [930, 900], [1500, 620], [600, 900], [1240, 480]] as [number, number][];
export const TonsReal: React.FC = () => (
  <BtGrade look="air" id="g07">
    <Footage src="bt/c0_metro_crowd.mp4" scale={[1.06, 1.12]} vignette={0}>
      <Wisps2D points={CROWD} rate={0.45} dir={[0, -120]} size={130} opacity={0.46} seed="m1" life={2.6} />
      <Word3D text="ТОННЫ — НАСТОЯЩИЕ" x={960} y={300} size={120} start={6} revealDur={10} depth={0.06} shadow={{ dx: 0, dy: 18, blur: 22, opacity: 0.5 }} />
    </Footage>
  </BtGrade>
);

// 0.08 «Учёные из английского университета Бат вместе с коллегами…» — the steaming Roman Baths of Bath (real).
export const Bath: React.FC = () => (
  <BtGrade look="paper" id="g08" top={<>
    <Tag text="БАТ, АНГЛИЯ" x={110} y={140} at={40} size={52} dot={BT.breathTint} />
    <Tag text="учёные из нескольких стран" x={110} y={240} at={70} size={42} dot="" />
  </>}>
    <Footage src="bt/c0_bath.mp4" rate={0.9} scale={[1.05, 1.14]} pan={[[30, 0], [-30, 0]]} vignette={0} />
  </BtGrade>
);

// 0.10 «…тонн углекислого газа.» — the crowd again (other trim), the number from the Earth shot stays on screen (no re-pop).
export const CrowdCo2: React.FC = () => (
  <BtGrade look="air" id="g10" top={<BigNumber n="> 2 млрд т" label="CO2 выдоха человечества за 2015 год" x={110} y={700} at={-30} size={170} labelSize={42} labelWidth={1100} />}>
    <Footage src="bt/c0_metro_crowd.mp4" startFrom={51} scale={[1.2, 1.26]} pan={[[0, -40], [0, -10]]} vignette={0} filter="brightness(0.8)">
      <Wisps2D points={CROWD} rate={0.5} dir={[0, -130]} size={135} opacity={0.48} seed="m2" life={2.6} />
    </Footage>
  </BtGrade>
);

// 0.11 «Больше чем вдвое против всей мировой авиации.» — a real airliner takes off at dusk; two bars stand in the sky: ВЫДОХ is
// more than twice АВИАЦИЯ (no numbers: the ratio is the bars).
export const Aviation: React.FC = () => (
  <BtGrade look="fossil" id="g11" top={<Kicker text="БОЛЬШЕ ЧЕМ ВДВОЕ" x={1810} y={110} at={36} size={54} anchor="right" color={C.lime} />}>
    <Footage src="bt/c0_takeoff.mp4" scale={[1.04, 1.1]} vignette={0} />
    <TwoBars x={1180} y={230} h={560} at={6} a={{ name: "ВЫДОХ", v: 1, color: BT.breath }} b={{ name: "АВИАЦИЯ", v: 0.46, color: BT.fossil }} bw={200} gap={90} />
  </BtGrade>
);

// 0.12 «Только есть подвох: эти тонны почти не греют планету. Почему, расскажу.» — wheat in the wind (the answer, teased); a
// thermometer stands in the field and barely moves; «ПОЧЕМУ?» on «Почему».
export const WheatHook: React.FC = () => {
  const f = useCurrentFrame();
  const lvl = 0.22 + 0.01 * Math.sin(f / 9);
  return (
    <BtGrade look="field" id="g12" top={<>
      <Kicker text="ПОДВОХ" x={110} y={110} at={6} size={64} color={C.lime} />
      <Thermometer x={1500} y={150} h={560} level={lvl} at={30} />
      <Kicker text="ПОЧТИ НЕ ГРЕЮТ" x={110} y={880} at={86} size={60} />
      <OutlineText text="ПОЧЕМУ?" size={180} x={760} y={470} width={1300} start={132} dur={10} stroke={7} glow={1} />
    </>}>
      <Footage src="bt/c0_wheat.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-40, 0]]} vignette={0} />
    </BtGrade>
  );
};

// 0.15 «…чем пассажир частного самолёта.» — a real private jet on the apron; «ПЛАТИЛ БЫ МЕНЬШЕ».
export const Jet: React.FC = () => (
  <BtGrade look="fossil" id="g15" top={<>
    <Tag text="ПАССАЖИР ЧАСТНОГО САМОЛЁТА" x={110} y={140} at={4} size={46} dot={BT.fossil} />
    <Kicker text="ПЛАТИЛ БЫ МЕНЬШЕ" x={110} y={880} at={20} size={64} color={C.lime} />
  </>}>
    <Footage src="bt/c0_private_jet.mp4" scale={[1.08, 1.16]} pan={[[30, 0], [-20, 0]]} vignette={0} />
  </BtGrade>
);

// 0.16 title over the steam of the Baths (looks like breath) → П2 flash into chapter 1.
export const Title: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 12], [0, 1], { ...clamp, easing: ease.out });
  const k2 = interpolate(f, [5, 17], [0, 1], { ...clamp, easing: ease.out });
  const push = interpolate(f, [0, 61], [1, 1.04], clamp);
  const line: React.CSSProperties = { fontFamily: FONT.head, fontWeight: 900, color: "#fff", lineHeight: 1.05, textShadow: "0 10px 40px rgba(0,0,0,.75)", letterSpacing: 1 };
  return (
    <BtGrade look="air" id="g16" top={
      <AbsoluteFill style={{ transform: `scale(${push})`, justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={{ ...line, fontSize: 84, clipPath: `inset(-20% ${(1 - k) * 100}% -20% 0)` }}>ЧТО ЕСЛИ БЫ ВЫ ПЛАТИЛИ</div>
        <div style={{ ...line, fontSize: 100, marginTop: 10, clipPath: `inset(-20% ${(1 - k2) * 100}% -20% 0)` }}>
          НАЛОГ ЗА ТО, ЧТО <span style={{ color: C.lime, WebkitTextStroke: `6px ${C.limeOutline}`, paintOrder: "stroke fill" }}>ДЫШИТЕ?</span></div>
      </AbsoluteFill>
    }>
      <Footage src="bt/c0_bath_title.mp4" scale={[1.1, 1.16]} vignette={0} filter="brightness(0.62) saturate(0.8)" />
    </BtGrade>
  );
};
