// io SIGNATURE 2: OUR NEUTRAL PHONE — a drawn device (no real OS, no real apps, no brands, no Latin). Screen = 400×820 logical px.
//   Phone       — the device at (x, y) (centre), height h; `tilt` deg; children = a screen below. `buzz` (0..1) shakes it (notifications).
//   Spinner     — a NET-cyan loading ring (never stops); `failAt` swaps it for the red «НЕТ ПОДКЛЮЧЕНИЯ» card.
//   NoNet       — wifi icon struck in red + «Нет подключения» (appears whole at `at`).
//   FeedFrozen  — grey placeholder cards of «a feed», they stop scrolling at `freezeAt`; a spinner pops on top.
//   ChatScreen  — one outgoing bubble «Ты где?» with a clock mark, at `failAt` turns red «не отправлено».
//   TaxiScreen  — our taxi app: a street grid, a car icon that fades (`fadeAt`), «Ищем машину…» → «Нет связи».
//   MapScreen   — a blue dot on a blank grey field (searching ring until `fixAt`); `fillAt` draws the downloaded map in.
//   NotifyFlood — notification cards pour in from `at`; the badge counter rolls to `count` (default 100).
//   SubscribeCard — our own subscribe button (channel name «Мысленный эксперимент», NO YouTube UI); `pressAt` presses it.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { IO, clamp, ease, rng } from "./theme";
import { Icon } from "./Icons";

