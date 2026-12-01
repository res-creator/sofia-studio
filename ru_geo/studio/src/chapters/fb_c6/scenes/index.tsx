// Chapter 6 «ПРОГНОЗ МОЖНО ИЗМЕНИТЬ» scenes (Builder B). Frames are shot-local; «word»@frame from friend_breakup/words.json.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { FbGrade } from "../../../lib/fb/Grade";
import { FbChapterCard } from "../../../lib/fb/ChapterCard";
import { NetBg, NetGraph, NetEdge, NetNode, Track } from "../../../lib/fb/Network";
import { CitationCard } from "../../../lib/fb/Cards";
import { BigNumber, Caption, Kicker, Tag } from "../../../lib/fb/Type";
import { FB, clamp, ease } from "../../../lib/fb/theme";
import { Depth25 } from "../../../lib/fb/b/Depth25";
import { SwapRing } from "../../../lib/fb/b/Rings";
import { Calendar, Stamp } from "../../../lib/fb/b/Bits";
import { SP1, nearest } from "../../../lib/fb/b/Sp1";
import PLAZA from "../../../data/fb/c6_plaza.json";

const Darken: React.FC<{ c?: string }> = ({ c = "rgba(18,40,78,0.62)" }) => <AbsoluteFill style={{ background: c, mixBlendMode: "multiply" }} />;
const LeftShade: React.FC<{ a?: number; to?: number }> = ({ a = 0.78, to = 55 }) =>
  <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(4,8,14,${a}) 0%, rgba(4,8,14,${a * 0.6}) ${to * 0.6}%, rgba(0,0,0,0) ${to}%)` }} />;

const ALL_EDGES: NetEdge[] = SP1.pairs.map(([a, b]) => ({ a, b, kind: "mutual" as const, at: -40, width: 3 }));

// 6.01 chapter card over the SP1 network, blurred.
const Card: React.FC = () => (
  <FbChapterCard number="6" title="Прогноз можно изменить" size={84} bg={<AbsoluteFill><NetBg /><NetGraph nodes={SP1.nodes.map((n) => ({ ...n, at: -40 }))} edges={ALL_EDGES} /></AbsoluteFill>} />
);

// 6.02 «Так видим ли мы чужую дружбу лучше своей@52–66? Чужую@92 иногда угадываем наперёд@121–146, хоть и редко@171–183.» — the network
// pinned on walkers in a plaza (tools/fb/crowdtrack.py); one cyan ghost turns green on «наперёд», the other stays a ghost («редко»).
const T = PLAZA as unknown as Track;
const PICK = [5, 7, 13, 2, 1, 4];
const Ghosts: React.FC = () => {
  const nodes: NetNode[] = PICK.map((_, i) => ({ x: 0, y: 0, r: 13, at: -10 + i }));
  const edges: NetEdge[] = [
    { a: 0, b: 1, kind: "mutual", at: -6, width: 4 }, { a: 2, b: 3, kind: "mutual", at: -4, width: 4 }, { a: 4, b: 5, kind: "mutual", at: -2, width: 4 },
    { a: 1, b: 2, kind: "ghost", at: 28, draw: 12, solidAt: 146, width: 6 }, { a: 3, b: 4, kind: "ghost", at: 40, draw: 12, width: 6 },
  ];
  return (
    <FbGrade look="campus" id="g602" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,14,.7) 0%, rgba(4,8,14,.2) 30%, rgba(0,0,0,0) 45%)" }} />
      <Caption text="ЧУЖУЮ — ИНОГДА НАПЕРЁД" x={960} y={100} at={92} size={84} width={1750} anchor="center" hl="НАПЕРЁД" hlColor={FB.made} />
      <Kicker text="ХОТЬ И РЕДКО" x={960} y={220} at={170} size={56} anchor="center" color={FB.ghost} />
    </>}>
      <Footage src="fb/c6_plaza.mp4" scale={[1.0, 1.0]} vignette={0}>
        <Darken c="rgba(40,52,80,0.45)" />
        <NetGraph nodes={nodes} edges={edges} track={T} nodeTrack={PICK} trackOffset={[0, -150]} />
      </Footage>
    </FbGrade>
  );
};

// 6.03 «Свою@7 чаще переоцениваем@31. Ждём взаимности@65–77 почти всегда@98–109, а она бывает примерно в половине случаев@167–200.» —
// ten amber one-way arrows (we expect a return); on «в половине» five of them get the answer arrow back.
const Recip: React.FC = () => {
  const ys = Array.from({ length: 10 }, (_, i) => 250 + i * 70);
  const nodes: NetNode[] = [...ys.map((y) => ({ x: 980, y, r: 11, color: FB.you, at: -20 })), ...ys.map((y) => ({ x: 1680, y, r: 11, at: -20 }))];
  const back = [0, 3, 4, 7, 8];
  const edges: NetEdge[] = [
    ...ys.map((_, i) => ({ a: i, b: 10 + i, kind: "oneway" as const, at: 2 + i * 3, draw: 12, width: 4 })),   // editor pass: arrows from frame 1 (was 62)
    ...back.map((i, k) => ({ a: 10 + i, b: i, kind: "oneway" as const, at: 186 + k * 4, draw: 10, width: 4 })),
  ];
  return (
    <FbGrade look="network" id="g603" top={<>
      <Kicker text="СВОЮ — ПЕРЕОЦЕНИВАЕМ" x={110} y={110} at={6} size={56} color={FB.you} />
      <BigNumber n="94 %" label="ждём взаимности почти всегда" x={110} y={260} at={76} size={140} labelSize={44} labelWidth={760} />
      <BigNumber n="≈ 50 %" label="она бывает на деле" x={110} y={600} at={186} size={140} labelSize={44} labelWidth={760} color={FB.made} />
    </>}>
      <NetBg glow={[65, 50]} />
      <NetGraph nodes={nodes} edges={edges} />
    </FbGrade>
  );
};

// 6.04 «Но у прогноза о дружбе есть свойство@77, которого нет у прогноза погоды@129–145: на него, похоже, можно влиять@189–206.» —
// clouds timelapse; a thin thread between two people-nodes; on «влиять» it thickens and turns green.
const Weather: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [200, 228], [0, 1], { ...clamp, easing: ease.out });
  return (
    <FbGrade look="window" id="g604" top={<>
      <LeftShade a={0.55} to={50} />
      <Kicker text="ЭТО НЕ ПОГОДА" x={110} y={150} at={124} size={66} />
      <Caption text="ПОХОЖЕ, МОЖНО ВЛИЯТЬ" x={110} y={840} at={186} size={84} width={1500} hl="ВЛИЯТЬ" hlColor={FB.made} />
    </>}>
      <Footage src="fb/c6_clouds.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0}><Darken c="rgba(30,50,90,0.55)" /></Footage>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <line x1={760} y1={540} x2={1300} y2={540} stroke={k > 0.3 ? FB.made : FB.mutual} strokeWidth={3 + 11 * k} strokeLinecap="round" />
        {k > 0 && <line x1={760} y1={540} x2={1300} y2={540} stroke={FB.made} strokeWidth={30 * k} strokeLinecap="round" opacity={0.2} />}
      </svg>
      <NetGraph nodes={[{ x: 760, y: 540, r: 18, color: FB.you, label: "ВЫ", at: -20 }, { x: 1300, y: 540, r: 18, label: "ДРУГ", at: -20 }]} edges={[]} labelSize={48} />
    </FbGrade>
  );
};

// 6.05 «Ни одна из этих работ@6–33 не проверяла@53. Спасает ли дружбу звонок@80–114?» — 2.5D phone on a table (no logo, screen down).
const Call: React.FC = () => (
  <FbGrade look="paper" id="g605" top={<>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,14,.75) 0%, rgba(4,8,14,.25) 35%, rgba(0,0,0,0) 50%, rgba(4,8,14,.6) 100%)" }} />
    <Kicker text="НИ ОДНА ИЗ ЭТИХ РАБОТ" x={110} y={130} at={4} size={58} />
    <Stamp text="НЕ ПРОВЕРЯЛА" x={110} y={240} at={44} size={60} />
    <Caption text="СПАСАЕТ ЛИ ДРУЖБУ ЗВОНОК?" x={110} y={860} at={78} size={80} width={1750} />
  </>}>
    <Depth25 name="img/fb/c6_phone" push={0.06} slide={28} />
  </FbGrade>
);

// 6.06 «Но в британской работе Данбара@47 и его коллег, дружбы, в которые вкладывали время и силы@140–176, слабели медленнее@195–211.» —
// three friends from behind (cropped above a waistband print + BrandBlur); citation card; a thread thickens.
const Invest: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [138, 200], [0, 1], { ...clamp, easing: ease.inOut });
  return (
    <FbGrade look="dusk" id="g606" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(4,8,14,.85) 0%, rgba(4,8,14,.45) 25%, rgba(0,0,0,0) 42%)" }} />
      <CitationCard x={110} y={90} at={14} big="Roberts & Dunbar, 2015" lines={["18 месяцев наблюдения", "выпускники школ, Великобритания"]} w={760} rot={-1} />
      <Kicker text="ВКЛАДЫВАЛИ ВРЕМЯ И СИЛЫ" x={110} y={820} at={138} size={48} color={FB.made} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <line x1={110} y1={930} x2={110 + 900 * Math.min(1, k * 3)} y2={930} stroke={FB.made} strokeWidth={4 + 14 * k} strokeLinecap="round" />
      </svg>
      <Kicker text="→ СЛАБЕЛИ МЕДЛЕННЕЕ" x={1060} y={900} at={194} size={52} />
    </>}>
      <Footage src="fb/c6_hug.mp4" scale={[1.36, 1.38]} pan={[[0, 180], [-20, 180]]} vignette={0}>{/* editor pass: 1.3 left an 18 px black strip at the top */}
        <BrandBlur keys={[[0, 900, 810, 460, 190, 0], [60, 1205, 810, 460, 190, 0], [120, 835, 745, 460, 190, 0], [180, 1065, 735, 460, 190, 0], [241, 1070, 705, 460, 190, 0]]} blur={24} />
      </Footage>
    </FbGrade>
  );
};

// 6.07 «И ещё одно утешение: в среднем круг не пустеет@70–82. Как в голландском опросе@116–131: кто-то уходит@148–167, кто-то приходит@193–201.»
// Platform from above (people tiny) + the swap ring: one leaves, one arrives, the count stays.
const Circle: React.FC = () => (
  <FbGrade look="campus" id="g607" top={<>
    <LeftShade a={0.78} to={55} />
    <AbsoluteFill style={{ background: "radial-gradient(circle 330px at 1450px 560px, rgba(4,8,14,.8), rgba(4,8,14,.45) 75%, rgba(0,0,0,0) 100%)" }} />
    <SwapRing cx={1450} cy={560} r={230} n={8} nodeR={13} swaps={[{ i: 2, at: 160 }, { i: 5, at: 168 }, { i: 0, at: 196 }]} />
    <Caption text="КРУГ НЕ ПУСТЕЕТ" x={110} y={140} at={68} size={86} width={1000} />
    <Tag text="как в голландском опросе" x={110} y={320} at={114} size={44} dot={FB.ghost} />
    <Kicker text="КТО-ТО УХОДИТ" x={110} y={740} at={150} size={58} color={FB.broken} />
    <Kicker text="КТО-ТО ПРИХОДИТ" x={110} y={830} at={192} size={58} color={FB.made} />
  </>}>
    <Footage src="fb/c6_station.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </FbGrade>
);

// 6.08 «Вопрос только в том, кого вы хотите оставить@41–62. И кому … вы назовёте конкретный день@179–212.» — the SP1 network of the cold
// open: starts close on «ВЫ», one friend lit from inside, then zooms out to all 196; a calendar card with one day circled (no month/year).
const YOU = nearest(1400, 800);
const FRIEND = (() => { const p = SP1.pairs.find(([a, b]) => a === YOU || b === YOU)!; return p[0] === YOU ? p[1] : p[0]; })();
const ZOOM_EDGES: NetEdge[] = [...ALL_EDGES.map((e) => ((e.a === YOU && e.b === FRIEND) || (e.b === YOU && e.a === FRIEND)) ? { ...e, opacity: 0 } : e),
  { a: YOU, b: FRIEND, kind: "made", at: 40, draw: 12, width: 7 }];
const Zoom: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [56, 170], [0, 1], { ...clamp, easing: ease.inOut });
  const S0 = 2.4, S1 = 0.85, TX = 300 - 850 * S1, TY = 300 - 145 * S1;
  const s = S0 + (S1 - S0) * p;
  const Y = SP1.nodes[YOU];
  const sx = 960 + (Y.x * S1 + TX - 960) * p, sy = 560 + (Y.y * S1 + TY - 560) * p;
  const nodes = SP1.nodes.map((n, i) => i === YOU ? { ...n, r: 11, color: FB.you, label: "ВЫ", at: -40 } : i === FRIEND ? { ...n, r: 11, hot: f > 40 ? 1 : 0, color: f > 40 ? FB.warm : undefined, at: -40 } : { ...n, at: -40 });
  return (
    <FbGrade look="network" id="g608" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,14,.9) 0%, rgba(4,8,14,.75) 18%, rgba(0,0,0,0) 30%)" }} />
      <Kicker text="КОГО ВЫ ХОТИТЕ ОСТАВИТЬ?" x={110} y={100} at={38} size={58} />
      <Caption text="КОНКРЕТНЫЙ ДЕНЬ" x={110} y={180} at={176} size={76} width={1100} hl="КОНКРЕТНЫЙ" hlColor={FB.made} />
      <Calendar x={1310} y={330} at={170} circle={16} circleAt={196} w={530} />
    </>}>
      <NetBg glow={[45, 55]} />
      <AbsoluteFill style={{ transform: `translate(${sx - Y.x * s}px, ${sy - Y.y * s}px) scale(${s})`, transformOrigin: "0 0" }}>
        <NetGraph nodes={nodes} edges={ZOOM_EDGES} labelSize={24} />
      </AbsoluteFill>
    </FbGrade>
  );
};

// 6.09 «Напишите в комментариях одну цифру@9–60. Сколько галочек у вас вышло@83–124? От нуля до четырёх@143–175.» — friends far on a hill
// at sunset (other trim); big outline digits 0 1 2 3 4. Holds 0.8 s after the last word to the film's end.
const Digits: React.FC = () => (
  <FbGrade look="dusk" id="g609" top={<>
    <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(4,8,14,.75) 0%, rgba(4,8,14,.35) 32%, rgba(0,0,0,0) 48%)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,14,.55) 0%, rgba(0,0,0,0) 28%)" }} />
    <Kicker text="НАПИШИТЕ В КОММЕНТАРИЯХ ОДНУ ЦИФРУ" x={960} y={100} at={8} size={54} anchor="center" />
    <Caption text="СКОЛЬКО ГАЛОЧЕК?" x={960} y={180} at={82} size={88} width={1700} anchor="center" hl="ГАЛОЧЕК?" />
    {["0", "1", "2", "3", "4"].map((d, i) => <OutlineText key={d} text={d} size={230} x={560 + i * 200} y={850} width={200} start={140 + i * 8} dur={8} mode="fade" stroke={7} glow={1} />)}
  </>}>
    <Footage src="fb/c6_glade.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, -10]]} vignette={0} />
  </FbGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, ghosts: Ghosts, recip: Recip, weather: Weather, call: Call, invest: Invest, circle: Circle, zoom: Zoom, digits: Digits,
};
