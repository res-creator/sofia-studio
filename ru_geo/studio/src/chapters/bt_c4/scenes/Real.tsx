import React from "react";
import { AbsoluteFill, Sequence, interpolate, random, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { ChapterCardB } from "../../../lib/bt/b/ChapterCardB";
import { BtGrade } from "../../../lib/bt/Grade";
import { BigNumber, Kicker, Strike, Tag } from "../../../lib/bt/Type";
import { Thermometer } from "../../../lib/bt/Objects";
import { TwoBars } from "../../../lib/bt/Bars";
import { Molecule, Wisps2D } from "../../../lib/bt/b/Graphics";
import { BT, C, FONT, clamp, ease } from "../../../lib/bt/theme";
import { at } from "../timeline";

const GREEN = "#7EE06A";
/** Green carbon «C» dots drifting in the air (2D, over footage). `to` = optional convergence point per dot with progress `k`. */
const CDots: React.FC<{ n: number; seed: string; box: [number, number, number, number]; size?: number; to?: [number, number][]; k?: number; o?: number }> = ({ n, seed, box, size = 46, to, k = 0, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const r0 = random(`${seed}x${i}`), r1 = random(`${seed}y${i}`), r2 = random(`${seed}p${i}`);
        let x = box[0] + r0 * box[2] + Math.sin(f / 28 + r2 * 6) * 30, y = box[1] + r1 * box[3] + Math.cos(f / 33 + r2 * 5) * 22;
        if (to) { const t = to[i % to.length]; const e = 1 - Math.pow(1 - k, 2); x += (t[0] - x) * e; y += (t[1] - y) * e; }
        const s = size * (0.8 + 0.4 * r2) * (to ? 1 - 0.5 * k : 1);
        return <div key={i} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: "50%", opacity: o * (to ? 1 - 0.6 * k * k : 1),
          background: `radial-gradient(circle at 35% 30%, #E9FFD8, ${GREEN} 55%, #2f8a2a)`, boxShadow: `0 0 ${s * 0.6}px ${GREEN}`, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: FONT.head, fontWeight: 900, fontSize: s * 0.55, color: "#1d4a18" }}>C</div>;
      })}
    </div>
  );
};

// 4.01 card over the summer wheat (the chapter's world), blurred.
export const Card: React.FC = () => <ChapterCardB number="4" title="Долг, который возвращается" size={88} bg={<Footage src="bt/c4_wheat_sky.mp4" vignette={0} />} />;

// 4.02 «Утром Миша съел булку.» — a hand takes a bun from the board (real); tag: Миша's breakfast.
export const Bun: React.FC = () => (
  <BtGrade look="field" id="g402" top={<>
    <Tag text="УТРО · ЗАВТРАК МИШИ" x={110} y={150} at={2} size={46} dot={BT.courier} />
    <Kicker text="БУЛКА" x={110} y={880} at={at("bun", 307.78)} size={72} color={C.lime} />
  </>}>
    <Footage src="bt/c4_bun.mp4" scale={[1.06, 1.14]} pan={[[0, 10], [-20, 0]]} vignette={0} />
  </BtGrade>
);

// 4.03 «Углерод в этой булке ещё летом летал в воздухе.» — summer wheat field under blue sky; green carbon dots drift in the air.
export const WheatSky: React.FC = () => (
  <BtGrade look="field" id="g403" top={<>
    <Kicker text="УГЛЕРОД БУЛКИ" x={110} y={110} at={4} size={52} />
    <Kicker text="ЛЕТОМ: В ВОЗДУХЕ" x={110} y={190} at={at("wheatSky", 310.36)} size={72} color={C.lime} />
  </>}>
    <Footage src="bt/c4_wheat_sky.mp4" startFrom={16} scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    <CDots n={14} seed="ws" box={[300, 300, 1400, 380]} />
  </BtGrade>
);

