import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { WorldGrade } from "../../../lib/Grade";
import { OutlineText } from "../../../lib/OutlineText";
import { HudBug, HudStat } from "../../../lib/race/Hud";
import { TrackedLabel, type Track } from "../../../lib/race/TrackedLabel";
import { Bokeh, Membrane, Morula } from "../../../lib/micro/MicroScene";
import { MicroStage } from "../../../lib/micro/MicroStage";
import { CameraRig, project, type Cam } from "../../../lib/three/CameraRig";
import { GLSetup } from "../../../lib/three/env";
import { Hdri } from "../../../lib/three/Hdri";
import { Microscope } from "../../../lib/b3/Props";
import { C, FONT, PAPER, ease } from "../../../lib/theme";
import manTrack from "../../../data/c5/track_crowd_man.json";
import { SHOTS } from "../timeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const kf = (f: number, a: number, d: number, e = ease.out) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: e });
const filmT = (name: string, f: number) => (9068 + SHOTS.find((s) => s.name === name)!.from + f) / 30;
const WARM = { deep: "#0B0503", fluid: "#2E160A", haze: "#7A3F1C" };
const soft = "0 6px 24px rgba(0,0,0,.65)";

// 5.04 «Одна попытка обычно кончается ничем, и это норма.» — back in the race world: a real road race, broadcast HUD.
export const Runner: React.FC = () => (
  <WorldGrade world="race" id="c5r" top={<>
    <HudBug title="ЗАБЕГ · ЭТОТ МЕСЯЦ" start={-30} clockFrom={filmT("runner", 0) - 302.27} />
    <HudStat label="итог попытки" value="ничего" x={96} y={640} size={92} start={18} accent="rgba(255,255,255,.7)" />
    <HudStat label="и это" value="норма" x={96} y={830} size={92} start={80} />
  </>}>
    <Footage src="c5_runner.mp4" scale={[1.04, 1.12]} pan={[[20, 0], [-30, -10]]} vignette={0} />
  </WorldGrade>
);

// 5.06 «Не гарантия, не безнадёжность, обычная случайность, у которой просто много шагов.» — real dice thrown on a dark cloth;
// the words lie ON the table in perspective; the six lamps of the reel machine return as «много шагов».
export const DiceReal: React.FC = () => {
  const f = useCurrentFrame();
  const a = kf(f, 7, 10), b = kf(f, 39, 10), c = kf(f, 79, 12), d = kf(f, 125, 14);
  const dim = 1 - 0.55 * kf(f, 79, 12);
  return (
    <WorldGrade world="warm" id="c5dr" amount={0.6} top={<>
      <div style={{ position: "absolute", left: 0, right: 0, top: 90, height: 560, perspective: 1300, perspectiveOrigin: "50% 100%" }}>
        <div style={{ position: "absolute", left: 120, top: 0, width: 1700, transform: "rotateX(34deg)", transformOrigin: "50% 100%", fontFamily: FONT.head, textShadow: soft }}>
          <div style={{ fontWeight: 900, fontSize: 96, color: "#fff", opacity: a * dim, transform: `translateY(${(1 - a) * 30}px)` }}>НЕ ГАРАНТИЯ,</div>
          <div style={{ fontWeight: 900, fontSize: 96, color: "#fff", opacity: b * dim, transform: `translateY(${(1 - b) * 30}px)` }}>НЕ БЕЗНАДЁЖНОСТЬ,</div>
          <div style={{ fontWeight: 900, fontSize: 132, color: C.lime, opacity: c, transform: `translateY(${(1 - c) * 30}px)`, lineHeight: 1.05 }}>СЛУЧАЙНОСТЬ</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 140, top: 540, opacity: d, display: "flex", alignItems: "center", gap: 22, fontFamily: FONT.head, filter: "drop-shadow(0 6px 16px rgba(0,0,0,.7))" }}>
        {Array.from({ length: 6 }, (_, i) => {
          const on = kf(f, 128 + i * 5, 6);
          return <div key={i} style={{ width: 40, height: 40, borderRadius: 20, background: on > 0.5 ? C.lime : "rgba(255,255,255,.25)", boxShadow: on > 0.5 ? `0 0 24px ${C.lime}` : "none", transform: `scale(${0.7 + 0.3 * on})` }} />;
        })}
        <div style={{ fontWeight: 800, fontSize: 56, color: "#fff", marginLeft: 16 }}>у которой просто много шагов</div>
      </div>
    </>}>
      <Footage src="c5_dice_real.mp4" scale={[1.02, 1.1]} pan={[[0, 30], [0, 0]]} vignette={0.2} />
    </WorldGrade>
  );
};

