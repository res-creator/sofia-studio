import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Footage, Plate } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import type { Cam } from "../../../lib/three/CameraRig";
import { project } from "../../../lib/three/CameraRig";
import { ChapterCardB } from "../../../lib/bt/b/ChapterCardB";
import { EarthScene, POP_CENTERS, ll2v, type EarthCam } from "../../../lib/bt/Earth";
import { BreathPuffs } from "../../../lib/bt/Breath3D";
import { InvoiceCard } from "../../../lib/bt/Invoice";
import { CourierSunrise, courierHeadSun } from "../../../lib/bt/b/CourierSunrise";
import { ReceiptPrint, TornInvoice, Wisps2D } from "../../../lib/bt/b/Graphics";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, Kicker, Strike, Tag } from "../../../lib/bt/Type";
import { BT, C, FONT, clamp, ease, lerp, lerp3 } from "../../../lib/bt/theme";
import { at } from "../timeline";

const Canvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>{children}</ThreeCanvas>
);
const emit = (sz = 1) => POP_CENTERS.map(([lat, lon, w]) => {
  const n = ll2v(lat, lon, 1);
  return { pos: ll2v(lat, lon, 1.012), dir: [n[0] * 0.24, n[1] * 0.24, n[2] * 0.24] as [number, number, number], period: 1.0, weight: 0.5 + 0.5 * w, size: (0.8 + 0.5 * w) * sz, spread: 0.06, life: 3.2 };
});

// 6.01 card over the breathing Earth (blurred).
export const Card: React.FC = () => {
  const f = useCurrentFrame();
  return <ChapterCardB number="6" title="За что платить" bg={
    <EarthScene utc={4} cam={{ lat: 20, lon: 100, dist: 3.4, tlat: 18, tlon: 100, tdist: 0, fov: 30 }} dayGain={1.15} nightBoost={2.2}
      inner={<BreathPuffs t={f / 30 + 5} emitters={emit()} n={6} scale={150} opacity={0.3} maxPuffs={3} additive />} />} />;
};

// 6.02 «Если бы всё человечество платило за свой выдох по нынешней европейской цене, вышло бы больше 170 миллиардов евро в год.»
// The whole planet breathes; the camera pulls back until the puffs wrap it like a shell; the sum lands on «170».
export const EarthTotal: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 240], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: EarthCam = { lat: lerp(15, 22, p), lon: lerp(95, 118, p), dist: lerp(2.6, 3.9, p), tlat: lerp(15, 18, p), tlon: lerp(95, 118, p), tdist: lerp(0.3, 0.0, p), fov: 30 };
  return (
    <BtGrade look="data" id="g602" top={<>
      <Kicker text="ВСЁ ЧЕЛОВЕЧЕСТВО · ПО ЦЕНЕ ЕС" x={110} y={110} at={at("earthTotal", 487.3)} size={50} />
      <BigNumber n="> 170 млрд €" label="в год: выдох человечества по цене тонны CO2 в ЕС (наш расчёт)" x={110} y={700} at={at("earthTotal", 492.2)} size={170} labelSize={42} labelWidth={1100} />
    </>}>
      <EarthScene utc={4} cam={cam} dayGain={1.15} nightBoost={2.2}
        inner={<BreathPuffs t={f / 30 + 5} emitters={emit(1.1)} n={7} scale={150} opacity={0.34} maxPuffs={3} additive />} />
    </BtGrade>
  );
};

// 6.03 «Одна Россия отдавала бы около 310 миллиардов рублей.» — Moscow skyline at sunset (real).
export const Russia: React.FC = () => (
  <BtGrade look="air" id="g603" top={<>
    <Kicker text="ОДНА РОССИЯ" x={110} y={110} at={at("russia", 494.9)} size={60} />
    <BigNumber n="≈ 310 млрд ₽" label="в год (наш расчёт)" x={110} y={700} at={at("russia", 496.5)} size={170} labelSize={44} labelWidth={900} />
  </>}>
    <Footage src="bt/c6_moscow.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-40, 0]]} vignette={0} />
  </BtGrade>
);

// 6.04 «А теперь обещанный парадокс.» — an airliner wing over the clouds at sunset (real).
export const Paradox: React.FC = () => (
  <BtGrade look="fossil" id="g604" top={<OutlineText text="ПАРАДОКС" size={200} x={960} y={500} width={1500} start={at("paradox", 499.9)} dur={10} stroke={7} glow={1} />}>
    <Footage src="bt/c6_wing.mp4" scale={[1.04, 1.1]} vignette={0} />
  </BtGrade>
);