// 4.04 «Его поймала пшеница на поле, сделала из него зерно.» — ears against the sky; the dots fly INTO the ears on «поймала».
const EARS: [number, number][] = [[560, 560], [860, 420], [1180, 520], [1460, 600], [720, 760], [1320, 760]];
export const WheatEars: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at("wheatEars", 312.34), at("wheatEars", 313.6)], [0, 1], { ...clamp, easing: ease.inOut });
  return (
    <BtGrade look="field" id="g404" top={<>
      <Tag text="ПШЕНИЦА ЛОВИТ УГЛЕРОД" x={110} y={150} at={at("wheatEars", 312.5)} size={48} dot={GREEN} />
      <Kicker text="→ ЗЕРНО" x={1810} y={880} at={at("wheatEars", 314.86)} size={80} color={C.lime} anchor="right" />
    </>}>
      <Footage src="bt/c4_wheat_ears.mp4" scale={[1.08, 1.16]} pan={[[20, 0], [-20, -10]]} vignette={0} />
      <CDots n={12} seed="we" box={[200, 120, 1500, 260]} to={EARS} k={k} />
      {EARS.map(([x, y], i) => <div key={i} style={{ position: "absolute", left: x - 90, top: y - 90, width: 180, height: 180, borderRadius: "50%", opacity: 0.55 * k,
        background: `radial-gradient(circle, rgba(200,255,150,.7), rgba(200,255,150,0) 70%)` }} />)}
    </BtGrade>
  );
};

// 4.05 «Зерно стало мукой.» — grain poured from a sack into a windmill hopper (real, Pixabay 784; replaced an AI clip Dec 1 2026).
export const Mill: React.FC = () => (
  <BtGrade look="field" id="g405" top={<Kicker text="→ МУКА" x={1810} y={880} at={at("mill", 316.32)} size={80} color={C.lime} anchor="right" />}>
    <Footage src="bt/c4_mill_real.mp4" scale={[1.1, 1.16]} vignette={0} />
  </BtGrade>
);

// 4.07 «С нефтью, газом и углём иначе.» — triptych; each panel lights up with its word.
const Panel: React.FC<{ i: number; src: string; label: string; on: number; color: string }> = ({ i, src, label, on, color }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [on, on + 8], [0, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: i * 640, top: 0, width: 640, height: 1080, overflow: "hidden", borderRight: i < 2 ? "6px solid #0a0a0a" : undefined }}>
      <div style={{ position: "absolute", left: -640, top: 0, width: 1920, height: 1080, filter: `brightness(${0.45 + 0.6 * k}) saturate(${0.5 + 0.5 * k})` }}>
        <Footage src={src} scale={[1.15, 1.22]} vignette={0} />
      </div>
      <div style={{ position: "absolute", left: 0, width: 640, top: 840, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 84, color, letterSpacing: 3,
        textShadow: "0 4px 18px rgba(0,0,0,.9)", opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>{label}</div>
    </div>
  );
};
export const Fuels: React.FC = () => (
  <BtGrade look="fossil" id="g407" top={<Kicker text="ИНАЧЕ" x={960} y={110} at={at("fuels", 326.1)} size={72} anchor="center" color={BT.fossil} />}>
    <Panel i={0} src="bt/c4_valve.mp4" label="НЕФТЬ" on={at("fuels", 324.1)} color="#fff" />
    <Panel i={1} src="bt/c4_gas.mp4" label="ГАЗ" on={at("fuels", 324.8)} color="#fff" />
    <Panel i={2} src="bt/c4_coal.mp4" label="УГОЛЬ" on={at("fuels", 325.62)} color="#fff" />
  </BtGrade>
);

// 4.08 «Их углерод лежал под землёй миллионы лет.» — open coal pit from above (real, trim B).
export const Coal: React.FC = () => (
  <BtGrade look="fossil" id="g408" top={<>
    <Kicker text="ПОД ЗЕМЛЁЙ" x={110} y={110} at={at("coal", 328.4)} size={60} />
    <OutlineText text="МИЛЛИОНЫ ЛЕТ" size={140} x={960} y={540} width={1600} start={at("coal", 329.0)} dur={10} stroke={6} glow={1} />
  </>}>
    <Footage src="bt/c4_coal2.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [0, -30]]} vignette={0} filter="brightness(0.85)" />
  </BtGrade>
);

// 4.10 «Это главная причина нынешнего потепления.» — a chimney plume at dawn; now the thermometer RISES (c0's stayed flat).
export const Chimney: React.FC = () => {
  const f = useCurrentFrame();
  const lvl = interpolate(f, [8, 80], [0.22, 0.86], { ...clamp, easing: ease.inOut });
  return (
    <BtGrade look="fossil" id="g410" top={<>
      <Thermometer x={1560} y={170} h={560} level={lvl} at={-10} />
      <Kicker text="ГЛАВНАЯ ПРИЧИНА" x={110} y={780} at={at("chimney", 335.8)} size={72} color={BT.fossil} />
      <Kicker text="НЫНЕШНЕГО ПОТЕПЛЕНИЯ" x={110} y={880} at={at("chimney", 336.86)} size={60} />
    </>}>
      <Footage src="bt/c4_chimney.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    </BtGrade>
  );
};

