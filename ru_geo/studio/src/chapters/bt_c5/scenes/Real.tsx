import React from "react";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage, Plate } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { ChapterCardB } from "../../../lib/bt/b/ChapterCardB";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, ClockPlate, Kicker, Strike, Tag } from "../../../lib/bt/Type";
import { Thermometer } from "../../../lib/bt/Objects";
import { Balance2D, CowIcon, LuftSign, Newspaper2D, Parliament2D, PersonIcon, Wisps2D } from "../../../lib/bt/b/Graphics";
import { BT, C, FONT, clamp, ease } from "../../../lib/bt/theme";
import { at } from "../timeline";

// 5.01 card over the flat Danish pasture.
export const Card: React.FC = () => <ChapterCardB number="5" title="Воздух уже облагали" bg={<Footage src="bt/c5_dk_farm.mp4" vignette={0} />} />;

// 5.03 «По словам датчан, это первый такой налог в мире.» — flat Danish pasture with a church on the horizon, Holsteins grazing.
export const DkFarm: React.FC = () => (
  <BtGrade look="field" id="g503" top={<>
    <Kicker text="ПЕРВЫЙ ТАКОЙ НАЛОГ В МИРЕ" x={110} y={780} at={at("dkFarm", 402.8)} size={72} color={C.lime} />
    <Kicker text="ПО СЛОВАМ ДАТЧАН" x={110} y={880} at={at("dkFarm", 401.4)} size={46} />
  </>}>
    <Footage src="bt/c5_dk_farm.mp4" startFrom={20} scale={[1.08, 1.16]} pan={[[0, 0], [-40, 0]]} vignette={0} />
  </BtGrade>
);

// 5.04 «Деньги за первые годы обещают вернуть фермерам на новые технологии.» — Holsteins at a fence; a coin arrow goes back to them.
export const Refund: React.FC = () => {
  const f = useCurrentFrame();
  const a = at("refund", 406.9);
  const k = interpolate(f, [a, a + 16], [0, 1], { ...clamp, easing: ease.inOut });
  return (
    <BtGrade look="field" id="g504" top={<>
      <Kicker text="ДЕНЬГИ ПЕРВЫХ ЛЕТ" x={110} y={110} at={2} size={52} />
      <Kicker text="↩ ВЕРНУТЬ ФЕРМЕРАМ" x={110} y={190} at={a} size={72} color={C.lime} />
      <Kicker text="НА НОВЫЕ ТЕХНОЛОГИИ" x={110} y={880} at={at("refund", 408.4)} size={56} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d="M 1500 260 C 1700 380, 1640 560, 1300 600" fill="none" stroke={C.lime} strokeWidth={14} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - k)}
          style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,.6))" }} />
      </svg>
    </>}>
      <Footage src="bt/c5_holstein.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    </BtGrade>
  );
};

// 5.05 «Одна датская корова за год даёт столько же тонн, сколько выдыхают 20 человек.» — a brass balance: one orange cow on the
// left pan, 20 white figurines pop onto the right pan one by one until the beam levels; the equation lands on «20».
export const CowEq: React.FC = () => {
  const f = useCurrentFrame();
  const p0 = at("cowEq", 410.3), p1 = at("cowEq", 413.8);
  const shown = Math.max(0, Math.min(20, Math.floor(interpolate(f, [p0, p1], [0, 20.99], clamp))));
  const tilt = -1 + shown / 20 + 0.03 * Math.sin(f / 5) * (shown < 20 ? 1 : interpolate(f, [p1, p1 + 20], [1, 0], clamp));
  return (
    <BtGrade look="data" id="g505" top={<>
      <BigNumber n="1 корова ≈ 20 человек" label="её тонны (CO2-экв.) за год = выдох 20 человек (наш расчёт)" x={960} y={90} anchor="center" at={at("cowEq", 413.85)} size={110} labelSize={40} labelWidth={1500} />
    </>}>
      <AbsoluteFill style={{ filter: "blur(14px) brightness(0.5)" }}><Footage src="bt/c5_holstein2.mp4" vignette={0} /></AbsoluteFill>
      <Balance2D x={960} y={440} w={1000} tilt={tilt} at={-10}
        left={<CowIcon w={330} />}
        right={<div style={{ display: "flex", flexWrap: "wrap", width: 330, gap: 6, justifyContent: "center" }}>
          {Array.from({ length: 20 }, (_, i) => <div key={i} style={{ opacity: i < shown ? 1 : 0, transform: `translateY(${i < shown ? 0 : -30}px)` }}><PersonIcon h={56} /></div>)}
        </div>} />
    </BtGrade>
  );
};