// 6.05 «Частный самолёт за час полёта может выбросить тонны углекислого газа.» — a small plane over the cliffs (real, from the cockpit);
// ORANGE (fuel) wisps stream back from the wing.
export const JetTons: React.FC = () => (
  <BtGrade look="fossil" id="g605" top={<>
    <Kicker text="ЧАСТНЫЙ САМОЛЁТ · 1 ЧАС ПОЛЁТА" x={110} y={110} at={at("jetTons", 501.5)} size={52} />
    <Kicker text="= ТОННЫ CO2" x={1810} y={880} at={at("jetTons", 504.6)} size={96} anchor="right" color={BT.fossil} />
  </>}>
    <Footage src="bt/c6_plane.mp4" scale={[1.04, 1.1]} vignette={0} />
    <Wisps2D points={[[420, 860], [300, 760]]} rate={1.6} dir={[-260, 160]} size={130} opacity={0.5} color="232,116,42" seed="jt" />
  </BtGrade>
);

// 6.06 «Но налог у нас только на выдох, а в мягком кресле дышат спокойно.» — the view a passenger has from the cabin (real); one slow
// breath wisp.
export const Seat: React.FC = () => (
  <BtGrade look="air" id="g606" top={<>
    <Kicker text="НАЛОГ — ТОЛЬКО НА ВЫДОХ" x={110} y={110} at={at("seat", 507.3)} size={60} color={C.lime} />
    <Kicker text="В МЯГКОМ КРЕСЛЕ ДЫШАТ СПОКОЙНО" x={110} y={880} at={at("seat", 509.0)} size={56} />
  </>}>
    <Footage src="bt/c6_cabin_view.mp4" scale={[1.04, 1.1]} vignette={0} />
    <Wisps2D points={[[1500, 620]]} rate={0.3} dir={[-80, -140]} size={120} opacity={0.28} seed="st" />
  </BtGrade>
);

// 6.07 «Поэтому день на велосипеде стоил бы Мише почти 10 рублей, а день в частном самолёте его пассажиру около 6.» — SP14: two
// thermal receipts print side by side: Миша's is LONG, the passenger's SHORT; each total appears whole when printed.
export const Receipts: React.FC = () => {
  const a1 = at("receipts", 511.8), a2 = at("receipts", 516.1);
  return (
    <BtGrade look="paper" id="g607" top={<>
      <Tag text="МИША, КУРЬЕР" x={190} y={100} at={-10} size={44} dot={BT.courier} />
      <Tag text="ПАССАЖИР ЧАСТНОГО САМОЛЁТА" x={1810} y={100} at={-10} size={42} anchor="right" dot={BT.fossil} />
    </>}>
      <Plate src="bt/tex/wood_diff.jpg" scale={[1.0, 1.05]} filter="brightness(0.5)" />
      <ReceiptPrint x={150} y={150} w={560} at={a1} dur={at("receipts", 514.75) - a1} paperH={790} lines={[
        { t: "ВЫДУМАНО", bold: true, color: BT.stamp, size: 40 }, { t: "«налог на выдох»", size: 38 }, { t: "день на велосипеде", size: 40, gap: 26 },
        { t: "вдохов-выдохов: много", size: 38 }, { t: "пульс: высокий", size: 38 }, { t: "в гору: да", size: 38 }, { t: "— — — — — — —", size: 38, gap: 26 }, { t: "ИТОГО", bold: true, size: 44 },
        { t: "≈ 10 ₽", big: true, size: 130, gap: 14 },
      ]} />
      <ReceiptPrint x={1000} y={150} w={560} at={a2} dur={at("receipts", 518.9) - a2} paperH={540} lines={[
        { t: "ВЫДУМАНО", bold: true, color: BT.stamp, size: 40 }, { t: "«налог на выдох»", size: 38 }, { t: "день в мягком кресле", size: 40, gap: 26 },
        { t: "ИТОГО", bold: true, size: 44, gap: 26 }, { t: "≈ 6 ₽", big: true, size: 130, gap: 14 },
      ]} />
    </BtGrade>
  );
};