// 5.08 «Это общая закономерность по группам, и про конкретного человека она ничего не говорит.» — a real crowd from above; the
// copper curve of the previous shot lies over the plaza (a statement about groups); then one person is tracked (OpenCV) and the curve fades.
export const Crowd: React.FC = () => {
  const f = useCurrentFrame();
  const draw = kf(f, 2, 30, ease.inOut), fade = 1 - kf(f, 76, 18);
  const rings = kf(f, 20, 14);
  const L = 2600;
  return (
    <WorldGrade world="warm" id="c5cr" amount={0.45} top={<>
      <div style={{ position: "absolute", right: 96, top: 76, textAlign: "right", fontFamily: FONT.head, filter: "drop-shadow(0 6px 18px rgba(0,0,0,.5))", opacity: kf(f, 6, 10) * fade }}>
        <div style={{ fontWeight: 800, fontSize: 40, color: "#2B1D10", letterSpacing: 4 }}>ОБЩАЯ ЗАКОНОМЕРНОСТЬ</div>
        <div style={{ fontWeight: 900, fontSize: 104, lineHeight: 1, color: "#1A120A" }}>по группам</div>
      </div>
    </>}>
      <Footage src="c5_crowd.mp4" scale={[1.0, 1.06]} vignette={0.2}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: fade }}>
          <defs><linearGradient id="cu" x1="0" x2="1"><stop offset="0" stopColor="#E09A5C" /><stop offset="1" stopColor="#A9582A" /></linearGradient></defs>
          {[[430, 560, 175], [985, 360, 190], [1650, 420, 170]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r * (0.9 + 0.1 * rings)} fill="rgba(255,200,140,.10)" stroke="#8A4A22" strokeWidth={5} strokeDasharray="16 12" opacity={kf(f, 20 + i * 5, 12)} />
          ))}
          <path d="M60 330 C 420 250, 820 250, 1100 420 S 1600 860, 1880 930" fill="none" stroke="rgba(40,20,8,.35)" strokeWidth={18} strokeDasharray={L} strokeDashoffset={L * (1 - draw)} transform="translate(10 22)" style={{ filter: "blur(6px)" }} />
          <path d="M60 330 C 420 250, 820 250, 1100 420 S 1600 860, 1880 930" fill="none" stroke="url(#cu)" strokeWidth={13} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - draw)} />
        </svg>
        <TrackedLabel track={manTrack as Track} offset={-69} start={76} name="ОДИН ЧЕЛОВЕК" chip="?" sub="про него график не говорит" box={[90, 170]} side="right" lead={[180, -60]} size={64} dimOthers={0.8} />
      </Footage>
    </WorldGrade>
  );
};