// 4.11 «Учёные так и пишут: мы не говорим, что дыхание меняет климат.» — hands at a desk (real); our quote card, no journal logo.
export const Scientists: React.FC = () => {
  const f = useCurrentFrame();
  const a = at("scientists", 340.6);
  const k = interpolate(f, [a, a + 12], [0, 1], { ...clamp, easing: ease.out });
  return (
    <BtGrade look="paper" id="g411" top={<>
      <Kicker text="УЧЁНЫЕ ПИШУТ" x={110} y={110} at={2} size={52} />
      <div style={{ position: "absolute", left: 110, top: 560, width: 1180, padding: "34px 44px", borderRadius: 22, background: BT.plate, border: `2px solid ${BT.plateEdge}`,
        opacity: k, transform: `translateY(${(1 - k) * 30}px)`, boxShadow: "0 20px 50px rgba(0,0,0,.5)" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 66, lineHeight: 1.1, color: "#fff" }}>«Мы не говорим, что дыхание меняет климат»</div>
        <div style={{ fontFamily: FONT.head, fontWeight: 600, fontSize: 40, marginTop: 18, color: BT.breathTint }}>— авторы исследования выдохов</div>
      </div>
    </>}>
      <Footage src="bt/c4_notes.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(0.8)" />
    </BtGrade>
  );
};

// 4.12 «И не советуют меньше двигаться или менять еду.» — a runner on a park path (back view); both advices struck out.
export const NotAdvise: React.FC = () => (
  <BtGrade look="air" id="g412" top={<>
    <Kicker text="НЕ СОВЕТУЮТ" x={110} y={110} at={at("notAdvise", 343.5)} size={52} />
    <Kicker text="МЕНЬШЕ ДВИГАТЬСЯ" x={110} y={640} at={at("notAdvise", 344.26)} size={76} />
    <Strike x={100} y={690} w={760} at={at("notAdvise", 344.9)} rot={-2} thick={18} />
    <Kicker text="МЕНЯТЬ ЕДУ" x={110} y={780} at={at("notAdvise", 345.6)} size={76} />
    <Strike x={100} y={830} w={520} at={at("notAdvise", 346.1)} rot={-2} thick={18} />
  </>}>
    <Footage src="bt/c4_runner.mp4" scale={[1.06, 1.12]} vignette={0} />
  </BtGrade>
);

// 4.13 «Им нужен точный учёт: сколько углерода крутится в природе и откуда он берётся?» — forest from above; a ring of dots circles.
export const Forest: React.FC = () => {
  const f = useCurrentFrame();
  const ring = interpolate(f, [at("forest", 349.8), at("forest", 350.4)], [0, 1], clamp);
  return (
    <BtGrade look="field" id="g413" top={<>
      <Kicker text="ТОЧНЫЙ УЧЁТ" x={110} y={110} at={at("forest", 347.7)} size={76} color={C.lime} />
      <Kicker text="ОТКУДА ОН БЕРЁТСЯ?" x={110} y={880} at={at("forest", 351.0)} size={60} />
    </>}>
      <Footage src="bt/c4_forest.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [0, -30]]} vignette={0} />
      <div style={{ position: "absolute", inset: 0, opacity: ring }}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2 + f / 22, x = 1180 + Math.cos(a) * 420, y = 540 + Math.sin(a) * 170;
          return <div key={i} style={{ position: "absolute", left: x - 24, top: y - 24, width: 48, height: 48, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, #E9FFD8, ${GREEN} 55%, #2f8a2a)`,
            boxShadow: `0 0 26px ${GREEN}`, fontFamily: FONT.head, fontWeight: 900, fontSize: 26, color: "#1d4a18", display: "flex", alignItems: "center", justifyContent: "center" }}>C</div>;
        })}
      </div>
    </BtGrade>
  );
};

