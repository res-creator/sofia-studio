import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { Depth } from "../../../lib/fb/a/Depth";
import { OutlineText } from "../../../lib/OutlineText";
import { FbGrade } from "../../../lib/fb/Grade";
import { FbChapterCard } from "../../../lib/fb/ChapterCard";
import { NetBg, NetGraph, NetEdge, NetNode } from "../../../lib/fb/Network";
import { SilhouettePair } from "../../../lib/fb/Cards";
import { BigNumber, Caption, Counter, Kicker, Tag } from "../../../lib/fb/Type";
import { FB, clamp, ease, rng } from "../../../lib/fb/theme";
import { NET196, MonthStrip, SubscribeBtn, SideShade } from "../../../lib/fb/a/Bits";

// Shot-local frames below are computed from words.json: local = round(word_start × 30) − 1730 − shot.from (see timeline.ts).

// 1.01 card over the blurred moving-in world (other trim of the boxes clip).
const Card: React.FC = () => <FbChapterCard number="1" title="Треть дружб за полгода" size={92} bg={<Footage src="fb/c1_boxes_card.mp4" scale={[1.05, 1.08]} vignette={0} />} />;

// 1.02 «Осенью две тысячи двадцать второго года» — moving boxes in an empty room (no people, no logos). Tag ОСЕНЬ 2022.
const Boxes: React.FC = () => (
  <FbGrade look="campus" id="g102" top={<>
    <SideShade side="left" k={0.6} />
    <Tag text="ОСЕНЬ 2022" x={110} y={150} at={6} size={56} dot={FB.nodeGlow} />
    <Caption text="ЗАЕЗД" x={110} y={820} at={14} size={110} width={900} />
  </>}>
    <Footage src="fb/c1_boxes.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-40, 0]]} vignette={0} />
  </FbGrade>
);

// 1.03 «в три общежития для первокурсников заехали новые студенты.» — a long dorm corridor; three warm door-nodes light along it,
// a big outline «3» + ОБЩЕЖИТИЯ; «НОВЫЕ СТУДЕНТЫ» on «заехали».
const Hallway: React.FC = () => {
  const doors: NetNode[] = [[700, 610], [1240, 600], [960, 470]].map(([x, y], i) => ({ x, y, r: 16, at: 10 + i * 5 }));
  return (
    <FbGrade look="campus" id="g103" top={<>
      <OutlineText text="3" size={330} x={330} y={330} width={500} start={8} dur={8} stroke={8} glow={1} />
      <Kicker text="ОБЩЕЖИТИЯ" x={110} y={530} at={14} size={72} color={FB.nodeGlow} />
      <Kicker text="ДЛЯ ПЕРВОКУРСНИКОВ" x={110} y={630} at={42} size={48} />
      <Caption text="НОВЫЕ СТУДЕНТЫ" x={960} y={860} at={66} size={84} width={1600} anchor="center" />
    </>}>
      <Footage src="fb/c1_hallway.mp4" scale={[1.02, 1.16]} vignette={0} filter="brightness(1.25)" />
      <NetGraph nodes={doors} edges={[{ a: 0, b: 2, kind: "ghost", at: 30, width: 5 }, { a: 1, b: 2, kind: "ghost", at: 36, width: 5 }]} />
    </FbGrade>
  );
};