// 5.09 «А теперь самое неприятное. Оплодотворённая клетка делится и несколько дней плывёт к матке, где ей нужно закрепиться в стенке.»
// Warm, quiet: an instrument aperture opens on a REAL time-lapse of an early human embryo dividing (Zhan et al., PLoS ONE 2016, CC BY 4.0);
// on the right the route as a course map (the tract is always a race course): a slow dot travels «несколько дней» to «стенка».
export const Embryo: React.FC = () => {
  const f = useCurrentFrame();
  const iris = interpolate(f, [4, 64], [0, 1], { ...clamp, easing: ease.inOut });
  const R = 420 * iris, cx = 860, cy = 540;
  const route = kf(f, 118, 20, ease.inOut), dot = interpolate(f, [130, 245], [0, 1], { ...clamp, easing: ease.inOut });
  const y0 = 230, y1 = 860, rx = 1560;
  const path = `M${rx} ${y0} C ${rx + 140} ${y0 + 170}, ${rx - 160} ${y0 + 330}, ${rx} ${(y0 + y1) / 2 + 60} S ${rx + 90} ${y1 - 80}, ${rx} ${y1}`;
  const py = y0 + (y1 - y0) * dot, px = rx + 70 * Math.sin(dot * Math.PI * 2.2) * (1 - dot);
  return (
    <WorldGrade world="warm" id="c5e" top={<>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <circle cx={cx} cy={cy} r={Math.max(0, R - 4)} fill="none" stroke="rgba(255,214,160,.75)" strokeWidth={4} />
        <circle cx={cx} cy={cy} r={R + 16} fill="none" stroke="rgba(255,190,120,.22)" strokeWidth={22} />
        {[0, 1, 2, 3].map((i) => { const a = (i * Math.PI) / 2 + 0.3; return <path key={i} d={`M${cx + Math.cos(a) * (R + 34)} ${cy + Math.sin(a) * (R + 34)} L${cx + Math.cos(a) * (R + 62)} ${cy + Math.sin(a) * (R + 62)}`} stroke="rgba(255,214,160,.6)" strokeWidth={4} opacity={iris} />; })}
        <g opacity={route}>
          <path d={path} fill="none" stroke="rgba(255,226,190,.55)" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" />
          <circle cx={rx} cy={y0} r={12} fill={PAPER.warm} /><circle cx={rx} cy={y1} r={16} fill="none" stroke={PAPER.warm} strokeWidth={5} />
          <circle cx={px} cy={py} r={14} fill="#FFE2B8" style={{ filter: "drop-shadow(0 0 12px #FFB547)" }} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: rx + 40, top: y0 - 26, fontFamily: FONT.head, fontWeight: 800, fontSize: 36, color: "rgba(255,236,210,.85)", opacity: route }}>труба</div>
      <div style={{ position: "absolute", left: rx + 44, top: y1 - 24, fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: "#fff", opacity: kf(f, 188, 12) }}>стенка матки</div>
      <div style={{ position: "absolute", left: rx + 90, top: (y0 + y1) / 2 - 10, width: 260, textAlign: "left", fontFamily: FONT.head, fontWeight: 800, fontSize: 40, lineHeight: 1.1, color: "#fff", opacity: kf(f, 128, 12), textShadow: soft }}>несколько дней пути</div>
      <div style={{ position: "absolute", left: 96, top: 440, fontFamily: FONT.head, fontWeight: 900, fontSize: 72, lineHeight: 1.05, color: "#FFF1DE", opacity: kf(f, 74, 12), textShadow: soft }}>клетка<br />делится</div>
      <div style={{ position: "absolute", left: cx - 260, top: cy + R + 40, width: 520, textAlign: "center", fontFamily: FONT.small, fontWeight: 600, fontSize: 24, color: "rgba(255,230,200,.6)", opacity: iris }}>
        реальная съёмка · Zhan et al., PLoS ONE 2016 · CC BY 4.0</div>
    </>}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 80% at 40% 50%, #3A1E0E 0%, #120804 60%, #050201 100%)" }} />
      <AbsoluteFill style={{ WebkitMaskImage: `radial-gradient(circle ${Math.max(1, R)}px at ${cx}px ${cy}px, #000 ${Math.max(0, R - 6)}px, transparent ${R + 2}px)` }}>
        <div style={{ position: "absolute", left: cx - 540, top: cy - 506, width: 1080, height: 1012, transform: `scale(${1.08 - 0.06 * iris + f * 0.0002})`,
          filter: "sepia(0.85) saturate(1.5) hue-rotate(-8deg) brightness(0.95) contrast(1.12)" }}>
          <Sequence from={30} layout="none">
            <OffthreadVideo src={staticFile("footage/c5_embryo_tl.mp4")} playbackRate={0.88} muted style={{ width: 1080, height: 1012 }} />
          </Sequence>
          {f < 30 && <Img src={staticFile("c5/img/embryo_f0.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1012 }} />}
        </div>
      </AbsoluteFill>
    </WorldGrade>
  );
};

// 5.10 «Это называется имплантацией.» — warm micro world: the early embryo drifts down and nestles into a soft wall (a huge
// translucent warm membrane); a soft glow where it touches. Stylised, textbook-level.
export const Implant: React.FC = () => {
  const f = useCurrentFrame();
  const t = filmT("implant", f);
  const d = interpolate(f, [0, 46], [0, 1], { ...clamp, easing: ease.out });
  const pos: [number, number, number] = [0.3 - 0.3 * d, 1.6 - 1.75 * d, 0];
  const cam: Cam = { pos: [3.4 - f * 0.008, 0.9, 7.6 - f * 0.01], target: [0, -0.3, 0], fov: 32 };
  const c = project([0, -1.3, 0], cam);
  const glow = kf(f, 34, 18);
  return (
    <WorldGrade world="warm" id="c5i" top={<>
      <div style={{ position: "absolute", left: c.x - 420, top: c.y - 160, width: 840, height: 320, borderRadius: "50%", opacity: 0.55 * glow,
        background: "radial-gradient(ellipse, rgba(255,200,130,.75) 0%, rgba(255,160,80,.25) 40%, rgba(255,150,70,0) 70%)", mixBlendMode: "screen" }} />
      <div style={{ position: "absolute", left: 96, bottom: 96, fontFamily: FONT.head, textShadow: soft }}>
        <div style={{ fontWeight: 800, fontSize: 40, color: PAPER.warm, letterSpacing: 4, opacity: kf(f, 6, 10) }}>ЭТО НАЗЫВАЕТСЯ</div>
        <div style={{ fontWeight: 900, fontSize: 124, color: "#FFF4E2", lineHeight: 1, opacity: kf(f, 24, 12), transform: `translateY(${(1 - kf(f, 24, 12)) * 20}px)` }}>ИМПЛАНТАЦИЯ</div>
      </div>
    </>}>
      <MicroStage cam={cam} t={t} palette={WARM} caustic={0.5} warm={1.7} backBlur={6} exposure={1.05}
        back={<Membrane r={40} pos={[0, -41.3, -6]} t={t} core="#5A2A16" rim="#FFC890" warm="#FFB547" opacity={0.9} grain={0.8} pow={1.6} seg={128} base={0.35} />}
        front={<>
          <Membrane r={40} pos={[0, -41.3, 0]} t={t} core="#6A3018" rim="#FFD2A0" warm="#FFB547" opacity={0.75} grain={0.9} pow={1.4} seg={160} base={0.3} />
          <Morula t={t} pos={pos} r={1.15} seed="imp" />
          <Bokeh t={t} focus={8} blur={0.5} n={260} box={[40, 20, 30]} center={[0, 2, -6]} size={1.1} amber={0.8} />
        </>} />
    </WorldGrade>
  );
};

// 5.11 «После неё около трети беременностей, выявленных по гормону, заканчиваются потерей, чаще всего так рано, что о них не узнают.»
// Visual rhyme with the cold open (0.15): the same three embryos in the same composition; the third quietly loses focus.
// Voice (local): «После неё» 7–36 · «около трети» 36–66 · «беременностей» 66–81 · «выявленных по гормону» 74–114 · «заканчиваются потерей»
// 118–162 · «чаще всего так рано, что о них не узнают» 166–249.
export const Third: React.FC = () => {
  const f = useCurrentFrame();
  const t = filmT("third", f);
  const cam: Cam = { pos: [0.6 + f * 0.002, 0.6, 14.4 + f * 0.004], target: [0.6 + f * 0.002, 0.1, 0], fov: 34 };
  const lose = interpolate(f, [120, 170], [0, 1], { ...clamp, easing: ease.inOut });
  const xs = [1.3, 4.1, 6.9];
  const appear = (i: number) => interpolate(f, [2 + i * 5, 16 + i * 5], [0, 1], { ...clamp, easing: ease.out });
  const third: [number, number, number] = [xs[2] + 0.6 * lose, 0.3 * lose, -5.5 * lose];
  const k1 = kf(f, 76, 12);
  const bar = kf(f, 166, 22);
  const tag = kf(f, 176, 12, ease.back);
  return (
    <WorldGrade world="warm" id="c5o" top={<>
      <div style={{ position: "absolute", left: 120, top: 120, fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "rgba(255,236,210,.75)", letterSpacing: 4, opacity: kf(f, 8, 10) }}>ПОСЛЕ ИМПЛАНТАЦИИ</div>
      <div style={{ position: "absolute", left: 120, top: 190, fontFamily: FONT.head, fontWeight: 900, fontSize: 52, color: PAPER.warm, letterSpacing: 4, opacity: kf(f, 36, 10) }}>ОКОЛО</div>
      <OutlineText text="1/3" size={330} x={470} y={470} width={900} start={40} dur={12} mode="fade" stroke={9} color="#FFE7C2" />
      <div style={{ position: "absolute", left: 120, top: 680, fontFamily: FONT.head, fontWeight: 800, fontSize: 50, color: "#fff", textShadow: soft, opacity: kf(f, 64, 12) }}>беременностей,</div>
      <div style={{ position: "absolute", left: 120, top: 748, opacity: k1, transform: `translateX(${(1 - k1) * -24}px)` }}>
        <div style={{ display: "inline-block", fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "#1A0E06", background: PAPER.warm, padding: "8px 18px", borderRadius: 6 }}>выявленных по гормону</div>
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 930, height: 120, opacity: bar }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 46, height: 8, background: "rgba(255,255,255,.28)", borderRadius: 4, transform: `scaleX(${bar})`, transformOrigin: "0 50%" }} />
        <div style={{ position: "absolute", left: 0, width: "12%", top: 40, height: 20, background: PAPER.warm, borderRadius: 10, boxShadow: `0 0 30px ${PAPER.warm}`, transform: `scaleX(${bar})`, transformOrigin: "0 50%" }} />
        <div style={{ position: "absolute", left: 0, top: 76, fontFamily: FONT.head, fontWeight: 700, fontSize: 30, color: "rgba(255,255,255,.7)" }}>начало срока</div>
        <div style={{ position: "absolute", left: 0, top: -44, transform: `translateY(${(1 - tag) * 20}px)`, opacity: tag, fontFamily: FONT.head, fontWeight: 900, fontSize: 44,
          color: "#fff", whiteSpace: "nowrap", textShadow: "0 4px 14px rgba(0,0,0,.8)" }}>так рано, что о них не узнают</div>
      </div>
    </>}>
      <MicroStage cam={cam} t={t} palette={WARM} caustic={0.55} warm={1.6} backBlur={7} exposure={1.05}
        back={<Morula t={t} pos={third} r={1.25} opacity={appear(2) * lose} seed="m3" />}
        front={<>
          <Morula t={t} pos={[xs[0], 0.1, 0]} r={1.25} opacity={appear(0)} seed="m1" />
          <Morula t={t} pos={[xs[1], -0.15, 0.3]} r={1.25} opacity={appear(1)} seed="m2" />
          <Morula t={t} pos={third} r={1.25} opacity={appear(2) * (1 - lose)} seed="m3" />
          <Bokeh t={t} focus={14.6} blur={0.5} n={260} box={[40, 20, 30]} center={[2, 0, -4]} size={1.1} amber={0.7} />
        </>} />
    </WorldGrade>
  );
};

