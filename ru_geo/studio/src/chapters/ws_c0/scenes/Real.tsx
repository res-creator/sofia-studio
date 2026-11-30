import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { Word3D } from "../../../lib/Word3D";
import { WsGrade } from "../../../lib/ws/Grade";
import { BigNumber, ClockPlate, Tag } from "../../../lib/ws/Type";
import { SunDisc } from "../../../lib/ws/Objects";
import { C, FONT, clamp, ease } from "../../../lib/ws/theme";
import { LampCounter } from "./Three";

// 0.01 «Солнце встаёт на втором уроке.» — frost on a window, the low sun burning through it; «2-Й УРОК» behind the frost.
export const FrostSun: React.FC = () => {
  const f = useCurrentFrame();
  const bloom = interpolate(f, [0, 95], [0.6, 1.1], clamp);
  return (
    <WsGrade look="night" amount={0.5} id="g01" top={
      <OutlineText text="2-Й УРОК" size={190} x={1230} y={560} width={1300} start={56} dur={10} stroke={7} glow={1.1} />
    }>
      <Footage src="ws/c0_frost_sun.mp4" scale={[1.18, 1.08]} pan={[[60, 10], [0, 0]]} vignette={0} />
      <SunDisc x={640} y={420} r={36} o={0.55 * bloom} glow={bloom} />
    </WsGrade>
  );
};

// 0.05 «По дороге в школу Варя считает фонари.» — two real lamp-lit streets, the counter ticks 1…6 as lamps pass.
const COUNT_AT = [4, 18, 31, 44, 58, 71];
export const LampsReal: React.FC = () => {
  const f = useCurrentFrame();
  const n = COUNT_AT.filter((a) => f >= a).length;
  const last = [...COUNT_AT].reverse().find((a) => f >= a) ?? 0;
  return (
    <WsGrade look="night" id="g05" top={n > 0 ? <LampCounter n={n} changedAt={last} f={f} /> : null}>
      <Sequence durationInFrames={48}><Footage src="ws/c0_snow_street.mp4" scale={[1.04, 1.1]} vignette={0} /></Sequence>
      <Sequence from={48}><Footage src="ws/c0_park_lamp.mp4" scale={[1.12, 1.04]} pan={[[-40, 0], [20, 0]]} vignette={0} /></Sequence>
    </WsGrade>
  );
};

// 0.07 «А рассвет настоящий: около десяти.» — real low sun over snow; ≈ 10:00.
export const Sunrise: React.FC = () => (
  <WsGrade look="sun" id="g07" top={<BigNumber n="≈ 10:00" label="рассвет в Петербурге, 21 декабря" x={110} y={640} at={50} size={170} labelSize={44} />}>
    <Footage src="ws/c0_sunrise_snow.mp4" scale={[1.02, 1.1]} pan={[[0, 0], [-30, -10]]} vignette={0} />
  </WsGrade>
);

// 0.08 «Так что для Петербурга наше название почти не «что если».» — Peter-and-Paul spire at dusk; «ЧТО ЕСЛИ» stands on the
// water and is (almost) struck out.
export const SpbWord: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [68, 80], [0, 0.82], { ...clamp, easing: ease.out });
  return (
    <WsGrade look="sun" amount={0.6} id="g08" top={<Tag text="ПЕТЕРБУРГ" x={1440} y={150} at={18} size={46} />}>
      <Footage src="ws/c0_spb_spire.mp4" scale={[1.32, 1.4]} pan={[[0, 30], [-40, 30]]} vignette={0}>
        <Word3D text="«ЧТО ЕСЛИ»" x={1080} y={760} size={190} start={52} revealDur={12} rotX={28} depth={0.06} shadow={{ dx: 10, dy: 30, blur: 18, opacity: 0.45, scaleY: 0.4 }} />
        <div style={{ position: "absolute", left: 1080 - 520, top: 770, width: 1040 * strike, height: 22, borderRadius: 11, background: C.crimsonBright,
          boxShadow: "0 6px 18px rgba(0,0,0,.5)", transform: "rotate(-3deg)", transformOrigin: "0 50%" }} />
      </Footage>
    </WsGrade>
  );
};

// 0.09 «И было время, когда солнце вставало в одиннадцать.» — silver plate rolls 10:00 → 11:00 over the darkened Gulf.
export const Counter11: React.FC = () => (
  <WsGrade look="data" id="g09" top={<ClockPlate from="10:00" to="11:00" at={6} roll={[56, 70]} x={960} y={500} size={230} caption="рассвет в Петербурге, декабрь 2012" />}>
    <Footage src="ws/c0_spb_gulf.mp4" scale={[1.14, 1.2]} vignette={0} filter="blur(9px) brightness(0.45) saturate(0.8)" />
  </WsGrade>
);

// 0.11 «А в Америке сейчас решают, не сделать ли тёмное утро законом. Навсегда.» — dark suburb at dawn; НАВСЕГДА in the sky.
export const UsSuburb: React.FC = () => (
  <WsGrade look="night" id="g11" top={<>
    <Tag text="США" x={120} y={140} at={14} size={52} dot={C.crimson} />
    <Tag text="ТЁМНОЕ УТРО — ЗАКОНОМ?" x={120} y={240} at={88} size={46} dot="" />
  </>}>
    <Footage src="ws/c0_us_suburb.mp4" scale={[1.04, 1.12]} vignette={0} filter="brightness(0.85)">
      <Word3D text="НАВСЕГДА" x={1010} y={420} size={210} start={140} revealDur={10} depth={0.07} shadow={{ dx: 0, dy: 18, blur: 24, opacity: 0.5 }} />
    </Footage>
  </WsGrade>
);

// 0.15 title over real lamps in falling snow, blue; → white flash into chapter 1.
export const Title: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [2, 16], [0, 1], { ...clamp, easing: ease.out });
  const k2 = interpolate(f, [8, 22], [0, 1], { ...clamp, easing: ease.out });
  const push = interpolate(f, [0, 63], [1, 1.04], clamp);
  const line: React.CSSProperties = { fontFamily: FONT.head, fontWeight: 900, color: "#fff", lineHeight: 1.02, textShadow: "0 10px 40px rgba(0,0,0,.7)", letterSpacing: 1 };
  return (
    <WsGrade look="night" id="g15" top={
      <AbsoluteFill style={{ transform: `scale(${push})`, justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={{ ...line, fontSize: 104, clipPath: `inset(-20% ${(1 - k) * 100}% -20% 0)` }}>ЧТО ЕСЛИ БЫ СОЛНЦЕ ЗИМОЙ</div>
        <div style={{ ...line, fontSize: 130, marginTop: 10, clipPath: `inset(-20% ${(1 - k2) * 100}% -20% 0)` }}>
          ВСТАВАЛО В <span style={{ color: C.lime, WebkitTextStroke: `6px ${C.limeOutline}`, paintOrder: "stroke fill" }}>10</span> УТРА?</div>
      </AbsoluteFill>
    }>
      <Footage src="ws/c0_lamps_bw.mp4" scale={[1.1, 1.16]} vignette={0} filter="sepia(1) hue-rotate(180deg) saturate(1.6) brightness(0.8)" />
    </WsGrade>
  );
};
