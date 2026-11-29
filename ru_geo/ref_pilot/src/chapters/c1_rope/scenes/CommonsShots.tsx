import { useCurrentFrame } from "remotion";
import { Footage, Plate } from "../../../lib/Footage";
import { SteelRope, SteelRopeLite } from "../../../lib/three/SteelRope";
import { Cam } from "../../../lib/three/CameraRig";
import { Stage, lerp, ramp } from "./common";

/**
 * Shots that wanted footage we could not license (no free machine-room / worn-rope / technician clip was found; the
 * escalatorgeek881 Commons videos turned out to be ride POVs only). Each has a legal substitute; flip HAVE.x to true
 * if a real clip is prepped into public/footage under that name.
 */
export const HAVE = { sheave: false, frayed: false, tech: false, making: true, cables: false };
const ESC = "Видео: escalatorgeek881, CC BY 3.0";

const FRAYED = [{ strand: 1, wire: 9, at: 1.0, open: 1 }, { strand: 1, wire: 11, at: 2.2, open: 0.8 }, { strand: 2, wire: 8, at: 0.4, open: 0.9 }, { strand: 0, wire: 12, at: 3.0, open: 0.7 }, { strand: 2, wire: 13, at: 1.6, open: 1 }];

/** 1.12 «Поэтому рвётся он всегда у самого…»: ropes over the drive sheave. Fallback: hoist ropes photo, new crop. */
export const C12Sheave: React.FC = () => HAVE.sheave
  ? <Footage src="c1_12_sheave.mp4" scale={[1.08, 1.14]} credit={ESC} />
  : <Plate src="img/hoist_ropes.jpg" scale={[1.45, 1.6]} pan={[[-160, -60], [-120, -90]]} credit="Фото: Harrihealey02, CC BY-SA 3.0" />;

/** 1.20 «…он не учитывает износ…»: worn rope with broken wires. Fallback: our 3D macro of a worn rope, slow pass. */
export const C20Frayed: React.FC = () => {
  const f = useCurrentFrame();
  if (HAVE.frayed) return <Footage src="c1_20_frayed.mp4" scale={[1.08, 1.14]} credit={ESC} />;
  const p = ramp(f, 0, 51, (x) => x);
  const cam: Cam = { pos: [1.6, lerp(0.4, 2.8, p), 4.6], target: [0, lerp(0.6, 2.6, p), 0], fov: 34, roll: 0.08 };
  return (
    <Stage cam={cam} id="c20" seed={120} exposure={0.85}>
      <SteelRope periods={2} lay={6} y0={-3} color="#8d8478" roughness={0.5} tubular={110} radial={10} broken={FRAYED} />
    </Stage>
  );
};

/** 1.22 «Он показывает порядок, а не норму.»: technician at work. Fallback: a builders' hoist on a tower under construction (later moment of the 1.08 clip). */
export const C22Tech: React.FC = () => HAVE.tech
  ? <Footage src="c1_22_tech.mp4" scale={[1.06, 1.12]} credit={ESC} />
  : <Footage src="c1_22_hoist2.mp4" scale={[1.08, 1.14]} pan={[[0, -20], [0, 20]]} />;

/** 1.27 «…и зависят от конструкции каната.»: strands being laid into rope. Fallback: 3D rope spinning on its axis (stranding). */
export const C27Making: React.FC = () => {
  const f = useCurrentFrame();
  if (HAVE.making) return <Footage src="c1_27_making.mp4" scale={[1.04, 1.1]} credit="Видео: ChristophRoser, CC BY-SA 4.0" />;
  const cam: Cam = { pos: [6.5, 1.2, 6.5], target: [0, 0.4, 0], fov: 34 };
  return (
    <Stage cam={cam} id="c27" seed={127} smear={6} smearAxis="x">
      <group rotation={[0, 0, 1.2]}>
        <group rotation={[0, f * 0.35, 0]}><SteelRope periods={2} lay={6} y0={-6} color="#9aa2aa" roughness={0.34} tubular={90} radial={10} /></group>
        <SteelRopeLite periods={4} lay={6} y0={-30} />
      </group>
    </Stage>
  );
};

/** 1.29 «…качанием и износом…»: hoist ropes running in the shaft. Fallback: shaft view up along the ropes. */
export const C29Cables: React.FC = () => HAVE.cables
  ? <Footage src="c1_29_cables.mp4" scale={[1.06, 1.12]} credit={ESC} />
  : <Footage src="c1_29_shaftup.mp4" scale={[1.1, 1.16]} credit="Видео: Sebastian Wallroth, CC BY 3.0" />;
