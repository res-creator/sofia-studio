import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { FbGrade } from "../../../lib/fb/Grade";
import { FbChapterCard } from "../../../lib/fb/ChapterCard";
import { NetBg, NetGraph, NetEdge, NetNode, Track } from "../../../lib/fb/Network";
import { BigNumber, Caption, Counter, Kicker, Tag } from "../../../lib/fb/Type";
import { FB, clamp, ease } from "../../../lib/fb/theme";
import { NET196, MonthStrip, PairQuestion, Bars, Chip, Static, SideShade, PairGridA, ObserverGrid } from "../../../lib/fb/a/Bits";
import { Depth } from "../../../lib/fb/a/Depth";
import PLAZA from "../../../data/fb/c2_plaza_above.json";
import PLAZA_B from "../../../data/fb/c2_plaza_above_b.json";
import PATHS from "../../../data/fb/c2_paths_aerial.json";
import PATHS_B from "../../../data/fb/c2_paths_aerial_b.json";

// Shot-local frames = round(word_start × 30) − 3950 − shot.from (words.json).
const T_PLAZA = PLAZA as unknown as Track, T_PLAZA_B = PLAZA_B as unknown as Track, T_PATHS = PATHS as unknown as Track, T_PATHS_B = PATHS_B as unknown as Track;
const Darken: React.FC<{ a?: number }> = ({ a = 0.7 }) => <AbsoluteFill style={{ background: `rgba(18,40,78,${a})`, mixBlendMode: "multiply" }} />;
/** nearest-neighbour edges among tracked points (frame 0), only points inside the y-band. */
const nn = (t: Track, k: number, yMin: number, maxLen = 520) => {
  const p = t.pts[0], ok = p.map((q) => q[1] > yMin), out: [number, number][] = [], seen = new Set<string>();
  p.forEach((a, i) => { if (!ok[i]) return; p.map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1])] as [number, number]).filter(([j, d]) => j !== i && ok[j] && d < maxLen)
    .sort((u, v) => u[1] - v[1]).slice(0, k).forEach(([j]) => { const key = `${Math.min(i, j)}-${Math.max(i, j)}`; if (!seen.has(key)) { seen.add(key); out.push([Math.min(i, j), Math.max(i, j)]); } }); });
  return { pairs: out, ok };
};
const pinned = (t: Track, ok: boolean[], at = -10, r = 12): NetNode[] => t.pts[0].map((_, i) => ({ x: 0, y: 0, r, at, out: ok[i] ? undefined : -100 }));

// 2.01 card: the network world blurred.
const Card: React.FC = () => <FbChapterCard number="2" title="Ошибки, которые сбываются" size={88} bg={<><NetBg glow={[62, 50]} /><NetGraph nodes={NET196.nodes} edges={[]} /></>} />;

// 2.02 «Теперь главный опыт.» — students writing in a classroom (side view, in passing, never captioned as participants).
const Class: React.FC = () => (
  <FbGrade look="campus" id="g202" top={<>
    <SideShade side="bottom" k={0.7} />
    <Caption text="ГЛАВНЫЙ ОПЫТ" x={110} y={840} at={6} size={110} width={1500} />
  </>}>
    <Footage src="fb/c2_class.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </FbGrade>
);

// 2.03 «В ноябре сотня студентов получила задание не про себя, а про других.» — 100 observer nodes (eye rings) fill a grid; Counter 100;
// НЕ ПРО СЕБЯ, / А ПРО ДРУГИХ.
const Observers: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 140], [1, 1.05], clamp);
  return (
    <FbGrade look="network" id="g203" top={<>
      <Kicker text="НОЯБРЬ" x={110} y={110} at={2} size={56} color={FB.nodeGlow} />
      <Counter to={100} a={10} b={40} x={110} y={210} size={170} label="студентов-наблюдателей" labelSize={46} />
      <Caption text="НЕ ПРО СЕБЯ," x={110} y={610} at={74} size={80} width={800} />
      <Caption text="А ПРО ДРУГИХ" x={110} y={710} at={108} size={80} width={800} hl="ДРУГИХ" hlColor={FB.ghost} />
    </>}>
      <NetBg glow={[70, 50]} />
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "75% 50%" }}>
        <ObserverGrid x={1080} y={250} cell={66} at={-30} />
      </AbsoluteFill>
    </FbGrade>
  );
};

