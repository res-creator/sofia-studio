// Chapter 7 «ЧЕРЕЗ ТРИДЦАТЬ ЛЕТ» — real shots, the «полтора» figures under their loads, the three reasons, the finale's three beats
// and the question that is also the end card. No extra boards, no new numbers after «полтора».
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { Footage } from "../../../lib/Footage";
import { GraphiteBackground, StudioBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { CounterPlate } from "../../../lib/CounterPlate";
import { LimeNumber } from "../../../lib/Type";
import { C, FONT, ease } from "../../../lib/theme";
import { HgGrade, Caption } from "../../../lib/hg/Grade";
import { Desk } from "../../../lib/hg/Desk";
import { PersonaCard } from "../../../lib/hg/Persona";
import { Silhouette, type SilKind } from "../../../lib/hg/Silhouette";
import { HG, PERSONA, clamp } from "../../../lib/hg/theme";
import { Chip } from "../../../lib/hg/b/Ui";
import { at } from "../timeline";

const useIn = (a: number, d = 8) => interpolate(useCurrentFrame(), [a, a + d], [0, 1], { ...clamp, easing: ease.out });

// 7.01 card «7 ЧЕРЕЗ ТРИДЦАТЬ ЛЕТ» over the light studio.
export const Card: React.FC = () => (
  <ChapterCardV2 number="7" title="Через тридцать лет" tint="rgba(10,14,20,0.55)" bg={<StudioBackground />} />
);

// 7.02 «Вернёмся к первой роли, только теперь вам на тридцать лет больше.» — role card 1 on the desk; silver plate 2026 → 2056.
export const Role: React.FC = () => (
  <Desk tilt={28} push={[1.0, 1.06]} rotZ={[-1, 0.5]} id="dk72" top={<>
    <CounterPlate x={1480} y={760} text="2056" from="2026" start={at(545.3, "role")} rollDur={22} size={120} caption="вам на 30 лет больше" />
  </>}>
    <PersonaCard x={220} y={260} w={820} kind="elder" tint={PERSONA.zhao} kicker="РОЛЬ 1" title="ВАС ВЕДУТ" sub="теперь вам +30 лет" start={-20} rot={-3} />
  </Desk>
);

// 7.03 «Кто поведёт к врачу вас?» — two hands in the evening light.
export const Hands: React.FC = () => {
  const o = useIn(0, 6);
  return (
    <HgGrade world="night" id="c73" top={<Caption x={110} y={110} main="КТО ПОВЕДЁТ К ВРАЧУ ВАС?" size={84} o={o} dy={(1 - o) * -14} />}>
      <Footage src="hg/c7_hands.mp4" scale={[1.04, 1.08]} vignette={0.15} />
    </HgGrade>
  );
};

// 7.04 «По прогнозу ООН мы посчитали,» — people walking at sunset.
export const Stroll: React.FC = () => {
  const o = useIn(0, 6);
  return (
    <HgGrade world="night" id="c74" top={<Caption x={110} y={110} kicker="ПРОГНОЗ ООН" main="НАШ РАСЧЁТ" size={96} o={o} dy={(1 - o) * -14} />}>
      <Footage src="hg/c7_stroll.mp4" scale={[1.04, 1.08]} vignette={0.12} />
    </HgGrade>
  );
};

// 7.05 «сколько людей от 15 до 64» — the crossing from above; «15–64» on the words.
export const Crowd: React.FC = () => {
  const a = at(553.2, "crowd");
  const k = useIn(a - 6);
  return (
    <HgGrade world="city" id="c75" top={<>
      <div style={{ position: "absolute", left: 110, top: 110, padding: "26px 40px", borderRadius: 26, background: "rgba(10,14,20,.72)", opacity: k }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 50, color: "#fff" }}>ЛЮДИ</div>
        <div style={{ position: "relative", height: 170 }}><LimeNumber text="15–64" x={0} y={160} size={170} start={a} perChar={1.6} /></div>
        <div style={{ fontFamily: FONT.small, fontWeight: 700, fontSize: 42, color: "rgba(255,255,255,.9)" }}>лет: возраст работы</div>
      </div>
    </>}>
      <Footage src="hg/c7_crowd.mp4" scale={[1.04, 1.1]} vignette={0.1} />
    </HgGrade>
  );
};

