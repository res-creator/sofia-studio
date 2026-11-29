import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { WorldGrade } from "../../../lib/Grade";
import { OutlineText } from "../../../lib/OutlineText";
import { SplitFlap } from "../../../lib/SplitFlap";
import { SourceCredit } from "../../../lib/Type";
import { TrackedLabel } from "../../../lib/race/TrackedLabel";
import { LabFrame } from "../../../lib/micro/LabHud";
import { MicroBackdrop, SpermSwarm, makeSwarm } from "../../../lib/micro/MicroScene";
import { CameraRig, project, type Cam } from "../../../lib/three/CameraRig";
import { GLSetup } from "../../../lib/three/env";
import { Hdri } from "../../../lib/three/Hdri";
import { MonthDial } from "../../../lib/b4/Dial";
import { EndCard as EndCardB4 } from "../../../lib/b4/EndCard";
import { Desk, Dust, Magnifier, Sheet } from "../../../lib/b4/Paper";
import { clamp, ramp, type V3 } from "../../../lib/b4/util";
import { C, FONT, MICRO, PAPER, ease } from "../../../lib/theme";
import { BoardPanel, Line, useLine } from "../../c6_past/scenes/Relay";
import { SHOTS } from "../timeline";
import { Alone, FILM0, Statement } from "./Scales";

const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
const TAU = Math.PI * 2;

// 7.07 «Вот в чём подвох слов "почти невозможно": природа не ставит на одну попытку.» — Leeuwenhoek's lens returns as a
// magnifier: it slides over the phrase and stops on ПОЧТИ (the catch); below, «одна попытка» is struck out.
// local: «почти невозможно» 41–58 · «природа не ставит» 77–110 · «на одну попытку» 112–138.
export const Almost: React.FC = () => {
  const f = useCurrentFrame();
  const lx = interpolate(f, [8, 46], [1650, 510], { ...clamp, easing: ease.inOut });
  const strike = ramp(f, 116, 14, ease.inOut);
  const words = (
    <AbsoluteFill>
      <Desk light={[50, 34]} warmth={0.9} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 150, color: PAPER.light, letterSpacing: 2,
        textShadow: "0 12px 40px rgba(0,0,0,.7)", opacity: 1, whiteSpace: "nowrap", fontSize: 124 }}>«ПОЧТИ НЕВОЗМОЖНО»</div>
    </AbsoluteFill>
  );
  return (
    <WorldGrade world="paper" amount={0.3} id="c7g" top={<>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 44, letterSpacing: 6, color: PAPER.warm, opacity: ramp(f, 0, 6) }}>ВОТ В ЧЁМ ПОДВОХ</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", opacity: ramp(f, 76, 12), fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.8)" }}>
        природа не ставит{" "}
        <span style={{ position: "relative", display: "inline-block" }}>на одну попытку
          <span style={{ position: "absolute", left: -8, top: "52%", height: 9, width: `calc(${strike * 100}% + 16px)`, background: C.lime, boxShadow: "0 0 14px rgba(215,224,18,.6)" }} />
        </span>
      </div>
    </>}>
      {words}
      <Magnifier content={words} cx={lx} cy={410} r={200} zoom={1.45} opacity={ramp(f, 6, 10)} />
      <Dust n={36} seed="c7gd" opacity={0.4} />
    </WorldGrade>
  );
};

