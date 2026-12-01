// Cold open — real-footage shots with graphics living inside them (world 1 «город-больница» + night).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { ForegroundMatte } from "../../../lib/ForegroundMatte";
import { CounterPlate } from "../../../lib/CounterPlate";
import { PinLabel } from "../../../lib/Type";
import { Word3D } from "../../../lib/Word3D";
import { TrackedLabel, type Track } from "../../../lib/race/TrackedLabel";
import { C, FONT, ease } from "../../../lib/theme";
import { HgGrade, Caption } from "../../../lib/hg/Grade";
import { OrderScreen, ChatBubble } from "../../../lib/hg/AppUI";
import { InkStamp } from "../../../lib/hg/Stamp";
import { PersonaCard } from "../../../lib/hg/Persona";
import { PERSONA, clamp } from "../../../lib/hg/theme";
import trHosp from "../../../data/hg/track_c0_hosp.json";
import trGrandma from "../../../data/hg/track_c0_grandma.json";
import trWalker from "../../../data/hg/track_c0_walker.json";

// 0.01 «Эту девушку наняли за деньги.» — real hands on a phone; our order card floats out of it (already in frame on frame 1),
// status spinner → «Исполнитель найден» on «наняли», ink stamp ОПЛАЧЕНО on «за деньги».
export const PhoneOrder: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 12], [0.88, 1], { ...clamp, easing: ease.out });
  const lead = interpolate(f, [0, 10], [0, 1], { ...clamp, easing: ease.out });
  return (
    <HgGrade world="city" id="a" top={<>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d={`M760 520 Q 960 ${470 - 40 * lead} ${760 + 400 * lead} ${430}`} stroke="rgba(255,255,255,.8)" strokeWidth={4} fill="none" strokeDasharray="4 12" strokeLinecap="round" />
        <circle cx={760} cy={520} r={9} fill="#fff" />
      </svg>
      <div style={{ position: "absolute", left: 1170, top: 110, width: 600, height: 860, borderRadius: 40, overflow: "hidden", transform: `perspective(2000px) rotateY(-10deg) rotateZ(1.5deg) scale(${p})`,
        boxShadow: "0 40px 80px rgba(0,0,0,.45), 0 0 0 2px rgba(255,255,255,.6)" }}>
        <OrderScreen w={540} title="Заказ № 0731" rows={[["Услуга", "сопровождение к врачу"], ["Время", "2 часа · с 07:30"], ["Кто", "девушка, по вызову"]]}
          status={{ at: 50, wait: "Ищем исполнителя…", done: "Исполнитель найден" }} />
        <InkStamp x={300} y={560} text="ОПЛАЧЕНО" at={68} rot={-9} size={92} id="st01" />
      </div>
    </>}>
      <Footage src="hg/c0_phone_hands.mp4" scale={[1.08, 1.14]} pan={[[-60, 0], [-80, -10]]} vignette={0} />
    </HgGrade>
  );
};