// 7.06 «приходится на одного человека старше 65.» — elders doing tai chi in a park.
export const Taichi: React.FC = () => (
  <HgGrade world="city" id="c76" top={<Chip x={110} y={860} at={at(556.3, "taichi")} text="НА ОДНОГО 65+" sub="сколько работающих возрастов" kind="dot" color={PERSONA.zhao} size={68} />}>
    <Footage src="hg/c7_taichi.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.1} />
  </HgGrade>
);

// 7.10 «Это прогноз и грубая мера:» — the sunset walkers again (other trim).
export const Measure: React.FC = () => (
  <HgGrade world="night" id="c710" top={<>
    <Chip x={110} y={160} at={at(574.9, "measure")} text="ПРОГНОЗ" kind="dot" size={66} dark />
    <Chip x={110} y={330} at={at(575.8, "measure")} text="ГРУБАЯ МЕРА" kind="dot" size={66} dark />
  </>}>
    <Footage src="hg/c7_stroll2.mp4" scale={[1.04, 1.08]} vignette={0.12} />
  </HgGrade>
);

// 7.11 «не всем пожилым нужна помощь.» — tai chi feet, strong and steady.
export const NotAll: React.FC = () => (
  <HgGrade world="city" id="c711" top={<Chip x={110} y={160} at={at(577.0, "notAll")} text="НЕ ВСЕМ НУЖНА ПОМОЩЬ" sub="многие 65+ справляются сами" kind="good" size={66} />}>
    <Footage src="hg/c7_taichi2.mp4" scale={[1.04, 1.1]} vignette={0.1} />
  </HgGrade>
);

/** «Полтора» people: one whole silhouette + one cut in half (the same literal fraction as the 3D figurines). */
const OneAndHalf: React.FC<{ x: number; y: number; h: number; tint?: string; kinds?: [SilKind, SilKind] }> = ({ x, y, h, tint = PERSONA.wei, kinds = ["man", "young"] }) => (
  <div style={{ position: "absolute", left: x, top: y }}>
    <div style={{ position: "absolute", left: 0, bottom: 0 }}><Silhouette kind={kinds[0]} tint={tint} height={h} shadow={false} /></div>
    <div style={{ position: "absolute", left: h * 0.42, bottom: 0, clipPath: "inset(0 50% 0 0)" }}><Silhouette kind={kinds[1]} tint={tint} height={h} shadow={false} /></div>
  </div>
);

