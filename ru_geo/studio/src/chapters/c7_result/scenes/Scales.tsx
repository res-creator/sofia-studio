import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { Footage } from "../../../lib/Footage";
import { WorldGrade } from "../../../lib/Grade";
import { OutlineText } from "../../../lib/OutlineText";
import { HudBug } from "../../../lib/race/Hud";
import { TrackedLabel } from "../../../lib/race/TrackedLabel";
import { LabFrame } from "../../../lib/micro/LabHud";
import { Bokeh, Sperm, SpermSwarm, makeSwarm } from "../../../lib/micro/MicroScene";
import { MicroStage } from "../../../lib/micro/MicroStage";
import { CameraRig, project, type Cam } from "../../../lib/three/CameraRig";
import { GLSetup } from "../../../lib/three/env";
import { Hdri } from "../../../lib/three/Hdri";
import { MonthDial } from "../../../lib/b4/Dial";
import { clamp, lerp3, ramp, type V3 } from "../../../lib/b4/util";
import { C, FONT, MICRO, PAPER, ease } from "../../../lib/theme";
import { SHOTS } from "../timeline";

const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
export const FILM0 = 15577;
const mixCam = (a: Cam, b: Cam, k: number): Cam => ({ pos: lerp3(a.pos, b.pos, k), target: lerp3(a.target, b.target, k), fov: a.fov ?? 34 });
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const pxPerUnit = (cam: Cam, p: V3) => 1080 / (2 * dist(cam.pos, p) * Math.tan(((cam.fov ?? 34) * Math.PI) / 360));

/** Big caption for the data world of ИТОГ (kicker + statement + optional lime value). */
export const Statement: React.FC<{ kicker: string; text: React.ReactNode; x: number; y: number; start: number; size?: number; align?: "left" | "right"; color?: string }> = ({
  kicker, text, x, y, start, size = 72, align = "left", color = C.lime,
}) => {
  const f = useCurrentFrame();
  const k = ramp(f, start, 12), r = ramp(f, start + 4, 12);
  return (
    <div style={{ position: "absolute", left: align === "left" ? x : undefined, right: align === "right" ? 1920 - x : undefined, top: y, textAlign: align, fontFamily: FONT.head, filter: "drop-shadow(0 6px 18px rgba(0,0,0,.75))" }}>
      <div style={{ fontWeight: 800, fontSize: 38, letterSpacing: 6, color, opacity: k, marginBottom: 12 }}>{kicker}</div>
      <div style={{ fontWeight: 900, fontSize: size, lineHeight: 1.04, color: "#fff", opacity: r, transform: `translateY(${(1 - r) * 18}px)`, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

// 7.01 card — «7 ИТОГ» over the defocused swarm (frame of the cold open's micro world: the film comes back to its start).
export const Card: React.FC = () => (
  <ChapterCardV2 number="7" title="Итог" tint="rgba(2,10,14,0.15)"
    bg={<Img src={staticFile("img/b4/swarm_bg.jpg")} style={{ width: 1920, height: 1080, objectFit: "cover" }} />} />
);

// 7.02 «Так почему стать папой почти невозможно?» — the episode's question returns, set like the cold-open title, over the race.
export const Question: React.FC = () => {
  const f = useCurrentFrame();
  const w1 = ramp(f, 0, 12), w2 = ramp(f, 8, 12), ring = ramp(f, 30, 14, ease.inOut);
  return (
    <WorldGrade world="race" id="c7b" top={<>
      <HudBug title="ЗАБЕГ · ПРЯМОЙ ЭФИР" start={-30} clockFrom={(FILM0 + from("question")) / 30} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 65% 45% at 50% 52%, rgba(5,8,12,.6), rgba(5,8,12,0) 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, color: "#fff", lineHeight: 1.02, textShadow: "0 10px 40px rgba(0,0,0,.75)" }}>
        <div style={{ fontSize: 96, whiteSpace: "nowrap", clipPath: `inset(-10% ${(1 - w1) * 100}% -10% 0)` }}>ПОЧЕМУ <span style={{ position: "relative" }}>ПОЧТИ
          <svg width={460} height={170} style={{ position: "absolute", left: -30, top: -18, overflow: "visible" }}>
            <ellipse cx={210} cy={60} rx={232} ry={78} fill="none" stroke={C.lime} strokeWidth={7} pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - ring)} transform="rotate(-4 200 70)" />
          </svg></span> НЕВОЗМОЖНО</div>
        <div style={{ fontSize: 150, clipPath: `inset(-10% ${(1 - w2) * 100}% -10% 0)` }}>СТАТЬ ПАПОЙ<span style={{ color: C.lime }}>?</span></div>
      </div>
    </>}>
      <Footage src="c7_question.mp4" scale={[1.04, 1.1]} vignette={0} />
    </WorldGrade>
  );
};

