// Chapter 4 — real footage with graphics living inside it (world 1 «город-больница», city grade). One number per shot.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { LimeNumber } from "../../../lib/Type";
import { C, FONT, ease } from "../../../lib/theme";
import { HgGrade, Caption } from "../../../lib/hg/Grade";
import { PersonaCard } from "../../../lib/hg/Persona";
import { HG, PERSONA, clamp } from "../../../lib/hg/theme";
import { Chip } from "../../../lib/hg/b/Ui";
import { at } from "../timeline";

const useIn = (a: number, d = 8) => interpolate(useCurrentFrame(), [a, a + d], [0, 1], { ...clamp, easing: ease.out });

/** Big lime number with a white kicker and a small sub line, screen-flat, left column. */
const NumBlock: React.FC<{ x: number; y: number; kicker?: string; num: string; sub?: string; a: number; size?: number; align?: "left" | "right" }> = ({ x, y, kicker, num, sub, a, size = 150, align = "left" }) => {
  const k = useIn(a - 4), s = useIn(a + num.length * 1.4 + 2);
  return (
    <div style={{ position: "absolute", left: align === "left" ? x : undefined, right: align === "right" ? 1920 - x : undefined, top: y, textAlign: align }}>
      {kicker && <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 58, color: "#fff", opacity: k, textShadow: "0 4px 16px rgba(0,0,0,.75)", whiteSpace: "nowrap" }}>{kicker}</div>}
      <div style={{ position: "relative", height: size * 1.08 }}><LimeNumber text={num} x={align === "left" ? 0 : 0} y={size * 1.02} size={size} start={a} perChar={1.4} anchor={align === "left" ? "left" : "right"} /></div>
      {sub && <div style={{ fontFamily: FONT.small, fontWeight: 700, fontSize: 42, color: "#fff", opacity: s, textShadow: "0 3px 12px rgba(0,0,0,.8)", whiteSpace: "nowrap", marginTop: 6 }}>{sub}</div>}
    </div>
  );
};

// 4.03 «По курсу ноября 26 года это примерно 2300 рублей.» — hands counting a wad; the rouble equivalent lands on «2300».
export const Cash: React.FC = () => (
  <HgGrade world="desk" id="c43" top={<>
    <NumBlock x={110} y={150} kicker="188 ¥ ≈" num="2 300 ₽" sub="примерно, по курсу ноября 2026" a={at(297.7, "cash")} />
  </>}>
    <Footage src="hg/c4_cash.mp4" scale={[1.16, 1.22]} pan={[[90, 40], [70, 30]]} vignette={0.2} filter="brightness(0.88) blur(2.5px)" />
  </HgGrade>
);

// 4.04 «Много это или мало? Мы посчитали сами, по данным за 25 год.» — a calculator; the question, then «наш расчёт».
export const Calc: React.FC = () => {
  const o = useIn(0, 6);
  return (
    <HgGrade world="desk" id="c44" top={<>
      <Caption x={110} y={120} main="МНОГО ИЛИ МАЛО?" size={110} o={o} dy={(1 - o) * -16} />
      <Chip x={110} y={880} at={at(302.3, "calc")} text="СЧИТАЕМ САМИ" sub="данные за 2025 год" kind="dot" size={58} />
    </>}>
      <Footage src="hg/c4_calc.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.15} />
    </HgGrade>
  );
};

// 4.07 «Короткий визит с внучкой дешевле.» — a big open-plan office, defocused (real, Pixabay 6389; replaced an AI clip Dec 1 2026); teal chip on «дешевле».
export const Office: React.FC = () => (
  <HgGrade world="city" id="c47" top={<Chip x={110} y={860} at={at(314.5, "office")} text="КОРОТКИЙ ВИЗИТ" sub="с «внучкой» дешевле дня работы" kind="good" size={66} />}>
    <Footage src="hg/c4_office_real.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-40, 0]]} vignette={0.1} />
  </HgGrade>
);

// 4.09 «А Вэю за 1000 км нужен не один день,» — high-speed rail from the air; Вэй's persona card (the distant son, teal).
export const Rail: React.FC = () => (
  <HgGrade world="city" id="c49">
    <Footage src="hg/c4_rail.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, -10]]} vignette={0} />
    <PersonaCard x={1140} y={330} w={640} kind="man" tint={PERSONA.wei} kicker="СЫН" title="ВЭЙ" sub="за 1 000 км" tag="ПЕРСОНАЖ ВЫМЫШЛЕН" start={-6} from={[260, 0]} rot={-2} dark />
  </HgGrade>
);

// 4.11 «А сколько получает сама внучка?» — a young woman walks away down a city street (back, anonymous); the question.
export const Street: React.FC = () => {
  const o = useIn(2);
  return (
    <HgGrade world="city" id="c411" top={<Caption x={110} y={110} kicker="А САМА «ВНУЧКА»" main="СКОЛЬКО ПОЛУЧАЕТ?" size={96} o={o} dy={(1 - o) * -16} />}>
      <Footage src="hg/c4_street.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -20]]} vignette={0.1} />
    </HgGrade>
  );
};

