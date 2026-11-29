import { useMemo } from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { LabFrame, ScaleBar } from "../../../lib/micro/LabHud";
import { Bokeh, Sperm, SpermSwarm, makeSwarm, swarmPos } from "../../../lib/micro/MicroScene";
import { MicroStage } from "../../../lib/micro/MicroStage";
import { TrackedLabel } from "../../../lib/race/TrackedLabel";
import { FiberMesh, FoldWall, RibbedTube } from "../../../lib/b1/Micro";
import { clamp, dist3, lerp3, ramp, type V3 } from "../../../lib/b1/util";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { C, FONT, MICRO, ease } from "../../../lib/theme";
import { FILM_FROM, SHOTS } from "../timeline";
import { Kicker, at } from "./Map";

const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
const T = (name: string, f: number) => (FILM_FROM + from(name) + f) / 30;
const pxPerUnit = (cam: Cam, p: V3) => 1080 / (2 * dist3(cam.pos, p) * Math.tan(((cam.fov ?? 34) * Math.PI) / 360));
const AMBER = { deep: "#0d0603", fluid: "#3a1a08", haze: "#9a4f1c" };

/** small lab tag pinned to a projected cell */
const CellTag: React.FC<{ cam: Cam; p: V3; text: string; color: string; k: number; dark?: boolean }> = ({ cam, p, text, color, k, dark }) => {
  const s = project(p, cam); if (k <= 0 || s.z > 1) return null;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: k, filter: "drop-shadow(0 2px 4px rgba(0,0,0,.8))" }}>
        <circle cx={s.x} cy={s.y} r={34} fill="none" stroke={color} strokeWidth={4} strokeDasharray={dark ? "10 7" : undefined} />
        <path d={`M${s.x + 24} ${s.y - 24}L${s.x + 60} ${s.y - 60}`} stroke={color} strokeWidth={3} />
      </svg>
      <div style={{ position: "absolute", left: s.x + 62, top: s.y - 60, transform: `translateY(-100%) scale(${0.8 + 0.2 * k})`, transformOrigin: "0 100%", opacity: k, background: dark ? "rgba(8,12,18,.85)" : color,
        color: dark ? "#fff" : "#0B0F14", fontFamily: FONT.head, fontWeight: 900, fontSize: 30, padding: "4px 12px", whiteSpace: "nowrap", border: dark ? "2px solid rgba(255,255,255,.4)" : undefined }}>{text}</div>
    </>
  );
};

