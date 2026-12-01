import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { OutlineText } from "../../../lib/OutlineText";
import { FbGrade } from "../../../lib/fb/Grade";
import { NetGraph, NetEdge, NetNode, Track } from "../../../lib/fb/Network";
import { CitationCard, SelfCheckCard } from "../../../lib/fb/Cards";
import { BigNumber, Caption, Kicker, Strike, Tag } from "../../../lib/fb/Type";
import { FB, FONT, clamp, ease } from "../../../lib/fb/theme";
import CROWD from "../../../data/fb/c0_crowd_above.json";
import CROWD_B from "../../../data/fb/c0_crowd_above_b.json";

const kf = (f: number, keys: [number, number, number][]): [number, number] =>
  [interpolate(f, keys.map((k) => k[0]), keys.map((k) => k[1]), clamp), interpolate(f, keys.map((k) => k[0]), keys.map((k) => k[2]), clamp)];

// 0.01 «Вы ошиблись. Решили, что двое знакомых дружат, а они пока едва здороваются.» — two students walk away from camera (backs only).
// A warm node sits on each head; on «дружат» a cyan GHOST thread runs between them + «ДРУЖАТ?»; on «едва здороваются» the thread
// flickers thin (it was only our guess).
export const Pair: React.FC = () => {
  const f = useCurrentFrame();
  const A = kf(f, [[0, 360, 300], [94, 390, 300], [186, 700, 330]]), B = kf(f, [[0, 1610, 300], [94, 1680, 300], [186, 1450, 320]]);
  const flick = f > 146 ? 0.55 + 0.45 * Math.abs(Math.sin(f * 0.9)) * interpolate(f, [146, 186], [1, 0.4], clamp) : 1;
  const nodes: NetNode[] = [{ x: A[0], y: A[1], r: 13, at: 8 }, { x: B[0], y: B[1], r: 13, at: 12 }];
  const edges: NetEdge[] = [{ a: 0, b: 1, kind: "ghost", at: 100, draw: 14, width: 7, opacity: flick }];
  return (
    <FbGrade look="campus" id="g01" top={<>
      {/* editor pass (Dec 1 2026): dark sky band + filled letters from frame 2, so the title reads on the bright sky in the first second */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,14,.78) 0%, rgba(4,8,14,.5) 22%, rgba(0,0,0,0) 40%)" }} />
      <OutlineText text="ВЫ ОШИБЛИСЬ" size={150} x={960} y={170} width={1700} start={2} dur={8} stroke={6} glow={1} fill="rgba(6,10,18,0.55)" shadow={0.9} />
      <Caption text="ЕДВА ЗДОРОВАЮТСЯ" x={960} y={850} at={144} size={84} width={1600} anchor="center" />
    </>}>
      <Footage src="fb/c0_campus_pair.mp4" scale={[1.0, 1.0]} vignette={0} />
      <NetGraph nodes={nodes} edges={edges} />
      <Kicker text="ДРУЖАТ?" x={(A[0] + B[0]) / 2} y={A[1] + 40} at={104} size={78} anchor="center" color={FB.ghost} />
    </FbGrade>
  );
};
// NB: «ВЫ ОШИБЛИСЬ» stays until the cut; «ДРУЖАТ?» sits under the thread (y≈340), the outline title above (y≈95–245): no overlap.

/** Darkened real crowd from above with the network pinned onto walkers (tools/fb/crowdtrack.py). Edges = nearest neighbours at frame 0. */
const nn = (t: Track, k: number, skip: Set<number>, maxLen = 650) => {
  const p = t.pts[0], out: [number, number][] = [], seen = new Set<string>();
  p.forEach((a, i) => p.map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1])] as [number, number]).filter(([j, d]) => j !== i && d < maxLen)
    .sort((u, v) => u[1] - v[1]).slice(0, k).forEach(([j]) => { const key = `${Math.min(i, j)}-${Math.max(i, j)}`; if (!seen.has(key) && !skip.has(i) && !skip.has(j)) { seen.add(key); out.push([Math.min(i, j), Math.max(i, j)]); } }));
  return out;
};
const T1 = CROWD as unknown as Track, T2 = CROWD_B as unknown as Track;
// b&w floor → deep blue-grey so warm threads read. NOT a CSS filter on <Footage> (that would also tint the graph inside it): a multiply layer.
const Darken: React.FC = () => <AbsoluteFill style={{ background: "rgba(18,40,78,0.78)", mixBlendMode: "multiply" }} />;

