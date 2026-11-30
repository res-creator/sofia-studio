// Chapter 2 ГДЕ ДЕТИ — map (3D), figurines (3D), real footage with graphics inside, green-screen phone with our app.
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Footage } from "../../../lib/Footage";
import { CounterPlate } from "../../../lib/CounterPlate";
import { LimeNumber, SourceCredit } from "../../../lib/Type";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { StudioBackground, Vignette, Grain } from "../../../lib/Backgrounds";
import { TrackedLabel, type Track } from "../../../lib/race/TrackedLabel";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { C, FONT, ease } from "../../../lib/theme";
import { HgGrade, Caption } from "../../../lib/hg/Grade";
import { PersonaCard } from "../../../lib/hg/Persona";
import { Silhouette } from "../../../lib/hg/Silhouette";
import { HG, PERSONA, clamp } from "../../../lib/hg/theme";
import { ChinaMap3D, arcApex, mw } from "../../../lib/hg/a/ChinaMap3D";
import { Pyramid421, SHELF } from "../../../lib/hg/a/Figurines3D";
import { FigureRow, GhostHelper, GreenPhone } from "../../../lib/hg/a/Kit2D";
import { OrderButtonScreen, SubscribeScreen } from "../../../lib/hg/a/Screens";
import MAP from "../../../data/hg/china_map.json";
import scr1 from "../../../data/hg/h2_green1_screen.json";
import scr2 from "../../../data/hg/h2_green2_screen.json";

const lerp3 = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t) as [number, number, number];

// 2.01 card over the high-speed rail (distance).
export const Card: React.FC = () => <ChapterCardV2 number="2" title="Где дети" bg={<Footage src="hg/h2_hsr.mp4" vignette={0} scale={[1.1, 1.12]} />} />;

/** Label pinned to a projected 3D point. */
const Tag: React.FC<{ p: { x: number; y: number }; text: string; color: string; o: number; size?: number; dark?: boolean }> = ({ p, text, color, o, size = 50, dark }) => (
  <div style={{ position: "absolute", left: p.x, top: p.y, transform: `translate(-50%, -100%) translateY(${(1 - o) * 12}px)`, opacity: o, background: color, color: dark ? "#0b0f14" : "#fff",
    fontFamily: FONT.head, fontWeight: 900, fontSize: size, padding: "6px 20px", borderRadius: 12, whiteSpace: "nowrap", boxShadow: "0 10px 22px rgba(0,0,0,.45)" }}>{text}</div>
);

/** Rolling lime counter with ru spaces. */
const Roll: React.FC<{ f: number; at: number; dur: number; to: number; suffix: string; x: number; y: number; size: number; anchor?: "left" | "center" }> = ({ f, at, dur, to, suffix, x, y, size, anchor = "left" }) => {
  const k = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.out });
  const o = interpolate(f, [at - 4, at + 2], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: anchor === "center" ? "translateX(-50%)" : undefined, opacity: o, fontFamily: FONT.head, fontWeight: 800, fontSize: size, lineHeight: 1,
      color: C.lime, WebkitTextStroke: `${size * 0.06}px ${C.limeOutline}`, paintOrder: "stroke fill", fontVariantNumeric: "tabular-nums", textShadow: "0 8px 20px rgba(0,0,0,.6)", whiteSpace: "nowrap" }}>
      {Math.round(to * k)}{suffix}</div>
  );
};

