import { AbsoluteFill } from "remotion";
import { Footage } from "../../../lib/Footage";
import { NdGrade, Darken } from "../../../lib/nd/Grade";
import { DotGrid } from "../../../lib/nd/DotGrid";
import { BigNumber, Caption, Kicker, OutlineText, Tag } from "../../../lib/nd/Type";
import { ND } from "../../../lib/nd/theme";

// 0.01 «Вы открываете вакансию мечты.» — hands on a laptop at night (real, no screen content visible). Kicker on «мечты» (2.72 s → 78).
export const Laptop: React.FC = () => (
  <NdGrade look="night" id="g01" top={<>
    <Darken side="bottom" a={0.55} />
    <Caption text="ВАКАНСИЯ МЕЧТЫ" x={140} y={840} at={76} size={92} width={1500} hl="МЕЧТЫ" />
  </>}>
    <Footage src="nd/c0_laptop.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </NdGrade>
);

// 0.03 «Теперь представьте:» — a finger presses a key (real, close-up; startFrom so the press lands inside the shot).
export const Key: React.FC = () => (
  <NdGrade look="night" id="g03">
    <Footage src="nd/c0_key.mp4" startFrom={28} scale={[1.08, 1.14]} pan={[[0, 0], [-10, 6]]} vignette={0} />
  </NdGrade>
);

// 0.05 «Те, кого после этого взяли, получали» — an office corridor, people walk in (real, faces far/blurred). Tag «ВЗЯЛИ БЕЗ ДИПЛОМА» on «взяли» (13.74 → 32).
export const Hired: React.FC = () => (
  <NdGrade look="office" id="g05" top={<>
    <Darken side="bottom" a={0.55} />
    <Tag text="ВЗЯЛИ БЕЗ ДИПЛОМА" x={140} y={880} at={30} size={56} dot={ND.open} />
  </>}>
    <Footage src="nd/c0_office.mp4" scale={[1.03, 1.1]} pan={[[0, 0], [0, -10]]} vignette={0} />
  </NdGrade>
);

// 0.06 «…в среднем примерно на 4 600 долларов в год больше, чем похожие люди без диплома.» — counting dollar bills (real, hands only).
// +4 600 $ В ГОД lands on «4600» (16.10 → local 13); label on «похожие люди» (18.88 → 102).
export const Cash: React.FC = () => (
  <NdGrade look="office" id="g06" top={<>
    <Darken side="left" a={0.72} />
    <BigNumber n="+4 600 $" x={140} y={300} at={12} size={190} label="в год, в среднем · США" labelSize={48} />
    <Kicker text="БОЛЬШЕ, ЧЕМ У ПОХОЖИХ ЛЮДЕЙ БЕЗ ДИПЛОМА" x={140} y={620} at={100} size={46} color="#fff" />
  </>}>
    <Footage src="nd/c0_cash.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
  </NdGrade>
);

// 0.08 «Это не мнение блогера. Это новое» — pages of a printed paper turn (real). «НЕ МНЕНИЕ БЛОГЕРА» from frame 4, struck on «блогера» (28.70 → 26).
export const Pages: React.FC = () => (
  <NdGrade look="paper" id="g08" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="НЕ МНЕНИЕ БЛОГЕРА" x={960} y={830} at={2} size={96} width={1700} anchor="center" hl="БЛОГЕРА" />
  </>}>
    <Footage src="nd/c0_pages.mp4" startFrom={50} scale={[1.05, 1.12]} pan={[[0, 0], [-16, 0]]} vignette={0} />
  </NdGrade>
);

// 0.10 «Но в той же статье есть подвох.» — the same office corridor, later trim (empty corridor, glass doors). Caption on «подвох» (39.66 → 75).
export const Catch: React.FC = () => (
  <NdGrade look="office" id="g10" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="ЕСТЬ ПОДВОХ" x={960} y={830} at={72} size={110} width={1700} anchor="center" hl="ПОДВОХ" />
  </>}>
    <Footage src="nd/c0_office.mp4" startFrom={45} scale={[1.12, 1.04]} pan={[[0, 0], [0, 0]]} vignette={0} />
  </NdGrade>
);

// 0.12 «По всей Америке набралось меньше одного лишнего человека без диплома на 700 наймов.» — 700 person-dots over a blurred crowd (real,
// slowed). Grid fills from frame −10 (on screen at frame 0); ONE dot turns green on «одного» (48.60 → 66); «1 ИЗ 700» on «700» (51.42 → 150).
export const Dots: React.FC = () => (
  <NdGrade look="office" id="g12" top={<>
    <AbsoluteFill style={{ background: "rgba(6,9,13,.72)" }} />
    <Tag text="ВСЯ АМЕРИКА" x={140} y={110} at={-10} size={50} dot={ND.twin} />
    <DotGrid x={130} y={200} at={-24} n={700} cols={28} cell={32} fill={20} lit={[389]} litAt={66} />
    <BigNumber n="1 из 700" x={1450} y={400} at={148} size={160} anchor="center" label="лишний без диплома на 700 наймов в США за год" labelSize={42} labelWidth={680} />
  </>}>
    <Footage src="nd/c0_crowd.mp4" scale={[1.03, 1.08]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </NdGrade>
);

// 0.13 «Почему компании стёрли строчку, но не открыли дверь?» — an old padlocked door (real). Caption on «не открыли дверь» (55.46 → 92).
export const Locked: React.FC = () => (
  <NdGrade look="work" id="g13" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="СТРОЧКУ СТЁРЛИ. А ДВЕРЬ?" x={960} y={820} at={20} size={96} width={1700} anchor="center" hl="ДВЕРЬ?" />
  </>}>
    <Footage src="nd/c0_door.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-14, 0]]} vignette={0} />
  </NdGrade>
);

// 0.15 «И на какую работу без диплома вас не пустят даже с золотыми руками?» — a carpenter planes wood (real, hands). Caption on «золотыми» (62.22 → 94).
export const Hands: React.FC = () => (
  <NdGrade look="work" id="g15" top={<>
    <Darken side="bottom" a={0.6} />
    <Caption text="ДАЖЕ С ЗОЛОТЫМИ РУКАМИ?" x={960} y={830} at={86} size={92} width={1700} anchor="center" hl="ЗОЛОТЫМИ РУКАМИ?" />
  </>}>
    <Footage src="nd/c0_hands.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -12]]} vignette={0} />
  </NdGrade>
);

// 0.16 (no voice) title over the blurred crowd (later trim of the same clip) → П2 flash into the ch.1 card.
export const Title: React.FC = () => (
  <NdGrade look="office" id="g16" top={<>
    <AbsoluteFill style={{ background: "rgba(6,8,12,.55)" }} />
    <OutlineText text="ТРЕБОВАТЬ ДИПЛОМ ПЕРЕСТАЛИ." size={92} x={960} y={350} width={1760} start={-6} dur={8} stroke={5} glow={1} />
    <OutlineText text="А БЕЗ ДИПЛОМА" size={92} x={960} y={480} width={1760} start={-3} dur={8} stroke={5} glow={1} />
    <OutlineText text="ВСЁ РАВНО НЕ БЕРУТ" size={92} x={960} y={610} width={1760} start={0} dur={8} stroke={5} glow={1} color={ND.line} />
  </>}>
    <Footage src="nd/c0_crowd.mp4" startFrom={175} scale={[1.04, 1.1]} vignette={0} />
  </NdGrade>
);