// 2.04 «Им показывали пары однокурсников и спрашивали: эти двое дружат?» — real: people walking in a park; our card «ДРУЗЬЯ?» ДА / НЕТ.
const Question: React.FC = () => (
  <FbGrade look="campus" id="g204" top={<>
    <SideShade side="right" k={0.55} />
    <PairQuestion x={1420} y={200} at={20} scale={0.95} />
    <Kicker text="ЭТИ ДВОЕ ДРУЖАТ?" x={110} y={110} at={112} size={64} color={FB.ghost} />
  </>}>
    <Footage src="fb/c2_walk_pair.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-40, 0]]} vignette={0} />
  </FbGrade>
);

// 2.05 «Ошибались примерно в каждой седьмой паре. Казалось бы, это просто шум,» — seven pair-cards in a row; on «седьмой» one turns into
// a cyan ghost guess (≈ 1 из 7, 13,6 % small); on «Казалось бы» the row dissolves into 2D static «ПРОСТО ШУМ?».
const Noise: React.FC = () => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [80, 100], [1, 0.25], clamp);
  return (
    <FbGrade look="network" id="g205" top={<>
      <BigNumber n="≈ 1 из 7" label="пар оценили неверно (13,6 %)" x={110} y={130} at={44} size={150} labelSize={44} labelWidth={900} color={C_GHOST} />
      <Caption text="ПРОСТО ШУМ?" x={960} y={830} at={98} size={110} width={1600} anchor="center" />
    </>}>
      <NetBg glow={[50, 60]} />
      <AbsoluteFill style={{ opacity: fade }}>
        <NetGraph nodes={Array.from({ length: 14 }, (_, i) => ({ x: 300 + Math.floor(i / 2) * 220 + (i % 2) * 120, y: 620 - (i % 2) * 70, r: 13, at: -10 }))}
          edges={Array.from({ length: 7 }, (_, j) => j === 4 ? { a: 2 * j, b: 2 * j + 1, kind: "ghost" as const, at: 44, width: 7 } : { a: 2 * j, b: 2 * j + 1, kind: "mutual" as const, at: -10, width: 6 })} />
      </AbsoluteFill>
      <Static at={82} />
    </FbGrade>
  );
};
const C_GHOST = FB.ghost;

// 2.06 «но учёные сверили ответы с тем, что случилось дальше.» — hands writing (real); a НОЯ → МАЙ strip: a mark at November, then May.
const Check: React.FC = () => (
  <FbGrade look="paper" id="g206" top={<>
    <SideShade side="top" k={0.8} />
    <Kicker text="СВЕРИЛИ" x={110} y={110} at={18} size={72} color={FB.nodeGlow} />
    <MonthStrip x={260} y={190} w={1400} at={4} months={["НОЯ", "ДЕК", "ЯНВ", "ФЕВ", "МАР", "АПР", "МАЙ"]} marks={[0, 6]} markAt={22} markStagger={60} hot={6} />
    <Caption text="ЧТО БЫЛО ДАЛЬШЕ?" x={960} y={860} at={80} size={92} width={1600} anchor="center" />
  </>}>
    <Footage src="fb/c2_writing.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 10]]} vignette={0} />
  </FbGrade>
);