// 6.08 «Самый большой счёт пришёл бы тому, кто больше двигается, а не тому, кто больше жжёт.» — split screen: pedalling (real) | a
// jet engine (real).
const Half: React.FC<{ side: 0 | 1; src: string; children?: React.ReactNode }> = ({ side, src, children }) => (
  <div style={{ position: "absolute", left: side * 960, top: 0, width: 960, height: 1080, overflow: "hidden", borderLeft: side ? "6px solid #0a0a0a" : undefined }}>
    <div style={{ position: "absolute", left: -480, top: 0, width: 1920, height: 1080 }}><Footage src={src} scale={[1.08, 1.14]} vignette={0} /></div>
    {children}
  </div>
);
export const MoveBurn: React.FC = () => (
  <BtGrade look="air" id="g608" top={<>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 360, background: "linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,.75))" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 240, background: "linear-gradient(0deg, rgba(0,0,0,0), rgba(0,0,0,.6))" }} />
    <Kicker text="САМЫЙ БОЛЬШОЙ СЧЁТ" x={960} y={110} at={2} size={56} anchor="center" />
    <Kicker text="КТО БОЛЬШЕ ДВИГАЕТСЯ" x={480} y={820} at={at("moveBurn", 522.4)} size={56} anchor="center" color={C.lime} />
    <Kicker text="ПЛАТИТ" x={480} y={900} at={at("moveBurn", 523.0)} size={56} anchor="center" color={C.lime} />
    <Kicker text="КТО БОЛЬШЕ ЖЖЁТ" x={1440} y={820} at={at("moveBurn", 524.6)} size={56} anchor="center" color={BT.fossil} />
    <Kicker text="НЕТ" x={1440} y={900} at={at("moveBurn", 525.1)} size={56} anchor="center" color={BT.fossil} />
  </>}>
    <Half side={0} src="bt/c6_legs.mp4" />
    <Half side={1} src="bt/c6_engine.mp4" />
  </BtGrade>
);

// 6.09 «И это был бы налог с головы. Семья с тремя детьми платила бы больше, богатая она или бедная.» — a family at an outdoor table
// (real); every head gets a lime «+» badge.
const HEADS: [number, number][] = [[240, 456], [504, 288], [816, 408], [998, 418], [1224, 178], [1690, 432]];
export const Family: React.FC = () => {
  const f = useCurrentFrame();
  const b0 = at("family", 528.6);
  return (
    <BtGrade look="air" id="g609" top={<>
      <Kicker text="НАЛОГ С ГОЛОВЫ" x={110} y={790} at={at("family", 526.3)} size={72} color={C.lime} />
      {HEADS.map(([x, y], i) => { const k = interpolate(f, [b0 + i * 4, b0 + i * 4 + 6], [0, 1], { ...clamp, easing: ease.back });
        return k > 0 ? <div key={i} style={{ position: "absolute", left: x - 32, top: Math.max(90, y - 140), width: 64, height: 64, borderRadius: "50%", transform: `scale(${k})`, background: C.lime,
          border: `4px solid ${C.limeOutline}`, fontFamily: FONT.head, fontWeight: 900, fontSize: 46, lineHeight: "54px", textAlign: "center", color: "#1a1a1a", boxShadow: "0 6px 14px rgba(0,0,0,.5)" }}>+</div> : null; })}
      <Kicker text="БОГАТАЯ ИЛИ БЕДНАЯ — ВСЁ РАВНО" x={110} y={900} at={at("family", 530.6)} size={56} />
    </>}>
      <Footage src="bt/c6_family.mp4" scale={[1.04, 1.08]} vignette={0} />
    </BtGrade>
  );
};

// 6.10 «А углерод, за который берут деньги, через год снова вырастет в поле пшеницей.» — young green wheat (real).
export const Sprout: React.FC = () => (
  <BtGrade look="field" id="g610" top={<>
    <Kicker text="УГЛЕРОД ИЗ «КВИТАНЦИИ»" x={110} y={110} at={at("sprout", 533.1)} size={52} />
    <Kicker text="ЧЕРЕЗ ГОД — СНОВА ПШЕНИЦА" x={110} y={880} at={at("sprout", 535.4)} size={72} color={C.lime} />
  </>}>
    <Footage src="bt/c6_wheat_green.mp4" scale={[1.04, 1.12]} pan={[[0, 20], [0, -20]]} vignette={0} />
  </BtGrade>
);

