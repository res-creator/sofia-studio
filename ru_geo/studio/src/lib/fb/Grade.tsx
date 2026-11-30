// fb grades (copy of the idea of lib/bt/Grade.tsx with own looks). Wrap a whole shot (footage + in-scene graphics); neutral overlays
// (type, plates) go in `top` so they stay crisp and ungraded.
//   campus : warm autumn daylight, lifted amber highlights (students, campus, city, hands)
//   window : cool blue-grey, deeper vignette (windows, reflections, rain — «а свою?»)
//   network: neutral: vignette + fine grain only (the 2D graph world is already in palette)
//   paper  : warm lamp (notebook, self-check card, desk)
//   dusk   : soft golden-hour contrast (finale, silhouettes)
import React from "react";
import { AbsoluteFill } from "remotion";
import { Grain, Vignette } from "../Backgrounds";

export type FbLook = "campus" | "window" | "network" | "paper" | "dusk";
const F: Record<FbLook, string> = {
  campus: "contrast(1.05) saturate(1.05) brightness(1.02)",
  window: "contrast(1.06) saturate(0.85) brightness(0.97)",
  network: "none",
  paper: "contrast(1.05) saturate(1.04)",
  dusk: "contrast(1.08) saturate(1.08)",
};
const T: Record<FbLook, { hi: string; lo: string; vig: number }> = {
  campus: { hi: "rgba(255,214,160,0.10)", lo: "rgba(30,20,10,0.14)", vig: 0.25 },
  window: { hi: "rgba(190,220,255,0.08)", lo: "rgba(0,20,45,0.22)", vig: 0.38 },
  network: { hi: "rgba(0,0,0,0)", lo: "rgba(0,0,0,0)", vig: 0.42 },
  paper: { hi: "rgba(255,205,150,0.10)", lo: "rgba(40,20,5,0.16)", vig: 0.32 },
  dusk: { hi: "rgba(255,170,90,0.12)", lo: "rgba(30,10,20,0.18)", vig: 0.3 },
};
export const FbGrade: React.FC<{ look: FbLook; children: React.ReactNode; top?: React.ReactNode; id: string }> = ({ look, children, top, id }) => {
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