// 2.07 «Если студент видел дружбу, которой ещё не было, эти двое потом становились друзьями почти в три раза чаще.» — network pinned on a
// real plaza (other clip than c0); on «видел» cyan ghosts appear, on «становились друзьями» they turn green; × 2,8.
const P1 = nn(T_PLAZA, 2, 330);
const G1: [number, number][] = (() => { const n = T_PLAZA.pts[0].length, ok = P1.ok, idx = Array.from({ length: n }, (_, i) => i).filter((i) => ok[i]); return [[idx[0], idx[idx.length - 1]], [idx[1], idx[Math.floor(idx.length / 2)]], [idx[2], idx[idx.length - 2]]] as [number, number][]; })();
const CameTrue: React.FC = () => {
  const nodes = pinned(T_PLAZA, P1.ok);
  const edges: NetEdge[] = [
    ...P1.pairs.map(([a, b], i) => ({ a, b, kind: "mutual" as const, at: (i * 3) % 20 - 8, width: 4 })),
    ...G1.map(([a, b], i) => ({ a, b, kind: "ghost" as const, at: 24 + i * 6, draw: 12, solidAt: 112 + i * 8, width: 7 })),
  ];
  return (
    <FbGrade look="network" id="g207" top={<>
      <SideShade side="left" k={0.82} />
      <Kicker text="«УВИДЕЛ» ДРУЖБУ" x={110} y={130} at={24} size={60} color={FB.ghost} />
      <BigNumber n="× 2,8" label="почти в три раза чаще становились друзьями" x={110} y={520} at={160} size={190} labelSize={44} labelWidth={720} />
    </>}>
      <Footage src="fb/c2_plaza_above.mp4" scale={[1.0, 1.0]} vignette={0}>
        <Darken />
        <NetGraph nodes={nodes} edges={edges} track={T_PLAZA} nodeTrack={nodes.map((_, i) => i)} />
      </Footage>
    </FbGrade>
  );
};

// 2.08 «Примерно семь пар из ста против двух с небольшим. Девяносто три такие ошибки из ста так и остались ошибками.» — two grids:
// «увидели» (7 turn green) vs «верно сказали НЕТ» (2 turn green); on «93» the right grid leaves and the 93 un-lit ghosts go grey.
const Grids: React.FC = () => {
  const f = useCurrentFrame();
  const right = interpolate(f, [100, 112], [1, 0], clamp);
  const slide = interpolate(f, [100, 124], [0, 420], { ...clamp, easing: ease.inOut });
  return (
    <FbGrade look="network" id="g208" top={<>
      <div style={{ opacity: interpolate(f, [100, 108], [1, 0], clamp) }}>
        <BigNumber n="≈ 7 из 100" label="«увидели» дружбу" x={150} y={110} at={2} size={110} labelSize={42} labelWidth={700} />
        <BigNumber n="≈ 2 из 100" label="верно сказали «нет»" x={1070} y={110} at={58} size={110} labelSize={42} labelWidth={700} />
      </div>
      <Caption text="93 ИЗ 100 ОСТАЛИСЬ ОШИБКАМИ" x={960} y={110} at={108} size={80} width={1700} anchor="center" hl="ОШИБКАМИ" hlColor={FB.ghost} />
    </>}>
      <NetBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `translateX(${slide}px)` }}>
        <PairGridA x={190} y={420} cell={62} at={-30} lit={7} litAt={4} litStagger={5} seed={11} greyAt={114} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: right }}>
        <PairGridA x={1110} y={420} cell={62} at={-30} lit={2} litAt={60} litStagger={8} seed={21} />
      </AbsoluteFill>
    </FbGrade>
  );
};

// 2.09 «Представьте наблюдателя у окна общежития.» — backlit silhouettes at a big window (other trim of the c1 window clip).
const Observer: React.FC = () => (
  <FbGrade look="window" id="g209" top={<Caption text="НАБЛЮДАТЕЛЬ У ОКНА" x={960} y={110} at={14} size={96} width={1700} anchor="center" hl="У ОКНА" hlColor={FB.ghost} />}>
    <Footage src="fb/c2_window.mp4" scale={[1.12, 1.18]} pan={[[0, 0], [30, 0]]} vignette={0} filter="brightness(0.95)" />
  </FbGrade>
);

