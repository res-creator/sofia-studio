// Builder A kit extensions for fb chapters 1–3 (2D only, no WebGL except DepthPhoto in the scenes).
//   NET196      — THE c0 network (same DORMS + seed 2022 as fb_c0/scenes/Graphic.tsx), shared by c1/c2.
//   MonthStrip  — ОКТ … МАЙ strip with survey marks dropping in (c1 «шесть раз, с октября по май»), or НОЯБРЬ → МАЙ (c2).
//   PairQuestion— two blank avatar circles + «ДРУЗЬЯ?» + ДА / НЕТ chips (our own card, no app UI).
//   Bars        — two vertical bars with % labels; optional «≈» stamp landing on them (SP7).
//   Chip        — small icon chip (ПОЛ / ПРОИСХОЖДЕНИЕ / ЭТАЖ) with a flat line icon.
//   SubscribeBtn— our own minimal 2D «ПОДПИСАТЬСЯ» pill + a cursor that clicks it (not YouTube's UI, no logo).
//   FortuneCard — a flat «gadanie» card icon (eye + stars) that gets struck.
//   Static      — 2D noise dots (not a real TV), used for «просто шум».
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { FB, clamp, ease, rng } from "../theme";
import { makeNet } from "../Network";

export const DORMS: [number, number, number, number, number][] = [[1080, 430, 230, 205, 66], [1545, 335, 215, 190, 65], [1400, 800, 280, 165, 65]];
export const NET196 = makeNet({ seed: 2022, clusters: DORMS, k: 3, minDist: 33, maxLen: 260 });

const k01 = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: ease.out });