// 7.08 «Она даёт миллионы бегунов в месяц, запасные дни в окне и много месяцев подряд.» — the three worlds of the film side by
// side: the swarm, the month dial with its window, a long row of months. Each panel rises on its phrase.
// local: «миллионы бегунов» 20–50 · «запасные дни в окне» 80–112 · «много месяцев подряд» 123–155.
// editor fix: all three panels rise together at the head of the shot (no 2/3-black void for 4 s); each one lights up and
// gets its label on its own phrase (inactive panels stay dimmed).
const Panel: React.FC<{ i: number; start: number; label: React.ReactNode; children: React.ReactNode }> = ({ i, start, label, children }) => {
  const f = useCurrentFrame();
  const k = ramp(f, -12 + i * 3, 12, ease.out); // editor round 2: panels already in place on frame 0 (no black opening)
  const on = ramp(f, start, 16, ease.out);
  return (
    <div style={{ position: "absolute", left: i * 640 + 10, top: 0, width: 620, height: 1080, overflow: "hidden", transform: `translateY(${(1 - k) * 1080}px)`, background: "#07090b" }}>
      <div style={{ position: "absolute", inset: 0, filter: `brightness(${0.55 + 0.45 * on}) saturate(${0.55 + 0.45 * on})` }}>{children}</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 360, background: "linear-gradient(0deg, rgba(5,7,9,.9), rgba(5,7,9,0))" }} />
      <div style={{ position: "absolute", left: 40, right: 30, bottom: 70, opacity: on, transform: `translateY(${(1 - on) * 30}px)`, fontFamily: FONT.head, fontWeight: 900, fontSize: 56, lineHeight: 1.05, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.8)" }}>{label}</div>
      <div style={{ position: "absolute", left: 40, bottom: 50, width: 120 * ramp(f, start + 10, 10), height: 8, background: C.lime }} />
    </div>
  );
};
export const Triptych: React.FC = () => {
  const f = useCurrentFrame();
  const t = (from("triptych") + FILM0 + f) / 30;
  const sw = useMemo(() => makeSwarm(900, "c7tri", { x: [-22, 22], y: 6, z: [-22, 6], heading: [1, 0.1, -0.2], spread: 0.3, speed: [0.8, 1.8] }), []);
  return (
    <WorldGrade world="none" id="c7h">
      <AbsoluteFill style={{ background: "#050607" }} />
      <Panel i={0} start={14} label={<>миллионы бегунов<br /><span style={{ color: C.lime }}>в месяц</span></>}>
        <WorldGrade world="micro" id="c7h1">
          <ThreeCanvas width={620} height={1080} gl={{ antialias: true }}>
            <CameraRig pos={[0, -1, 15 - f * 0.015]} target={[0, 1, 0]} fov={40} near={0.05} far={300} />
            <MicroBackdrop t={t} />
            <group rotation={[0, 0, Math.PI / 2 + 0.1]}><SpermSwarm swarm={sw} t={t} /></group>
          </ThreeCanvas>
        </WorldGrade>
      </Panel>
      <Panel i={1} start={76} label={<>запасные дни<br /><span style={{ color: C.lime }}>в окне</span></>}>
        <WorldGrade world="warm" amount={0.5} id="c7h2">
          <ThreeCanvas width={620} height={1080} gl={{ antialias: true, alpha: true }}>
            <CameraRig pos={[0.3, -0.2, 4.6 - (f - 76) * 0.004]} target={[0, 0.25, 0]} fov={34} />
            <GLSetup exposure={1.05} />
            <Hdri file="studio_small_09_1k.hdr" intensity={1.1} rotation={0.6} />
            <directionalLight position={[-4, 5, 6]} intensity={1.6} color="#ffe6c4" />
            <group rotation={[0.1, -0.25, 0]}><MonthDial win={[11, 6]} wk={ramp(f, 90, 20, ease.inOut)} hand={TAU * (16 / 28) + 0.04 * Math.sin(f / 9)} /></group>
          </ThreeCanvas>
        </WorldGrade>
      </Panel>
      <Panel i={2} start={119} label={<>много месяцев<br /><span style={{ color: C.lime }}>подряд</span></>}>
        <WorldGrade world="warm" amount={0.5} id="c7h3">
          <ThreeCanvas width={620} height={1080} gl={{ antialias: true, alpha: true }}>
            <CameraRig pos={[1.6, 0.9, 3.2 - (f - 119) * 0.01]} target={[-0.4, 0, -6]} fov={40} />
            <GLSetup exposure={1.05} />
            <Hdri file="studio_small_09_1k.hdr" intensity={1.1} rotation={0.6} />
            <directionalLight position={[-4, 5, 6]} intensity={1.4} color="#ffe6c4" />
            {Array.from({ length: 9 }, (_, i) => (
              <group key={i} position={[0, 0, -i * 2.3]} rotation={[0, 0.5, 0]}><MonthDial fill={0.25} win={[10 + (i % 3), 6]} /></group>
            ))}
          </ThreeCanvas>
        </WorldGrade>
      </Panel>
    </WorldGrade>
  );
};

