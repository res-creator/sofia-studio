// Chapter 5 — graphic shots: 黄牛 glyphs, our chat UI, our «hacker terminal», the court decision, the standard (3D reuse of SP2),
// SP13 12 / 7 rows on paper (stamps land on the words), the three cards slid to a stranger.
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { Footage } from "../../../lib/Footage";
import { GraphiteBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { LimeNumber, SourceCredit } from "../../../lib/Type";
import type { Cam } from "../../../lib/three/CameraRig";
import { FONT, ease } from "../../../lib/theme";
import { Desk } from "../../../lib/hg/Desk";
import { DocDesk3D } from "../../../lib/hg/Doc3D";
import { PhoneFrame, ChatBubble } from "../../../lib/hg/AppUI";
import { InkStamp } from "../../../lib/hg/Stamp";
import { PersonaCard } from "../../../lib/hg/Persona";
import { Silhouette } from "../../../lib/hg/Silhouette";
import { CJK, HG, PERSONA, clamp } from "../../../lib/hg/theme";
import { Chip, PaperPage, PriceTag, type PageRow } from "../../../lib/hg/b/Ui";
import { at } from "../timeline";

const lerp3 = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t) as [number, number, number];
const YELLOW = "#F5D547";

// 5.01 card «5 КРАСНЫЕ ЛИНИИ» over the waiting hall, crimson tint.
export const Card: React.FC = () => (
  <ChapterCardV2 number="5" title="Красные линии" tint="rgba(70,6,18,0.5)" bg={<Footage src="hg/c5_wait.mp4" vignette={0} />} />
);

// 5.02 «В Китае их называют «жёлтыми быками», это перекупщики номерков к врачу.» — 黄 and 牛 land as heavy tiles with meanings on
// a graphite stage; the Russian name types in; on «перекупщики» a yellow ticket sticker with the meaning.
const G2: [string, string][] = [["黄", "жёлтый"], ["牛", "бык"]];
export const Glyphs: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1, 1.06], clamp);
  const nm = interpolate(f, [at(369.0, "glyphs"), at(369.0, "glyphs") + 12], [0, 1], { ...clamp, easing: ease.out });
  const mean = interpolate(f, [at(370.7, "glyphs"), at(370.7, "glyphs") + 8], [0, 1], { ...clamp, easing: ease.back });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 50% 45% at 50% 35%, rgba(245,213,71,.18), rgba(0,0,0,0) 70%)" }} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        {G2.map(([g, m], i) => {
          const t0 = -8 + i * 6;
          const k = interpolate(f, [t0, t0 + 9], [0, 1], { ...clamp, easing: ease.back });
          const x = 760 + i * 400;
          return (
            <div key={i} style={{ position: "absolute", left: x - 170, top: 110, width: 340, opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * -120}px)` }}>
              <div style={{ height: 340, borderRadius: 30, background: `linear-gradient(160deg,#FFE680,${YELLOW})`, boxShadow: "0 24px 50px rgba(0,0,0,.45), inset 0 -8px 0 rgba(0,0,0,.08)",
                display: "flex", alignItems: "center", justifyContent: "center", fontFamily: CJK, fontSize: 250, color: "#1B1A12", lineHeight: 1 }}>{g}</div>
              <div style={{ marginTop: 26, textAlign: "center", fontFamily: FONT.small, fontWeight: 700, fontSize: 48, color: "#fff" }}>{m}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, right: 0, top: 600, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 120, letterSpacing: 4, color: "#fff",
          clipPath: `inset(-20% ${(1 - nm) * 100}% -20% 0)`, textShadow: "0 8px 30px rgba(0,0,0,.6)" }}>«ЖЁЛТЫЕ БЫКИ»</div>
        <div style={{ position: "absolute", left: "50%", top: 830, transform: `translateX(-50%) rotate(-3deg) scale(${0.5 + 0.5 * mean})`, opacity: Math.min(1, mean * 2),
          background: YELLOW, color: "#1B1A12", padding: "20px 44px", borderRadius: 14, fontFamily: FONT.head, fontWeight: 900, fontSize: 64, whiteSpace: "nowrap", boxShadow: "0 16px 34px rgba(0,0,0,.45)" }}>
          = ПЕРЕКУПЩИКИ НОМЕРКОВ
        </div>
      </AbsoluteFill>
      <Vignette strength={0.3} />
      <Grain id="c52" opacity={0.03} />
    </AbsoluteFill>
  );
};