// 2.02 SP8 «Карта семьи» (3D) — «Сына зовут Вэй, и живёт он за тысячу километров. По переписи 20-го года почти 376 миллионов»
export const ChinaMap: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [96, 176], [0, 1], { ...clamp, easing: ease.inOut });
  const d = f / 225;
  const cam: Cam = {
    pos: lerp3([1.55 + 0.25 * d, 3.0, 3.6], [0.1, 7.4, 5.9], t),
    target: lerp3([0.75, 0, 0.55], [-0.2, 0, 0.35], t),
    fov: 34,
  };
  const M = MAP as any;
  const pz = project(mw(M.zhao, 0.5), cam), pw = project(mw(M.wei, 0.5), cam), pa = project(arcApex(M.zhao, M.wei, 0.32), cam);
  const tagsO = interpolate(f, [96, 120], [1, 0], clamp);
  const km = interpolate(f, [70, 80], [0, 1], { ...clamp, easing: ease.back });
  const lab = interpolate(f, [178, 190], [0, 1], { ...clamp, easing: ease.out });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #0b2234, #03101b 70%)" }}>
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }} style={{ position: "absolute", inset: 0 }}>
        <ChinaMap3D f={f} cam={cam} weiAt={14} arcAt={36} massAt={122} />
      </ThreeCanvas>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 75% at 50% 50%, rgba(0,0,0,0) 50%, rgba(1,4,10,.6) 100%)" }} />
      <Tag p={pz} text="МАМА" color={PERSONA.zhao} o={tagsO} dark />
      <Tag p={pw} text="ВЭЙ" color={PERSONA.wei} o={Math.min(tagsO, interpolate(f, [16, 24], [0, 1], clamp))} dark />
      <div style={{ position: "absolute", left: pa.x, top: pa.y - 30, transform: `translate(-50%, -100%) scale(${km})`, opacity: tagsO }}>
        <LimeNumber text="1 000 км" x={0} y={0} size={96} start={70} perChar={1.2} anchor="center" style={{ position: "relative", transform: "none" }} />
      </div>
      <PersonaCard x={1220} y={690} w={580} kind="man" tint={PERSONA.wei} kicker="СЫН" title="ВЭЙ" sub="за 1000 км" tag="ПЕРСОНАЖ ВЫМЫШЛЕН" start={14} from={[300, 0]} rot={2} dark />
      <div style={{ position: "absolute", left: 100, top: 760, opacity: lab }}>
        <Roll f={f} at={170} dur={26} to={376} suffix=" млн" x={0} y={0} size={150} />
        <div style={{ marginTop: 170, fontFamily: FONT.head, fontWeight: 800, fontSize: 50, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,.8)" }}>живут не в своём городе · перепись 2020</div>
      </div>
      <SourceCredit text="Карта: Sentinel-2 cloudless 2016, s2maps.eu, EOX (CC BY 4.0) · Госстат КНР, перепись 2020: 375,8 млн" />
    </AbsoluteFill>
  );
};

// 2.03 «китайцев жили не в том городе, где прописаны.» — commuters in a long corridor; tag НЕ ПО ПРОПИСКЕ.
export const Commuters: React.FC = () => (
  <HgGrade world="city" id="b203" top={<Caption x={100} y={96} kicker="376 МЛН ЧЕЛОВЕК" main="НЕ ТАМ, ГДЕ ПРОПИСАНЫ" size={80} />}>
    <Footage src="hg/h2_commuters.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -10]]} vignette={0} />
  </HgGrade>
);

// 2.04 «Это больше, чем всё население США.» — two physical bars grow over the blurred corridor.
export const UsaBars: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 14], [0, 1], { ...clamp, easing: ease.out });
  const b = interpolate(f, [44, 60], [0, 1], { ...clamp, easing: ease.out });
  const W = 1400;
  const bar = (w: number, k: number, col: string, label: string, val: string, y: number, ink: string) => (
    <div style={{ position: "absolute", left: 160, top: y }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 56, color: "#fff", marginBottom: 14, textShadow: "0 4px 14px rgba(0,0,0,.7)" }}>{label}</div>
      <div style={{ width: w * k, height: 130, borderRadius: 18, background: col, boxShadow: "0 20px 40px rgba(0,0,0,.45), inset 0 -10px 0 rgba(0,0,0,.12)", display: "flex", alignItems: "center",
        justifyContent: "flex-end", paddingRight: 30, boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 84, color: ink, opacity: k > 0.6 ? 1 : 0, whiteSpace: "nowrap" }}>{val}</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: "blur(16px) brightness(0.5)", transform: "scale(1.1)" }}><Footage src="hg/h2_commuters.mp4" vignette={0} startFrom={80} /></AbsoluteFill>
      {bar(W, a, C.lime, "Китай: живут не по прописке", "376 млн", 250, "#111")}
      {bar(W * (340 / 376), b, "#ffffff", "США: всё население", "≈ 340 млн", 560, "#111")}
      <Vignette strength={0.3} />
      <Grain id="g204" opacity={0.03} />
    </AbsoluteFill>
  );
};