// 5.06 «Только её тонны греют планету, а наши нет.» — Simmental cows graze (real); orange wisps from the cows; thermometer rises.
export const Warms: React.FC = () => {
  const f = useCurrentFrame();
  const lvl = interpolate(f, [at("warms", 416.3), at("warms", 417.4)], [0.25, 0.8], { ...clamp, easing: ease.inOut });
  return (
    <BtGrade look="field" id="g506" top={<>
      <Thermometer x={1640} y={130} h={480} level={lvl} at={-10} />
      <Kicker text="ЕЁ ТОННЫ ГРЕЮТ" x={110} y={780} at={at("warms", 415.9)} size={72} color={BT.fossil} />
      <Kicker text="НАШИ — НЕТ" x={110} y={880} at={at("warms", 417.55)} size={72} color={BT.breath} />
    </>}>
      <Footage src="bt/c5_cows.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
      <Wisps2D points={[[580, 560], [1260, 490]]} rate={0.9} dir={[60, -280]} size={150} opacity={0.85} color="232,116,42" seed="wm" />
    </BtGrade>
  );
};

// 5.08 «А почти половина выбросов страны идёт от ферм, главной отрасли.» — sheep on a green pasture; one bar split in two.
export const NzSheep: React.FC = () => {
  const f = useCurrentFrame();
  const a = at("nzSheep", 423.6);
  const k = interpolate(f, [a, a + 14], [0, 1], { ...clamp, easing: ease.out });
  return (
    <BtGrade look="field" id="g508" top={<>
      <Kicker text="ВЫБРОСЫ СТРАНЫ" x={110} y={110} at={a - 6} size={52} />
      <div style={{ position: "absolute", left: 110, top: 190, width: 1700, height: 110, borderRadius: 18, overflow: "hidden", background: "rgba(255,255,255,.18)", border: "3px solid rgba(255,255,255,.7)", opacity: Math.min(1, k * 2) }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${48 * k}%`, background: BT.fossil, display: "flex", alignItems: "center", paddingLeft: 30,
          fontFamily: FONT.head, fontWeight: 900, fontSize: 56, color: "#fff", whiteSpace: "nowrap" }}>ФЕРМЫ ≈ ПОЛОВИНА</div>
      </div>
      <Kicker text="ГЛАВНАЯ ОТРАСЛЬ" x={110} y={880} at={at("nzSheep", 426.1)} size={60} color={C.lime} />
    </>}>
      <Footage src="bt/c5_nz_sheep.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    </BtGrade>
  );
};

// 5.09 «Сбор на метан скота там предложили ещё в 2003.» — a flock walks by (real); the year rolls to 2003.
export const Proposed: React.FC = () => (
  <BtGrade look="field" id="g509" top={<>
    <Kicker text="ПРЕДЛОЖИЛИ СБОР НА МЕТАН СКОТА" x={110} y={110} at={at("proposed", 428.3)} size={56} />
    <ClockPlate from="1990" to="2003" at={at("proposed", 429.6)} roll={[at("proposed", 430.4), at("proposed", 431.1)]} x={1450} y={760} size={140} />
  </>}>
    <Footage src="bt/c5_sheep_run.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </BtGrade>
);

// 5.10 «Газеты прозвали его налогом на пуки, хотя точнее было бы на отрыжку.» — OUR invented newspaper on a desk; the headline word
// is struck and corrected by marker.
export const Newspaper: React.FC = () => (
  <BtGrade look="paper" id="g510" top={<>
    <Strike x={560} y={470} w={420} at={at("newspaper", 435.0)} rot={-6} thick={22} />
    <Kicker text="ТОЧНЕЕ: НА ОТРЫЖКУ" x={1810} y={880} at={at("newspaper", 435.6)} size={72} color={C.lime} anchor="right" />
  </>}>
    <Plate src="bt/tex/wood_diff.jpg" scale={[1.0, 1.06]} filter="brightness(0.55)" />
    <Newspaper2D x={300} y={60} w={860} rot={-5} at={-10} headline="НАЛОГ НА ПУКИ?" />
  </BtGrade>
);

// 5.11 «Фермеры возмутились, к парламенту приехал трактор,» — a tractor on a wet country road (real).
export const Tractor: React.FC = () => (
  <BtGrade look="air" id="g511" top={<>
    <Kicker text="ФЕРМЕРЫ ВОЗМУТИЛИСЬ" x={110} y={110} at={at("tractor", 436.7)} size={60} />
    <Tag text="ТРАКТОР — К ПАРЛАМЕНТУ" x={110} y={900} at={at("tractor", 438.2)} size={50} dot={BT.leaf} />
  </>}>
    <Footage src="bt/c5_tractor.mp4" scale={[1.04, 1.12]} vignette={0} />
    {/* editor pass: the tractor's maker badge is blurred as it drives past (no real brands on screen) */}
    <BrandBlur blur={18} tint="rgba(40,70,140,0.25)" keys={[[0, 1382, 557, 190, 70, 0], [16, 1286, 522, 220, 80, 0], [24, 1133, 522, 250, 90, 0], [28, 1094, 522, 290, 100, 0],
      [32, 922, 522, 380, 120, 0], [36, 760, 522, 470, 140, 0], [40, 600, 507, 540, 150, 0], [44, 380, 495, 640, 170, 0], [48, 200, 488, 660, 180, 0], [56, -200, 480, 700, 190, 0]]} />
  </BtGrade>
);

// 5.12 «и к концу года от сбора отказались.» — the same tractor (trim B, darker); a generic columned building drawn in line art ahead;
// «СБОР НА МЕТАН» is struck out.
export const Refused: React.FC = () => (
  <BtGrade look="air" id="g512" top={<>
    <Parliament2D x={760} y={60} w={1100} at={-12} roll={0} toy={false} />
    <Tag text="СБОР НА МЕТАН" x={110} y={780} at={-10} size={56} dot={BT.fossil} />
    <Strike x={90} y={770} w={540} at={at("refused", 441.4)} rot={-3} thick={20} />
    <Kicker text="К КОНЦУ ГОДА — ОТКАЗАЛИСЬ" x={110} y={880} at={at("refused", 440.1)} size={60} color={C.lime} />
  </>}>
    <Footage src="bt/c5_tractor2.mp4" scale={[1.2, 1.26]} pan={[[60, 0], [40, 0]]} vignette={0} filter="brightness(0.55) saturate(0.7)" />
  </BtGrade>
);

// 5.14 «Многие называли его налогом на свет и воздух.» — light through the windows of an old house (real).
export const LightAir: React.FC = () => (
  <BtGrade look="paper" id="g514" top={<OutlineText text="НАЛОГ НА СВЕТ И ВОЗДУХ" size={120} x={960} y={860} width={1700} start={at("lightAir", 450.6)} dur={10} stroke={6} glow={1} />}>
    <Footage src="bt/c5_window_light.mp4" scale={[1.06, 1.12]} vignette={0} />
  </BtGrade>
);

// 5.16 «На Руси дань тоже иногда считали «от дыма», то есть с каждого очага.» — chimney smoke in a frozen morning (real).
export const Smoke: React.FC = () => {
  const f = useCurrentFrame();
  const r = interpolate(f, [at("smoke", 458.4), at("smoke", 458.9)], [0, 1], { ...clamp, easing: ease.out });
  return (
    <BtGrade look="air" id="g516" top={<>
      <Kicker text="НА РУСИ" x={110} y={110} at={4} size={52} />
      <Kicker text="«ОТ ДЫМА»" x={110} y={190} at={at("smoke", 458.3)} size={96} color={C.lime} />
      <Tag text="= С КАЖДОГО ОЧАГА" x={110} y={900} at={at("smoke", 460.0)} size={54} dot={BT.ruble} />
      <div style={{ position: "absolute", left: 1210 - 230 * r, top: 470 - 230 * r, width: 460 * r, height: 460 * r, borderRadius: "50%", border: `8px solid ${C.lime}`, opacity: r,
        boxShadow: "0 0 20px rgba(0,0,0,.5)" }} />
    </>}>
      <Footage src="bt/c5_chimney_winter.mp4" scale={[1.04, 1.1]} vignette={0} />
    </BtGrade>
  );
};

// 5.17 «А Пётр Первый в 1724 году» — a log house in the snow (real); the year rolls 1700 → 1724 (no portraits).
export const Year1724: React.FC = () => (
  <BtGrade look="air" id="g517" top={<ClockPlate from="1700" to="1724" at={2} roll={[at("year1724", 462.6), at("year1724", 463.6)]} x={1400} y={420} size={150} caption="Пётр I меняет налог" />}>
    <Footage src="bt/c5_cabin.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </BtGrade>
);

// 5.18 «перешёл от налога с двора к налогу с каждой мужской души.» — hands turn an old book by a candle (real); our ledger card:
// «С ДВОРА» struck → «С КАЖДОЙ МУЖСКОЙ ДУШИ» + tally marks.
export const Souls: React.FC = () => {
  const f = useCurrentFrame();
  const a = at("souls", 467.8);
  const ticks = Math.max(0, Math.min(12, Math.floor((f - a) / 2)));
  const k = interpolate(f, [-6, 8], [0, 1], { ...clamp, easing: ease.out });
  return (
    <BtGrade look="paper" id="g518" top={
      <div style={{ position: "absolute", left: 1010, top: 170, width: 800, padding: "40px 50px", borderRadius: 10, background: "linear-gradient(160deg,#efe2c2,#d9c79f)",
        boxShadow: "0 24px 50px rgba(0,0,0,.6)", transform: `rotate(2deg) translateY(${(1 - k) * 40}px)`, opacity: k, color: "#3a2a18" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 64 }}>1724</div>
        <div style={{ position: "relative", fontFamily: FONT.head, fontWeight: 800, fontSize: 60, marginTop: 22 }}>С ДВОРА
          <Strike x={-10} y={34} w={330} at={at("souls", 466.6)} rot={-3} thick={16} /></div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 60, marginTop: 22, color: "#7a1f1f", opacity: f >= at("souls", 467.0) ? 1 : 0 }}>С КАЖДОЙ МУЖСКОЙ ДУШИ</div>
        <div style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 72, marginTop: 14, letterSpacing: 6 }}>{Array.from({ length: ticks }, (_, i) => (i % 5 === 4 ? "/ " : "|")).join("")}&nbsp;</div>
      </div>
    }>
      <Footage src="bt/c5_book.mp4" scale={[1.06, 1.12]} vignette={0} />
    </BtGrade>
  );
};

// 5.19 «А в Германии есть официальные «воздушные курорты». Звания дают после проверки чистоты воздуха.» — a Bavarian valley (real);
// our own LUFTKURORT plate (no emblems) stands in the meadow.
export const Luft: React.FC = () => (
  <BtGrade look="air" id="g519" top={<>
    <Kicker text="ГЕРМАНИЯ" x={110} y={110} at={2} size={52} />
    <Tag text="«ВОЗДУШНЫЙ КУРОРТ»" x={1300} y={190} at={at("luft", 471.6)} size={46} anchor="center" dot={BT.leaf} />
    <Kicker text="ЗВАНИЕ — ПОСЛЕ ПРОВЕРКИ ВОЗДУХА" x={110} y={900} at={at("luft", 473.3)} size={56} color={C.lime} />
  </>}>
    <Footage src="bt/c5_bavaria.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-40, 0]]} vignette={0}>
      <LuftSign x={960} y={260} w={680} at={at("luft", 470.9)} />
    </Footage>
  </BtGrade>
);

// 5.20 «Гости платят курортный сбор, обычно от одного до пяти евро за ночь.» — Chiemgau meadow under the Alps (real); 1–5 € / ночь.
export const Kurtaxe: React.FC = () => (
  <BtGrade look="air" id="g520" top={<BigNumber n="1–5 € / ночь" label="обычный курортный сбор в Германии" x={110} y={650} at={at("kurtaxe", 478.3)} size={150} labelSize={44} labelWidth={1200} />}>
    <Footage src="bt/c5_chiemgau.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </BtGrade>
);

// 5.21 «Формально не за воздух, но едут именно за ним.» — hikers in an alpine meadow (real, far) → П2 flash into chapter 6.
export const ForAir: React.FC = () => (
  <BtGrade look="air" id="g521" top={<>
    <Kicker text="ФОРМАЛЬНО — НЕ ЗА ВОЗДУХ" x={110} y={780} at={at("forAir", 480.5)} size={60} />
    <Kicker text="НО ЕДУТ ИМЕННО ЗА НИМ" x={110} y={880} at={at("forAir", 482.0)} size={72} color={C.lime} />
  </>}>
    <Footage src="bt/c5_hikers.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-40, 0]]} vignette={0} />
  </BtGrade>
);