// 7.09 «Ответ такой: стать папой трудно, потому что в одном месяце должны совпасть минимум шесть событий, и один месяц чаще
// заканчивается без результата.» — six dials (the six events of ch. 5); each needle must stop inside its lime window in the
// same month. Five lock, the sixth slides past → this month: no result (the usual outcome).
// local: «стать папой трудно» 45–72 · «в одном месяце должны совпасть» 87–145 · «минимум 6 событий» 152–177 · «без результата» 266–290.
const EVENTS = ["КИСЛОТА И СЛИЗЬ", "ТРУБА", "СОЗРЕЛА ВОВРЕМЯ", "ВСТРЕЧА В ОКНЕ", "ОПЛОДОТВОРЕНИЕ", "ЗАКРЕПЛЕНИЕ"];
const WIN = [3, 9, 15, 20, 6, 12];
const LOCK = [150, 162, 174, 186, 198, 222];
export const SixDials: React.FC = () => {
  const f = useCurrentFrame();
  const cam: Cam = { pos: [0.2, -0.75, 9.0 - f * 0.002], target: [0, -0.4, 0], fov: 34 };
  const pos = (i: number): V3 => [(i % 3) * 2.75 - 2.75, i < 3 ? 0.75 : -1.95, 0];
  const fail = ramp(f, 236, 30, ease.inOut);
  const appear = (i: number) => ramp(f, 6 + i * 5, 12, ease.back); // editor fix: dials in from the head of the shot (was 86: ~3 s of empty frame)
  const hand = (i: number) => {
    const center = ((WIN[i] + 1.5) / 28) * TAU;
    const final = i === 5 ? center + 0.95 : center;
    const L = LOCK[i];
    if (f < L - 40) return final + 14 + 0.7 * (L - 40 - f);
    const e = interpolate(f, [L - 40, L], [0, 1], clamp);
    return final + 14 * (1 - e) * (1 - e);
  };
  return (
    <WorldGrade world="warm" amount={0.5} id="c7i" top={<>
      <Statement kicker="ОТВЕТ" text={<>стать папой <span style={{ color: C.lime }}>трудно</span></>} x={110} y={50} start={42} size={64} />
      <div style={{ position: "absolute", right: 110, top: 60, textAlign: "right", opacity: ramp(f, 150, 12), fontFamily: FONT.head }}>
        <div style={{ fontWeight: 800, fontSize: 38, letterSpacing: 6, color: PAPER.warm }}>В ОДНОМ МЕСЯЦЕ · МИНИМУМ</div>
        <div style={{ fontWeight: 900, fontSize: 84, color: "#fff", lineHeight: 1 }}>6 СОБЫТИЙ</div>
      </div>
      {EVENTS.map((e, i) => {
        const p = project([pos(i)[0], pos(i)[1] - 1.18, 0.2], cam);
        const locked = f >= LOCK[i] && i < 5;
        return <div key={i} style={{ position: "absolute", left: p.x, top: p.y, transform: "translateX(-50%)", opacity: appear(i), whiteSpace: "nowrap", fontFamily: FONT.head, fontWeight: 800, fontSize: 38,
          color: locked ? "#0B0F14" : "#fff", background: locked ? C.lime : "rgba(8,10,12,.75)", padding: "6px 14px", borderRadius: 6 }}>{e}</div>;
      })}
      <div style={{ position: "absolute", inset: 0, opacity: ramp(f, 262, 12) }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 600, textAlign: "center" }}>
          <span style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 92, color: "#fff", background: "rgba(10,8,6,.78)", padding: "14px 40px", borderRadius: 10, boxShadow: "0 20px 50px rgba(0,0,0,.6)" }}>
            чаще — <span style={{ color: PAPER.warm }}>без результата</span></span>
        </div>
      </div>
    </>}>
      <AbsoluteFill style={{ background: "#0c0d10" }}>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(255,190,120,.14), rgba(0,0,0,0) 70%)" }} />
        <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
          <CameraRig {...cam} near={0.05} far={100} />
          <GLSetup exposure={1.05} />
          <Hdri file="studio_small_09_1k.hdr" intensity={1.1} rotation={0.6} />
          <directionalLight position={[-4, 5, 6]} intensity={1.6} color="#ffe6c4" />
          {EVENTS.map((_, i) => {
            const a = appear(i);
            const locked = f >= LOCK[i] && i < 5;
            return (
              <group key={i} position={pos(i)} scale={0.92 * Math.max(0.001, a)}>
                <MonthDial win={[WIN[i], 3]} hand={hand(i)} lit={locked ? ramp(f, LOCK[i], 6) * (1 - 0.6 * fail) : 0} dim={fail * (i === 5 ? 0.2 : 0.75)} />
              </group>
            );
          })}
        </ThreeCanvas>
      </AbsoluteFill>
    </WorldGrade>
  );
};

