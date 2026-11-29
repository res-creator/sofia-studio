import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { WorldGrade } from "../../../lib/Grade";
import { OutlineText } from "../../../lib/OutlineText";
import { HudBug, HudStat } from "../../../lib/race/Hud";
import { SplitFlap } from "../../../lib/SplitFlap";
import { WhipBlur } from "../../../lib/Transitions";
import { SourceCredit } from "../../../lib/Type";
import { CameraRig, project, type Cam } from "../../../lib/three/CameraRig";
import { AncestorWorld, handPoint, makeLine, skullPos, type Fig } from "../../../lib/b4/Ancestors";
import { clamp, lerp3, ramp, type V3 } from "../../../lib/b4/util";
import { C, FONT, PAPER, ease } from "../../../lib/theme";
import { SHOTS } from "../timeline";
import { HistCaption } from "./History";

const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
const FILM0 = 12324;
export const useLine = () => useMemo(() => makeLine(90, "anc"), []);
/** Screen-space horizon (0 bottom … 1 top) for the sky shader, from the camera. */
const horizonOf = (cam: Cam) => 1 - project([cam.pos[0], cam.pos[1], cam.pos[2] - 4000], cam).y / 1080;
const mixCam = (a: Cam, b: Cam, k: number): Cam => ({ pos: lerp3(a.pos, b.pos, k), target: lerp3(a.target, b.target, k), fov: a.fov });

/** The ancestor line rendered from a camera (one canvas; everything unlit → cheap). */
export const Line: React.FC<{ line: Fig[]; cam: Cam; link?: number; baton?: number; batonPos?: V3; batonDrop?: number; checks?: number; lift?: (i: number) => number }> = ({ line, cam, ...p }) => (
  <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }} style={{ position: "absolute", inset: 0 }}>
    <CameraRig {...cam} near={0.05} far={900} />
    <AncestorWorld line={line} horizon={horizonOf(cam)} {...p} />
  </ThreeCanvas>
);
const RELAY0: Cam = { pos: [1.35, 1.5, 1.6], target: [0, 1.15, -30], fov: 36 };
const RELAY1: Cam = { pos: [1.0, 1.85, -52], target: [0, 1.0, -130], fov: 36 };

// 6.13 «А теперь посмотрим назад.» — the race comes at us (real, broadcast HUD); on «назад» a whip-pan turns us around
// into the line of ancestors (same camera as 6.14 starts with).
export const LookBack: React.FC = () => {
  const f = useCurrentFrame();
  const line = useLine();
  return (
    <WhipBlur at={44} dur={5} id="c6whip" amount={70}>
      {f < 44 ? (
        <WorldGrade world="race" id="c6m1" top={<HudBug title="ЭСТАФЕТА · ПРЯМОЙ ЭФИР" start={-30} clockFrom={(FILM0 + from("lookBack")) / 30} />}>
          <Footage src="c6_lookback.mp4" scale={[1.04, 1.12]} vignette={0} />
        </WorldGrade>
      ) : (
        <WorldGrade world="paper" amount={0.25} id="c6m2"><Line line={line} cam={RELAY0} /></WorldGrade>
      )}
    </WhipBlur>
  );
};