// 5.12 «Такие потери случаются часто и не зависят ни от чьих действий.» — a dandelion in the wind: nature casts many seeds; quiet.
export const Dandelion: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WorldGrade world="warm" id="c5dn" amount={0.6} top={
      <div style={{ position: "absolute", right: 110, bottom: 110, textAlign: "right", fontFamily: FONT.head, textShadow: soft }}>
        <div style={{ fontWeight: 800, fontSize: 44, color: "rgba(255,244,226,.92)", opacity: kf(f, 10, 14) }}>такие потери случаются часто</div>
        <div style={{ fontWeight: 900, fontSize: 76, lineHeight: 1.05, color: "#fff", opacity: kf(f, 70, 16), transform: `translateY(${(1 - kf(f, 70, 16)) * 16}px)` }}>и не зависят<br />ни от чьих действий</div>
      </div>
    }>
      <Footage src="c5_dandelion.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, -6]]} vignette={0.25} />
    </WorldGrade>
  );
};

// 5.13 «Если с кем-то это случилось, виноватых тут нет.» — a couple walking at dusk (silhouettes, backs); the words sit in the sky.
export const Couple: React.FC = () => {
  const f = useCurrentFrame();
  const k = kf(f, 60, 18);
  return (
    <WorldGrade world="warm" id="c5cp" amount={0.5} top={
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 128, color: "#fff",
        letterSpacing: 4, opacity: k, transform: `translateY(${(1 - k) * 14}px)`, textShadow: "0 8px 40px rgba(80,40,20,.45)" }}>виноватых нет</div>
    }>
      <Footage src="c5_couple.mp4" scale={[1.06, 1.12]} pan={[[0, 10], [-20, 10]]} vignette={0.15} />
    </WorldGrade>
  );
};