// 2.05 «Добавьте политику одного ребёнка, которая действовала с 80-го по 15-й год.» — one swing in an empty playground;
// years 1980 → 2015 on silver plates.
export const OneChild: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [36, 46], [0, 1], { ...clamp, easing: ease.out });
  return (
    <HgGrade world="city" id="b205" top={<>
      <Caption x={100} y={96} kicker="ПОЛИТИКА" main="ОДИН РЕБЁНОК" size={96} o={o} dy={(1 - o) * 16} />
      <CounterPlate x={1270} y={820} text="1980" from="1960" start={104} rollDur={14} size={100} caption="с" />
      <CounterPlate x={1640} y={820} text="2015" from="1980" start={136} rollDur={14} size={100} caption="по" />
    </>}>
      <Footage src="hg/h2_swing.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </HgGrade>
  );
};

// 2.06 SP9 «4-2-1» (3D) — «Получилась схема 4-2-1: четыре бабушки и дедушки, двое родителей, один ребёнок.»
export const Pyramid: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 210], [0, 1], { ...clamp, easing: ease.inOut });
  const ang = 0.5 - 0.5 * t;
  const cam: Cam = { pos: [Math.sin(ang) * 5.4, 1.75 + 0.25 * t, Math.cos(ang) * 5.4], target: [0.2, 1.3, 0], fov: 38 };
  const at: [number, number, number] = [80, 137, 174];
  const rows: [number, string, string, number][] = [[SHELF.top + 1.0, "4", "бабушки и дедушки", at[0]], [SHELF.mid + 0.95, "2", "родителя", at[1]], [SHELF.ped + 0.75, "1", "ребёнок", at[2]]];
  const big = interpolate(f, [30, 40], [0, 1], { ...clamp, easing: ease.back });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#e9ecef,#cfd5db)" }}>
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }} style={{ position: "absolute", inset: 0 }} shadows>
        <Pyramid421 f={f} cam={cam} at={[-14, at[1], at[2]]} />
      </ThreeCanvas>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 80% at 50% 50%, rgba(0,0,0,0) 55%, rgba(60,70,80,.28) 100%)" }} />
      <div style={{ position: "absolute", left: 100, top: 90, transform: `scale(${0.85 + 0.15 * big})`, transformOrigin: "0 0" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, letterSpacing: 4, color: "rgba(27,32,39,.7)" }}>СХЕМА</div>
        <LimeNumber text="4-2-1" x={0} y={0} size={160} start={-20} perChar={0.1} style={{ position: "relative", transform: "none" }} />
      </div>
      {rows.map(([y, n, l, a], i) => {
        const p = project([1.5 - i * 0.35, y - 0.55, 0], cam);
        const k = interpolate(f, [a + 4, a + 12], [0, 1], { ...clamp, easing: ease.out });
        return (
          <div key={i} style={{ position: "absolute", left: Math.min(p.x + 40, 1260), top: p.y, transform: `translate(${(1 - k) * 30}px, -50%)`, opacity: k, display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 90, height: 6, background: HG.studioInk }} />
            <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 96, color: i === 2 ? PERSONA.lin : i === 0 ? "#B8792A" : HG.studioInk }}>{n}</div>
            <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 48, color: HG.studioInk }}>{l}</div>
          </div>
        );
      })}
      <Grain id="g206" opacity={0.02} />
    </AbsoluteFill>
  );
};

