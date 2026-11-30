// bt grades (copy of the idea of lib/ws/Grade.tsx with own looks). Wrap a whole shot (footage + in-scene graphics), neutral
// overlays go in `top` so type stays crisp and ungraded.
//   air    : cool clean daylight, slightly lifted shadows, teal-blue tint in the shadows (breath / people / cities)
//   paper  : warm lamp, amber highlights, deeper vignette (invoice, receipts, desk)
//   fossil : dusky, orange highlights, desaturated shadows (fuel, chimneys, jets)
//   field  : golden warm (wheat, bread, cows, the loop)
//   data   : neutral: vignette + fine grain only (graphics already in palette)
import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain, Vignette } from "../Backgrounds";

export type BtLook = "air" | "paper" | "fossil" | "field" | "data";
const F: Record<BtLook, string> = {
  air: "contrast(1.05) saturate(1.02) brightness(1.02)",
  paper: "contrast(1.05) saturate(1.04)",
  fossil: "contrast(1.1) saturate(0.85) brightness(0.96)",
  field: "contrast(1.05) saturate(1.1) brightness(1.02)",
  data: "none",
};
const T: Record<BtLook, { hi: string; lo: string; vig: number }> = {
  air: { hi: "rgba(220,240,255,0.08)", lo: "rgba(0,40,70,0.16)", vig: 0.22 },
  paper: { hi: "rgba(255,205,150,0.10)", lo: "rgba(40,20,5,0.18)", vig: 0.35 },
  fossil: { hi: "rgba(255,150,70,0.10)", lo: "rgba(10,10,12,0.25)", vig: 0.4 },
  field: { hi: "rgba(255,200,110,0.12)", lo: "rgba(40,25,0,0.12)", vig: 0.25 },
  data: { hi: "rgba(0,0,0,0)", lo: "rgba(0,0,0,0)", vig: 0.45 },
};
export const BtGrade: React.FC<{ look: BtLook; children: React.ReactNode; top?: React.ReactNode; id: string }> = ({ look, children, top, id }) => {
  const t = T[look];
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ filter: F[look] }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ background: t.hi, mixBlendMode: "soft-light", pointerEvents: "none" }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${t.lo}, rgba(0,0,0,0) 50%, ${t.lo})`, mixBlendMode: "multiply", pointerEvents: "none" }} />
      <Vignette strength={t.vig} />
      <Grain id={id} opacity={0.03} />
      {top}
    </AbsoluteFill>
  );
};