// 6.11 «Поэтому настоящий вопрос не в дыхании. Выдох похож на долг, который мы сразу возвращаем.» — a woman breathes by the sea
// (real, back view); soft breath wisps; the loop arrow.
export const RealQuestion: React.FC = () => {
  const f = useCurrentFrame();
  const a = at("realQuestion", 542.3);
  const k = interpolate(f, [a, a + 18], [0, 1], { ...clamp, easing: ease.inOut });
  return (
    <BtGrade look="air" id="g611" top={<>
      <Kicker text="НАСТОЯЩИЙ ВОПРОС — НЕ В ДЫХАНИИ" x={110} y={110} at={at("realQuestion", 538.9)} size={60} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <circle cx={1560} cy={480} r={130} fill="none" stroke={BT.leaf} strokeWidth={16} strokeLinecap="round" strokeDasharray={817} strokeDashoffset={817 * (1 - 0.88 * k)} transform="rotate(-80 1560 480)" />
        {k > 0.85 && <path d="M 1560 330 l 34 22 l -36 22" fill="none" stroke={BT.leaf} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      <Kicker text="ВЫДОХ = ДОЛГ, КОТОРЫЙ СРАЗУ ВОЗВРАЩАЕМ" x={110} y={900} at={a} size={56} color={C.lime} />
    </>}>
      <Footage src="bt/c6_beach_breath.mp4" scale={[1.04, 1.1]} vignette={0} />
      <Wisps2D points={[[960, 520]]} rate={0.4} dir={[40, -220]} size={110} opacity={0.26} seed="rq" />
    </BtGrade>
  );
};

// 6.12 «А настоящий счёт лежит в другом месте:» — our invoice on the desk gets struck out; an arrow points out of frame.
export const Elsewhere: React.FC = () => (
  <BtGrade look="paper" id="g612" top={<>
    <Strike x={560} y={520} w={760} at={at("elsewhere", 545.6)} rot={-24} thick={26} />
    <Kicker text="НАСТОЯЩИЙ СЧЁТ →" x={1810} y={460} at={at("elsewhere", 545.0)} size={72} anchor="right" color={C.lime} />
    <Kicker text="В ДРУГОМ МЕСТЕ" x={1810} y={560} at={at("elsewhere", 546.3)} size={60} anchor="right" />
  </>}>
    <Plate src="bt/tex/wood_diff.jpg" scale={[1.02, 1.08]} filter="brightness(0.6)" />
    <InvoiceCard x={330} y={60} w={600} at={-12} rot={-4} rowsAt={-99} totalAt={-99} total="2 100 ₽" />
  </BtGrade>
);

// 6.13 «в трубе электростанции, в бензобаке и в тарелке.» — three fast real shots, one word each (cuts 3 f before the words).
const BILL: [string, string, number][] = [["bt/c6_chimney.mp4", "ТРУБА", 0], ["bt/c6_gas.mp4", "БЕНЗОБАК", 51], ["bt/c6_plate.mp4", "ТАРЕЛКА", 85]];
export const RealBill: React.FC = () => (
  <BtGrade look="fossil" id="g613">
    {BILL.map(([src, word, from], i) => (
      <Sequence key={i} from={from} durationInFrames={(BILL[i + 1]?.[2] ?? 115) - from}>
        {i === 1 ? <Footage src={src} scale={[1.7, 1.74]} pan={[[-250, -372], [-262, -376]]} vignette={0} /> : <Footage src={src} scale={[1.05, 1.12]} vignette={0} />}
        <AbsoluteFill><Kicker text={word} x={960} y={840} at={2} size={110} anchor="center" color={i === 2 ? "#fff" : BT.fossil} /></AbsoluteFill>
      </Sequence>
    ))}
  </BtGrade>
);

// 6.14 «Миша рвёт выдуманную квитанцию,» — the invoice tears in two and the halves fall away.
export const Tear: React.FC = () => (
  <BtGrade look="paper" id="g614" top={<Tag text="МИША" x={110} y={140} at={-10} size={50} dot={BT.courier} />}>
    <Plate src="bt/tex/wood_diff.jpg" scale={[1.08, 1.02]} pan={[[30, 0], [0, 0]]} filter="brightness(0.6)" />
    <TornInvoice x={650} y={40} w={620} tearAt={at("tear", 551.95)} total="2 100 ₽" />
  </BtGrade>
);

// 6.15 «садится на велосипед и дышит полной грудью. Бесплатно.» — ★ the figurine Миша rides into a low sunrise, slow deep breaths;
// green stamp БЕСПЛАТНО on «бесплатно».
export const Ride: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const p = interpolate(f, [0, 139], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([-2.6, 1.1, 4.2], [0.6, 1.3, 4.6], p), target: lerp3([0.2, 1.05, 0], [0.6, 1.15, 0], p), fov: 38 };
  const s = at("ride", 557.3);
  const k = interpolate(f, [s, s + 6], [1.6, 1], { ...clamp, easing: ease.out });
  const head = project(courierHeadSun(), cam);
  return (
    <BtGrade look="field" id="g615" top={<>
      <Kicker text="ДЫШИТ ПОЛНОЙ ГРУДЬЮ" x={110} y={110} at={at("ride", 555.6)} size={60} />
      {f >= s && <div style={{ position: "absolute", right: 110, top: 800, transform: `scale(${k}) rotate(-6deg)`, transformOrigin: "100% 0", border: `10px solid ${BT.leaf}`, borderRadius: 22,
        padding: "6px 34px", fontFamily: FONT.head, fontWeight: 900, fontSize: 100, color: BT.leaf, letterSpacing: 4, background: "rgba(0,0,0,.3)" }}>БЕСПЛАТНО</div>}
      <div style={{ position: "absolute", left: head.x - 3, top: head.y - 3, width: 6, height: 6, opacity: 0 }} />
    </>}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#3b4a6b 0%,#c77a5a 55%,#ffcf8a 80%,#e9b27a 100%)" }}>
        <Canvas><CourierSunrise t={t} x={t * 3.6} cam={cam} cadence={1.0} breathPeriod={2.0} /></Canvas>
      </AbsoluteFill>
    </BtGrade>
  );
};

