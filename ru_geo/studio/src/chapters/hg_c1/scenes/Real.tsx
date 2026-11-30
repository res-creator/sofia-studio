// Chapter 1 ГОРОД-БОЛЬНИЦА — real-footage shots with graphics living inside them (world 1, cool daylight).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { CounterPlate } from "../../../lib/CounterPlate";
import { LimeNumber, PinLabel, SourceCredit } from "../../../lib/Type";
import { Word3D } from "../../../lib/Word3D";
import { TrackedLabel } from "../../../lib/race/TrackedLabel";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { C, FONT, ease } from "../../../lib/theme";
import { HgGrade, Caption } from "../../../lib/hg/Grade";
import { ChatBubble, PhoneFrame } from "../../../lib/hg/AppUI";
import { Sticker } from "../../../lib/hg/Stamp";
import { PERSONA, clamp } from "../../../lib/hg/theme";
import { SmsScreen } from "../../../lib/hg/a/Screens";
import { ClockBadge, HangingSign } from "../../../lib/hg/a/Kit2D";

// 1.01 chapter card over the hall crowd from above (blurred).
export const Card: React.FC = () => <ChapterCardV2 number="1" title="Город-больница" bg={<Footage src="hg/h1_crowd_top.mp4" vignette={0} scale={[1.1, 1.12]} />} />;

// 1.03 «30 лет она проработала бухгалтером» — hands calculating a ledger; silver plate 30 ЛЕТ.
export const Accountant: React.FC = () => (
  <HgGrade world="desk" id="a13" top={<CounterPlate x={1540} y={230} text="30" from="00" start={0} rollDur={20} size={130} caption="лет бухгалтером" />}>
    <Footage src="hg/h1_ledger.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </HgGrade>
);

// 1.04 «и до сих пор пересчитывает сдачу два раза.» — hands counting change from above; lime «×2» on «два раза».
export const Coins: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [50, 58], [0, 1], { ...clamp, easing: ease.back });
  return (
    <HgGrade world="desk" id="a14" top={<>
      <Caption x={100} y={96} main="ПЕРЕСЧИТЫВАЕТ СДАЧУ" size={76} />
      <div style={{ position: "absolute", left: 1460, top: 620, transform: `scale(${k})`, opacity: k > 0 ? 1 : 0 }}><LimeNumber text="×2" size={230} x={0} y={260} start={50} perChar={1} /></div>
    </>}>
      <Footage src="hg/h1_coins.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [20, -10]]} vignette={0} />
    </HgGrade>
  );
};

// 1.06 «Сегодня ей нужно к двум разным врачам.» — an old man from behind in a big atrium; two pins land on the upper floors.
export const TwoDoctors: React.FC = () => (
  <HgGrade world="city" id="a16">
    <Footage src="hg/h1_building_a.mp4" scale={[1.02, 1.07]} vignette={0}>
      <TrackedLabel at={{ x: 520, y: 300, s: 1 }} name="ВРАЧ 1" sub="3 этаж, кабинет 312" box={[150, 110]} side="left" lead={[60, -40]} start={44} size={66} color={C.lime} />
      <TrackedLabel at={{ x: 1500, y: 250, s: 1 }} name="ВРАЧ 2" sub="другой корпус" box={[150, 110]} side="right" lead={[60, -20]} start={56} size={66} color={PERSONA.wei} />
    </Footage>
  </HgGrade>
);

// 1.07 «Звучит просто. Но большая китайская больница похожа на маленький город.» — a station-size hall; «МАЛЕНЬКИЙ ГОРОД» stands in it.
export const SmallCity: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8], [0, 1], { ...clamp, easing: ease.out });
  return (
    <HgGrade world="city" id="a17" top={<Caption x={100} y={880} main="ЗВУЧИТ ПРОСТО" size={66} o={o * interpolate(f, [100, 112], [1, 0], clamp)} />}>
      <Footage src="hg/h1_station.mp4" scale={[1.02, 1.1]} pan={[[0, 0], [-30, 10]]} vignette={0}>
        <Word3D text="МАЛЕНЬКИЙ ГОРОД" x={960} y={360} size={150} start={136} revealDur={16} depth={0.07} rotX={10} extrudeDir={[0.3, 1]}
          shadow={{ dx: 0, dy: 30, blur: 24, opacity: 0.3 }} />
      </Footage>
    </HgGrade>
  );
};

