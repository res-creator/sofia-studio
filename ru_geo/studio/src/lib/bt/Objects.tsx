// Small 2D objects composited INTO footage:
//   Puffs2D     — breath puffs (soft white-teal blobs) leaving screen points (people's mouths in a crowd, a runner, a stadium);
//                 deterministic from the frame; `rate` = puffs per second per emitter (faster = harder breathing).
//   Thermometer — a glass thermometer whose column moves only by `level` (0..1); for «почти не греют» it stays put.
//   Envelope2D  — kraft envelope that slides in with the invoice peeking out (for 2D shots; 3D lives in Invoice3D).
import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { FONT, ease } from "../theme";
import { BT, clamp } from "./theme";

export const Puffs2D: React.FC<{ points: [number, number][]; rate?: number; dir?: [number, number]; size?: number; life?: number; color?: string; opacity?: number; seed?: string }> = ({
  points, rate = 0.8, dir = [0, -120], size = 60, life = 2.2, color = "221,243,246", opacity = 0.5, seed = "p",
}) => {
  const f = useCurrentFrame(); const t = f / 30;
  const els: React.ReactNode[] = [];
  points.forEach(([x, y], i) => {
    const per = 1 / rate, ph = random(`${seed}${i}`) * per;
    for (let p = 0; p < Math.ceil(life / per) + 1; p++) {
      const birth = (Math.floor((t + ph) / per) - p) * per - ph, age = t - birth;
      if (age < 0 || age > life) continue;
      const u = age / life, go = 1 - Math.pow(1 - u, 2);
      for (let j = 0; j < 3; j++) {
        const jx = (random(`${seed}x${i}${p}${j}`) - 0.5) * size * (0.5 + u), jy = (random(`${seed}y${i}${p}${j}`) - 0.5) * size * 0.5;
        const r = size * (0.35 + 1.1 * Math.sqrt(u)) * (0.7 + 0.5 * random(`${seed}r${j}`));
        els.push(<div key={`${i}-${p}-${j}`} style={{ position: "absolute", left: x + dir[0] * go + jx - r, top: y + dir[1] * go + jy - r, width: r * 2, height: r * 2, borderRadius: "50%",
          background: `radial-gradient(circle, rgba(${color},${opacity * Math.min(1, age / 0.15) * Math.pow(1 - u, 1.5)}) 0%, rgba(${color},0) 70%)` }} />);
      }
    }
  });
  return <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>{els}</div>;
};

export const Thermometer: React.FC<{ x: number; y: number; h?: number; level: number; at?: number; label?: string }> = ({ x, y, h = 560, level, at = -10, label }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.out });
  const w = h * 0.12, bulb = w * 1.9;
  return (
    <div style={{ position: "absolute", left: x - bulb / 2, top: y, width: bulb, height: h + bulb * 0.8, opacity: k, transform: `translateY(${(1 - k) * 60}px)` }}>
      <div style={{ position: "absolute", left: (bulb - w) / 2, top: 0, width: w, height: h, borderRadius: w / 2, background: "rgba(255,255,255,.22)", border: "4px solid rgba(255,255,255,.85)",
        boxShadow: "0 10px 30px rgba(0,0,0,.4), inset 0 0 12px rgba(255,255,255,.3)" }} />
      {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: (bulb + w) / 2 + 6, top: h * 0.1 + i * h * 0.095, width: i % 2 ? 22 : 38, height: 4, background: "rgba(255,255,255,.8)" }} />)}
      <div style={{ position: "absolute", left: (bulb - w * 0.45) / 2, bottom: bulb * 0.7, width: w * 0.45, height: (h - w) * level + w, borderRadius: w, background: BT.bad }} />
      <div style={{ position: "absolute", left: 0, bottom: 0, width: bulb, height: bulb, borderRadius: "50%", background: `radial-gradient(circle at 35% 35%, #ff8a8f, ${BT.bad} 60%, #9b1c26)`,
        border: "4px solid rgba(255,255,255,.85)", boxShadow: "0 10px 30px rgba(0,0,0,.45)" }} />
      {label && <div style={{ position: "absolute", left: bulb + 30, top: h * 0.5, fontFamily: FONT.head, fontWeight: 800, fontSize: 44, color: "#fff", whiteSpace: "nowrap", textShadow: "0 3px 12px rgba(0,0,0,.9)" }}>{label}</div>}
    </div>
  );
};
