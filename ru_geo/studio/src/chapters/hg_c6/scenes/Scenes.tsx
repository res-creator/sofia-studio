// Chapter 6 «КАК У ДРУГИХ» — Seoul, Tokyo, Moscow. Real city footage with graphics inside; one number per shot.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { Footage } from "../../../lib/Footage";
import { GraphiteBackground, StudioBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { LimeNumber, PinLabel, SourceCredit } from "../../../lib/Type";
import { C, FONT, ease } from "../../../lib/theme";
import { HgGrade, Caption } from "../../../lib/hg/Grade";
import { Desk } from "../../../lib/hg/Desk";
import { TalonPrint } from "../../../lib/hg/Ticket";
import { InkStamp } from "../../../lib/hg/Stamp";
import { ChatBubble } from "../../../lib/hg/AppUI";
import { HG, PERSONA, clamp } from "../../../lib/hg/theme";
import { Chip, FigureRow, PaperPage, PriceTag } from "../../../lib/hg/b/Ui";
import { at } from "../timeline";

const useIn = (a: number, d = 8) => interpolate(useCurrentFrame(), [a, a + d], [0, 1], { ...clamp, easing: ease.out });

// 6.01 card «6 КАК У ДРУГИХ» over Seoul at night.
export const Card: React.FC = () => (
  <ChapterCardV2 number="6" title="Как у других" tint="rgba(4,10,24,0.45)" bg={<Footage src="hg/c6_seoul_river.mp4" vignette={0} />} />
);

// 6.02 «В Сеуле с конца 21 года работает» — Seoul from the air, pin + «с конца 2021».
export const SeoulRiver: React.FC = () => {
  const o = useIn(at(474.5, "seoulRiver"));
  return (
    <HgGrade world="night" id="c62" top={<Caption x={110} y={800} kicker="С КОНЦА 2021 ГОДА" main="СЕУЛ" size={110} o={o} dy={(1 - o) * 16} />}>
      <Footage src="hg/c6_seoul_river.mp4" scale={[1.02, 1.08]} vignette={0}>
        <PinLabel text="Южная Корея, Сеул" x={1000} y={330} start={0} size={52} />
      </Footage>
    </HgGrade>
  );
};

// 6.03 «городская служба сопровождения в больницу.» — a Seoul street with a city bus.
export const SeoulBus: React.FC = () => (
  <HgGrade world="city" id="c63" top={<Chip x={110} y={860} at={at(476.8, "seoulBus")} text="ГОРОДСКАЯ СЛУЖБА" sub="сопровождение в больницу" kind="good" size={66} />}>
    <Footage src="hg/c6_seoul_bus.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.1} />
  </HgGrade>
);

// 6.04 «С мая 26-го час стоит около четырёх долларов,» — a price tag drops into a Seoul night street.
export const SeoulTag: React.FC = () => (
  <HgGrade world="night" id="c64" top={<>
    <PriceTag x={1420} y={-20} at={at(480.4, "seoulTag")} big="≈ 4 $" small="в час · с мая 2026" top="СЕУЛ" w={480} string={280} />
    <SourceCredit text="Seoul Mediahub, 13.04.2026" />
  </>}>
    <Footage src="hg/c6_seoul_people.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0.1} />
  </HgGrade>
);

// 6.05 «а тем, чей доход не выше среднего, до 48 раз в год бесплатно. За первые три года 6 клиентов из 10 жили одни.»
// Light studio, one continuous move: a punch card of 48 free visits fills; it lifts away and 10 figures rise, 6 light up.
export const SeoulStudio: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [at(485.5, "seoulStudio"), at(486.9, "seoulStudio")], [0, 48], clamp);
  const away = interpolate(f, [at(487.6, "seoulStudio"), at(487.6, "seoulStudio") + 14], [0, 1], { ...clamp, easing: ease.inOut });
  const six = at(489.6, "seoulStudio");
  const lab = useIn(six + 4);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioBackground />
      <div style={{ position: "absolute", left: 260, top: 120 - away * 900, width: 1400, height: 760, borderRadius: 34, background: "#FFFFFF", boxShadow: "0 40px 80px rgba(30,40,50,.25)",
        transform: `rotate(${-1.5 + away * 6}deg)` }}>
        <div style={{ position: "absolute", left: 70, top: 50, fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: HG.studioInk }}>СЕУЛ · БЕСПЛАТНО</div>
        <div style={{ position: "absolute", left: 70, top: 135, fontFamily: FONT.small, fontWeight: 700, fontSize: 42, color: HG.uiDim }}>если доход не выше среднего</div>
        {Array.from({ length: 48 }).map((_, i) => {
          const r = Math.floor(i / 12), c = i % 12; const on = i < fill;
          return <div key={i} style={{ position: "absolute", left: 70 + c * 104, top: 230 + r * 104, width: 82, height: 82, borderRadius: 41, border: "4px solid #C9D0D8",
            background: on ? HG.good : "transparent", transform: `scale(${on ? 1 : 0.9})`, boxSizing: "border-box" }} />;
        })}
        <div style={{ position: "absolute", right: 70, top: 640, height: 110 }}><LimeNumber text="до 48 раз в год" x={0} y={100} size={90} start={at(485.6, "seoulStudio")} perChar={1.2} anchor="right" /></div>
      </div>
      <div style={{ opacity: away }}>
        <FigureRow x={300} y={860} n={10} h={430} gapPx={140} kind={(i) => (i % 3 === 1 ? "elderMan" : "elder")} tint={PERSONA.zhao}
          lit={(i) => (i < 6 ? interpolate(f, [six + i * 2, six + i * 2 + 6], [0, 1], clamp) : 0)} enter={at(487.9, "seoulStudio")} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", opacity: lab, transform: `translateY(${(1 - lab) * -14}px)` }}>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 110, color: HG.studioInk }}>6 ИЗ 10</div>
          <div style={{ fontFamily: FONT.small, fontWeight: 700, fontSize: 46, color: "#3B4048" }}>клиентов жили одни · первые три года</div>
        </div>
      </div>
      <Vignette strength={0.12} />
      <SourceCredit text="Asia Economy, 20.10.2024" />
    </AbsoluteFill>
  );
};