// 6.16–6.17 the question. Words sit in fixed slots so they carry over the cut into the end card.
const WORDS: [string, string, number][] = [["ВЫДОХ", BT.breath, 330], ["БЕНЗОБАК", BT.fossil, 960], ["ТАРЕЛКА", BT.wheat, 1590]];
const Word: React.FC<{ i: number; on: number }> = ({ i, on }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [on, on + 7], [0, 1], { ...clamp, easing: ease.back });
  const [w, c, x] = WORDS[i];
  return <div style={{ position: "absolute", left: x, top: 470, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 2), fontFamily: FONT.head, fontWeight: 900,
    fontSize: 92, color: c, letterSpacing: 2, textShadow: "0 6px 26px rgba(0,0,0,.8)", WebkitTextStroke: "3px rgba(0,0,0,.45)", paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{w}</div>;
};
// 6.16 «Если бы один такой налог всё-таки ввели, то на что: на выдох, на бензобак…» — a cyclist rides into the dawn (real, far).
export const Ask: React.FC = () => (
  <BtGrade look="field" id="g616" top={<>
    <Kicker text="ЕСЛИ БЫ ТАКОЙ НАЛОГ ВСЁ-ТАКИ ВВЕЛИ…" x={960} y={180} at={at("ask", 559.2)} size={56} anchor="center" />
    <Kicker text="НА ЧТО?" x={960} y={270} at={at("ask", 561.6)} size={72} anchor="center" color={C.lime} />
    <Word i={0} on={at("ask", 562.55)} /><Word i={1} on={at("ask", 563.45)} />
  </>}>
    <Footage src="bt/c6_cyclist.mp4" scale={[1.04, 1.1]} vignette={0} filter="brightness(0.85)" />
  </BtGrade>
);
// 6.17 «…или на тарелку? Напишите одно слово в комментариях.» — end card (3.9 s): the same dawn, blurred; three words; one line.
export const EndCard: React.FC = () => (
  <BtGrade look="data" id="g617" top={<>
    <Kicker text="НА ЧТО?" x={960} y={270} at={-20} size={72} anchor="center" color={C.lime} />
    <Word i={0} on={-20} /><Word i={1} on={-20} /><Word i={2} on={at("endCard", 564.75)} />
    <div style={{ position: "absolute", left: 580, top: 455, fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: "rgba(255,255,255,.6)" }}>/</div>
    <div style={{ position: "absolute", left: 1290, top: 455, fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: "rgba(255,255,255,.6)" }}>/</div>
    <Kicker text="НАПИШИТЕ ОДНО СЛОВО В КОММЕНТАРИЯХ" x={960} y={720} at={at("endCard", 565.6)} size={48} anchor="center" />
  </>}>
    <AbsoluteFill style={{ filter: "blur(14px) brightness(0.55)" }}><Footage src="bt/c6_cyclist.mp4" startFrom={176} scale={[1.1, 1.12]} vignette={0} /></AbsoluteFill>
  </BtGrade>
);
