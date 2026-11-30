// Chapter 3 ОДИН ДЕНЬ ВНУЧКИ — persona card on the desk, morning, the real Li Suyu (text card + source), the SP10 checklist over fast
// real cuts, the queue chat, certificate on the desk, our video-call UI, Вэй, the price tag. Content in frame from frame 1.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { CounterPlate } from "../../../lib/CounterPlate";
import { LimeNumber, SourceCredit } from "../../../lib/Type";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { GraphiteBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { TrackedLabel } from "../../../lib/race/TrackedLabel";
import { C, FONT, ease } from "../../../lib/theme";
import { HgGrade, Caption } from "../../../lib/hg/Grade";
import { Desk } from "../../../lib/hg/Desk";
import { PersonaCard } from "../../../lib/hg/Persona";
import { InkStamp, Sticker } from "../../../lib/hg/Stamp";
import { ChatBubble, PhoneFrame } from "../../../lib/hg/AppUI";
import { drawStandardCover } from "../../../lib/hg/Doc3D";
import { HG, PERSONA, clamp } from "../../../lib/hg/theme";
import { AlarmScreen, VideoCallScreen } from "../../../lib/hg/a/Screens";
import { Bubble, Certificate, Checklist, ClockBadge, MonthGrid, PressCard, PriceTag } from "../../../lib/hg/a/Kit2D";

// 3.01 card over the morning bus (blurred).
export const Card: React.FC = () => <ChapterCardV2 number="3" title="Один день внучки" bg={<Footage src="hg/h3_bus.mp4" vignette={0} scale={[1.1, 1.12]} startFrom={0} />} />;

/** Card face-down → flips (rotateY) at `at`. */
const Flip: React.FC<{ at: number; x: number; y: number; w: number; back: string; children: React.ReactNode }> = ({ at, x, y, w, back, children }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.inOut });
  const lift = Math.sin(p * Math.PI) * 70;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.6, transform: `translateY(${-lift}px)`, perspective: 1600 }}>
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateY(${180 * (1 - p)}deg)` }}>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden" }}><div style={{ position: "absolute", left: -x, top: -y }}>{children}</div></div>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderRadius: w * 0.035,
          background: "repeating-linear-gradient(45deg,#1E2A38 0 18px,#223142 18px 36px)", boxShadow: "0 24px 40px rgba(0,0,0,.45), inset 0 0 0 10px rgba(255,255,255,.08)",
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: w * 0.11, color: "rgba(255,255,255,.88)", letterSpacing: 4 }}>{back}</div>
      </div>
    </div>
  );
};

// 3.02 «Меняемся ролями. Теперь вы Сяо Линь, вам 24, и вы тоже выдуманная.» — the РОЛЬ 2 card from the cold open flips over and
// becomes Сяо Линь's persona card; «24» pops; stamp ВЫДУМАНА on «выдуманная».
export const LinCard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Desk tilt={28} push={[1.0, 1.08]} pan={[[0, 0], [0, -16]]} rotZ={[1.2, -0.6]} id="dk302" top={<>
      <Caption x={960} y={84} main="МЕНЯЕМСЯ РОЛЯМИ" size={90} align="center" w={1700} />
      {f > 90 && <div style={{ position: "absolute", left: 1320, top: 1000 }}><LimeNumber text="24 года" x={0} y={0} size={110} start={94} perChar={1.5} /></div>}
      <InkStamp x={1560} y={300} text="ВЫДУМАНА" sub="как и Чжао" at={148} rot={8} size={76} id="st302" />
    </>}>
      <Flip at={16} x={300} y={300} w={1000} back="РОЛЬ 2 · ВЕДЁТЕ ВЫ">
        <PersonaCard x={300} y={300} w={1000} kind="young" tint={PERSONA.lin} kicker="ТЕПЕРЬ ВЫ" title="СЯО ЛИНЬ" sub="сопровождающая к врачу" start={-30} />
      </Flip>
    </Desk>
  );
};

// 3.03 «Подъём в 5 утра.» — dark bedroom, the phone alarm rings 05:00.
export const Alarm: React.FC = () => (
  <HgGrade world="night" id="c303">
    <Footage src="hg/h3_alarm.mp4" scale={[1.1, 1.14]} vignette={0} filter="brightness(0.7) blur(8px)" />
    <PhoneFrame x={700} y={30} w={500} rot={-4} glare={0.4}><AlarmScreen w={466} /></PhoneFrame>
  </HgGrade>
);

// 3.04 «В 7:30 встречаете клиентку» — inside a morning bus; the silver clock rolls 05:00 → 07:30.
export const Bus: React.FC = () => (
  <HgGrade world="city" id="c304" top={<CounterPlate x={1560} y={200} text="07:30" from="05:00" start={-2} rollDur={20} size={116} caption="утро" />}>
    <Footage src="hg/h3_bus.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} startFrom={40} />
  </HgGrade>
);

// 3.05 «у входа, за полчаса до открытия.» — the hospital entrance; pin ВХОД, chip «до открытия 30 мин».
export const Entrance: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [26, 34], [0, 1], { ...clamp, easing: ease.back });
  return (
    <HgGrade world="city" id="c305" top={<>
      <div style={{ position: "absolute", left: 100, top: 96, transform: `scale(${k})`, transformOrigin: "0 50%", display: "flex", alignItems: "center", gap: 20, background: "rgba(10,14,20,.8)", borderRadius: 20, padding: "16px 28px" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 84, color: "#fff", fontVariantNumeric: "tabular-nums" }}>07:30</div>
        <div style={{ fontFamily: FONT.small, fontWeight: 700, fontSize: 44, color: C.lime }}>до открытия 30 мин</div>
      </div>
    </>}>
      <Footage src="hg/h3_entrance.mp4" scale={[1.1, 1.16]} pan={[[0, 40], [-20, 40]]} vignette={0}>
        <TrackedLabel at={{ x: 1180, y: 700, s: 1 }} name="ВХОД" sub="клиентка ждёт" box={[260, 300]} side="right" lead={[60, -120]} start={0} size={70} color={PERSONA.lin} />
      </Footage>
    </HgGrade>
  );
};

// 3.06 «График настоящий:» — a real Shanghai street; sticker ГРАФИК НАСТОЯЩИЙ.
export const RealSchedule: React.FC = () => (
  <HgGrade world="city" id="c306" top={<Sticker x={960} y={540} text="ГРАФИК НАСТОЯЩИЙ" at={6} rot={-4} size={100} bg={C.lime} ink="#111" />}>
    <Footage src="hg/h3_shanghai.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </HgGrade>
);

// 3.07 «так работает сопровождающая из Шанхая Ли Суюй, о ней писало издание Sixth Tone. Ей 22.» — a Shanghai lane; a text-only
// press card (no photo of a real person), source tag, age.
export const Suyu: React.FC = () => (
  <HgGrade world="city" id="c307" top={<>
    <PressCard x={940} y={150} w={840} at={-6} kicker="РЕАЛЬНЫЙ ЧЕЛОВЕК · ШАНХАЙ" name="ЛИ СУЮЙ" source="источник: Sixth Tone" srcAt={142}
      lines={[{ t: "сопровождающая к врачу", at: 20 }, { t: "подъём в 5:00, клиент в 7:30", at: 60 }, { t: "22 года", at: 186, lime: true }]} />
    <SourceCredit text="Sixth Tone, 13.11.2026 (пересказ)" />
  </>}>
    <Footage src="hg/h3_lane.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [30, 0]]} vignette={0} filter="brightness(0.75) saturate(0.9)" />
  </HgGrade>
);

// 3.08 «Медицинского образования у неё нет, и первое время она сама не понимала половины слов врача.» — a doctor and a patient at
// a desk (hands only); chip МЕДОБРАЗОВАНИЯ НЕТ; the doctor's words float up and half of them turn into «???».
const WORDS: [string, number, number][] = [["лейкоциты", 980, 240], ["анамнез", 1300, 380], ["КТ с контрастом", 880, 470], ["гипертензия", 1260, 590], ["ЭКГ", 1010, 700], ["дозировка", 1350, 790]];
export const DoctorWords: React.FC = () => {
  const f = useCurrentFrame();
  const chip = interpolate(f, [6, 14], [0, 1], { ...clamp, easing: ease.back });
  return (
    <HgGrade world="city" id="c308" top={<>
      <div style={{ position: "absolute", left: 100, top: 96, transform: `scale(${chip})`, transformOrigin: "0 50%", display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 80, height: 80, borderRadius: 40, background: C.crimsonBright, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={46} height={46} viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" /></svg></div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,.8)" }}>МЕДОБРАЗОВАНИЯ НЕТ</div>
      </div>
      {WORDS.map(([w, x, y], i) => {
        const a = interpolate(f, [96 + i * 6, 104 + i * 6], [0, 1], { ...clamp, easing: ease.back });
        const q = i % 2 === 0 && f > 140 + i * 3;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, a * 2), transform: `translateY(${(1 - a) * 30 + Math.sin(f / 12 + i) * 6}px) scale(${0.7 + 0.3 * a})`,
            background: q ? C.crimsonBright : "rgba(255,255,255,.95)", color: q ? "#fff" : HG.uiInk, fontFamily: FONT.head, fontWeight: 900, fontSize: 54, padding: "10px 24px", borderRadius: 14,
            boxShadow: "0 12px 26px rgba(0,0,0,.4)", whiteSpace: "nowrap" }}>{q ? "???" : w}</div>
        );
      })}
    </>}>
      <Footage src="hg/h3_doctor.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    </HgGrade>
  );
};

// 3.09 «У неё около 28 заказов в месяц.» — a planner page on the desk fills with 28 coral order marks.
export const Month: React.FC = () => (
  <Desk tilt={26} push={[1.0, 1.08]} pan={[[0, 0], [0, -10]]} rotZ={[-1.5, 0]} id="dk309"
    top={<div style={{ position: "absolute", left: 1400, top: 420 }}>
      <LimeNumber text="≈ 28" x={0} y={0} size={170} start={30} perChar={1.5} style={{ position: "relative", transform: "none" }} />
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 58, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,.8)", marginTop: 10 }}>заказов<br />в месяц</div>
    </div>}>
    <MonthGrid x={140} y={150} w={840} n={28} at={30} dur={44} title="Ли Суюй · месяц" />
  </Desk>
);

// 3.10 SP10 checklist over fast real cuts (0.8–4 s each). Local cuts: lane → ticket → tubes → CT → pay → notes → pills.
const CUTS: [number, number, string, number?][] = [[0, 40, "hg/h3_lane.mp4", 230], [40, 75, "hg/h3_ticket.mp4"], [75, 117, "hg/c5_lab.mp4", 100], [117, 162, "hg/h3_ct.mp4", 0],
  [162, 186, "hg/h3_pay.mp4"], [186, 315, "hg/h3_writing.mp4"], [315, 365, "hg/h3_pills.mp4"]];
const ROWS = ["взять номерок", "сдать кровь", "снимок, другой корпус", "оплатить", "записать слово в слово", "забрать лекарства"];
const TICKS = [55, 95, 146, 164, 250, 337];
export const ChecklistScene: React.FC = () => {
  const f = useCurrentFrame();
  const q = interpolate(f, [0, 8], [0, 1], { ...clamp, easing: ease.out });
  return (
    <HgGrade world="city" id="c310" top={<>
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${(1 - q) * -60}px)` }}>
        <Checklist x={100} y={150} w={700} rows={ROWS} ticks={TICKS} title="ЧТО ВЫ ДЕЛАЕТЕ" />
      </div>
      <ChatBubble x={1000} y={720} w={800} text="Вэй, врач сказал: снимок в норме" at={268} time="10:14" size={46} />
    </>}>
      {CUTS.map(([a, b, src, sf], i) => (
        <Sequence key={i} from={a} durationInFrames={b - a}>
          <Footage src={src} scale={src.includes("h2_iv") ? [1.45, 1.55] : src.includes("h3_ct") ? [2.0, 2.2] : [1.04, 1.1]} pan={[[60, 0], [30, 0]]} vignette={0} startFrom={sf ?? 0}
            filter={src.includes("h2_iv") ? "brightness(1.3)" : undefined} />
        </Sequence>
      ))}
    </HgGrade>
  );
};

