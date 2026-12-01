import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NhGrade, NhBg, Darken } from "../../../lib/nh/Grade";
import { Depth25 } from "../../../lib/nh/Depth25";
import { FamilyTree, JP_TREE, TreeNode } from "../../../lib/nh/Tree";
import { JapanMap } from "../../../lib/nh/JapanMap";
import { BigNumber, Caption, CitationCard, Kicker, NhChapterCard, Tag } from "../../../lib/nh/Type";
import { NH, clamp } from "../../../lib/nh/theme";
import { wf, SubscribeBtn, MapDots } from "../../../lib/nh/a/A";
import { SHOTS, FILM_FROM } from "../timeline";

const W = (name: string) => { const s = SHOTS.find((x) => x.name === name)!; return (t: number) => wf(t, FILM_FROM, s.from); };
const set = (nodes: TreeNode[], id: string, p: Partial<TreeNode>) => nodes.map((n) => (n.id === id ? { ...n, ...p } : n));
const Push: React.FC<{ to: number; dur: number; origin?: string; children: React.ReactNode }> = ({ to, dur, origin = "55% 50%", children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, dur], [1, to], clamp)})`, transformOrigin: origin }}>{children}</AbsoluteFill>;
};

const CardBg: React.FC = () => { const t = JP_TREE({ you: -20, spouse: -20, kids: -20, parents: -20, sibs: -20, nephews: -20 }); return <><NhBg /><FamilyTree nodes={t.nodes} edges={t.edges} /></>; };
const Card: React.FC = () => <NhChapterCard number="2" title="Кто вам родня" size={104} bg={<CardBg />} />;

// 2.02 «Нарисуем ваше семейное дерево по японскому закону.» — a hand writing with a pen by candle light.
const Ink: React.FC = () => {
  const w = W("ink");
  return (
    <NhGrade look="home" id="a202" top={<>
      <Darken side="bottom" a={0.6} />
      <Kicker text="ВАШЕ СЕМЕЙНОЕ ДЕРЕВО" x={140} y={130} at={0} size={60} />
      <Caption text="ПО ЯПОНСКОМУ ЗАКОНУ" x={960} y={830} at={w(112.3)} size={96} width={1700} anchor="center" hl="ЯПОНСКОМУ" />
    </>}>
      <Footage src="nh/c2_ink.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
    </NhGrade>
  );
};

// 2.03 SP2 part 1: ВЫ on frame 0; СУПРУГ «всегда» on «Супруг»; ДЕТИ on «дети»; ДЕТИ fade on «Если детей нет», РОДИТЕЛИ on «родители»; РОДИТЕЛИ fade
// on «Если нет и родителей»; БРАТЬЯ, СЁСТРЫ on «братья».
const tree1 = (w: (t: number) => number) => {
  const t = JP_TREE({ you: -20, spouse: w(113.85), kids: w(116.85), parents: w(118.9), sibs: w(121.55), nephews: 99999 });
  let nodes = set(t.nodes, "kids", { gone: w(118.1) }); nodes = set(nodes, "parents", { gone: w(120.2) });
  return { nodes, edges: t.edges };
};
const Tree1: React.FC = () => {
  const w = W("tree1"); const t = tree1(w);
  return (
    <NhGrade look="tree" id="a203" top={<Tag text="ЯПОНИЯ · ПО ЗАКОНУ" x={1780} y={120} at={-10} size={46} dot={NH.jp} anchor="right" />}>
      <NhBg glow={[55, 50]} />
      <Push to={1.05} dur={282}><FamilyTree nodes={t.nodes} edges={t.edges} /></Push>
    </NhGrade>
  );
};
// 2.04 «И последняя ветка,» — bare branches against the sky (real).
const Branch: React.FC = () => (
  <NhGrade look="dusk" id="a204" top={<><Darken side="bottom" a={0.55} />
    <Caption text="ПОСЛЕДНЯЯ ВЕТКА" x={960} y={830} at={2} size={100} width={1700} anchor="center" hl="ВЕТКА" /></>}>
    {/* editor pass (Dec 1 2026): grey daylight sky → dusk (darker, warm low sky, cool top) to sit between the dusk shots */}
    <AbsoluteFill style={{ filter: "brightness(0.7) contrast(1.12) saturate(0.75)" }}><Footage src="nh/c2_branch.mp4" scale={[1.05, 1.12]} vignette={0} /></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(30,40,80,0.45) 0%, rgba(150,80,40,0.35) 70%, rgba(200,110,50,0.45) 100%)", mixBlendMode: "multiply" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(255,150,70,0.28), rgba(0,0,0,0) 70%)", mixBlendMode: "screen" }} />
  </NhGrade>
);
// 2.05 SP2 part 2: the same tree (kids, parents as ghosts); БРАТЬЯ fade on «уже умерли», ПЛЕМЯННИКИ on «их дети»; on «обрывается» a crimson
// cut line drops on the left and «ДАЛЬШЕ НИКОГО».
const Tree2: React.FC = () => {
  const f = useCurrentFrame(); const w = W("tree2");
  const t0 = JP_TREE({ you: -20, spouse: -20, kids: -20, parents: -20, sibs: -20, nephews: w(127.5) });
  let nodes = set(t0.nodes, "kids", { gone: -20 }); nodes = set(nodes, "parents", { gone: -20 }); nodes = set(nodes, "sibs", { gone: w(126.4) });
  const edges = t0.edges.map((e) => ({ ...e, at: Math.min(e.at, e.b === "nephews" ? e.at : -30) }));
  const cut = interpolate(f, [w(130.8), w(130.8) + 14], [0, 1], { ...clamp });
  return (
    <NhGrade look="tree" id="a205" top={<>
      <Tag text="ЯПОНИЯ · ПО ЗАКОНУ" x={1780} y={120} at={-10} size={46} dot={NH.jp} anchor="right" />
      <Kicker text="ДАЛЬШЕ НИКОГО" x={140} y={110} at={w(130.9)} size={64} color={NH.cut} />
    </>}>
      <NhBg glow={[50, 50]} />
      <Push to={1.04} dur={209} origin="45% 60%">
        <FamilyTree nodes={nodes} edges={edges} />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {cut > 0 && <line x1={400} y1={200} x2={400} y2={200 + 760 * cut} stroke={NH.cut} strokeWidth={10} strokeDasharray="26 18" strokeLinecap="round" />}
        </svg>
      </Push>
    </NhGrade>
  );
};
// 2.06 «Двоюродные братья и сестры в Японии по закону вам не наследники, даже если вы дружили всю жизнь,» — two kids walking away down a forest path.
const Cousins: React.FC = () => {
  const w = W("cousins");
  return (
    <NhGrade look="dusk" id="a206" top={<>
      <Darken side="bottom" a={0.65} /><Darken side="left" a={0.35} />
      <Kicker text="ДВОЮРОДНЫЕ БРАТЬЯ И СЁСТРЫ" x={140} y={120} at={2} size={56} />
      <Caption text="НЕ НАСЛЕДНИКИ" x={140} y={700} at={w(134.6)} size={110} width={1200} hl="НЕ" />
      <Kicker text="даже если дружили всю жизнь" x={140} y={850} at={w(135.7)} size={52} color={NH.kin} />
      <CitationCard x={1240} y={190} at={w(136.1)} w={540} lines={["ГК Японии,", "ст. 887, 889, 890"]} />
    </>}>
      <Footage src="nh/c2_kids.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -10]]} vignette={0} />
    </NhGrade>
  );
};
// 2.07 «получить что-то они могут по завещанию. Или через суд, но об этом чуть позже.» — a hand signing at a table.
const Will: React.FC = () => {
  const w = W("will");
  return (
    <NhGrade look="paper" id="a207" top={<>
      <Darken side="bottom" a={0.72} />
      <Caption text="ПО ЗАВЕЩАНИЮ" x={140} y={690} at={w(139.3)} size={100} width={1400} hl="ЗАВЕЩАНИЮ" />
      <Kicker text="ИЛИ ЧЕРЕЗ СУД → ГЛАВА 4" x={140} y={840} at={w(140.9)} size={58} color={NH.treasury} />
    </>}>
      <Footage src="nh/c2_pen.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
    </NhGrade>
  );
};
// 2.08 «Кстати, подписка на этот канал работает без завещания. И даже для двоюродных братьев. Нажмите, пока закон не передумал.» — the cut
// ДВОЮРОДНЫЕ node (✕ from frame 0); our plain button pops on «подписка»; the ✕ lifts on «двоюродных»; pressed on «Нажмите».
const Sub: React.FC = () => {
  const f = useCurrentFrame(); const w = W("sub"); const lift = w(148.0);
  const node: TreeNode = { id: "c", label: "ДВОЮРОДНЫЕ", x: 960, y: 360, at: -20, size: 64, ...(f < lift ? { cut: -20, color: NH.cut } : { color: NH.kin }) };
  const pop = interpolate(f, [lift, lift + 5, lift + 12], [1, 1.12, 1], clamp);
  return (
    <NhGrade look="tree" id="a208" top={<>
      <Kicker text="КСТАТИ" x={140} y={110} at={w(143.7)} size={56} color={NH.kin} />
      <Caption text="РАБОТАЕТ БЕЗ ЗАВЕЩАНИЯ" x={960} y={830} at={w(146.2)} size={84} width={1700} anchor="center" out={lift - 6} />
      <Caption text="ДАЖЕ ДЛЯ ДВОЮРОДНЫХ" x={960} y={830} at={lift} size={84} width={1700} anchor="center" hl="ДВОЮРОДНЫХ" out={w(150.1) - 6} />
      <Caption text="ПОКА ЗАКОН НЕ ПЕРЕДУМАЛ" x={960} y={830} at={w(150.1)} size={84} width={1700} anchor="center" />
    </>}>
      <NhBg glow={[50, 45]} />
      <Push to={1.04} dur={255} origin="50% 45%">
        <AbsoluteFill style={{ transform: `scale(${pop})`, transformOrigin: "960px 360px" }}><FamilyTree nodes={[node]} edges={[]} /></AbsoluteFill>
        <SubscribeBtn x={960} y={600} at={w(144.5)} pressAt={w(149.4)} size={70} />
      </Push>
    </NhGrade>
  );
};
// 2.09 «А людей, у которых нет никого даже в этом узком кругу, становится всё больше.» — a man walking alone, far, from behind.
const Walker: React.FC = () => {
  const w = W("walker");
  return (
    <NhGrade look="dusk" id="a209" top={<>
      <Darken side="bottom" a={0.6} />
      <Caption text="НИКОГО ДАЖЕ В УЗКОМ КРУГУ" x={960} y={820} at={w(153.6)} size={88} width={1760} anchor="center" hl="НИКОГО" />
      <Kicker text="ТАКИХ ВСЁ БОЛЬШЕ" x={140} y={120} at={w(156.0)} size={60} color={NH.kin} />
    </>}>
      <Footage src="nh/c2_walker.mp4" scale={[1.05, 1.1]} pan={[[0, 0], [0, -8]]} vignette={0} />
    </NhGrade>
  );
};
const ZOOM = [{ f: 0, cx: 690, cy: 540, s: 1 }, { f: 400, cx: 670, cy: 540, s: 1.04 }];
// 2.10 «По оценке японского исследовательского института, пожилых без родственников до третьей степени,» — map outline; who is counted.
const Map1: React.FC = () => {
  const w = W("map1");
  return (
    <NhGrade look="tree" id="a210" top={<>
      <Kicker text="ОЦЕНКА JRI" x={140} y={110} at={w(157.7)} size={52} color={NH.treasury} />
      <Kicker text="Японский исследовательский институт" x={140} y={180} at={w(158.3)} size={38} color="rgba(255,255,255,.75)" />
      <Caption text="ПОЖИЛЫЕ БЕЗ РОДНЫХ ДО 3-Й СТЕПЕНИ" x={140} y={300} at={w(160.9)} size={80} width={680} hl="БЕЗ РОДНЫХ" />
      <Kicker text="1 ТОЧКА = 10 000 ЧЕЛОВЕК" x={140} y={900} at={w(162.3)} size={42} color="rgba(255,255,255,.75)" />
    </>}>
      <NhBg glow={[62, 45]} />
      <JapanMap at={-30} zoom={ZOOM} />
    </NhGrade>
  );
};
// 2.11 «то есть даже без племянников» — balconies of an apartment block at night (2.5D).
const Windows: React.FC = () => (
  <NhGrade look="dusk" id="a211" top={<><Darken side="bottom" a={0.6} />
    <Caption text="ДАЖЕ БЕЗ ПЛЕМЯННИКОВ" x={960} y={830} at={W("windows")(164.1)} size={92} width={1700} anchor="center" hl="ПЛЕМЯННИКОВ" /></>}>
    <Depth25 name="img/nh/c2_windows" push={0.07} slide={30} />
  </NhGrade>
);
// 2.12 SP6 «в 24-м году было почти 3 миллиона. К 2050-му их может стать почти 4,5 миллиона.» — 286 dots on «3 миллиона», +162 brighter on «2050»;
// numbers whole: «≈ 2,9 млн» then «≈ 4,5 млн».
const Map2: React.FC = () => {
  const w = W("map2"); const z = ZOOM.map((q) => ({ ...q, f: q.f - (SHOTS.find((s) => s.name === "map2")!.from - SHOTS.find((s) => s.name === "map1")!.from) }));
  return (
    <NhGrade look="tree" id="a212" top={<>
      <BigNumber n="≈ 2,9 млн" label="2024" x={140} y={220} at={w(167.8)} size={120} labelSize={48} labelWidth={680} color="#F7D79A" />
      <BigNumber n="≈ 4,5 млн" label="2050, оценка" x={140} y={520} at={w(172.0)} size={120} labelSize={48} labelWidth={680} />
      <Kicker text="1 ТОЧКА = 10 000 ЧЕЛОВЕК" x={140} y={900} at={-12} size={42} color="rgba(255,255,255,.75)" />
    </>}>
      <NhBg glow={[62, 45]} />
      <JapanMap at={-60} zoom={z}><MapDots n1={286} a1={w(167.8)} n2={448} a2={w(169.1)} dur={36} /></JapanMap>
    </NhGrade>
  );
};
// 2.13 «А теперь представьте, что в этом узком кругу никого нет» — over a dark block with a few lit windows, the tree's relatives fade one by one
// on «никого нет»; ВЫ stays.
const Empty: React.FC = () => {
  const w = W("empty"); const g = w(176.9);
  const t = JP_TREE({ you: -20, spouse: -20, kids: -20, parents: -20, sibs: -20, nephews: -20 });
  const order = ["spouse", "kids", "parents", "sibs", "nephews"]; let nodes = t.nodes;
  order.forEach((id, i) => { nodes = set(nodes, id, { gone: g + i * 5 }); });
  return (
    <NhGrade look="dusk" id="a213" top={<>
      <Darken side="all" a={0.55} />
      <AbsoluteFill style={{ transform: "scale(0.82)", transformOrigin: "55% 50%" }}><FamilyTree nodes={nodes} edges={t.edges} /></AbsoluteFill>
      <Kicker text="В УЗКОМ КРУГУ НИКОГО" x={140} y={110} at={w(175.8)} size={60} color={NH.kin} />
    </>}>
      <Depth25 name="img/nh/c1_window" push={0.05} slide={-24} base={1.12} />
    </NhGrade>
  );
};
// 2.14 «и никто не звонит.» — a phone lying silent on a table (no UI, no brand) → П2 flash into ch.3.
const Phone: React.FC = () => (
  <NhGrade look="home" id="a214" top={<><Darken side="bottom" a={0.6} />
    <Caption text="И НИКТО НЕ ЗВОНИТ" x={960} y={830} at={W("phone")(178.4)} size={100} width={1700} anchor="center" hl="НЕ ЗВОНИТ" /></>}>
    <Depth25 name="img/nh/c2_phone" push={0.07} slide={24} lift={-6} />
  </NhGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, ink: Ink, tree1: Tree1, branch: Branch, tree2: Tree2, cousins: Cousins, will: Will, sub: Sub, walker: Walker, map1: Map1,
  windows: Windows, map2: Map2, empty: Empty, phone: Phone,
};