// 5.04 «называл себя сопровождающим и просил 450 юаней за номерок к специалисту.» — our messenger: an incoming offer from a
// «сопровождающий»; the price hangs next to the phone on «450».
export const Chat: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1, 1.05], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Footage src="hg/c5_wait.mp4" vignette={0} filter="blur(16px) brightness(0.5)" scale={[1.15, 1.18]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "40% 50%" }}>
        <PhoneFrame x={330} y={60} w={560} tilt={[4, 10]} rot={-3}>
          <div style={{ position: "absolute", inset: 0, background: "#E9EDF1" }}>
            <div style={{ height: 150, background: "linear-gradient(180deg,#1E2A38,#2C3B4E)", padding: "66px 30px 0", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ width: 62, height: 62, borderRadius: 31, background: "#5d6875" }} />
              <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 36, color: "#fff" }}>«сопровождающий»</div>
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 168, textAlign: "center" }}><span style={{ display: "inline-block", background: "rgba(30,42,56,.12)", borderRadius: 14, padding: "4px 18px", fontFamily: FONT.small, fontWeight: 700, fontSize: 26, color: "#5d6875" }}>сегодня</span></div>
            {f < at(376.4, "chat") + 2 && <div style={{ position: "absolute", left: 24, top: 220, background: "#fff", borderRadius: 26, padding: "22px 30px", display: "flex", gap: 12, boxShadow: "0 4px 12px rgba(0,0,0,.08)" }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ width: 16, height: 16, borderRadius: 8, background: "#8a95a3", opacity: 0.35 + 0.65 * Math.max(0, Math.sin((f / 4) - i * 0.9)) }} />)}
            </div>}
            <ChatBubble x={24} y={220} w={470} out={false} text="Я сопровождающий, помогу с больницей" at={at(376.4, "chat")} time="09:12" size={38} />
            <ChatBubble x={24} y={430} w={470} out={false} text="Номерок к специалисту достану: 450 юаней" at={at(378.0, "chat")} time="09:13" size={38} />
          </div>
        </PhoneFrame>
        <PriceTag x={1320} y={-20} at={at(378.7, "chat")} big="450 ¥" small="за номерок" top="ЦЕНА" w={460} string={290} rot={3} />
      </AbsoluteFill>
      <Vignette strength={0.25} />
      <SourceCredit text="по данным агентства «Синьхуа», 06.07.2026 · переписка воссоздана" />
    </AbsoluteFill>
  );
};

// 5.07 «а четверо так называемых сопровождающих перепродавали их и получили больше миллиона юаней.» — our terminal grabs
// talons (they pile up as yellow tickets), four silhouettes in quotes, the stamp «> 1 000 000 ¥» on «миллиона».
const LOG = ["> поиск свободных номерков…", "  кардиолог 08:30  ЗАХВАЧЕН", "  невролог 09:10   ЗАХВАЧЕН", "  онколог 10:00    ЗАХВАЧЕН", "  эндокринолог 10:40 ЗАХВАЧЕН", "> перепродажа: 4 «сопровождающих»"];
export const Terminal: React.FC = () => {
  const f = useCurrentFrame();
  const lines = Math.min(LOG.length, 2 + Math.floor((f + 10) / 18));
  const four = at(391.1, "terminal"), mil = at(395.1, "terminal");
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#07090c" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 60% at 30% 35%, rgba(40,90,60,.25), rgba(0,0,0,0) 70%)" }} />
      <div style={{ position: "absolute", left: 100, top: 90, width: 1000, height: 470, borderRadius: 18, background: "rgba(10,16,14,.95)", boxShadow: "0 30px 60px rgba(0,0,0,.6), 0 0 0 2px rgba(120,255,170,.15)", overflow: "hidden" }}>
        <div style={{ height: 50, background: "#1a2320", display: "flex", alignItems: "center", gap: 12, paddingLeft: 20 }}>
          {["#e0604f", "#e0b04f", "#5fc46a"].map((c) => <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />)}
        </div>
        <div style={{ padding: "22px 30px", fontFamily: "'DejaVu Sans Mono', monospace", fontSize: 38, lineHeight: 1.45, color: "#7CF0A4", whiteSpace: "pre" }}>
          {LOG.slice(0, lines).map((l, i) => <div key={i} style={{ color: l.includes("ЗАХВАЧЕН") ? "#F5D547" : "#7CF0A4" }}>{l}</div>)}
        </div>
      </div>
      {/* the talon pile */}
      {Array.from({ length: 14 }).map((_, i) => {
        const t0 = i * 9 - 20;
        const k = interpolate(f, [t0, t0 + 8], [0, 1], { ...clamp, easing: ease.back });
        return (
          <div key={i} style={{ position: "absolute", left: 1300 + ((i * 53) % 260), top: 110 + ((i * 97) % 220), width: 230, height: 120, borderRadius: 10, background: YELLOW,
            transform: `rotate(${((i * 37) % 30) - 15}deg) scale(${k})`, opacity: k, boxShadow: "0 12px 24px rgba(0,0,0,.5)", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: "#1B1A12" }}>№ {100 + i * 7}</div>
        );
      })}
      {/* four «сопровождающих» */}
      <div style={{ position: "absolute", left: 130, top: 640 }}>
        {[0, 1, 2, 3].map((i) => {
          const k = interpolate(f, [four + i * 3, four + i * 3 + 8], [0, 1], { ...clamp, easing: ease.back });
          return <div key={i} style={{ position: "absolute", left: i * 150, top: 0, opacity: k, transform: `translateY(${(1 - k) * 40}px)` }}><Silhouette kind={i % 2 ? "young" : "man"} tint="#9AA4AF" height={300} shadow={false} /></div>;
        })}
        <div style={{ position: "absolute", left: 640, top: 90, fontFamily: FONT.head, fontWeight: 900, fontSize: 60, color: "#fff", whiteSpace: "nowrap",
          opacity: interpolate(f, [four + 6, four + 14], [0, 1], clamp) }}>4 «СОПРОВОЖДАЮЩИХ»<div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: 40, color: "rgba(255,255,255,.8)", marginTop: 6 }}>перепродавали номерки</div></div>
      </div>
      <InkStamp x={1480} y={610} text="> 1 000 000 ¥" sub="по версии полиции" at={mil} rot={-7} size={76} id="st57" color="rgba(232,52,72,0.95)" />
      <Vignette strength={0.3} />
      <SourceCredit text="по сообщению полиции Шанхая, весна 2026 · интерфейс воссоздан" />
    </AbsoluteFill>
  );
};

