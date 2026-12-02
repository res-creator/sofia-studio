// cl: OUR neutral phone — re-export of lib/io/Phone (Phone, Spinner, NoNet, SubscribeCard …) + cashless screens (no real bank/app UI, no Latin):
//   PayScreen     — «Оплата» + amount; `failAt` → red «НЕТ СВЯЗИ» (the cold open: «Телефон тоже не помогает»); `okAt` → green ✓.
//   PocketScreen  — c4 «карманные деньги станут строчкой в вашем приложении»: a list of tiny purchases appearing one by one (where/when/how much).
//   WalletScreen  — c7 digital ruble: a neutral balance card «Цифровой рубль» + three chips «НАЛИЧНЫЕ · БЕЗНАЛ · ЦИФРОВЫЕ» (all stay).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { CL, clamp, ease } from "./theme";
import { Icon } from "./Icons";
export { Phone, Spinner, NoNet, SubscribeCard, SW, SH } from "../io/Phone";

export const PayScreen: React.FC<{ amount?: string; failAt?: number; okAt?: number }> = ({ amount = "4 870 ₽", failAt, okAt }) => {
  const f = useCurrentFrame();
  const fail = failAt !== undefined && f >= failAt, ok = okAt !== undefined && f >= okAt;
  const p = interpolate(f, [(fail ? failAt : okAt) ?? 0, ((fail ? failAt : okAt) ?? 0) + 8], [0.6, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 110, gap: 26, background: CL.screen }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: CL.screenDim }}>Оплата</div>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: "#fff", whiteSpace: "nowrap" }}>{amount}</div>
      <div style={{ marginTop: 60, width: 230, height: 230, borderRadius: 115, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${fail || ok ? p : 1})`,
        background: fail ? "#2A1218" : ok ? "#10261A" : "rgba(110,168,255,.12)", border: `5px solid ${fail ? CL.off : ok ? CL.ok : CL.card}` }}>
        <Icon name={fail ? "cross" : ok ? "check" : "wifi"} size={120} color={fail ? CL.off : ok ? CL.ok : CL.card} width={9} />
      </div>
      {fail && <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: CL.off, textAlign: "center", lineHeight: 1.1 }}>НЕТ СВЯЗИ</div>}
    </div>
  );
};

export const PocketScreen: React.FC<{ items: { t: string; where: string; sum: string; at: number }[] }> = ({ items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, background: CL.screen, padding: "90px 26px 0", boxSizing: "border-box" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 40, color: "#fff", marginBottom: 22 }}>Расходы ребёнка</div>
      {items.map((it, i) => { const k = interpolate(f, [it.at, it.at + 8], [0, 1], { ...clamp, easing: ease.out });
        return <div key={i} style={{ opacity: k, transform: `translateY(${(1 - k) * 30}px)`, background: "rgba(255,255,255,.06)", borderRadius: 20, padding: "14px 18px", marginBottom: 14,
          display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 34, color: "#fff" }}>{it.where}</div>
            <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 28, color: CL.screenDim }}>{it.t}</div></div>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 36, color: CL.fee, whiteSpace: "nowrap" }}>{it.sum}</div></div>; })}
    </div>
  );
};

export const WalletScreen: React.FC<{ balance?: string; chipsAt?: number }> = ({ balance = "2 500 ₽", chipsAt = 30 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, background: CL.screen, padding: "100px 26px 0", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ borderRadius: 30, padding: "30px 28px", background: `linear-gradient(135deg, ${CL.card}, ${CL.cardDeep})` }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 34, color: "rgba(255,255,255,.85)" }}>Цифровой рубль</div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 66, color: "#fff", marginTop: 12, whiteSpace: "nowrap" }}>{balance}</div>
      </div>
      {["НАЛИЧНЫЕ", "БЕЗНАЛ", "ЦИФРОВЫЕ"].map((t, i) => { const k = interpolate(f, [chipsAt + i * 8, chipsAt + i * 8 + 8], [0, 1], { ...clamp, easing: ease.back });
        return <div key={t} style={{ opacity: k, transform: `scale(${0.8 + 0.2 * k})`, display: "flex", alignItems: "center", gap: 16, background: "rgba(255,255,255,.06)", borderRadius: 20, padding: "16px 20px" }}>
          <Icon name="check" size={46} color={CL.ok} width={11} /><div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 38, color: "#fff" }}>{t}</div></div>; })}
    </div>
  );
};