// 0.02 «Но в одном эксперименте такие ошибки потом сбывались почти в три раза чаще обычного.» — the network is pinned on a real crowd;
// on «ошибки» three cyan ghosts appear between people who are not connected; on «сбывались» they turn green; × 2,8 on «в три раза».
const P1 = nn(T1, 2, new Set());
const G1: [number, number][] = [[2, 12], [6, 11], [10, 13]];
export const CrowdNet: React.FC = () => {
  const nodes: NetNode[] = T1.pts[0].map((_, i) => ({ x: 0, y: 0, r: 13, at: -10 + i }));
  const edges: NetEdge[] = [
    ...P1.map(([a, b], i) => ({ a, b, kind: "mutual" as const, at: (i * 3) % 30 - 6, width: 4 })),
    ...G1.map(([a, b], i) => ({ a, b, kind: "ghost" as const, at: 46 + i * 5, draw: 10, solidAt: 80 + i * 6, width: 6 })),
  ];
  return (
    <FbGrade look="network" id="g02" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(4,8,14,.82) 0%, rgba(4,8,14,.55) 32%, rgba(0,0,0,0) 55%)" }} />
      <Kicker text="«ОШИБКИ»" x={110} y={130} at={46} size={64} color={FB.ghost} />
      <BigNumber n="× 2,8" label="почти в три раза чаще обычного" x={110} y={560} at={110} size={190} labelSize={46} labelWidth={760} />
    </>}>
      <Footage src="fb/c0_crowd_above.mp4" scale={[1.0, 1.0]} vignette={0}>
        <Darken />
        <NetGraph nodes={nodes} edges={edges} track={T1} nodeTrack={nodes.map((_, i) => i)} />
      </Footage>
    </FbGrade>
  );
};

// 0.04 «Чужую дружбу мы, похоже, иногда видим наперёд.» — someone leans at a window grille looking down (real); over the glass on the
// right, a small group of threads is drawn AHEAD as ghosts, then two of them turn solid.
const WN: NetNode[] = [[1290, 330], [1480, 260], [1640, 420], [1420, 520], [1600, 640], [1300, 700]].map(([x, y], i) => ({ x: x + 120, y, r: 14, at: i * 3 }));   // +120: off the face (editor pass)
export const Window: React.FC = () => (
  <FbGrade look="window" id="g04" top={<Caption text="ЧУЖУЮ — НАПЕРЁД" x={110} y={860} at={8} size={84} width={1200} hl="НАПЕРЁД" hlColor={FB.ghost} />}>
    <Footage src="fb/c0_window.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    {/* editor pass (Dec 1 2026): the threads were thin on the bright grille → dark glass patch behind them + thicker lines, bigger nodes */}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 430px 330px at 1585px 480px, rgba(4,8,14,.72), rgba(4,8,14,.45) 60%, rgba(0,0,0,0) 100%)" }} />
    <NetGraph nodes={WN.map((n) => ({ ...n, r: 18 }))} edges={[
      { a: 0, b: 1, kind: "mutual", at: 0, width: 10 }, { a: 2, b: 3, kind: "mutual", at: 4, width: 10 }, { a: 4, b: 5, kind: "mutual", at: 8, width: 10 },
      { a: 1, b: 2, kind: "ghost", at: 14, solidAt: 60, width: 13 }, { a: 3, b: 5, kind: "ghost", at: 22, solidAt: 74, width: 13 }, { a: 0, b: 3, kind: "ghost", at: 30, width: 13 },
    ]} />
  </FbGrade>
);