// 6.06 «В Японии людей старше 65 уже почти треть.» — Tokyo's crossing at night; three figures, one lit = «почти треть».
export const TokyoCross: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(496.4, "tokyoCross");
  const o = useIn(a);
  return (
    <HgGrade world="night" id="c66" top={<>
      <div style={{ position: "absolute", left: 110, top: 90, width: 760, height: 470, borderRadius: 30, background: "rgba(10,14,20,.72)", opacity: useIn(at(493.6, "tokyoCross")) }}>
        <div style={{ position: "absolute", left: 40, top: 30, fontFamily: FONT.head, fontWeight: 800, fontSize: 46, color: "#fff" }}>ЯПОНИЯ · ЛЮДИ 65+</div>
        <FigureRow x={60} y={420} n={3} h={300} gapPx={150} kind={(i) => (i === 0 ? "elderMan" : "man")} tint={PERSONA.zhao} dim="#5d6773"
          lit={(i) => (i === 0 ? interpolate(f, [a, a + 8], [0, 1], clamp) : 0)} enter={at(493.6, "tokyoCross")} />
        <div style={{ position: "absolute", left: 500, top: 190, opacity: o, fontFamily: FONT.head, fontWeight: 900, fontSize: 84, color: C.lime, lineHeight: 1.0 }}>почти<br />⅓</div>
      </div>
    </>}>
      <Footage src="hg/c6_tokyo_cross.mp4" scale={[1.02, 1.08]} vignette={0}>
        <PinLabel text="Токио" x={1400} y={260} start={2} size={52} />
      </Footage>
    </HgGrade>
  );
};

// 6.07 «Токийский район Минато доплачивает тем, кому официально положен уход:» — Tokyo Tower (in Minato).
export const TokyoTower: React.FC = () => (
  <HgGrade world="city" id="c67" top={<Chip x={110} y={850} at={at(498.9, "tokyoTower")} text="РАЙОН ДОПЛАЧИВАЕТ" sub="тем, кому официально положен уход" kind="good" size={64} />}>
    <Footage src="hg/c6_tokyo_tower.mp4" scale={[1.02, 1.08]} vignette={0}>
      <PinLabel text="район Минато" x={980} y={300} start={at(497.8, "tokyoTower")} size={52} />
    </Footage>
  </HgGrade>
);