// 1.04 «Сто девяносто шесть из них согласились стать живой сетью для эксперимента.» — 2.5D dusk facade of a residential block; its windows
// light up as warm nodes one by one (Counter → 196), then the nodes lift off the facade and fly into the three dorm clusters of SP1
// (the photo darkens into the ink network world) = match cut into 1.05.
const COLS = [524, 632, 740, 850], ROWS = [354, 466, 578, 690, 802, 914];
const WIN = ROWS.flatMap((y) => COLS.map((x) => [x, y] as [number, number]));
const PICK = WIN.map((_, i) => Math.floor((i * 8.13) % NET196.nodes.length));
const Dorm: React.FC = () => {
  const f = useCurrentFrame();
  const lift = interpolate(f, [80, 128], [0, 1], { ...clamp, easing: ease.inOut });
  const dark = interpolate(f, [76, 120], [0, 1], clamp);
  const nodes: NetNode[] = WIN.map(([x, y], i) => {
    const t = NET196.nodes[PICK[i]];
    return { x: x + (t.x - x) * lift, y: y + (t.y - y) * lift, r: 13 - 5 * lift, at: 2 + ((i * 7) % 24) * 1.6 };
  });
  const rest: NetNode[] = NET196.nodes.map((n, i) => ({ ...n, at: 104 + (i % 30) * 0.8 }));
  return (
    <FbGrade look="dusk" id="g104" top={<>
      <div style={{ opacity: interpolate(f, [86, 96], [1, 0], clamp) }}>
        <Counter to={196} a={4} b={62} x={1110} y={110} size={170} label="согласились стать сетью" labelSize={46} />
        <Caption text="ЖИВАЯ СЕТЬ" x={1110} y={430} at={70} size={96} width={760} hl="СЕТЬ" hlColor={FB.nodeGlow} />
      </div>
      <Counter to={196} a={96} b={97} from={196} x={110} y={110} size={170} label="живая сеть" labelSize={46} />
    </>}>
      <Depth src="img/fb/c1_dorm.jpg" depth="img/fb/c1_dorm_depth.png" amount={0.3} push={0.16} slide={0.04}>
        <AbsoluteFill style={{ opacity: dark }}><NetBg glow={[62, 50]} /></AbsoluteFill>
        <NetGraph nodes={[...rest, ...nodes]} edges={[]} />
      </Depth>
    </FbGrade>
  );
};

// 1.05 «Им было в среднем по восемнадцать лет, и сеть их дружб только начинала складываться.» — SP1 network, nodes all lit, only a
// few threads (every 5th) slowly draw; BigNumber 18 лет (в среднем).
const Young: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 153], [1.0, 1.05], { ...clamp, easing: ease.inOut });
  const edges: NetEdge[] = NET196.pairs.map(([a, b], i) => ({ a, b, kind: "mutual" as const, at: 60 + ((i * 37) % 90), width: 3, draw: 14 })).filter((_, i) => i % 5 === 0);
  return (
    <FbGrade look="network" id="g105" top={<>
      <BigNumber n="18 лет" label="средний возраст" x={110} y={200} at={36} size={190} labelSize={50} labelWidth={700} />
      <Caption text="СЕТЬ ТОЛЬКО СКЛАДЫВАЕТСЯ" x={110} y={760} at={84} size={72} width={760} hl="СКЛАДЫВАЕТСЯ" hlColor={FB.nodeGlow} />
    </>}>
      <NetBg glow={[62, 50]} />
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "70% 50%" }}>
        <NetGraph nodes={NET196.nodes.map((n) => ({ ...n, at: -20 }))} edges={edges} />
      </AbsoluteFill>
    </FbGrade>
  );
};

// 1.06 «Первый курс для таких опытов идеален. Дружбы рождаются и рвутся быстро, как в ускоренной съёмке.» — a park sped up ×4 (real);
// over it a loose web of nodes where green threads pop in and coral ones snap in a fast rhythm.
const FN: NetNode[] = (() => { const R = rng(76); return Array.from({ length: 16 }, (_, i) => ({ x: 180 + (i % 8) * 220 + R() * 90, y: 600 + Math.floor(i / 8) * 210 + R() * 90, r: 11, at: -10 })); })();
const FE: NetEdge[] = (() => {
  const R = rng(9), out: NetEdge[] = [];
  for (let k = 0; k < 34; k++) {
    const a = Math.floor(R() * 16); let b = Math.floor(R() * 16); if (b === a) b = (a + 1) % 16;
    if (Math.hypot(FN[a].x - FN[b].x, FN[a].y - FN[b].y) > 520) continue;
    const at = 4 + k * 6;
    out.push(k % 2 ? { a, b, kind: "broken", at: at - 30, width: 5, breakAt: at + 10 } : { a, b, kind: "made", at, width: 5, out: at + 40 });
  }
  return out;
})();
const Fast: React.FC = () => (
  <FbGrade look="campus" id="g106" top={<>
    <SideShade side="top" k={0.7} />
    <Kicker text="ПЕРВЫЙ КУРС" x={110} y={110} at={0} size={72} color={FB.nodeGlow} />
    <Caption text="ДРУЖБЫ РОЖДАЮТСЯ И РВУТСЯ" x={110} y={210} at={86} size={76} width={1500} hl="РВУТСЯ" hlColor={FB.broken} />
    <Tag text="КАК В УСКОРЕННОЙ СЪЁМКЕ" x={1810} y={130} at={168} size={44} anchor="right" dot={FB.made} />
  </>}>
    <Footage src="fb/c1_park_fast.mp4" scale={[1.04, 1.1]} vignette={0} />
    <AbsoluteFill style={{ background: "rgba(10,20,40,.28)", mixBlendMode: "multiply" }} />
    <NetGraph nodes={FN} edges={FE} />
  </FbGrade>
);

