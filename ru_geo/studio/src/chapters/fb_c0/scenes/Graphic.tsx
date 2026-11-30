import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FbGrade } from "../../../lib/fb/Grade";
import { NetBg, NetGraph, NetEdge, makeNet } from "../../../lib/fb/Network";
import { PairGrid } from "../../../lib/fb/Cards";
import { BigNumber, Caption, Counter, Kicker } from "../../../lib/fb/Type";
import { FB, clamp, ease } from "../../../lib/fb/theme";

// 0.03 «Редко, примерно семь пар из ста. Но всё-таки сбывались.» — 100 pairs of dots joined by cyan ghost threads (wrong guesses);
// on «семь» seven of them snap into green made threads one by one. Number + caption on the left.
export const Pairs: React.FC = () => {
  const f = useCurrentFrame();
  const drift = interpolate(f, [0, 118], [1.0, 1.04], clamp);
  return (
    <FbGrade look="network" id="g03" top={<>
      <Kicker text="РЕДКО" x={110} y={150} at={0} size={64} color={FB.ghost} />
      <BigNumber n="≈ 7 из 100" label="«ошибок» потом сбылись" x={110} y={300} at={26} size={150} labelSize={46} labelWidth={820} />
      <Caption text="НО ВСЁ-ТАКИ СБЫВАЛИСЬ" x={110} y={700} at={72} size={68} width={820} hl="СБЫВАЛИСЬ" hlColor={FB.made} />
    </>}>
      <NetBg glow={[70, 50]} />
      <AbsoluteFill style={{ transform: `scale(${drift})`, transformOrigin: "75% 50%" }}>
        <PairGrid x={1060} y={175} cell={81} at={-30} lit={7} litAt={28} litStagger={6} seed={11} />
      </AbsoluteFill>
    </FbGrade>
  );
};

// 0.07 SET PIECE SP1 «СЕТЬ ПЕРВОКУРСНИКОВ» — «Весь учебный год они следили за сетью из почти двухсот первокурсников. Почти каждая третья дружба в
// этой сети не дожила до мая.» 196 warm nodes appear in three dorm clusters, threads draw between neighbours (counter rolls to 196);
// on «третья» every third thread turns coral and snaps; «≈ 1/3 … до мая». One continuous graphic scene (8.5 s), camera drifts in.
const DORMS: [number, number, number, number, number][] = [[1080, 430, 230, 205, 66], [1545, 335, 215, 190, 65], [1400, 800, 280, 165, 65]];
const NET = makeNet({ seed: 2022, clusters: DORMS, k: 3, minDist: 33, maxLen: 260 });
const BREAK0 = 168; // «третья» 36.54 s → local 168
const EDGES: NetEdge[] = NET.pairs.map(([a, b], i) => {
  const at = 8 + ((i * 37) % 110);                         // threads draw in over ~3.7 s, scattered (not in index order)
  if (i % 3 === 1) return { a, b, kind: "broken", at, width: 3, breakAt: BREAK0 + ((i * 13) % 60) };
  return { a, b, kind: "mutual", at, width: 3 };
});
export const Network: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 256], [1.0, 1.07], { ...clamp, easing: ease.inOut });
  const nodes = NET.nodes.map((n, i) => ({ ...n, at: -24 + (i * 0.42) }));
  return (
    <FbGrade look="network" id="g07" top={<>
      <Counter to={196} a={6} b={92} x={110} y={110} size={160} label="первокурсников в сети" labelSize={44} />
      <Kicker text="3 ОБЩЕЖИТИЯ" x={110} y={400} at={40} size={40} color={FB.nodeGlow} out={160} />
      <BigNumber n="≈ 1/3" label="дружб не дожили до мая" x={110} y={640} at={BREAK0 + 4} size={170} labelSize={46} labelWidth={700} color={FB.broken} />
    </>}>
      <NetBg glow={[62, 50]} />
      <AbsoluteFill style={{ transform: `scale(${s}) translateX(${interpolate(f, [0, 256], [0, -20], clamp)}px)`, transformOrigin: "68% 52%" }}>
        <NetGraph nodes={nodes} edges={EDGES} nodeScale={1} />
      </AbsoluteFill>
    </FbGrade>
  );
};
