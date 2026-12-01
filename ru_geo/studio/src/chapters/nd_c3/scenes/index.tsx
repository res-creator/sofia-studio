// nd ch.3 «ЧЕГО ЭТА ЦИФРА НЕ ЗНАЧИТ» scenes (builder A). Event frames from film seconds (no_diploma/words.json) via W(shot)(t).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { Footage } from "../../../lib/Footage";
import { NdGrade, NdBg, Darken } from "../../../lib/nd/Grade";
import { Stamp } from "../../../lib/nd/Money";
import { BigNumber, Caption, CitationCard, Kicker, NdChapterCard, Tag } from "../../../lib/nd/Type";
import { ND, clamp, ease } from "../../../lib/nd/theme";
import { Desks, ErrorBar, PaperNote, TwinStage, wf } from "../../../lib/nd/a/A";
import { SHOTS, FILM_FROM } from "../timeline";

const W = (name: string) => { const s = SHOTS.find((x) => x.name === name)!; return (t: number) => wf(t, FILM_FROM, s.from); };

// 3.00 card over the magnifier (same clip as 3.04, first second, blurred by the card).
const Card: React.FC = () => <NdChapterCard number="3" title="ЧЕГО ЭТА ЦИФРА НЕ ЗНАЧИТ" size={80} bg={<Footage src="nd/c3_lens.mp4" vignette={0} />} />;