// 5.14 «Всё это общая картина, не диагноз.» — golden-hour landscape from above; a viewfinder opens out to the whole picture.
export const Fields: React.FC = () => {
  const f = useCurrentFrame();
  const o = kf(f, 0, 40, ease.inOut);
  const w = 520 + (1720 - 520) * o, h = 300 + (920 - 300) * o, x = 960 - w / 2, y = 540 - h / 2, L = 70;
  const nd = kf(f, 60, 12);
  return (
    <WorldGrade world="race" id="c5f" amount={0.6} top={<>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 3px 8px rgba(0,0,0,.5))" }}>
        <path d={`M${x} ${y + L}V${y}H${x + L} M${x + w - L} ${y}H${x + w}V${y + L} M${x + w} ${y + h - L}V${y + h}H${x + w - L} M${x + L} ${y + h}H${x}V${y + h - L}`} fill="none" stroke="#fff" strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", left: x + 40, top: y + 34, fontFamily: FONT.head, textShadow: soft }}>
        <div style={{ fontWeight: 900, fontSize: 100, color: "#fff", opacity: kf(f, 6, 12), lineHeight: 1 }}>общая картина</div>
        <div style={{ fontWeight: 900, fontSize: 100, color: "#fff", opacity: nd, lineHeight: 1.1, transform: `translateX(${(1 - nd) * -20}px)` }}>
          <span style={{ textDecoration: "none", borderBottom: `10px solid ${PAPER.warm}` }}>не диагноз</span></div>
      </div>
    </>}>
      <Footage src="c5_fields.mp4" scale={[1.12, 1.02]} vignette={0.15} />
    </WorldGrade>
  );
};