// 1.07 «Шесть раз, с октября по май, каждый отмечал в списке участников, кто ему друг.» — a student at a laptop (profile, screen not
// readable); a month strip ОКТ … МАЙ slides in, six survey ticks drop in one by one; «КТО МНЕ ДРУГ?».
const Survey: React.FC = () => (
  <FbGrade look="campus" id="g107" top={<>
    <SideShade side="bottom" k={0.85} />
    <Kicker text="6 ОПРОСОВ" x={110} y={110} at={6} size={72} color={FB.nodeGlow} />
    <MonthStrip x={200} y={760} w={1520} at={20} months={["ОКТ", "НОЯ", "ДЕК", "ЯНВ", "ФЕВ", "МАР", "АПР", "МАЙ"]} marks={[0, 1.4, 2.8, 4.2, 5.6, 7]} markAt={40} markStagger={9} />
    <Caption text="КТО МНЕ ДРУГ?" x={110} y={240} at={126} size={84} width={900} hl="ДРУГ" hlColor={FB.nodeGlow} />
  </>}>
    <Footage src="fb/c1_laptop.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </FbGrade>
);

// 1.08 «Другом считался тот, с кем вам нравится проводить свободное время.» — 2.5D: four friends from behind in a field at sunset;
// warm nodes sit above their heads, mutual threads draw between them.
const HEADS: NetNode[] = [[630, 330], [830, 225], [1050, 205], [1260, 215]].map(([x, y], i) => ({ x, y, r: 13, at: 4 + i * 3 }));
const Friends: React.FC = () => (
  <FbGrade look="dusk" id="g108" top={<>
    <SideShade side="bottom" k={0.75} />
    <Kicker text="ДРУГ — ЭТО ТОТ," x={110} y={110} at={2} size={60} />
    <Caption text="С КЕМ НРАВИТСЯ ПРОВОДИТЬ ВРЕМЯ" x={960} y={850} at={58} size={76} width={1700} anchor="center" hl="НРАВИТСЯ" />
  </>}>
    <Depth src="img/fb/c1_friendsb.jpg" depth="img/fb/c1_friendsb_depth.png" amount={0.32} push={0.22} slide={0.05}>
      <NetGraph nodes={HEADS} edges={[0, 1, 2].map((a, i) => ({ a, b: a + 1, kind: "mutual" as const, at: 16 + i * 6, width: 6 }))} />
    </Depth>
  </FbGrade>
);

// 1.09–1.11 «Обед, кино, вечер в комнате.» — three fast real plans (0.7–1.4 s), each with one big word.
const Quick: React.FC<{ src: string; word: string; look: "campus" | "window" | "paper"; id: string; filter?: string }> = ({ src, word, look, id, filter }) => (
  <FbGrade look={look} id={id} top={<>
    <SideShade side="bottom" k={0.7} />
    <Caption text={word} x={960} y={840} at={0} size={110} width={1700} anchor="center" />
  </>}>
    <Footage src={src} scale={[1.06, 1.12]} vignette={0} filter={filter} />
  </FbGrade>
);
const Lunch: React.FC = () => <Quick src="fb/c1_lunch.mp4" word="ОБЕД" look="paper" id="g109" />;
const Cinema: React.FC = () => <Quick src="fb/c1_popcorn.mp4" word="КИНО" look="paper" id="g110" />;
const Evening: React.FC = () => <Quick src="fb/c1_room_evening.mp4" word="ВЕЧЕР В КОМНАТЕ" look="paper" id="g111" filter="brightness(1.15)" />;

