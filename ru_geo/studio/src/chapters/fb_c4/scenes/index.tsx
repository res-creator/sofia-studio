// Chapter 4 «КУДА УХОДЯТ ДРУЗЬЯ» scenes (Builder B). Frames are shot-local; word times from friend_breakup/words.json noted as «word»@frame.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { FbGrade } from "../../../lib/fb/Grade";
import { FbChapterCard } from "../../../lib/fb/ChapterCard";
import { NetBg, NetGraph, NetEdge, NetNode } from "../../../lib/fb/Network";
import { SilhouettePair } from "../../../lib/fb/Cards";
import { BigNumber, Caption, Counter, Kicker, Tag } from "../../../lib/fb/Type";
import { FB, FONT, C, clamp, ease } from "../../../lib/fb/theme";
import { Rings, SwapRing } from "../../../lib/fb/b/Rings";
import { HourBar } from "../../../lib/fb/b/HourBar";
import { Depth25 } from "../../../lib/fb/b/Depth25";
import { Bubble } from "../../../lib/fb/b/Bits";
import { SP1, nearest } from "../../../lib/fb/b/Sp1";

const Darken: React.FC<{ c?: string }> = ({ c = "rgba(18,40,78,0.62)" }) => <AbsoluteFill style={{ background: c, mixBlendMode: "multiply" }} />;
const LeftShade: React.FC<{ a?: number; to?: number }> = ({ a = 0.78, to = 55 }) =>
  <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(4,8,14,${a}) 0%, rgba(4,8,14,${a * 0.6}) ${to * 0.6}%, rgba(0,0,0,0) ${to}%)` }} />;
const BottomShade: React.FC<{ a?: number }> = ({ a = 0.75 }) =>
  <AbsoluteFill style={{ background: `linear-gradient(0deg, rgba(4,8,14,${a}) 0%, rgba(4,8,14,${a * 0.5}) 22%, rgba(0,0,0,0) 42%)` }} />;
const Fade: React.FC<{ out: number; children: React.ReactNode }> = ({ out, children }) => {
  const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: interpolate(f, [out, out + 10], [1, 0], clamp) }}>{children}</AbsoluteFill>;
};

// 4.01 chapter card over the chapter's own world (ripples + rings), blurred.
const Card: React.FC = () => (
  <FbChapterCard number="4" title="Куда уходят друзья" size={96} bg={<AbsoluteFill><Footage src="fb/c4_ripples.mp4" scale={[1.1, 1.1]} vignette={0} /><Darken /></AbsoluteFill>} />
);

// 4.02 SP9 «КОЛЬЦА ДАНБАРА» — Робин@36 кольца@129 пяти@161 15@218 50@247 150@275. Real pond ripples (darkened), «ВЫ» in the centre,
// empty ring outlines draw on «кольца», then each ring fills with its dots on its number (lime label on the ring).
const RingsShot: React.FC = () => (
  <FbGrade look="network" id="g402" top={<>
    <LeftShade a={0.7} to={40} />
    <Tag text="РОБИН ДАНБАР" sub="антрополог, Великобритания" x={110} y={170} at={34} size={52} dot={FB.nodeGlow} />
    <Kicker text="СЛОИ КРУГА" x={110} y={330} at={126} size={56} color={FB.mutual} />
    <Tag text="модель (Dunbar, 2018)" x={110} y={960} at={285} size={40} dot={FB.ghost} />
  </>}>
    <Footage src="fb/c4_ripples.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-20, -10]]} vignette={0}>
      <Darken c="rgba(14,30,60,0.7)" />
    </Footage>
    <Rings cx={1180} cy={560} radii={[95, 180, 285, 410]} counts={[5, 15, 50, 150]} ringAt={[124, 128, 132, 136]} fillAt={[158, 216, 245, 273]}
      labels={["5", "15", "50", "150"]} youAt={-20} />
  </FbGrade>
);

// 4.03 «Это модель, а не закон. Числа до сих пор оспаривают. И в кольца входят не только друзья, но и родные.» — family dinner (backs,
// far faces); mini rings on the right; on «родные»@192 some dots turn warm («родные»).
const Family: React.FC = () => (
  <FbGrade look="campus" id="g403" top={<>
    <LeftShade a={0.8} to={60} />
    <Caption text="МОДЕЛЬ, А НЕ ЗАКОН" x={110} y={120} at={3} size={80} width={1000} hl="НЕ ЗАКОН" />
    <Tag text="ЧИСЛА ДО СИХ ПОР ОСПАРИВАЮТ" x={110} y={330} at={66} size={46} dot={FB.broken} />
    <Tag text="НЕ ТОЛЬКО ДРУЗЬЯ" x={110} y={760} at={150} size={52} dot={FB.nodeGlow} />
    <Tag text="+ РОДНЫЕ" x={110} y={870} at={190} size={52} dot={FB.warm} />
    <AbsoluteFill style={{ background: "radial-gradient(circle 330px at 1450px 600px, rgba(4,8,14,.78), rgba(4,8,14,.4) 75%, rgba(0,0,0,0) 100%)" }} />
    <Rings cx={1450} cy={600} radii={[95, 180, 285, 410]} counts={[5, 15, 50, 150]} ringAt={[-40, -40, -40, -40]} fillAt={[-30, -30, -30, -30]} scale={0.7}
      family={{ ring: 1, every: 2, at: 188 }} youAt={-40} dotR={8} labelSize={44} />
    <Rings cx={1450} cy={600} radii={[95, 180, 285, 410]} counts={[5, 15, 50, 150]} ringAt={[-40, -40, -40, -40]} fillAt={[-30, -30, -30, -30]} scale={0.7}
      family={{ ring: 0, every: 2, at: 192 }} youAt={-40} dotR={8} you={false} />
  </>}>
    <Footage src="fb/c4_family_table.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </FbGrade>
);

// 4.04 «В Нидерландах одних и тех же взрослых от 18 до 65 лет …» — a Dutch city from above (generic, not captioned as Utrecht).
const Dutch: React.FC = () => (
  <FbGrade look="campus" id="g404" top={<>
    <LeftShade a={0.75} to={52} />
    <Tag text="НИДЕРЛАНДЫ" x={110} y={160} at={14} size={60} dot={FB.made} />
    <Kicker text="ОДНИ И ТЕ ЖЕ ВЗРОСЛЫЕ" x={110} y={290} at={38} size={52} />
    <BigNumber n="18–65 лет" label="возраст опрошенных" x={110} y={620} at={84} size={140} labelSize={46} labelWidth={900} />
  </>}>
    <Footage src="fb/c4_dutch_aerial.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [20, -10]]} vignette={0} />
  </FbGrade>
);

// 4.05 «опросили@3 дважды@22, с разницей в 7@73 лет.» — bike parking (no faces); a timeline ОПРОС 1 —— 7 ЛЕТ —— ОПРОС 2.
const Bikes: React.FC = () => {
  const f = useCurrentFrame();
  const L = interpolate(f, [22, 70], [0, 1], { ...clamp, easing: ease.inOut });
  const dot = (x: number, at: number, label: string) => {
    const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
    return <div style={{ position: "absolute", left: x, top: 560, transform: `translate(-50%,-50%) scale(${k})` }}>
      <div style={{ width: 46, height: 46, borderRadius: 23, background: "#fff", boxShadow: `0 0 30px ${FB.nodeGlow}` }} />
      <div style={{ position: "absolute", top: 70, left: 23, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: "#fff", whiteSpace: "nowrap", textShadow: "0 4px 18px rgba(0,0,0,.9)" }}>{label}</div>
    </div>;
  };
  return (
    <FbGrade look="network" id="g405" top={<>
      <div style={{ position: "absolute", left: 360, top: 557, width: 1200 * L, height: 7, borderRadius: 4, background: FB.mutual, boxShadow: "0 0 18px rgba(255,233,204,.6)" }} />
      {dot(360, 3, "ОПРОС 1")}{dot(1560, 76, "ОПРОС 2")}
      <BigNumber n="7 лет" x={960} y={330} at={72} size={150} anchor="center" labelWidth={800} />
    </>}>
      <Footage src="fb/c4_bikes.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-40, 0]]} vignette={0}><Darken c="rgba(20,34,60,0.72)" /></Footage>
    </FbGrade>
  );
};

// 4.06 SP10 «48 % ОСТАЛИСЬ» — 2.5D photo of a row of people (silhouettes on a hill, no faces); a warm node on every head, threads between
// neighbours; on «48»@63 about half of them dim out (their threads snap coral) — «48 %».
const HEADS = [141, 223, 335, 439, 531, 604, 712, 792, 854, 907, 959, 1026, 1072, 1127, 1216, 1267, 1327, 1391, 1487, 1562, 1616, 1659, 1745];
const TOPS = [465, 502, 518, 512, 539, 536, 543, 553, 564, 550, 561, 566, 559, 553, 553, 548, 544, 534, 511, 509, 485, 496, 477];
const GONE = new Set([1, 2, 5, 7, 9, 10, 13, 15, 16, 19, 21, 22]); // 12 of 23 leave ≈ 52 %
const Row: React.FC = () => {
  const nodes: NetNode[] = HEADS.map((x, i) => ({ x, y: TOPS[i] - 34, r: 9, at: -20, out: GONE.has(i) ? 70 + (i % 5) * 3 : undefined, color: GONE.has(i) ? undefined : undefined }));
  const edges: NetEdge[] = [];
  HEADS.forEach((_, i) => {
    [1, 2].forEach((d) => { const j = i + d; if (j >= HEADS.length || (d === 2 && i % 2)) return;
      const gone = GONE.has(i) || GONE.has(j);
      edges.push(gone ? { a: i, b: j, kind: "broken", at: -20, width: 3, breakAt: 62 + ((i * 7) % 12) } : { a: i, b: j, kind: "mutual", at: -20, width: 3 }); });
  });
  return (
    <FbGrade look="dusk" id="g406" top={<>
      <BigNumber n="48 %" label="прежних людей осталось через 7 лет" x={110} y={100} at={62} size={170} labelSize={46} labelWidth={1100} />
      <Tag text="Mollenhorst, Утрехтский ун-т, 2009" x={110} y={960} at={98} size={40} dot={FB.ghost} />
    </>}>
      <Depth25 name="img/fb/c4_row" push={0.06} slide={36}>
        <NetGraph nodes={nodes} edges={edges} />
      </Depth25>
    </FbGrade>
  );
};

// 4.07 «Но людей вокруг не становилось меньше@35. Их меняли@88. Если каждый год@130 уходит одна и та же доля, это примерно каждый
// десятый@238 человек в год. Это наш грубый расчёт@313.» — «ВЫ» + 10 people; on «меняли» three swap; then a year counter runs 1→7 and
// one person swaps every «year»; «≈ 1 из 10 в год», «наш грубый расчёт».
const YEARS = [140, 160, 180, 200, 220, 240, 260];
const Swap: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 352], [1, 1.05], clamp);
  const swaps = [{ i: 2, at: 88 }, { i: 6, at: 94 }, { i: 8, at: 100 }, ...YEARS.map((at, k) => ({ i: [0, 3, 5, 7, 9, 1, 4][k], at }))];
  return (
    <FbGrade look="network" id="g407" top={<>
      <Kicker text="ЛЮДЕЙ НЕ МЕНЬШЕ" x={110} y={150} at={34} size={62} out={126} />
      <Caption text="ИХ МЕНЯЛИ" x={110} y={260} at={88} size={90} width={800} hl="МЕНЯЛИ" hlColor={FB.made} out={126} />
      <Counter to={7} from={0} a={132} b={262} x={110} y={140} size={150} label="лет: каждый год — один новый" labelSize={44} />
      <BigNumber n="≈ 1 из 10" label="человек в год" x={110} y={560} at={236} size={140} labelSize={46} labelWidth={760} />
      <Tag text="НАШ ГРУБЫЙ РАСЧЁТ" x={110} y={960} at={300} size={44} dot={FB.oneway} />
    </>}>
      <NetBg glow={[64, 52]} />
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "64% 52%" }}>
        <SwapRing cx={1260} cy={560} r={300} n={10} swaps={swaps} />
      </AbsoluteFill>
    </FbGrade>
  );
};

// 4.08 «Почему одни остаются?» — three friends from behind at dusk (cropped above the print on a waistband; BrandBlur as a safety net).
const Dusk: React.FC = () => (
  <FbGrade look="dusk" id="g408" top={<Caption text="ПОЧЕМУ ОДНИ ОСТАЮТСЯ?" x={960} y={120} at={10} size={84} width={1700} anchor="center" hl="ОСТАЮТСЯ?" />}>
    <Footage src="fb/c4_friends_dusk.mp4" scale={[1.18, 1.22]} pan={[[0, 95], [-10, 95]]} vignette={0}>
      <BrandBlur keys={[[0, 950, 890, 360, 140, 0], [21, 1030, 890, 360, 140, 0], [42, 960, 900, 360, 140, 0], [63, 990, 880, 360, 140, 0], [80, 945, 885, 360, 140, 0]]} blur={22} />
    </Footage>
  </FbGrade>
);

// 4.09 «Джеффри Холл@22 из Канзасского университета посчитал дружбу в часах@116.» — hourglass.
const Hourglass: React.FC = () => (
  <FbGrade look="paper" id="g409" top={<>
    <LeftShade a={0.65} to={45} />
    <Tag text="ДЖЕФФРИ ХОЛЛ" sub="Канзасский университет, США" x={110} y={170} at={20} size={52} dot={FB.made} />
    <Caption text="ДРУЖБА В ЧАСАХ" x={110} y={840} at={104} size={76} width={1000} hl="В ЧАСАХ" hlColor={FB.made} />
  </>}>
    <Footage src="fb/c4_hourglass.mp4" scale={[1.04, 1.1]} pan={[[240, 0], [280, 0]]} vignette={0} />
  </FbGrade>
);

// 4.10 SP11 «ЧАСЫ ДРУЖБЫ» — знакомый@23 приятелем@59 50@103 другом@158 90@181 близким другом@206–222 200@246 с лишним@260.
// The bar fills, milestones light; the thread between «ВЫ» and a friend thickens with the hours.
const HKEYS: [number, number][] = [[20, 0], [104, 50], [182, 90], [248, 200]];
const Hours: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, HKEYS.map((k) => k[0]), HKEYS.map((k) => k[1]), { ...clamp, easing: ease.inOut });
  const w = 2 + v / 13;
  const k = interpolate(f, [-10, 0], [0, 1], clamp);
  return (
    <FbGrade look="network" id="g410" top={<>
      <Kicker text="ЗНАКОМЫЙ" x={410} y={598} at={14} size={46} anchor="right" color={FB.nodeDim} />
      <HourBar x={440} y={600} w={1180} max={220} keys={HKEYS} at={-10} plus={262}
        marks={[{ h: 50, label: "ПРИЯТЕЛЬ", at: 58 }, { h: 90, label: "ДРУГ", at: 156 }, { h: 200, label: "БЛИЗКИЙ ДРУГ", at: 220 }]} />
      <Tag text="в среднем (Hall, 2018)" x={110} y={975} at={120} size={40} dot={FB.ghost} />
    </>}>
      <NetBg glow={[50, 30]} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: k }}>
        <line x1={700} y1={300} x2={1220} y2={300} stroke={v >= 90 ? FB.made : FB.mutual} strokeWidth={w} strokeLinecap="round" opacity={0.5 + v / 400} />
        {v > 150 && <line x1={700} y1={300} x2={1220} y2={300} stroke={FB.made} strokeWidth={w * 3} strokeLinecap="round" opacity={0.18} />}
      </svg>
      <NetGraph nodes={[{ x: 700, y: 300, r: 18, color: FB.you, label: "ВЫ", at: -20 }, { x: 1220, y: 300, r: 18, at: -20 }]} edges={[]} labelSize={50} />
    </FbGrade>
  );
};

// 4.11 «Время за общей работой@37 засчитывается гораздо слабее@77.» — open office (people far, blurred); a GREY bar crawls.
const Office: React.FC = () => (
  <FbGrade look="window" id="g411" top={<>
    <LeftShade a={0.75} to={65} />
    <Kicker text="ОБЩАЯ РАБОТА" x={110} y={160} at={18} size={66} />
    <Caption text="ЗАСЧИТЫВАЕТСЯ СЛАБЕЕ" x={110} y={420} at={58} size={78} width={1300} hl="СЛАБЕЕ" hlColor={FB.nodeDim} />
    <HourBar x={110} y={800} w={1000} max={220} keys={[[10, 0], [113, 26]]} grey showValue={false} at={8} />
  </>}>
    <Footage src="fb/c4_office.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </FbGrade>
);

// 4.12 «Так что коллега@14, с которым вы 5 лет@51–60 сдаёте отчёты, по Холлу вполне может до сих пор числиться знакомым@174.» —
// two desk neighbours (hands only); a thin grey thread «КОЛЛЕГА»–«ВЫ»; «5 ЛЕТ ОТЧЁТОВ»; then «ВСЁ ЕЩЁ ЗНАКОМЫЙ».
const Desks: React.FC = () => {
  const f = useCurrentFrame();
  const flick = 0.5 + 0.3 * Math.sin(f * 0.25);
  return (
    <FbGrade look="window" id="g412" top={<>
      <BottomShade a={0.85} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,14,.6) 0%, rgba(0,0,0,0) 30%)" }} />
      <Tag text="5 ЛЕТ ОТЧЁТОВ" x={110} y={150} at={50} size={54} dot={FB.nodeDim} />
      <Caption text="ПО ХОЛЛУ — ВСЁ ЕЩЁ «ЗНАКОМЫЙ»" x={110} y={850} at={164} size={78} width={1750} hl="«ЗНАКОМЫЙ»" hlColor={FB.ghost} />
    </>}>
      <Footage src="fb/c4_desks.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 10]]} vignette={0} filter="brightness(0.92)">
        <NetGraph labelSize={44} nodes={[{ x: 520, y: 330, r: 16, label: "КОЛЛЕГА", at: 12 }, { x: 1150, y: 560, r: 16, color: FB.you, label: "ВЫ", at: 16 }]}
          edges={[{ a: 0, b: 1, kind: "mutual", at: 20, draw: 14, width: 3, opacity: flick }]} />
      </Footage>
    </FbGrade>
  );
};

// 4.13 SILHOUETTES (2 of 3) — «Если видеться по два часа в неделю@49–61, 200@82 часов наберутся почти за два года@143–149. И из фразы
// «надо как-нибудь встретиться»@199–226 они не набираются@251.» The bar fills to 200 between two faceless figures, «≈ 2 года (наш
// расчёт)»; then it fades, our message bubble pops, and a new bar stays frozen at 0 ч.
const Sil: React.FC = () => {
  const f = useCurrentFrame();
  const a1 = interpolate(f, [168, 180], [1, 0.0], clamp);
  return (
    <FbGrade look="dusk" id="g413" top={<>
      <Tag text="ПО 2 Ч В НЕДЕЛЮ" x={110} y={110} at={44} size={50} dot={FB.made} />
      <HourBar x={420} y={330} w={1080} max={220} keys={[[60, 0], [150, 200]]} at={-10} opacity={a1} marks={[{ h: 200, label: "", at: 80 }]} />
      <Fade out={168}><BigNumber n="≈ 2 года" label="наш расчёт" x={960} y={430} at={142} size={130} labelSize={44} anchor="center" labelWidth={700} /></Fade>
      <Bubble x={960} y={420} at={190} text="Надо как-нибудь встретиться!" size={58} w={880} tail="left" />
      <HourBar x={420} y={330} w={1080} max={220} keys={[[0, 0]]} at={244} frozen={252} valueText={() => "0 ч"} />
      <Kicker text="НЕ НАБИРАЮТСЯ" x={1810} y={110} at={252} size={60} color={FB.broken} anchor="right" />
    </>}>
      <NetBg glow={[50, 70]} tint="#3A2A35" />
      <SilhouettePair at={-14} kind="mutual" ax={520} bx={1400} y={1000} h={440} edgeAt={-10} />
    </FbGrade>
  );
};

// 4.14 «Почему это важно?» — a person alone at a night window (back, silhouette).
const Window: React.FC = () => (
  <FbGrade look="window" id="g414" top={<Caption text="ПОЧЕМУ ЭТО ВАЖНО?" x={960} y={880} at={8} size={84} width={1700} anchor="center" />}>
    <Footage src="fb/c4_window_night.mp4" scale={[1.06, 1.1]} vignette={0} />
  </FbGrade>
);

// 4.15 «Комиссия@6 всемирной организации здравоохранения в 2025@113 году» — 2.5D night city (photo, parallax).
const NightCity: React.FC = () => (
  <FbGrade look="window" id="g415" top={<>
    <LeftShade a={0.7} to={50} />
    <Tag text="КОМИССИЯ ВОЗ" sub="по социальным связям" x={110} y={180} at={6} size={58} dot={FB.ghost} />
    <BigNumber n="2025" label="оценка" x={110} y={340} at={112} size={130} labelSize={44} labelWidth={500} />
  </>}>
    <Depth25 name="img/fb/c4_night_city" push={0.1} slide={40} lift={-14} />
  </FbGrade>
);

// 4.16 «оценила, одиночество@28 испытывает примерно каждый 6@97 человек на Земле» — the same night city closer + six warm nodes joined by
// threads; on «6» one of them dims and its threads let go — «1 из 6».
const OneInSix: React.FC = () => {
  const xs = [560, 760, 960, 1160, 1360, 1560];
  const nodes: NetNode[] = xs.map((x, i) => ({ x, y: 640 + (i % 2 ? 26 : -10), r: 16, at: -20 + i * 2, color: i === 3 ? undefined : undefined }));
  const edges: NetEdge[] = xs.slice(1).map((_, i) => (i === 2 || i === 3)
    ? { a: i, b: i + 1, kind: "broken" as const, at: -20, width: 4, breakAt: 98 + (i - 2) * 5 }
    : { a: i, b: i + 1, kind: "mutual" as const, at: -20, width: 4 });
  edges.push({ a: 2, b: 4, kind: "made", at: 112, draw: 14, width: 4 });
  const f = useCurrentFrame();
  const dim = interpolate(f, [97, 112], [0, 1], clamp);
  return (
    <FbGrade look="window" id="g416" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,14,.75) 0%, rgba(4,8,14,.3) 40%, rgba(0,0,0,0) 60%)" }} />
      <BigNumber n="1 из 6" label="людей на Земле испытывают одиночество" x={110} y={100} at={96} size={150} labelSize={46} labelWidth={1200} />
      <Tag text="оценка Комиссии ВОЗ, 2025" x={110} y={975} at={122} size={40} dot={FB.ghost} />
    </>}>
      <Depth25 name="img/fb/c4_night_city" push={0.08} slide={-40} base={1.3} origin="55% 70%" darken="rgba(40,50,80,0.7)" />
      <NetGraph nodes={nodes.map((n, i) => i === 3 ? { ...n, color: dim > 0.5 ? FB.nodeDim : undefined, y: n.y + 30 * dim } : n)} edges={edges} />
    </FbGrade>
  );
};

// 4.17 «и его изучают уже как вопрос здоровья@42.» — the night window again (other trim).
const Health: React.FC = () => (
  <FbGrade look="window" id="g417" top={<>
    <Kicker text="ИЗУЧАЮТ КАК" x={960} y={720} at={10} size={52} anchor="center" color={FB.ghost} />
    <Caption text="ВОПРОС ЗДОРОВЬЯ" x={960} y={840} at={38} size={90} width={1700} anchor="center" />
  </>}>
    <Footage src="fb/c4_window_night_b.mp4" scale={[1.14, 1.2]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </FbGrade>
);

// 4.18 «Потерять одного друга@26 не значит стать одиноким@65, но из таких потерь@129 и складывается общая картина@176.» — the SP1
// network starts zoomed in on «ВЫ»; one of its threads snaps coral, the others hold; the camera pulls out to the whole network where
// scattered threads snap here and there = the overall picture.
const FOCUS = nearest(1080, 430);
const NET_EDGES: NetEdge[] = (() => {
  let first = true;
  return SP1.pairs.map(([a, b], i) => {
    if ((a === FOCUS || b === FOCUS) && first) { first = false; return { a, b, kind: "broken" as const, at: -40, width: 3, breakAt: 30 }; }
    if (a !== FOCUS && b !== FOCUS && i % 9 === 4) return { a, b, kind: "broken" as const, at: -40, width: 3, breakAt: 118 + ((i * 13) % 80) };
    return { a, b, kind: "mutual" as const, at: -40, width: 3 };
  });
})();
const NetSnap: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [60, 200], [0, 1], { ...clamp, easing: ease.inOut });
  const s = 2.6 + (1.0 - 2.6) * p;
  const F0 = SP1.nodes[FOCUS];
  const tx = 1250 + (F0.x - 1250) * p, ty = 540 + (F0.y - 540) * p; // focus point on screen
  const nodes = SP1.nodes.map((n, i) => i === FOCUS ? { ...n, r: 11, color: FB.you, label: "ВЫ", at: -40 } : { ...n, at: -40 });
  return (
    <FbGrade look="network" id="g418" top={<>
      <LeftShade a={0.8} to={45} />
      <Kicker text="ПОТЕРЯТЬ ОДНОГО ДРУГА" x={110} y={150} at={4} size={60} out={150} />
      <Caption text="≠ СТАТЬ ОДИНОКИМ" x={110} y={250} at={56} size={88} width={900} out={150} />
      <Caption text="ОБЩАЯ КАРТИНА" x={110} y={860} at={172} size={84} width={900} />
    </>}>
      <NetBg glow={[62, 50]} />
      <AbsoluteFill style={{ transform: `translate(${tx - F0.x * s}px, ${ty - F0.y * s}px) scale(${s})`, transformOrigin: "0 0" }}>
        <NetGraph nodes={nodes} edges={NET_EDGES} labelSize={22} />
      </AbsoluteFill>
    </FbGrade>
  );
};

// 4.19 «А теперь посчитайте@28 эти часы@60 для одного своего друга@95–105.» — a cup on an open book; the hour bar returns EMPTY «? ч» → П2.
const Count: React.FC = () => (
  <FbGrade look="paper" id="g419" top={<>
    <LeftShade a={0.8} to={70} />
    <Kicker text="ПОСЧИТАЙТЕ ЭТИ ЧАСЫ" x={110} y={180} at={26} size={70} />
    <HourBar x={110} y={520} w={1100} max={220} keys={[[0, 0]]} at={50} valueText={() => "? ч"} valueSize={80} />
    <Caption text="ДЛЯ ОДНОГО СВОЕГО ДРУГА" x={110} y={780} at={84} size={80} width={1600} hl="СВОЕГО" />
  </>}>
    <Footage src="fb/c4_cup.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </FbGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, rings: RingsShot, family: Family, dutch: Dutch, bikes: Bikes, row: Row, swap: Swap, dusk: Dusk, hourglass: Hourglass, hours: Hours,
  office: Office, desks: Desks, sil: Sil, window: Window, nightCity: NightCity, oneInSix: OneInSix, health: Health, netSnap: NetSnap, count: Count,
};