export const SW = 400, SH = 820;
export const Phone: React.FC<{ x: number; y: number; h?: number; tilt?: number; at?: number; buzz?: number; children?: React.ReactNode; glow?: string }> = ({
  x, y, h = 820, tilt = 0, at = -100, buzz = 0, children, glow }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const s = h / (SH + 60);
  const bx = buzz ? Math.sin(f * 2.9) * 7 * buzz : 0;
  return (
    <div style={{ position: "absolute", left: x + bx, top: y, width: SW + 44, height: SH + 60, transform: `translate(-50%,-50%) rotate(${tilt}deg) scale(${s * (0.8 + 0.2 * k)})`,
      opacity: Math.min(1, k * 1.5), borderRadius: 64, background: "linear-gradient(160deg, #2B3240, #11151D)", border: "3px solid #3A4456",
      boxShadow: `0 40px 90px rgba(0,0,0,.6)${glow ? `, 0 0 80px ${glow}` : ""}` }}>
      <div style={{ position: "absolute", left: 22, top: 30, width: SW, height: SH, borderRadius: 46, overflow: "hidden", background: IO.screen }}>
        {children}
        <div style={{ position: "absolute", left: SW / 2 - 50, top: 14, width: 100, height: 26, borderRadius: 13, background: "#05070B" }} />
      </div>
    </div>
  );
};
const Ring: React.FC<{ size?: number; color?: string }> = ({ size = 120, color = IO.net }) => {
  const f = useCurrentFrame();
  return <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ display: "block" }}>
    <circle r={40} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth={9} />
    <circle r={40} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray="70 200" transform={`rotate(${f * 14})`} />
  </svg>;
};
const Center: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 0 }) => (
  <div style={{ position: "absolute", left: 0, top, width: SW, height: SH - top, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28 }}>{children}</div>
);
const ScreenText: React.FC<{ t: string; size?: number; color?: string; o?: number }> = ({ t, size = 40, color = IO.screenText, o = 1 }) => (
  <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: size, color, opacity: o, textAlign: "center", lineHeight: 1.15, padding: "0 30px" }}>{t}</div>
);
export const NoNet: React.FC<{ at?: number; text?: string }> = ({ at = 0, text = "Нет подключения" }) => {
  const f = useCurrentFrame(); const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
  return <Center><div style={{ position: "relative", transform: `scale(${0.7 + 0.3 * k})`, opacity: k }}><Icon name="wifi" size={150} color={IO.screenDim} width={8} />
    <svg width={150} height={150} style={{ position: "absolute", inset: 0 }}><line x1={14} y1={136} x2={136} y2={14} stroke={IO.off} strokeWidth={12} strokeLinecap="round" /></svg></div>
    <ScreenText t={text} color={IO.off} o={k} size={44} /></Center>;
};
export const Spinner: React.FC<{ failAt?: number; text?: string; failText?: string }> = ({ failAt, text = "Загрузка…", failText }) => {
  const f = useCurrentFrame();
  if (failAt !== undefined && f >= failAt) return <NoNet at={failAt} text={failText} />;
  return <Center><Ring size={140} /><ScreenText t={text} color={IO.screenDim} size={38} /></Center>;
};
export const FeedFrozen: React.FC<{ freezeAt?: number; spinAt?: number }> = ({ freezeAt = 20, spinAt }) => {
  const f = useCurrentFrame(); const y = -Math.min(f, freezeAt) * 9;
  const r = rng(7);
  return <AbsoluteFill>
    <div style={{ position: "absolute", left: 0, top: 70 + (y % 520), width: SW }}>
      {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ margin: "0 24px 24px", height: 150 + Math.floor(r() * 90), borderRadius: 22, background: "#1C2433",
        display: "flex", gap: 16, padding: 20 }}><div style={{ width: 64, height: 64, borderRadius: 32, background: "#2A3446" }} />
        <div style={{ flex: 1 }}><div style={{ height: 18, width: "70%", background: "#2A3446", borderRadius: 9 }} /><div style={{ height: 18, width: "90%", marginTop: 14, background: "#232C3C", borderRadius: 9 }} /></div></div>)}
    </div>
    {spinAt !== undefined && f >= spinAt && <div style={{ position: "absolute", left: SW / 2 - 70, top: 340, opacity: interpolate(f, [spinAt, spinAt + 6], [0, 1], clamp) }}><Ring size={140} /></div>}
  </AbsoluteFill>;
};
export const ChatScreen: React.FC<{ text?: string; failAt?: number }> = ({ text = "Ты где?", failAt = 30 }) => {
  const f = useCurrentFrame(); const bad = interpolate(f, [failAt, failAt + 6], [0, 1], clamp);
  return <AbsoluteFill>
    <div style={{ position: "absolute", right: 28, top: 420, maxWidth: 300, padding: "20px 28px", borderRadius: 30, borderBottomRightRadius: 8,
      background: bad > 0.5 ? "#3A1A22" : "#1E5C78", fontFamily: FONT.head, fontWeight: 700, fontSize: 40, color: "#fff" }}>{text}</div>
    <div style={{ position: "absolute", right: 30, top: 510, display: "flex", alignItems: "center", gap: 10, fontFamily: FONT.head, fontWeight: 700, fontSize: 30, color: bad > 0.5 ? IO.off : IO.screenDim }}>
      {bad > 0.5 ? <><Icon name="cross" size={34} color={IO.off} width={10} />не отправлено</> : <><Icon name="clock" size={34} color={IO.screenDim} width={8} />отправка…</>}</div>
  </AbsoluteFill>;
};
const Grid: React.FC<{ color?: string; o?: number }> = ({ color = "#2A3446", o = 1 }) => (
  <svg width={SW} height={SH} style={{ position: "absolute", inset: 0, opacity: o }}>
    {[120, 260, 410, 560, 700].map((y) => <line key={y} x1={0} y1={y} x2={SW} y2={y + 40} stroke={color} strokeWidth={14} />)}
    {[70, 200, 330].map((x) => <line key={x} x1={x} y1={0} x2={x + 30} y2={SH} stroke={color} strokeWidth={14} />)}
  </svg>
);
export const TaxiScreen: React.FC<{ fadeAt?: number; failAt?: number }> = ({ fadeAt = 20, failAt = 40 }) => {
  const f = useCurrentFrame(); const g = interpolate(f, [fadeAt, fadeAt + 14], [1, 0.12], clamp); const bad = f >= failAt;
  return <AbsoluteFill style={{ background: "#141B27" }}>
    <Grid />
    <div style={{ position: "absolute", left: 230 + Math.sin(f / 9) * 6, top: 300, opacity: g }}><Icon name="taxi" size={110} color={IO.cash} width={8} /></div>
    <div style={{ position: "absolute", left: 150, top: 470 }}><Icon name="pin" size={90} color={IO.net} width={8} /></div>
    <div style={{ position: "absolute", left: 0, bottom: 0, width: SW, height: 190, background: "#0C111A", borderTop: "2px solid #2A3446", display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
      {bad ? <><Icon name="cross" size={44} color={IO.off} width={10} /><ScreenText t="Нет связи" color={IO.off} size={42} /></> : <><Ring size={60} /><ScreenText t="Ищем машину…" size={38} /></>}
    </div>
  </AbsoluteFill>;
};
export const MapScreen: React.FC<{ fixAt?: number; fillAt?: number }> = ({ fixAt = 30, fillAt }) => {
  const f = useCurrentFrame();
  const fix = interpolate(f, [fixAt, fixAt + 8], [0, 1], { ...clamp, easing: ease.back });
  const fill = fillAt !== undefined ? interpolate(f, [fillAt, fillAt + 18], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const pulse = (f % 30) / 30;
  return <AbsoluteFill style={{ background: "#2A2F37" }}>
    {fill > 0 && <div style={{ position: "absolute", inset: 0, clipPath: `circle(${fill * 140}% at 50% 50%)`, background: "#E9E5DA" }}>
      <svg width={SW} height={SH} style={{ position: "absolute", inset: 0 }}>
        {[110, 250, 400, 540, 690].map((y, i) => <line key={y} x1={0} y1={y} x2={SW} y2={y + (i % 2 ? -50 : 40)} stroke="#fff" strokeWidth={18} />)}
        {[80, 210, 320].map((x) => <line key={x} x1={x} y1={0} x2={x + 40} y2={SH} stroke="#fff" strokeWidth={18} />)}
        <path d="M 0 620 C 120 560, 220 700, 400 600" stroke="#9CC7E8" strokeWidth={30} fill="none" />
        <rect x={250} y={140} width={110} height={80} rx={10} fill="#BFE0B4" />
      </svg></div>}
    <div style={{ position: "absolute", left: SW / 2, top: SH / 2, transform: "translate(-50%,-50%)" }}>
      {fix < 1 && <div style={{ position: "absolute", left: -90, top: -90, width: 180, height: 180, borderRadius: 90, border: `4px solid ${IO.net}`, opacity: 1 - pulse, transform: `scale(${0.4 + pulse})` }} />}
      <div style={{ width: 54, height: 54, borderRadius: 27, background: "#3B82F6", border: "8px solid #fff", boxShadow: "0 0 30px rgba(59,130,246,.8)", opacity: 0.3 + 0.7 * fix, transform: `scale(${0.6 + 0.4 * fix})` }} />
    </div>
  </AbsoluteFill>;
};
export const NotifyFlood: React.FC<{ at?: number; count?: number; dur?: number }> = ({ at = 0, count = 100, dur = 60 }) => {
  const f = useCurrentFrame(); const n = Math.round(interpolate(f, [at, at + dur], [0, count], { ...clamp, easing: ease.out }));
  const r = rng(3);
  const cards = Array.from({ length: 14 }, (_, i) => ({ t: at + i * (dur / 16), w: 0.55 + r() * 0.4 }));
  return <AbsoluteFill>
    {cards.map((c, i) => { const k = interpolate(f, [c.t, c.t + 6], [0, 1], { ...clamp, easing: ease.out }); if (k <= 0) return null;
      const idx = cards.filter((d) => d.t <= f).length - 1 - i;
      return <div key={i} style={{ position: "absolute", left: 20, top: 110 + idx * 92, width: SW - 40, height: 80, borderRadius: 20, background: "#1F2A3B", opacity: k * (idx > 7 ? 0 : 1),
        transform: `translateY(${(1 - k) * -40}px)`, display: "flex", alignItems: "center", gap: 14, padding: "0 16px" }}>
        <div style={{ width: 46, height: 46, borderRadius: 14, background: i % 3 ? IO.net : IO.works, opacity: 0.85 }} />
        <div style={{ flex: 1 }}><div style={{ height: 14, width: `${c.w * 100}%`, background: "#3A4A60", borderRadius: 7 }} /><div style={{ height: 12, width: "60%", marginTop: 10, background: "#2C384A", borderRadius: 6 }} /></div></div>; })}
    <div style={{ position: "absolute", right: 24, top: 50, minWidth: 86, height: 62, borderRadius: 31, background: IO.off, display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: FONT.head, fontWeight: 900, fontSize: 40, color: "#fff", padding: "0 16px", opacity: n > 0 ? 1 : 0 }}>{n}</div>
  </AbsoluteFill>;
};
export const SubscribeCard: React.FC<{ x: number; y: number; at?: number; pressAt?: number; scale?: number }> = ({ x, y, at = 0, pressAt, scale = 1 }) => {
  const f = useCurrentFrame(); const k = interpolate(f, [at, at + 9], [0, 1], { ...clamp, easing: ease.back });
  const p = pressAt !== undefined ? interpolate(f, [pressAt, pressAt + 4, pressAt + 10], [0, 1, 0], clamp) : 0;
  const done = pressAt !== undefined && f >= pressAt + 4;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${scale * (0.7 + 0.3 * k) * (1 - 0.06 * p)})`, opacity: Math.min(1, k * 1.5),
    display: "flex", alignItems: "center", gap: 30, background: IO.plate, border: `2px solid ${IO.plateEdge}`, borderRadius: 36, padding: "26px 34px", boxShadow: "0 24px 60px rgba(0,0,0,.55)" }}>
    <div style={{ width: 110, height: 110, borderRadius: 55, background: `radial-gradient(circle at 35% 35%, ${IO.net}, #1E5C78)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Icon name="globe" size={74} color="#fff" width={7} /></div>
    <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 46, color: "#fff", whiteSpace: "nowrap" }}>Мысленный эксперимент</div>
    <div style={{ padding: "20px 38px", borderRadius: 26, background: done ? "#2A3446" : IO.cash, color: done ? "#fff" : IO.ink, fontFamily: FONT.head, fontWeight: 900, fontSize: 44, whiteSpace: "nowrap",
      display: "flex", alignItems: "center", gap: 12 }}>{done && <Icon name="check" size={40} color={IO.works} width={12} />}{done ? "Вы подписаны" : "Подписаться"}</div>
  </div>;
};
