import { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Eyepiece } from "../../../lib/Eyepiece";
import { Footage } from "../../../lib/Footage";
import { WorldGrade } from "../../../lib/Grade";
import { OutlineText } from "../../../lib/OutlineText";
import { HudBug, HudStat } from "../../../lib/race/Hud";
import { TrackedLabel } from "../../../lib/race/TrackedLabel";
import { LabFrame, ScaleBar, StatusCard } from "../../../lib/micro/LabHud";
import { Bokeh, Sperm, SpermSwarm, makeSwarm, swarmPos } from "../../../lib/micro/MicroScene";
import { MicroStage } from "../../../lib/micro/MicroStage";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { C, FONT, MICRO, ease } from "../../../lib/theme";
import { SHOTS } from "../timeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
type V3 = [number, number, number];
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const pxPerUnit = (cam: Cam, p: V3) => 1080 / (2 * dist(cam.pos, p) * Math.tan(((cam.fov ?? 35) * Math.PI) / 360));

// ---------- one continuous micro world for shots 0.09–0.11 and 0.16 (swarm time = film time) ----------
const HERO: V3 = [0, 0, 0];
const HERO_DIR: V3 = [1, 0.06, 0.12];
const useWorld = () => useMemo(() => {
  const near = makeSwarm(2600, "c0n", { x: [-70, 70], y: 32, z: [-90, 10], heading: HERO_DIR, spread: 0.22, speed: [-0.45, 0.6] });
  const far = makeSwarm(2600, "c0f", { x: [-160, 160], y: 80, z: [-260, -90], heading: HERO_DIR, spread: 0.22, speed: [-0.4, 0.5] });
  // «единицы»: 6 cells that will reach the finish (in front of the hero, spread out), chosen deterministically
  const chosen: number[] = [];
  for (let i = 0; i < near.n && chosen.length < 6; i++) {
    const p = swarmPos(near, i, 26);
    if (p[2] > -30 && p[2] < -4 && Math.abs(p[1]) < 10 && Math.abs(p[0]) < 26 && chosen.every((j) => dist(swarmPos(near, j, 26), p) > 9)) chosen.push(i);
  }
  return { near, far, chosen };
}, []);
const nearHero = (sw: ReturnType<typeof makeSwarm>, i: number, t: number) => dist(swarmPos(sw, i, t), HERO) < 4.5;

/** The world rendered with a camera; `thin` 0..1 fades everyone except the chosen few; overlays get the same cam. */
const World: React.FC<{ cam: Cam; t: number; thin?: number; overlay?: React.ReactNode; smear?: number; heroHi?: number; focus?: number }> = ({ cam, t, thin = 0, overlay, smear = 0, heroHi = 0.15, focus }) => {
  const W = useWorld();
  const fd = focus ?? dist(cam.pos, HERO);
  const isChosen = (i: number) => W.chosen.includes(i);
  return (
    <MicroStage cam={cam} t={t} smear={{ amount: smear, angle: Math.atan2(cam.pos[1], cam.pos[0]) + 0.7 }} backBlur={4}
      back={<SpermSwarm swarm={W.far} t={t} opacity={0.55 * (1 - 0.85 * thin)} />}
      front={<>
        <SpermSwarm swarm={W.near} t={t} only={(i) => !nearHero(W.near, i, t)} fade={(i) => (isChosen(i) ? 1 : 1 - 0.72 * thin)} hi={(i) => (isChosen(i) ? thin : 0)} />
        <Sperm t={t} pos={HERO} dir={HERO_DIR} roll={0.4} hi={heroHi} />
        <Bokeh t={t} focus={fd} blur={0.5} n={420} box={[60, 30, 50]} center={[cam.pos[0] * 0.8, cam.pos[1] * 0.8, cam.pos[2] - 18]} size={1.2} />
      </>}
      overlay={overlay} />
  );
};