// 3.01 «А теперь о том, чего эта цифра не значит.» — «+4 600 $» from ch.2 on screen at frame 0; a crimson «?» stamp on «цифра».
const Q: React.FC = () => {
  const w = W("q"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 67], [1, 1.05], clamp);
  return (
    <NdGrade look="ad" id="a301">
      <NdBg glow={[50, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <BigNumber n="+4 600 $" x={960} y={330} at={-12} size={210} anchor="center" label="в год, в среднем" labelSize={50} labelWidth={900} />
        <Stamp text="?" x={1650} y={180} at={w(225.74) - 2} size={200} color={ND.line} rot={-10} />
      </AbsoluteFill>
      <Kicker text="ЧЕГО ОНА НЕ ЗНАЧИТ" x={960} y={820} at={w(225.3)} size={64} anchor="center" color={ND.line} />
    </NdGrade>
  );
};

// 3.02 «Вас взяли не по жребию,» — two dice roll on dark cloth (real). Caption on «не по жребию».
const Dice: React.FC = () => {
  const w = W("dice");
  return (
    <NdGrade look="night" id="a302" top={<><Darken side="bottom" a={0.5} />
      <Caption text="НЕ ПО ЖРЕБИЮ" x={960} y={820} at={w(227.96) - 2} size={110} width={1700} anchor="center" hl="ЖРЕБИЮ" /></>}>
      <Footage src="nd/c3_dice.mp4" startFrom={16} rate={0.82} filter="brightness(1.9)" scale={[1.06, 1.12]} pan={[[0, 0], [-10, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 3.03 TWIN 3 (last twin scene) «может, вы просто сильнее двойника и пробились бы и так.» — the two figures, a crimson «?» between them;
// «ВЫ» quietly steps ahead on «сильнее».
const Twin3: React.FC = () => {
  const w = W("twin3"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 109], [1, 1.05], clamp);
  return (
    <NdGrade look="ad" id="a303">
      <NdBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 70%" }}>
        <TwinStage at={-12} twinAt={-12} ax={720} bx={1200} y={990} h={520} stepAhead={{ at: w(229.84) - 4, dx: -30 }} />
        <Kicker text="?" x={960} y={500} at={-8} size={230} anchor="center" color={ND.line} />
      </AbsoluteFill>
      <Caption text="МОЖЕТ, ВЫ ПРОСТО СИЛЬНЕЕ?" x={960} y={90} at={w(229.46) - 4} size={84} width={1760} anchor="center" hl="СИЛЬНЕЕ?" />
      <Kicker text="И ПРОБИЛИСЬ БЫ И ТАК" x={960} y={210} at={w(231.28) - 2} size={54} anchor="center" color={ND.twin} />
    </NdGrade>
  );
};

// 3.04 «Учёные сравнивали похожих людей, но всего о человеке в данных не увидишь.» — a magnifier over a workbench (real, hands).
const Lens: React.FC = () => {
  const w = W("lens");
  return (
    <NdGrade look="night" id="a304" top={<>
      <Darken side="bottom" a={0.7} />
      <Kicker text="СРАВНИВАЛИ ПОХОЖИХ ЛЮДЕЙ" x={960} y={690} at={w(233.92) - 2} size={54} anchor="center" color={ND.twin} />
      <Caption text="ВСЕГО В ДАННЫХ НЕ УВИДИШЬ" x={960} y={780} at={w(235.32) - 2} size={96} width={1760} anchor="center" hl="НЕ УВИДИШЬ" />
    </>}>
      <Footage src="nd/c3_lens.mp4" startFrom={40} filter="brightness(1.4)" scale={[1.04, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 3.05 SP10 «И точность скромная. С учётом погрешности прибавка может быть и 4 %, и 23.» — an interval on a 0–30 % scale; the point (13 %) from
// frame 0; the interval opens to «4 %» on «4» and to «23 %» on «23».
const ErrShot: React.FC = () => {
  const w = W("error"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 222], [1, 1.04], clamp);
  return (
    <NdGrade look="ad" id="a305">
      <NdBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <ErrorBar x={260} y={620} w={1400} at={-14} pointAt={-8} lowAt={w(243.32) - 2} highAt={w(244.58) - 2} />
      </AbsoluteFill>
      <Kicker text="ТОЧНОСТЬ СКРОМНАЯ" x={960} y={170} at={w(238.56)} size={64} anchor="center" out={w(240.32) - 4} />
      <Kicker text="ПРИБАВКА С УЧЁТОМ ПОГРЕШНОСТИ" x={960} y={170} at={w(240.46)} size={64} anchor="center" />
      <Tag text="СРЕДНЯЯ ОЦЕНКА ≈ 13 %" x={960} y={870} at={w(241.64)} size={44} dot="#fff" anchor="center" />
    </NdGrade>
  );
};

// 3.06 «А в черновике этой статьи» — a nib pen writing by candlelight (real).
const Pen: React.FC = () => {
  const w = W("pen");
  return (
    <NdGrade look="paper" id="a306" top={<><Darken side="bottom" a={0.55} />
      <Caption text="ЧЕРНОВИК СТАТЬИ" x={960} y={830} at={w(245.96) - 2} size={96} width={1700} anchor="center" hl="ЧЕРНОВИК" /></>}>
      <Footage src="nd/c3_pen.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-16, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 3.07 «в 2025 году стояло 6 000 долларов. В итоговой версии в журнале 4 600. 1 400 долларов потерялись где-то по дороге.» — two paper notes:
// draft 2025 (number lands on «6 тысяч», struck on «итоговой»), journal 2026 «4 600 $» on «4600»; «−1 400 $» lands and falls off.
const Paper: React.FC = () => {
  const w = W("paper"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 351], [1, 1.04], clamp);
  const fall = interpolate(f, [w(257.16) - 6, w(257.16) + 10], [0, 1], { ...clamp, easing: ease.in });
  return (
    <NdGrade look="ad" id="a307">
      <NdBg glow={[50, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <PaperNote x={140} y={200} at={-12} w={740} kicker="ЧЕРНОВИК · 2025" big="6 000 $" bigAt={w(249.96) - 2} strikeAt={w(251.84)} rot={-2} />
        <PaperNote x={1020} y={280} at={w(252.54) - 2} w={740} kicker="ЖУРНАЛ · 2026" big="4 600 $" bigAt={w(253.68) - 2} rot={1.5} />
      </AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${fall * 420}px) rotate(${fall * 8}deg)`, opacity: Math.max(0, 1 - fall * 1.6) }}>
        <BigNumber n="−1 400 $" x={960} y={640} at={w(255.78) - 2} size={150} anchor="center" color={ND.line} />
      </div>
      <Kicker text="ПОТЕРЯЛИСЬ ПО ДОРОГЕ" x={960} y={890} at={w(257.16) + 8} size={64} anchor="center" color={ND.line} />
    </NdGrade>
  );
};

// 3.08 «И всё это только про США.» — a US street (other trim of 1.19's clip); stamp «ТОЛЬКО США» on «США».
const Usa: React.FC = () => {
  const w = W("usa");
  return (
    <NdGrade look="office" id="a308" top={<><Darken a={0.3} /><Stamp text="ТОЛЬКО США" x={960} y={400} at={w(260.58)} size={130} color={ND.line} rot={-6} /></>}>
      <Footage src="nd/c3_usa.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
      {/* editor pass: two shop banners (Latin brand names) on the left building */}
      <BrandBlur keys={[[0, 628, 478, 220, 340, 0], [75, 612, 478, 220, 340, 0]]} blur={14} />
    </NdGrade>
  );
};

// 3.09 SP11 «И главное: вы не стали получать больше выпускника, который сидит рядом. По ранней версии работы, на той же должности человек без
// диплома обычно получал меньше.» — two desks side by side (green БЕЗ ДИПЛОМА / blue С ДИПЛОМОМ); pay bars grow on «на той же должности»,
// the green one settles lower on «получал меньше».
const DesksShot: React.FC = () => {
  const w = W("desks"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 331], [1, 1.03], clamp);
  return (
    <NdGrade look="ad" id="a309">
      <NdBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 60%" }}>
        <Desks at={-12} barsAt={w(268.62) - 2} shrinkAt={w(271.46)} />
        <Kicker text="МЕНЬШЕ" x={960} y={330} at={w(272.0) - 2} size={60} anchor="center" color={ND.line} />
      </AbsoluteFill>
      <Caption text="ВЫ НЕ СТАЛИ ПОЛУЧАТЬ БОЛЬШЕ ВЫПУСКНИКА" x={960} y={80} at={w(263.1) - 4} size={70} width={1760} anchor="center" hl="ВЫПУСКНИКА" out={w(266.94) - 6} />
      <Tag text="РАННЯЯ ВЕРСИЯ СТАТЬИ · ТА ЖЕ ДОЛЖНОСТЬ" x={960} y={115} at={w(267.14)} size={42} dot={ND.twin} anchor="center" />
    </NdGrade>
  );
};

// 3.10 «Учёные прямо пишут: отказ от требования снижает расходы на зарплату.» — hands counting money (real) + a paper quote card.
const Quote: React.FC = () => {
  const w = W("quote");
  return (
    <NdGrade look="office" id="a310" top={<>
      <Darken side="left" a={0.8} />
      <CitationCard x={140} y={220} at={w(273.42) - 2} w={900} rot={-1} kicker="УЧЁНЫЕ ПРЯМО ПИШУТ" big="«Отказ от требования снижает расходы на зарплату»" lines={["ранняя версия статьи, 2025"]} />
    </>}>
      <Footage src="nd/c3_cash.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 3.11 «Работа та же, а платить можно меньше.» — same hands, later trim.
const Less: React.FC = () => (
  <NdGrade look="office" id="a311" top={<><Darken side="bottom" a={0.65} />
    <Caption text="РАБОТА ТА ЖЕ. ПЛАТИТЬ МОЖНО МЕНЬШЕ" x={960} y={800} at={-4} size={88} width={1760} anchor="center" hl="МЕНЬШЕ" /></>}>
    <Footage src="nd/c3_cash2.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-12, 0]]} vignette={0} />
  </NdGrade>
);

// 3.12 «Казалось бы, бери таких людей. Но брать их больше почти не стали.» — an office copier corner, people pass out of focus (real, B/W).
const Papers: React.FC = () => {
  const w = W("papers");
  return (
    <NdGrade look="office" id="a312" top={<>
      <Darken side="bottom" a={0.65} />
      <Caption text="КАЗАЛОСЬ БЫ, БЕРИ ТАКИХ" x={960} y={820} at={4} size={92} width={1760} anchor="center" out={w(283.3) - 10} />
      <Caption text="НО БРАТЬ ПОЧТИ НЕ СТАЛИ" x={960} y={820} at={w(283.3) - 2} size={100} width={1760} anchor="center" hl="НЕ СТАЛИ" />
    </>}>
      <Footage src="nd/c3_papers.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
    </NdGrade>
  );
};

// 3.13 (no voice) the same corner, later trim → П2 flash into the ch.4 card.
const Tail: React.FC = () => (
  <NdGrade look="office" id="a313">
    <Footage src="nd/c3_papers2.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-14, 0]]} vignette={0} />
  </NdGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, q: Q, dice: Dice, twin3: Twin3, lens: Lens, error: ErrShot, pen: Pen, paper: Paper, usa: Usa, desks: DesksShot, quote: Quote, less: Less,
  papers: Papers, tail: Tail,
};
