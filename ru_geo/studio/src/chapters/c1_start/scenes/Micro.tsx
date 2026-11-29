import { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { LabFrame, ScaleBar } from "../../../lib/micro/LabHud";
import { Bokeh, Sperm, SpermSwarm, makeSwarm } from "../../../lib/micro/MicroScene";
import { MicroStage } from "../../../lib/micro/MicroStage";
import { TrackedLabel } from "../../../lib/race/TrackedLabel";
import { ExplodedSperm, partCenter } from "../../../lib/b1/Micro";
import { clamp, dist3, lerp3, ramp, type V3 } from "../../../lib/b1/util";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { C, FONT, MICRO, ease } from "../../../lib/theme";
import { FILM_FROM, SHOTS } from "../timeline";

const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
const at = (name: string, t: number) => Math.round(t * 30 - FILM_FROM - from(name));
const pxPerUnit = (cam: Cam, p: V3) => 1080 / (2 * dist3(cam.pos, p) * Math.tan(((cam.fov ?? 34) * Math.PI) / 360));
const orbit = (target: V3, r: number, az: number, el: number, fov = 34): Cam => ({
  pos: [target[0] + r * Math.cos(el) * Math.sin(az), target[1] + r * Math.sin(el), target[2] + r * Math.cos(el) * Math.cos(az)], target, fov,
});

/** far swarm layer shared by the anatomy shots (blurred, slow) */
const useFar = () => useMemo(() => makeSwarm(900, "c1far", { x: [-90, 90], y: 40, z: [-150, -40], heading: [1, 0.05, 0.1], spread: 0.3, speed: [0.3, 0.9] }), []);

/** Lab callout: dot on the part, leader, title + sub (draws on). */
const Callout: React.FC<{ p: { x: number; y: number }; start: number; title: string; sub: string; dx: number; dy: number; accent?: string }> = ({ p, start, title, sub, dx, dy, accent = C.lime }) => {
  const f = useCurrentFrame();
  const a = ramp(f, start, 8), b = ramp(f, start + 5, 10);
  const ex = p.x + dx * a, ey = p.y + dy * a, right = dx > 0;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: a, filter: "drop-shadow(0 2px 6px rgba(0,0,0,.8))" }}>
        <circle cx={p.x} cy={p.y} r={10} fill={accent} />
        <circle cx={p.x} cy={p.y} r={22} fill="none" stroke={accent} strokeWidth={3} opacity={0.6} />
        <path d={`M${p.x} ${p.y}L${ex} ${ey}H${ex + (right ? 1 : -1) * 60 * b}`} stroke="#fff" strokeWidth={4} fill="none" />
      </svg>
      <div style={{ position: "absolute", left: ex + (right ? 76 : -76), top: ey, transform: `translate(${right ? 0 : -100}%, -50%)`, textAlign: right ? "left" : "right", opacity: b,
        fontFamily: FONT.head, filter: "drop-shadow(0 4px 12px rgba(0,0,0,.85))", whiteSpace: "nowrap" }}>
        <div style={{ fontWeight: 900, fontSize: 64, color: "#fff", lineHeight: 1 }}>{title}</div>
        <div style={{ fontWeight: 800, fontSize: 42, color: accent, marginTop: 6 }}>{sub}</div>
      </div>
    </>
  );
};

const HERO: V3 = [0, 0, 0];
const DIR: V3 = [1, 0, 0];