// 6.14 «У каждого из нас есть непрерывная цепочка предков: ни один не остался без детей до того, как стал чьим-то родителем.»
// A relay race through time: real people (photo cut-outs) one behind another to the horizon, older and older — colour,
// sepia, engraving, silhouette. A lime line joins every hand; the glowing baton comes down the generations to the front.
// local: «непрерывная цепочка предков» 51–103 · «ни один не остался без детей» 112–165 · «чьим-то родителем» 200–229.
export const Relay: React.FC = () => {
  const f = useCurrentFrame();
  const line = useLine();
  const cam = mixCam(RELAY0, RELAY1, interpolate(f, [0, 253], [0, 1], { ...clamp, easing: ease.inOut }));
  const link = interpolate(f, [48, 150], [0, 1], { ...clamp, easing: ease.in });
  const baton = interpolate(f, [100, 240], [0.55, 0.985], { ...clamp, easing: ease.inOut });
  const now = project([line[0].x, line[0].h + 0.25, line[0].z], cam);
  return (
    <WorldGrade world="paper" amount={0.25} id="c6n" top={<>
      {now.z < 1 && <div style={{ position: "absolute", left: now.x, top: now.y, transform: "translate(-50%,-100%)", opacity: ramp(f, 4, 10) * (1 - ramp(f, 90, 10)),
        fontFamily: FONT.head, fontWeight: 900, fontSize: 40, color: "#0B0F14", background: C.lime, padding: "6px 16px" }}>СЕЙЧАС</div>}
      <HistCaption kicker="У КАЖДОГО ИЗ НАС" text="непрерывная цепочка предков" x={110} y={100} start={50} size={62} width={1100} />
      <div style={{ position: "absolute", right: 110, bottom: 110, textAlign: "right", opacity: ramp(f, 112, 12), fontFamily: FONT.head, fontWeight: 900, fontSize: 60, lineHeight: 1.08, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.8)" }}>
        ни один не остался<br />без детей <span style={{ color: C.lime }}>до того, как</span></div>
      <SourceCredit text="Люди в цепочке: фото Pixabay (KeithJJ, ThomasWolter, CikguWan)" />
    </>}>
      <Line line={line} cam={cam} link={link} baton={baton} />
    </WorldGrade>
  );
};

// 6.15 «Если считать от находок возрастом около трёхсот тысяч лет, это не меньше двенадцати тысяч поколений подряд.»
// The camera cranes up and races down the line to its end: the Jebel Irhoud skull (cast) on the road; the main number lands.
// local: «около 300 тысяч лет» 69–102 · «не меньше 12 тысяч поколений подряд» 127–185.
export const RelayFar: React.FC = () => {
  const f = useCurrentFrame();
  const line = useLine();
  const sp = skullPos(line);
  // editor round 2: open close on the line (people in frame from the first frame), not on an empty track
  const A: Cam = { pos: [2.2, 2.4, -46], target: [0, 1.3, -80], fov: 36 };
  const B: Cam = { pos: [2.4, 2.6, sp[2] + 13], target: [0, 1.7, sp[2]], fov: 36 };
  const k = interpolate(f, [0, 150], [0, 1], { ...clamp, easing: ease.inOut });
  const cam = mixCam(A, B, k);
  const s = project(sp, cam);
  const age = ramp(f, 66, 12), gen = ramp(f, 124, 12);
  return (
    <WorldGrade world="paper" amount={0.3} id="c6o" top={<>
      <div style={{ position: "absolute", left: s.x + 170, top: s.y - 150, opacity: age, clipPath: `inset(0 ${(1 - age) * 100}% 0 0)`, filter: "drop-shadow(0 10px 22px rgba(0,0,0,.5))" }}>
        <div style={{ background: "#fff", color: "#0B0F14", fontFamily: FONT.head, fontWeight: 900, fontSize: 56, padding: "10px 22px 6px" }}>ДЖЕБЕЛЬ-ИРХУД</div>
        <div style={{ background: "rgba(8,12,18,.85)", color: "#fff", fontFamily: FONT.head, fontWeight: 800, fontSize: 40, padding: "8px 22px" }}>находки: около <span style={{ color: C.lime }}>300 000</span> лет</div>
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: gen }}>
        <div style={{ position: "absolute", left: 110, top: 610, fontFamily: FONT.head, fontWeight: 800, fontSize: 40, letterSpacing: 6, color: PAPER.light, textShadow: "0 4px 14px rgba(0,0,0,.8)" }}>НЕ МЕНЬШЕ</div>
        <OutlineText text="12 000" size={230} x={110} y={790} width={1200} anchor="start" start={124} dur={12} mode="fade" stroke={8} color="#FFE7C2" />
        <div style={{ position: "absolute", left: 120, top: 950, fontFamily: FONT.head, fontWeight: 900, fontSize: 66, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.85)" }}>поколений <span style={{ color: C.lime }}>подряд</span></div>
      </div>
      <SourceCredit text="Череп Джебель-Ирхуд 1 (слепок) · Ryan Somma, CC BY-SA 2.0" />
    </>}>
      <Line line={line} cam={cam} link={1} />
    </WorldGrade>
  );
};