// 1.08 «За 24 год в больницы и поликлиники Китая обратились больше 10 миллиардов раз.» — crowd from above → people rushing;
// year plate 2024, then the counter rolls to 10 000 000 000+ (a number living over the crowd).
export const TenBillion: React.FC = () => {
  const f = useCurrentFrame();
  const lab = interpolate(f, [168, 178], [0, 1], { ...clamp, easing: ease.out });
  return (
    <HgGrade world="city" id="a18" top={<>
      <CounterPlate x={960} y={220} text="2024" from="2000" start={10} rollDur={18} size={96} caption="один год" />
      <BigCount f={f} at={146} dur={40} to={10_000_000_000} y={600} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", opacity: lab, transform: `translateY(${(1 - lab) * 16}px)`,
        fontFamily: FONT.head, fontWeight: 900, fontSize: 66, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,.8)" }}>больше 10 млрд обращений к врачам</div>
      <SourceCredit text="Статбюллетень Госкомздрава КНР за 2024 год: 10,15 млрд" />
    </>}>
      {f < 123 ? <Footage src="hg/h1_crowd_top.mp4" scale={[1.04, 1.1]} vignette={0} filter="brightness(0.8)" />
        : <AbsoluteFill><Footage src="hg/h1_rush.mp4" scale={[1.04, 1.08]} startFrom={0} vignette={0} filter="brightness(0.75)" /></AbsoluteFill>}
    </HgGrade>
  );
};

/** Rolling lime counter with thousands spaces (ru), «+» lands at the end. */
const BigCount: React.FC<{ f: number; at: number; dur: number; to: number; y: number }> = ({ f, at, dur, to, y }) => {
  const k = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.out });
  const v = Math.round(to * k);
  const txt = v.toLocaleString("ru-RU").replace(/\u00a0|\u202f/g, " ") + (k >= 1 ? "+" : "");
  const o = interpolate(f, [at - 6, at], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y - 150, textAlign: "center", opacity: o, fontFamily: FONT.head, fontWeight: 800, fontSize: 150, lineHeight: 1,
      color: C.lime, WebkitTextStroke: `9px ${C.limeOutline}`, paintOrder: "stroke fill", fontVariantNumeric: "tabular-nums", textShadow: "0 8px 20px rgba(0,0,0,.6)",
      transform: `scale(${1 + 0.06 * Math.sin(Math.PI * interpolate(f, [at + dur, at + dur + 8], [0, 1], clamp))})` }}>{txt}</div>
  );
};

// 1.10 «А в 25-м году интернетом пользовалась» — older hands scrolling a phone; silver 2025.
export const ElderPhone: React.FC = () => (
  <HgGrade world="city" id="a110" top={<CounterPlate x={1560} y={210} text="2025" from="2020" start={4} rollDur={14} size={110} caption="интернет" />}>
    <Footage src="hg/h1_phone_old.mp4" scale={[1.05, 1.12]} pan={[[0, 0], [-20, -10]]} vignette={0} />
  </HgGrade>
);

// 1.12 «Живые окошки для пожилых правительство велело сохранить ещё в 20-м году.» — a hanging sign 人工窗口 drops into the hall.
export const LiveWindow: React.FC = () => (
  <HgGrade world="city" id="a112" top={<>
    <CounterPlate x={1600} y={820} text="2020" from="2015" start={130} rollDur={16} size={100} caption="велено сохранить" />
    <SourceCredit text="Госсовет КНР, 2020" />
  </>}>
    <Footage src="hg/h1_station_b.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [20, 0]]} vignette={0}>
      <HangingSign x={760} y={560} cn="人工窗口" ru="ЖИВОЕ ОКОШКО" at={20} w={780} />
    </Footage>
  </HgGrade>
);