// 0.05 «А свою? Свою, судя по другим опытам, видим хуже, чем думаем.» — rain on a window over a grey city. «А СВОЮ?» in outline;
// then the viewer's own node «ВЫ» with four threads: they shiver and blur behind the rain (we can't see them clearly).
export const Rain: React.FC = () => {
  const f = useCurrentFrame();
  const blur = interpolate(f, [60, 110], [0, 5], clamp);
  const yn: NetNode[] = [{ x: 960, y: 560, r: 18, label: "ВЫ", color: FB.you, at: 50 }, ...[[640, 420], [700, 760], [1270, 400], [1290, 740]].map(([x, y], i) => ({ x, y, r: 11, at: 56 + i * 4 }))];
  const sh = (i: number) => 0.5 + 0.5 * Math.sin(f * 0.35 + i * 1.7);
  return (
    <FbGrade look="window" id="g05" top={<>
      <OutlineText text="А СВОЮ?" size={190} x={960} y={150} width={1700} start={2} dur={10} stroke={7} glow={1} />
      <Caption text="ВИДИМ ХУЖЕ, ЧЕМ ДУМАЕМ" x={960} y={880} at={100} size={80} width={1700} anchor="center" />
    </>}>
      <Footage src="fb/c0_rain_window.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [-20, -10]]} vignette={0} filter="brightness(1.05)" />
      <AbsoluteFill style={{ filter: `blur(${blur}px)` }}>
        <NetGraph nodes={yn} labelSize={64} edges={[1, 2, 3, 4].map((b, i) => ({ a: 0, b, kind: "mutual" as const, at: 58 + i * 4, width: 5, opacity: f > 70 ? 0.35 + 0.65 * sh(i) : 1 }))} />
      </AbsoluteFill>
    </FbGrade>
  );
};

// 0.06 «Это свежая работа учёных из американского университета Брауна, она вышла в конце ноября.» — an autumn alley (real, generic,
// not captioned as Brown's campus); our paper citation card slides in.
export const Study: React.FC = () => (
  <FbGrade look="campus" id="g06" top={<>
    <Tag text="СВЕЖАЯ РАБОТА" x={110} y={150} at={4} size={46} dot={FB.made} />
    <CitationCard x={980} y={190} at={60} big="Университет Брауна, США" lines={["Science Advances", "вышла 25 ноября 2026"]} w={820} />
  </>}>
    <Footage src="fb/c0_autumn_alley.mp4" scale={[1.04, 1.12]} pan={[[30, 0], [-30, 0]]} vignette={0} />
  </FbGrade>
);

// 0.08 «И предсказать распад, как мы увидим, оказалось гораздо труднее, чем появление новой.» — the crowd again (other trim, closer);
// green threads form cleanly; the coral ones flicker undecided (break? stay?) — the network that is hard to read.
const P2 = nn(T2, 2, new Set());
export const Harder: React.FC = () => {
  const f = useCurrentFrame();
  const nodes: NetNode[] = T2.pts[0].map((_, i) => ({ x: 0, y: 0, r: 13, at: -10 }));
  const edges: NetEdge[] = P2.map(([a, b], i) => {
    if (i % 3 === 0) return { a, b, kind: "mutual" as const, at: -10, width: 5, opacity: 0.3 + 0.7 * Math.max(0, -Math.sin(f * 0.21 + (i / 3) * 2.1)) };
    if (i % 3 === 1) return { a, b, kind: "ghost" as const, at: 4 + i * 2, solidAt: 70 + i * 3, width: 5 };
    return { a, b, kind: "mutual" as const, at: -10, width: 4 };
  });
  return (
    <FbGrade look="network" id="g08" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,14,.7) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(4,8,14,.75) 100%)" }} />
      <Kicker text="РАСПАД?" x={110} y={110} at={18} size={72} color={FB.broken} />
      <Kicker text="НОВАЯ ДРУЖБА" x={1810} y={110} at={60} size={60} color={FB.made} anchor="right" />
      <Caption text="ПРЕДСКАЗАТЬ ТРУДНЕЕ" x={960} y={880} at={60} size={84} width={1700} anchor="center" />
    </>}>
      <Footage src="fb/c0_crowd_above_b.mp4" scale={[1.14, 1.2]} pan={[[0, 0], [-30, -20]]} vignette={0}>
        <Darken />
        <NetGraph nodes={nodes} edges={edges} track={T2} nodeTrack={nodes.map((_, i) => i)} />
        <CoralFlicker pairs={P2.filter((_, i) => i % 3 === 0)} />
      </Footage>
    </FbGrade>
  );
};
/** Undecided threads: coral overlay that blinks in and out (the «may break» look). */
const CoralFlicker: React.FC<{ pairs: [number, number][] }> = ({ pairs }) => {
  const f = useCurrentFrame();
  const fr = Math.max(0, Math.min(T2.frames - 1, f));
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      {pairs.map(([a, b], i) => {
        const p = T2.pts[fr][a], q = T2.pts[fr][b]; const o = Math.max(0, Math.sin(f * 0.21 + i * 2.1));
        return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={FB.broken} strokeWidth={5} strokeLinecap="round" opacity={o} strokeDasharray="22 10" />;
      })}
    </svg>
  );
};

