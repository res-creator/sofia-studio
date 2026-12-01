import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { FbGrade } from "../../../lib/fb/Grade";
import { FbChapterCard } from "../../../lib/fb/ChapterCard";
import { NetBg, NetGraph, NetEdge, NetNode } from "../../../lib/fb/Network";
import { CitationCard } from "../../../lib/fb/Cards";
import { BigNumber, Caption, Kicker, Strike, Tag } from "../../../lib/fb/Type";
import { FB, FONT, clamp, ease, rng } from "../../../lib/fb/theme";
import { NET196, FortuneCard, SideShade } from "../../../lib/fb/a/Bits";
import { Depth } from "../../../lib/fb/a/Depth";

// Shot-local frames = round(word_start × 30) − 7372 − shot.from (words.json).

const Card: React.FC = () => <FbChapterCard number="3" title="Чего исследование не говорит" size={86} bg={<Footage src="fb/c3_rain_card.mp4" scale={[1.05, 1.08]} vignette={0} />} />;

// 3.02 «В этом опыте никто не судил о своей дружбе,» — hands writing (other trim of the c2 clip); О СВОЕЙ — НИКТО.
const NotOwn: React.FC = () => (
  <FbGrade look="paper" id="g302" top={<>
    <SideShade side="top" k={0.8} />
    <Kicker text="В ЭТОМ ОПЫТЕ" x={110} y={110} at={2} size={56} color={FB.nodeGlow} />
    <Caption text="О СВОЕЙ ДРУЖБЕ НЕ СУДИЛИ" x={110} y={200} at={40} size={84} width={1500} hl="СВОЕЙ" />
  </>}>
    <Footage src="fb/c3_writing.mp4" scale={[1.12, 1.18]} pan={[[0, 0], [30, 0]]} vignette={0} />
  </FbGrade>
);

// 3.03 «но есть другой опыт, американских и израильских учёных, 2016 года.» — a hand takes a book off a shelf (real); our citation card.
const Study: React.FC = () => (
  <FbGrade look="campus" id="g303" top={<>
    <Tag text="ДРУГОЙ ОПЫТ" x={110} y={150} at={14} size={46} dot={FB.oneway} />
    <CitationCard x={960} y={200} at={34} big="США и Израиль, 2016" lines={["PLOS ONE", "84 студента одного курса"]} w={820} />
  </>}>
    <Footage src="fb/c3_shelf.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </FbGrade>
);

// 3.04 SP3 «Студенты почти всегда, в девяноста четырёх случаях из ста, были уверены, что друг тоже считает их другом, а взаимной
// оказалась примерно половина дружб.» — 100 small pairs: 94 amber one-way arrows light («уверены»), then ≈ half get the return
// arrow (mutual) and the rest stay one-way and dim. Two numbers max: 94 % → ≈ 53 %.
const GX = 905, GY = 140, CW = 96, CH = 86, GAP = 62;   // editor pass (Dec 1 2026): bigger grid, thicker arrows (read at 1080p / phone)
const ORDER = (() => { const R = rng(94); return Array.from({ length: 100 }, (_, i) => i).map((i) => [i, R()] as [number, number]).sort((a, b) => a[1] - b[1]).map((a) => a[0]); })();
const LIT = new Set(ORDER.slice(0, 94)), BACK = new Set(ORDER.slice(0, 53));
const Arrows: React.FC = () => {
  const f = useCurrentFrame();
  const SWAP = 226;
  const nodes: NetNode[] = Array.from({ length: 100 }, (_, i) => [{ x: GX + (i % 10) * CW, y: GY + Math.floor(i / 10) * CH, r: 9, at: -20 }, { x: GX + (i % 10) * CW + GAP, y: GY + Math.floor(i / 10) * CH, r: 9, at: -20 }]).flat();
  const edges: NetEdge[] = Array.from({ length: 100 }, (_, i) => {
    if (!LIT.has(i)) return { a: 2 * i, b: 2 * i + 1, kind: "ghost" as const, at: -20, width: 4, opacity: 0.4 };
    const at = 4 + (ORDER.indexOf(i) % 47) * 1.4;   // arrows light from the first frames (was 50: ~2 s of bare dots)
    if (f >= SWAP && BACK.has(i)) return { a: 2 * i, b: 2 * i + 1, kind: "both" as const, at: SWAP - 20 + (ORDER.indexOf(i) % 30) * 1.2, draw: 1, width: 5 };
    return { a: 2 * i, b: 2 * i + 1, kind: "oneway" as const, at, draw: 8, width: 5, opacity: f >= SWAP + 30 ? 0.45 : 1 };
  });
  const s = interpolate(f, [0, 312], [1, 1.04], clamp);
  return (
    <FbGrade look="network" id="g304" top={<>
      <BigNumber n="94 %" label="были уверены: друг считает их другом" x={110} y={150} at={54} size={180} labelSize={44} labelWidth={720} color={FB.oneway} />
      <BigNumber n="≈ 53 %" label="дружб оказались взаимными" x={110} y={560} at={262} size={180} labelSize={44} labelWidth={720} color={FB.mutual} />
    </>}>
      <NetBg glow={[72, 50]} />
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "75% 50%" }}><NetGraph nodes={nodes} edges={edges} /></AbsoluteFill>
    </FbGrade>
  );
};

