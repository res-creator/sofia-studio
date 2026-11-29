import { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { OutlineText } from "../../../lib/OutlineText";
import { TrackedLabel } from "../../../lib/race/TrackedLabel";
import { LabFrame, ScaleBar } from "../../../lib/micro/LabHud";
import { Bokeh, Sperm, SpermSwarm, makeSwarm } from "../../../lib/micro/MicroScene";
import { MicroStage } from "../../../lib/micro/MicroStage";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { C, FONT, MICRO, ease } from "../../../lib/theme";
import { CardRack } from "../../../lib/b2/CardRack";
import { Cells, Egg } from "../../../lib/b2/Egg";
import { SceneWord, SubscribeBug } from "../../../lib/b2/hud";
import { SHOTS, FILM_FROM } from "../timeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
type V3 = [number, number, number];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const norm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const pxPerUnit = (cam: Cam, p: V3) => 1080 / (2 * dist(cam.pos, p) * Math.tan(((cam.fov ?? 35) * Math.PI) / 360));
const orbit = (center: V3, r: number, yawDeg: number, pitchDeg: number): V3 => {
  const y = (yawDeg * Math.PI) / 180, p = (pitchDeg * Math.PI) / 180;
  return [center[0] + r * Math.sin(y) * Math.cos(p), center[1] + r * Math.sin(p), center[2] + r * Math.cos(y) * Math.cos(p)];
};
/** Film time of a local frame of shot `name` (s) — tails, corona and fluid never jump across cuts. */
const T = (name: string, f: number) => (FILM_FROM + from(name) + f) / 30;

// The warm micro world near the egg (fix-forward of the «all teal» cold open: amber key, golden haze, teal only in the deep).
export const WARM_FLUID = { deep: "#071311", fluid: "#28463f", haze: "#c0904e" };
const R = 6; // zona outer radius = 60 µm (egg ≈ 120 µm)
const EGG: V3 = [0, 0, 0];

/** A slow distant stream of cells far behind the egg (blurred back layer) — the world keeps moving while she waits. */
const useFarSwarm = () => useMemo(() => makeSwarm(900, "c3far", { x: [-140, 140], y: 60, z: [-200, -70], heading: [1, 0.05, 0.1], spread: 0.3, speed: [0.3, 0.8] }), []);

const EggStage: React.FC<{ cam: Cam; t: number; overlay?: React.ReactNode; egg?: Partial<React.ComponentProps<typeof Egg>>; front?: React.ReactNode; back?: React.ReactNode;
  focus?: number; backBlur?: number; farSwarm?: number; smear?: number; eggLayer?: "front" | "back" }> = ({
  cam, t, overlay, egg = {}, front, back, focus, backBlur = 6, farSwarm = 0.35, smear = 0, eggLayer = "front",
}) => {
  const far = useFarSwarm();
  const E = <Egg t={t} pos={EGG} r={R} {...egg} />;
  return (
    <MicroStage cam={cam} t={t} palette={WARM_FLUID} caustic={0.7} warm={2.2} backBlur={backBlur} exposure={1.05}
      smear={{ amount: smear, angle: 0.2 }}
      back={<>{farSwarm > 0 && <SpermSwarm swarm={far} t={t} opacity={farSwarm} />}{back}{eggLayer === "back" && E}</>}
      front={<>
        {eggLayer === "front" && E}
        {front}
        <Bokeh t={t} focus={focus ?? dist(cam.pos, EGG)} blur={0.4} n={300} box={[70, 40, 50]} center={[cam.pos[0] * 0.6, cam.pos[1] * 0.6, cam.pos[2] - 22]} size={1.1} amber={0.6} />
      </>}
      overlay={overlay} />
  );
};

// 3.01 card «3 ВСТРЕЧА» → rack focus → «Яйцеклетка не бежит, она ждёт.» Huge egg, camera dollies around it; it does not move.
export const EggWaits: React.FC = () => {
  const f = useCurrentFrame();
  const t = T("eggWaits", f);
  const yaw = interpolate(f, [0, 109], [-34, -12], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: orbit(EGG, 30 - f * 0.02, yaw, 9), target: [-5.2, 0.4, 0], fov: 34 };
  const top = project([-R * 0.62, R * 0.62, R * 0.3], cam);
  const s = pxPerUnit(cam, EGG);
  return (
    <CardRack number="3" title="Встреча" hold={30} out={14}>
      <WorldGrade world="micro" id="c3a" top={<>
        <LabFrame start={46} mag="×200" readouts={["37 °C"]} />
        <ScaleBar x={110} y={930} px={Math.round(5 * s)} label="50 мкм" start={52} />
        <TrackedLabel at={{ x: top.x, y: top.y, s: 1 }} box={[90, 90]} name="ФИНИШ" sub="не бежит · ждёт" side="left" lead={[150, -80]} start={54} size={72} />
      </>}>
        <EggStage cam={cam} t={t} />
      </WorldGrade>
    </CardRack>
  );
};

// ---- 3.04 the gathering: dozens arrive from the left and dig into the corona; on «только один» one gets the ring ----
const N_G = 34;
const WIN = 5; // the winner: fixed target on the camera-facing side
const gatherTarget = (i: number): V3 => {
  if (i === WIN) return mul(norm([-0.92, -0.05, 0.4]), R * 1.1);
  // targets on the camera-facing / left hemisphere of the corona cloud
  const u = random(`gt${i}`) * 1.5 - 0.75, a = Math.PI * (0.55 + random(`ga${i}`) * 0.95);
  const sq = Math.sqrt(1 - u * u);
  return mul([Math.cos(a) * sq, u, Math.sin(a) * sq * -1 + 0.35], R * (1.12 + 0.18 * random(`gr${i}`)));
};
const gatherCell = (i: number, t: number, t0: number) => {
  const tgt = gatherTarget(i), n = norm(tgt);
  const arrive = 0.4 + random(`gar${i}`) * 3.4; // seconds after shot start
  const lt = t - t0;
  const k = Math.min(1, Math.max(0, lt / arrive));
  const e = 1 - Math.pow(1 - k, 2.2);
  const out = norm(add(n, [-1.4, 0.3 * (random(`gy${i}`) - 0.5), 0.6]));
  const startP = add(tgt, mul(out, 26 + 14 * random(`gd${i}`)));
  const jit = k >= 1 ? 0.12 * Math.sin(lt * 7 + i) : 0;
  const p = add(lerp3(startP, tgt, e), mul(n, jit));
  return { p, d: mul(n, -1) as V3 };
};
export const Gathering: React.FC = () => {
  const f = useCurrentFrame();
  const t = T("gathering", f), t0 = T("gathering", 0);
  const cam: Cam = { pos: orbit([0, 0, 0], 21 - f * 0.02, interpolate(f, [0, 162], [-50, -40], clamp), 5), target: [-7.5, 0.2, 0], fov: 34 };
  const win = gatherCell(WIN, t, t0).p;
  const wp = project(win, cam);
  const ring = interpolate(f, [100, 112], [0, 1], { ...clamp, easing: ease.back });
  const dim = interpolate(f, [100, 118], [0, 0.6], clamp);
  return (
    <WorldGrade world="micro" id="c3d" top={<>
      <LabFrame start={-20} mag="×200" readouts={["37 °C"]} />
      <SceneWord text="ДЕСЯТКИ" x={110} y={300} size={150} start={44} out={96} sub="бегунов вокруг неё" />
      {ring > 0 && <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", filter: "drop-shadow(0 0 8px rgba(215,224,18,.7))" }}>
        <circle cx={wp.x} cy={wp.y} r={70 * (1.6 - 0.6 * ring)} fill="none" stroke={C.lime} strokeWidth={6} opacity={ring} />
      </svg>}
      {f > 100 && <TrackedLabel at={{ x: wp.x, y: wp.y, s: 1 }} box={[150, 150]} name="ВНУТРЬ" chip="1" side="left" lead={[120, -110]} start={106} size={70} />}
    </>}>
      <EggStage cam={cam} t={t} front={<Cells n={N_G} t={t} seed="ga" cell={(i) => ({ ...gatherCell(i, t, t0), fade: i === WIN ? 1 : 1 - dim, hi: i === WIN ? ring * 0.8 : 0 })} />} />
    </WorldGrade>
  );
};

// ---- 3.05 «Головка победителя сливается с клеткой,» — the finish tape lies ON the membrane; the winner breaks it and fuses ----
const N_TAPE: V3 = norm([-0.78, 0.32, 0.55]); // impact normal (shared with 3.06 ripple)
const TAPE_HIT = 42; // local frame of contact (≈ «сливается»)
const tapeTex = (() => {
  let tex: THREE.CanvasTexture | null = null;
  return () => {
    if (tex) return tex;
    const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 64; const g = cv.getContext("2d")!;
    g.fillStyle = "#D7E012"; g.fillRect(0, 0, 1024, 64);
    g.fillStyle = "#121410"; g.font = "900 44px Montserrat"; g.textBaseline = "middle";
    for (let x = 10; x < 1024; x += 256) g.fillText("ФИНИШ", x, 34);
    tex = new THREE.CanvasTexture(cv); tex.wrapS = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace; tex.repeat.set(0.55, 1);
    return tex;
  };
})();
/** Finish tape = a printed ribbon lying ON the zona along the great circle through the impact point; at contact it snaps
 *  at the hit and both halves recoil with a damped flutter (and lift off the surface a little). */
const tapeFrame = () => {
  const n = new THREE.Vector3(...N_TAPE);
  const axis = new THREE.Vector3(0, 1, 0).cross(n).normalize(); // across the tape = the cell's approach direction
  const tang = new THREE.Vector3().crossVectors(n, axis).normalize(); // along the tape
  return { n, axis, tang };
};
const Tape: React.FC<{ f: number }> = ({ f }) => {
  const geos = useMemo(() => {
    const { n, axis, tang } = tapeFrame();
    const snap = f >= TAPE_HIT, ft = Math.max(0, f - TAPE_HIT);
    const gap = snap ? 0.01 + 0.13 * (1 - Math.exp(-ft / 4)) : 0;
    const press = !snap ? interpolate(f, [TAPE_HIT - 8, TAPE_HIT], [0, 1], clamp) : 0;
    const W = 0.42, SEG = 90;
    const mk = (s0: number, s1: number, side: number) => {
      const P: number[] = [], UV: number[] = [], I: number[] = [];
      for (let i = 0; i <= SEG; i++) {
        const a = s0 + (s1 - s0) * (i / SEG);
        const v = n.clone().multiplyScalar(Math.cos(a)).add(tang.clone().multiplyScalar(Math.sin(a)));
        const end = snap ? Math.exp(-Math.abs(a - side * gap) * 6) : 0;           // near the torn end
        const lift = end * (0.25 * Math.exp(-ft / 10) + 0.05) + 0.02;
        const fl = snap ? Math.sin(a * 26 - ft * 1.6) * 0.12 * end * Math.exp(-ft / 16) : 0;
        const bow = press * Math.exp(-Math.pow(a / 0.18, 2)) * 0.18;           // tape stretches in front of the head
        const c = v.clone().multiplyScalar(R + lift).add(axis.clone().multiplyScalar(bow));
        const tw = axis.clone().applyAxisAngle(v, fl * 4);
        for (const sgn of [-1, 1]) { const q = c.clone().add(tw.clone().multiplyScalar((sgn * W) / 2)).add(n.clone().multiplyScalar(fl * sgn * 0.3)); P.push(q.x, q.y, q.z); UV.push((a * R) / 2.2, sgn < 0 ? 1 : 0); }
        if (i < SEG) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I);
      g.computeVertexNormals(); return g;
    };
    return snap ? [mk(-0.9, -gap, -1), mk(gap, 0.9, 1)] : [mk(-0.9, 0.9, 0)];
  }, [f]);
  useLayoutEffect(() => () => geos.forEach((g) => g.dispose()), [geos]);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: tapeTex(), toneMapped: false, side: THREE.DoubleSide, transparent: true, opacity: 0.96 }), []);
  return <>{geos.map((g, i) => <mesh key={i} geometry={g} material={mat} renderOrder={6} />)}</>;
};
export const TapeShot: React.FC = () => {
  const f = useCurrentFrame();
  const t = T("tape", f);
  const { n, axis, tang } = tapeFrame();
  const N: V3 = [n.x, n.y, n.z], AX: V3 = [axis.x, axis.y, axis.z], TG: V3 = [tang.x, tang.y, tang.z];
  const hit = mul(N, R);
  const k = interpolate(f, [0, TAPE_HIT], [0, 1], { ...clamp, easing: ease.out });
  const sink = interpolate(f, [TAPE_HIT, 81], [0, 0.6], { ...clamp, easing: ease.inOut });
  // the head skims in across the surface (along +axis) and dives through the tape into the shell
  const head = add(add(hit, mul(AX, -8.5 * (1 - k))), mul(N, 0.28 + 1.4 * (1 - k)));
  const winner = add(head, mul(N, -sink));
  const dir = norm(add(mul(AX, 1 - 0.55 * k), mul(N, -0.35 - 0.6 * k)));
  const cam: Cam = { pos: add(add(add(hit, mul(N, 3.1)), mul(TG, -3.4 + f * 0.006)), mul(AX, -1.6)), target: add(add(hit, mul(AX, -0.4)), mul(TG, 0.6)), fov: 38 };
  const flash = f >= TAPE_HIT ? Math.exp(-(f - TAPE_HIT) / 6) : 0;
  const hp = project(hit, cam);
  return (
    <WorldGrade world="micro" id="c3e" top={<>
      <LabFrame start={-20} mag="×1000" readouts={["37 °C"]} />
      {flash > 0.02 && <AbsoluteFill style={{ background: `radial-gradient(circle 420px at ${hp.x}px ${hp.y}px, rgba(255,240,200,${0.45 * flash}) 0%, rgba(255,200,120,0) 100%)`, mixBlendMode: "screen" }} />}
    </>}>
      <EggStage cam={cam} t={t} focus={dist(cam.pos, hit)} egg={{ ripDir: N_TAPE, ripT: f >= TAPE_HIT ? (f - TAPE_HIT) / 30 : -1, glow: 1 + 1.5 * flash, corona: 0.35 }}
        front={<>
          <Tape f={f} />
          <Cells n={1} t={t} seed="win" opacity={1 - 0.4 * sink} cell={() => ({ p: winner, d: dir, hi: 0.25 })} />
        </>} farSwarm={0.2} backBlur={8} />
    </WorldGrade>
  );
};