// 5.15 «Бесплодием врачи называют отсутствие беременности после года попыток,» — twelve paper month pages flip one after another.
const MONTHS = ["ЯНВ", "ФЕВ", "МАР", "АПР", "МАЙ", "ИЮН", "ИЮЛ", "АВГ", "СЕН", "ОКТ", "НОЯ", "ДЕК"];
export const Year: React.FC = () => {
  const f = useCurrentFrame();
  const yr = kf(f, 94, 18, ease.inOut);
  return (
    <WorldGrade world="paper" id="c5y" amount={0.5} top={<>
      <div style={{ position: "absolute", left: 96, top: 70, fontFamily: FONT.head, textShadow: soft }}>
        <div style={{ fontWeight: 900, fontSize: 118, color: "#FFF4E2", lineHeight: 1, opacity: kf(f, 6, 12) }}>БЕСПЛОДИЕ</div>
        <div style={{ fontWeight: 800, fontSize: 46, color: "rgba(255,240,220,.9)", marginTop: 12, opacity: kf(f, 30, 12) }}>так врачи называют: нет беременности</div>
        <div style={{ fontWeight: 900, fontSize: 64, color: "#fff", marginTop: 6, opacity: kf(f, 92, 12) }}>после <span style={{ color: C.lime }}>года</span> попыток</div>
      </div>
    </>}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 80% at 50% 70%, #4a3420 0%, #1a1008 70%, #0b0603 100%)" }} />
      <AbsoluteFill style={{ perspective: 1800, perspectiveOrigin: "50% 30%" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformStyle: "preserve-3d", transform: `rotateX(28deg) translateY(${130 - f * 0.4}px) translateZ(${-60 + f * 0.6}px)` }}>
          {MONTHS.map((m, i) => {
            const col = i % 6, row = Math.floor(i / 6);
            const flip = kf(f, 14 + i * 7, 9, ease.inOut);
            const x = 250 + col * 245, y = 420 + row * 300;
            return (
              <div key={i} style={{ position: "absolute", left: x, top: y, width: 210, height: 250, transformStyle: "preserve-3d" }}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#F6EEDD,#E3D5B8)", borderRadius: 8, boxShadow: "0 30px 40px rgba(0,0,0,.45)" }}>
                  <div style={{ height: 56, background: "#8E3B22", borderRadius: "8px 8px 0 0", color: "#FFF4E2", fontFamily: FONT.head, fontWeight: 900, fontSize: 38, display: "flex", alignItems: "center", justifyContent: "center" }}>{m}</div>
                  <div style={{ textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 100, color: "rgba(43,29,16,.55)", marginTop: 26, opacity: flip }}>—</div>
                </div>
                {flip < 1 && (
                  <div style={{ position: "absolute", left: 0, top: 56, width: 210, height: 194, transformOrigin: "50% 0", transform: `rotateX(${flip * 175}deg)`, background: "linear-gradient(180deg,#FBF5E8,#E8DCC2)",
                    borderRadius: "0 0 8px 8px", backfaceVisibility: "hidden", boxShadow: `0 ${10 + 30 * flip}px 30px rgba(0,0,0,${0.15 + 0.25 * flip})` }}>
                    <div style={{ textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 110, color: "rgba(43,29,16,.75)", marginTop: 30 }}>{i + 1}</div>
                  </div>
                )}
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 250, top: 1000, height: 12, width: (245 * 5 + 210) * yr, background: C.lime, boxShadow: `0 0 24px ${C.lime}`, borderRadius: 6 }} />
        </div>
      </AbsoluteFill>
    </WorldGrade>
  );
};

// 5.16 «и с этим сталкивается примерно каждый шестой.» — six real people (rembg cut-outs of licensed photos) in warm light; one of them
// is lit a little warmer. Quiet, respectful, no red.
const PEOPLE = [1851571, 10581269, 537136, 4654734, 657753, 1867092];
export const Six: React.FC = () => {
  const f = useCurrentFrame();
  const lit = kf(f, 52, 18, ease.inOut);
  const push = 1 + f * 0.0007;
  return (
    <WorldGrade world="warm" id="c5s" amount={0.6} top={
      <div style={{ position: "absolute", left: 0, right: 0, top: 64, textAlign: "center", fontFamily: FONT.head, textShadow: soft }}>
        <div style={{ fontWeight: 800, fontSize: 44, color: PAPER.warm, letterSpacing: 5, opacity: kf(f, 36, 10) }}>ПРИМЕРНО</div>
        <div style={{ fontWeight: 900, fontSize: 122, color: "#fff", lineHeight: 1, opacity: kf(f, 46, 12) }}>КАЖДЫЙ ШЕСТОЙ</div>
      </div>
    }>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 75%, #6A4022 0%, #2A170B 55%, #0C0603 100%)" }} />
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: random(`sx${i}`) * 1920 - 100, top: 120 + random(`sy${i}`) * 500, width: 180, height: 180, borderRadius: "50%", filter: "blur(10px)",
          background: "radial-gradient(circle, rgba(255,200,130,.22), rgba(255,170,90,0) 70%)" }} />
      ))}
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 100%" }}>
        {PEOPLE.map((id, i) => {
          const x = 235 + i * 290, isLit = i === 3;
          const a = kf(f, i * 3, 12);
          const dim = isLit ? 1 : 1 - 0.38 * lit;
          return (
            <div key={id} style={{ position: "absolute", left: x, bottom: -20, transform: `translateX(-50%) translateY(${(1 - a) * 40}px)`, opacity: a }}>
              {isLit && <div style={{ position: "absolute", left: "50%", top: "40%", width: 520, height: 620, transform: "translate(-50%,-50%)", borderRadius: "50%", opacity: lit,
                background: "radial-gradient(ellipse, rgba(255,196,120,.55) 0%, rgba(255,170,90,.18) 45%, rgba(255,170,90,0) 70%)" }} />}
              <Img src={staticFile(`c5/img/por_${id}.png`)} style={{ position: "relative", height: 640, filter: `brightness(${0.78 * dim + (isLit ? 0.3 * lit : 0)}) saturate(${0.75 + (isLit ? 0.25 * lit : 0)}) sepia(${isLit ? 0.1 : 0.25}) drop-shadow(${isLit ? `0 0 ${18 * lit}px rgba(255,190,110,.8)` : "0 20px 30px rgba(0,0,0,.4)"})` }} />
            </div>
          );
        })}
      </AbsoluteFill>
    </WorldGrade>
  );
};