// 7.10 «Но это терпеливая статистика, без чудес и без приговоров:» — a real couple walking at sunset; plain, warm type.
// local: «терпеливая статистика» 20–40 · «без чудес» 69–80 · «без приговоров» 95–112.
export const Patience: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WorldGrade world="warm" amount={0.6} id="c7j" top={<>
      <Statement kicker="ЭТО" text={<>терпеливая <span style={{ color: C.lime }}>статистика</span></>} x={110} y={110} start={16} size={76} color={PAPER.warm} />
      <div style={{ position: "absolute", left: 110, top: 330, display: "flex", gap: 22 }}>
        {["без чудес", "без приговоров"].map((t, i) => {
          const k = ramp(f, 66 + i * 28, 10, ease.back);
          return <div key={i} style={{ opacity: k, transform: `scale(${0.7 + 0.3 * k})`, fontFamily: FONT.head, fontWeight: 900, fontSize: 48, color: "#fff", border: "3px solid rgba(255,255,255,.6)", borderRadius: 10, padding: "10px 24px", background: "rgba(10,8,6,.45)" }}>{t}</div>;
        })}
      </div>
    </>}>
      <Footage src="c7_couple.mp4" scale={[1.04, 1.1]} vignette={0.2} />
    </WorldGrade>
  );
};