// 3.05 «Чужую дружбу видно со стороны.» — 2.5D: a group of friends walking on a beach at sunset, far away (silhouettes, no faces);
// warm nodes over the heads, mutual threads draw: from the outside the web is clear.
const GH: NetNode[] = [[596, 430], [736, 460], [950, 420], [1130, 450], [1208, 465], [1516, 475]].map(([x, y], i) => ({ x, y, r: 12, at: -10 }));
const Outside: React.FC = () => (
  <FbGrade look="dusk" id="g305" top={<Caption text="ЧУЖУЮ — ВИДНО СО СТОРОНЫ" x={960} y={110} at={2} size={84} width={1700} anchor="center" hl="СО СТОРОНЫ" />}>
    <Depth src="img/fb/c3_group.jpg" depth="img/fb/c3_group_depth.png" amount={0.28} push={0.16} slide={0.05}>
      <NetGraph nodes={GH} edges={[[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 2], [2, 4]].map(([a, b], i) => ({ a, b, kind: "mutual" as const, at: i * 4, width: 5 }))} />
    </Depth>
  </FbGrade>
);

// 3.06 «Свою видно только изнутри, а изнутри часто кажется, что всё нормально.» — rain on a window (new clip); the «ВЫ» node with
// threads that look fine but blur behind the drops; «ВСЁ НОРМАЛЬНО?» with a tiny question mark.
const Inside: React.FC = () => {
  const f = useCurrentFrame();
  const blur = interpolate(f, [60, 120], [0, 4], clamp);
  const yn: NetNode[] = [{ x: 960, y: 540, r: 18, label: "ВЫ", color: FB.you, at: -10 }, ...[[640, 400], [680, 740], [1280, 380], [1300, 720], [1500, 560]].map(([x, y]) => ({ x, y, r: 11, at: -10 }))];
  return (
    <FbGrade look="window" id="g306" top={<>
      <Caption text="СВОЮ — ТОЛЬКО ИЗНУТРИ" x={960} y={110} at={2} size={84} width={1700} anchor="center" hl="ИЗНУТРИ" hlColor={FB.ghost} />
      <Caption text="«ВСЁ НОРМАЛЬНО»" x={960} y={860} at={118} size={92} width={1700} anchor="center" />
      <div style={{ position: "absolute", left: 1400, top: 830, opacity: interpolate(f, [134, 142], [0, 1], clamp), fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: FB.you, textShadow: "0 4px 18px rgba(0,0,0,.8)" }}>?</div>
    </>}>
      <Footage src="fb/c3_rain.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-20, -10]]} vignette={0} filter="brightness(1.1)" />
      <AbsoluteFill style={{ filter: `blur(${blur}px)` }}>
        <NetGraph nodes={yn} labelSize={60} edges={[1, 2, 3, 4, 5].map((b, i) => ({ a: 0, b, kind: "mutual" as const, at: -10, width: 5 }))} />
      </AbsoluteFill>
    </FbGrade>
  );
};

// 3.07 «Напрямую, правда, никто не сравнивал, где мы ошибаемся сильнее, про себя или про других.» — a street from the kerb (real,
// people blurred far); НАПРЯМУЮ НЕ СРАВНИВАЛИ; ПРО СЕБЯ? / ПРО ДРУГИХ?
const NotCompared: React.FC = () => (
  <FbGrade look="campus" id="g307" top={<>
    <SideShade side="top" k={0.8} />
    <Tag text="НАПРЯМУЮ НЕ СРАВНИВАЛИ" x={110} y={120} at={6} size={52} dot={FB.oneway} />
    <Caption text="ПРО СЕБЯ?" x={110} y={760} at={128} size={92} width={800} hl="СЕБЯ?" />
    <Caption text="ПРО ДРУГИХ?" x={1810} y={760} at={150} size={92} width={900} anchor="right" hl="ДРУГИХ?" hlColor={FB.ghost} />
  </>}>
    <Footage src="fb/c3_commute.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </FbGrade>
);