// 3.11 «а в очереди просто разговариваете. Через 20 минут бабушка знает, что вы не замужем. Через 40 у неё на примете соседский внук.»
export const QueueTalk: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <HgGrade world="city" id="c311" top={<>
      <Caption x={100} y={96} main="ПРОСТО РАЗГОВОР" size={80} o={interpolate(f, [26, 34], [0, 1], clamp)} />
      <Bubble x={160} y={430} w={820} text="Так ты не замужем?" chip="20 мин" at={72} size={62} />
      <Bubble x={980} y={560} w={820} text="А у соседки внук — инженер!" chip="40 мин" at={168} size={58} tail="right" />
    </>}>
      {f < 160 ? <Footage src="hg/h3_waiting.mp4" scale={[1.04, 1.1]} vignette={0} /> : <Sequence from={160}><Footage src="hg/h3_talk.mp4" scale={[1.04, 1.1]} vignette={0} /></Sequence>}
    </HgGrade>
  );
};

// 3.12 «В её агентстве учат всерьёз:» — first-aid training on a manikin.
export const Cpr: React.FC = () => (
  <HgGrade world="city" id="c312" top={<Caption x={100} y={96} kicker="В ЕЁ АГЕНТСТВЕ" main="УЧАТ ВСЕРЬЁЗ" size={92} />}>
    <Footage src="hg/h3_cpr.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </HgGrade>
);