// 0.02 «Работа у неё такая: два часа побыть чужой внучкой.» — low shot of feet; a 2-hour timer starts on «два часа»;
// «ЧУЖАЯ ВНУЧКА» rises out of the pavement on «чужой внучкой».
export const FeetTimer: React.FC = () => {
  const f = useCurrentFrame();
  const run = Math.max(0, f - 56);
  const secs = 2 * 3600 - Math.floor(run / 30 * 37); // a little faster than real time so the change is visible
  const hh = Math.floor(secs / 3600), mm = Math.floor((secs % 3600) / 60), ss = secs % 60;
  const t = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  const tin = interpolate(f, [0, 8], [0, 1], { ...clamp, easing: ease.out });
  const lab = interpolate(f, [56, 64], [0, 1], { ...clamp, easing: ease.out });
  return (
    <HgGrade world="city" id="b" top={
      <div style={{ position: "absolute", right: 100, top: 96, display: "flex", alignItems: "center", gap: 22, opacity: tin, transform: `translateY(${(1 - tin) * -20}px)`,
        background: "rgba(10,14,20,.78)", borderRadius: 22, padding: "18px 30px", boxShadow: "0 14px 30px rgba(0,0,0,.4)" }}>
        <svg width={64} height={64} viewBox="0 0 24 24"><circle cx="12" cy="13" r="9" stroke="#fff" strokeWidth="2.2" fill="none" /><path d="M12 13V8" stroke={C.lime} strokeWidth="2.4" strokeLinecap="round" transform={`rotate(${run * 6} 12 13)`} /><path d="M9 2h6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></svg>
        <div>
          <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 84, color: "#fff", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{t}</div>
          <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: 38, color: C.lime, opacity: lab, marginTop: 4 }}>смена: 2 часа</div>
        </div>
      </div>
    }>
      <Footage src="hg/c0_feet.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, -10]]} vignette={0}>
        <Word3D text="ЧУЖАЯ ВНУЧКА" x={960} y={470} size={168} start={80} revealDur={16} depth={0.07} rotX={18} extrudeDir={[0.2, 1]}
          shadow={{ dx: 10, dy: 40, blur: 16, opacity: 0.35, skewX: -10, scaleY: 0.35 }} />
      </Footage>
    </HgGrade>
  );
};

// 0.03 «Семь тридцать утра, вход в огромную больницу.» — drone down a huge hospital block; silver plate 07:28 → 07:30;
// a pin locked to the building (global camera track) on «вход в огромную больницу».
export const HospitalAerial: React.FC = () => (
  <HgGrade world="city" id="c" top={<CounterPlate x={1580} y={200} text="07:30" from="07:28" start={0} rollDur={18} size={110} caption="утро" />}>
    <Footage src="hg/c0_hospital_aerial.mp4" scale={[1.0, 1.06]} vignette={0}>
      <TrackedLabel track={trHosp as Track} name="БОЛЬНИЦА" sub="вход · до открытия полчаса" box={[220, 260]} side="left" lead={[140, -80]} start={34} size={66} color={C.lime} />
    </Footage>
  </HgGrade>
);

// 0.04 «Рядом бабушка с пакетом бумаг.» — the elderly pair from behind; the woman is tagged by ROLE only.
export const EldersPark: React.FC = () => (
  <HgGrade world="city" id="d">
    <Footage src="hg/c0_elders_park.mp4" scale={[1.02, 1.06]} vignette={0}>
      <TrackedLabel track={trGrandma as Track} name="КЛИЕНТКА" sub="с пакетом бумаг" box={[240, 260]} side="left" lead={[120, 260]} start={2} size={66} color={PERSONA.zhao} />
    </Footage>
  </HgGrade>
);

// 0.06 «А вот работа настоящая. В Китае это профессия,» — Shanghai; «ПРОФЕССИЯ» stands in the sky BEHIND the towers (sky matte).
export const ShanghaiWord: React.FC = () => (
  <HgGrade world="city" id="f">
    <Footage src="hg/c0_shanghai.mp4" scale={[1.02, 1.07]} pan={[[0, 0], [-20, 10]]} vignette={0}>
      <Word3D text="ПРОФЕССИЯ" x={1390} y={540} size={132} start={56} revealDur={16} depth={0.06} rotY={-6} extrudeDir={[0.4, 1]}
        shadow={{ dx: 0, dy: 0, blur: 30, opacity: 0.25 }} />
      <ForegroundMatte dir="footage/hg/c0_shanghai_fg" count={114} />
      <PinLabel text="Китай, Шанхай" x={636} y={330} start={4} size={46} side="left" />
    </Footage>
  </HgGrade>
);

// 0.08 «Официально это «сопровождающий к врачу»,» — a busy hall from above; one walker isolated and tagged with the official term.
export const HallTop: React.FC = () => (
  <HgGrade world="city" id="h" top={<Caption x={100} y={880} main="ОФИЦИАЛЬНО" size={72} />}>
    <Footage src="hg/c0_hall_top.mp4" scale={[1.02, 1.08]} vignette={0} filter="brightness(0.86) contrast(1.06)">
      <TrackedLabel track={trWalker as Track} name="СОПРОВОЖДАЮЩИЙ" sub="к врачу" box={[110, 170]} side="right" lead={[40, -150]} start={30} size={50} dimOthers={0.9} color={C.lime} />
    </Footage>
  </HgGrade>
);

