import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Footage, Plate } from "../../../lib/Footage";
import { Word3D } from "../../../lib/Word3D";
import { PinLabel } from "../../../lib/Type";
import { ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 0.02 «…не бетон…» — wet concrete pours from a wheelbarrow, static, tiny push.
export const S02Concrete: React.FC = () => <Footage src="c02_concrete.mp4" scale={[1.1, 1.14]} pan={[[60, 40], [60, 30]]} />;

// 0.03 «…и не люди.» — crowd of office workers (long-exposure timelapse look).
export const S03Crowd: React.FC = () => <Footage src="c03_crowd.mp4" scale={[1.0, 1.04]} />;

// 0.04 «Это верёвка, на которой висит лифт.» — hoist ropes on top of a lift car (photo, the only sharp real image of
// lift ropes we have; one photo plate with push-in + slight rotation, never two in a row).
export const S04Hoist: React.FC = () => {
  const f = useCurrentFrame();
  const rot = interpolate(f, [0, 39], [-1.2, 0.6], clamp);
  return (
    <Plate src="img/hoist_ropes.jpg" scale={[1.22, 1.32]} pan={[[120, 40], [170, 70]]} filter={`contrast(1.08) saturate(1.05) rotate(${rot}deg)`}
      credit="Фото: Harrihealey02, CC BY-SA 3.0" />
  );
};

// 0.05 shaft looking up + Г5 big extruded word «ВЕРЁВКА» lying on the shaft wall in perspective, moving with the camera.
export const S05ShaftWord: React.FC = () => (
  <Footage src="c05_shaft.mp4" scale={[1.07, 1.13]} pan={[[0, 30], [0, -20]]} credit="Видео: Sebastian Wallroth, CC BY 3.0">
    <Word3D text="ВЕРЁВКА" x={1090} y={600} size={205} start={3} revealDur={12} rotX={0} rotY={38} rotZ={-4} perspective={1100}
      depth={0.08} extrudeDir={[-1, 0.35]} shadow={{ dx: -30, dy: 30, blur: 18, opacity: 0.6 }} />
  </Footage>
);

// 0.06 «И чем выше башня,…» — Burj Khalifa from below, camera tilting/moving.
export const S06BurjUp: React.FC = () => <Footage src="c06_burj_up.mp4" scale={[1.07, 1.12]} pan={[[0, 30], [0, -10]]} />;

// 0.10 «…и вдруг…» — capsule glass lifts in a hotel atrium.
export const S10GlassLift: React.FC = () => <Footage src="c10_atrium.mp4" scale={[1.02, 1.1]} />;

// 0.14 title over Burj + clouds: two lines of 3D words behind the tower, the spire occludes letters.
const TOWER = "polygon(971px 60px, 978px 60px, 983px 170px, 992px 280px, 1001px 380px, 1009px 480px, 1013px 575px, 1024px 615px, 1027px 760px, 1031px 880px, 908px 880px, 916px 770px, 925px 655px, 933px 570px, 941px 480px, 949px 380px, 957px 280px, 964px 170px)";
export const S14Title: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Footage src="c14_clouds.mp4" scale={[1.13, 1.2]} pan={[[-90, 40], [-110, 10]]} easing={ease.out}>
      {/* words split around the tower so the spire covers only the inner letter edges (title must stay readable) */}
      <Word3D text="КАК" x={972} y={392} size={160} start={4} revealDur={4} rotX={10} perspective={1600} depth={0.06} anchor="right"
        extrudeDir={[0.0, 1]} shadow={{ dx: 0, dy: 40, blur: 22, opacity: 0.22, scaleY: 0.6 }} />
      <Word3D text="ВЫСОКО" x={1004} y={392} size={160} start={8} revealDur={9} rotX={10} perspective={1600} depth={0.06} anchor="left"
        extrudeDir={[0.0, 1]} shadow={{ dx: 0, dy: 40, blur: 22, opacity: 0.22, scaleY: 0.6 }} />
      <Word3D text="МОЖНО" x={948} y={560} size={106} start={14} revealDur={6} rotX={10} perspective={1600} depth={0.06} anchor="right"
        extrudeDir={[0.0, 1]} shadow={{ dx: 0, dy: 32, blur: 18, opacity: 0.22, scaleY: 0.6 }} />
      <Word3D text="ПОСТРОИТЬ?" x={1020} y={560} size={106} start={19} revealDur={10} rotX={10} perspective={1600} depth={0.06} anchor="left"
        extrudeDir={[0.0, 1]} shadow={{ dx: 0, dy: 32, blur: 18, opacity: 0.22, scaleY: 0.6 }} />
      {/* plate cut-out in front of the words: the tower */}
      <AbsoluteFill style={{ clipPath: TOWER }}>
        <OffthreadVideo src={staticFile("footage/c14_clouds.mp4")} muted style={{ width: 1920, height: 1080 }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: interpolate(f, [0, 4], [0, 0], clamp) }} />
    </Footage>
  );
};

// 0.15 «Самая высокая стоит в Дубае,…» — Burj Khalifa at sunset + map-style label «Дубай».
export const S15Dubai: React.FC = () => (
  <Footage src="c15_sunset.mp4" scale={[1.2, 1.26]} pan={[[160, 40], [150, 20]]}>
    <PinLabel text="Дубай" x={905} y={520} start={26} size={46} />
  </Footage>
);

// 0.19 tower crane on top of a skyscraper under construction, city below.
export const S19Crane: React.FC = () => <Footage src="c19_crane.mp4" scale={[1.02, 1.08]} />;