// 3.08 SP8 «Второе: сильнее всего распад в работе Брауна был связан не с интуицией, а с простым числом. Сколько у двоих общих друзей.
// Чем их меньше, тем дружба хрупче.» — left: a pair inside triangles (3 common friends) stands firm; right: a pair on one thin thread with
// no common friends; on «хрупче» it shivers and thins.
const L0 = { x: 560, y: 560 }, R0 = { x: 1440, y: 560 };
const TN: NetNode[] = [
  { x: L0.x - 150, y: L0.y, r: 18, at: -10 }, { x: L0.x + 150, y: L0.y, r: 18, at: -10 },
  { x: L0.x, y: L0.y - 190, r: 12, at: -10 }, { x: L0.x - 10, y: L0.y + 200, r: 12, at: -10 }, { x: L0.x + 40, y: L0.y - 30, r: 12, at: -10 },
  { x: R0.x - 150, y: R0.y, r: 18, at: -10 }, { x: R0.x + 150, y: R0.y, r: 18, at: -10 },
  { x: R0.x - 260, y: R0.y - 200, r: 10, at: -10 }, { x: R0.x + 280, y: R0.y + 190, r: 10, at: -10 },
];
const Triangles: React.FC = () => {
  const f = useCurrentFrame();
  const shiver = f > 300 ? Math.sin(f * 1.7) * interpolate(f, [300, 330], [0, 6], clamp) : 0;
  const thin = interpolate(f, [300, 345], [6, 2], clamp);
  const hl = interpolate(f, [244, 256], [0, 1], clamp);
  const nodes = TN.map((n, i) => (i === 5 || i === 6) ? { ...n, y: n.y + (i === 5 ? shiver : -shiver) } : n);
  const edges: NetEdge[] = [
    { a: 0, b: 1, kind: "mutual", at: -10, width: 6 },
    ...[2, 3, 4].flatMap((c) => [{ a: 0, b: c, kind: "mutual" as const, at: -10, width: 3 + 2 * hl }, { a: 1, b: c, kind: "mutual" as const, at: -10, width: 3 + 2 * hl }]),
    { a: 5, b: 6, kind: "mutual", at: -10, width: thin, opacity: f > 300 ? 0.55 + 0.45 * Math.abs(Math.sin(f * 0.9)) : 1 },
    { a: 5, b: 7, kind: "mutual", at: -10, width: 3, dim: true }, { a: 6, b: 8, kind: "mutual", at: -10, width: 3, dim: true },
  ];
  return (
    <FbGrade look="network" id="g308" top={<>
      <Kicker text="ВТОРОЕ" x={110} y={100} at={2} size={56} color={FB.nodeGlow} />
      <Kicker text="ИНТУИЦИЯ" x={960} y={100} at={118} size={72} anchor="center" />
      <Strike x={730} y={146} w={460} at={132} thick={16} />
      <Caption text="ОБЩИЕ ДРУЗЬЯ" x={960} y={200} at={178} size={90} width={1600} anchor="center" hl="ОБЩИЕ" hlColor={FB.made} />
      <Tag text="3 ОБЩИХ ДРУГА" x={L0.x} y={860} at={242} size={46} anchor="center" dot={FB.made} />
      <Tag text="НИ ОДНОГО" x={R0.x} y={860} at={278} size={46} anchor="center" dot={FB.broken} />
      <Caption text="МЕНЬШЕ — ХРУПЧЕ" x={R0.x - 40} y={930} at={326} size={68} width={900} anchor="center" hl="ХРУПЧЕ" hlColor={FB.broken} />
    </>}>
      <NetBg glow={[50, 55]} />
      <NetGraph nodes={nodes} edges={edges} />
      {hl > 0 && <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: 0.18 * hl }}>
        {[2, 3, 4].map((c) => <polygon key={c} points={`${TN[0].x},${TN[0].y} ${TN[1].x},${TN[1].y} ${TN[c].x},${TN[c].y}`} fill={FB.made} />)}
      </svg>}
    </FbGrade>
  );
};

// 3.09 «Запомните это, пригодится.» — a pencil draws a box in a notebook (real) = the self-check box to come.
const Remember: React.FC = () => (
  <FbGrade look="paper" id="g309" top={<>
    <SideShade side="left" k={0.75} />
    <Caption text="ЗАПОМНИТЕ" x={110} y={300} at={2} size={110} width={1000} />
    <Tag text="ПРИГОДИТСЯ В САМОПРОВЕРКЕ" x={110} y={460} at={40} size={44} dot={FB.made} />
  </>}>
    <Footage src="fb/c3_pencil.mp4" scale={[1.06, 1.12]} vignette={0} />
  </FbGrade>
);

