// Chapter 5 — real footage with graphics inside it. No real person is labelled as a wrongdoer: footage is anonymous context
// (silhouettes, hands, city), the claims sit in our own UI / documents with the source named («по данным…», «по версии…»).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { PinLabel, SourceCredit } from "../../../lib/Type";
import { Word3D } from "../../../lib/Word3D";
import { FONT, ease } from "../../../lib/theme";
import { HgGrade, Caption } from "../../../lib/hg/Grade";
import { HG, PERSONA, clamp } from "../../../lib/hg/theme";
import { Chip, PriceTag } from "../../../lib/hg/b/Ui";
import { at } from "../timeline";

const useIn = (a: number, d = 8) => interpolate(useCurrentFrame(), [a, a + d], [0, 1], { ...clamp, easing: ease.out });

// 5.03 «Агентство «Синьхуа» описывало, как такой человек» — a waiting hall in silhouette.
export const Wait: React.FC = () => {
  const o = useIn(0, 6);
  return (
    <HgGrade world="night" id="c53" top={<><Caption x={110} y={110} kicker="ПО ДАННЫМ «СИНЬХУА»" main="ТАКОЙ ЧЕЛОВЕК" size={92} o={o} dy={(1 - o) * -14} /></>}>
      <Footage src="hg/c5_wait.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0.2} />
    </HgGrade>
  );
};

// 5.05 «Весной 26 года полиция Шанхая сообщила о схеме.» — Shanghai at night from the air.
export const Shanghai: React.FC = () => {
  const o = useIn(at(384.4, "shanghai"));
  return (
    <HgGrade world="night" id="c55" top={<>
      <Caption x={110} y={780} kicker="ВЕСНА 2026 · ПОЛИЦИЯ ШАНХАЯ" main="СХЕМА С НОМЕРКАМИ" size={92} o={o} dy={(1 - o) * 16} />
      <SourceCredit text="по сообщению полиции Шанхая" />
    </>}>
      <Footage src="hg/c5_shanghai.mp4" scale={[1.02, 1.08]} vignette={0}>
        <PinLabel text="Шанхай" x={1180} y={300} start={2} size={50} />
      </Footage>
    </HgGrade>
  );
};

// 5.06 «По её версии, хакеры программами перехватывали номерки,» — hands on a keyboard in the dark.
export const Keys: React.FC = () => (
  <HgGrade world="night" id="c56" top={<>
    <Chip x={110} y={150} at={at(388.2, "keys")} text="ХАКЕРЫ" sub="по версии полиции" kind="bad" size={64} dark />
    <Chip x={110} y={330} at={at(389.1, "keys")} text="ПЕРЕХВАТ НОМЕРКОВ" sub="программами" kind="dot" color="#F5D547" size={64} dark />
  </>}>
    <Footage src="hg/c5_keys.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0.25} filter="brightness(0.85)" />
  </HgGrade>
);

// 5.08 «А пекинский суд разбирал случай,» — a desk with a gavel (hands only).
export const Court: React.FC = () => {
  const o = useIn(0, 6);
  return (
    <HgGrade world="desk" id="c58" top={<Caption x={110} y={110} kicker="ПЕКИН" main="СУД" size={120} o={o} dy={(1 - o) * -14} />}>
      <Footage src="hg/c5_court.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0.2} />
    </HgGrade>
  );
};

// 5.09 «когда сопровождающий потерял стёкла с образцами ткани онкологической пациентки.» — a lab bench; the lost samples as a chip.
export const Lab: React.FC = () => (
  <HgGrade world="city" id="c59" top={<>
    <Chip x={110} y={860} at={at(400.3, "lab")} text="СТЁКЛА С ОБРАЗЦАМИ ТКАНИ" sub="потеряны сопровождающим" kind="bad" size={62} />
    <SourceCredit text="Синьхуа, 14.11.2025" />
  </>}>
    <Footage src="hg/c5_lab.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.15} />
  </HgGrade>
);