// 5.10 «Ей присудили 20 000 юаней за моральный вред.» — the court decision on the desk; the sum lands, then a stamp.
export const Verdict: React.FC = () => {
  const a = at(405.1, "verdict");
  return (
    <Desk tilt={26} push={[1.0, 1.05]} rotZ={[-1, 0]} id="dk510" top={<>
      <PaperPage x={180} y={110} w={900} kicker="ПЕКИН · СУД" head="РЕШЕНИЕ" size={46} rot={-2} rows={[
        { t: "стёкла с образцами утеряны", at: -20 }, { t: "сопровождающий виноват", at: -20 }, { t: "моральный вред:", at: -20 },
      ]} />
      <LimeNumber text="20 000 ¥" x={1120} y={520} size={140} start={a} perChar={1.4} />
      <div style={{ position: "absolute", left: 1124, top: 545, fontFamily: FONT.small, fontWeight: 700, fontSize: 44, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,.8)" }}>за моральный вред</div>
      <InkStamp x={640} y={800} text="ВЗЫСКАТЬ" at={a + 22} rot={-8} size={90} id="st510" />
      <SourceCredit text="Синьхуа, 14.11.2025" />
    </>} />
  );
};

// 5.11 «Отсюда красные линии стандарта. Услугу оказывает организация, а не частник-одиночка,» — the national standard from the
// cold open (same 3D desk, SP2), a stamp «КРАСНЫЕ ЛИНИИ»; organisation ✓ / private loner ✕.
export const Doc: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 190], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([-0.9, 3.6, 3.0], [-0.4, 2.7, 2.5], t), target: lerp3([-1.0, 0, 0.1], [-0.55, 0, 0.25], t), fov: 34 };
  return (
    <AbsoluteFill style={{ background: "#120c07" }}>
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }} style={{ position: "absolute", inset: 0 }} shadows>
        <DocDesk3D f={f} cam={cam} stampAt={at(408.6, "doc")} stampPos={[0.5, 0.72]} stampText={["7 НЕЛЬЗЯ", "КРАСНЫЕ ЛИНИИ"]} />
      </ThreeCanvas>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 80% at 55% 45%, rgba(0,0,0,0) 45%, rgba(8,4,0,.55) 100%)" }} />
      <Chip x={110} y={620} at={at(411.6, "doc")} text="ОРГАНИЗАЦИЯ" kind="good" size={66} />
      <Chip x={110} y={800} at={at(412.9, "doc")} text="ЧАСТНИК-ОДИНОЧКА" kind="bad" size={66} />
      <Vignette strength={0.2} />
      <Grain id="c511" opacity={0.025} />
      <SourceCredit text="Обложка GB/T 47801-2026 воссоздана по описанию" />
    </AbsoluteFill>
  );
};

// SP13: the standard's rows as a sheet on the desk, screen-facing (the text is the point: ≥ 38 px).
const ALLOWED = ["взять номерок", "записать на обследование", "коляска и мелочи", "провести по кабинетам", "отнести пробы", "получить лекарства и результаты",
  "записать назначения врача", "получить и скопировать документы", "поступление и выписка", "оплатить", "транспорт, еда, вещи", "поддержать, поговорить в очереди"];