// 2.10 SP4 «Он видит, кто с кем идёт на обед, и дорисовывает остальное.» — 2.5D photo straight down on people walking (tops of heads);
// the group walking together gets warm mutual threads («кто с кем»), then cyan ghosts are drawn to the others («дорисовывает»).
const CY: NetNode[] = [[470, 330], [670, 400], [850, 470], [1200, 612], [1150, 150], [110, 750], [230, 1000]].map(([x, y], i) => ({ x, y, r: i === 3 ? 22 : 14, at: 2 + i * 2 }));
const Courtyard: React.FC = () => (
  <FbGrade look="network" id="g210" top={<>
    <Kicker text="КТО С КЕМ ИДЁТ" x={1810} y={130} at={30} size={60} anchor="right" />
    <Caption text="ДОРИСОВЫВАЕТ ОСТАЛЬНОЕ" x={1810} y={820} at={82} size={84} width={900} anchor="right" hl="ДОРИСОВЫВАЕТ" hlColor={FB.ghost} />
  </>}>
    <Depth src="img/fb/c2_courtyard.jpg" depth="img/fb/c2_courtyard_depth.png" amount={0.25} push={0.2} slide={0.04}>
      <NetGraph nodes={CY} edges={[
        { a: 0, b: 1, kind: "mutual", at: 30, width: 6 }, { a: 1, b: 2, kind: "mutual", at: 36, width: 6 },
        { a: 2, b: 3, kind: "ghost", at: 84, width: 7 }, { a: 0, b: 4, kind: "ghost", at: 90, width: 7 }, { a: 0, b: 5, kind: "ghost", at: 96, width: 7 }, { a: 5, b: 6, kind: "ghost", at: 102, width: 7 },
      ]} />
    </Depth>
  </FbGrade>
);

// 2.11 SP5 «У лучших десяти процентов участников такие «ошибки» сбывались примерно в четырнадцать раз чаще обычного.» — the 100 observers
// again; the best 10 glow amber; ≈ × 14.
const Best: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 211], [1.0, 1.06], clamp);
  return (
    <FbGrade look="network" id="g211" top={<>
      <Kicker text="ЛУЧШИЕ 10 %" x={110} y={130} at={6} size={80} color={FB.you} />
      <BigNumber n="≈ × 14" label="чаще сбывались их «ошибки»" x={110} y={420} at={140} size={200} labelSize={46} labelWidth={760} />
    </>}>
      <NetBg glow={[70, 50]} />
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "75% 50%" }}>
        <ObserverGrid x={1080} y={250} cell={66} at={-60} top={10} topAt={10} />
      </AbsoluteFill>
    </FbGrade>
  );
};

// 2.12 «Подружились больше трети пар, которые они «увидели». Правда, и у них почти две трети догадок не сбылись.» — on a real plaza
// (other trim), nine cyan ghosts; on «трети» four turn green (> 1/3); on «две трети» the five others fade out.
const P2 = nn(T_PLAZA_B, 1, 300);
const G2: [number, number][] = (() => { const idx = T_PLAZA_B.pts[0].map((p, i) => [i, p] as [number, [number, number]]).filter(([, p]) => p[1] > 300).map(([i]) => i); const out: [number, number][] = [];
  for (let k = 0; k < 9 && k + 3 < idx.length; k++) out.push([idx[k], idx[(k * 5 + 3) % idx.length]]); return out.filter(([a, b]) => a !== b); })();
const BestTrue: React.FC = () => {
  const nodes = pinned(T_PLAZA_B, P2.ok);
  const edges: NetEdge[] = [
    ...P2.pairs.map(([a, b], i) => ({ a, b, kind: "mutual" as const, at: -10, width: 3, opacity: 0.6 })),
    ...G2.map(([a, b], i) => i < 4 ? { a, b, kind: "ghost" as const, at: -6 + i * 2, solidAt: 32 + i * 6, width: 7 } : { a, b, kind: "ghost" as const, at: -6 + i * 2, width: 7, out: 158 + (i - 4) * 4 }),
  ];
  return (
    <FbGrade look="network" id="g212" top={<>
      <SideShade side="left" k={0.82} />
      <BigNumber n="> 1/3" label="«увиденных» пар подружились" x={110} y={140} at={30} size={160} labelSize={44} labelWidth={700} color={FB.made} />
      <BigNumber n="≈ 2/3" label="догадок не сбылись" x={110} y={560} at={154} size={160} labelSize={44} labelWidth={700} color={FB.ghost} />
    </>}>
      <Footage src="fb/c2_plaza_above_b.mp4" scale={[1.0, 1.04]} vignette={0}>
        <Darken />
        <NetGraph nodes={nodes} edges={edges} track={T_PLAZA_B} nodeTrack={nodes.map((_, i) => i)} />
      </Footage>
    </FbGrade>
  );
};

