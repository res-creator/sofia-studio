// cl: OUR neutral bank card (no network marks, no bank name, no Latin, no contactless logo). A blue gradient plate + a gold chip +
// masked digits. `tapAt` makes it swing down onto whatever is under it (a terminal) and back; `dim` greys it (card refused).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { CL, clamp, ease } from "./theme";

export const CardFace: React.FC<{ w?: number; dim?: number; tint?: [string, string] }> = ({ w = 520, dim = 0, tint = [CL.card, CL.cardDeep] }) => {
  const h = w * 0.63, s = w / 520;
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 30 * s, overflow: "hidden", background: `linear-gradient(135deg, ${tint[0]} 0%, ${tint[1]} 100%)`,
      boxShadow: "0 24px 60px rgba(0,0,0,.55)", border: `${2 * s}px solid rgba(255,255,255,.28)`, filter: dim ? `grayscale(${dim}) brightness(${1 - 0.4 * dim})` : undefined }}>
      <div style={{ position: "absolute", left: -w * 0.2, top: -h * 0.6, width: w * 0.9, height: h * 1.4, borderRadius: "50%", background: "rgba(255,255,255,.10)" }} />
      <div style={{ position: "absolute", left: 50 * s, top: 92 * s, width: 84 * s, height: 64 * s, borderRadius: 12 * s, background: `linear-gradient(135deg, #FFE7A3, ${CL.cash} 50%, ${CL.cashDeep})` }}>
        <div style={{ position: "absolute", left: "33%", top: 0, bottom: 0, borderLeft: `${2 * s}px solid rgba(0,0,0,.25)`, borderRight: `${2 * s}px solid rgba(0,0,0,.25)`, width: "33%" }} />
      </div>
      <div style={{ position: "absolute", left: 50 * s, bottom: 52 * s, fontFamily: FONT.head, fontWeight: 700, fontSize: 40 * s, color: "rgba(255,255,255,.85)", letterSpacing: 4 * s,
        fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>•••• •••• •••• 2026</div>
    </div>
  );
};

export const BankCard: React.FC<{ x: number; y: number; at?: number; w?: number; rot?: number; tapAt?: number; dim?: number }> = ({ x, y, at = -100, w = 520, rot = -8, tapAt, dim = 0 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const tap = tapAt !== undefined ? interpolate(f, [tapAt, tapAt + 8, tapAt + 16, tapAt + 28], [0, 1, 1, 0], { ...clamp, easing: ease.inOut }) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, k * 1.5),
      transform: `translate(-50%,-50%) translateY(${(1 - k) * 60 + tap * 90}px) rotate(${rot + tap * 6}deg) scale(${(0.85 + 0.15 * k) * (1 - 0.06 * tap)})` }}>
      <CardFace w={w} dim={dim} />
    </div>
  );
};
