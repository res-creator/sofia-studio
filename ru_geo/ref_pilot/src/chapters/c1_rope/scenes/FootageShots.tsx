import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Footage, Plate } from "../../../lib/Footage";
import { Grain, Vignette } from "../../../lib/Backgrounds";
import { PinLabel, SourceCredit } from "../../../lib/Type";
import { ease } from "../../../lib/theme";
import { clamp } from "./common";

// Real footage of chapter 1. Credits: footage.json (agent A entries). CC clips carry the on-screen credit.
export const F02Sparks: React.FC = () => <Footage src="c1_02_sparks.mp4" scale={[1.05, 1.12]} pan={[[0, 0], [-30, 10]]} />;
export const F06ShaftDown: React.FC = () => <Footage src="c1_06_shaftdown.mp4" scale={[1.06, 1.14]} credit="Видео: Sebastian Wallroth, CC BY 3.0" />;
export const F08Hoist: React.FC = () => <Footage src="c1_08_hoist.mp4" scale={[1.04, 1.1]} pan={[[0, 20], [0, -20]]} />;
export const F15Spool: React.FC = () => <Plate src="img/c1_spool.jpg" scale={[1.05, 1.14]} pan={[[40, 0], [-40, 10]]} credit="Фото: W.carter, CC0" />;
export const F21ShaftRide: React.FC = () => <Footage src="c1_21_shaftride.mp4" scale={[1.05, 1.1]} credit="Видео: Sebastian Wallroth, CC BY 3.0" />;
export const F23GlassLift: React.FC = () => <Footage src="c1_23_glasslift.mp4" scale={[1.05, 1.1]} />;
export const F28Atrium: React.FC = () => <Footage src="c1_28_atrium.mp4" scale={[1.04, 1.08]} />;
export const F32Doors: React.FC = () => <Footage src="c1_32_doors.mp4" scale={[1.02, 1.07]} />;
export const F33WalkIn: React.FC = () => <Footage src="c1_33_walkin.mp4" scale={[1.04, 1.06]} />;
export const F34Floor: React.FC = () => <Footage src="c1_34_press.mp4" scale={[1.08, 1.12]} credit="Видео: escalatorgeek881, CC BY 3.0" />;
export const F35Carbon: React.FC = () => <Plate src="img/c1_carbon.jpg" scale={[1.08, 1.2]} pan={[[60, 0], [-60, 0]]} credit="Фото: Christine Twigg, CC BY-SA 4.0" />;
export const F39Lab: React.FC = () => <Footage src="c1_39_lab.mp4" scale={[1.04, 1.1]} filter="saturate(.85)" />;
export const F48Burj: React.FC = () => <Footage src="c1_48_burj.mp4" scale={[1.1, 1.18]} />;
export const F52Walk: React.FC = () => <Footage src="c1_52_walk.mp4" scale={[1.04, 1.08]} />;
export const F53Lookdown: React.FC = () => <Plate src="img/c1_lookdown.jpg" scale={[1.04, 1.16]} pan={[[0, -30], [0, 30]]} credit="Фото: Jimmy Baikovicius, CC BY-SA 2.0" />;
export const F55BurjTilt: React.FC = () => <Footage src="c1_55_burjtilt.mp4" scale={[1.04, 1.1]} />;

/** 1.47 Р2 archive: 1941 elevator operator with a full car (FSA/OWI, LoC, public domain), pillarboxed, grain + flicker. */
export const F47Operator: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 84], [1.02, 1.08], { ...clamp, easing: ease.inOut });
  const flick = 0.94 + 0.06 * Math.sin(f * 2.7) * Math.sin(f * 1.3);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${s})`, filter: `brightness(${flick}) contrast(1.12)` }}>
        <img src={staticFile("img/c1_operator.jpg")} style={{ height: 1080, width: "auto" }} />
      </AbsoluteFill>
      <Vignette strength={0.5} />
      <Grain id="op" opacity={0.09} />
      <SourceCredit text="Фото: Jack Delano, FSA/OWI, 1941, Библиотека Конгресса, общественное достояние" />
    </AbsoluteFill>
  );
};
export { PinLabel };