// 0.09 «А в конце будет простая самопроверка из четырёх вопросов. Не прогноз и не гадание, просто способ посмотреть на свою дружбу
// глазами этих исследований.» — a hand writes in a notebook (real); the paper self-check card lands with four empty boxes;
// ПРОГНОЗ and ГАДАНИЕ are struck out; «ГЛАЗАМИ ИССЛЕДОВАНИЙ».
export const Checklist: React.FC = () => (
  <FbGrade look="paper" id="g09" top={<>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,6,2,.7) 0%, rgba(10,6,2,.35) 40%, rgba(0,0,0,0) 55%)" }} />
    <SelfCheckCard x={960} y={150} at={48} w={860} items={["Вопрос 1", "Вопрос 2", "Вопрос 3", "Вопрос 4"]} rows={[84, 90, 96, 102]} sub="" />
    <Kicker text="ПРОГНОЗ" x={110} y={330} at={132} size={84} />
    <Strike x={100} y={378} w={430} at={142} thick={20} />
    <Kicker text="ГАДАНИЕ" x={110} y={480} at={160} size={84} />
    <Strike x={100} y={528} w={440} at={170} thick={20} />
    <Caption text="ГЛАЗАМИ ИССЛЕДОВАНИЙ" x={110} y={700} at={246} size={72} width={820} hl="ИССЛЕДОВАНИЙ" hlColor={FB.made} />
  </>}>
    <Footage src="fb/c0_notebook.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-40, 10]]} vignette={0} />
  </FbGrade>
);

// 0.10 title over a city view from a hill (one tiny figure on a bench, from behind) → П2 flash into chapter 1.
export const Title: React.FC = () => {
  const f = useCurrentFrame();
  const k = (d: number) => interpolate(f, [d, d + 10], [0, 1], { ...clamp, easing: ease.out });
  const push = interpolate(f, [0, 62], [1, 1.04], clamp);
  const line: React.CSSProperties = { fontFamily: FONT.head, fontWeight: 900, color: "#fff", lineHeight: 1.05, textShadow: "0 10px 40px rgba(0,0,0,.8)", letterSpacing: 1 };
  return (
    <FbGrade look="dusk" id="g10" top={
      <AbsoluteFill style={{ transform: `scale(${push})`, justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={{ ...line, fontSize: 80, clipPath: `inset(-20% ${(1 - k(0)) * 100}% -20% 0)` }}>ЧТО ЕСЛИ ВЫ ВИДИТЕ</div>
        <div style={{ ...line, fontSize: 112, clipPath: `inset(-20% ${(1 - k(4)) * 100}% -20% 0)` }}>ЧУЖУЮ ДРУЖБУ</div>
        <div style={{ ...line, fontSize: 112, clipPath: `inset(-20% ${(1 - k(8)) * 100}% -20% 0)` }}>ЛУЧШЕ, ЧЕМ <span style={{ color: FB.you }}>СВОЮ?</span></div>
      </AbsoluteFill>
    }>
      <Footage src="fb/c0_bench_view.mp4" scale={[1.12, 1.16]} vignette={0} filter="brightness(0.55) saturate(0.9)" />
    </FbGrade>
  );
};
