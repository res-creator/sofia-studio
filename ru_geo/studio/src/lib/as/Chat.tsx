// as SIGNATURE 2: our OWN neutral chat / screen UI. NO real brand, logo, product or model name anywhere (owner rule): the assistant is
// called «нейросеть», its avatar is a plain token hexagon. Also the Monday 08:00 notification card.
//   <ChatWindow x={…} y={…} at={0} msgs={[{ who: "me", text: "…", at: 10 }, { who: "bot", text: "…", at: 30, tok: "−2 400 токенов" }]} />
//   <Notice x={…} y={…} at={0} time="08:00" title="НАЧИСЛЕНИЕ" body="+100 000 000 токенов" />
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { AS, clamp, ease } from "./theme";
import { TokenHex } from "./Meter";

export type Msg = { who: "me" | "bot"; text: string; at: number; tok?: string; type?: number };
const Hex: React.FC<{ s: number; color?: string }> = ({ s, color }) => <svg width={s} height={s} style={{ flex: "none" }}><TokenHex x={s / 2} y={s / 2} r={s * 0.42} glow={0} color={color} /></svg>;

export const ChatWindow: React.FC<{ x: number; y: number; w?: number; h?: number; at: number; msgs: Msg[]; title?: string; size?: number; tokens?: string }> = ({
  x, y, w = 1100, h = 760, at, msgs, title = "нейросеть", size = 40, tokens,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: k, transform: `translateY(${(1 - k) * 40}px) scale(${0.97 + 0.03 * k})`,
      background: AS.ui, border: `1.5px solid ${AS.uiEdge}`, borderRadius: 28, boxShadow: "0 40px 90px rgba(0,0,0,.6)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "22px 30px", borderBottom: `1.5px solid ${AS.uiEdge}` }}>
        <Hex s={50} />
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: AS.uiText }}>{title}</div>
        <div style={{ flex: 1 }} />
        {tokens && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: AS.token, background: "rgba(63,224,208,.10)", borderRadius: 30, padding: "6px 20px" }}>{tokens}</div>}
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 20, padding: "26px 30px" }}>
        {msgs.map((m, i) => {
          const a = interpolate(f, [m.at, m.at + 8], [0, 1], { ...clamp, easing: ease.out });
          if (a <= 0) return null;
          const chars = [...m.text]; const ty = m.type ?? (m.who === "bot" ? 24 : 0);
          const shown = ty > 0 ? Math.round(chars.length * interpolate(f, [m.at + 4, m.at + 4 + ty], [0, 1], clamp)) : chars.length;
          const tk = m.tok ? interpolate(f, [m.at + 6 + ty, m.at + 14 + ty], [0, 1], clamp) : 0;
          return (
            <div key={i} style={{ alignSelf: m.who === "me" ? "flex-end" : "flex-start", maxWidth: "82%", opacity: a, transform: `translateY(${(1 - a) * 24}px)` }}>
              <div style={{ background: m.who === "me" ? AS.me : AS.bot, border: `1.5px solid ${m.who === "me" ? "rgba(63,224,208,.35)" : AS.uiEdge}`, borderRadius: 24,
                padding: "18px 26px", fontFamily: FONT.head, fontWeight: 700, fontSize: size, lineHeight: 1.22, color: AS.uiText }}>
                {chars.slice(0, shown).join("")}<span style={{ opacity: 0 }}>{chars.slice(shown).join("")}</span>
              </div>
              {m.tok && <div style={{ marginTop: 8, textAlign: m.who === "me" ? "right" : "left", fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: AS.token, opacity: tk }}>{m.tok}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Notice: React.FC<{ x: number; y: number; at: number; time?: string; title: string; body: string; w?: number; sub?: string }> = ({
  x, y, at, time = "08:00", title, body, w = 900, sub,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const o = interpolate(f, [at, at + 4], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: o, transform: `translateY(${(1 - k) * -60}px)`,
      background: "rgba(14,22,28,.92)", border: `1.5px solid ${AS.uiEdge}`, borderRadius: 30, padding: "26px 34px", boxShadow: "0 30px 70px rgba(0,0,0,.55)",
      display: "flex", gap: 26, alignItems: "center", backdropFilter: "blur(6px)" }}>
      <Hex s={96} />
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 44, color: AS.uiText, letterSpacing: 2 }}>{title}</div>
          <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: AS.uiDim }}>{time}</div>
        </div>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 52, color: AS.token, marginTop: 6 }}>{body}</div>
        {sub && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: AS.uiDim, marginTop: 4 }}>{sub}</div>}
      </div>
    </div>
  );
};