// 1.12 SILHOUETTES 1/3 «Засчитывалась только взаимная дружба. Если вы назвали кого-то другом, а он вас нет, такая связь в подсчёт не шла.»
// Two faceless figures; an amber ONE-WAY arrow from the left one; «?» over the right one, no return; the thread stays dark; НЕ ЗАСЧИТАНО.
const Oneway: React.FC = () => {
  const f = useCurrentFrame();
  const q = interpolate(f, [160, 168], [0, 1], { ...clamp, easing: ease.back });
  const dim = interpolate(f, [196, 214], [1, 0.35], clamp);
  return (
    <FbGrade look="network" id="g112" top={<>
      <Kicker text="ТОЛЬКО ВЗАИМНАЯ" x={960} y={90} at={44} size={72} anchor="center" color={FB.mutual} />
      <Caption text="НЕ ЗАСЧИТАНО" x={960} y={880} at={196} size={96} width={1600} anchor="center" hl="НЕ" hlColor={FB.broken} />
    </>}>
      <NetBg glow={[50, 55]} tint="#1E2A44" />
      <AbsoluteFill style={{ opacity: dim }}>
        <SilhouettePair at={-12} kind="oneway" edgeAt={108} ax={600} bx={1320} y={860} h={520} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 1320, top: 230, transform: `translateX(-50%) scale(${q})`, fontFamily: "Montserrat, sans-serif", fontWeight: 900, fontSize: 130, color: FB.oneway,
        textShadow: "0 8px 30px rgba(0,0,0,.8)" }}>?</div>
    </FbGrade>
  );
};

// 1.13 SP1 «В декабре в сети насчитали почти шестьсот взаимных дружб. К маю почти двести из них распались. А новых появилось чуть
// меньше, около ста пятидесяти. Сеть дышит,» — THE c0 network fully threaded (591); on «двести» ≈ 31 % of threads snap coral (−181);
// on «новых» green threads form between new pairs (+151); on «дышит» the whole web breathes. ≤ 2 numbers on screen at a time.
const NEW_PAIRS: [number, number][] = (() => {
  const R = rng(151), have = new Set(NET196.pairs.map(([a, b]) => `${a}-${b}`)), out: [number, number][] = [];
  const N = NET196.nodes;
  for (let t = 0; t < 4000 && out.length < 60; t++) {
    const a = Math.floor(R() * N.length), b = Math.floor(R() * N.length); if (a === b) continue;
    const [x, y] = a < b ? [a, b] : [b, a]; const d = Math.hypot(N[a].x - N[b].x, N[a].y - N[b].y);
    if (d < 70 || d > 230 || have.has(`${x}-${y}`)) continue; have.add(`${x}-${y}`); out.push([x, y]);
  }
  return out;
})();
const NetMay: React.FC = () => {
  const f = useCurrentFrame();
  const breathe = f > 282 ? 1 + 0.018 * Math.sin((f - 282) / 7) : 1;
  const s = interpolate(f, [0, 347], [1.0, 1.06], { ...clamp, easing: ease.inOut }) * breathe;
  const edges: NetEdge[] = [
    ...NET196.pairs.map(([a, b], i) => (i % 13 === 2 || i % 13 === 6 || i % 13 === 9 || i % 13 === 11)
      ? { a, b, kind: "broken" as const, at: (i * 7) % 36, width: 3, draw: 8, breakAt: 136 + ((i * 11) % 40) }
      : { a, b, kind: "mutual" as const, at: (i * 7) % 36, width: 3, draw: 8 }),
    ...NEW_PAIRS.map(([a, b], i) => ({ a, b, kind: "made" as const, at: 200 + (i * 7) % 56, width: 5, draw: 10 })),
  ];
  const nodes = NET196.nodes.map((n) => ({ ...n, at: -20 }));
  return (
    <FbGrade look="network" id="g113" top={<>
      <Kicker text="ДЕКАБРЬ" x={110} y={110} at={4} size={56} color={FB.nodeGlow} out={112} />
      <Kicker text="МАЙ" x={110} y={110} at={118} size={56} color={FB.nodeGlow} />
      <div style={{ opacity: interpolate(f, [122, 132], [1, 0], clamp) }}>
        <Counter to={591} a={38} b={70} x={110} y={220} size={180} label="взаимных дружб" labelSize={48} />
      </div>
      <BigNumber n="−181" label="распались" x={110} y={230} at={140} size={170} labelSize={48} labelWidth={600} color={FB.broken} />
      <BigNumber n="+151" label="новых" x={110} y={560} at={262} size={170} labelSize={48} labelWidth={600} color={FB.made} />
      <Kicker text="СЕТЬ ДЫШИТ" x={1810} y={950} at={286} size={60} anchor="right" />
    </>}>
      <NetBg glow={[62, 50]} />
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "68% 52%" }}>
        <NetGraph nodes={nodes} edges={edges} />
      </AbsoluteFill>
    </FbGrade>
  );
};