/** Гоша alone in the micro world (shared by 7.03 and 7.12): a sparse far swarm + the hero cell at the origin. */
const HERO: V3 = [0, 0, 0];
export const Alone: React.FC<{ cam: Cam; t: number; smear?: number; others?: number }> = ({ cam, t, smear = 0, others = 0.45 }) => {
  const far = useMemo(() => makeSwarm(500, "c7far", { x: [-120, 120], y: 60, z: [-200, -60], heading: [1, 0.06, 0.1], spread: 0.25, speed: [-0.3, 0.4] }), []);
  return (
    <MicroStage cam={cam} t={t} backBlur={6} smear={{ amount: smear, angle: 0.3 }}
      back={<SpermSwarm swarm={far} t={t} opacity={others} />}
      front={<>
        <Sperm t={t} pos={HERO} dir={[1, 0.06, 0.12]} roll={0.4} hi={0.25} />
        <Bokeh t={t} focus={dist(cam.pos, HERO)} blur={0.5} n={320} box={[50, 26, 40]} center={[cam.pos[0] * 0.8, cam.pos[1] * 0.8, cam.pos[2] - 16]} size={1.2} />
      </>} />
  );
};

// 7.03 «Если смотреть на одного бегуна, шанс ничтожный.» — Гоша, alone, still wearing his plate; at the end a fast pull-back.
// local: «одного бегуна» 30–40 · «шанс ничтожный» 62–84.
export const OneRunner: React.FC = () => {
  const f = useCurrentFrame();
  const t = (from("oneRunner") + FILM0 + f) / 30;
  const A: Cam = { pos: [1.2, 0.55, 2.8], target: [-0.2, 0.0, 0], fov: 34 };
  const B: Cam = { pos: [1.0, 0.5, 2.3], target: [-0.2, 0.0, 0], fov: 34 };
  const k = interpolate(f, [0, 80], [0, 1], { ...clamp, easing: ease.inOut });
  const pull = interpolate(f, [80, 93], [0, 1], { ...clamp, easing: ease.in });
  const cam0 = mixCam(A, B, k);
  const cam: Cam = { ...cam0, pos: [cam0.pos[0] * (1 + 6 * pull), cam0.pos[1] * (1 + 6 * pull), cam0.pos[2] * (1 + 14 * pull)] };
  const hp = project([0.02, 0, 0], cam), s = pxPerUnit(cam, HERO);
  return (
    <WorldGrade world="micro" id="c7c" top={<>
      <LabFrame start={-20} mag="×400" readouts={["37 °C"]} />
      {pull < 0.3 && <TrackedLabel at={{ x: hp.x, y: hp.y }} box={[0.62 * s, 0.42 * s]} name="ГОША" chip="№ 1" side="right" lead={[120, -60]} start={-30} size={70} />}
      <Statement kicker="ОДИН БЕГУН" text={<>шанс <span style={{ color: C.lime }}>ничтожный</span></>} x={110} y={760} start={58} size={84} />
    </>}>
      <Alone cam={cam} t={t} smear={pull * 30} />
    </WorldGrade>
  );
};

/** PBR studio for the dials (HDRI reflections, warm key, dark data world background). */
const DialStage: React.FC<{ cam: Cam; children: React.ReactNode; bg?: string }> = ({ cam, children, bg = "#0c0d10" }) => (
  <AbsoluteFill style={{ background: bg }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(255,190,120,.16), rgba(0,0,0,0) 70%)" }} />
    <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
      <CameraRig {...cam} near={0.05} far={300} />
      <GLSetup exposure={1.05} />
      <Hdri file="studio_small_09_1k.hdr" intensity={1.1} rotation={0.6} />
      <directionalLight position={[-4, 5, 6]} intensity={1.6} color="#ffe6c4" />
      {children}
    </ThreeCanvas>
  </AbsoluteFill>
);

// 7.04 «Если на один месяц, примерно четверть, и это далеко не чудо.» — the camera comes out of the micro world into one
// day of a month dial (PBR watch); the lime quarter fills; «не чудо» in plain type.
// local: «один месяц» 17–30 · «примерно четверть» 51–75 · «далеко не чудо» 85–118.
export const OneMonth: React.FC = () => {
  const f = useCurrentFrame();
  // editor round 2: no dark, smeared opening — the dial is already lit and readable on frame 0, the pull-back is shorter
  const k = interpolate(f, [0, 24], [0.75, 1], { ...clamp, easing: ease.out });
  const cam: Cam = { pos: [0.08 + 0.9 * k, 0.75 - 0.95 * k + f * 0.0006, 0.6 + 3.3 * k + f * 0.002], target: [0.05 + 0.25 * k, 0.75 - 0.75 * k, 0], fov: 34 };
  const fill = 0.25 * interpolate(f, [46, 72], [0, 1], { ...clamp, easing: ease.inOut });
  const smear = 0;
  return (
    <WorldGrade world="warm" amount={0.5} id="c7d" top={<>
      <Statement kicker="ОДИН МЕСЯЦ" text={<>примерно <span style={{ color: C.lime }}>¼</span></>} x={1810} y={300} start={48} size={110} align="right" />
      <Statement kicker="И ЭТО" text="далеко не чудо" x={1810} y={620} start={86} size={68} align="right" color={PAPER.warm} />
    </>}>
      <AbsoluteFill style={{ filter: smear > 1 ? `blur(${Math.min(12, smear)}px)` : undefined }}>
        <DialStage cam={cam}>
          <group position={[-0.45, 0, 0]} rotation={[0.12, 0.38, 0]}><MonthDial fill={fill} /></group>
        </DialStage>
      </AbsoluteFill>
    </WorldGrade>
  );
};