// 7.11 «много попыток, запасные дни и очень длинная очередь предков, которые все успели.» — the relay line again, from the
// side; on «все успели» a lime check runs down the whole line to the horizon.
// local: «много попыток» 3–14 · «запасные дни» 39–55 · «очень длинная очередь предков» 76–116 · «которые все успели» 135–167.
export const Queue: React.FC = () => {
  const f = useCurrentFrame();
  const line = useLine();
  const k = interpolate(f, [0, 179], [0.3, 1], { ...clamp, easing: ease.inOut }); // editor r2: start nearer the line (no empty road)
  const cam: Cam = { pos: [3.2 - 1.0 * k, 1.4 + 0.9 * k, 2.5 - 8 * k], target: [-0.3, 1.0, -24 - 30 * k], fov: 36 };
  const checks = interpolate(f, [134, 172], [0, 1], { ...clamp, easing: ease.in });
  const chip = (t: string, s: number, i: number) => {
    const a = ramp(f, s, 10, ease.back);
    return <div key={i} style={{ opacity: a, transform: `scale(${0.7 + 0.3 * a})`, fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: "#0B0F14", background: C.lime, borderRadius: 8, padding: "8px 22px" }}>{t}</div>;
  };
  return (
    <WorldGrade world="paper" amount={0.25} id="c7k" top={<>
      <div style={{ position: "absolute", left: 110, top: 96, display: "flex", gap: 18 }}>{[chip("много попыток", 2, 0), chip("запасные дни", 38, 1)]}</div>
      <Statement kicker="ОЧЕНЬ ДЛИННАЯ" text="очередь предков" x={110} y={330} start={76} size={76} color={PAPER.warm} />
      <div style={{ position: "absolute", right: 110, bottom: 110, textAlign: "right", opacity: ramp(f, 134, 12) }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 96, color: "#fff", textShadow: "0 8px 26px rgba(0,0,0,.8)" }}>все <span style={{ color: C.lime }}>успели</span> ✓</div>
      </div>
    </>}>
      <Line line={line} cam={cam} link={1} checks={checks} />
    </WorldGrade>
  );
};