// 1.12 «Сам бегун устроен просто: головка с ДНК, шейка с запасом энергии» — product teardown: the camera circles the hero cell,
// it comes apart along its axis (head / midpiece / tail), each part gets a lab callout. Warm amber key from above.
export const Teardown: React.FC = () => {
  const f = useCurrentFrame();
  const t = (FILM_FROM + from("teardown") + f) / 30;
  const far = useFar();
  const ex = interpolate(f, [at("teardown", 105.45), at("teardown", 105.95)], [0, 1], { ...clamp, easing: ease.back });
  const az = interpolate(f, [0, 181], [0.95, 0.12], { ...clamp, easing: ease.inOut });
  const r = interpolate(f, [0, 80, 181], [3.4, 5.2, 5.9], { ...clamp, easing: ease.inOut });
  const cam = orbit([interpolate(f, [0, 181], [-0.9, -0.3], clamp), 0, 0], r, az, 0.32);
  const hp = project(partCenter("head", HERO, DIR, ex), cam), mp = project(partCenter("mid", HERO, DIR, ex), cam);
  const hiH = ramp(f, at("teardown", 105.6), 8), hiM = ramp(f, at("teardown", 106.6), 8);
  return (
    <WorldGrade world="micro" id="c112" top={<>
      <LabFrame start={0} mag="×1000" readouts={["37 °C", "РАЗБОР"]} />
      <div style={{ position: "absolute", left: 110, top: 110, fontFamily: FONT.head, fontWeight: 900, fontSize: 58, color: "#fff", opacity: ramp(f, 4, 10) * interpolate(f, [at("teardown", 105.3), at("teardown", 105.6)], [1, 0], clamp),
        textShadow: "0 6px 20px rgba(0,0,0,.8)" }}>УСТРОЕН ПРОСТО</div>
      {ex > 0.05 && <Callout p={hp} start={at("teardown", 105.6)} title="ГОЛОВКА" sub="ДНК" dx={-40} dy={-230} />}
      {ex > 0.05 && <Callout p={mp} start={at("teardown", 106.6)} title="ШЕЙКА" sub="запас энергии" dx={-160} dy={200} accent={MICRO.amber} />}
      <ScaleBar x={1480} y={930} px={Math.round(pxPerUnit(cam, HERO))} label="10 мкм" start={8} />
    </>}>
      <MicroStage cam={cam} t={t} backBlur={6} warm={1.4} palette={{ haze: "#1d7c86" }}
        back={<SpermSwarm swarm={far} t={t} opacity={0.5} />}
        front={<>
          <ExplodedSperm t={t * 0.55} pos={HERO} dir={DIR} roll={0.5} explode={ex} hi={[hiH, hiM, 0]} amp={0.3} />
          <Bokeh t={t} focus={r} blur={0.6} n={260} box={[24, 14, 24]} center={[cam.pos[0] * 0.5, 0, cam.pos[2] * 0.5 - 6]} size={1.1} amber={0.35} />
        </>} />
    </WorldGrade>
  );
};

// 1.13 «и хвост-жгутик длиной около пяти сотых миллиметра.» — parts snap back together, side view of the whole cell, the tail lights up
// and a dimension line runs along it: «около 0,05 мм».
export const Tail: React.FC = () => {
  const f = useCurrentFrame();
  const t = (FILM_FROM + from("tail") + f) / 30;
  const far = useFar();
  const ex = interpolate(f, [0, 12], [1, 0], { ...clamp, easing: ease.inOut });
  const k = interpolate(f, [0, 112], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([-0.6, 1.0, 6.4], [-2.2, 1.2, 7.4], k), target: lerp3([-1.6, 0, 0], [-2.4, 0, 0], k), fov: 34 };
  const tip = project([-5.5, 0, 0], cam), mid = project([-0.75, 0, 0], cam), head = project([0.27, 0, 0], cam);
  const dim = interpolate(f, [at("tail", 109.4), at("tail", 110.4)], [0, 1], { ...clamp, easing: ease.inOut });
  const lab = ramp(f, at("tail", 110.45), 10);
  const y = Math.max(tip.y, mid.y) + 120;
  return (
    <WorldGrade world="micro" id="c113" top={<>
      <LabFrame start={-20} mag="×1000" readouts={["37 °C", "РАЗБОР"]} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", filter: "drop-shadow(0 2px 6px rgba(0,0,0,.8))" }}>
        <path d={`M${mid.x} ${y - 26}V${y + 26}M${tip.x} ${y - 26}V${y + 26}`} stroke={C.lime} strokeWidth={5} opacity={dim > 0 ? 1 : 0} />
        <path d={`M${mid.x} ${y}L${mid.x + (tip.x - mid.x) * dim} ${y}`} stroke={C.lime} strokeWidth={6} />
        <path d={`M${mid.x} ${mid.y + 20}V${y - 30}M${tip.x} ${tip.y + 14}V${y - 30}`} stroke="rgba(215,224,18,.5)" strokeWidth={2} strokeDasharray="6 6" opacity={dim} />
      </svg>
      <div style={{ position: "absolute", left: (mid.x + tip.x) / 2, top: y + 40, transform: "translateX(-50%)", opacity: lab, textAlign: "center", fontFamily: FONT.head,
        filter: "drop-shadow(0 4px 12px rgba(0,0,0,.85))", whiteSpace: "nowrap" }}>
        <div style={{ fontWeight: 800, fontSize: 40, color: "#fff" }}>хвост-жгутик · около</div>
        <div style={{ fontWeight: 900, fontSize: 120, lineHeight: 1, color: C.lime }}>0,05 мм</div>
      </div>
      <div style={{ position: "absolute", left: head.x + 40, top: head.y - 120, opacity: ramp(f, 4, 10), fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: "#fff",
        textShadow: "0 4px 14px rgba(0,0,0,.85)" }}>ХВОСТ: <span style={{ color: C.lime }}>1</span></div>
      <ScaleBar x={110} y={930} px={Math.round(pxPerUnit(cam, [-2, 0, 0]))} label="10 мкм" start={-20} />
    </>}>
      <MicroStage cam={cam} t={t} backBlur={6} warm={1.2}
        back={<SpermSwarm swarm={far} t={t} opacity={0.5} />}
        front={<>
          <ExplodedSperm t={t * 0.7} pos={HERO} dir={DIR} roll={0.5} explode={ex * 1} hi={[0, 0, ramp(f, 14, 14) * 0.9]} amp={0.36} />
          <Bokeh t={t} focus={7} blur={0.55} n={240} box={[30, 16, 24]} center={[-2, 0, -4]} size={1.1} amber={0.3} />
        </>} />
    </WorldGrade>
  );
};