// 0.10 «Если вы хоть раз отпрашивались с работы, чтобы отвести маму в» — office corridor, someone hurries out; our chat bubble.
export const Office: React.FC = () => (
  <HgGrade world="city" id="j">
    <Footage src="hg/c0_office.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [20, 0]]} vignette={0.1} />
    <ChatBubble x={1000} y={600} w={800} text="Отпрошусь на 2 часа: маму в поликлинику" at={4} time="08:05" size={50} />
  </HgGrade>
);

// 0.13 «А может, вы и есть тот далёкий сын.» — a train window, city then mountains passing (real, Pixabay 146630; replaced an AI clip Dec 1 2026); role card 3 slides in.
export const NightTrain: React.FC = () => (
  <HgGrade world="night" id="m">
    <Footage src="hg/c0_train_window.mp4" scale={[1.05, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    <PersonaCard x={1140} y={330} w={640} kind="man" tint={PERSONA.wei} kicker="РОЛЬ 3" title="ДАЛЁКИЙ СЫН" sub="живёт в другом городе" start={10} from={[260, 0]} rot={-2} dark />
  </HgGrade>
);

// 0.15 «Оно отвечает на неудобный вопрос:» — a carer's hand on an old woman's shoulder (faces out of frame).
export const Carer: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [30, 38], [0, 1], { ...clamp, easing: ease.out });
  return (
    <HgGrade world="city" id="o" top={<Caption x={100} y={800} main="НЕУДОБНЫЙ ВОПРОС" size={92} o={o} dy={(1 - o) * 20} />}>
      <Footage src="hg/c0_carer_shoulder.mp4" scale={[1.24, 1.3]} pan={[[0, -140], [-20, -155]]} vignette={0.15} />
    </HgGrade>
  );
};

// 0.16 «кто поведёт к врачу вас, лет через тридцать.» — wheelchair, hands; the question and a silver year plate 2026 → 2056.
export const Wheelchair: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8], [0, 1], { ...clamp, easing: ease.out });
  return (
    <HgGrade world="city" id="p" top={<>
      <Caption x={100} y={96} main="КТО ПОВЕДЁТ К ВРАЧУ ВАС?" size={84} o={o} dy={(1 - o) * -16} />
      <CounterPlate x={1520} y={760} text="2056" from="2026" start={44} rollDur={22} size={120} caption="через 30 лет" />
    </>}>
      <Footage src="hg/c0_carer_wheelchair.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.15} />
    </HgGrade>
  );
};

// 0.17 (pause) — the episode title stands in the hospital aerial, П2 flash into chapter 1.
export const Title: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 10], [0, 1], { ...clamp, easing: ease.out });
  return (
    <HgGrade world="city" id="q">
      <Footage src="hg/c0_title_aerial.mp4" scale={[1.0, 1.05]} vignette={0} filter="brightness(0.62) saturate(0.9)">
        <Word3D text="НАЁМНЫЙ «ВНУК»" x={960} y={560} size={140} start={-4} revealDur={12} depth={0.07} rotX={8} extrudeDir={[0.3, 1]}
          shadow={{ dx: 20, dy: 50, blur: 20, opacity: 0.4, skewX: -12, scaleY: 0.4 }} />
      </Footage>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,0) 40%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 270, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 56, letterSpacing: 4,
        color: "rgba(255,255,255,.92)", opacity: k, transform: `translateY(${(1 - k) * -14}px)`, textShadow: "0 4px 14px rgba(0,0,0,.6)" }}>ЧТО ЕСЛИ БЫ К ВРАЧУ ВАС ВОДИЛ</div>
    </HgGrade>
  );
};