// ---- 3.06 «оболочка тут же меняется, и остальные опаздывают.» — ripple sweeps the shell, it hardens; late cells bounce off ----
const N_LATE = 9;
const lateCell = (i: number, lt: number) => {
  const u = (random(`lu${i}`) - 0.5) * 1.2, a = Math.PI * (0.62 + random(`la${i}`) * 0.75), sq = Math.sqrt(1 - u * u);
  const n = norm([Math.cos(a) * sq, u, -Math.sin(a) * sq + 0.5]);
  const hitAt = 1.4 + random(`lh${i}`) * 1.3; // s
  const surf = R * 1.06;
  let d: number, dir: V3 = mul(n, -1);
  if (lt < hitAt) d = surf + (hitAt - lt) * 5.5;
  else { const b = lt - hitAt; d = surf + 2.2 * (1 - Math.exp(-b * 2.5)) + 0.25 * Math.sin(b * 9) * Math.exp(-b * 3); dir = norm(add(mul(n, -1), [Math.sin(b * 2 + i) * 0.4, 0.3, 0])); }
  return { p: mul(n, d), d: dir, hitAt };
};
export const ShellCloses: React.FC = () => {
  const f = useCurrentFrame();
  const t = T("shellCloses", f);
  const lt = f / 30;
  const cam: Cam = { pos: orbit(EGG, 27, interpolate(f, [0, 106], [-62, -50], clamp), 12), target: [-3.5, 0.5, 0], fov: 34 };
  const hard = interpolate(f, [4, 46], [0, 1], { ...clamp, easing: ease.inOut });
  const lab = project(mul(norm([-0.55, 0.62, 0.55]), R * 1.05), cam);
  const winnerIn = add(mul(N_TAPE, R * 0.9), [0, 0, 0]);
  return (
    <WorldGrade world="micro" id="c3f" top={<>
      <LabFrame start={-20} mag="×200" readouts={["37 °C"]} />
      <TrackedLabel at={{ x: lab.x, y: lab.y, s: 1 }} box={[80, 80]} name="ВХОД ЗАКРЫТ" sub="остальные — опоздали" color={C.crimsonBright} side="left" lead={[140, -90]} start={16} size={66} />
    </>}>
      <EggStage cam={cam} t={t} egg={{ ripDir: N_TAPE, ripT: (f + 39) / 30, hard, glow: 1.4 }}
        front={<>
          <Cells n={N_LATE} t={t} seed="late" cell={(i) => { const c = lateCell(i, lt); return { p: c.p, d: c.d, fade: 0.9 }; }} />
          <Sperm t={t} pos={winnerIn} dir={mul(N_TAPE, -1)} roll={0.2} freq={1.5} opacity={0.35} />
        </>} />
    </WorldGrade>
  );
};

