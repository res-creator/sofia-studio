import { interpolate, random, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { TrackedLabel } from "../../../lib/race/TrackedLabel";
import { LabFrame } from "../../../lib/micro/LabHud";
import { Bokeh } from "../../../lib/micro/MicroScene";
import { MicroStage } from "../../../lib/micro/MicroStage";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { C, FONT, MICRO, ease } from "../../../lib/theme";
import { Cells, Egg } from "../../../lib/b2/Egg";
import { Tube } from "../../../lib/b2/Tube";
import { SceneWord, Struck } from "../../../lib/b2/hud";
import { SHOTS, FILM_FROM } from "../timeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
type V3 = [number, number, number];
const T = (name: string, f: number) => (FILM_FROM + from(name) + f) / 30;
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const pxPerUnit = (cam: Cam, p: V3) => 1080 / (2 * dist(cam.pos, p) * Math.tan(((cam.fov ?? 35) * Math.PI) / 360));
const TUBE_FLUID = { deep: "#0a1513", fluid: "#2a3b34", haze: "#9a7650" };

// Гоша rests on the floor of the tube (the tube runs along +x; floor = −y). Others rest along the walls.
const G: V3 = [0, -6.9, 0.6];
const rest = (i: number): { p: V3; d: V3 } => {
  const a = -Math.PI / 2 + (random(`ra${i}`) - 0.5) * 2.6, x = -30 + random(`rx${i}`) * 70, r = 7.0 - random(`rr${i}`) * 0.6;
  return { p: [x, Math.sin(a) * r, Math.cos(a) * r], d: [1, 0.15 * (random(`rd${i}`) - 0.5), 0.3 * (random(`rz${i}`) - 0.5)] };
};
/** Waiting clock (time-lapse): hh:mm run fast, like a lab camera timestamp. */
const WaitClock: React.FC<{ hours: number; label?: string }> = ({ hours, label = "ОЖИДАНИЕ" }) => {
  const h = Math.floor(hours), m = Math.floor((hours % 1) * 60);
  return (
    <div style={{ position: "absolute", left: 110, top: 96, fontFamily: FONT.head, color: MICRO.hud, filter: "drop-shadow(0 2px 8px rgba(0,0,0,.8))" }}>
      <div style={{ fontWeight: 800, fontSize: 42, letterSpacing: 3, color: MICRO.hudDim }}>{label} · УСКОРЕННО</div>
      <div style={{ fontWeight: 900, fontSize: 124, lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>{String(h).padStart(2, "0")}:{String(m).padStart(2, "0")}<span style={{ fontSize: 60 }}> ч</span></div>
    </div>
  );
};
const TubeStage: React.FC<{ cam: Cam; t: number; sweep: number; warm?: number; egg?: number; front?: React.ReactNode; overlay?: React.ReactNode; focus?: number }> = ({
  cam, t, sweep, warm = 0, egg = 0, front, overlay, focus,
}) => (
  <MicroStage cam={cam} t={t} palette={TUBE_FLUID} caustic={0.4} warm={1.6} backBlur={5} exposure={1.05}
    back={<>
      <Tube t={t} sweep={sweep} warm={warm} />
      <Cells n={14} t={t * 0.35} seed="rest" cell={(i) => ({ ...rest(i), fade: 0.8 })} />
      {egg > 0 && <Egg t={t} pos={[54 - 30 * egg, -1.2, 0]} r={6} glow={1.5} corona={0.8} />}
    </>}
    front={<>
      {front}
      <Bokeh t={t} focus={focus ?? dist(cam.pos, G)} blur={0.45} n={260} box={[50, 16, 16]} center={[cam.pos[0] + 10, -2, 0]} size={1.0} amber={0.6} />
    </>}
    overlay={overlay} />
);

// 4.07 «Он ждёт в трубе, и ждёт долго:» — the tube as a waiting hall; light sweeps by in time-lapse, the clock runs.
export const TubeWait: React.FC = () => {
  const f = useCurrentFrame();
  const t = T("tubeWait", f);
  const cam: Cam = { pos: lerp3([-9, -3.2, 4.2], [-7.6, -3.6, 3.6], f / 76), target: [3, -6.4, 0.2], fov: 36 };
  const gp = project(G, cam), s = pxPerUnit(cam, G);
  return (
    <WorldGrade world="micro" id="c4g" top={<>
      <LabFrame start={-20} mag="×400" readouts={["37 °C"]} />
      <WaitClock hours={2 + f * 0.24} />
      <TrackedLabel at={{ x: gp.x, y: gp.y, s: 1 }} box={[0.8 * s, 0.5 * s]} name="ГОША" chip="№ 1" sub="ждёт" side="right" lead={[120, -110]} start={-20} size={70} />
    </>}>
      <TubeStage cam={cam} t={t} sweep={f * 0.03} front={<Cells n={1} t={t * 0.3} seed="g1" cell={() => ({ p: G, d: [1, 0.04, 0.05], hi: 0.15 })} />} />
    </WorldGrade>
  );
};

// 4.08 «бегунам здесь нужна не скорость, а терпение.» — close on Гоша conserving energy; СКОРОСТЬ struck, ТЕРПЕНИЕ lands.
export const Patience: React.FC = () => {
  const f = useCurrentFrame();
  const t = T("patience", f);
  const cam: Cam = { pos: lerp3([1.4, -5.6, 3.4], [1.1, -5.8, 2.9], f / 107), target: [-0.3, -6.85, 0.5], fov: 34 };
  return (
    <WorldGrade world="micro" id="c4h" top={<>
      <LabFrame start={-20} mag="×1000" readouts={["37 °C"]} />
      <WaitClock hours={20 + f * 0.24} />
      <Struck text="СКОРОСТЬ" x={110} y={700} size={110} start={34} strike={9} />
      <SceneWord text={<span style={{ color: C.lime }}>ТЕРПЕНИЕ</span>} x={110} y={860} size={150} start={74} />
    </>}>
      <TubeStage cam={cam} t={t} sweep={(f + 76) * 0.03} focus={dist(cam.pos, G)} front={<Cells n={1} t={t * 0.3} seed="g1" cell={() => ({ p: G, d: [1, 0.04, 0.05], hi: 0.15 })} />} />
    </WorldGrade>
  );
};

// 4.09 «Яйцеклетка появляется, и приз достаётся тому, кто не ушёл раньше времени.» — amber light floods the tube, the egg
// glides in; the one who stayed turns to it and gets the ring.
export const EggArrives: React.FC = () => {
  const f = useCurrentFrame();
  const t = T("eggArrives", f);
  const egg = interpolate(f, [0, 90], [0, 1], { ...clamp, easing: ease.inOut });
  const k = interpolate(f, [0, 159], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([-10, -2.6, 6.5], [-13, -1.5, 8.5], k), target: lerp3([4, -5, 0], [12, -3.6, 0], k), fov: 38 };
  const turn = interpolate(f, [40, 80], [0, 1], { ...clamp, easing: ease.inOut });
  const gp: V3 = [G[0] + 1.2 * turn, G[1] + 0.9 * turn, G[2]];
  const p = project(gp, cam);
  const ring = interpolate(f, [66, 78], [0, 1], { ...clamp, easing: ease.back });
  return (
    <WorldGrade world="micro" id="c4i" top={<>
      <LabFrame start={-20} mag="×200" readouts={["37 °C"]} />
      {ring > 0 && <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", filter: "drop-shadow(0 0 8px rgba(215,224,18,.7))" }}>
        <circle cx={p.x} cy={p.y} r={90 * (1.6 - 0.6 * ring)} fill="none" stroke={C.lime} strokeWidth={6} opacity={ring} />
      </svg>}
      {f > 66 && <TrackedLabel at={{ x: p.x, y: p.y, s: 1 }} box={[110, 110]} name="ГОША" chip="ПРИЗ" sub="не ушёл раньше времени" side="left" lead={[90, -150]} start={70} size={74} />}
    </>}>
      <TubeStage cam={cam} t={t} sweep={2.4} warm={egg * 1.1} egg={egg}
        front={<Cells n={1} t={t * (0.3 + 0.7 * turn)} seed="g1" cell={() => ({ p: gp, d: [1, 0.35 * turn, 0.05], hi: 0.15 + 0.6 * ring })} />} />
    </WorldGrade>
  );
};
