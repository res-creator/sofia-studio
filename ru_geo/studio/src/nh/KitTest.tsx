// Look-dev board for the nh kit (stills at frames 0, 60, 149). Not part of the film.
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { NhBg, NhGrade } from "../lib/nh/Grade";
import { FamilyTree, JP_TREE, QueueLadder, JP_QUEUES, RU_QUEUES } from "../lib/nh/Tree";
import { EstatePath } from "../lib/nh/EstatePath";
import { JapanMap } from "../lib/nh/JapanMap";
import { YenRubTag, AddressCard } from "../lib/nh/Money";
import { Inventory } from "../lib/nh/Icons";

const Q: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 1920, height: 1080, transform: "scale(0.5)", transformOrigin: "0 0", overflow: "hidden" }}>{children}</div>
);
export const KitTest: React.FC = () => {
  const f = useCurrentFrame();
  const t = JP_TREE({ you: 0, spouse: 8, kids: 16, parents: 24, sibs: 32, nephews: 40, cousins: 48, cousinsCut: 70 });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Q x={0} y={0}><NhGrade look="tree" id="k1"><NhBg /><FamilyTree nodes={t.nodes} edges={t.edges} /></NhGrade></Q>
      <Q x={960} y={0}><NhGrade look="tree" id="k2"><NhBg />
        <QueueLadder x={120} y={120} at={0} title="ЯПОНИЯ" titleColor="#E4572E" rows={JP_QUEUES([0, 6, 12, 18])} cutAfter={4} cutAt={40} w={860} />
        <QueueLadder x={1040} y={120} at={0} title="РОССИЯ" titleColor="#5B8FE0" rows={RU_QUEUES([10, 16, 22, 28, 34, 40, 46])} w={800} rowH={100} /></NhGrade></Q>
      <Q x={0} y={540}><NhGrade look="tree" id="k3"><NhBg />
        <EstatePath at={0} progress={[[20, 0], [140, 0.82]]} months={{ a: 0.4, b: 0.6, n: 6, at: 60 }}
          stations={[{ label: "СУД", sub: "заявление", at: 6, icon: "court" }, { label: "УПРАВЛЯЮЩИЙ", at: 20, icon: "doc" }, { label: "ОБЪЯВЛЕНИЕ", sub: "≥ 6 мес", at: 34 },
            { label: "ДОЛГИ, НАЛОГИ", at: 60 }, { label: "3 МЕСЯЦА", sub: "«был рядом»", at: 80, color: "#6CCB8E" }, { label: "КАЗНА", at: 100, icon: "bank", color: "#8FB3D9" }]} />
        <Inventory y={160} at={[0, 4, 8, 12]} size={90} gap={240} gone={[undefined, 50, undefined, 70]} /></NhGrade></Q>
      <Q x={960} y={540}><NhGrade look="tree" id="k4"><NhBg />
        <JapanMap at={0} zoom={[{ f: 40, cx: 960, cy: 540, s: 1 }, { f: 110, cx: 1060, cy: 690, s: 3 }]}
          pins={[{ lon: 139.69, lat: 35.69, label: "ТОКИО", at: 20 }, { lon: 139.67, lat: 35.28, label: "ЙОКОСУКА", at: 30, side: "left" }]} />
        <YenRubTag x={110} y={120} at={0} yen="¥129 млрд" rub="≈ 67 млрд ₽" convertAt={30} size={96} />
        <AddressCard x={1050} y={650} at={10} to="КАЗНА" struck={[{ text: "ДЕТЯМ", at: 30 }, { text: "РОДНЫМ", at: 40 }]} w={720} size={96} /></NhGrade></Q>
      <div style={{ position: "absolute", left: 10, top: 10, color: "#fff", fontSize: 24 }}>{f}</div>
    </AbsoluteFill>
  );
};