/** Miniature of the GB/T cover (same drawing as the 3D page in the cold open). */
const StdCover: React.FC<{ w: number }> = ({ w }) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!; drawStandardCover(c.getContext("2d")!, c.width, c.height); }, []);
  return <canvas ref={ref} width={700} height={990} style={{ width: w, height: w * 1.414, display: "block" }} />;
};

// 3.13 «первая помощь в Красном Кресте, экзамен, сертификат. Так учат не везде, поэтому и понадобился стандарт.» — certificate on
// the desk; stamps; two «без обучения» slips; the national standard slides on top.
export const CertificateScene: React.FC = () => {
  const f = useCurrentFrame();
  const slip = (i: number) => interpolate(f, [130 + i * 6, 140 + i * 6], [0, 1], { ...clamp, easing: ease.out });
  const std = interpolate(f, [182, 196], [0, 1], { ...clamp, easing: ease.out });
  return (
    <Desk tilt={26} push={[1.0, 1.07]} pan={[[0, 0], [0, -12]]} rotZ={[-1, 0.5]} id="dk313"
      top={<Caption x={100} y={84} kicker="ПЕРВАЯ ПОМОЩЬ · КРАСНЫЙ КРЕСТ" main="ЭКЗАМЕН, СЕРТИФИКАТ" size={74} />}>
      <Certificate x={110} y={250} w={860} rot={-3} />
      <InkStamp x={560} y={790} text="ЭКЗАМЕН СДАН" at={56} rot={-9} size={72} id="st313" />
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: 1010 + i * 12, top: 300 + i * 280, width: 370, height: 210, background: "#EEE8DA", transform: `translateX(${(1 - slip(i)) * 600}px) rotate(${6 - i * 9}deg)`,
          boxShadow: "0 20px 34px rgba(0,0,0,.4)", borderRadius: 8, padding: "34px 36px", boxSizing: "border-box" }}>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 36, color: HG.ink }}>ДРУГОЕ АГЕНТСТВО</div>
          <div style={{ marginTop: 18, display: "inline-block", fontFamily: FONT.head, fontWeight: 900, fontSize: 34, color: "#fff", background: C.crimsonBright, padding: "6px 16px", borderRadius: 8, whiteSpace: "nowrap" }}>без обучения</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 1405, top: 170, transform: `translateY(${(1 - std) * -900}px) rotate(${4 - 4 * std}deg)`, boxShadow: "0 30px 50px rgba(0,0,0,.5)" }}>
        <StdCover w={300} />
      </div>
      <InkStamp x={1555} y={400} text="СТАНДАРТ" at={200} rot={-7} size={52} id="st313b" />
    </Desk>
  );
};

