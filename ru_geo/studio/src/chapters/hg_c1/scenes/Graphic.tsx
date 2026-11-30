// Chapter 1 — desk (world 3), app UI and light-studio graphic shots + SP5 3D campus. Content in frame from frame 1.
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { GraphiteBackground, StudioBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { LimeNumber, SourceCredit } from "../../../lib/Type";
import { C, FONT, ease } from "../../../lib/theme";
import { Desk } from "../../../lib/hg/Desk";
import { PersonaCard } from "../../../lib/hg/Persona";
import { InkStamp, Sticker } from "../../../lib/hg/Stamp";
import { PhoneFrame } from "../../../lib/hg/AppUI";
import { Caption } from "../../../lib/hg/Grade";
import { HG, PERSONA, clamp } from "../../../lib/hg/theme";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { ClutterScreen, ServicesScreen } from "../../../lib/hg/a/Screens";
import { ClockBadge, FigureRow } from "../../../lib/hg/a/Kit2D";
import { Campus3D, campusMarker, type CampusStop } from "../../../lib/hg/a/Campus3D";

/** Newspaper-style clipping (grey text lines only, nothing readable) that slides onto the desk. */
const Clip: React.FC<{ x: number; y: number; w: number; h: number; rot: number; at: number; from: [number, number]; head: string }> = ({ x, y, w, h, rot, at, from, head }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `translate(${from[0] * (1 - k)}px, ${from[1] * (1 - k)}px) rotate(${rot}deg)`, opacity: Math.min(1, k * 2),
      background: "#EDE6D6", boxShadow: "0 18px 30px rgba(0,0,0,.4)", padding: "26px 30px", boxSizing: "border-box", clipPath: "polygon(0 2%, 4% 0, 30% 1%, 62% 0, 100% 2%, 99% 40%, 100% 98%, 70% 100%, 30% 99%, 2% 100%, 0 60%)" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 40, color: "#2a2620", lineHeight: 1.05 }}>{head}</div>
      {Array.from({ length: Math.floor((h - 120) / 26) }, (_, i) => <div key={i} style={{ height: 10, marginTop: 16, background: "rgba(40,35,28,.28)", width: `${70 + ((i * 37) % 30)}%` }} />)}
    </div>
  );
};

// 1.02 «Это бабушка Чжао из начала. Ей 78, она собрана из реальных историй.» — her persona card lies on the desk from frame 1; «78» pops;
// on «собрана из реальных историй» three clippings slide under/around it and a sticker lands.
export const ZhaoCard: React.FC = () => (
  <Desk tilt={30} push={[1.0, 1.07]} pan={[[0, 0], [0, -14]]} rotZ={[-1, 0.6]} id="dk102"
    top={<Sticker x={1330} y={930} text="ИЗ РЕАЛЬНЫХ ИСТОРИЙ" sub="персонаж собран" at={120} rot={-4} size={66} bg={C.lime} ink="#111" />}>
    <Clip x={180} y={170} w={420} h={330} rot={-9} at={112} from={[-500, -200]} head="Пенсионерка одна в больнице" />
    <Clip x={1320} y={160} w={440} h={300} rot={7} at={117} from={[500, -200]} head="«Я бы не знала, куда идти»" />
    <Clip x={1300} y={560} w={420} h={280} rot={-4} at={122} from={[500, 300]} head="Очередь с 6 утра" />
    <PersonaCard x={500} y={300} w={860} kind="elder" tint={PERSONA.zhao} kicker="БАБУШКА ИЗ НАЧАЛА" title="ЧЖАО" sub="бывший бухгалтер" tag="ПЕРСОНАЖ ВЫМЫШЛЕН" start={-10} rot={-2} />
    <div style={{ position: "absolute", left: 1170, top: 600 }}><LimeNumber text="78 лет" x={0} y={0} size={96} start={76} perChar={1.5} /></div>
  </Desk>
);

// 1.05 «А вот приложение больницы пересчитать не может.» — her phone on the desk: 24 tiles cascade in, red badges pulse;
// on «пересчитать не может» a crimson stamp СЛИШКОМ МНОГО КНОПОК.
export const Clutter: React.FC = () => (
  <Desk tilt={24} push={[1.02, 1.1]} pan={[[0, 0], [0, -20]]} rotZ={[2, 0.5]} id="dk105" top={<Caption x={100} y={96} kicker="ПРИЛОЖЕНИЕ БОЛЬНИЦЫ" main="24 КНОПКИ" size={84} />}>
    <PhoneFrame x={720} y={40} w={520} rot={-6} glare={0.4}><ClutterScreen w={484} at={-24} /></PhoneFrame>
    <InkStamp x={980} y={760} text="НЕ ПЕРЕСЧИТАТЬ" at={48} rot={-8} size={96} id="st105" />
  </Desk>
);