// 4.14 «Но у истории есть честная вторая сторона.» — the bun again (trim B: the knife).
export const TwoSides: React.FC = () => (
  <BtGrade look="paper" id="g414" top={<Kicker text="ЧЕСТНАЯ ВТОРАЯ СТОРОНА" x={110} y={880} at={at("twoSides", 354.0)} size={72} />}>
    <Footage src="bt/c4_bun2.mp4" scale={[1.06, 1.1]} pan={[[20, 0], [-20, 0]]} vignette={0} />
  </BtGrade>
);

// 4.15 «Для климата выдох бесплатный.» — a woman breathes calmly by the sea (real, back view); soft breath wisps; green stamp.
export const FreeBreath: React.FC = () => {
  const f = useCurrentFrame();
  const s = at("freeBreath", 357.1);
  const k = interpolate(f, [s, s + 6], [1.6, 1], { ...clamp, easing: ease.out });
  return (
    <BtGrade look="air" id="g415" top={<>
      <Kicker text="ДЛЯ КЛИМАТА" x={1810} y={180} at={at("freeBreath", 355.9)} size={52} anchor="right" />
      {f >= s && <div style={{ position: "absolute", right: 110, top: 270, transform: `scale(${k}) rotate(-6deg)`, transformOrigin: "100% 0", border: `10px solid ${BT.leaf}`, borderRadius: 22,
        padding: "8px 34px", fontFamily: FONT.head, fontWeight: 900, fontSize: 104, color: BT.leaf, letterSpacing: 4, background: "rgba(0,0,0,.25)", opacity: Math.min(1, (f - s + 1) / 3) }}>БЕСПЛАТНО</div>}
    </>}>
      <Footage src="bt/c4_beach.mp4" scale={[1.06, 1.12]} vignette={0} />
      <Wisps2D points={[[960, 330]]} rate={0.45} dir={[60, -200]} size={110} opacity={0.3} seed="fb" />
    </BtGrade>
  );
};

// 4.16 «А вот дорога булки до тарелки нет.» — bread is cut on a board (real).
export const BunRoad: React.FC = () => (
  <BtGrade look="paper" id="g416" top={<>
    <Kicker text="ДОРОГА БУЛКИ ДО ТАРЕЛКИ" x={110} y={780} at={at("bunRoad", 358.5)} size={66} />
    <Kicker text="— НЕ БЕСПЛАТНАЯ" x={110} y={880} at={at("bunRoad", 359.85)} size={66} color={BT.bad} />
  </>}>
    <Footage src="bt/c4_bread_cut.mp4" scale={[1.06, 1.12]} vignette={0} />
  </BtGrade>
);

// 4.17 «Тракторы, удобрения, фуры, холодильники, вырубка лесов под поля.» — five fast real shots, one word each (cuts 2–4 f before words).
const MONT: [string, string, number][] = [["bt/c4_tractor.mp4", "ТРАКТОРЫ", 0], ["bt/c4_fert.mp4", "УДОБРЕНИЯ", 29], ["bt/c4_truck.mp4", "ФУРЫ", 57],
  ["bt/c4_fridge.mp4", "ХОЛОДИЛЬНИКИ", 75], ["bt/c4_logs.mp4", "ВЫРУБКА ЛЕСОВ", 108]];
export const FoodMontage: React.FC = () => (
  <BtGrade look="fossil" id="g417">
    {MONT.map(([src, word, from], i) => (
      <Sequence key={i} from={from} durationInFrames={(MONT[i + 1]?.[2] ?? 156) - from}>
        <Footage src={src} scale={[1.05, 1.12]} vignette={0} />
        <AbsoluteFill><Kicker text={word} x={960} y={860} at={2} size={88} anchor="center" /></AbsoluteFill>
      </Sequence>
    ))}
  </BtGrade>
);

// 4.18 «В 2015 году вся система питания дала парниковых газов раз в 8–9 больше, чем выдох человечества.» — a combine harvests
// (real, top-down); two bars stand in the field: ВЫДОХ small, СИСТЕМА ПИТАНИЯ ×8–9; the number lands on «8–9».
export const Times89: React.FC = () => (
  <BtGrade look="field" id="g418" top={<>
    <Kicker text="2015" x={110} y={110} at={at("times89", 366.0)} size={60} />
    <BigNumber n="≈ × 8–9" label="выбросы всей системы питания против выдоха человечества, 2015 (наш расчёт)" x={110} y={560} at={at("times89", 371.3)} size={170} labelSize={42} labelWidth={860} />
  </>}>
    <Footage src="bt/c4_combine.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -20]]} vignette={0} filter="brightness(0.72)" />
    <TwoBars x={1160} y={150} h={640} at={at("times89", 368.1)} a={{ name: "ВЫДОХ", v: 0.11, color: BT.breath }} b={{ name: "ЕДА: ОТ ПОЛЯ ДО ТАРЕЛКИ", v: 0.94, color: BT.fossil }} bw={210} gap={130} />
  </BtGrade>
);

