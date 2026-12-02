// io SIGNATURE 3: OUR PAYMENT TERMINAL — a drawn card reader (no brand, no bank names, no Latin). Screen states by frame:
//   amount (from frame 0) → card tap at `tapAt` (a card slides in) → «Связь с банком…» spinner at `thinkAt` → `failAt` red «НЕТ СВЯЗИ С БАНКОМ»
//   (+ the screen dims) or `okAt` green «ОДОБРЕНО». ATM variant: <PayTerminal atm /> (cash slot, «Банкомат не работает»).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { IO, clamp, ease } from "./theme";
import { Icon } from "./Icons";

export const PayTerminal: React.FC<{ x: number; y: number; h?: number; at?: number; amount?: string; tapAt?: number; thinkAt?: number; failAt?: number; okAt?: number;
  atm?: boolean; tilt?: number; failText?: string }> = ({ x, y, h = 760, at = -100, amount = "1 240 ₽", tapAt, thinkAt, failAt, okAt, atm = false, tilt = -4, failText }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const s = h / 760;
  const tap = tapAt !== undefined ? interpolate(f, [tapAt, tapAt + 10, tapAt + 18, tapAt + 30], [0, 1, 1, 0], { ...clamp, easing: ease.inOut }) : 0;
  const thinking = thinkAt !== undefined && f >= thinkAt && !(failAt !== undefined && f >= failAt) && !(okAt !== undefined && f >= okAt);
  const fail = failAt !== undefined && f >= failAt; const ok = okAt !== undefined && f >= okAt;
  const pop = (a?: number) => a !== undefined ? interpolate(f, [a, a + 8], [0, 1], { ...clamp, easing: ease.back }) : 0;
  const msg = (t: string, c: string, icon: "cross" | "check", v: number) => <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, transform: `scale(${0.7 + 0.3 * v})` }}>
    <Icon name={icon} size={90} color={c} width={12} /><div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 40, color: c, textAlign: "center", lineHeight: 1.1, whiteSpace: "pre-line" }}>{t}</div></div>;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 420, height: 760, transform: `translate(-50%,-50%) rotate(${tilt}deg) scale(${s * (0.8 + 0.2 * k)})`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 56, background: "linear-gradient(165deg, #3A4252, #171C26)", border: "3px solid #4A5468", boxShadow: "0 40px 90px rgba(0,0,0,.6)" }} />
      <div style={{ position: "absolute", left: 34, top: 40, width: 352, height: 300, borderRadius: 26, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center",
        background: fail ? "#2A1218" : ok ? "#10261A" : IO.screen, border: `3px solid ${fail ? IO.off : ok ? IO.works : IO.screenEdge}`, boxShadow: fail ? `0 0 40px ${IO.offDim}` : undefined }}>
        {fail ? msg(failText ?? "НЕТ СВЯЗИ\nС БАНКОМ", IO.off, "cross", pop(failAt)) : ok ? msg("ОДОБРЕНО", IO.works, "check", pop(okAt)) : thinking ?
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <svg width={100} height={100} viewBox="-50 -50 100 100"><circle r={38} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth={9} />
              <circle r={38} fill="none" stroke={IO.net} strokeWidth={9} strokeLinecap="round" strokeDasharray="60 200" transform={`rotate(${f * 14})`} /></svg>
            <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 36, color: IO.screenText }}>Связь с банком…</div></div> :
          <div style={{ textAlign: "center" }}><div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 34, color: IO.screenDim }}>{atm ? "Вставьте карту" : "К оплате"}</div>
            {!atm && <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 72, color: "#fff", marginTop: 8, whiteSpace: "nowrap" }}>{amount}</div>}</div>}
      </div>
      {atm ? <div style={{ position: "absolute", left: 80, top: 420, width: 260, height: 26, borderRadius: 13, background: "#0B0E14", boxShadow: "inset 0 4px 10px #000" }} /> :
        Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: "absolute", left: 70 + (i % 3) * 100, top: 390 + Math.floor(i / 3) * 84, width: 80, height: 60, borderRadius: 16,
          background: i === 11 ? "#2F6B45" : i === 9 ? "#6B2F38" : "#252C39", border: "2px solid #3A4456" }} />)}
      {tapAt !== undefined && <div style={{ position: "absolute", left: 60, top: 40, width: 300, height: 190, borderRadius: 20, background: "linear-gradient(135deg, #5A6B85, #2E3A4E)",
        border: "2px solid rgba(255,255,255,.3)", boxShadow: "0 20px 50px rgba(0,0,0,.6)", transform: `translate(${(1 - tap) * 420}px, ${-60 + (1 - tap) * -200}px) rotate(${-14 + 10 * tap}deg)`,
        opacity: tap > 0 ? 1 : 0 }}><div style={{ position: "absolute", left: 30, top: 60, width: 60, height: 46, borderRadius: 8, background: IO.cash, opacity: 0.85 }} /></div>}
    </div>
  );
};
