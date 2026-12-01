// Look-dev board for the nd kit (stills at frames 0, 60, 149). Not part of the film.
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { NdBg, NdGrade } from "../lib/nd/Grade";
import { JobAd } from "../lib/nd/JobAd";
import { DeleteKey } from "../lib/nd/DeleteKey";
import { TwinPair } from "../lib/nd/Twins";
import { DotGrid } from "../lib/nd/DotGrid";
import { UsdRubTag } from "../lib/nd/Money";
import { IconRow } from "../lib/nd/Icons";
import { ND } from "../lib/nd/theme";

const Q: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 1920, height: 1080, transform: "scale(0.5)", transformOrigin: "0 0", overflow: "hidden" }}>{children}</div>
);
export const KitTest: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Q x={0} y={0}><NdGrade look="ad" id="k1"><NdBg />
        <JobAd x={160} y={140} at={0} hlAt={10} eraseAt={40} ghost />
        <DeleteKey x={1550} y={560} at={0} press={[40, 52, 64]} /></NdGrade></Q>
      <Q x={960} y={0}><NdGrade look="ad" id="k2"><NdBg />
        <TwinPair at={0} doors={{ at: 0, openAt: 40 }} walk={{ at: 50, dx: 120 }} /></NdGrade></Q>
      <Q x={0} y={540}><NdGrade look="ad" id="k3"><NdBg />
        <DotGrid x={160} y={200} at={0} n={700} cols={35} cell={40} litAt={40} />
        </NdGrade></Q>
      <Q x={960} y={540}><NdGrade look="ad" id="k4"><NdBg />
        <UsdRubTag x={140} y={140} at={0} usd="+4 600 $ в год" rub="≈ 31 500 ₽ в месяц" convertAt={40} />
        <IconRow y={860} at={[0, 6, 12, 18]} names={["diploma", "steth", "helmet", "bolt"]} labels={["ДИПЛОМ", "ВРАЧ", "ИНЖЕНЕР", "ЭЛЕКТРИК"]} colors={[ND.line, ND.law, ND.law, ND.open]} size={110} gap={300} /></NdGrade></Q>
      <div style={{ position: "absolute", left: 10, top: 10, color: "#fff", fontSize: 24 }}>{f}</div>
    </AbsoluteFill>
  );
};