// 2.07 «Если четверо старших заболеют в один месяц,» — a hospital IV in the dark; four amber elders light up one by one.
export const Sick: React.FC = () => {
  const f = useCurrentFrame();
  const cal = interpolate(f, [64, 72], [0, 1], { ...clamp, easing: ease.back });
  return (
    <HgGrade world="night" id="b207" top={<>
      <FigureRow x={110} y={560} n={4} lit={4} at={14} h={360} gap={0.5} kinds={["elder", "elderMan"]} tint={PERSONA.zhao} dim="rgba(255,255,255,.25)" />
      <Caption x={110} y={96} main="ЧЕТВЕРО ЗАБОЛЕЛИ" size={88} />
      <div style={{ position: "absolute", left: 1320, top: 640, transform: `scale(${cal}) rotate(-4deg)`, background: "#fff", borderRadius: 18, overflow: "hidden", width: 400, boxShadow: "0 24px 40px rgba(0,0,0,.5)" }}>
        <div style={{ background: C.crimsonBright, color: "#fff", fontFamily: FONT.head, fontWeight: 900, fontSize: 44, padding: "10px 0", textAlign: "center" }}>ОДИН МЕСЯЦ</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6, padding: 18 }}>
          {Array.from({ length: 28 }, (_, i) => <div key={i} style={{ height: 34, borderRadius: 6, background: [3, 9, 16, 22].includes(i) ? C.crimsonBright : "#E4E7EB" }} />)}
        </div>
      </div>
    </>}>
      <Footage src="hg/h2_iv.mp4" scale={[1.04, 1.1]} vignette={0} filter="brightness(1.2)" />
    </HgGrade>
  );
};

// 2.08 «паре посередине придётся не раздвоиться, а расчетвериться.» — light studio: the parents in the middle, four elders in the
// corners; each parent splits into ghost copies heading to the four corners.
export const FourWays: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1.0, 1.05], clamp);
  const two = interpolate(f, [44, 56], [0, 1], { ...clamp, easing: ease.out });
  const four = interpolate(f, [78, 96], [0, 1], { ...clamp, easing: ease.out });
  const corners: [number, number][] = [[230, 250], [1530, 250], [230, 620], [1530, 620]];
  const strike = interpolate(f, [70, 78], [0, 1], clamp);
  const word = interpolate(f, [82, 92], [0, 1], { ...clamp, easing: ease.back });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioBackground />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        {corners.map(([x, y], i) => (
          <div key={i} style={{ position: "absolute", left: x, top: y }}><Silhouette kind={i % 2 ? "elderMan" : "elder"} tint={PERSONA.zhao} height={300} shadow={false} /></div>
        ))}
        {[-1, 1].map((sd) => (
          <React.Fragment key={sd}>
            {corners.map(([x, y], i) => {
              const tx = 860 + sd * 60, ty = 420;
              const k = i < 2 ? Math.max(four, sd < 0 ? (i === 0 ? two : 0) : (i === 1 ? two : 0)) : four;
              const gx = tx + (x + 60 - tx) * 0.62 * k, gy = ty + (y - ty) * 0.62 * k;
              return k > 0.02 ? <div key={i} style={{ position: "absolute", left: gx, top: gy, opacity: 0.45 * Math.min(1, k * 2) }}><Silhouette kind={sd < 0 ? "young" : "man"} tint="#ffffff" height={280} shadow={false} /></div> : null;
            })}
            <div style={{ position: "absolute", left: 860 + sd * 60, top: 420 }}><Silhouette kind={sd < 0 ? "young" : "man"} tint="#ffffff" height={300} shadow={false} /></div>
          </React.Fragment>
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center" }}>
          <span style={{ position: "relative", fontFamily: FONT.head, fontWeight: 900, fontSize: 72, color: HG.studioInk, opacity: interpolate(f, [40, 48], [0, 1], clamp) }}>
            НЕ РАЗДВОИТЬСЯ
            <span style={{ position: "absolute", left: -10, top: "52%", height: 10, width: `${strike * 104}%`, background: C.crimsonBright, borderRadius: 5 }} />
          </span>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", transform: `scale(${0.7 + 0.3 * word})`, opacity: word, fontFamily: FONT.head, fontWeight: 900, fontSize: 110,
          color: C.lime, WebkitTextStroke: `6px ${C.limeOutline}`, paintOrder: "stroke fill", letterSpacing: 2 }}>РАСЧЕТВЕРИТЬСЯ</div>
      </AbsoluteFill>
      <Vignette strength={0.12} />
    </AbsoluteFill>
  );
};