// 6.18 «Но мысль верна: ни одно звено цепочки не было гарантировано.» — close on one hand-off in the sepia part of the line:
// the baton slips (slow motion), falls, and is caught at the last moment.
// local: «ни одно звено» 46–75 · «не было гарантировано» 82–120.
export const BatonDrop: React.FC = () => {
  const f = useCurrentFrame();
  const line = useLine();
  const a = line[9], b = line[10];
  const ha = handPoint(a), hb = handPoint(b);
  const mid: V3 = [(ha[0] + hb[0]) / 2, (ha[1] + hb[1]) / 2, (ha[2] + hb[2]) / 2];
  const drop = f < 92 ? 0.62 * Math.sin(Math.PI / 2 * interpolate(f, [18, 92], [0, 1], { ...clamp, easing: ease.in })) : 0.62 * (1 - ramp(f, 92, 14, ease.out));
  const cam: Cam = { pos: [mid[0] + 1.6 - f * 0.002, 1.25, mid[2] + 2.6 - f * 0.004], target: [mid[0], mid[1] - 0.25, mid[2]], fov: 34 };
  const bp = project([mid[0], mid[1] - drop, mid[2]], cam);
  const br = ramp(f, 44, 10, ease.back);
  return (
    <WorldGrade world="paper" amount={0.3} id="c6p" top={<>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: Math.min(1, br), filter: "drop-shadow(0 2px 6px rgba(0,0,0,.6))" }}>
        {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => {
          const x = bp.x + sx * 120, y = bp.y + sy * 90, L = 36;
          return <path key={i} d={`M${x} ${y - sy * L}V${y}H${x - sx * L}`} stroke={C.lime} strokeWidth={6} fill="none" />;
        })}
      </svg>
      <div style={{ position: "absolute", left: bp.x + 150, top: bp.y - 40, opacity: br, fontFamily: FONT.head, fontWeight: 900, fontSize: 60, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,.85)" }}>ЗВЕНО</div>
      <div style={{ position: "absolute", left: 110, bottom: 110, opacity: ramp(f, 82, 12), fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.85)" }}>
        не было <span style={{ color: C.lime }}>гарантировано</span></div>
    </>}>
      <Line line={line} cam={cam} link={1} batonPos={mid} batonDrop={drop} />
    </WorldGrade>
  );
};

// 6.19 «Теперь собираем ответ.» — back in today's race, runners heading on; the broadcast HUD shows the next stage, flash.
export const Answer: React.FC = () => (
  <WorldGrade world="race" id="c6q" top={<>
    <HudBug title="ЗАБЕГ · ПРЯМОЙ ЭФИР" start={-30} clockFrom={(FILM0 + from("answer")) / 30} />
    <HudStat label="следующий этап" value="ОТВЕТ" x={1856} y={760} align="right" size={110} start={16} />
  </>}>
    <Footage src="c6_spect.mp4" scale={[1.02, 1.1]} vignette={0} filter="sepia(.15) saturate(1.1)" />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,190,110,.18), rgba(0,0,0,0) 60%)", mixBlendMode: "soft-light" }} />
  </WorldGrade>
);

// --- split-flap board (same physical object as the cold open's «ГЛАВНОЕ ЧИСЛО») -----------------------------------------
export const BoardPanel: React.FC<{ children: React.ReactNode; title: string; push?: number; ry?: number; rx?: number; x?: number; y?: number; w?: number; h?: number }> = ({
  children, title, push = 1, ry = -14, rx = 4, x = 210, y = 170, w = 1500, h = 740,
}) => {
  const f = useCurrentFrame();
  const sweep = ((f * 1.6) % 220) - 40;
  return (
    <AbsoluteFill style={{ transform: `scale(${push})`, perspective: 2200 }}>
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotateY(${ry}deg) rotateX(${rx}deg)`, transformStyle: "preserve-3d",
        background: "linear-gradient(180deg,#1a1d21,#0c0e10)", borderRadius: 26, boxShadow: "0 60px 120px rgba(0,0,0,.7), inset 0 2px 0 rgba(255,255,255,.08), inset 0 -3px 0 rgba(0,0,0,.6)", border: "6px solid #2a2e33" }}>
        <div style={{ position: "absolute", left: 70, top: 56, fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: C.lime, letterSpacing: 6 }}>{title}</div>
        {children}
        <div style={{ position: "absolute", inset: 0, borderRadius: 20, background: `linear-gradient(105deg, rgba(255,255,255,0) ${sweep - 12}%, rgba(255,255,255,.09) ${sweep}%, rgba(255,255,255,0) ${sweep + 12}%)` }} />
      </div>
    </AbsoluteFill>
  );
};
const Stamp: React.FC<{ text: string; x: number; y: number; start: number; rot?: number; size?: number; color?: string }> = ({ text, x, y, start, rot = -8, size = 92, color = C.crimsonBright }) => {
  const f = useCurrentFrame();
  const s = ramp(f, start, 7, ease.back);
  if (s <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${1.7 - 0.7 * s})`, opacity: Math.min(1, s * 1.5), border: `9px solid ${color}`, borderRadius: 16,
      padding: "8px 30px", fontFamily: FONT.head, fontWeight: 900, fontSize: size, color, letterSpacing: 4, whiteSpace: "nowrap", background: "rgba(10,10,12,.35)", boxShadow: "0 18px 40px rgba(0,0,0,.5)" }}>{text}</div>
  );
};
const BoardBg: React.FC = () => (
  <AbsoluteFill style={{ filter: "blur(18px) brightness(0.38) saturate(0.9)", transform: "scale(1.12)" }}>
    <Footage src="c6_spect.mp4" scale={[1.0, 1.04]} vignette={0} />
  </AbsoluteFill>
);

