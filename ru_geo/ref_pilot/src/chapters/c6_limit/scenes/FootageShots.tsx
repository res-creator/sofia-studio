import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage, Plate } from "../../../lib/Footage";
import { Word3D } from "../../../lib/Word3D";
import { OutlineGlyphs } from "../../../lib/Type";
import { C, ease } from "../../../lib/theme";
import { TagPill } from "../../../lib/d/overlays";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 6.01 «Космический лифт…» — NASA concept art (Pat Rawlings, 2000, PD). Square plate: slow tilt down the tether + push (2.5D feel).
export const S601NasaArt: React.FC = () => {
  const f = useCurrentFrame();
  const r = interpolate(f, [0, 67], [-0.6, 0.4], clamp);
  return <Plate src="img/d6/nasa_space_elev.jpg" scale={[1.08, 1.2]} pan={[[0, 160], [-40, 60]]} filter={`contrast(1.06) saturate(1.08) rotate(${r}deg)`} credit="Иллюстрация: NASA / Pat Rawlings" />;
};

// 6.16 «…в лаборатории…» — hand at a microscope.
export const S616Lab: React.FC = () => <Footage src="c6_lab.mp4" scale={[1.04, 1.08]} />;

// 6.17 «…они очень прочные.» — CSIRO photo: carbon nanotubes drawn into a yarn, push 5%.
export const S617Yarn: React.FC = () => (
  <Plate src="img/d6/nanotube_yarn.jpg" scale={[1.04, 1.12]} pan={[[40, 0], [80, 10]]} filter="contrast(1.12)" credit="Фото: CSIRO, CC BY 3.0">
    <TagPill text="углеродные нанотрубки" x={150} y={900} start={6} size={40} />
  </Plate>
);

// 6.20 «Выходит, космический лифт ждёт не инженеров,…» — engineers' hands over a site plan (the engineers are ready).
export const S620Plans: React.FC = () => <Footage src="c6_plan.mp4" scale={[1.02, 1.08]} />;

// 6.22 «…которого, возможно, ещё нет.» — sunrise over the Pacific from the ISS (NASA, PD), static with a slow push.
export const S622Dawn: React.FC = () => <Plate src="img/d6/iss_sunrise.jpg" scale={[1.0, 1.05]} pan={[[0, 0], [0, -10]]} credit="Фото: NASA" />;

// 6.23 «Хватает и других хлопот.» — Р4 reaction: tired man rubs his eyes under the glasses.
export const S623Tired: React.FC = () => <Footage src="c6_tired.mp4" scale={[1.0, 1.04]} />;

// 6.25 «…а космический мусор,…» — impact pit of a debris particle on a Shuttle window (NASA STS-80, PD), push in to the crater.
export const S625DebrisPhoto: React.FC = () => (
  <Plate src="img/d6/debris_window.jpg" scale={[1.15, 1.5]} pan={[[60, 40], [210, 110]]} filter="contrast(1.1) saturate(1.05)" credit="Фото: NASA (окно шаттла, STS-80)">
    <TagPill text="след удара мусора" x={1080} y={760} start={10} size={36} />
  </Plate>
);

// 6.28 «…сначала нужна нить,…» — macro of glinting silk threads.
export const S628Thread: React.FC = () => <Footage src="c6_thread.mp4" scale={[1.05, 1.1]} />;

// 6.31 «Вес мы умеем держать:…» — Burj Khalifa base from a drone.
export const S631BurjBase: React.FC = () => <Footage src="c6_burjbase.mp4" scale={[1.02, 1.06]} />;

// 6.33 «Ветер умеем гасить:…» — Taipei 101 tuned mass damper from above (photo, slight rotate + push = 2.5D).
export const S633DamperPhoto: React.FC = () => {
  const f = useCurrentFrame();
  return <Plate src="img/d6/damper_above.jpg" scale={[1.06, 1.14]} pan={[[0, 20], [0, -10]]} filter={`rotate(${interpolate(f, [0, 49], [1.2, -0.4])}deg) contrast(1.05)`} credit="Фото: eugene_o, CC BY 2.0" />;
};

