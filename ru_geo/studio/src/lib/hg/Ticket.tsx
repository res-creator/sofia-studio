// Queue ticket / «талон к врачу» printed on thermal paper, sliding out of a terminal slot (Russia bridge, Chinese 号 tickets too).
//   <TalonPrint x={760} y={170} w={420} at={0} lines={[...]} />
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT, ease } from "../theme";
import { clamp } from "./theme";

export type TalonLine = { t: string; size?: number; bold?: boolean; big?: boolean; gap?: number; mono?: boolean };

export const TalonPrint: React.FC<{ x: number; y: number; w?: number; at?: number; dur?: number; lines: TalonLine[]; paperH?: number; slot?: boolean; rot?: number }> = ({
  x, y, w = 440, at = 0, dur = 40, lines, paperH = 760, slot = true, rot = 0,
}) => {
  const f = useCurrentFrame();
  // paper feed: steps like a real printer (stutter), then a little drop when torn
  const raw = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.out });
  const feed = raw - 0.015 * Math.max(0, Math.sin(f * 1.9)) * (raw < 1 ? 1 : 0);
  const shown = paperH * Math.max(0.06, feed);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w + 80, transform: `rotate(${rot}deg)` }}>
      <div style={{ position: "absolute", left: 40, top: 30, width: w, height: shown, overflow: "hidden", filter: "drop-shadow(0 26px 24px rgba(0,0,0,.45))" }}>
        <div style={{ position: "absolute", left: 0, bottom: 0, width: w, height: paperH, background: "linear-gradient(90deg,#ECEAE4,#FBFAF7 18%,#FFFFFF 50%,#F6F4EF 85%,#E5E2DA)",
          padding: "40px 34px", boxSizing: "border-box", color: "#1A1A1A" }}>
          {lines.map((l, i) => (
            <div key={i} style={{ fontFamily: l.mono ? "'DejaVu Sans Mono', monospace" : l.big ? FONT.head : FONT.small, fontWeight: l.bold || l.big ? 900 : 600,
              fontSize: l.size ?? (l.big ? 150 : 38), lineHeight: l.big ? 1.0 : 1.2, textAlign: "center", marginTop: l.gap ?? 10, opacity: 0.92,
              letterSpacing: l.big ? -2 : 0.5, filter: "blur(0.3px)" }}>{l.t}</div>
          ))}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 14, background: "repeating-linear-gradient(90deg, transparent 0 12px, rgba(0,0,0,.08) 12px 14px)" }} />
        </div>
      </div>
      {slot && (
        <div style={{ position: "absolute", left: 0, top: 0, width: w + 80, height: 56, borderRadius: 14, background: "linear-gradient(180deg,#5b636c,#2a2f35 60%,#1b1f23)",
          boxShadow: "0 10px 24px rgba(0,0,0,.5), inset 0 2px 0 rgba(255,255,255,.25)" }}>
          <div style={{ position: "absolute", left: 30, right: 30, top: 24, height: 10, borderRadius: 5, background: "#07080a", boxShadow: "inset 0 3px 4px rgba(0,0,0,.9)" }} />
        </div>
      )}
    </div>
  );
};