// 5.12 «с договором и открытыми ценами.» — a contract being signed.
export const Contract: React.FC = () => (
  <HgGrade world="desk" id="c512" top={<>
    <Chip x={110} y={150} at={at(414.3, "contract")} text="ДОГОВОР" kind="good" size={66} />
    <Chip x={110} y={300} at={at(415.2, "contract")} text="ОТКРЫТЫЕ ЦЕНЫ" kind="good" size={66} />
  </>}>
    <Footage src="hg/c5_contract.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0.15} />
  </HgGrade>
);

// 5.13 «Нужны обучение, экзамен и медицинская справка.» — a hand writing an exam; three requirements tick in on the words.
export const Exam: React.FC = () => (
  <HgGrade world="city" id="c513" top={<>
    <Chip x={1810} y={170} at={at(416.85, "exam")} text="ОБУЧЕНИЕ" kind="good" size={66} anchor="right" />
    <Chip x={1810} y={330} at={at(417.95, "exam")} text="ЭКЗАМЕН" kind="good" size={66} anchor="right" />
    <Chip x={1810} y={490} at={at(418.85, "exam")} text="МЕДСПРАВКА" kind="good" size={66} anchor="right" />
  </>}>
    <Footage src="hg/c5_exam.mp4" scale={[1.04, 1.1]} pan={[[30, 0], [0, 0]]} vignette={0.12} />
  </HgGrade>
);

// 5.16 «Нельзя давать медицинские советы и менять лекарства.» — a doctor's appointment (hands, a blood-pressure cuff).
export const Bp: React.FC = () => (
  <HgGrade world="city" id="c516" top={<>
    <Chip x={110} y={150} at={at(429.5, "bp")} text="МЕДИЦИНСКИЕ СОВЕТЫ" sub="нельзя" kind="bad" size={62} />
    <Chip x={110} y={340} at={at(431.7, "bp")} text="МЕНЯТЬ ЛЕКАРСТВА" sub="нельзя" kind="bad" size={62} />
  </>}>
    <Footage src="hg/c5_bp.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.12} />
  </HgGrade>
);

// 5.18 «Внучка может донести пакет с анализами, но не может сказать, что в нём написано.» — the waiting hall again; a sealed
// envelope «АНАЛИЗЫ» floats in the light: ДОНЕСТИ ✓ / ОБЪЯСНИТЬ ✕.
export const Envelope: React.FC = () => {
  const f = useCurrentFrame();
  const fl = Math.sin(f / 18) * 8;
  const k = useIn(-6, 10);
  return (
    <HgGrade world="night" id="c518" top={<>
      <div style={{ position: "absolute", left: 1060, top: 200 + fl, width: 620, height: 400, transform: `rotate(${-4 + Math.sin(f / 30)}deg) scale(${0.9 + 0.1 * k})`, opacity: k,
        background: "linear-gradient(160deg,#D9B98A,#C39B66)", borderRadius: 14, boxShadow: "0 40px 70px rgba(0,0,0,.6)" }}>
        <svg width={620} height={400} style={{ position: "absolute", inset: 0 }}><path d="M0 0 L310 210 L620 0" fill="rgba(0,0,0,.08)" stroke="rgba(80,50,20,.35)" strokeWidth={3} /></svg>
        <div style={{ position: "absolute", left: 270, top: 185, width: 80, height: 80, borderRadius: 40, background: HG.stamp, boxShadow: "0 4px 10px rgba(0,0,0,.4)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: "#3A2A15", letterSpacing: 4 }}>АНАЛИЗЫ</div>
      </div>
      <Chip x={110} y={640} at={at(439.9, "envelope")} text="ДОНЕСТИ" sub="можно" kind="good" size={66} />
      <Chip x={110} y={830} at={at(442.1, "envelope")} text="СКАЗАТЬ, ЧТО ВНУТРИ" sub="нельзя" kind="bad" size={66} />
    </>}>
      <Footage src="hg/h3_waiting.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [-30, 0]]} vignette={0.25} filter="brightness(0.8)" startFrom={60} />
    </HgGrade>
  );
};

// 5.19 «Настоящая, впрочем, тоже: прочитает «лейкоциты» и пойдёт искать в интернете.» — a finger on a phone; our search bar types it.
export const Phone: React.FC = () => {
  const f = useCurrentFrame();
  const q = "лейкоциты норма";
  const a = at(446.8, "phone");
  const n = Math.max(0, Math.min(q.length, Math.floor((f - a) / 1.6)));
  const bar = useIn(a - 10);
  return (
    <HgGrade world="city" id="c519" top={<>
      <Chip x={110} y={160} at={-20} text="НАСТОЯЩАЯ ВНУЧКА ТОЖЕ" kind="dot" color={PERSONA.lin} size={66} dark />
      <div style={{ position: "absolute", left: 360, top: 360, width: 1200, height: 130, borderRadius: 65, background: "#fff", opacity: bar, transform: `translateY(${(1 - bar) * 20}px)`,
        boxShadow: "0 24px 60px rgba(20,30,50,.3), 0 0 0 2px rgba(20,30,50,.08)", display: "flex", alignItems: "center", padding: "0 50px", gap: 30, boxSizing: "border-box" }}>
        <svg width={56} height={56} viewBox="0 0 24 24"><circle cx="10" cy="10" r="7" stroke={HG.uiDim} strokeWidth="2.6" fill="none" /><path d="M15.5 15.5L21 21" stroke={HG.uiDim} strokeWidth="2.6" strokeLinecap="round" /></svg>
        <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: 64, color: HG.uiInk }}>{q.slice(0, n)}<span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0, color: HG.uiBlue }}>|</span></div>
      </div>
    </>}>
      <Footage src="hg/c5_phone.mp4" scale={[1.04, 1.1]} pan={[[0, 20], [0, 0]]} vignette={0.08} />
    </HgGrade>
  );
};

