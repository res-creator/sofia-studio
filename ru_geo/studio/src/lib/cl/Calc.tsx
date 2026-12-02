// cl: OUR calculator (drawn, no brand). The display shows `keys` = [[frame, text]] — the latest key whose frame ≤ now is shown; text appears
// WHOLE (no flap). The cold open shows «? ? ? ? ?» (five digits, «пятизначное число»); c5 shows «17 000» on «около семнадцати тысяч».
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { CL, clamp, ease } from "./theme";

export const Calculator: React.FC<{ x: number; y: number; h?: number; at?: number; keys: [number, string][]; tilt?: number; color?: string; glowAt?: number }> = ({
  x, y, h = 760, at = -100, keys, tilt = 3, color = CL.screenText, glowAt }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const cur = keys.filter(([a]) => f >= a).slice(-1)[0];
  const pop = cur ? interpolate(f, [cur[0], cur[0] + 6], [0.85, 1], { ...clamp, easing: ease.back }) : 1;
  const press = cur ? Math.floor((cur[0] * 7) % 16) : -1;
  const pressOn = cur ? f - cur[0] < 5 : false;
  const glow = glowAt !== undefined ? interpolate(f, [glowAt, glowAt + 6, glowAt + 40], [0, 1, 0.35], clamp) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 460, height: 760, transform: `translate(-50%,-50%) rotate(${tilt}deg) scale(${(h / 760) * (0.85 + 0.15 * k)})`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 44, background: "linear-gradient(165deg, #3A4050, #191D26)", border: "3px solid #4C566A", boxShadow: "0 40px 90px rgba(0,0,0,.6)" }} />
      <div style={{ position: "absolute", left: 34, top: 40, width: 392, height: 170, borderRadius: 20, background: "#0B1A14", border: "3px solid #24362C",
        boxShadow: `inset 0 6px 18px rgba(0,0,0,.6), 0 0 ${50 * glow}px ${CL.cash}`, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 28px", boxSizing: "border-box" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 92, color, letterSpacing: 2, transform: `scale(${pop})`, transformOrigin: "100% 50%", whiteSpace: "nowrap",
          fontVariantNumeric: "tabular-nums", textShadow: `0 0 18px ${color}55` }}>{cur ? cur[1] : "0"}</div>
      </div>
      {Array.from({ length: 16 }, (_, i) => <div key={i} style={{ position: "absolute", left: 40 + (i % 4) * 96, top: 250 + Math.floor(i / 4) * 116, width: 80, height: 92, borderRadius: 18,
        background: i % 4 === 3 ? "#7A5A1E" : "#2A303D", border: "2px solid #3E475A", transform: pressOn && i === press ? "translateY(5px)" : undefined,
        boxShadow: pressOn && i === press ? "inset 0 4px 10px rgba(0,0,0,.6)" : "0 6px 0 #11141B" }} />)}
    </div>
  );
};
