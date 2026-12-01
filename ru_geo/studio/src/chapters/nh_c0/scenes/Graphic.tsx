import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { NhBg, NhGrade } from "../../../lib/nh/Grade";
import { FamilyTree, TreeNode, TreeEdge, QueueLadder, JP_QUEUES, RU_QUEUES } from "../../../lib/nh/Tree";
import { IconChip, Inventory } from "../../../lib/nh/Icons";
import { YenRubTag, AddressCard } from "../../../lib/nh/Money";
import { Kicker, Strike, Tag } from "../../../lib/nh/Type";
import { NH, clamp } from "../../../lib/nh/theme";
import { ROW } from "./Real";

// 0.04 «А теперь уберите из этой картины всех родных – ни детей, ни супруга, ни братьев.» — the motif row stays on top; under it YOUR family
// around «ВЫ» (all there from frame 0). On «всех родных» (local 72) the parents fade; then each named relative fades with a crimson ✕ on its
// word: ДЕТИ «детей» (104), СУПРУГ «супруга» (128), БРАТЬЯ «братьев» (154). Ends with ВЫ alone. Camera: slow push to ВЫ.
export const Remove: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 173], [1, 1.07], clamp);
  const nodes: TreeNode[] = [
    { id: "you", label: "ВЫ", x: 960, y: 640, at: -20, you: true, size: 56 },
    { id: "parents", label: "РОДИТЕЛИ", x: 960, y: 420, at: -20, gone: 74 },
    { id: "spouse", label: "СУПРУГ", x: 1390, y: 640, at: -20, cut: 128, gone: 136 },
    { id: "kids", label: "ДЕТИ", x: 960, y: 880, at: -20, cut: 104, gone: 112 },
    { id: "sibs", label: "БРАТЬЯ", x: 530, y: 640, at: -20, cut: 154, gone: 162 },
  ];
  const edges: TreeEdge[] = [{ a: "parents", b: "you", at: -30 }, { a: "you", b: "spouse", at: -30 }, { a: "you", b: "kids", at: -30 }, { a: "parents", b: "sibs", at: -30 }];
  return (
    <NhGrade look="tree" id="g04" top={<Inventory y={ROW.y} at={[-20, -20, -20, -20]} size={ROW.size} gap={ROW.gap} names={[...ROW.names]} />}>
      <NhBg glow={[50, 60]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 62%" }}>
        <FamilyTree nodes={nodes} edges={edges} />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 0.07 «За один финансовый год в казну ушло имущество людей, у которых не нашлось наследников – 129 миллиардов иен.» — 2D: tag «2024
// ФИНАНСОВЫЙ ГОД» on «финансовый год» (19); КАЗНА (bank) on «в казну» (53); the motif row flies into it on «имущество» (79); «НАСЛЕДНИКОВ НЕ
// НАШЛОСЬ» on «наследников» (149); ¥129 млрд lands on «129» (181) with its label.
export const Treasury: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 243], [1.0, 1.05], clamp);
  return (
    <NhGrade look="tree" id="g07" top={<>
      <Tag text="2024 ФИНАНСОВЫЙ ГОД" x={140} y={130} at={17} size={46} dot={NH.jp} />
      <Kicker text="НАСЛЕДНИКОВ НЕ НАШЛОСЬ" x={140} y={880} at={146} size={60} color={NH.cut} />
    </>}>
      <NhBg glow={[70, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "70% 50%" }}>
        <IconChip name="bank" label="КАЗНА" x={1440} y={520} at={50} size={220} color={NH.treasury} />
        <Inventory y={ROW.y + 330} at={[-20, -20, -20, -20]} size={ROW.size} gap={235} cx={560} names={[...ROW.names]} fly={{ at: 79, to: [1440, 470] }} />
        <YenRubTag x={140} y={330} at={181} yen="¥129 млрд" yenLabel="ушло в казну Японии · рекорд" size={130} />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 0.09 «Это не налог и не штраф. Это последний адресат, который по закону есть у каждого наследства. Казна.» — 2D: НАЛОГ (19) and ШТРАФ (43)
// (on screen from frame 0) are struck in crimson; the paper address label «КОМУ:» is there from frame 0; «ДЕТЯМ», «РОДНЫМ» are struck (117, 149);
// «КАЗНА» types in on «Казна» (199).
export const Address: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 221], [1.0, 1.05], clamp);
  return (
    <NhGrade look="tree" id="g09">
      <NhBg glow={[60, 50]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Kicker text="НАЛОГ" x={160} y={300} at={-12} size={110} />
        <Strike x={140} y={370} w={430} at={20} thick={20} color={NH.cut} />
        <Kicker text="ШТРАФ" x={160} y={520} at={-12} size={110} />
        <Strike x={140} y={590} w={440} at={44} thick={20} color={NH.cut} />
        <AddressCard x={900} y={300} at={-12} to="КАЗНА" typeAt={197} struck={[{ text: "ДЕТЯМ", at: 115 }, { text: "РОДНЫМ", at: 147 }]} w={820} size={130} />
      </AbsoluteFill>
    </NhGrade>
  );
};

// 0.11 «В Японии ваш двоюродный брат по закону вам не наследник. В России наследником может оказаться даже пасынок.» — 2D split: ЯПОНИЯ
// ladder (spouse + 3 lines) is there from frame 0, the crimson cut line «ДВОЮРОДНЫЕ ✕» lands on «не наследник» (105); РОССИЯ ladder grows
// 7 rows from «России» (131), the 7th (ОТЧИМ, МАЧЕХА, ПАСЫНКИ, amber) on «пасынок» (205).
export const Trees: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 235], [1.0, 1.04], clamp);
  return (
    <NhGrade look="tree" id="g11">
      <NhBg glow={[50, 40]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <QueueLadder x={110} y={140} at={-10} title="ЯПОНИЯ" titleColor={NH.jp} rows={JP_QUEUES([-10, -8, -6, -4])} w={850} rowH={100}
          cutAfter={4} cutAt={100} cutLabel="ДВОЮРОДНЫЕ: НЕ НАСЛЕДНИКИ" />
        <QueueLadder x={1010} y={140} at={128} title="РОССИЯ" titleColor={NH.ru} rows={RU_QUEUES([131, 141, 151, 161, 171, 181, 203])} w={800} rowH={100} />
      </AbsoluteFill>
    </NhGrade>
  );
};