// 6.08 «час сиделки у кабинета стоит им 370 иен.» — a receipt prints (rhyme with the Russian talon of the cold open).
export const Minato: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const push = interpolate(f, [0, durationInFrames], [1.0, 1.06], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 40% 55% at 70% 30%, rgba(170,200,230,.22), rgba(0,0,0,0) 70%)" }} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "65% 30%" }}>
        <TalonPrint x={1100} y={60} w={460} at={-14} dur={60} paperH={860} lines={[
          { t: "РАЙОН МИНАТО", bold: true, size: 40 }, { t: "сиделка у кабинета", size: 36, gap: 8 }, { t: "1 час", big: true, size: 120, gap: 30 },
          { t: "ваша доля", bold: true, size: 40, gap: 30 }, { t: "370 иен", big: true, size: 78, gap: 8 }, { t: "остальное платит район", size: 32, gap: 26 },
        ]} />
        <div style={{ position: "absolute", left: 110, top: 220, fontFamily: FONT.head, fontWeight: 800, fontSize: 50, color: "rgba(255,255,255,.85)", letterSpacing: 2 }}>ЧАС СИДЕЛКИ</div>
        <LimeNumber text="370 иен" x={110} y={460} size={170} start={at(505.0, "minato")} perChar={1.4} />
        <div style={{ position: "absolute", left: 114, top: 490, fontFamily: FONT.small, fontWeight: 700, fontSize: 42, color: "#fff", opacity: useIn(at(505.0, "minato") + 10) }}>для тех, кому положен уход</div>
      </AbsoluteFill>
      <Vignette strength={0.3} />
      <Grain id="c68" opacity={0.03} />
      <SourceCredit text="Сайт района Минато, с 01.04.2026" />
    </AbsoluteFill>
  );
};

// 6.09 «А в Москве во всех городских больницах работают социальные координаторы.»
export const Moscow: React.FC = () => (
  <HgGrade world="city" id="c69" top={<Chip x={110} y={850} at={at(510.3, "moscow")} text="СОЦИАЛЬНЫЕ КООРДИНАТОРЫ" sub="во всех городских больницах" kind="dot" size={64} />}>
    <Footage src="hg/c6_moscow.mp4" scale={[1.02, 1.08]} vignette={0}>
      <PinLabel text="Москва" x={900} y={330} start={0} size={56} />
    </Footage>
  </HgGrade>
);

// 6.10 «По кабинетам они не водят. Они помогают тем, кто уже лежит в стационаре:» — a hospital ward.
export const Ward: React.FC = () => (
  <HgGrade world="city" id="c610" top={<>
    <Chip x={110} y={170} at={at(512.1, "ward")} text="ПО КАБИНЕТАМ НЕ ВОДЯТ" kind="bad" size={64} />
    <Chip x={110} y={340} at={at(514.2, "ward")} text="ПОМОГАЮТ В СТАЦИОНАРЕ" sub="тем, кто уже лежит в больнице" kind="good" size={64} />
  </>}>
    <Footage src="hg/c6_ward.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.15} filter="brightness(1.15)" />
  </HgGrade>
);

// 6.11 «с выпиской, с вызовом соцработника на дом. Таких дел у них уже сотни тысяч.» — case folders pile up on the desk.
export const Cases: React.FC = () => {
  const f = useCurrentFrame();
  const big = useIn(at(521.2, "cases"));
  const n = Math.round(interpolate(f, [0, at(521.6, "cases")], [6, 26], clamp));
  return (
    <Desk tilt={30} push={[1.0, 1.06]} rotZ={[-0.5, 0.5]} id="dk611" top={<>
      <Chip x={110} y={170} at={at(517.1, "cases")} text="ВЫПИСКА" kind="good" size={64} />
      <Chip x={110} y={330} at={at(518.4, "cases")} text="СОЦРАБОТНИК НА ДОМ" kind="good" size={64} />
      <div style={{ position: "absolute", left: 110, top: 800, opacity: big, transform: `translateY(${(1 - big) * 20}px)`, fontFamily: FONT.head, fontWeight: 900, fontSize: 104, color: "#fff", textShadow: "0 6px 24px rgba(0,0,0,.7)" }}>
        СОТНИ ТЫСЯЧ ДЕЛ
      </div>
      <SourceCredit text="«Российская газета», 02.05.2026" />
    </>}>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 1180 + (i % 2) * 14 + Math.sin(i * 1.7) * 10, top: 620 - i * 22, width: 560, height: 360, borderRadius: 10,
          background: i % 3 === 0 ? "#E8D9B5" : i % 3 === 1 ? "#DCCBA2" : "#F0E4C4", transform: `rotate(${Math.sin(i * 2.3) * 4}deg)`, boxShadow: "0 6px 12px rgba(0,0,0,.35)", border: "2px solid rgba(90,70,40,.3)" }} />
      ))}
    </Desk>
  );
};