// 2.09 «По словам министерства гражданских дел Китая,» — an old man alone in a dim room by the window.
export const Alone: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [12, 22], [0, 1], { ...clamp, easing: ease.out });
  return (
    <HgGrade world="night" id="b209" top={<Caption x={100} y={820} kicker="ПО СЛОВАМ" main="МИНИСТЕРСТВА ГРАЖДАНСКИХ ДЕЛ КНР" size={66} o={o} dy={(1 - o) * 14} />}>
      <Footage src="hg/h2_alone.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(1.25)" />
    </HgGrade>
  );
};

// 2.10 «ещё в 22-м году больше половины пожилых жили отдельно от детей,» — an elderly couple walking away; «> 50 %».
export const Couple: React.FC = () => {
  const f = useCurrentFrame();
  const lab = interpolate(f, [104, 114], [0, 1], { ...clamp, easing: ease.out });
  return (
    <HgGrade world="city" id="b210" top={<>
      <CounterPlate x={1640} y={170} text="2022" from="2010" start={12} rollDur={14} size={96} />
      <div style={{ position: "absolute", left: 100, top: 700 }}>
        <LimeNumber text="> 50%" x={0} y={0} size={170} start={44} perChar={1.6} style={{ position: "relative", transform: "none" }} />
        <div style={{ marginTop: 10, opacity: lab, fontFamily: FONT.head, fontWeight: 900, fontSize: 60, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,.8)" }}>пожилых живут отдельно от детей</div>
      </div>
      <SourceCredit text="Минцивдел КНР, 2022" />
    </>}>
      <Footage src="hg/h2_couple.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -10]]} vignette={0} />
    </HgGrade>
  );
};

// 2.11 «одни или вдвоём с супругом.» — split: alone | together.
export const AloneOrTwo: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [2, 10], [0, 1], { ...clamp, easing: ease.back });
  const b = interpolate(f, [25, 33], [0, 1], { ...clamp, easing: ease.back });
  const half = (src: string, k: number, label: string, x: number, sf: number) => (
    <div style={{ position: "absolute", left: x, top: 0, width: 960, height: 1080, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -480, top: 0, width: 1920, height: 1080 }}><Footage src={src} scale={[1.05, 1.1]} vignette={0} startFrom={sf} filter="brightness(1.15)" /></div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 120, textAlign: "center", transform: `scale(${k})`, fontFamily: FONT.head, fontWeight: 900, fontSize: 96, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.85)" }}>{label}</div>
    </div>
  );
  return (
    <HgGrade world="city" id="b211">
      {half("hg/h2_alone_b.mp4", a, "ОДНИ", 0, 0)}
      {half("hg/h2_couple.mp4", b, "ВДВОЁМ", 960, 150)}
      <div style={{ position: "absolute", left: 956, top: 0, width: 8, height: 1080, background: "#fff" }} />
    </HgGrade>
  );
};

// 2.12 «А сейчас почти каждый четвёртый китаец старше 60.» — light studio: 3 rows of figures; every fourth lights amber.
export const Quarter: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1.0, 1.05], clamp);
  const lab = interpolate(f, [84, 94], [0, 1], { ...clamp, easing: ease.out });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioBackground />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 60%" }}>
        {[0, 1, 2].map((r) => (
          <FigureRow key={r} x={170 + r * 40} y={140 + r * 190} n={16} lit={0} every={4} at={34 + r * 4} h={260 + r * 30} gap={0.3} kinds={["young", "man", "young", "elder", "man", "young", "man", "elderMan"]}
            tint={PERSONA.zhao} dim={["#AAB1B9", "#949CA5", "#7F8892"][r]} />
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, top: 850, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 30 }}>
          <LimeNumber text="1 из 4" x={0} y={0} size={130} start={36} perChar={1.6} style={{ position: "relative", transform: "none" }} />
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: HG.studioInk, opacity: lab }}>старше 60</div>
        </div>
      </AbsoluteFill>
      <Vignette strength={0.12} />
      <div style={{ position: "absolute", right: 28, bottom: 18, fontFamily: FONT.small, fontSize: 19, color: "rgba(27,32,39,.6)" }}>60+ на конец 2025 года: 23 % населения (Sixth Tone)</div>
    </AbsoluteFill>
  );
};