// 7.05 «А если на год, то у большинства здоровых пар получается: по разным данным, у восьми-девяти из десяти.»
// Pull back: the month becomes one of twelve dials (a year on the wall); months light up one by one; then the tally of
// ten couples, eight lit + a ninth half-lit (the «8–9» spread), hedge «по разным данным».
// local: «на год» 20–30 · «у большинства … получается» 45–113 · «по разным данным» 126–155 · «у 8–9 из 10» 163–200.
const YEAR = Array.from({ length: 12 }, (_, i) => ({ x: (i % 4) * 2.45 - 3.675, y: 1.25 - Math.floor(i / 4) * 2.45, fill: 0.18 + random(`yf${i}`) * 0.14 }));
export const OneYear: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 60], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([-3.675 + 0.9 - 0.45, 1.25 - 0.2, 3.9], [0.4, -1.55, 12.4], k), target: lerp3([-3.675 + 0.25 - 0.45, 1.25, 0], [0.1, -1.4, 0], k), fov: 34 };
  const litAt = (i: number) => 44 + i * 6;
  const tally = ramp(f, 160, 14);
  return (
    <WorldGrade world="warm" amount={0.5} id="c7e" top={<>
      <AbsoluteFill style={{ background: `linear-gradient(0deg, rgba(8,6,4,${0.85 * tally}) 0%, rgba(8,6,4,${0.5 * tally}) 30%, rgba(8,6,4,0) 52%)` }} />
      <Statement kicker="ОДИН ГОД" text="у большинства пар получается" x={110} y={70} start={22} size={60} />
      <div style={{ position: "absolute", left: 110, top: 760, opacity: ramp(f, 124, 12), fontFamily: FONT.head, fontWeight: 800, fontSize: 36, letterSpacing: 4, color: PAPER.warm }}>ПО РАЗНЫМ ДАННЫМ</div>
      <div style={{ position: "absolute", left: 110, top: 815, opacity: tally, display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 150, color: "#fff", lineHeight: 1, textShadow: "0 8px 30px rgba(0,0,0,.8)" }}>8–9 <span style={{ fontSize: 80 }}>из 10</span></div>
        <div style={{ display: "flex", gap: 16 }}>
          {Array.from({ length: 10 }, (_, i) => {
            const on = ramp(f, 166 + i * 3, 6, ease.back);
            const st = i < 8 ? "full" : i === 8 ? "half" : "off";
            return <div key={i} style={{ width: 54, height: 54, borderRadius: 27, transform: `scale(${0.4 + 0.6 * on})`, opacity: on,
              background: st === "full" ? C.lime : st === "half" ? `repeating-linear-gradient(45deg, ${C.lime} 0 7px, rgba(215,224,18,.15) 7px 14px)` : "rgba(255,255,255,.14)",
              border: `3px solid ${st === "off" ? "rgba(255,255,255,.4)" : C.lime}`, boxShadow: st === "full" ? "0 0 18px rgba(215,224,18,.5)" : undefined }} />;
          })}
        </div>
      </div>
    </>}>
      <DialStage cam={cam}>
        {YEAR.map((d, i) => (
          <group key={i} position={[d.x, d.y, 0]}><MonthDial fill={i === 0 ? 0.25 : d.fill * ramp(f, 30 + i * 2, 14)} lit={ramp(f, litAt(i), 8) * (i % 5 === 3 ? 0 : 1)} ticks={true} /></group>
        ))}
      </DialStage>
    </WorldGrade>
  );
};

// 7.06 «А если не получилось, причины бывают разные, и обратиться к врачу совершенно нормально.» — a calm, real consultation.
// local: «причины бывают разные» 50–74 · «обратиться к врачу совершенно нормально» 99–145.
export const Doctor: React.FC = () => (
  <WorldGrade world="warm" amount={0.6} id="c7f" top={<>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,7,4,.72) 0%, rgba(10,7,4,.35) 38%, rgba(10,7,4,0) 60%)" }} />
    <Statement kicker="ПРИЧИНЫ" text="бывают разные" x={110} y={300} start={48} size={70} color={PAPER.warm} />
    <Statement kicker="ОБРАТИТЬСЯ К ВРАЧУ" text={<>совершенно <span style={{ color: C.lime }}>нормально</span></>} x={110} y={560} start={98} size={78} color={PAPER.warm} />
  </>}>
    {/* editor round 2: a real lab (micro world) instead of the generic «doctor with a tablet» stock */}
    <Footage src="c7_lab.mp4" scale={[1.04, 1.12]} pan={[[80, 0], [40, -10]]} vignette={0.1} filter="saturate(.85) sepia(.12)" />
  </WorldGrade>
);