// 1.14 «одни нитки рвутся, другие натягиваются.» — macro: a hand pulls a thin string taut (real).
const StringShot: React.FC = () => (
  <FbGrade look="campus" id="g114" top={<>
    <SideShade side="left" k={0.75} />
    <Caption text="ОДНИ РВУТСЯ," x={110} y={300} at={18} size={92} width={1000} hl="РВУТСЯ" hlColor={FB.broken} />
    <Caption text="ДРУГИЕ НАТЯГИВАЮТСЯ" x={110} y={430} at={50} size={92} width={1100} hl="НАТЯГИВАЮТСЯ" hlColor={FB.made} />
  </>}>
    <Footage src="fb/c1_string.mp4" scale={[1.04, 1.14]} pan={[[0, 0], [-20, 10]]} vignette={0} />
  </FbGrade>
);

// 1.15 «Вопрос в том, можно ли заметить это заранее?» — people at a big window, backlit silhouettes; a cyan ghost thread is drawn
// AHEAD on the glass between two far points; «ЗАМЕТИТЬ ЗАРАНЕЕ?».
const WindowQ: React.FC = () => (
  <FbGrade look="window" id="g115" top={<>
    <Caption text="ЗАМЕТИТЬ ЗАРАНЕЕ?" x={960} y={110} at={56} size={96} width={1700} anchor="center" hl="ЗАРАНЕЕ?" hlColor={FB.ghost} />
  </>}>
    <Footage src="fb/c1_window.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    <NetGraph nodes={[{ x: 760, y: 470, r: 14, at: 4 }, { x: 1240, y: 430, r: 14, at: 10 }, { x: 1500, y: 520, r: 12, at: 16 }]}
      edges={[{ a: 0, b: 1, kind: "ghost", at: 22, draw: 16, width: 10 }, { a: 1, b: 2, kind: "mutual", at: 6, width: 7 }]} />
  </FbGrade>
);

// 1.16 SP3 subscribe gag «Кстати, раз засчитывается только взаимная дружба, мы вас уже отметили. Если нажмёте «подписаться», будет взаимно.»
// Node КАНАЛ → node ВЫ: the amber one-way arrow is already lit; our own 2D button gets clicked → the return arrow lights (both).
const Subscribe: React.FC = () => {
  const f = useCurrentFrame();
  const CLICK = 228;
  const nodes: NetNode[] = [{ x: 560, y: 470, r: 26, label: "КАНАЛ", color: FB.nodeGlow, at: -10 }, { x: 1360, y: 470, r: 26, label: "ВЫ", color: FB.you, at: -10 }];
  const glow = interpolate(f, [CLICK, CLICK + 8, CLICK + 30], [0, 1, 0.3], clamp);
  return (
    <FbGrade look="network" id="g116" top={<>
      <Kicker text="КСТАТИ" x={110} y={110} at={4} size={56} color={FB.nodeGlow} />
      <Caption text="МЫ ВАС УЖЕ ОТМЕТИЛИ" x={960} y={620} at={112} size={80} width={1700} anchor="center" out={176} />
      <SubscribeBtn x={960} y={680} at={182} clickAt={CLICK} />
    </>}>
      <NetBg glow={[50, 45]} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 40% 30% at 50% 44%, rgba(255,181,71,${0.25 * glow}), rgba(0,0,0,0) 70%)` }} />
      <NetGraph nodes={nodes} labelSize={58} edges={[
        f < CLICK ? { a: 0, b: 1, kind: "oneway", at: 92, draw: 16, width: 9 } : { a: 0, b: 1, kind: "both", at: CLICK - 20, draw: 1, width: 10 },
      ]} />
    </FbGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, boxes: Boxes, hallway: Hallway, dorm: Dorm, young: Young, fast: Fast, survey: Survey, friends: Friends, lunch: Lunch, cinema: Cinema,
  evening: Evening, oneway: Oneway, network: NetMay, string: StringShot, window: WindowQ, subscribe: Subscribe,
};