// 5.17 «Но откуда мы всё это знаем?» — a vintage brass microscope (Poly Haven CC0, PBR + HDRI) in warm paper light; the camera rises
// towards its eyepiece; П7 smear to white into chapter 6 «ВЗГЛЯД В ПРОШЛОЕ».
export const Question: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 127], [0, 1], { ...clamp, easing: ease.inOut });
  const a = 0.9 - 0.6 * k;
  const r = 7.4 - 1.8 * k;
  const cam: Cam = { pos: [0.4 + Math.sin(a) * r, 1.9 + 1.2 * k, Math.cos(a) * r], target: [0.4, 1.5 + 0.6 * k, 0], fov: 30 };
  const sm = interpolate(f, [100, 127], [0, 1], { ...clamp, easing: ease.in });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: sm > 0.02 ? `blur(${sm * 10}px) brightness(${1 + sm * 1.6})` : undefined, transform: `translateX(${sm * 160}px) scaleX(${1 + sm * 0.25})` }}>
        <WorldGrade world="paper" id="c5q" amount={0.6} top={
          <div style={{ position: "absolute", left: 96, top: 380, width: 900, fontFamily: FONT.head, textShadow: soft }}>
            <div style={{ fontWeight: 800, fontSize: 48, color: PAPER.warm, letterSpacing: 4, opacity: kf(f, 4, 10) }}>НО ОТКУДА</div>
            <div style={{ fontWeight: 900, fontSize: 112, color: "#FFF4E2", lineHeight: 1.02, opacity: kf(f, 12, 14), transform: `translateY(${(1 - kf(f, 12, 14)) * 18}px)` }}>мы всё это знаем?</div>
          </div>
        }>
          <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 70% at 68% 45%, #5a3c1e 0%, #22150a 55%, #080503 100%)" }} />
          {Array.from({ length: 40 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: (random(`qd${i}`) * 1920 + f * (0.3 + random(`qv${i}`))) % 1920, top: (random(`qy${i}`) * 1080 - f * 0.4 * random(`qw${i}`) + 1080) % 1080,
              width: 3 + random(`qs${i}`) * 4, height: 3 + random(`qs${i}`) * 4, borderRadius: "50%", background: "rgba(255,220,170,.35)", filter: "blur(1px)" }} />
          ))}
          <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
            <CameraRig {...cam} />
            <GLSetup exposure={1.1} />
            <Hdri file="brown_photostudio_02_1k.hdr" intensity={1.1} rotation={1.4 + f * 0.004} />
            <directionalLight position={[-3, 6, 4]} intensity={2.2} color="#ffe0b0" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
            <directionalLight position={[4, 3, -4]} intensity={1.4} color="#9fc8ff" />
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.5, 0, 0]} receiveShadow><circleGeometry args={[6, 64]} /><shadowMaterial opacity={0.45} /></mesh>
            <group position={[1.5, 0, 0]} rotation={[0, -0.5, 0]}><Microscope size={3.0} /></group>
          </ThreeCanvas>
        </WorldGrade>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#FFF6E8", opacity: interpolate(f, [114, 127], [0, 0.85], clamp) }} />
    </AbsoluteFill>
  );
};