// 6.16 «Часто встречается число "один из четырёхсот триллионов": так мала якобы вероятность вашего рождения.»
// local: «один из 400 триллионов» 55–98 · «якобы» 162 · «вероятность вашего рождения» 172–210.
export const Board400: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WorldGrade world="race" id="c6r" top={<Stamp text="ЯКОБЫ" x={1430} y={300} start={160} />}>
      <BoardBg />
      <BoardPanel title="ЧАСТО ВСТРЕЧАЕТСЯ" push={interpolate(f, [0, 235], [1, 1.06], clamp)}>
        <SplitFlap text="1 ИЗ" x={70} y={130} cellW={112} cellH={170} gap={12} start={0} every={2} settle={8} stagger={1} flips={2} seed="b1" />
        <SplitFlap text="400 ТРЛН" x={70} y={330} cellW={150} cellH={226} gap={14} start={30} every={2} settle={44} stagger={1} flips={2} seed="b2" />
        <div style={{ position: "absolute", left: 70, bottom: 56, fontFamily: FONT.head, fontWeight: 800, fontSize: 44, color: "#fff", opacity: ramp(f, 168, 12) }}>
          ВЕРОЯТНОСТЬ <span style={{ color: C.lime }}>ВАШЕГО РОЖДЕНИЯ</span></div>
      </BoardPanel>
    </WorldGrade>
  );
};

// 6.17 «Это игра с допущениями, итог прыгает на порядки от того, что считать. Строгого измерения за ней нет.»
// Same board, closer and from the other side: the digits now never settle (orders of magnitude jump), the assumptions
// flip like switches, and the final stamp: no strict measurement.
// local: «игра с допущениями» 1–25 · «итог прыгает на порядки» 56–93 · «что считать» 103–120 · «Строгого измерения … нет» 147–190.
export const BoardJump: React.FC = () => {
  const f = useCurrentFrame();
  const chips = ["ЧТО СЧИТАТЬ?", "С КАКОГО МОМЕНТА?", "ЧЕЙ ШАНС?"];
  return (
    <WorldGrade world="race" id="c6s" top={<Stamp text="СТРОГОГО ИЗМЕРЕНИЯ НЕТ" x={960} y={935} start={150} rot={-4} size={74} color={C.lime} />}>
      <BoardBg />
      <BoardPanel title="ИГРА С ДОПУЩЕНИЯМИ" push={interpolate(f, [0, 202], [1.08, 1.16], clamp)} ry={12} rx={3} x={260} y={120}>
        <SplitFlap text="1 ИЗ" from="1 ИЗ" x={70} y={130} cellW={112} cellH={170} gap={12} seed="b1" />
        <SplitFlap text="??? ????" from="400 ТРЛН" charset="0123456789" x={70} y={330} cellW={150} cellH={226} gap={14} start={56} every={2} settle={62} stagger={1} flips={2} seed="b3" />
        <div style={{ position: "absolute", left: 70, top: 590, display: "flex", gap: 22 }}>
          {chips.map((c, i) => {
            const on = ramp(f, 30 + i * 22, 8, ease.back);
            const flip = Math.floor((f - 30 - i * 22) / 18) % 2 === 0;
            return <div key={i} style={{ opacity: on, transform: `scale(${on})`, fontFamily: FONT.head, fontWeight: 900, fontSize: 38, padding: "12px 22px", borderRadius: 8,
              color: flip ? "#0B0F14" : "#fff", background: flip ? C.lime : "rgba(255,255,255,.12)", border: "2px solid rgba(255,255,255,.25)" }}>{c}</div>;
          })}
        </div>
        <div style={{ position: "absolute", right: 70, top: 140, textAlign: "right", fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: "#fff", opacity: ramp(f, 58, 10) }}>
          ИТОГ ПРЫГАЕТ<br /><span style={{ color: C.lime }}>НА ПОРЯДКИ</span></div>
      </BoardPanel>
    </WorldGrade>
  );
};