// 1.09 «Во многих таких больницах почти всё живёт в телефоне: номерок, оплата, результаты анализов.» — one phone, three tiles light
// on their words; the words line up on the right as a list.
export const PhoneApp: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1.0, 1.06], { ...clamp, easing: ease.inOut });
  const ttl = interpolate(f, [78, 88], [0, 1], { ...clamp, easing: ease.out });
  const on = [108, 133, 158];
  const words = ["номерок", "оплата", "анализы"];
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 50% 60% at 35% 40%, rgba(150,190,230,.25), rgba(0,0,0,0) 70%)" }} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "40% 50%" }}>
        <PhoneFrame x={330} y={-40} w={560} rot={-3} tilt={[6, 12]}><ServicesScreen w={520} on={on} /></PhoneFrame>
        <div style={{ position: "absolute", left: 1040, top: 210, opacity: ttl, transform: `translateX(${(1 - ttl) * 40}px)`, fontFamily: FONT.head, fontWeight: 900, fontSize: 92, color: "#fff",
          lineHeight: 1, textShadow: "0 6px 18px rgba(0,0,0,.6)" }}>ВСЁ В ТЕЛЕФОНЕ</div>
        {words.map((w, i) => {
          const k = interpolate(f, [on[i], on[i] + 8], [0, 1], { ...clamp, easing: ease.back });
          return (
            <div key={i} style={{ position: "absolute", left: 1040, top: 380 + i * 130, display: "flex", alignItems: "center", gap: 26, opacity: Math.min(1, k * 2), transform: `translateX(${(1 - k) * 60}px)` }}>
              <div style={{ width: 70, height: 70, borderRadius: 35, background: C.teal, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width={42} height={42} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" /></svg></div>
              <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 80, color: "#fff", textShadow: "0 6px 18px rgba(0,0,0,.6)" }}>{w}</div>
            </div>
          );
        })}
      </AbsoluteFill>
      <Vignette strength={0.3} />
      <Grain id="g109" opacity={0.03} />
    </AbsoluteFill>
  );
};

// 1.11 «примерно половина китайцев старше 60.» — light studio: ten elders in a row, five light up; ≈ 50 % with its label.
export const HalfOnline: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1.0, 1.05], clamp);
  const lab = interpolate(f, [40, 50], [0, 1], { ...clamp, easing: ease.out });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioBackground />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 60%" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 46, letterSpacing: 4, color: "rgba(27,32,39,.7)" }}>ЛЮДИ СТАРШЕ 60 · КИТАЙ</div>
        <FigureRow x={250} y={300} n={10} lit={5} at={26} h={420} gap={0.37} tint={C.teal} dim="#9AA2AB" />
        <div style={{ position: "absolute", left: 250, top: 735, width: 1420, height: 22, borderRadius: 11, background: "rgba(0,0,0,.12)", filter: "blur(8px)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 34 }}>
          <LimeNumber text="≈ 50%" x={0} y={0} size={140} start={30} perChar={1.6} style={{ position: "relative", transform: "none" }} />
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 60, color: HG.studioInk, opacity: lab }}>в интернете (2025)</div>
        </div>
      </AbsoluteFill>
      <Vignette strength={0.12} />
      <div style={{ position: "absolute", right: 28, bottom: 18, fontFamily: FONT.small, fontSize: 19, color: "rgba(27,32,39,.6)" }}>CNNIC, июнь 2025: 52 %</div>
    </AbsoluteFill>
  );
};

// 1.15 SP5 «Больница-город» (3D) — «Кровь в одном корпусе, снимок в другом, касса в третьем, а врач принимает до обеда.»
const STOPS: CampusStop[] = [
  { ru: "КРОВЬ", cn: "采血", col: "#E0204F", pos: [-2.3, 0.5], at: 6 },
  { ru: "СНИМОК", cn: "放射", col: "#2F6FED", pos: [2.4, 0.3], at: 58 },
  { ru: "КАССА", cn: "收费", col: "#1FA971", pos: [0.0, -1.6], at: 92 },
];
const lerp3 = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t) as [number, number, number];
export const Campus: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 178], [0, 1], { ...clamp, easing: ease.inOut });
  const ang = -0.55 + 0.5 * t;
  const r = 8.6 - 1.2 * t;
  const cam: Cam = { pos: [Math.sin(ang) * r, 6.2 - 0.6 * t, Math.cos(ang) * r], target: lerp3([0, 0.2, 0.6], [0, 0.4, -0.2], t), fov: 34 };
  const m = project(campusMarker(STOPS, f, 6, 128), cam);
  const tagO = interpolate(f, [0, 8], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#cfe0ee,#eef3f6 60%)" }}>
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }} style={{ position: "absolute", inset: 0 }} shadows>
        <Campus3D f={f} cam={cam} stops={STOPS} routeFrom={6} routeTo={128} />
      </ThreeCanvas>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 80% at 50% 50%, rgba(0,0,0,0) 55%, rgba(10,25,40,.35) 100%)" }} />
      {/* «вы» marker label follows the walker */}
      <div style={{ position: "absolute", left: m.x, top: m.y - 40, transform: "translate(-50%, -100%)", opacity: tagO, background: PERSONA.zhao, color: "#1b1206", fontFamily: FONT.head, fontWeight: 900,
        fontSize: 44, padding: "6px 18px", borderRadius: 12, boxShadow: "0 8px 18px rgba(0,0,0,.35)" }}>ВЫ</div>
      <ClockBadge x={1300} y={80} size={180} from={10.6} to={12} at={120} dur={40} label="ДО ОБЕДА" />
      <Grain id="g115" opacity={0.02} />
    </AbsoluteFill>
  );
};