// 5.21 «После шанхайских правил агентство из репортажа ввело письменные соглашения о приватности и страховку для сотрудников.»
export const Privacy: React.FC = () => {
  const o = useIn(0, 6);
  return (
    <HgGrade world="desk" id="c521" top={<>
      <Caption x={110} y={110} kicker="ПОСЛЕ ШАНХАЙСКИХ ПРАВИЛ" main="АГЕНТСТВО ВВЕЛО" size={84} o={o} dy={(1 - o) * -14} />
      <Chip x={110} y={700} at={at(461.3, "privacy")} text="СОГЛАШЕНИЕ О ПРИВАТНОСТИ" sub="письменное" kind="good" size={62} />
      <Chip x={110} y={880} at={at(463.3, "privacy")} text="СТРАХОВКА" sub="для сотрудников" kind="good" size={62} />
      <SourceCredit text="Sixth Tone, 13.11.2026" />
    </>}>
      <Footage src="hg/c5_contract2.mp4" scale={[1.06, 1.14]} pan={[[0, 0], [-50, 0]]} vignette={0.15} />
    </HgGrade>
  );
};

// 5.22 «Но есть город, где такая внучка стоит четыре доллара в час.» — a night city (Seoul, not named yet); a price tag drops in.
export const SeoulTowers: React.FC = () => {
  const o = useIn(0, 6);
  return (
    <HgGrade world="night" id="c522" top={<>
      <Caption x={110} y={110} kicker="ЕСТЬ ГОРОД" main="ГДЕ ТАКАЯ ВНУЧКА СТОИТ" size={78} o={o} dy={(1 - o) * -14} />
      <PriceTag x={1440} y={-20} at={at(467.6, "seoulTowers")} big="≈ 4 $" small="в час" top="ВНУЧКА" w={440} string={300} />
    </>}>
      <Footage src="hg/c5_seoul_towers.mp4" scale={[1.02, 1.08]} vignette={0} />
    </HgGrade>
  );
};

// 5.23 «И это не Китай.» (pause) — a neon street; «НЕ КИТАЙ» stands in the scene. П2 flash into chapter 6.
export const SeoulNeon: React.FC = () => (
  <HgGrade world="night" id="c523">
    <Footage src="hg/c5_seoul_neon.mp4" scale={[1.02, 1.08]} vignette={0} filter="brightness(0.8)">
      <Word3D text="И ЭТО НЕ КИТАЙ" x={960} y={560} size={150} start={at(469.5, "seoulNeon")} revealDur={14} depth={0.07} rotX={10} extrudeDir={[0.3, 1]}
        shadow={{ dx: 20, dy: 50, blur: 20, opacity: 0.4, skewX: -12, scaleY: 0.4 }} />
    </Footage>
  </HgGrade>
);

