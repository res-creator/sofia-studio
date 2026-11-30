// Builder A (hg chapters 1–3): our own phone screens (no real app, no logos). Each screen fills its parent (put it inside
// PhoneFrame or inside a green-screen phone plate). Russian text, system-UI look of lib/hg/AppUI (white cards, one green accent).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, ease } from "../../theme";
import { HG, PERSONA, clamp } from "../theme";
import { Silhouette } from "../Silhouette";

const Bar: React.FC<{ s: number; title: string; dark?: boolean }> = ({ s, title, dark = true }) => (
  <div style={{ height: 150 * s, background: dark ? "linear-gradient(180deg,#1E2A38,#2C3B4E)" : "#fff", padding: `${72 * s}px ${34 * s}px 0`, boxSizing: "border-box" }}>
    <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 36 * s, color: dark ? "#fff" : HG.uiInk }}>{title}</div>
  </div>
);

/** «Too many buttons»: a hospital app home with 24 small tiles; they cascade in from frame 1, a red badge pulses. */
export const ClutterScreen: React.FC<{ w: number; at?: number }> = ({ w, at = -20 }) => {
  const f = useCurrentFrame();
  const s = w / 520;
  const labels = ["Запись", "Талоны", "Оплата", "Анализы", "Снимки", "Счета", "Карта", "Очередь", "Врачи", "Отделения", "Страховка", "Рецепты",
    "Справки", "Выписки", "Чат", "Отзывы", "Парковка", "Карта корп.", "Кошелёк", "Профиль", "Код", "Бонусы", "Помощь", "Ещё"];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#F2F4F7" }}>
      <Bar s={s} title="Больница · кабинет" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 * s, padding: 20 * s }}>
        {labels.map((l, i) => {
          const k = interpolate(f, [at + i * 1.2, at + i * 1.2 + 6], [0, 1], { ...clamp, easing: ease.back });
          const hue = [210, 160, 30, 340, 260, 190][i % 6];
          return (
            <div key={i} style={{ opacity: k, transform: `scale(${0.5 + 0.5 * k})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 * s }}>
              <div style={{ width: 92 * s, height: 92 * s, borderRadius: 24 * s, background: `hsl(${hue} 62% 52%)`, boxShadow: "0 4px 10px rgba(0,0,0,.12)", position: "relative" }}>
                <div style={{ position: "absolute", inset: 26 * s, borderRadius: 8 * s, border: `${5 * s}px solid rgba(255,255,255,.85)` }} />
                {i % 5 === 2 && <div style={{ position: "absolute", right: -6 * s, top: -6 * s, width: 30 * s, height: 30 * s, borderRadius: 15 * s, background: HG.bad, color: "#fff",
                  fontFamily: FONT.head, fontWeight: 800, fontSize: 18 * s, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.15 * Math.sin(f / 3 + i)})` }}>{(i % 7) + 1}</div>}
              </div>
              <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: 19 * s, color: HG.uiInk, whiteSpace: "nowrap" }}>{l}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Three big service tiles that light up in turn (номерок · оплата · анализы). `on` = frame each tile lights. */
export const ServicesScreen: React.FC<{ w: number; on: number[] }> = ({ w, on }) => {
  const f = useCurrentFrame();
  const s = w / 520;
  const items: [string, string, string][] = [["НОМЕРОК", "к терапевту · № 041", "#2F6FED"], ["ОПЛАТА", "188 позиций в счёте", "#1FA971"], ["АНАЛИЗЫ", "результаты готовы", "#E0204F"]];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#F2F4F7" }}>
      <Bar s={s} title="Больница · кабинет" />
      <div style={{ padding: `${26 * s}px ${22 * s}px`, display: "flex", flexDirection: "column", gap: 22 * s }}>
        {items.map(([t, sub, col], i) => {
          const k = interpolate(f, [on[i], on[i] + 7], [0, 1], { ...clamp, easing: ease.back });
          const lit = f >= on[i];
          return (
            <div key={i} style={{ background: lit ? col : "#fff", borderRadius: 26 * s, padding: `${30 * s}px ${30 * s}px`, boxShadow: lit ? `0 ${16 * s}px ${30 * s}px ${col}55` : "0 6px 18px rgba(20,30,50,.08)",
              transform: `scale(${1 + 0.06 * k * (1 - interpolate(f, [on[i] + 7, on[i] + 20], [0, 1], clamp))})`, display: "flex", alignItems: "center", gap: 24 * s }}>
              <div style={{ width: 86 * s, height: 86 * s, borderRadius: 43 * s, background: lit ? "rgba(255,255,255,.25)" : `${col}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width={48 * s} height={48 * s} viewBox="0 0 24 24">{lit ? <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" />
                  : <circle cx="12" cy="12" r="6" fill={col} />}</svg>
              </div>
              <div>
                <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 46 * s, color: lit ? "#fff" : HG.uiInk, letterSpacing: 1 }}>{t}</div>
                <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: 26 * s, color: lit ? "rgba(255,255,255,.9)" : HG.uiDim, marginTop: 4 * s }}>{sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** SMS-code modal over the app; `blurAt` = the whole screen goes out of focus (no glasses). */
export const SmsScreen: React.FC<{ w: number; typeAt?: number }> = ({ w, typeAt = 30 }) => {
  const f = useCurrentFrame();
  const s = w / 520;
  const pop = interpolate(f, [-6, 4], [0.8, 1], { ...clamp, easing: ease.back });
  const cur = f % 20 < 10;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#F2F4F7" }}>
      <Bar s={s} title="Подтверждение" />
      <div style={{ position: "absolute", inset: 0, top: 150 * s, background: "rgba(20,24,31,.35)" }} />
      <div style={{ position: "absolute", left: 24 * s, right: 24 * s, top: 300 * s, background: "#fff", borderRadius: 28 * s, padding: `${36 * s}px ${30 * s}px`, transform: `scale(${pop})`,
        boxShadow: "0 30px 60px rgba(0,0,0,.3)" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 40 * s, color: HG.uiInk }}>Введите код из СМС</div>
        <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: 25 * s, color: HG.uiDim, marginTop: 10 * s }}>отправлен на +86 ••• ••• 27</div>
        <div style={{ display: "flex", gap: 14 * s, marginTop: 30 * s }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{ flex: 1, height: 84 * s, borderRadius: 14 * s, border: `${3 * s}px solid ${i === 0 && cur && f > typeAt ? HG.uiBlue : HG.uiLine}`, background: "#F7F8FA" }} />
          ))}
        </div>
        <div style={{ marginTop: 26 * s, fontFamily: FONT.small, fontWeight: 700, fontSize: 25 * s, color: HG.uiBlue }}>Отправить снова через 0:{String(59 - Math.floor(Math.max(0, f) / 30)).padStart(2, "0")}</div>
      </div>
    </div>
  );
};

/** Big order button «ЗАКАЗАТЬ ВНУЧКУ» → pressed at `tap` → «Заказ оформлен». */
export const OrderButtonScreen: React.FC<{ w: number; tap: number }> = ({ w, tap }) => {
  const f = useCurrentFrame();
  const s = w / 520;
  const press = f >= tap && f < tap + 5 ? 0.94 : 1;
  const done = interpolate(f, [tap + 5, tap + 12], [0, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ position: "absolute", inset: 0, background: "#F2F4F7" }}>
      <Bar s={s} title="Сопровождение к врачу" />
      <div style={{ margin: `${26 * s}px ${22 * s}px`, background: "#fff", borderRadius: 22 * s, padding: `${22 * s}px ${26 * s}px`, boxShadow: "0 6px 18px rgba(20,30,50,.08)" }}>
        {[["Кого", "маму, 78 лет"], ["Куда", "больница · 2 врача"], ["Когда", "завтра, 07:30"]].map(([k, v], i) => (
          <div key={i} style={{ padding: `${16 * s}px 0`, borderBottom: i < 2 ? `2px solid ${HG.uiLine}` : undefined }}>
            <div style={{ fontFamily: FONT.small, fontSize: 24 * s, color: HG.uiDim, fontWeight: 600 }}>{k}</div>
            <div style={{ fontFamily: FONT.head, fontSize: 36 * s, color: HG.uiInk, fontWeight: 800, marginTop: 4 * s }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 22 * s, right: 22 * s, top: 640 * s, height: 130 * s, borderRadius: 30 * s, background: done > 0.5 ? HG.uiAccent : PERSONA.lin,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 16 * s, transform: `scale(${press})`, boxShadow: `0 ${18 * s}px ${30 * s}px rgba(255,122,89,.35)` }}>
        {done > 0.5 && <svg width={56 * s} height={56 * s} viewBox="0 0 24 24" style={{ transform: `scale(${done})` }}><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" /></svg>}
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 44 * s, color: "#fff", letterSpacing: 1 }}>{done > 0.5 ? "ЗАКАЗ ОФОРМЛЕН" : "ЗАКАЗАТЬ «ВНУЧКУ»"}</div>
      </div>
    </div>
  );
};

/** Searching spinner, then a subscribe card whose button gets tapped at `tap`. */
export const SubscribeScreen: React.FC<{ w: number; cardAt: number; tap: number }> = ({ w, cardAt, tap }) => {
  const f = useCurrentFrame();
  const s = w / 520;
  const card = interpolate(f, [cardAt, cardAt + 10], [0, 1], { ...clamp, easing: ease.back });
  const press = f >= tap && f < tap + 5 ? 0.93 : 1;
  const sub = f >= tap + 4;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#F2F4F7" }}>
      <Bar s={s} title="Заказ № 0731" />
      <div style={{ margin: `${30 * s}px ${22 * s}px`, background: "#fff", borderRadius: 22 * s, padding: `${34 * s}px`, display: "flex", alignItems: "center", gap: 22 * s, boxShadow: "0 6px 18px rgba(20,30,50,.08)" }}>
        <svg width={64 * s} height={64 * s} viewBox="0 0 24 24" style={{ transform: `rotate(${f * 14}deg)` }}><circle cx="12" cy="12" r="9" stroke={HG.uiLine} strokeWidth="3" fill="none" /><path d="M12 3a9 9 0 0 1 9 9" stroke={HG.uiBlue} strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
        <div>
          <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 36 * s, color: HG.uiInk }}>Ищем исполнителя…</div>
          <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: 25 * s, color: HG.uiDim, marginTop: 6 * s }}>обычно 3–5 минут</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 22 * s, right: 22 * s, top: 430 * s, background: "#fff", borderRadius: 30 * s, padding: `${34 * s}px ${30 * s}px`, opacity: Math.min(1, card * 2),
        transform: `translateY(${(1 - card) * 200 * s}px)`, boxShadow: "0 20px 50px rgba(0,0,0,.25)" }}>
        <div style={{ fontFamily: FONT.small, fontWeight: 700, fontSize: 26 * s, color: HG.uiDim }}>пока ждёте</div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 40 * s, color: HG.uiInk, marginTop: 6 * s, lineHeight: 1.1 }}>Канал «Мысленный эксперимент»</div>
        <div style={{ marginTop: 26 * s, height: 116 * s, borderRadius: 58 * s, background: sub ? "#E9ECEF" : HG.bad, transform: `scale(${press})`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 * s }}>
          {sub && <svg width={48 * s} height={48 * s} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke={HG.uiInk} strokeWidth="3.4" fill="none" strokeLinecap="round" /></svg>}
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 40 * s, color: sub ? HG.uiInk : "#fff", letterSpacing: 1 }}>{sub ? "ВЫ ПОДПИСАНЫ" : "ПОДПИСАТЬСЯ"}</div>
        </div>
      </div>
    </div>
  );
};

/** Phone alarm (lock screen) ringing at 05:00. */
export const AlarmScreen: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const s = w / 520;
  const shake = Math.sin(f * 2.2) * 5 * s;
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 30%, #2a3550, #0b0f18 70%)", color: "#fff", textAlign: "center" }}>
      <div style={{ marginTop: 200 * s, fontFamily: FONT.head, fontWeight: 300, fontSize: 170 * s, letterSpacing: -2 }}>05:00</div>
      <div style={{ fontFamily: FONT.small, fontWeight: 600, fontSize: 34 * s, opacity: 0.85 }}>Будильник · подъём</div>
      <div style={{ margin: `${140 * s}px auto 0`, width: 160 * s, height: 160 * s, borderRadius: 80 * s, background: PERSONA.lin, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateX(${shake}px)` }}>
        <svg width={90 * s} height={90 * s} viewBox="0 0 24 24"><circle cx="12" cy="13" r="7" stroke="#fff" strokeWidth="2.2" fill="none" /><path d="M12 10v3l2 2M4 6l3-2M20 6l-3-2" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" /></svg>
      </div>
    </div>
  );
};

/** Video call: big tile = the caller (persona silhouette, never a face), small tile = Вэй. Subtitle line types in at `lineAt`. */
export const VideoCallScreen: React.FC<{ w: number; lineAt: number; line: string }> = ({ w, lineAt, line }) => {
  const f = useCurrentFrame();
  const s = w / 520;
  const n = Math.round(interpolate(f, [lineAt, lineAt + line.length * 0.9], [0, line.length], clamp));
  const bob = Math.sin(f / 9) * 4 * s;
  return (
    <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 40% 35%, ${PERSONA.zhao}88, #3a2c1c 55%, #15100a)` }}>
      {/* hospital exit behind the caller: blurred windows */}
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(90deg, rgba(255,240,210,.10) 0 60px, rgba(0,0,0,0) 60px 140px)", filter: `blur(${10 * s}px)` }} />
      <div style={{ position: "absolute", left: "50%", bottom: -40 * s, transform: `translate(-50%, ${bob}px)` }}><Silhouette kind="elder" tint={PERSONA.zhao} height={880 * s} shadow={false} /></div>
      <div style={{ position: "absolute", left: 30 * s, top: 70 * s, fontFamily: FONT.head, fontWeight: 800, fontSize: 32 * s, color: "#fff", textShadow: "0 2px 8px rgba(0,0,0,.6)" }}>Мама · 00:{String(12 + Math.floor(f / 30)).padStart(2, "0")}</div>
      <div style={{ position: "absolute", right: 26 * s, top: 130 * s, width: 150 * s, height: 220 * s, borderRadius: 20 * s, overflow: "hidden", background: "radial-gradient(circle at 50% 30%, #1d4a52, #0b1416)",
        boxShadow: "0 0 0 3px rgba(255,255,255,.7)" }}>
        <div style={{ position: "absolute", left: "50%", bottom: -10 * s, transform: "translateX(-50%)" }}><Silhouette kind="man" tint={PERSONA.wei} height={230 * s} shadow={false} /></div>
      </div>
      <div style={{ position: "absolute", left: 24 * s, right: 24 * s, bottom: 200 * s, background: "rgba(0,0,0,.62)", borderRadius: 20 * s, padding: `${20 * s}px ${24 * s}px`, opacity: f >= lineAt ? 1 : 0,
        fontFamily: FONT.small, fontWeight: 700, fontSize: 38 * s, lineHeight: 1.2, color: "#fff" }}>
        <span>{line.slice(0, n)}</span><span style={{ opacity: 0 }}>{line.slice(n)}</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 50 * s, display: "flex", justifyContent: "center", gap: 40 * s }}>
        {[0, 1, 2].map((i) => <div key={i} style={{ width: 96 * s, height: 96 * s, borderRadius: 48 * s, background: i === 1 ? HG.bad : "rgba(255,255,255,.25)" }} />)}
      </div>
    </div>
  );
};

/** Small green check / red cross chip used next to items. */
export const Mark: React.FC<{ ok: boolean; size: number; k?: number }> = ({ ok, size, k = 1 }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, background: ok ? HG.good : HG.bad, display: "flex", alignItems: "center", justifyContent: "center",
    transform: `scale(${k})`, boxShadow: "0 6px 14px rgba(0,0,0,.35)", flex: "none" }}>
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24">{ok ? <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      : <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />}</svg>
  </div>
);
export { C };