// 7.12 «Но у этих полутора своя работа, свои дети и свои родители.» — three loads land on the «1,5» figures, one per word.
const LOADS: [string, number, string][] = [["РАБОТА", 580.5, "#2F6FED"], ["ДЕТИ", 582.2, PERSONA.lin], ["РОДИТЕЛИ", 583.3, PERSONA.zhao]];
export const Loads: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1.0, 1.05], clamp);
  const squash = LOADS.reduce((s, [, t]) => s + (f >= at(t, "loads") ? 1 : 0), 0);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioBackground />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 70%" }}>
        <div style={{ position: "absolute", left: 110, top: 110 }}>
          <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 50, color: "#3B4048" }}>У ЭТИХ</div>
          <div style={{ position: "relative", height: 170 }}><LimeNumber text="1,5" x={0} y={160} size={170} start={-30} /></div>
        </div>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${squash * 6}px)` }}>
          <OneAndHalf x={760} y={980} h={440} />
        </div>
        {LOADS.map(([t, s, col], i) => {
          const a = at(s, "loads");
          const p = interpolate(f, [a, a + 8], [0, 1], { ...clamp, easing: ease.in });
          if (f < a) return null;
          const restY = 470 - i * 118;
          return (
            <div key={t} style={{ position: "absolute", left: 700 - i * 10, top: -200 + (restY + 200) * p, width: 520, height: 110, borderRadius: 14, background: col,
              transform: `rotate(${(i - 1) * 2.5}deg)`, boxShadow: "0 18px 30px rgba(20,30,40,.35), inset 0 -8px 0 rgba(0,0,0,.15)",
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 62, color: "#fff" }}>{t}</div>
          );
        })}
      </AbsoluteFill>
      <Vignette strength={0.12} />
    </AbsoluteFill>
  );
};

// 7.13 «Так кто поведёт вас к врачу? Честный ответ: скорее всего, не тот, кого вы сейчас представили.» — the hands again.
export const Honest: React.FC = () => {
  const o = useIn(0, 6), h = useIn(at(586.8, "honest"));
  return (
    <HgGrade world="night" id="c713" top={<>
      <Caption x={110} y={110} main="КТО ПОВЕДЁТ ВАС?" size={92} o={o} dy={(1 - o) * -14} />
      <Caption x={110} y={760} kicker="ЧЕСТНЫЙ ОТВЕТ" main="СКОРЕЕ ВСЕГО, НЕ ТОТ," sub="кого вы сейчас представили" size={78} o={h} dy={(1 - h) * 16} />
    </>}>
      <Footage src="hg/c7_hands2.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.15} />
    </HgGrade>
  );
};

// 7.14 «Иногда внука нанимают не потому, что дети плохие. А потому, что они» — commuters in a long corridor.
export const NotBad: React.FC = () => (
  <HgGrade world="city" id="c714" top={<Chip x={110} y={860} at={at(591.3, "notBad")} text="НЕ ПОТОМУ, ЧТО ДЕТИ ПЛОХИЕ" kind="dot" color={PERSONA.wei} size={66} />}>
    <Footage src="hg/c7_platform.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.12} />
  </HgGrade>
);

/** One huge word in the middle of a real shot (the three reasons, ~1 s each). */
const Reason: React.FC<{ src: string; word: string; id: string; world?: "city" | "night" }> = ({ src, word, id, world = "city" }) => {
  const k = useIn(-2, 6);
  return (
    <HgGrade world={world} id={id} top={
      <div style={{ position: "absolute", left: 0, right: 0, top: 430, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 170, color: "#fff", opacity: k,
        transform: `scale(${1.08 - 0.08 * k})`, textShadow: "0 10px 40px rgba(0,0,0,.75)" }}>{word}</div>
    }>
      <Footage src={src} scale={[1.04, 1.1]} vignette={0.2} filter="brightness(0.8)" />
    </HgGrade>
  );
};
export const Far: React.FC = () => <Reason src="hg/c0_train_window.mp4" word="ДАЛЕКО" id="c715" />;
export const Work: React.FC = () => <Reason src="hg/c7_work_real.mp4" word="НА РАБОТЕ" id="c716" />;

// 7.17 «и их мало.» — the «1,5» figures alone in the studio.
export const Few: React.FC = () => {
  const k = useIn(-2, 6);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioBackground />
      <OneAndHalf x={820} y={1000} h={480} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 170, color: HG.studioInk, opacity: k, transform: `scale(${1.08 - 0.08 * k})` }}>ИХ МАЛО</div>
      <Vignette strength={0.12} />
    </AbsoluteFill>
  );
};

// Finale beat 1 — 7.18 «Бабушка Чжао дома.» — a window at home; Чжао's persona card (fictional).
export const Zhao: React.FC = () => (
  <HgGrade world="night" id="c718">
    <Footage src="hg/c7_window.mp4" scale={[1.45, 1.5]} pan={[[-470, 0], [-500, 0]]} vignette={0.15} />
    <PersonaCard x={110} y={560} w={640} kind="elder" tint={PERSONA.zhao} kicker="БАБУШКА ЧЖАО" title="ДОМА" tag="ПЕРСОНАЖ ВЫМЫШЛЕН" start={-8} from={[-200, 0]} rot={-2} dark />
  </HgGrade>
);

// Finale beat 2 — 7.19 «Сяо Линь уже в автобусе, у неё ещё два заказа.»
export const Bus: React.FC = () => (
  <HgGrade world="night" id="c719">
    <Footage src="hg/c7_bus.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.15} />
    <PersonaCard x={1170} y={520} w={640} kind="young" tint={PERSONA.lin} kicker="СЯО ЛИНЬ" title="В АВТОБУСЕ" sub="ещё 2 заказа" tag="ПЕРСОНАЖ ВЫМЫШЛЕН" start={-6} from={[220, 0]} rot={2} dark />
  </HgGrade>
);

// Finale beat 3 — 7.20 «А Вэй вечером купил билет домой.» — hands with a phone at night; our ticket screen «ДОМОЙ».
export const Ticket: React.FC = () => {
  const k = useIn(-6, 10);
  const paid = useIn(at(605.2, "ticket"));
  return (
    <HgGrade world="night" id="c720" top={
      <div style={{ position: "absolute", left: 1100, top: 220, width: 680, borderRadius: 30, overflow: "hidden", background: "#F2F4F7", opacity: k, transform: `translateY(${(1 - k) * 30}px) rotate(2deg)`,
        boxShadow: "0 40px 80px rgba(0,0,0,.6)" }}>
        <div style={{ background: PERSONA.wei, padding: "26px 40px", fontFamily: FONT.head, fontWeight: 900, fontSize: 46, color: "#fff" }}>ПОЕЗД · ВЭЙ</div>
        <div style={{ padding: "30px 40px 36px" }}>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 120, color: HG.uiInk, lineHeight: 1 }}>ДОМОЙ</div>
          <div style={{ fontFamily: FONT.small, fontWeight: 700, fontSize: 42, color: HG.uiDim, marginTop: 12 }}>сегодня вечером</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 24, opacity: paid, fontFamily: FONT.head, fontWeight: 800, fontSize: 44, color: HG.uiAccent }}>
            <svg width={50} height={50} viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill={HG.uiAccent} /><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinecap="round" /></svg>
            Куплен
          </div>
        </div>
      </div>
    }>
      <Footage src="hg/c7_phone.mp4" scale={[1.04, 1.1]} vignette={0.15} />
    </HgGrade>
  );
};

// 7.21 «Если завтра нужно к врачу, кто пойдёт с вами? Одно слово в комментариях: родные, друг, наёмный внук или сам.» — the question
// (this is the end card): four answers appear on the four words; after «сам» everything settles, «ОДНО СЛОВО В КОММЕНТАРИЯХ» stays.
const ANSWERS: [string, SilKind[], string, number][] = [
  ["РОДНЫЕ", ["man", "elder"], PERSONA.wei, 611.5], ["ДРУГ", ["elderMan"], "#8FB3D9", 612.3], ["НАЁМНЫЙ ВНУК", ["young"], PERSONA.lin, 613.0], ["САМ", ["elderMan"], PERSONA.zhao, 614.2],
];
export const Question: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1.0, 1.04], clamp);
  const q = useIn(at(608.3, "question") - 4), c = useIn(at(609.7, "question")), k0 = useIn(-4, 8);
  const end = useIn(at(615.0, "question"), 14);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 55% at 50% 25%, rgba(255,196,128,.20), rgba(0,0,0,0) 70%)" }} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center", opacity: k0, fontFamily: FONT.head, fontWeight: 800, fontSize: 52, color: "rgba(255,255,255,.85)", letterSpacing: 2 }}>ЕСЛИ ЗАВТРА НУЖНО К ВРАЧУ,</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", opacity: q, transform: `translateY(${(1 - q) * 16}px)`, fontFamily: FONT.head, fontWeight: 900, fontSize: 120, color: "#fff" }}>
          КТО ПОЙДЁТ С ВАМИ?
        </div>
        {ANSWERS.map(([t, kinds, col, s], i) => {
          const a = at(s, "question");
          const p = interpolate(f, [a, a + 8], [0, 1], { ...clamp, easing: ease.back });
          return (
            <div key={t} style={{ position: "absolute", left: 140 + i * 420, top: 360, width: 380, height: 460, borderRadius: 26,
              background: p > 0.01 ? `radial-gradient(circle at 50% 42%, ${col}66, #2A313C 72%)` : "#252B35",
              boxShadow: `0 24px 50px rgba(0,0,0,.5), inset 0 0 0 3px ${p > 0.01 ? col : "rgba(255,255,255,.08)"}`, opacity: 0.6 + 0.4 * Math.min(1, p),
              transform: `translateY(${(1 - Math.min(1, p)) * 20}px) scale(${0.94 + 0.06 * p})` }}>
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 140, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 0, opacity: Math.min(1, p) }}>
                {kinds.map((kd, j) => <Silhouette key={j} kind={kd} tint={col} body="#46505E" height={kinds.length > 1 ? 250 - j * 20 : 260} shadow={false} style={{ filter: `drop-shadow(0 0 18px ${col}aa)` }} />)}
              </div>
              <div style={{ position: "absolute", left: 0, right: 0, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: p > 0.01 ? (t.length > 8 ? 46 : 60) : 110, color: p > 0.01 ? "#fff" : "rgba(255,255,255,.45)", bottom: p > 0.01 ? 44 : 170 }}>{p > 0.01 ? t : "?"}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", opacity: c, transform: `translateY(${(1 - c) * 14}px)` }}>
          <div style={{ display: "inline-block", background: C.lime, color: "#111", padding: "18px 44px", borderRadius: 18, fontFamily: FONT.head, fontWeight: 900, fontSize: 58,
            boxShadow: `0 16px 34px rgba(0,0,0,.45), 0 0 0 ${8 * end}px rgba(215,224,18,${0.25 * end})` }}>ОДНО СЛОВО В КОММЕНТАРИЯХ</div>
        </div>
      </AbsoluteFill>
      <Vignette strength={0.3} />
      <Grain id="c721" opacity={0.03} />
    </AbsoluteFill>
  );
};