/** Lime rings around the chosen few (projected each frame). */
const Rings: React.FC<{ cam: Cam; t: number; k: number; hero?: boolean }> = ({ cam, t, k, hero = true }) => {
  const W = useWorld();
  const pts = W.chosen.map((i) => swarmPos(W.near, i, t));
  if (hero) pts.push(HERO);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", filter: "drop-shadow(0 0 6px rgba(215,224,18,.6))" }}>
      {pts.map((p, i) => {
        const s = project(p, cam); const r = Math.max(26, Math.min(140, 0.55 * pxPerUnit(cam, p)));
        const kk = interpolate(k, [i * 0.08, i * 0.08 + 0.4], [0, 1], clamp);
        if (s.z > 1 || kk <= 0) return null;
        return <circle key={i} cx={s.x} cy={s.y} r={r * (1.6 - 0.6 * kk)} fill="none" stroke={C.lime} strokeWidth={5} opacity={kk} strokeDasharray={i === pts.length - 1 && hero ? undefined : "18 10"} />;
      })}
    </svg>
  );
};

// 0.07 «Это не выдумка: такой забег прошёл перед рождением каждого из нас.» — crowd from above → microscope eyepiece → swarm.
export const EyepieceShot: React.FC = () => {
  const f = useCurrentFrame();
  const t = (from("eyepiece") + f) / 30;
  const sw = useMemo(() => makeSwarm(2400, "eye", { x: [-40, 40], y: 26, z: [-60, 4], heading: [1, 0.12, -0.3], spread: 0.25, speed: [0.6, 1.8] }), []);
  const swFar = useMemo(() => makeSwarm(1800, "eyef", { x: [-110, 110], y: 90, z: [-200, -60], heading: [1, 0.12, -0.3], spread: 0.25, speed: [0.6, 1.8] }), []);
  // swarms swim along +x and wrap in x; the group is turned +90° so the stream flows UP the screen like the street below
  const cam: Cam = { pos: [0, -4, 23 - f * 0.025], target: [0, 3, 0], fov: 34 };
  const a = (
    <WorldGrade world="race" id="g" top={<>
      <HudBug title="ЗАБЕГ · ПРЯМОЙ ЭФИР" start={-30} clockFrom={from("eyepiece") / 30} />
      <HudStat label="участников" value="миллионы" x={1856} y={760} align="right" size={84} start={-30} />
    </>}>
      <Footage src="c0_medellin.mp4" scale={[1.05, 1.2]} pan={[[0, 0], [0, 40]]} vignette={0} />
    </WorldGrade>
  );
  const b = (
    <WorldGrade world="micro" id="g2" top={<>
      <LabFrame start={84} mag="×400" readouts={["37 °C", "ПРЯМОЙ ЭФИР"]} />
      <ScaleBar x={110} y={930} px={Math.round(5 * pxPerUnit(cam, [0, 3, -4]))} label="50 мкм" start={92} />
    </>}>
      <MicroStage cam={cam} t={t} backBlur={5}
        back={<group rotation={[0, 0, Math.PI / 2 + 0.1]}><SpermSwarm swarm={swFar} t={t} opacity={0.6} /></group>}
        front={<>
          <group rotation={[0, 0, Math.PI / 2 + 0.1]}><SpermSwarm swarm={sw} t={t} /></group>
          <Bokeh t={t} focus={23} blur={0.45} n={380} box={[70, 50, 40]} center={[0, 0, 6]} size={1.2} />
        </>} />
    </WorldGrade>
  );
  return <Eyepiece a={a} b={b} at={34} dur={44} cy={560} />;
};

