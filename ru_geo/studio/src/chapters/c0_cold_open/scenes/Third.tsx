import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { OutlineText } from "../../../lib/OutlineText";
import { Bokeh, Morula } from "../../../lib/micro/MicroScene";
import { MicroStage } from "../../../lib/micro/MicroStage";
import type { Cam } from "../../../lib/three/CameraRig";
import { FONT, MICRO, PAPER, ease } from "../../../lib/theme";
import { SHOTS } from "../timeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
const WARM = { deep: "#0B0503", fluid: "#2E160A", haze: "#7A3F1C" };

// 0.15 «…около трети беременностей, выявленных по гормону, заканчиваются потерей, и чаще всего очень рано.»
// Warm, quiet data world (respectful: no red, no drama): three early embryos (stylised, textbook-level) in amber light; «1/3» in
// clean outline; the third embryo slowly loses focus and drifts back; a simple time strip marks «очень рано».
// Voice → local frames: «около трети» 7–65 · «выявленных по гормону» 65–114 · «заканчиваются потерей» 114–163 · «и чаще всего очень рано» 163–208.
export const Third: React.FC = () => {
  const f = useCurrentFrame();
  const t = (from("third") + f) / 30;
  const cam: Cam = { pos: [0.6 + f * 0.003, 0.6, 14.8 - f * 0.006], target: [0.6 + f * 0.003, 0.1, 0], fov: 34 };
  const lose = interpolate(f, [116, 165], [0, 1], { ...clamp, easing: ease.inOut });
  const xs = [1.3, 4.1, 6.9];
  const appear = (i: number) => interpolate(f, [2 + i * 5, 16 + i * 5], [0, 1], { ...clamp, easing: ease.out });
  const third: [number, number, number] = [xs[2] + 0.6 * lose, 0.3 * lose, -5.5 * lose];
  const k1 = interpolate(f, [64, 76], [0, 1], { ...clamp, easing: ease.out });
  const bar = interpolate(f, [160, 182], [0, 1], { ...clamp, easing: ease.out });
  const tag = interpolate(f, [176, 188], [0, 1], { ...clamp, easing: ease.back });
  return (
    <WorldGrade world="warm" id="o" top={<>
      <div style={{ position: "absolute", left: 120, top: 150, fontFamily: FONT.head, fontWeight: 900, fontSize: 52, color: PAPER.warm, letterSpacing: 4,
        opacity: interpolate(f, [4, 12], [0, 1], clamp) }}>ОКОЛО</div>
      <OutlineText text="1/3" size={330} x={470} y={430} width={900} start={8} dur={12} mode="fade" stroke={9} color="#FFE7C2" />
      <div style={{ position: "absolute", left: 120, top: 640, width: 760, fontFamily: FONT.head, fontWeight: 800, fontSize: 50, lineHeight: 1.15, color: "#fff",
        textShadow: "0 6px 20px rgba(0,0,0,.7)", opacity: interpolate(f, [16, 28], [0, 1], clamp) }}>беременностей,</div>
      <div style={{ position: "absolute", left: 120, top: 706, display: "flex", alignItems: "center", gap: 16, opacity: k1, transform: `translateX(${(1 - k1) * -24}px)` }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "#1A0E06", background: PAPER.warm, padding: "8px 18px", borderRadius: 6 }}>выявленных по гормону</div>
      </div>
      {/* time strip: «чаще всего очень рано» */}
      <div style={{ position: "absolute", left: 120, right: 120, top: 890, height: 120, opacity: bar }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 46, height: 8, background: "rgba(255,255,255,.28)", borderRadius: 4, transform: `scaleX(${bar})`, transformOrigin: "0 50%" }} />
        <div style={{ position: "absolute", left: 0, width: "16%", top: 40, height: 20, background: PAPER.warm, borderRadius: 10, boxShadow: `0 0 30px ${PAPER.warm}`, transform: `scaleX(${bar})`, transformOrigin: "0 50%" }} />
        <div style={{ position: "absolute", left: 0, top: 76, fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: "rgba(255,255,255,.85)" }}>начало срока</div>
        <div style={{ position: "absolute", right: 0, top: 76, fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: "rgba(255,255,255,.85)" }}>срок →</div>
        <div style={{ position: "absolute", left: 0, top: -40, transform: `translateY(${(1 - tag) * 20}px)`, opacity: tag, fontFamily: FONT.head, fontWeight: 900, fontSize: 44,
          color: "#fff", whiteSpace: "nowrap", textShadow: "0 4px 14px rgba(0,0,0,.8)" }}>чаще всего — очень рано</div>
      </div>
    </>}>
      <MicroStage cam={cam} t={t} palette={WARM} caustic={0.55} warm={1.6} backBlur={7} exposure={1.05}
        back={<Morula t={t} pos={third} r={1.25} opacity={appear(2) * lose} seed="m3" />}
        front={<>
          <Morula t={t} pos={[xs[0], 0.1, 0]} r={1.25} opacity={appear(0)} seed="m1" />
          <Morula t={t} pos={[xs[1], -0.15, 0.3]} r={1.25} opacity={appear(1)} seed="m2" />
          <Morula t={t} pos={third} r={1.25} opacity={appear(2) * (1 - lose)} seed="m3" />
          <Bokeh t={t} focus={14.8} blur={0.5} n={260} box={[40, 20, 30]} center={[2, 0, -4]} size={1.1} amber={0.7} />
        </>} />
    </WorldGrade>
  );
};
