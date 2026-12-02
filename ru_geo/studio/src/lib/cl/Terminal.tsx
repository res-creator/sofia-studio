// cl SIGNATURE 1: OUR PAYMENT TERMINAL + OUR ATM (drawn, no brand, no bank names, no Latin, no card network marks).
//   PayTerminal — re-export of lib/io/Terminal (amount → tapAt card slides in → thinkAt «Связь с банком…» → failAt red | okAt green «ОДОБРЕНО»).
//   ClTerminal  — the episode's terminal: PayTerminal with the cold-open defaults (amount «4 870 ₽», fail text «НЕТ СВЯЗИ»). The cold open
//                 and the finale (c8 «Вернёмся на ту кассу») use the SAME terminal (same x/y/h/tilt as chapters/cl_c0 shot 0.01 «till»).
//   Atm         — a wall ATM: lit strip (no logo), screen states idle «Выдача наличных» → thinkAt «Подождите…» → failAt red (failText, default
//                 «НЕ РАБОТАЕТ»); keypad, card slot, cash slot; `dispenseAt` slides a few generic notes out of the slot.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { CL, clamp, ease } from "./theme";
import { Icon } from "./Icons";
import { PayTerminal } from "../io/Terminal";
import { NoteFace, NoteKind } from "./Cash";
export { PayTerminal };

export const ClTerminal: React.FC<React.ComponentProps<typeof PayTerminal>> = (p) => <PayTerminal amount="4 870 ₽" failText={"НЕТ\nСВЯЗИ"} {...p} />;

export const Atm: React.FC<{ x: number; y: number; h?: number; at?: number; thinkAt?: number; failAt?: number; failText?: string; dispenseAt?: number; kind?: NoteKind; tilt?: number }> = ({
  x, y, h = 820, at = -100, thinkAt, failAt, failText = "НЕ\nРАБОТАЕТ", dispenseAt, kind = "neutral", tilt = 0 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const s = h / 820;
  const fail = failAt !== undefined && f >= failAt;
  const think = thinkAt !== undefined && f >= thinkAt && !fail;
  const fp = failAt !== undefined ? interpolate(f, [failAt, failAt + 8], [0, 1], { ...clamp, easing: ease.back }) : 0;
  const dz = dispenseAt !== undefined ? interpolate(f, [dispenseAt, dispenseAt + 20], [0, 1], { ...clamp, easing: ease.out }) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 560, height: 820, transform: `translate(-50%,-50%) rotate(${tilt}deg) scale(${s * (0.85 + 0.15 * k)})`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 36, background: "linear-gradient(170deg, #4A5262, #1E232D)", border: "3px solid #5A6478", boxShadow: "0 40px 90px rgba(0,0,0,.6)" }} />
      <div style={{ position: "absolute", left: 40, top: 28, width: 480, height: 26, borderRadius: 13, background: fail ? "#5A2630" : "#2E4A78", boxShadow: fail ? undefined : `0 0 30px ${CL.cardDim}` }} />
      <div style={{ position: "absolute", left: 60, top: 82, width: 440, height: 300, borderRadius: 22, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center",
        background: fail ? "#2A1218" : CL.screen, border: `3px solid ${fail ? CL.off : CL.screenEdge}`, boxShadow: fail ? `0 0 40px ${CL.offDim}` : undefined }}>
        {fail ? <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, transform: `scale(${0.7 + 0.3 * fp})` }}>
          <Icon name="cross" size={84} color={CL.off} width={12} />
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: CL.off, textAlign: "center", lineHeight: 1.1, whiteSpace: "pre-line" }}>{failText}</div></div>
          : think ? <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <svg width={96} height={96} viewBox="-50 -50 100 100"><circle r={38} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth={9} />
              <circle r={38} fill="none" stroke={CL.card} strokeWidth={9} strokeLinecap="round" strokeDasharray="60 200" transform={`rotate(${f * 14})`} /></svg>
            <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: CL.screenText }}>Подождите…</div></div>
          : <div style={{ textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: CL.screenText, lineHeight: 1.25 }}>Выдача<br />наличных</div>}
      </div>
      <div style={{ position: "absolute", left: 380, top: 420, width: 110, height: 18, borderRadius: 9, background: "#0B0E14", boxShadow: "inset 0 3px 8px #000" }} />
      {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: "absolute", left: 80 + (i % 3) * 86, top: 410 + Math.floor(i / 3) * 64, width: 70, height: 48, borderRadius: 12,
        background: i === 11 ? "#2F6B45" : i === 9 ? "#6B2F38" : "#2A313F", border: "2px solid #3E485C" }} />)}
      <div style={{ position: "absolute", left: 90, top: 700, width: 380, height: 40, borderRadius: 12, background: "#07090D", boxShadow: "inset 0 6px 14px #000", overflow: "visible" }}>
        {dz > 0 && <div style={{ position: "absolute", left: 30, top: -130 + 160 * dz, opacity: Math.min(1, dz * 3), transform: `rotate(${3 * dz}deg)` }}>
          <NoteFace w={320} kind={kind} value="" unit="" /></div>}
      </div>
    </div>
  );
};