// 2.13 SP6 «Почему так? Компьютерная модель подсказывает объяснения. Такие люди, похоже, учитывают не только прямые связи, но и окольные,
// через друга друга и общую компанию.» — aerial park footpaths (real, tracked): the paths light up as threads; the footage sinks into the
// ink network world; «прямые» pulse, an окольный route lights cyan via a friend-of-a-friend node; a «company» ring.
const PA = { A: 34, B: 2, C: 8, chain: [[1, 34], [34, 18], [18, 21], [21, 8], [8, 23], [23, 15], [3, 2], [2, 13], [13, 15]] as [number, number][], comp: [16, 17, 20] };
const Paths: React.FC = () => {
  const f = useCurrentFrame();
  const sink = interpolate(f, [110, 200], [0.35, 0.82], clamp);
  const used = new Set([PA.A, PA.B, PA.C, ...PA.chain.flat(), ...PA.comp]);
  const nodes: NetNode[] = T_PATHS.pts[0].map((_, i) => ({ x: 0, y: 0, r: i === PA.A || i === PA.B ? 18 : 11, at: used.has(i) ? 50 + (i % 9) * 3 : -100, out: used.has(i) ? undefined : -100,
    color: i === PA.A || i === PA.B ? FB.nodeGlow : undefined, label: i === PA.C && f > 262 ? "ДРУГ ДРУГА" : undefined }));
  const pulse = interpolate(f, [192, 200, 230], [0, 1, 0.3], clamp);
  const edges: NetEdge[] = [
    ...PA.chain.map(([a, b], i) => ({ a, b, kind: "mutual" as const, at: 60 + i * 6, width: 4 + 4 * pulse, draw: 14 })),
    { a: PA.A, b: PA.C, kind: "ghost", at: 234, draw: 14, width: 8 }, { a: PA.C, b: PA.B, kind: "ghost", at: 244, draw: 14, width: 8 },
    ...PA.comp.map((c, i) => ({ a: PA.A, b: c, kind: "ghost" as const, at: 288 + i * 4, width: 6 })), ...PA.comp.map((c, i) => ({ a: c, b: PA.B, kind: "ghost" as const, at: 296 + i * 4, width: 6 })),
  ];
  return (
    <FbGrade look="network" id="g213" top={<>
      <OutlineText text="ПОЧЕМУ ТАК?" size={150} x={960} y={150} width={1700} start={4} dur={10} stroke={6} glow={1} />
      <Tag text="КОМПЬЮТЕРНАЯ МОДЕЛЬ" x={110} y={300} at={40} size={44} dot={FB.ghost} />
      <Kicker text="ПРЯМЫЕ" x={110} y={860} at={190} size={64} color={FB.mutual} />
      <Kicker text="+ ОКОЛЬНЫЕ" x={480} y={860} at={234} size={64} color={FB.ghost} />
      <Tag text="ОБЩАЯ КОМПАНИЯ" x={1810} y={860} at={290} size={44} anchor="right" dot={FB.ghost} />
    </>}>
      <Footage src="fb/c2_paths_aerial.mp4" scale={[1.0, 1.0]} vignette={0}>
        <AbsoluteFill style={{ background: `rgba(14,30,60,${sink})`, mixBlendMode: "multiply" }} />
        <NetGraph nodes={nodes} edges={edges} track={T_PATHS} nodeTrack={nodes.map((_, i) => i)} labelSize={44} />
      </Footage>
    </FbGrade>
  );
};

// 2.14 «Если двоих уже связывает много дорожек, скоро может появиться и прямая.» — graph: A and B with five friend-of-friend detours that
// light one by one; then the direct ghost appears and turns green on «прямая».
const DN: NetNode[] = [{ x: 620, y: 560, r: 22, color: FB.nodeGlow, at: -10 }, { x: 1300, y: 560, r: 22, color: FB.nodeGlow, at: -10 },
  ...[[960, 260], [900, 390], [1010, 760], [880, 880], [1080, 440]].map(([x, y]) => ({ x, y, r: 12, at: -10 }))];