export const MonthStrip: React.FC<{ x: number; y: number; w: number; at: number; months: string[]; marks?: number[]; markAt?: number; markStagger?: number; hot?: number }> = ({
  x, y, w, at, months, marks = [], markAt = 0, markStagger = 6, hot,
}) => {
  const f = useCurrentFrame();
  const step = w / (months.length - 1);
  const line = k01(f, at, 14);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 160 }}>
      <div style={{ position: "absolute", left: 0, top: 70, height: 8, width: w * line, borderRadius: 4, background: "rgba(255,255,255,.85)", boxShadow: "0 4px 18px rgba(0,0,0,.6)" }} />
      {months.map((m, i) => {
        const o = k01(f, at + i * 2, 8);
        return <div key={m} style={{ position: "absolute", left: i * step, top: 100, transform: "translateX(-50%)", opacity: o, fontFamily: FONT.head, fontWeight: 800,
          fontSize: 40, color: i === hot ? FB.you : "#fff", letterSpacing: 2, textShadow: "0 3px 14px rgba(0,0,0,.9)", whiteSpace: "nowrap" }}>{m}</div>;
      })}
      {marks.map((mi, j) => {
        const a = markAt + j * markStagger; const s = interpolate(f, [a, a + 8], [0, 1], { ...clamp, easing: ease.back });
        if (s <= 0) return null;
        return (
          <div key={j} style={{ position: "absolute", left: mi * step, top: 74, transform: `translate(-50%,-50%) scale(${s})` }}>
            <svg width={64} height={64} style={{ display: "block", overflow: "visible" }}>
              <circle cx={32} cy={32} r={26} fill={FB.ink1} stroke={FB.nodeGlow} strokeWidth={5} />
              <path d="M 19 33 L 29 43 L 46 22" fill="none" stroke={FB.made} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

/** Two blank avatar circles joined by a dashed line + «ДРУЗЬЯ?» and ДА / НЕТ chips. `pick` = frame when one chip lights. */
export const PairQuestion: React.FC<{ x: number; y: number; at: number; pick?: number; pickYes?: boolean; scale?: number }> = ({ x, y, at, pick, pickYes = true, scale = 1 }) => {
  const f = useCurrentFrame();
  const k = k01(f, at, 12);
  const p = pick !== undefined ? k01(f, pick, 6) : 0;
  const chip = (t: string, on: boolean, col: string) => (
    <div style={{ padding: "12px 34px", borderRadius: 40, fontFamily: FONT.head, fontWeight: 900, fontSize: 46, letterSpacing: 2,
      background: on ? col : "rgba(255,255,255,.08)", color: on ? FB.ink0 : "#fff", border: `3px solid ${on ? col : "rgba(255,255,255,.5)"}`,
      transform: `scale(${on ? 1 + 0.08 * p : 1})` }}>{t}</div>
  );
  const av = (cx: number) => (
    <g transform={`translate(${cx},120)`}>
      <circle r={86} fill="#22324A" stroke={FB.nodeGlow} strokeWidth={5} />
      <circle cy={-22} r={30} fill="#3A4C68" /><path d="M -52 52 C -46 6, 46 6, 52 52 Z" fill="#3A4C68" />
    </g>
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 620, transform: `translate(-50%,0) scale(${scale * (0.9 + 0.1 * k)})`, transformOrigin: "50% 0", opacity: k,
      background: "rgba(10,18,32,.88)", border: `2px solid ${FB.plateEdge}`, borderRadius: 30, padding: "34px 30px 38px", boxShadow: "0 30px 80px rgba(0,0,0,.6)" }}>
      <svg width={560} height={240} style={{ display: "block", margin: "0 auto" }}>
        <line x1={190} y1={120} x2={370} y2={120} stroke={FB.ghost} strokeWidth={7} strokeDasharray="16 14" strokeDashoffset={-f * 1.6} strokeLinecap="round" />
        {av(100)}{av(460)}
      </svg>
      <div style={{ textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 74, color: "#fff", margin: "12px 0 24px", letterSpacing: 1 }}>ДРУЗЬЯ?</div>
      <div style={{ display: "flex", justifyContent: "center", gap: 30 }}>{chip("ДА", p > 0.5 && pickYes, FB.made)}{chip("НЕТ", p > 0.5 && !pickYes, FB.broken)}</div>
    </div>
  );
};

/** Two bars (values in %) growing from a baseline; labels under; an optional «≈» stamp. */
export const Bars: React.FC<{ x: number; base: number; at: number; vals: [number, number]; labels: [string, string]; cols: [string, string]; scale?: number;
  stampAt?: number; grey?: number; gap?: number; barW?: number; ats?: [number, number] }> = ({ x, base, at, vals, labels, cols, scale = 16, stampAt, grey, gap = 330, barW = 210, ats }) => {
  const f = useCurrentFrame();
  const g = grey !== undefined ? interpolate(f, [grey, grey + 12], [0, 1], clamp) : 0;
  const st = stampAt !== undefined ? interpolate(f, [stampAt, stampAt + 7], [0, 1], { ...clamp, easing: ease.back }) : 0;
  return (
    <>
      {vals.map((v, i) => {
        const a0 = ats ? ats[i] : at + i * 14;
        const k = interpolate(f, [a0, a0 + 18], [0, 1], { ...clamp, easing: ease.out });
        const h = v * scale * k, left = x + i * gap;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left, top: base - v * scale, width: barW, height: v * scale, borderRadius: "14px 14px 0 0", border: `3px dashed rgba(255,255,255,.28)`, boxSizing: "border-box" }} />
            <div style={{ position: "absolute", left, top: base - h, width: barW, height: h, borderRadius: "14px 14px 0 0", background: cols[i],
              filter: `saturate(${1 - 0.85 * g}) brightness(${1 - 0.3 * g})`, boxShadow: "0 20px 50px rgba(0,0,0,.45)" }} />
            <div style={{ position: "absolute", left: left + barW / 2, top: base - h - 120, transform: "translateX(-50%)", opacity: k, fontFamily: FONT.head, fontWeight: 900,
              fontSize: 104, color: C.lime, WebkitTextStroke: `5px ${C.limeOutline}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{Math.round(v * k)} %</div>
            <div style={{ position: "absolute", left: left + barW / 2, top: base + 22, transform: "translateX(-50%)", opacity: k, fontFamily: FONT.head, fontWeight: 800,
              fontSize: 40, color: "#fff", textAlign: "center", lineHeight: 1.1, width: 320, textShadow: "0 3px 14px rgba(0,0,0,.85)" }}>{labels[i]}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: x - 40, top: base, width: gap + barW + 80, height: 6, background: "rgba(255,255,255,.7)", borderRadius: 3 }} />
      {st > 0 && (
        <div style={{ position: "absolute", left: x + (gap + barW) / 2, top: base - 260, transform: `translate(-50%,-50%) scale(${2.2 - 1.2 * st}) rotate(-8deg)`, opacity: Math.min(1, st * 1.4),
          width: 250, height: 250, borderRadius: 125, border: `10px solid ${FB.you}`, background: "rgba(6,11,20,.82)", display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: FONT.head, fontWeight: 900, fontSize: 190, lineHeight: 1, color: FB.you, boxShadow: "0 20px 60px rgba(0,0,0,.6)" }}>≈</div>
      )}
    </>
  );
};

const ICON: Record<string, React.ReactNode> = {
  pol: <g fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round"><circle cx={26} cy={38} r={15} /><path d="M 26 53 V 70 M 17 62 H 35" /><circle cx={58} cy={32} r={15} /><path d="M 69 21 L 80 10 M 71 10 H 80 V 19" /></g>,
  origin: <g fill="none" stroke="#fff" strokeWidth={6}><circle cx={45} cy={40} r={30} /><ellipse cx={45} cy={40} rx={13} ry={30} /><path d="M 15 40 H 75" /></g>,
  floor: <g fill="none" stroke="#fff" strokeWidth={6} strokeLinejoin="round"><rect x={18} y={10} width={54} height={64} rx={4} /><path d="M 18 31 H 72 M 18 52 H 72" /><rect x={38} y={56} width={14} height={18} fill="#fff" /></g>,
};
export const Chip: React.FC<{ x: number; y: number; at: number; text: string; icon: "pol" | "origin" | "floor"; anchor?: "left" | "center" }> = ({ x, y, at, text, icon, anchor = "left" }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${anchor === "center" ? "-50%" : "0"}) scale(${s})`, transformOrigin: "0 50%", opacity: Math.min(1, s * 2),
      display: "flex", alignItems: "center", gap: 22, padding: "16px 34px 16px 22px", borderRadius: 60, background: FB.plate, border: `2px solid ${FB.plateEdge}`, boxShadow: "0 14px 40px rgba(0,0,0,.5)" }}>
      <svg width={90} height={84}>{ICON[icon]}</svg>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 56, color: "#fff", letterSpacing: 1, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

export const SubscribeBtn: React.FC<{ x: number; y: number; at: number; clickAt: number }> = ({ x, y, at, clickAt }) => {
  const f = useCurrentFrame();
  const k = k01(f, at, 10);
  const press = interpolate(f, [clickAt - 2, clickAt + 2, clickAt + 8], [1, 0.92, 1], clamp);
  const on = f >= clickAt;
  const cx = interpolate(f, [at + 6, clickAt - 2], [x + 360, x + 120], { ...clamp, easing: ease.inOut }), cy = interpolate(f, [at + 6, clickAt - 2], [y + 210, y + 46], { ...clamp, easing: ease.inOut });
  const ring = interpolate(f, [clickAt, clickAt + 16], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity: k }}>
      <div style={{ position: "absolute", left: x, top: y, transform: `translateX(-50%) scale(${press})`, padding: "26px 60px", borderRadius: 60,
        background: on ? "rgba(255,255,255,.12)" : FB.you, border: `4px solid ${FB.you}`, fontFamily: FONT.head, fontWeight: 900, fontSize: 60, letterSpacing: 2,
        color: on ? FB.you : FB.ink0, whiteSpace: "nowrap", boxShadow: "0 18px 50px rgba(0,0,0,.55)" }}>{on ? "ВЗАИМНО ✓" : "ПОДПИСАТЬСЯ"}</div>
      {ring > 0 && ring < 1 && <div style={{ position: "absolute", left: cx - 60 * ring, top: cy - 60 * ring, width: 120 * ring, height: 120 * ring, borderRadius: "50%", border: `4px solid ${FB.you}`, opacity: 1 - ring }} />}
      <svg width={70} height={80} style={{ position: "absolute", left: cx - 8, top: cy - 6, overflow: "visible", filter: "drop-shadow(0 6px 10px rgba(0,0,0,.6))" }}>
        <path d="M 8 6 L 8 62 L 22 49 L 32 72 L 42 67 L 32 45 L 52 45 Z" fill="#fff" stroke={FB.ink0} strokeWidth={4} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

export const FortuneCard: React.FC<{ x: number; y: number; at: number; strikeAt: number; rot?: number }> = ({ x, y, at, strikeAt, rot = -6 }) => {
  const f = useCurrentFrame();
  const k = k01(f, at, 12);
  const s = k01(f, strikeAt, 8);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 300, height: 440, transform: `translateY(${(1 - k) * 60}px) rotate(${rot}deg)`, opacity: k * (1 - 0.35 * s),
      borderRadius: 22, background: "linear-gradient(160deg,#3B2A5C,#1E1636)", border: `6px solid ${FB.nodeGlow}`, boxShadow: "0 30px 70px rgba(0,0,0,.6)" }}>
      <svg width={300} height={440} style={{ position: "absolute", inset: 0 }}>
        <rect x={22} y={22} width={244} height={384} rx={12} fill="none" stroke={FB.nodeGlow} strokeWidth={3} opacity={0.6} />
        <path d="M 70 220 Q 144 150 218 220 Q 144 290 70 220 Z" fill="none" stroke="#fff" strokeWidth={7} />
        <circle cx={144} cy={220} r={26} fill={FB.nodeGlow} />
        {[[80, 90], [210, 110], [150, 70], [90, 350], [200, 340]].map(([sx, sy], i) => <path key={i} d={`M ${sx} ${sy - 14} L ${sx + 4} ${sy - 4} L ${sx + 14} ${sy} L ${sx + 4} ${sy + 4} L ${sx} ${sy + 14} L ${sx - 4} ${sy + 4} L ${sx - 14} ${sy} L ${sx - 4} ${sy - 4} Z`} fill="#fff" opacity={0.8} />)}
      </svg>
      {s > 0 && <>
        <div style={{ position: "absolute", left: -30, top: 200, width: 360 * s, height: 22, borderRadius: 11, background: FB.broken, transform: "rotate(-38deg)", transformOrigin: "30px 50%", boxShadow: "0 6px 18px rgba(0,0,0,.5)" }} />
        <div style={{ position: "absolute", left: -10, top: 0, width: 360 * s, height: 22, borderRadius: 11, background: FB.broken, transform: "rotate(52deg)", transformOrigin: "0 50%", boxShadow: "0 6px 18px rgba(0,0,0,.5)" }} />
      </>}
    </div>
  );
};

/** 2D «static»: many small dots flickering (deterministic per frame). */
export const Static: React.FC<{ at: number; n?: number; seed?: number }> = ({ at, n = 900, seed = 5 }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 10], [0, 1], clamp);
  if (o <= 0) return null;
  const R = rng(seed + Math.floor(f / 2) * 13);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: o * 0.8 }}>
      {Array.from({ length: n }, (_, i) => <rect key={i} x={R() * 1920} y={R() * 1080} width={3 + R() * 6} height={3 + R() * 6} fill={R() > 0.5 ? FB.ghost : "#fff"} opacity={0.15 + R() * 0.55} />)}
    </svg>
  );
};