// 3.14 «К обеду бабушка Чжао успевает к обоим врачам.» — the hospital entrance at midday; clock to 12:00; two doctors ticked.
export const Exit: React.FC = () => {
  const f = useCurrentFrame();
  const t = (a: number) => interpolate(f, [a, a + 8], [0, 1], { ...clamp, easing: ease.back });
  return (
    <HgGrade world="city" id="c314" top={<>
      <ClockBadge x={100} y={90} size={190} from={11.4} to={12} at={10} dur={30} label="К ОБЕДУ" />
      {["ВРАЧ 1", "ВРАЧ 2"].map((s, i) => (
        <div key={i} style={{ position: "absolute", left: 100 + i * 520, top: 820, display: "flex", alignItems: "center", gap: 18, transform: `scale(${t(64 + i * 12)})`, transformOrigin: "0 50%" }}>
          <div style={{ width: 80, height: 80, borderRadius: 40, background: C.teal, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={48} height={48} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" /></svg></div>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 76, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,.8)" }}>{s}</div>
        </div>
      ))}
    </>}>
      <Footage src="hg/h3_exit.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [20, -10]]} vignette={0} filter="brightness(1.08)" />
    </HgGrade>
  );
};

// 3.15 «На выходе она звонит сыну по видео: «Всё хорошо, мне внучка помогла».» — our video-call UI (silhouette tiles, no faces).
export const VideoCall: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 140], [1.0, 1.06], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: "blur(14px) brightness(0.85) saturate(0.9)", transform: "scale(1.1)" }}><Footage src="hg/h1_dark_hall.mp4" vignette={0} startFrom={20} /></AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <PhoneFrame x={700} y={8} w={520} rot={-2} glare={0.4}><VideoCallScreen w={484} lineAt={74} line="«Всё хорошо, мне внучка помогла»" /></PhoneFrame>
        <div style={{ position: "absolute", left: 100, top: 400, fontFamily: FONT.head, fontWeight: 900, fontSize: 76, color: "#fff", lineHeight: 1.05, textShadow: "0 6px 18px rgba(0,0,0,.7)" }}>ЗВОНОК<br />СЫНУ</div>
      </AbsoluteFill>
      <Vignette strength={0.3} />
      <Grain id="g315" opacity={0.03} />
    </AbsoluteFill>
  );
};