// 1.14 «Спросить дорогу не у кого: Гоша, как все мужчины, и не стал бы.» — the joke beat: Гоша swims on; the yellow road sign from the
// desert drifts past in the fluid (defocused foreground), nobody at the info desk; plate: «ГОША № 1 · спрашивать не станет».
export const NoAsk: React.FC = () => {
  const f = useCurrentFrame();
  const t = (FILM_FROM + from("noAsk") + f) / 30;
  const far = useFar();
  const near = useMemo(() => makeSwarm(140, "c1n", { x: [-30, 30], y: 10, z: [-30, -8], heading: [1, 0.05, 0.1], spread: 0.3, speed: [0.5, 1.2] }), []);
  const gx = -1.5 + f * 0.022;
  const G: V3 = [gx, 0, 0];
  const cam: Cam = { pos: [gx - 1.4 + f * 0.004, 1.0, 6.2], target: [gx - 0.6, 0, 0], fov: 34 };
  const hp = project([gx + 0.05, 0, 0], cam); const s = pxPerUnit(cam, G);
  const signX = interpolate(f, [0, 150], [1500, 420]);
  const plate = at("noAsk", 114.5), sub = at("noAsk", 116.5);
  return (
    <WorldGrade world="micro" id="c114" top={<>
      <LabFrame start={-20} mag="×400" readouts={["37 °C"]} />
      <div style={{ position: "absolute", left: 110, top: 110, fontFamily: FONT.head, fontWeight: 900, fontSize: 58, color: "#fff", opacity: ramp(f, 2, 10), textShadow: "0 6px 20px rgba(0,0,0,.8)" }}>
        СПРОСИТЬ ДОРОГУ <span style={{ color: C.lime }}>НЕ У КОГО</span></div>
      {f >= plate && <TrackedLabel at={{ x: hp.x, y: hp.y, s: 1 }} box={[0.62 * s, 0.42 * s]} name="ГОША" chip="№ 1" side="right" lead={[120, -70]} start={plate} size={70} />}
      {f >= sub && <div style={{ position: "absolute", left: hp.x + 0.31 * s + 140, top: hp.y - 0.21 * s - 70 + 8, opacity: ramp(f, sub, 8), background: "rgba(8,12,18,.82)", color: "#fff",
        fontFamily: FONT.head, fontWeight: 800, fontSize: 38, padding: "8px 22px", whiteSpace: "nowrap" }}>спрашивать <span style={{ color: C.lime }}>не станет</span></div>}
    </>}>
      <MicroStage cam={cam} t={t} backBlur={6}
        back={<SpermSwarm swarm={far} t={t} opacity={0.55} />}
        front={<>
          <SpermSwarm swarm={near} t={t} opacity={0.8} />
          <Sperm t={t} pos={G} dir={[1, 0.02, 0.05]} roll={0.4} hi={0.2} />
          <Bokeh t={t} focus={6.2} blur={0.55} n={260} box={[30, 14, 20]} center={[gx, 0, -2]} size={1.1} amber={0.3} />
        </>}
        overlay={
          <AbsoluteFill>
            {/* the road sign, adrift in the fluid: big, defocused, slowly turning */}
            <div style={{ position: "absolute", left: signX, top: 720 + 20 * Math.sin(f / 30), width: 240, height: 240, transform: `rotate(${45 + 8 * Math.sin(f / 50)}deg)`,
              background: "linear-gradient(135deg,#ffd23a,#d99a10)", border: "12px solid #1a1a1a", borderRadius: 18, filter: "blur(6px) brightness(.75) saturate(.8)", opacity: 0.85,
              display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 30px 60px rgba(0,0,0,.4)" }}>
              <div style={{ transform: "rotate(-45deg)", fontFamily: FONT.head, fontWeight: 900, fontSize: 160, color: "#1a1a1a" }}>?</div>
            </div>
            <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,112,124,.18), rgba(1,9,13,0))", mixBlendMode: "screen" }} />
          </AbsoluteFill>
        } />
    </WorldGrade>
  );
};
