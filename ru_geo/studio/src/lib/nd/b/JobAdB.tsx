// nd/b copy of lib/nd/JobAd.tsx (builder B) + optional: ghostGlowAt (finale: the faint outline glows crimson once), lawAt (the key line turns
// into a steel LAW plate, c6), caretAt (a caret blinks at the line end but nothing is erased). Everything else identical.
// nd SIGNATURE 1: OUR drawn job ad (no real job-site UI, no logos, no company names). A paper card: kicker «ВАКАНСИЯ», a role title, a grey
// salary bar, requirement lines; ONE key line (crimson underline) = «Высшее образование обязательно» = the paper ceiling.
//   <JobAd x y at role="Логист" lines={["Опыт от 2 лет", …]} keyLine="Высшее образование обязательно" keyIndex={1}
//          hlAt={…} eraseAt={…} eraseDur={24} ghost replace={{ at, text }} strikeAt={…} />
// eraseAt: the key line is backspaced char by char from the end (a blinking caret), then its row collapses unless `ghost` (finale: a faint
// dashed outline of the line STAYS). strikeAt: a crimson marker line through it instead. replace: new text types in where the line was
// («Диплом не требуется» → then a second line «но очень приветствуется»). `title` replaces «ВАКАНСИЯ» (the channel ad gag). noKey: an ad that
// never had the line («диплом не спрашивали никогда»).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../theme";
import { ND, clamp, ease } from "../theme";