// ---- 3.09 «Подпишитесь, если вам тоже было его жалко:» — Гоша alone outside the closed egg; the subscribe bug ----
export const Subscribe: React.FC = () => {
  const f = useCurrentFrame();
  const t = T("subscribe", f);
  const G: V3 = [-13, -1.2, 8];
  const gp: V3 = add(G, [-f * 0.012, Math.sin(f / 20) * 0.08, 0]);
  const toEgg = norm(mul(G, -1)), perp = norm([-toEgg[2], 0, toEgg[0]]);
  const cam: Cam = { pos: add(add(add(G, mul(toEgg, -2.2)), mul(perp, -3.6 - f * 0.004)), [0, 0.9, 0]), target: add(add(G, mul(toEgg, 0.9)), [0, 0.3, 0]), fov: 34 };
  const hp = project(add(gp, [0.05, 0, 0]), cam), s = pxPerUnit(cam, gp);
  const tilt = interpolate(f, [8, 30], [0, -6], { ...clamp, easing: ease.out });
  return (
    <WorldGrade world="micro" id="c3i" top={<>
      <SubscribeBug start={6} press={44} y={84} x={96} sub="если вам тоже было его жалко" />
      <div style={{ position: "absolute", inset: 0, transform: `rotate(${tilt}deg)`, transformOrigin: `${hp.x}px ${hp.y}px` }}>
        <TrackedLabel at={{ x: hp.x, y: hp.y, s: 1 }} box={[0.7 * s, 0.45 * s]} name="ГОША" chip="2" sub="пришёл вторым" side="left" lead={[90, -120]} start={-20} size={72} />
      </div>
    </>}>
      <EggStage cam={cam} t={t} egg={{ hard: 1, glow: 1.3 }} eggLayer="back" backBlur={9} focus={dist(cam.pos, gp)}
        front={<Cells n={1} t={t * 0.45} seed="gosha" cell={() => ({ p: gp, d: [-1, 0.04, -0.15], hi: 0.1 })} />} />
    </WorldGrade>
  );
};
