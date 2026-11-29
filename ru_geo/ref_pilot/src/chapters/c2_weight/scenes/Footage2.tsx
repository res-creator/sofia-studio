import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage, Plate } from "../../../lib/Footage";
import { Word3D } from "../../../lib/Word3D";
import { SilverPlaque } from "../../../lib/b/Overlays";
import { ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 2.02 «Поэтому под Бурдж-Халифой…» — piling rig in a foundation pit, slow push towards the rig mast.
export const S2Drill: React.FC = () => <Footage src="b2_02_drill.mp4" scale={[1.32, 1.4]} pan={[[-120, 60], [-150, 70]]} />;

// 2.04 «Свая — это бетонный столб,…» — the reinforcement cage of a bored pile being set into its casing (Commons photo).
export const S2PileCage: React.FC = () => (
  <Plate src="img/b/pile_cage.jpg" scale={[1.25, 1.3]} pan={[[0, 120], [0, 60]]} credit="Фото: Ersinevcin, CC BY-SA 4.0" filter="contrast(1.06) saturate(1.08)" />
);

// 2.05 «…который передаёт вес башни…» — concrete mixer drum turning, close.
export const S2Mixer: React.FC = () => <Footage src="b2_05_mixer.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [-30, 10]]} />;

// 2.07 «Сама башня тоже держится хитро:…» — drone looks straight down a Dubai supertall, the plan turns (feeds the 3D plan, П5).
export const S2BurjDown: React.FC = () => {
  const f = useCurrentFrame();
  const rot = interpolate(f, [0, 87], [-3, 4], clamp);
  return <Footage src="b2_07_burjdown.mp4" scale={[1.12, 1.26]} filter={`rotate(${rot}deg)`} easing={ease.inOut} />;
};

// 2.12 «…и не тяжелее нужного.» — the spire of Burj Khalifa, slow tilt up.
export const S2Spire: React.FC = () => <Footage src="b2_12_spire.mp4" scale={[1.3, 1.36]} pan={[[40, 110], [40, 160]]} />;

// 2.13 «Бетон на такую высоту надо ещё поднять.» — concrete pump boom over a foundation (aerial).
export const S2Pump: React.FC = () => <Footage src="b2_13_pump.mp4" scale={[1.05, 1.12]} />;

// 2.14 «В две тысячи восьмом году…» — Burj Dubai under construction, May 2008 (Commons) + Г11 silver plaque «2008».
export const S2Year2008: React.FC = () => (
  <Plate src="img/b/burj_2008_top.jpg" scale={[1.08, 1.16]} pan={[[60, 0], [40, -20]]} credit="Фото: Imre Solt, CC BY-SA 3.0" filter="contrast(1.05) saturate(1.05)">
    <AbsoluteFill style={{ background: "rgba(0,0,0,.18)" }} />
    <SilverPlaque text="2008" x={520} y={480} size={130} start={3} seed="y08" />
  </Plate>
);

// 2.16 «…это мировой рекорд.» — Burj Dubai rising over the city in 2008 (Commons) + Г5 huge words standing in the scene.
export const S2Record: React.FC = () => (
  <Plate src="img/b/burj_2008_aerial.jpg" scale={[1.1, 1.17]} pan={[[0, 30], [0, 0]]} credit="Фото: Aheilner, CC BY-SA 3.0" filter="contrast(1.06) saturate(1.06)">
    <Word3D text="МИРОВОЙ" x={960} y={430} size={150} start={1} revealDur={8} rotX={14} perspective={1500} depth={0.07} extrudeDir={[0.15, 1]}
      shadow={{ dx: 20, dy: 60, blur: 22, opacity: 0.35, scaleY: 0.5 }} />
    <Word3D text="РЕКОРД" x={960} y={600} size={150} start={6} revealDur={8} rotX={14} perspective={1500} depth={0.07} extrudeDir={[0.15, 1]}
      shadow={{ dx: 20, dy: 60, blur: 22, opacity: 0.35, scaleY: 0.5 }} />
  </Plate>
);

// 2.17 «В дубайскую жару…» — low sun over a desert road, heat.
export const S2Heat: React.FC = () => <Footage src="b2_17_heat.mp4" scale={[1.12, 1.2]} filter="saturate(1.15) contrast(1.05)" />;
// 2.18 «…бетон приходилось охлаждать,…» — ice cubes, close.
export const S2Ice: React.FC = () => <Footage src="b2_18_ice.mp4" scale={[1.05, 1.16]} pan={[[0, 0], [40, -20]]} />;
// 2.20 «Странно, но прочность материала…» — tower cranes lifting over a frame under construction.
export const S2Cranes: React.FC = () => <Footage src="b2_20_cranes.mp4" scale={[1.04, 1.1]} />;
// 2.22 «Башня сужается кверху,…» — Burj Khalifa upper part from a drone, tilt up.
export const S2BurjTop: React.FC = () => <Footage src="b2_22_burjtop.mp4" scale={[1.35, 1.42]} pan={[[0, 150], [0, 200]]} easing={ease.inOut} />;
// 2.24 «Многие инженеры считают,…» — people working over drawings (top view).
export const S2Plans: React.FC = () => <Footage src="b2_24_plans.mp4" scale={[1.12, 1.2]} pan={[[0, -40], [0, -60]]} />;
// 2.27 «…не про то, что сталь…» — welding steel, sparks.
export const S2Weld: React.FC = () => <Footage src="b2_27_weld.mp4" scale={[1.15, 1.2]} pan={[[-80, -60], [-100, -70]]} />;
// 2.28 «…сломается.» — worker tying steel reinforcement.
export const S2Worker: React.FC = () => <Footage src="b2_28_rebarwork.mp4" scale={[1.1, 1.16]} />;
// 2.29 «Тимур выходит на смотровую площадку,…» — the view over Dubai from the top.
export const S2Deck: React.FC = () => <Footage src="b2_29_deck.mp4" scale={[1.04, 1.12]} />;
// 2.30 «…и пол едва заметно дрожит.» — a mug on a table by the window; the plate trembles slightly (floor vibration).
export const S2Mug: React.FC = () => <Footage src="b2_30_mug.mp4" scale={[1.28, 1.32]} pan={[[180, -120], [180, -130]]} shake={1.6} />;
// 2.31 «Это ветер.» — clouds racing across the sky (timelapse, 2× speed).
export const S2Wind: React.FC = () => <Footage src="b2_31_clouds.mp4" scale={[1.05, 1.12]} />;
// 2.33 «Дальше будет качать.» — night skyline, lightning lights up the storm; then П2 white flash into chapter 3.
export const S2Storm: React.FC = () => <Footage src="b2_33_storm.mp4" scale={[1.05, 1.12]} filter="brightness(1.25) contrast(1.1)" />;