export type JobAdBProps = {
  x: number; y: number; at: number; w?: number; rot?: number; scale?: number; title?: string; role?: string; salary?: string;
  lines?: string[]; keyLine?: string; keyIndex?: number; hlAt?: number; eraseAt?: number; eraseDur?: number; ghost?: boolean;
  strikeAt?: number; replace?: { at: number; text: string; color?: string }[]; size?: number; noKey?: boolean;
  ghostGlowAt?: number; lawAt?: number; caretAt?: [number, number];
};
export const JobAdB: React.FC<JobAdBProps> = ({
  x, y, at, w = 1060, rot = -1.5, scale = 1, title = "ВАКАНСИЯ", role = "Менеджер проектов", salary, lines = ["Опыт работы от 2 лет", "Уверенный пользователь ПК", "Ответственность"],
  keyLine = "Высшее образование обязательно", keyIndex = 1, hlAt, eraseAt, eraseDur = 24, ghost, strikeAt, replace = [], size = 50, noKey, ghostGlowAt, lawAt, caretAt,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.out });
  const hl = hlAt !== undefined ? interpolate(f, [hlAt, hlAt + 8], [0, 1], clamp) : 0;
  const chars = [...keyLine];
  const e = eraseAt !== undefined ? interpolate(f, [eraseAt, eraseAt + eraseDur], [0, 1], clamp) : 0;
  const shown = Math.round(chars.length * (1 - e));
  const done = eraseAt !== undefined && f >= eraseAt + eraseDur;
  const collapse = done && !ghost && replace.length === 0 ? interpolate(f, [eraseAt! + eraseDur + 2, eraseAt! + eraseDur + 12], [0, 1], { ...clamp, easing: ease.inOut }) : 0;
  const caretOn = (eraseAt !== undefined && f >= eraseAt - 6 && f < eraseAt + eraseDur + 14 && Math.floor(f / 8) % 2 === 0)
    || (caretAt !== undefined && f >= caretAt[0] && f < caretAt[1] && Math.floor(f / 8) % 2 === 0);
  const gg = ghostGlowAt !== undefined ? interpolate(f, [ghostGlowAt, ghostGlowAt + 6, ghostGlowAt + 40], [0, 1, 0.35], clamp) : 0;
  const lw = lawAt !== undefined ? interpolate(f, [lawAt, lawAt + 10], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const st = strikeAt !== undefined ? interpolate(f, [strikeAt, strikeAt + 8], [0, 1], { ...clamp, easing: ease.out }) : 0;
  const rowH = size * 1.55;
  const row = (t: string, i: number) => (
    <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, height: rowH }}>
      <div style={{ width: 14, height: 14, borderRadius: 7, background: ND.inkDim }} />
      <div style={{ fontFamily: FONT.head, fontWeight: 600, fontSize: size * 0.9, color: ND.inkDim, whiteSpace: "nowrap" }}>{t}</div>
    </div>
  );
  const keyRow = (
    <div key="key" style={{ position: "relative", height: rowH * (1 - collapse) + (replace.length > 1 && done ? rowH * (replace.length - 1) : 0), overflow: "visible" }}>
      <div style={{ position: "absolute", left: -24, right: -24, top: 4, height: rowH - 8, borderRadius: 12, background: `rgba(224,70,90,${0.14 * hl * (1 - e) * (1 - lw)})` }} />
      {lw > 0 && <div style={{ position: "absolute", left: -30, right: -70, top: 0, height: rowH, borderRadius: 12, opacity: lw, transform: `scale(${0.96 + 0.04 * lw})`,
        background: `linear-gradient(180deg, ${ND.law}, ${ND.lawDeep})`, boxShadow: `0 0 ${30 * lw}px rgba(159,180,200,.6), inset 0 2px 0 rgba(255,255,255,.4)`, border: "2px solid rgba(255,255,255,.5)" }} />}
      <div style={{ display: "flex", alignItems: "center", gap: 22, height: rowH, opacity: 1 - collapse }}>
        <div style={{ width: 14, height: 14, borderRadius: 7, background: done ? "transparent" : ND.line }} />
        <div style={{ position: "relative", fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: lw > 0.5 ? "#fff" : ND.ink, whiteSpace: "nowrap" }}>
          {ghost && done && <span style={{ position: "absolute", left: 0, top: 0, color: "transparent", WebkitTextStroke: `${1.5 + 1.5 * gg}px rgba(${Math.round(22 + 202 * gg)},${Math.round(26 + 44 * gg)},${Math.round(32 + 58 * gg)},${0.28 + 0.6 * gg})`,
            textShadow: gg > 0.01 ? `0 0 ${18 * gg}px rgba(224,70,90,${0.7 * gg})` : undefined }}>{keyLine}</span>}
          {done && replace.length ? null : chars.slice(0, shown).join("")}
          {caretOn && <span style={{ display: "inline-block", width: 5, height: size * 1.05, background: ND.ink, marginLeft: 4, verticalAlign: "middle" }} />}
          {!done && lw < 0.5 && <div style={{ position: "absolute", left: 0, bottom: -6, height: 6, borderRadius: 3, width: `${100 * (shown / chars.length)}%`, background: ND.line, opacity: 0.5 + 0.5 * hl }} />}
          {st > 0 && <div style={{ position: "absolute", left: -10, top: "50%", height: 10, borderRadius: 5, width: `calc(${st * 100}% + 20px)`, background: ND.line, transform: "rotate(-1deg)" }} />}
        </div>
      </div>
      {done && replace.map((r, i) => {
        const n = [...r.text]; const c = Math.round(n.length * interpolate(f, [r.at, r.at + Math.max(8, n.length * 0.8)], [0, 1], clamp));
        return <div key={i} style={{ position: "absolute", left: 36, top: i * rowH, height: rowH, display: "flex", alignItems: "center", fontFamily: FONT.head, fontWeight: 800,
          fontSize: size, color: r.color ?? ND.ink, whiteSpace: "nowrap" }}>{n.slice(0, c).join("")}</div>;
      })}
    </div>
  );
  const body = lines.map(row); if (!noKey) body.splice(Math.min(keyIndex, body.length), 0, keyRow);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: k, transform: `translateY(${(1 - k) * 50}px) rotate(${rot}deg) scale(${scale})`, transformOrigin: "0 0",
      background: `linear-gradient(170deg, ${ND.paper}, ${ND.paperShade})`, borderRadius: 18, padding: "44px 60px 50px", boxShadow: "0 34px 80px rgba(0,0,0,.6)" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, letterSpacing: 8, color: ND.inkDim }}>{title}</div>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size * 1.6, color: ND.ink, lineHeight: 1.1, marginTop: 10, whiteSpace: "nowrap" }}>{role}</div>
      {salary ? <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: ND.gradDeep, marginTop: 12 }}>{salary}</div>
        : <div style={{ width: 300, height: 22, borderRadius: 11, background: ND.rule, marginTop: 22 }} />}
      <div style={{ height: 3, background: ND.rule, margin: "28px 0 16px" }} />
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, letterSpacing: 4, color: ND.inkDim, marginBottom: 6 }}>ТРЕБОВАНИЯ</div>
      {body}
    </div>
  );
};