// 2.13 «Сын у бабушки есть, а того, кто поддержит её за локоть в очереди, нет.» — an old man alone on a balcony; a dashed outline of
// the missing helper appears beside him, then «НЕКОМУ».
export const Elbow: React.FC = () => {
  const f = useCurrentFrame();
  const no = interpolate(f, [118, 126], [0, 1], { ...clamp, easing: ease.back });
  return (
    <HgGrade world="city" id="b213" top={<>
      <Caption x={100} y={96} kicker="ЗА ЛОКОТЬ ПОДДЕРЖАТЬ" main="СЫН ЕСТЬ" size={80} />
      <div style={{ position: "absolute", left: 100, top: 300, transform: `scale(${no}) rotate(-5deg)`, transformOrigin: "0 50%", background: C.crimsonBright, color: "#fff", fontFamily: FONT.head,
        fontWeight: 900, fontSize: 84, padding: "10px 30px", borderRadius: 14, boxShadow: "0 16px 30px rgba(0,0,0,.4)" }}>РЯДОМ НИКОГО</div>
    </>}>
      <Footage src="hg/h2_oldman.mp4" scale={[1.04, 1.08]} pan={[[0, 0], [-20, 0]]} vignette={0}>
        <GhostHelper x={420} y={300} h={700} at={58} />
      </Footage>
    </HgGrade>
  );
};

// 2.14 «И тогда Вэй открывает приложение и заказывает «внучку».» — real hands on a green-screen phone; our order screen keyed in;
// the button is tapped on «внучку».
export const Order: React.FC = () => (
  <HgGrade world="city" id="b214" top={<><AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,14,20,0) 38%, rgba(10,14,20,.55) 62%, rgba(10,14,20,.62) 100%)" }} /><Caption x={1080} y={150} kicker="СЫН ЗАКАЗЫВАЕТ" main="«ВНУЧКУ»" size={110} /></>}>
    <AbsoluteFill style={{ transform: "scale(1.45)", transformOrigin: "600px 600px" }}><GreenPhone dir="footage/hg/h2_green1_key_v2" count={152} track={scr1 as Track} pad={1.09} ui={(w) => <OrderButtonScreen w={w} tap={104} />} /></AbsoluteFill>
  </HgGrade>
);

// 2.15 «Пока заказ ищет исполнителя, подпишитесь на канал. Это проще, чем номерок: одна кнопка, без кода из СМС и без очков.»
export const Subscribe: React.FC = () => {
  const f = useCurrentFrame();
  const items: [string, number][] = [["одна кнопка", 158], ["без кода из СМС", 186], ["без очков", 238]];
  return (
    <HgGrade world="city" id="b215" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,14,20,0) 38%, rgba(10,14,20,.55) 62%, rgba(10,14,20,.62) 100%)" }} />
      <Caption x={960} y={110} kicker="ПОКА ИЩЕМ ИСПОЛНИТЕЛЯ" main="ПОДПИШИТЕСЬ" size={96} o={interpolate(f, [66, 76], [0, 1], clamp)} />
      {items.map(([t, a], i) => {
        const k = interpolate(f, [a, a + 8], [0, 1], { ...clamp, easing: ease.back });
        return (
          <div key={i} style={{ position: "absolute", left: 940, top: 410 + i * 124, display: "flex", alignItems: "center", gap: 22, padding: "12px 34px 12px 16px", borderRadius: 50, background: "rgba(16,22,30,.78)", boxShadow: "0 12px 30px rgba(0,0,0,.35)", opacity: Math.min(1, k * 2), transform: `translateX(${(1 - k) * -40}px)` }}>
            <div style={{ width: 70, height: 70, borderRadius: 35, background: C.teal, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width={42} height={42} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" /></svg></div>
            <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,.8)" }}>{t}</div>
          </div>
        );
      })}
    </>}>
      <AbsoluteFill style={{ transform: "scale(1.8)", transformOrigin: "490px 560px" }}><GreenPhone dir="footage/hg/h2_green2_key_v2" count={339} track={scr2 as Track} pad={1.09} ui={(w) => <SubscribeScreen w={w} cardAt={60} tap={166} />} /></AbsoluteFill>
    </HgGrade>
  );
};