// 3.10 «Третье: ни эта работа, ни любой тест не скажут вам, кто именно уйдёт. Это вероятности в сети, а не гадание про конкретного
// человека.» — SP1 network seen from far; one node asks «?»; threads become a field of % (thickness = chance); a flat fortune card
// slides in and is struck.
const PCT = NET196.pairs.filter((_, i) => i % 9 === 0).slice(0, 14);
const Odds: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 304], [1.15, 0.92], { ...clamp, easing: ease.inOut });
  const q = interpolate(f, [126, 134], [0, 1], { ...clamp, easing: ease.back });
  const pc = interpolate(f, [182, 196], [0, 1], clamp);
  const QN = NET196.nodes[40];
  return (
    <FbGrade look="network" id="g310" top={<>
      <Kicker text="ТРЕТЬЕ" x={110} y={100} at={2} size={56} color={FB.nodeGlow} />
      <Caption text="КТО ИМЕННО УЙДЁТ?" x={110} y={190} at={124} size={80} width={900} hl="ИМЕННО" />
      <Caption text="ВЕРОЯТНОСТИ В СЕТИ" x={110} y={760} at={182} size={80} width={900} hl="ВЕРОЯТНОСТИ" hlColor={FB.ghost} />
      <FortuneCard x={1500} y={480} at={226} strikeAt={244} />
      <Kicker text="НЕ ГАДАНИЕ" x={1640} y={950} at={250} size={52} anchor="center" color={FB.broken} />
    </>}>
      <NetBg glow={[62, 50]} />
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "68% 52%" }}>
        <NetGraph nodes={NET196.nodes.map((n) => ({ ...n, at: -20 }))} edges={NET196.pairs.map(([a, b], i) => ({ a, b, kind: "mutual" as const, at: -20, width: 1.5 + 4 * pc * ((i * 37) % 10) / 10, opacity: 1 - 0.5 * pc * ((i * 53) % 10) / 10 }))} />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {PCT.map(([a, b], i) => { const A = NET196.nodes[a], B = NET196.nodes[b]; const o = interpolate(f, [186 + i * 2, 194 + i * 2], [0, 1], clamp);
            return <text key={i} x={(A.x + B.x) / 2} y={(A.y + B.y) / 2} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={44} fill={FB.ghost} opacity={o}
              style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,.8)", strokeWidth: 8 } as React.CSSProperties}>%</text>; })}
          <text x={QN.x} y={QN.y - 30} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={90 * q} fill={FB.you} style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,.8)", strokeWidth: 10 } as React.CSSProperties}>?</text>
        </svg>
      </AbsoluteFill>
    </FbGrade>
  );
};

// 3.11 «И да, это одна сеть американских первокурсников.» — a generic campus lawn (no name, no crest).
const Campus: React.FC = () => (
  <FbGrade look="campus" id="g311" top={<>
    <SideShade side="bottom" k={0.75} />
    <Kicker text="И ДА," x={110} y={110} at={2} size={60} />
    <Tag text="ОДНА СЕТЬ · ПЕРВОКУРСНИКИ США" x={110} y={860} at={36} size={52} dot={FB.nodeGlow} />
  </>}>
    <Footage src="fb/c3_campus.mp4" scale={[1.04, 1.1]} vignette={0} />
  </FbGrade>
);

// 3.12 «У взрослых с работой и детьми дружбы, скорее всего, меняются медленнее,» — adults walking in a park (from behind / far).
const Adults: React.FC = () => (
  <FbGrade look="campus" id="g312" top={<>
    <SideShade side="top" k={0.75} />
    <Kicker text="ВЗРОСЛЫЕ: РАБОТА, ДЕТИ" x={110} y={110} at={8} size={60} color={FB.nodeGlow} />
    <Caption text="СКОРЕЕ ВСЕГО, МЕДЛЕННЕЕ" x={110} y={210} at={108} size={80} width={1500} hl="МЕДЛЕННЕЕ" />
  </>}>
    <Footage src="fb/c3_adults_walk.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </FbGrade>
);

// 3.13 «и повторится ли этот результат у них, пока неизвестно.» — a stroller passing, camera at pavement level (far, blurred);
// ПОКА НЕИЗВЕСТНО → flash into chapter 4.
const Unknown: React.FC = () => (
  <FbGrade look="campus" id="g313" top={<>
    <SideShade side="bottom" k={0.7} />
    <OutlineText text="ПОВТОРИТСЯ?" size={150} x={960} y={170} width={1700} start={4} dur={10} stroke={6} glow={1} />
    <Caption text="ПОКА НЕИЗВЕСТНО" x={960} y={830} at={56} size={110} width={1700} anchor="center" hl="НЕИЗВЕСТНО" />
  </>}>
    <Footage src="fb/c3_stroller.mp4" scale={[1.06, 1.14]} vignette={0} />
  </FbGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, notOwn: NotOwn, study: Study, arrows: Arrows, outside: Outside, inside: Inside, notCompared: NotCompared, triangles: Triangles,
  remember: Remember, odds: Odds, campus: Campus, adults: Adults, unknown: Unknown,
};