// shared camera path through shots 0.09 → 0.11 (local frame of each shot)
const CAM_I0: Cam = { pos: [1.35, 0.6, 3.0], target: [-0.1, 0.02, 0], fov: 34 };
const CAM_I1: Cam = { pos: [1.1, 0.48, 2.55], target: [-0.1, 0.02, 0], fov: 34 };
const CAM_FAR: Cam = { pos: [9, 6.5, 70], target: [0, 0, -18], fov: 34 };
const CAM_FAR2: Cam = { pos: [10.5, 7.2, 74], target: [0, 0, -18], fov: 34 };
const CAM_K: Cam = { pos: [1.5, 0.8, 4.3], target: [-0.3, 0, 0], fov: 34 };
const mixCam = (a: Cam, b: Cam, k: number): Cam => ({ pos: lerp3(a.pos, b.pos, k), target: lerp3(a.target, b.target, k), fov: a.fov });
const HEAD: V3 = [0.02, 0, 0];

// 0.09 «У него один хвост, ни карты, ни навигатора,» — match cut: the same name plate, now on a cell. Tail callout, nav card.
export const GoshaMicro: React.FC = () => {
  const f = useCurrentFrame();
  const t = (from("goshaMicro") + f) / 30;
  const cam = mixCam(CAM_I0, CAM_I1, interpolate(f, [0, 93], [0, 1], { ...clamp, easing: ease.inOut }));
  const hp = project(HEAD, cam); const s = pxPerUnit(cam, HEAD);
  const tail = project([-1.25, 0, 0], cam);
  const tk = interpolate(f, [2, 12], [0, 1], { ...clamp, easing: ease.out });
  const tOut = interpolate(f, [36, 44], [1, 0], clamp);
  return (
    <WorldGrade world="micro" id="i" top={<>
      <LabFrame start={0} mag="×400" readouts={["37 °C"]} />
      <ScaleBar x={1480} y={930} px={Math.round(s)} label="10 мкм" start={4} />
      <TrackedLabel at={{ x: hp.x, y: hp.y, s: 1 }} box={[0.62 * s, 0.42 * s]} name="ГОША" chip="№ 1" side="right" lead={[120, -60]} start={-30} size={76} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: tk * tOut, filter: "drop-shadow(0 2px 6px rgba(0,0,0,.7))" }}>
        <circle cx={tail.x} cy={tail.y} r={10} fill={C.lime} />
        <path d={`M${tail.x} ${tail.y}L${tail.x - 60 * tk} ${tail.y + 120 * tk}H${tail.x - 60 - 240 * tk}`} stroke="#fff" strokeWidth={4} fill="none" />
      </svg>
      <div style={{ position: "absolute", left: tail.x - 300, top: tail.y + 70, transform: "translateY(-100%)", opacity: tk * tOut, fontFamily: FONT.head, fontWeight: 900, fontSize: 52, color: "#fff",
        textShadow: "0 4px 14px rgba(0,0,0,.8)", whiteSpace: "nowrap" }}>ХВОСТ: <span style={{ color: C.lime }}>1</span></div>
      <StatusCard x={110} y={700} w={600} title="НАВИГАЦИЯ" start={40} accent={C.crimsonBright}
        rows={[{ k: "КАРТА", v: "НЕТ", at: 42 }, { k: "НАВИГАТОР", v: "НЕТ", at: 58 }]} />
    </>}>
      <World cam={cam} t={t} />
    </WorldGrade>
  );
};