/** The race-bib plate as a free object (for the plate's flight between shots). */
const FlyPlate: React.FC<{ x: number; y: number; rot: number; name: string; chip: string; scale?: number }> = ({ x, y, rot, name, chip, scale = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${scale})`, display: "flex", filter: "drop-shadow(0 16px 30px rgba(0,0,0,.55))" }}>
    <div style={{ background: "#fff", color: "#0B0F14", fontFamily: FONT.head, fontWeight: 900, fontSize: 70, lineHeight: 1, padding: "11px 22px 8px" }}>{name}</div>
    <div style={{ background: C.lime, color: "#0B0F14", fontFamily: FONT.head, fontWeight: 900, fontSize: 38, display: "flex", alignItems: "center", padding: "0 15px" }}>{chip}</div>
  </div>
);

// 7.12 «Гоша проиграл забег, а вы нет.» — editor round 2 (finale tightened, one beat fewer): Гоша in the micro world, plate on;
// the plate lets go and flies out; on «а вы нет» (local 65) a new plate drops into the frame: ВЫ · ✓ ФИНИШ. No stock listener.
export const GoshaLost: React.FC = () => {
  const f = useCurrentFrame();
  const t = (from("goshaLost") + FILM0 + f) / 30;
  const cam: Cam = { pos: [1.4 - f * 0.002, 0.6, 3.2 - f * 0.004], target: [-0.3, 0, 0], fov: 34 };
  const hp = project([0.02, 0, 0], cam);
  const fly = ramp(f, 36, 22, ease.in);
  const px = hp.x + 120 + 260 * 0.5, py = hp.y - 60 - 60;
  const you = ramp(f, 63, 9, ease.out);
  return (
    <WorldGrade world="micro" id="c7l" top={<>
      <LabFrame start={-20} mag="×400" readouts={["37 °C"]} />
      {fly <= 0 ? <TrackedLabel at={{ x: hp.x, y: hp.y }} box={[200, 140]} name="ГОША" chip="№ 1" sub="проиграл забег" side="right" lead={[120, -60]} start={-30} size={70} />
        : fly < 1 ? <FlyPlate x={px + fly * 1500} y={py - fly * 300} rot={fly * 25} name="ГОША" chip="№ 1" /> : null}
      {you > 0 && <>
        <AbsoluteFill style={{ background: "rgba(2,10,12,.45)", opacity: you }} />
        <FlyPlate x={960} y={-200 + you * 740} rot={-14 * (1 - you)} name="ВЫ" chip="✓ ФИНИШ" scale={1.9} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 690, textAlign: "center", opacity: ramp(f, 70, 8), fontFamily: FONT.head, fontWeight: 900, fontSize: 72, color: "#fff",
          textShadow: "0 6px 20px rgba(0,0,0,.85)" }}>а вы — <span style={{ color: C.lime }}>нет</span></div>
      </>}
    </>}>
      <Alone cam={cam} t={t} others={0.3} />
    </WorldGrade>
  );
};
export const YouWon: React.FC = () => null;

// 7.14 «Потому что в вашей цепочке не меньше двенадцати тысяч поколений ни разу не остановились.» — the cold open's board
// («ГЛАВНОЕ ЧИСЛО … ?????????») finally settles: 12 000. Editor round 2: it opens readable (the «?» of the cold open), flips
// once, quickly, on «не меньше 12 тысяч» (local 46–90) and holds; no scramble on any held frame.
export const MainNumber: React.FC = () => {
  const f = useCurrentFrame();
  const line = useLine();
  return (
    <WorldGrade world="race" id="c7n">
      <AbsoluteFill style={{ filter: "blur(16px) brightness(.45)", transform: "scale(1.1)" }}>
        <Line line={line} cam={{ pos: [1.2, 1.6, 2], target: [0, 1.1, -40], fov: 36 }} link={1} />
      </AbsoluteFill>
      <BoardPanel title="ГЛАВНОЕ ЧИСЛО" push={interpolate(f, [0, 159], [1, 1.07], clamp)}>
        <SplitFlap text="НЕ МЕНЬШЕ" x={70} y={120} cellW={84} cellH={124} gap={9} start={42} every={2} settle={50} stagger={1} flips={2} seed="m1" />
        <SplitFlap text="12 000" from="?? ???" charset="0123456789" x={70} y={290} cellW={150} cellH={226} gap={14} start={54} every={2} settle={62} stagger={2} flips={2} seed="n" />
        <div style={{ position: "absolute", left: 70, bottom: 60, fontFamily: FONT.head, fontWeight: 800, fontSize: 52, color: "#fff", opacity: ramp(f, 76, 10) }}>
          ПОКОЛЕНИЙ <span style={{ color: C.lime }}>· НИ РАЗУ НЕ ОСТАНОВИЛИСЬ</span></div>
      </BoardPanel>
    </WorldGrade>
  );
};

// 7.15 «Кто в вашей семье дальше всех, о ком вам что-то рассказывали?» — a real old family portrait (a couple, c. 1900) on the table; the
// lens of the chapter before glides over the faces, the oldest one gets the plate «?».
export const Family: React.FC = () => {
  const f = useCurrentFrame();
  const ly = interpolate(f, [0, 120], [400, 480], { ...clamp, easing: ease.inOut });
  const lx = interpolate(f, [0, 120], [1170, 570], { ...clamp, easing: ease.inOut });
  const photo = (
    <AbsoluteFill>
      <Desk light={[40, 25]} />
      <Sheet src="img/b4/family.jpg" x={960} y={500} w={1200} h={950} rx={14} ry={0} rz={-2} border={36} paper="#e8dcc0" imgFilter="sepia(.45) contrast(1.05)" scale={1 + f * 0.0006} />
    </AbsoluteFill>
  );
  return (
    <WorldGrade world="paper" amount={0.35} id="c7o" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(10,6,3,.85) 0%, rgba(10,6,3,0) 34%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 90, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.85)", opacity: ramp(f, 4, 12) }}>
        Кто в вашей семье <span style={{ color: C.lime }}>дальше всех</span>?</div>
      <SourceCredit text="Старая семейная фотография · Pixabay / WLloydCain" />
    </>}>
      {photo}
      <Magnifier content={photo} cx={lx} cy={ly} r={170} zoom={1.6} opacity={ramp(f, 14, 12)} />
      <Dust n={36} seed="c7od" opacity={0.4} />
    </WorldGrade>
  );
};

// 7.16 «Напишите в комментариях.» — the end card, held to the last frame of the audio.
export const EndCard: React.FC = () => <EndCardB4 bg="c7_endbg.mp4" prompt="Напишите в комментариях" promptSub="Кто в вашей семье дальше всех?" />;