const Direct: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 153], [1.0, 1.06], clamp);
  const edges: NetEdge[] = [
    ...[2, 3, 4, 5, 6].flatMap((c, i) => [{ a: 0, b: c, kind: "mutual" as const, at: 6 + i * 9, width: 5 }, { a: c, b: 1, kind: "mutual" as const, at: 10 + i * 9, width: 5 }]),
    { a: 0, b: 1, kind: "ghost", at: 86, draw: 16, solidAt: 122, width: 10 },
  ];
  return (
    <FbGrade look="network" id="g214" top={<>
      <Kicker text="МНОГО ДОРОЖЕК" x={110} y={110} at={50} size={64} color={FB.mutual} />
      <Caption text="ПОЯВИТСЯ И ПРЯМАЯ" x={960} y={900} at={120} size={88} width={1700} anchor="center" hl="ПРЯМАЯ" hlColor={FB.made} />
    </>}>
      <NetBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${s})` }}><NetGraph nodes={DN} edges={edges} /></AbsoluteFill>
    </FbGrade>
  );
};

// 2.15 «С распадом сигнал слабее.» — a crowd at dusk (real); coral dashed threads flicker between far walkers.
const Weaker: React.FC = () => {
  const f = useCurrentFrame();
  const W: NetNode[] = [[330, 560], [620, 600], [900, 570], [1180, 610], [1480, 580]].map(([x, y]) => ({ x, y, r: 11, at: -10 }));
  return (
    <FbGrade look="dusk" id="g215" top={<Caption text="С РАСПАДОМ СИГНАЛ СЛАБЕЕ" x={960} y={860} at={4} size={84} width={1700} anchor="center" hl="СЛАБЕЕ" hlColor={FB.broken} />}>
      <Footage src="fb/c2_dusk_stroll.mp4" scale={[1.06, 1.12]} vignette={0} />
      <NetGraph nodes={W} edges={[]} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2, 3].map((i) => <line key={i} x1={W[i].x} y1={W[i].y} x2={W[i + 1].x} y2={W[i + 1].y} stroke={FB.broken} strokeWidth={6} strokeLinecap="round" strokeDasharray="22 10"
          opacity={0.2 + 0.8 * Math.max(0, Math.sin(f * 0.3 + i * 1.9))} />)}
      </svg>
    </FbGrade>
  );
};

// 2.16 SP7 «Дружбы, которых со стороны не замечали, к маю распадались в тридцати одном случае из ста, а замеченные в двадцати пяти.»
const BarsShot: React.FC = () => (
  <FbGrade look="network" id="g216" top={<>
    <Kicker text="РАСПАЛИСЬ К МАЮ" x={110} y={110} at={4} size={64} color={FB.broken} />
    <Bars x={640} base={820} at={0} ats={[100, 190]} vals={[31, 25]} labels={["не замечали", "заметили"]} cols={[FB.broken, "#C96A62"]} scale={14} />
  </>}>
    <NetBg glow={[50, 60]} />
  </FbGrade>
);

// 2.17 «А когда учёные учли, насколько двое похожи друг на друга, по полу, происхождению и этажу общежития,» — the dorm corridor
// (slowed, mirrored, other trim); three chips land on «полу», «происхождению», «этажу».
const Similar: React.FC = () => (
  <FbGrade look="campus" id="g217" top={<>
    <SideShade side="left" k={0.75} />
    <Caption text="НАСКОЛЬКО ДВОЕ ПОХОЖИ" x={110} y={130} at={34} size={80} width={1300} hl="ПОХОЖИ" />
    <Chip x={110} y={420} at={129} text="ПОЛ" icon="pol" />
    <Chip x={110} y={580} at={146} text="ПРОИСХОЖДЕНИЕ" icon="origin" />
    <Chip x={110} y={740} at={175} text="ЭТАЖ ОБЩЕЖИТИЯ" icon="floor" />
  </>}>
    <AbsoluteFill style={{ transform: "scaleX(-1)" }}><Footage src="fb/c2_hallway.mp4" scale={[1.2, 1.3]} vignette={0} filter="brightness(1.3)" /></AbsoluteFill>
  </FbGrade>
);

// 2.18 «разница перестала быть надёжной.» — the bars return; an «≈» stamp lands on them, they go grey; РАЗНИЦА НЕНАДЁЖНА.
const Stamp: React.FC = () => (
  <FbGrade look="network" id="g218" top={<>
    <Bars x={640} base={820} at={-60} vals={[31, 25]} labels={["не замечали", "заметили"]} cols={[FB.broken, "#C96A62"]} scale={14} stampAt={4} grey={14} />
    <Caption text="РАЗНИЦА НЕНАДЁЖНА" x={960} y={110} at={30} size={88} width={1700} anchor="center" hl="НЕНАДЁЖНА" />
  </>}>
    <NetBg glow={[50, 60]} />
  </FbGrade>
);

// 2.19 «И объяснение с окольными дорожками для распада не сработало.» — the park paths again (other clip): the path-threads appear and go grey.
const PB = [[11, 14], [14, 19], [19, 22], [22, 21], [21, 31], [31, 23], [23, 12], [12, 16], [4, 1], [1, 24], [12, 4]] as [number, number][];
const PathsGrey: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [72, 90], [0, 1], clamp);
  const used = new Set(PB.flat());
  const nodes: NetNode[] = T_PATHS_B.pts[0].map((_, i) => ({ x: 0, y: 0, r: 11, at: used.has(i) ? -10 : -100, out: used.has(i) ? undefined : -100 }));
  return (
    <FbGrade look="network" id="g219" top={<>
      <Kicker text="ОКОЛЬНЫЕ ДОРОЖКИ" x={110} y={110} at={4} size={64} color={FB.ghost} />
      <Caption text="ДЛЯ РАСПАДА — НЕ СРАБОТАЛО" x={960} y={880} at={70} size={84} width={1700} anchor="center" hl="НЕ СРАБОТАЛО" hlColor={FB.broken} />
    </>}>
      <Footage src="fb/c2_paths_aerial_b.mp4" scale={[1.0, 1.0]} vignette={0}>
        <AbsoluteFill style={{ background: "rgba(14,30,60,.55)", mixBlendMode: "multiply" }} />
        <AbsoluteFill style={{ filter: `saturate(${1 - g}) brightness(${1 - 0.45 * g})` }}>
          <NetGraph nodes={nodes} edges={PB.map(([a, b], i) => ({ a, b, kind: "ghost" as const, at: -10 + i * 2, width: 7 }))} track={T_PATHS_B} nodeTrack={nodes.map((_, i) => i)} />
        </AbsoluteFill>
      </Footage>
    </FbGrade>
  );
};

// 2.20 «Тем, кто уже был в центре сети и хорошо предсказывал, это помогало закрепиться там ещё сильнее.» — SP1 network; a central node
// grows hot; on «закрепиться» new green threads pull towards it from all three dorms.
const CENTER = NET196.nodes.map((n, i) => [i, Math.hypot(n.x - 1090, n.y - 440)] as [number, number]).sort((a, b) => a[1] - b[1])[0][0];
const PULL = NET196.nodes.map((n, i) => [i, Math.hypot(n.x - NET196.nodes[CENTER].x, n.y - NET196.nodes[CENTER].y)] as [number, number]).filter(([, d]) => d > 150 && d < 520).filter((_, j) => j % 7 === 0).slice(0, 12).map(([i]) => i);
const Center: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 198], [1.0, 1.12], { ...clamp, easing: ease.inOut });
  const nodes = NET196.nodes.map((n, i) => i === CENTER ? { ...n, r: interpolate(f, [34, 60, 175, 195], [10, 22, 22, 30], clamp), hot: f > 34 ? 1 : 0, color: FB.you, at: -20 } : { ...n, at: -20 });
  const edges: NetEdge[] = [
    ...NET196.pairs.map(([a, b]) => ({ a, b, kind: "mutual" as const, at: -20, width: 2.5, dim: true })),
    ...PULL.map((p, i) => ({ a: CENTER, b: p, kind: "made" as const, at: 132 + i * 4, width: 4, draw: 12 })),
  ];
  return (
    <FbGrade look="network" id="g220" top={<>
      <Kicker text="В ЦЕНТРЕ СЕТИ" x={110} y={110} at={34} size={64} color={FB.you} />
      <Caption text="ЗАКРЕПЛЯЛИСЬ ЕЩЁ СИЛЬНЕЕ" x={110} y={860} at={132} size={80} width={1300} hl="СИЛЬНЕЕ" hlColor={FB.made} />
    </>}>
      <NetBg glow={[57, 42]} />
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: `${(NET196.nodes[CENTER].x / 1920) * 100}% ${(NET196.nodes[CENTER].y / 1080) * 100}%` }}>
        <NetGraph nodes={nodes} edges={edges} />
      </AbsoluteFill>
    </FbGrade>
  );
};

// 2.21 «Почему, неизвестно, это лишь связь.» — feet on a busy pavement (real); Tag СВЯЗЬ, НЕ ПРИЧИНА.
const Link: React.FC = () => (
  <FbGrade look="campus" id="g221" top={<>
    <SideShade side="top" k={0.75} />
    <Kicker text="ПОЧЕМУ — НЕИЗВЕСТНО" x={110} y={110} at={4} size={60} />
    <Caption text="СВЯЗЬ, НЕ ПРИЧИНА" x={110} y={210} at={56} size={100} width={1500} hl="НЕ ПРИЧИНА" hlColor={FB.broken} />
  </>}>
    <Footage src="fb/c2_feet.mp4" scale={[1.06, 1.12]} vignette={0} />
  </FbGrade>
);

// 2.22 «Итак, про чужие пары они иногда угадывали.» — the dusk crowd (other trim); a cyan ghost over two walkers turns green.
const Others: React.FC = () => (
  <FbGrade look="dusk" id="g222" top={<Caption text="ПРО ЧУЖИЕ ПАРЫ — ИНОГДА УГАДЫВАЛИ" x={960} y={860} at={56} size={76} width={1700} anchor="center" hl="ИНОГДА" hlColor={FB.made} />}>
    <Footage src="fb/c2_dusk_stroll_b.mp4" scale={[1.06, 1.12]} vignette={0} />
    <NetGraph nodes={[{ x: 560, y: 540, r: 12, at: -10 }, { x: 1020, y: 560, r: 12, at: -10 }, { x: 1380, y: 530, r: 12, at: -10 }]}
      edges={[{ a: 0, b: 1, kind: "ghost", at: 4, width: 8, solidAt: 64 }, { a: 1, b: 2, kind: "ghost", at: 10, width: 8 }]} />
  </FbGrade>
);

// 2.23 «А про себя?» — SP1 network; the camera turns and pushes to ONE node at the edge: «ВЫ» (amber) → flash into chapter 3.
const YOU = { x: 1730, y: 960 };
const YouShot: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 70], [0, 1], { ...clamp, easing: ease.inOut });
  const s = 1 + 1.3 * p, tx = (960 - YOU.x) * p, ty = (560 - YOU.y) * p;
  const near = NET196.nodes.map((n, i) => [i, Math.hypot(n.x - YOU.x, n.y - YOU.y)] as [number, number]).sort((a, b) => a[1] - b[1]).slice(0, 3).map(([i]) => i);
  const nodes: NetNode[] = [...NET196.nodes.map((n) => ({ ...n, at: -20 })), { x: YOU.x, y: YOU.y, r: 16, color: FB.you, label: "ВЫ", at: -20, hot: 1 }];
  const yi = nodes.length - 1;
  return (
    <FbGrade look="network" id="g223" top={<OutlineText text="А ПРО СЕБЯ?" size={170} x={960} y={160} width={1700} start={6} dur={10} stroke={7} glow={1} />}>
      <NetBg glow={[60, 60]} />
      <AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: `${(YOU.x / 1920) * 100}% ${(YOU.y / 1080) * 100}%` }}>
        <NetGraph nodes={nodes} labelSize={40} edges={[
          ...NET196.pairs.map(([a, b]) => ({ a, b, kind: "mutual" as const, at: -20, width: 2.5, dim: true })),
          ...near.map((n, i) => ({ a: yi, b: n, kind: "mutual" as const, at: -20, width: 3, opacity: 0.5 + 0.5 * Math.abs(Math.sin(f * 0.25 + i)) })),
        ]} />
      </AbsoluteFill>
    </FbGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, class: Class, observers: Observers, question: Question, noise: Noise, check: Check, cameTrue: CameTrue, grids: Grids, observer: Observer,
  courtyard: Courtyard, best: Best, bestTrue: BestTrue, paths: Paths, direct: Direct, weaker: Weaker, bars: BarsShot, similar: Similar, stamp: Stamp,
  pathsGrey: PathsGrey, center: Center, link: Link, others: Others, you: YouShot,
};