// 6.12 «А в поликлинику пожилых у нас провожают соцработники по закону о социальном обслуживании, сиделки и волонтёры.»
export const Help: React.FC = () => {
  const o = useIn(0, 6);
  return (
    <HgGrade world="city" id="c612" top={<>
      <Caption x={110} y={100} kicker="В ПОЛИКЛИНИКУ ПОЖИЛЫХ У НАС" main="ПРОВОЖАЮТ" size={92} o={o} dy={(1 - o) * -14} />
      <Chip x={110} y={540} at={at(524.8, "help")} text="СОЦРАБОТНИКИ" sub="по закону о соцобслуживании" kind="dot" size={60} />
      <Chip x={110} y={720} at={at(527.9, "help")} text="СИДЕЛКИ" kind="dot" size={60} />
      <Chip x={110} y={870} at={at(528.6, "help")} text="ВОЛОНТЁРЫ" kind="dot" size={60} />
    </>}>
      <Footage src="hg/c6_carer.mp4" scale={[1.36, 1.4]} pan={[[0, -185], [-20, -190]]} vignette={0.12} />
    </HgGrade>
  );
};

// 6.13 «Отдельной профессии со своим стандартом мы не нашли.» — China's standard lies on the desk; Russia's slot is a dashed
// empty outline; a stamp «НЕ НАШЛИ».
export const NoStandard: React.FC = () => (
  <Desk tilt={28} push={[1.0, 1.05]} rotZ={[0.5, -0.5]} id="dk613" top={<>
    <PaperPage x={180} y={150} w={700} kicker="КИТАЙ" head="СТАНДАРТ 2026" size={44} rot={-2} rows={[{ t: "профессия описана", at: -20, mark: "good", markAt: -20 }, { t: "12 можно · 7 нельзя", at: -20 }]} />
    <div style={{ position: "absolute", left: 1040, top: 150, width: 700, height: 560, borderRadius: 10, border: "6px dashed rgba(255,255,255,.7)", boxSizing: "border-box" }}>
      <div style={{ position: "absolute", left: 50, top: 50, fontFamily: FONT.head, fontWeight: 800, fontSize: 44, color: "rgba(255,255,255,.85)", letterSpacing: 3 }}>РОССИЯ</div>
      <div style={{ position: "absolute", left: 50, top: 110, fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: "#fff" }}>ОТДЕЛЬНАЯ<br />ПРОФЕССИЯ?</div>
    </div>
    <InkStamp x={1390} y={560} text="НЕ НАШЛИ" at={at(531.9, "noStandard")} rot={-8} size={100} id="st613" color="rgba(232,52,72,0.95)" />
  </>} />
);

// 6.14 «Пока это решают сами дети, отпрашиваясь с работы.» — the office corridor of the cold open again; the same message.
export const Office: React.FC = () => (
  <HgGrade world="city" id="c614">
    <Footage src="hg/c6_office.mp4" scale={[1.04, 1.1]} pan={[[20, 0], [0, 0]]} vignette={0.1} />
    <ChatBubble x={1000} y={600} w={800} text="Отпрошусь на 2 часа: маму в поликлинику" at={at(535.4, "office")} time="08:05" size={50} />
  </HgGrade>
);

// 6.15 «А через 30 лет детей станет меньше.» (pause) — light studio: a row of grown children; half of them fade away. → П2
export const Fewer: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(538.4, "fewer");
  const gone = (i: number) => ([1, 3, 4, 6].includes(i) ? interpolate(f, [a + i * 3, a + i * 3 + 14], [0, 1], { ...clamp, easing: ease.inOut }) : 0);
  const o = useIn(a + 10);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <StudioBackground />
      <FigureRow x={330} y={900} n={8} h={460} gapPx={170} kind={(i) => (i % 2 ? "young" : "man")} tint={PERSONA.wei} lit={() => 1} gone={gone} enter={-30} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", opacity: o, transform: `translateY(${(1 - o) * -14}px)` }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 50, color: "#3B4048", letterSpacing: 3 }}>ЧЕРЕЗ 30 ЛЕТ</div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 110, color: HG.studioInk }}>ДЕТЕЙ МЕНЬШЕ</div>
      </div>
      <Vignette strength={0.12} />
    </AbsoluteFill>
  );
};