// 6.35 «А трос пока тяжелее, чем хочется,…» — steel wire rope wound on a drum, slow push.
export const S635RopeDrum: React.FC = () => <Plate src="img/d6/wire_rope_drum.jpg" scale={[1.05, 1.13]} pan={[[0, 0], [-30, 0]]} filter="contrast(1.08)" />;

// 6.39 «Предел один: трос.» — shaft looking up (as 0.05) + Г5 huge extruded word «ТРОС» on the shaft wall.
export const S639ShaftWord: React.FC = () => (
  <Footage src="c6_shaft.mp4" scale={[1.08, 1.15]} pan={[[0, 30], [0, -20]]} credit="Видео: Sebastian Wallroth, CC BY 3.0">
    <Word3D text="ТРОС" x={1000} y={560} size={250} start={10} revealDur={10} rotY={34} rotZ={-3} perspective={1100}
      depth={0.08} extrudeDir={[-1, 0.35]} shadow={{ dx: -30, dy: 30, blur: 18, opacity: 0.6 }} />
  </Footage>
);

// 6.41 «…фундамент льют глубже,…» — pump pouring a foundation slab (drone).
export const S641Pour: React.FC = () => <Footage src="c6_pour.mp4" scale={[1.03, 1.1]} />;

// 6.43 «Углеродный трос заявлен, но не проверен.» — carbon-fibre weave + pills Л «заявлен», М «не проверен».
export const S643Carbon: React.FC = () => (
  <Plate src="img/d6/carbon_weave.jpg" scale={[1.06, 1.16]} pan={[[-40, 0], [40, -10]]} filter="contrast(1.06)" credit="Фото: Christine Twigg, CC BY-SA 4.0">
    <TagPill text="заявлен" x={300} y={360} start={12} size={56} bg={C.lime} />
    <TagPill text="не проверен" x={300} y={500} start={56} size={56} bg={C.crimson} fg="#fff" />
  </Plate>
);

// 6.47 «Тимур доезжает до верха.» — POV: lift doors open onto the sky over Dubai (doors clip keyed over a rooftop view).
export const S647DoorsTop: React.FC = () => <Footage src="c6_doors_top.mp4" scale={[1.02, 1.07]} shake={1.2} />;

// 6.48 «Верёвка выдержала,…» — shaft POV slows down and stops (speed ramp baked in prep).
export const S648ShaftStop: React.FC = () => <Footage src="c6_shaft_stop.mp4" scale={[1.08, 1.1]} credit="Видео: Sebastian Wallroth, CC BY 3.0" />;

// 6.53 «А как думаете, нужна ли вообще башня…» — drone over a lit skyscraper top at dusk.
export const S653Empire: React.FC = () => <Footage src="c6_empire.mp4" scale={[1.0, 1.06]} />;

// 6.53b «…выше километра?» — Burj Khalifa over the night city; a dashed ghost extension above the spire + outline «?».
export const S653bBurjNight: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [4, 22], [0, 1], { ...clamp, easing: ease.out });
  return (
    <Footage src="c6_burjnight.mp4" scale={[1.12, 1.18]} pan={[[0, 120], [0, 140]]}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d={`M946 345 V${345 - 300 * g}`} stroke="#fff" strokeWidth={5} strokeDasharray="14 12" opacity={0.85} style={{ filter: "drop-shadow(0 0 6px rgba(255,255,255,.6))" }} />
      </svg>
      {f >= 18 && <OutlineGlyphs text="?" size={160} x={1050} y={110} start={18} />}
    </Footage>
  );
};

// 6.54 «Может, лучше строить вширь, а не вверх?» — drone over endless low-rise suburbs.
export const S654Suburbs: React.FC = () => <Footage src="c6_suburbs.mp4" scale={[1.02, 1.06]} />;

void AbsoluteFill;