// 5.14 «Разрешено 12 дел, от номерка до разговора в очереди.» — 12 rows tick teal one after another.
export const Page12: React.FC = () => {
  const a = at(420.4, "page12"), z = at(423.3, "page12");
  const rows: PageRow[] = ALLOWED.map((t, i) => ({ t, at: -20, mark: "good", markAt: a + Math.round(((z - a) * i) / 11) }));
  return (
    <Desk tilt={26} push={[1.0, 1.04]} rotZ={[0.5, -0.5]} id="dk514" top={<>
      <PaperPage x={560} y={40} w={800} kicker="СТАНДАРТ" head="РАЗРЕШЕНО · 12" headColor={HG.good} size={38} gap={1.42} rot={-1} rows={rows} />
    </>} />
  );
};

const FORBIDDEN = ["толковать результаты анализов", "участвовать в медпроцедурах", "давать медицинские советы", "менять лекарства", "решать за пациента",
  "скрывать или искажать слова врача", "подписывать за пациента"];
const page7 = (marks: number[]): PageRow[] => FORBIDDEN.map((t, i) => ({ t, at: -20, mark: "bad", markAt: marks[i], stamp: "НЕЛЬЗЯ", stampAt: marks[i] + 3 }));

// 5.15 «Запрещено семь. Нельзя объяснять результаты анализов.» — the seven rows; the first gets struck and stamped on its words.
export const Page7a: React.FC = () => (
  <Desk tilt={26} push={[1.0, 1.05]} rotZ={[-0.5, 0.5]} id="dk515" top={
    <PaperPage x={210} y={150} w={1500} kicker="СТАНДАРТ" head="ЗАПРЕЩЕНО · 7" headColor={HG.bad} size={48} gap={1.5} rot={1}
      rows={page7([at(427.0, "page7a"), 1e9, 1e9, 1e9, 1e9, 1e9, 1e9])} />
  } />
);

// 5.17 «Нельзя решать и подписывать за пациента. И нельзя скрывать или переиначивать слова врача.» — rows 3, 4 are already
// stamped (said over 5.16); «решать», «подписывать», «скрывать» land on the words; the 7th row closes the list in the pause.
export const Page7b: React.FC = () => (
  <Desk tilt={26} push={[1.03, 1.08]} rotZ={[0.5, -0.5]} id="dk517" top={
    <PaperPage x={210} y={150} w={1500} kicker="СТАНДАРТ" head="ЗАПРЕЩЕНО · 7" headColor={HG.bad} size={48} gap={1.5} rot={1}
      rows={page7([-30, at(437.2, "page7b"), -30, -30, at(433.3, "page7b"), at(436.2, "page7b"), at(434.3, "page7b")])} />
  } />
);

// 5.20 «А теперь вы снова бабушка. Готовы отдать незнакомке паспорт, диагноз и пароль от приложения?» — role card 1 on the left,
// a stranger's card on the right; three small cards slide across the desk on the three words.
const SLIDE: [string, string, number][] = [["ПАСПОРТ", "#2F6FED", 454.1], ["ДИАГНОЗ", HG.bad, 455.0], ["ПАРОЛЬ", "#1C1A17", 455.8]];
export const Cards: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Desk tilt={28} push={[1.0, 1.06]} rotZ={[1, -0.5]} id="dk520" top={<>
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 78, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.6)" }}>ГОТОВЫ ОТДАТЬ НЕЗНАКОМКЕ?</div>
    </>}>
      <PersonaCard x={110} y={300} w={620} kind="elder" tint={PERSONA.zhao} kicker="РОЛЬ 1" title="ВЫ СНОВА БАБУШКА" start={at(450.9, "cards") - 8} rot={-3} />
      <PersonaCard x={1190} y={300} w={620} kind="young" tint="#8F98A3" kicker="ИСПОЛНИТЕЛЬ" title="НЕЗНАКОМКА" sub="первый раз видите" start={-30} rot={2.5} dark />
      {SLIDE.map(([t, col, s], i) => {
        const a = at(s, "cards");
        const p = interpolate(f, [a, a + 14], [0, 1], { ...clamp, easing: ease.out });
        if (f < a) return null;
        const x = 520 + p * 380, y = 700 + i * 110 - p * 40;
        return (
          <div key={t} style={{ position: "absolute", left: x, top: y, width: 420, height: 96, borderRadius: 14, background: "#FBF8F1", transform: `rotate(${(i - 1) * 4 + (1 - p) * -10}deg)`,
            boxShadow: "0 20px 36px rgba(0,0,0,.5)", display: "flex", alignItems: "center", gap: 20, padding: "0 26px", boxSizing: "border-box" }}>
            <div style={{ width: 44, height: 56, borderRadius: 6, background: col }} />
            <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 56, color: HG.ink }}>{t}</div>
          </div>
        );
      })}
    </Desk>
  );
};

