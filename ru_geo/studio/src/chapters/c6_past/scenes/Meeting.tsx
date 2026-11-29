import { useMemo } from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { OutlineText } from "../../../lib/OutlineText";
import { SourceCredit } from "../../../lib/Type";
import { LabFrame } from "../../../lib/micro/LabHud";
import { Bokeh, Membrane, Sperm, SpermSwarm, makeSwarm } from "../../../lib/micro/MicroScene";
import { MicroStage } from "../../../lib/micro/MicroStage";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { Desk, Dust } from "../../../lib/b4/Paper";
import { clamp, ramp, type V3 } from "../../../lib/b4/util";
import { C, FONT, MICRO, PAPER, ease } from "../../../lib/theme";
import { SHOTS } from "../timeline";
import { HistCaption } from "./History";
import { Place, Plate } from "./Homunculus";

const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
const AMBER = { deep: "#0B0704", fluid: "#2A1A0C", haze: "#7A4A22" };
const EGG: V3 = [6.2, 0.2, -2.2];

// 6.11 «Лишь в девятнадцатом веке учёные увидели, как сперматозоид входит в яйцеклетку, и поняли, что зачатие — это встреча двух клеток.»
// We look through a 19th-century eyepiece (sepia, round field): a huge warm egg, one cell reaches the shell and enters,
// a ripple runs over the membrane; on «поняли» the old sepia view clears into our full-colour micro world.
// local: «в 19 веке» 23–43 · «увидели» 66 · «входит в яйцеклетку» 121–138 · «поняли» 169 · «встреча двух клеток» 223–245.
export const Meeting: React.FC = () => {
  const f = useCurrentFrame();
  const t = (from("meeting") + f) / 30;
  const others = useMemo(() => makeSwarm(26, "c6m", { x: [-14, 2], y: 5, z: [-7, 2], heading: [1, 0.05, -0.1], spread: 0.35, speed: [0.2, 0.5] }), []);
  const k = interpolate(f, [0, 128], [0, 1], { ...clamp, easing: ease.out });
  const head: V3 = [-5.4 + 6.25 * k + 0.25 * ramp(f, 122, 30, ease.inOut), 0.15, 0];
  const cam: Cam = { pos: [-0.8 + f * 0.004, 1.1, 10.5 - f * 0.008], target: [0.8, 0.1, -1], fov: 34 };
  const hp = project([head[0] + 0.25, head[1], head[2]], cam);
  const old = 1 - ramp(f, 166, 40, ease.inOut);
  const lift = 1 - ramp(f, 0, 30); // editor round 2: no dark opening — brighter, wider field at the head of the shot
  const rip = interpolate(f, [124, 190], [0, 1], clamp);
  const enter = ramp(f, 128, 40, ease.inOut);
  return (
    <WorldGrade world="micro" amount={1 - old * 0.6} id="c6k" top={<>
      <LabFrame start={168} mag="×400" readouts={["37 °C"]} />
      <HistCaption kicker="XIX ВЕК" text="увидели" x={110} y={110} start={0} size={64} />
      {rip > 0 && rip < 1 && (
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {[0, 0.18, 0.36].map((d, i) => {
            const q = Math.max(0, Math.min(1, (rip - d) / 0.64));
            return q > 0 && q < 1 ? <ellipse key={i} cx={hp.x} cy={hp.y} rx={40 + q * 520} ry={(40 + q * 520) * 0.9} fill="none" stroke="rgba(255,222,160,.9)" strokeWidth={6 * (1 - q)} opacity={1 - q} /> : null;
          })}
        </svg>
      )}
      <div style={{ position: "absolute", inset: 0, opacity: ramp(f, 222, 12) }}>
        <OutlineText text="ВСТРЕЧА" size={170} x={700} y={840} width={1300} start={222} dur={12} mode="fade" stroke={7} color="#FFE7C2" />
        <div style={{ position: "absolute", left: 120, top: 955, fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.8)" }}>двух <span style={{ color: C.lime }}>клеток</span></div>
      </div>
    </>}>
      <AbsoluteFill style={{ filter: `brightness(${1.25 + 0.35 * lift})` + (old > 0.02 ? ` sepia(${0.85 * old}) saturate(${1 - 0.3 * old}) contrast(${1 + 0.1 * old})` : "") }}>
        <MicroStage cam={cam} t={t} palette={AMBER} warm={1.8} caustic={0.7} backBlur={6} exposure={1.1 + 0.5 * lift}
          back={<SpermSwarm swarm={others} t={t} opacity={0.6} />}
          front={<>
            <Membrane r={5.7} pos={EGG} t={t} core="#5a3416" rim="#FFE2B8" warm={MICRO.amber} opacity={0.5} grain={0.25} pow={3.0} seg={96} />
            <Membrane r={5.1} pos={EGG} t={t} core="#8a5426" rim="#FFD9A0" warm={MICRO.amber} opacity={0.95} grain={0.8} pow={1.8} seg={96} base={0.5} />
            <Sperm t={t} pos={head} dir={[1, 0.02, 0]} roll={0.4} hi={0.25} opacity={1 - 0.7 * enter} />
            <Bokeh t={t} focus={10.5} blur={0.5} n={260} box={[40, 20, 30]} center={[0, 0, -5]} size={1.1} amber={0.75} />
          </>} />
      </AbsoluteFill>
      {/* the old instrument's round field of view, opening as we «understand» */}
      <AbsoluteFill style={{ background: `radial-gradient(circle ${760 + 700 * (1 - old)}px at 960px 540px, rgba(0,0,0,0) 86%, rgba(10,6,2,${0.95 * old}) 100%)` }} />
    </WorldGrade>
  );
};

// 6.12 «Долгое время людям было достаточно сказки про маленького человека внутри, а правда оказалась и сложнее, и интереснее.»
// СКАЗКА: the engraving on paper. ПРАВДА: a real micrograph of a human egg cell in its shell (IVF lab) slides in and takes
// most of the frame — a hard lime seam between the two worlds.
// local: «сказки» 68 · «маленького человека внутри» 93–122 · «а правда» 144–158 · «сложнее» 183 · «и интереснее» 207–232.
export const Tale: React.FC = () => {
  const f = useCurrentFrame();
  const w = interpolate(f, [140, 166], [0, 1], { ...clamp, easing: ease.inOut });
  const seam = 1920 - 1240 * w;
  const k1 = ramp(f, 62, 12), k2 = ramp(f, 158, 12), k3 = ramp(f, 182, 10), k4 = ramp(f, 206, 10);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ clipPath: `inset(0 ${1920 - seam}px 0 0)` }}>
        <WorldGrade world="paper" amount={0.4} id="c6l1" top={
          <div style={{ position: "absolute", left: 110 - 50 * w, top: 120, opacity: k1, transform: `scale(${1 - 0.3 * w})`, transformOrigin: "0 0" }}>
            <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, letterSpacing: 6, color: PAPER.warm }}>ДОЛГОЕ ВРЕМЯ</div>
            <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 120, color: "#fff", lineHeight: 1, textShadow: "0 8px 26px rgba(0,0,0,.8)" }}>СКАЗКА</div>
          </div>}>
          <Desk light={[45, 30]} />
          <Place cx={1100 - 420 * w} cy={560} s={0.86 - 0.1 * w} rot={-4}><div style={{ position: "absolute", width: 920, height: 960, boxShadow: "0 40px 90px rgba(0,0,0,.6)" }}><Plate levels={1} /></div></Place>
          <Dust n={30} seed="d10" opacity={0.4} />
        </WorldGrade>
      </AbsoluteFill>
      {w > 0 && (
        <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${seam}px)` }}>
          <WorldGrade world="micro" amount={0.7} id="c6l2" top={<>
            <div style={{ position: "absolute", left: seam + 80, top: 120, opacity: k2 }}>
              <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, letterSpacing: 6, color: MICRO.hud }}>НА САМОМ ДЕЛЕ</div>
              <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 120, color: "#fff", lineHeight: 1, textShadow: "0 8px 26px rgba(0,0,0,.8)" }}>ПРАВДА</div>
            </div>
            <div style={{ position: "absolute", right: 110, bottom: 130, textAlign: "right", fontFamily: FONT.head, fontWeight: 900, fontSize: 72, lineHeight: 1.08, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.85)" }}>
              <div style={{ opacity: k3, transform: `translateX(${(1 - k3) * 30}px)` }}>сложнее</div>
              <div style={{ opacity: k4, transform: `translateX(${(1 - k4) * 30}px)`, color: C.lime }}>и интереснее</div>
            </div>
            <SourceCredit text="Яйцеклетка человека, лаборатория ЭКО · ZEISS Microscopy, CC BY-SA 2.0" />
          </>}>
            <AbsoluteFill style={{ transform: `scale(${1.08 + f * 0.0006}) translateX(${(1 - w) * 300}px)`, transformOrigin: "62% 50%" }}>
              <Img src={staticFile("img/b4/oocyte.jpg")} style={{ position: "absolute", left: 420, top: -60, width: 1500, height: 1189, objectFit: "cover", filter: "contrast(1.08)" }} />
              <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(0,20,28,.0) 0%, rgba(0,40,50,.25) 100%)", mixBlendMode: "multiply" }} />
            </AbsoluteFill>
          </WorldGrade>
        </AbsoluteFill>
      )}
      {w > 0 && <div style={{ position: "absolute", left: seam - 5, top: 0, width: 10, height: 1080, background: C.lime, boxShadow: "0 0 24px rgba(215,224,18,.8)" }} />}
    </AbsoluteFill>
  );
};