// 3.16 «Вэй секунду молчит. Своих детей у него пока нет.» — an office in the evening; Вэй's persona card.
export const Wei: React.FC = () => {
  const f = useCurrentFrame();
  const dots = Math.floor(f / 8) % 4;
  return (
    <HgGrade world="night" id="c316" top={<>
      <div style={{ position: "absolute", left: 100, top: 110, fontFamily: FONT.head, fontWeight: 900, fontSize: 110, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.8)", opacity: interpolate(f, [40, 50], [1, 0.35], clamp) }}>
        {".".repeat(dots + 1)}</div>
      <PersonaCard x={980} y={330} w={800} kind="man" tint={PERSONA.wei} kicker="СЫН" title="ВЭЙ" sub="своих детей пока нет" tag="ПЕРСОНАЖ ВЫМЫШЛЕН" start={-6} from={[260, 0]} rot={-2} dark />
    </>}>
      <Footage src="hg/h3_office.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(0.8)" />
    </HgGrade>
  );
};

// 3.17 «Но сколько стоит такая внучка?» — a paper price tag hangs over the desk: «? ¥» → into chapter 4.
export const PriceTagScene: React.FC = () => (
  <Desk tilt={22} push={[1.0, 1.1]} pan={[[0, 0], [0, -20]]} rotZ={[0, 0]} id="dk317" top={<>
    <PriceTag x={900} y={40} w={580} title="«ВНУЧКА»" sub="2 часа, к врачу" price="? ¥" at={-10} rot={-6} />
    <Caption x={100} y={860} main="СКОЛЬКО СТОИТ?" size={96} />
  </>} />
);