// 0.10 «и против него триста миллионов своих же. Из них до финиша дойдут единицы.» — fast pull-back (motion smear) to the swarm,
// 300 МЛН in clean outline, then the swarm thins to the few that will make it (lime rings).
export const Swarm300: React.FC = () => {
  const f = useCurrentFrame();
  const t = (from("swarm300") + f) / 30;
  const k = interpolate(f, [0, 46], [0, 1], { ...clamp, easing: ease.inOut });
  const v = Math.abs(interpolate(f + 1, [0, 46], [0, 1], { ...clamp, easing: ease.inOut }) - k);
  const cam = f < 46 ? mixCam(CAM_I1, CAM_FAR, k) : mixCam(CAM_FAR, CAM_FAR2, interpolate(f, [46, 155], [0, 1], clamp));
  const thin = interpolate(f, [92, 122], [0, 1], { ...clamp, easing: ease.inOut });
  const numOut = interpolate(f, [86, 98], [1, 0], clamp);
  return (
    <WorldGrade world="micro" id="j" top={<>
      <LabFrame start={0} mag="×100" readouts={["37 °C"]} />
      <div style={{ position: "absolute", inset: 0, opacity: numOut }}>
        <OutlineText text="300 МЛН" size={300} x={960} y={470} start={30} dur={12} mode="fade" stroke={9} glow={0.45} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 56, color: "#fff",
          opacity: interpolate(f, [40, 52], [0, 1], clamp), textShadow: "0 6px 20px rgba(0,0,0,.8)" }}>бегунов на старте</div>
      </div>
      <Rings cam={cam} t={t} k={interpolate(f, [100, 130], [0, 1], clamp)} hero={false} />
      <HudStat label="до финиша" value="единицы" x={1840} y={760} align="right" size={96} start={104} accent={C.lime} />
    </>}>
      <World cam={cam} t={t} thin={thin} smear={Math.min(14, v * 420)} focus={f < 46 ? undefined : 60} />
    </WorldGrade>
  );
};

// 0.11 «Гоша не знает, что он среди них.» — push back in: Гоша is one of the ringed few.
export const GoshaAmong: React.FC = () => {
  const f = useCurrentFrame();
  const t = (from("goshaAmong") + f) / 30;
  const k = interpolate(f, [0, 60], [0, 1], { ...clamp, easing: ease.inOut });
  const cam = mixCam(CAM_FAR2, CAM_K, k);
  const v = Math.abs(interpolate(f + 1, [0, 60], [0, 1], { ...clamp, easing: ease.inOut }) - k);
  const hp = project(HEAD, cam); const s = pxPerUnit(cam, HEAD);
  return (
    <WorldGrade world="micro" id="k" top={<>
      <LabFrame start={0} mag="×400" readouts={["37 °C"]} />
      <Rings cam={cam} t={t} k={1} />
      {f > 30 && <TrackedLabel at={{ x: hp.x, y: hp.y, s: 1 }} box={[0.7 * s, 0.5 * s]} name="ГОША" chip="№ 1" sub="в группе финиша · не в курсе" side="right" lead={[110, -70]} start={34} size={70} />}
    </>}>
      <World cam={cam} t={t} thin={1} heroHi={0.4} smear={Math.min(10, v * 300)} />
    </WorldGrade>
  );
};

// 0.16 title (no voice) — the swarm drifts, the episode question lands, white flash out into «1 СТАРТ».
export const Title: React.FC = () => {
  const f = useCurrentFrame();
  const t = (from("title") + f) / 30;
  const cam = mixCam({ pos: [6, 4, 30], target: [0, 0, -12], fov: 34 }, { pos: [4, 3, 26], target: [0, 0, -12], fov: 34 }, f / 64);
  // editor round 2: both lines fully readable within 8 frames and held to the flash (no half-typed title)
  const w1 = interpolate(f, [0, 6], [0.35, 1], { ...clamp, easing: ease.out });
  const w2 = interpolate(f, [2, 9], [0.2, 1], { ...clamp, easing: ease.out });
  return (
    <WorldGrade world="micro" id="p" top={
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, color: "#fff", lineHeight: 1.02,
        textShadow: "0 10px 40px rgba(0,0,0,.75)" }}>
        <div style={{ fontSize: 96, whiteSpace: "nowrap", clipPath: `inset(-10% ${(1 - w1) * 100}% -10% 0)` }}>ПОЧЕМУ ПОЧТИ НЕВОЗМОЖНО</div>
        <div style={{ fontSize: 150, clipPath: `inset(-10% ${(1 - w2) * 100}% -10% 0)` }}>СТАТЬ ПАПОЙ<span style={{ color: C.lime }}>?</span></div>
      </div>
    }>
      <World cam={cam} t={t} focus={22} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(1,10,14,.55) 0%, rgba(1,10,14,0) 100%)" }} />
    </WorldGrade>
  );
};