/** Thin wrapper: a soft ink gradient on one side so type reads over footage. */
export const SideShade: React.FC<{ side?: "left" | "right" | "bottom" | "top"; k?: number }> = ({ side = "left", k = 0.78 }) => {
  const dir = side === "left" ? "90deg" : side === "right" ? "270deg" : side === "bottom" ? "0deg" : "180deg";
  return <AbsoluteFill style={{ background: `linear-gradient(${dir}, rgba(4,8,14,${k}) 0%, rgba(4,8,14,${k * 0.6}) 30%, rgba(0,0,0,0) 56%)`, pointerEvents: "none" }} />;
};

/** PairGrid copy (same order/seed logic as lib/fb/Cards PairGrid) with `greyAt`: the un-lit pairs turn grey and dim («остались ошибками»). */
export const PairGridA: React.FC<{ x: number; y: number; cell?: number; at: number; lit: number; litAt: number; litStagger?: number; seed?: number; greyAt?: number; litColor?: string }> = ({
  x, y, cell = 60, at, lit, litAt, litStagger = 5, seed = 3, greyAt, litColor = FB.made,
}) => {
  const f = useCurrentFrame();
  const R = rng(seed); const order = Array.from({ length: 100 }, (_, i) => i).map((i) => [i, R()] as [number, number]).sort((a, b) => a[1] - b[1]).map((a) => a[0]);
  const litSet = new Map(order.slice(0, lit).map((v, j) => [v, litAt + j * litStagger]));
  const g = greyAt !== undefined ? interpolate(f, [greyAt, greyAt + 14], [0, 1], clamp) : 0;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {Array.from({ length: 100 }, (_, i) => {
        const cx = x + (i % 10) * cell, cy = y + Math.floor(i / 10) * cell;
        const appear = interpolate(f, [at + (i % 10 + Math.floor(i / 10)) * 0.8, at + (i % 10 + Math.floor(i / 10)) * 0.8 + 6], [0, 1], { ...clamp, easing: ease.out });
        const la = litSet.get(i); const L = la !== undefined ? interpolate(f, [la, la + 6], [0, 1], { ...clamp, easing: ease.out }) : 0;
        const pulse = la !== undefined ? interpolate(f, [la, la + 4, la + 18], [0, 1, 0], clamp) : 0;
        const d = cell * 0.27, on = L > 0.5;
        const col = on ? litColor : g > 0.5 ? "#59606B" : FB.ghost;
        return (
          <g key={i} opacity={appear * (on ? 1 : 1 - 0.55 * g)} transform={`translate(${cx},${cy}) scale(${1 + 0.3 * pulse})`}>
            {L > 0 && <circle r={cell * 0.48} fill={litColor} opacity={0.2 * L} />}
            <line x1={-d} y1={0} x2={d} y2={0} stroke={col} strokeWidth={on ? 5 : 3} strokeLinecap="round" strokeDasharray={on ? undefined : "5 6"} opacity={on ? 1 : 0.6} />
            <circle cx={-d} cy={0} r={on ? 8 : 6} fill={on ? "#fff" : FB.nodeDim} />
            <circle cx={d} cy={0} r={on ? 8 : 6} fill={on ? "#fff" : FB.nodeDim} />
          </g>
        );
      })}
    </svg>
  );
};