// 4.19 «А ещё есть коровы. Они тоже выдыхают углерод из травы.» — a highland cow breathes steam in the cold (real breath!).
export const Cattle: React.FC = () => (
  <BtGrade look="field" id="g419" top={<>
    <Kicker text="КОРОВЫ" x={110} y={110} at={at("cattle", 375.5)} size={80} color={C.lime} />
    <Kicker text="ТОЖЕ ВЫДЫХАЮТ УГЛЕРОД ИЗ ТРАВЫ" x={110} y={880} at={at("cattle", 376.84)} size={56} />
  </>}>
    <Footage src="bt/c4_cattle_breath.mp4" scale={[1.06, 1.12]} vignette={0} />
  </BtGrade>
);

// 4.20 «Но в желудке у них живут микробы. И с отрыжкой корова выпускает метан.» — a grazing cow (real); ORANGE wisps on «метан».
export const MethaneCow: React.FC = () => {
  const m = at("methaneCow", 383.55);
  const f = useCurrentFrame();
  return (
    <BtGrade look="field" id="g420" top={<>
      <Kicker text="МИКРОБЫ В ЖЕЛУДКЕ" x={110} y={110} at={at("methaneCow", 379.7)} size={60} />
      <Tag text="МЕТАН" x={1500} y={300} at={m} size={60} dot={BT.fossil} />
    </>}>
      <Footage src="bt/c4_cow.mp4" scale={[1.04, 1.08]} pan={[[0, 0], [-20, 0]]} vignette={0} />
      {f >= m - 4 && <Wisps2D points={[[1340, 760]]} rate={1.1} dir={[140, -300]} size={170} opacity={0.75} color="232,116,42" seed="mc" t0={-(m - 4) / 30} />}
    </BtGrade>
  );
};

// 4.21 «Он греет планету в десятки раз сильнее углекислого газа.» — molecules: CO2 (white) vs CH4 (orange) + their thermometers.
export const Methane: React.FC = () => {
  const f = useCurrentFrame();
  const lvlA = 0.2, lvlB = interpolate(f, [at("methane", 384.7), at("methane", 386.6)], [0.2, 0.92], { ...clamp, easing: ease.inOut });
  return (
    <BtGrade look="data" id="g421" top={<>
      <Kicker text="CO2" x={520} y={120} at={-10} size={60} anchor="center" />
      <Kicker text="МЕТАН · CH4" x={1300} y={120} at={-10} size={60} anchor="center" color={BT.fossil} />
      <OutlineText text="× ДЕСЯТКИ" size={130} x={960} y={900} width={1400} start={at("methane", 385.9)} dur={8} stroke={6} glow={1} />
    </>}>
      <AbsoluteFill style={{ filter: "blur(16px) brightness(0.45)" }}><Footage src="bt/c4_cow2.mp4" vignette={0} /></AbsoluteFill>
      <Molecule kind="co2" x={420} y={470} s={0.9} spin={f / 40} />
      <Molecule kind="ch4" x={1200} y={470} s={0.9} spin={-f / 35} />
      <Thermometer x={760} y={260} h={420} level={lvlA} at={-10} />
      <Thermometer x={1560} y={260} h={420} level={lvlB} at={-10} />
    </BtGrade>
  );
};

// 4.22 «Из-за этого одна страна уже решила брать деньги.» — a herd in a meadow (real) → П2 flash into chapter 5.
export const OneCountry: React.FC = () => (
  <BtGrade look="field" id="g422" top={<>
    <Kicker text="ОДНА СТРАНА" x={110} y={760} at={at("oneCountry", 389.6)} size={96} color={C.lime} />
    <Kicker text="УЖЕ РЕШИЛА БРАТЬ ДЕНЬГИ" x={110} y={880} at={at("oneCountry", 390.9)} size={60} />
  </>}>
    <Footage src="bt/c4_herd.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-40, 0]]} vignette={0} />
  </BtGrade>
);