// 4.12 «Разброс огромный … от пары тысяч юаней в месяц до десяти тысяч.» — the same street goes soft; our own earnings card:
// a range bar opens on «от пары тысяч» and runs out to «10 000 ¥» (the one number).
export const Earnings: React.FC = () => {
  const f = useCurrentFrame();
  const a1 = at(332.3, "earnings"), a2 = at(334.6, "earnings");
  const left = interpolate(f, [a1, a1 + 8], [0, 1], { ...clamp, easing: ease.out });
  const run = interpolate(f, [a1 + 4, a2 + 4], [0.12, 1], { ...clamp, easing: ease.inOut });
  const card = interpolate(f, [0, 10], [0.94, 1], { ...clamp, easing: ease.out });
  const src = 1; // v2: subtitle visible from frame 0 (no empty card)
  const ghost = interpolate(f, [a2 - 4, a2 + 4], [1, 0], clamp);
  const BX = 160, BW = 1300;
  return (
    <HgGrade world="city" id="c412">
      <Footage src="hg/c4_street.mp4" startFrom={67} scale={[1.12, 1.16]} vignette={0} filter="blur(14px) brightness(0.62) saturate(0.9)" />
      <div style={{ position: "absolute", left: 150, top: 200, width: 1620, height: 640, borderRadius: 40, background: "rgba(250,251,252,.97)", boxShadow: "0 40px 90px rgba(0,0,0,.5)", transform: `scale(${card})` }}>
        <div style={{ position: "absolute", left: BX, top: 70, fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: HG.uiInk }}>ДОХОД «ВНУЧКИ» В МЕСЯЦ</div>
        <div style={{ position: "absolute", left: BX, top: 168, fontFamily: FONT.small, fontWeight: 700, fontSize: 42, color: HG.uiDim, opacity: src }}>разброс огромный · по данным газеты «Ицай»</div>
        {/* track */}
        <div style={{ position: "absolute", left: BX, top: 340, width: BW, height: 30, borderRadius: 15, background: HG.uiLine }} />
        <div style={{ position: "absolute", left: BX, top: 340, width: BW * run * left, height: 30, borderRadius: 15, background: `linear-gradient(90deg, ${PERSONA.lin}, ${C.lime})` }} />
        {/* ends */}
        <div style={{ position: "absolute", left: BX - 22, top: 333, width: 44, height: 44, borderRadius: 22, background: "#fff", border: `8px solid ${PERSONA.lin}`, boxSizing: "border-box", opacity: left }} />
        <div style={{ position: "absolute", left: BX - 10, top: 410, fontFamily: FONT.head, fontWeight: 800, fontSize: 52, color: HG.uiInk, opacity: left }}>пара тысяч ¥</div>
        <div style={{ position: "absolute", left: BX + BW * run - 22, top: 333, width: 44, height: 44, borderRadius: 22, background: "#fff", border: `8px solid #9DA300`, boxSizing: "border-box", opacity: left }} />
        <div style={{ position: "absolute", left: BX, top: 410, fontFamily: FONT.head, fontWeight: 800, fontSize: 52, color: HG.uiDim, opacity: 1 - left }}>от … ¥</div>
        <div style={{ position: "absolute", left: BX + BW - 300, width: 300, top: 410, textAlign: "right", fontFamily: FONT.head, fontWeight: 800, fontSize: 52, color: HG.uiDim, opacity: ghost }}>до … ¥</div>
        <div style={{ position: "absolute", left: BX + BW, top: 500, height: 0 }}>
          <LimeNumber text="10 000 ¥" x={0} y={0} size={110} start={a2} perChar={1.4} anchor="right" />
        </div>
      </div>
    </HgGrade>
  );
};

// 4.13 «Если работать много, выходит не меньше средней зарплаты в частной фирме.» — a busy corridor of commuters; the comparison as a chip.
export const Hustle: React.FC = () => (
  <HgGrade world="city" id="c413" top={<Chip x={110} y={850} at={at(337.0, "hustle")} text="НЕ МЕНЬШЕ СРЕДНЕЙ ЗАРПЛАТЫ" sub="в частной фирме, если работать много" kind="dot" color={PERSONA.lin} size={62} />}>
    <Footage src="hg/h3_office.mp4" scale={[1.12, 1.18]} pan={[[0, 0], [40, -10]]} vignette={0.1} startFrom={0} />
  </HgGrade>
);

// 4.14 «Одна исследовательская компания оценила, что за 25 год» — a crossing from above: the scale of the country's visits.
export const Crowd: React.FC = () => {
  const o = useIn(4);
  return (
    <HgGrade world="city" id="c414" top={<Caption x={110} y={110} kicker="ОЦЕНКА ИССЛЕДОВАТЕЛЬСКОЙ КОМПАНИИ" main="ЗА 2025 ГОД" size={92} o={o} dy={(1 - o) * -16} />}>
      <Footage src="hg/c4_crowd.mp4" scale={[1.02, 1.08]} vignette={0.1} />
    </HgGrade>
  );
};

// 4.15 «таких услуг было больше 7 миллионов.» — many feet on a pavement; the number lands on «7 миллионов».
export const Feet: React.FC = () => (
  <HgGrade world="city" id="c415" top={<NumBlock x={1810} y={130} kicker="УСЛУГ «ВНУКА ПО ВЫЗОВУ»" num="> 7 МЛН" sub="за 2025 год · оценка" a={at(346.6, "feet")} align="right" />}>
    <Footage src="hg/c4_legs.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.15} />
  </HgGrade>
);

// 4.17 «Но где спрос и деньги, там появляются и те, кто внучкой только притворяется.» — a silhouette in a bright doorway.
export const Door: React.FC = () => {
  const a = at(355.8, "door");
  const o = useIn(a);
  return (
    <HgGrade world="night" id="c417" top={<Caption x={110} y={790} kicker="ГДЕ СПРОС И ДЕНЬГИ" main="ТАМ И ПРИТВОРЩИКИ" size={96} o={o} dy={(1 - o) * 16} color="#FFD3C7" />}>
      <Footage src="hg/c4_door.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [0, -10]]} vignette={0.2} />
    </HgGrade>
  );
};