/** 10×10 grid of observer nodes with an «eye» ring; `top` of them glow amber at `topAt` (лучшие 10 %). */
export const ObserverGrid: React.FC<{ x: number; y: number; cell?: number; at: number; top?: number; topAt?: number; seed?: number }> = ({ x, y, cell = 62, at, top = 0, topAt = 0, seed = 10 }) => {
  const f = useCurrentFrame();
  const R = rng(seed); const order = Array.from({ length: 100 }, (_, i) => i).map((i) => [i, R()] as [number, number]).sort((a, b) => a[1] - b[1]).map((a) => a[0]);
  const hot = new Map(order.slice(0, top).map((v, j) => [v, topAt + j * 2]));
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {Array.from({ length: 100 }, (_, i) => {
        const cx = x + (i % 10) * cell, cy = y + Math.floor(i / 10) * cell;
        const ap = interpolate(f, [at + i * 0.35, at + i * 0.35 + 6], [0, 1], { ...clamp, easing: ease.out });
        const h = hot.get(i); const H = h !== undefined ? interpolate(f, [h, h + 8], [0, 1], clamp) : 0;
        const dim = top > 0 ? interpolate(f, [topAt, topAt + 12], [1, 0.45], clamp) : 1;
        return (
          <g key={i} transform={`translate(${cx},${cy}) scale(${ap * (1 + 0.35 * H)})`} opacity={H > 0 ? 1 : dim}>
            {H > 0 && <circle r={cell * 0.55} fill={FB.you} opacity={0.25 * H} />}
            <path d={`M -17 0 Q 0 -13 17 0 Q 0 13 -17 0 Z`} fill="none" stroke={H > 0.5 ? FB.you : FB.ghost} strokeWidth={3} />
            <circle r={6} fill={H > 0.5 ? FB.you : "#fff"} />
          </g>
        );
      })}
    </svg>
  );
};