// 2.04 «и многие бегуны гибнут в первые минуты.» — the micro world turns acid-amber: the swarm swims in, and cell after cell fades and
// stops (no drama, just the light going out); the race bar «НА ДИСТАНЦИИ» drains.
export const Acid: React.FC = () => {
  const f = useCurrentFrame();
  const t = T("acid", f);
  const sw = useMemo(() => makeSwarm(260, "acidN", { x: [-26, 26], y: 9, z: [-24, 2], heading: [1, 0.05, 0.1], spread: 0.35, speed: [0.5, 1.1] }), []);
  const far = useMemo(() => makeSwarm(900, "acidF", { x: [-80, 80], y: 30, z: [-120, -30], heading: [1, 0.05, 0.1], spread: 0.35, speed: [0.4, 0.9] }), []);
  const die = (i: number) => { const r = random(`ad${i}`); if (r > 0.7) return 1; const tt = 6 + r * 90; return interpolate(f, [tt, tt + 18], [1, 0.12], clamp); };
  const cam: Cam = { pos: [-2 + f * 0.01, 1.6, 13 - f * 0.012], target: [0, 0, -4], fov: 34 };
  const bar = interpolate(f, [6, 80], [1, 0.32], { ...clamp, easing: ease.inOut });
  return (
    <WorldGrade world="micro" id="c24" top={<>
      <LabFrame start={-20} mag="×100" readouts={["37 °C", "pH: КИСЛАЯ"]} color="#FFD9A8" />
      <Kicker text="МНОГИЕ ГИБНУТ" x={110} y={110} start={at("acid", 127.3)} size={64} />
      <Kicker text="в первые минуты" x={110} y={186} start={at("acid", 128.7)} size={48} color="#FFB547" />
      <div style={{ position: "absolute", left: 110, top: 900, width: 700, fontFamily: FONT.head }}>
        <div style={{ fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,.75)", letterSpacing: 2 }}>НА ДИСТАНЦИИ</div>
        <div style={{ marginTop: 10, height: 22, background: "rgba(255,255,255,.18)", borderRadius: 11 }}>
          <div style={{ width: `${bar * 100}%`, height: 22, background: C.lime, borderRadius: 11, boxShadow: `0 0 14px ${C.lime}` }} />
        </div>
      </div>
    </>}>
      <MicroStage cam={cam} t={t} palette={AMBER} warm={2.2} caustic={0.7} backBlur={6}
        back={<SpermSwarm swarm={far} t={t} opacity={0.4} core="#8a5a3a" rim="#ffd6a0" />}
        front={<>
          <SpermSwarm swarm={sw} t={t} fade={die} core="#7aa6a8" rim="#ffe8c8" />
          <Bokeh t={t} focus={13} blur={0.5} n={320} box={[40, 20, 30]} center={[0, 0, -2]} size={1.2} amber={0.85} />
        </>} />
    </WorldGrade>
  );
};

// 2.07 «вялых и неправильно устроенных задерживает, подвижных пропускает дальше.» — the sieve in the micro world: a slab of tangled
// fibres; fast cells thread through (ПРОПУСК), sluggish ones hang in the mesh (ЗАДЕРЖАН). Denser haze here.
export const Mucus: React.FC = () => {
  const f = useCurrentFrame();
  const t = T("mucus", f);
  const sw = useMemo(() => {
    const s = makeSwarm(70, "muc", { x: [-22, 22], y: 7, z: [-8, 4], heading: [1, 0.04, -0.05], spread: 0.25, speed: [1.6, 2.6] });
    for (let i = 0; i < s.n; i++) if (random(`mu${i}`) < 0.45) s.speed[i] = 0.04; // caught in the mesh
    return s;
  }, []);
  const stuck = (i: number) => sw.speed[i] < 0.1;
  const cam: Cam = { pos: lerp3([-6, 2.2, 15], [-2, 1.6, 12.5], interpolate(f, [0, 153], [0, 1], { ...clamp, easing: ease.inOut })), target: [0, 0, -1], fov: 34 };
  // pick tag targets that are on screen at their moment
  const pick = (want: boolean, tt: number) => {
    let best = -1, bd = 1e9;
    for (let i = 0; i < sw.n; i++) { if (stuck(i) !== want) continue; const p = swarmPos(sw, i, tt); const s = project(p, cam); const d = Math.hypot(s.x - (want ? 760 : 1000), s.y - 560); if (d < bd && p[2] > -4) { bd = d; best = i; } }
    return best;
  };
  const iStuck = useMemo(() => pick(true, T("mucus", 30)), []);
  const iPass = useMemo(() => pick(false, T("mucus", 112)), []);
  const kS = ramp(f, at("mucus", 134.6), 8), kP = ramp(f, at("mucus", 137.2), 8);
  const passer: V3 = [interpolate(f, [40, 153], [-8, 3.2]), -2.3 + 0.25 * Math.sin(f / 20), 2.5];
  const STUCK: V3 = [-2.2 + 0.05 * Math.sin(f / 9), 0.9, 0.8];
  return (
    <WorldGrade world="micro" id="c27" top={<>
      <LabFrame start={-20} mag="×200" readouts={["37 °C", "СЛИЗЬ"]} />
      <CellTag cam={cam} p={STUCK} text="ЗАДЕРЖАН" color="#fff" k={kS} dark />
      <CellTag cam={cam} p={passer} text="ПРОПУСК" color={C.lime} k={kP} />
      <Kicker text="ВЯЛЫХ — ЗАДЕРЖИВАЕТ" x={110} y={110} start={at("mucus", 134.6)} size={54} />
      <Kicker text="ПОДВИЖНЫХ — ПРОПУСКАЕТ" x={110} y={180} start={at("mucus", 137.2)} size={54} color={C.lime} />
    </>}>
      <MicroStage cam={cam} t={t} palette={{ haze: "#3f8f94", fluid: "#0b3f46" }} caustic={0.5} backBlur={7}
        back={<FiberMesh t={t} n={120} seed="fbB" box={[90, 40, 30]} center={[0, 0, -40]} r={0.14} opacity={0.45} fogR={[30, 110]} />}
        front={<>
          <FiberMesh t={t} n={170} seed="fbF" box={[50, 22, 10]} center={[0, 0, -2]} r={0.05} core="#24666b" rim="#8fd3d8" opacity={0.5} />
          <SpermSwarm swarm={sw} t={t} fade={(i) => (stuck(i) ? 0.7 : 1)} />
          {f >= 40 && <Sperm t={t} pos={passer} dir={[1, 0.02, 0]} roll={0.3} hi={kP} />}
          <Sperm t={t * 0.35} pos={[-2.2, 0.9, 0.8]} dir={[0.8, -0.35, 0.4]} roll={1.1} opacity={0.85} freq={3} />
          <Bokeh t={t} focus={14} blur={0.5} n={420} box={[40, 20, 30]} center={[0, 0, 0]} size={1.0} amber={0.2} />
        </>} />
    </WorldGrade>
  );
};

// 2.13 «в трубе у них есть что-то вроде приюта, где они копят силы и ждут сигнала.» — calm: cells lie against a soft folded wall,
// tails barely beating, warm light; a race rest-stop banner «ПРИЮТ».
export const Shelter: React.FC = () => {
  const f = useCurrentFrame();
  const t = T("shelter", f);
  const cells: { p: V3; d: V3; ph: number }[] = useMemo(() => Array.from({ length: 7 }, (_, i) => ({
    p: [-7 + i * 2.3 + random(`sh${i}`) * 0.8, -1.5 + random(`shy${i}`) * 0.3, -1 + random(`shz${i}`) * 2.5] as V3,
    d: [Math.cos(0.4 + random(`sd${i}`) * 0.8), -0.25, Math.sin(random(`sdz${i}`) * 1.2 - 0.6)] as V3, ph: random(`sp${i}`) * 6,
  })), []);
  const cam: Cam = { pos: [-1 + f * 0.012, 1.0, 9.0 - f * 0.008], target: [0, -1.0, -1.0], fov: 34 };
  const ban = { x: 960, y: 220 };
  const k = ramp(f, at("shelter", 160.9), 12, ease.back);
  return (
    <WorldGrade world="micro" id="c213" top={<>
      <LabFrame start={-20} mag="×400" readouts={["37 °C", "ТРУБА"]} />
      <div style={{ position: "absolute", left: ban.x, top: ban.y, transform: `translate(-50%,-50%) scale(${k})`, textAlign: "center", fontFamily: FONT.head }}>
        <div style={{ background: "#fff", color: "#0B0F14", fontWeight: 900, fontSize: 84, padding: "6px 34px", boxShadow: "0 14px 30px rgba(0,0,0,.5)" }}>ПРИЮТ</div>
        <div style={{ background: "rgba(8,12,18,.85)", color: "#fff", fontWeight: 800, fontSize: 36, padding: "8px 20px", whiteSpace: "nowrap" }}>
          копят силы · <span style={{ color: C.lime }}>ждут сигнала</span></div>
      </div>
    </>}>
      <MicroStage cam={cam} t={t} warm={2.0} caustic={0.6} palette={{ haze: "#3c7a74", fluid: "#0c3a3c" }} backBlur={7}
        back={<FoldWall t={t} y0={-6} span={[-60, 60]} z={[-40, -20]} n={40} seed="fwB" core="#2d4a4a" rim="#bfe9e6" warm="#6aa39c" />}
        front={<>
          <FoldWall t={t} y0={-2.0} span={[-22, 22]} z={[-8, 1]} n={44} seed="fwF" core="#35514f" rim="#f3dcc0" warm="#a88a62" />
          {cells.map((c, i) => <Sperm key={i} t={t * 0.25 + c.ph} pos={c.p} dir={c.d} roll={1.2 + i} hi={0.05} freq={4} />)}
          <Bokeh t={t} focus={11.5} blur={0.5} n={260} box={[40, 16, 26]} center={[0, 0, -2]} size={1.1} amber={0.6} />
        </>} />
    </WorldGrade>
  );
};

// 2.15 «Гоша тоже в трубе, и он вовсе не герой: ему повезло с формой, скоростью и поворотами.» — inside the ribbed tube, the camera
// follows Гоша; his plate returns; three luck chips tick on: ФОРМА · СКОРОСТЬ · ПОВОРОТЫ = «повезло».
export const GoshaTube: React.FC = () => {
  const f = useCurrentFrame();
  const t = T("goshaTube", f);
  const gz = -f * 0.05;
  const G: V3 = [0.4 * Math.sin(f / 40), -0.4, gz - 2];
  const cam: Cam = { pos: [1.0 + 0.25 * Math.sin(f / 60), 0.45, gz + 1.6], target: [G[0] - 0.3, G[1], G[2] - 1.4], fov: 40 };
  const hp = project([G[0], G[1], G[2] - 0.05], cam); const s = pxPerUnit(cam, G);
  const chips = [["ФОРМА", at("goshaTube", 175.6)], ["СКОРОСТЬ", at("goshaTube", 176.3)], ["ПОВОРОТЫ", at("goshaTube", 177.0)]] as const;
  return (
    <WorldGrade world="micro" id="c215" top={<>
      <LabFrame start={-20} mag="×400" readouts={["37 °C", "ТРУБА"]} />
      <TrackedLabel at={{ x: hp.x, y: hp.y, s: 1 }} box={[0.6 * s, 0.5 * s]} name="ГОША" chip="№ 1" sub={f > at("goshaTube", 174.0) ? "не герой" : "тоже в трубе"} side="right" lead={[110, -90]} start={at("goshaTube", 172.0)} size={66} />
      <div style={{ position: "absolute", left: 110, bottom: 110, fontFamily: FONT.head }}>
        <div style={{ fontWeight: 900, fontSize: 64, color: "#fff", opacity: ramp(f, at("goshaTube", 174.9), 10), textShadow: "0 6px 20px rgba(0,0,0,.8)", marginBottom: 14 }}>ПОВЕЗЛО С:</div>
        <div style={{ display: "flex", gap: 16 }}>
          {chips.map(([l, a]) => { const k = ramp(f, a, 8, ease.back); return (
            <div key={l} style={{ display: "flex", alignItems: "center", gap: 12, background: "rgba(8,12,18,.85)", padding: "10px 22px", transform: `scale(${k})`, opacity: k, border: `3px solid ${C.lime}` }}>
              <div style={{ width: 26, height: 26, background: C.lime, clipPath: "polygon(14% 44%, 0 65%, 40% 100%, 100% 18%, 84% 0, 40% 62%)" }} />
              <span style={{ fontWeight: 900, fontSize: 40, color: "#fff" }}>{l}</span></div>); })}
        </div>
      </div>
    </>}>
      <MicroStage cam={cam} t={t} palette={{ haze: "#2f7f86", fluid: "#08343a", deep: "#020c0e" }} caustic={0.8} backBlur={4}
        back={<RibbedTube t={t} R={7} len={200} z0={30} rings={70} fogR={[8, 50]} rim="#6fb4ba" core="#1f5a5f" opacity={0.7} />}
        front={<>
          <Sperm t={t} pos={G} dir={[0.05, 0.02, -1]} roll={0.4} hi={0.25} />
          <Bokeh t={t} focus={3.6} blur={0.6} n={300} box={[14, 10, 40]} center={[0, 0, gz - 10]} size={1.0} amber={0.35} />
        </>} />
    </WorldGrade>
  );
};
export const _x = [MICRO, ScaleBar];