// 1.13 «Окошки есть. Очередь к ним тоже.» — a long queue along a street; bracket ОЧЕРЕДЬ along the line of people.
export const Queue: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [38, 52], [0, 1], { ...clamp, easing: ease.out });
  const ok = interpolate(f, [0, 8], [0, 1], { ...clamp, easing: ease.back });
  return (
    <HgGrade world="city" id="a113" top={<>
      <div style={{ position: "absolute", left: 100, top: 96, display: "flex", alignItems: "center", gap: 22, transform: `scale(${ok})`, transformOrigin: "0 50%" }}>
        <div style={{ width: 74, height: 74, borderRadius: 37, background: C.teal, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={44} height={44} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" /></svg></div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 72, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,.7)" }}>ОКОШКИ ЕСТЬ</div>
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d={`M200 690 L${200 + 1500 * k} 690`} stroke={C.crimsonBright} strokeWidth={10} strokeLinecap="round" />
        <path d="M200 660 L200 720" stroke={C.crimsonBright} strokeWidth={10} strokeLinecap="round" opacity={k > 0 ? 1 : 0} />
        <path d="M1700 660 L1700 720" stroke={C.crimsonBright} strokeWidth={10} strokeLinecap="round" opacity={k > 0.98 ? 1 : 0} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", opacity: k, fontFamily: FONT.head, fontWeight: 900, fontSize: 96, color: "#fff",
        textShadow: "0 6px 20px rgba(0,0,0,.8)" }}>И ОЧЕРЕДЬ</div>
    </>}>
      <Footage src="hg/h1_queue_legs.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.1} filter="brightness(1.3) contrast(1.05)" />
    </HgGrade>
  );
};

// 1.14 «Теперь бабушка Чжао – это вы.» — the old man from behind in the atrium is tagged by role only: ВЫ.
export const YouNow: React.FC = () => (
  <HgGrade world="city" id="a114" top={<Caption x={100} y={96} kicker="РОЛЬ 1" main="ТЕПЕРЬ ЭТО ВЫ" size={84} />}>
    <Footage src="hg/h1_building_b.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -10]]} vignette={0}>
      <TrackedLabel at={{ x: 980, y: 640, s: 1 }} name="ВЫ" sub="78 лет · 2 врача" box={[520, 600]} side="right" lead={[120, -20]} start={60} size={80} color={PERSONA.zhao} />
    </Footage>
  </HgGrade>
);

// 1.16 «Приложение просит код из СМС, а очки остались дома.» — the glasses lie on a book at home; the phone asks for the code;
// on «очки» the phone goes out of focus (her eyes) and a sticker ОЧКИ ДОМА slaps on.
export const SmsGlasses: React.FC = () => {
  const f = useCurrentFrame();
  const bl = interpolate(f, [78, 92], [0, 7], { ...clamp, easing: ease.inOut });
  return (
    <HgGrade world="city" id="a116" top={<Sticker x={560} y={170} text="ОЧКИ ДОМА" at={84} rot={-5} size={92} bg={C.lime} ink="#111" />}>
      <Footage src="hg/h1_glasses.mp4" scale={[1.22, 1.28]} pan={[[-170, 40], [-200, 40]]} vignette={0.1} filter="brightness(0.9)" />
      <div style={{ position: "absolute", inset: 0, filter: `blur(${bl}px)` }}>
        <PhoneFrame x={1210} y={40} w={490} rot={4} glare={0.6}><SmsScreen w={456} typeAt={20} /></PhoneFrame>
      </div>
    </HgGrade>
  );
};

// 1.17 «Одна вы не успеете. Хорошо бы позвать сына.» — people rush past at feet level; the clock races toward noon.
export const NoTime: React.FC = () => (
  <HgGrade world="city" id="a117" top={<>
    <ClockBadge x={100} y={90} size={190} from={11.2} to={11.85} at={0} dur={80} label="ВРАЧ ДО 12:00" color="#fff" />
    <Caption x={100} y={820} main="ОДНОЙ НЕ УСПЕТЬ" size={90} />
  </>}>
    <Footage src="hg/h1_rush.mp4" scale={[1.04, 1.1]} startFrom={150} vignette={0} />
  </HgGrade>
);

// 1.18 «Но где он?» — an empty corridor; the message to the son is unread (grey ticks); «ГДЕ ОН?» stands in the corridor.
export const WhereSon: React.FC = () => (
  <HgGrade world="night" id="a118">
    <Footage src="hg/h1_dark_hall.mp4" scale={[1.02, 1.1]} vignette={0} filter="brightness(1.15)">
      <Word3D text="ГДЕ ОН?" x={960} y={290} size={190} start={6} revealDur={10} depth={0.07} rotX={6} extrudeDir={[0.2, 1]} shadow={{ dx: 0, dy: 50, blur: 30, opacity: 0.35, scaleY: 0.3 }} />
    </Footage>
    <ChatBubble x={1060} y={760} w={760} text="Сынок, сходишь со мной к врачу?" at={-14} time="07:02" size={46} />
  </HgGrade>
);
