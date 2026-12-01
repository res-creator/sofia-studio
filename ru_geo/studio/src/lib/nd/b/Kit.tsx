// nd builder-B kit (chapters 4–7). Our own 2D pieces, no logos, Russian only, numbers appear whole (no split-flap).
//   WordChip   — a big plate with an optional line icon + a word (ПРОПУСК / БУМАГА, ДИПЛОМ / ЭКЗАМЕН + ПРАКТИКА…), pops in at `at`.
//   Building   — one «company» block (drawn office building with windows); lights in `color` at `litAt`; big % on top, label under (SP13).
//   Head       — a faceless side-profile head outline; inside it the diploma line stays as a faint paper strip that glows at `glowAt` (SP14).
//   Steps      — rising steps (ladder): value on top of each step (appears whole), label under; `dimAt` greys a step out (SP16, 5.05).
//   Checklist  — rows with a drawn tick box; the tick draws at each row's `at` (6.04).
//   Licence    — our drawn licence card «ЛИЦЕНЗИЯ» (no real document, no emblem) (6.05/6.06).
//   TileWall   — SP12 pull-back: one tile = 100 new hires (a 10×10 dot block with ONE green); the camera pulls back from that tile to a
//                10×10 wall of «должности», only a few tiles lit (`lit`, `litAt`).
//   Arrow      — a drawn arrow (back arrow for «откат», forward arrow between chips).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { ND, clamp, ease } from "../theme";
import { Icon, NdIcon } from "../Icons";

const pop = (f: number, at: number, d = 9) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: ease.back });
const fade = (f: number, at: number, d = 10) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: ease.out });
const numStyle = (size: number, color: string = C.lime): React.CSSProperties => ({ fontFamily: FONT.head, fontWeight: 900, fontSize: size, lineHeight: 1, color, whiteSpace: "nowrap",
  WebkitTextStroke: `${size * 0.045}px ${C.limeOutline}`, paintOrder: "stroke fill", textShadow: "0 10px 30px rgba(0,0,0,.55)", letterSpacing: -1 });

export const WordChip: React.FC<{ x: number; y: number; at: number; text: string; icon?: NdIcon; color?: string; size?: number; dimAt?: number; out?: number }> = ({
  x, y, at, text, icon, color = ND.open, size = 80, dimAt, out }) => {
  const f = useCurrentFrame();
  const k = pop(f, at); const d = interpolate(f, [at + 2, at + 16], [0, 1], clamp);
  const dm = dimAt !== undefined ? interpolate(f, [dimAt, dimAt + 10], [1, 0.4], clamp) : 1;
  const o = out !== undefined ? interpolate(f, [out, out + 8], [1, 0], clamp) : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 1.5) * dm * o,
      display: "flex", alignItems: "center", gap: size * 0.35, padding: `${size * 0.32}px ${size * 0.55}px`, borderRadius: size * 0.36, background: ND.plate,
      border: `3px solid ${color}`, boxShadow: `0 20px 50px rgba(0,0,0,.55), 0 0 40px ${color}44`, whiteSpace: "nowrap" }}>
      {icon && <Icon name={icon} size={size * 1.15} color={color} draw={d} width={7} />}
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, color: "#fff", letterSpacing: 2, lineHeight: 1 }}>{text}</div>
    </div>
  );
};

export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; at: number; color?: string; width?: number; dur?: number }> = ({ x1, y1, x2, y2, at, color = "#fff", width = 10, dur = 12 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ease.out });
  if (k <= 0) return null;
  const x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k; const a = Math.atan2(y2 - y1, x2 - x1); const h = width * 3.2;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <line x1={x1} y1={y1} x2={x} y2={y} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path d={`M ${x - h * Math.cos(a - 0.5)} ${y - h * Math.sin(a - 0.5)} L ${x} ${y} L ${x - h * Math.cos(a + 0.5)} ${y - h * Math.sin(a + 0.5)}`} fill="none" stroke={color}
        strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** One company as a drawn office block. Base at (x, y) = bottom-left. */
export const Building: React.FC<{ x: number; y: number; w?: number; h?: number; at: number; litAt?: number; color?: string; pct?: string; label?: string[]; labelSize?: number; dimAt?: number }> = ({
  x, y, w = 300, h = 380, at, litAt, color = ND.open, pct, label = [], labelSize = 42, dimAt }) => {
  const f = useCurrentFrame();
  const k = fade(f, at, 12); const l = litAt !== undefined ? fade(f, litAt, 10) : 0; const pk = litAt !== undefined ? pop(f, litAt + 2) : 0;
  const dm = dimAt !== undefined ? interpolate(f, [dimAt, dimAt + 10], [1, 0.35], clamp) : 1;
  const cols = 4, rows = 6, ww = (w - 60) / cols, wh = (h - 90) / rows;
  return (
    <div style={{ position: "absolute", left: x, top: y - h, width: w, height: h, opacity: k * dm, transform: `translateY(${(1 - k) * 30}px)` }}>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <rect x={0} y={0} width={w} height={h} rx={10} fill={l > 0 ? `rgba(${color === ND.line ? "224,70,90" : color === ND.grad ? "91,155,232" : "91,208,138"},${0.16 * l})` : "rgba(255,255,255,.04)"}
          stroke={l > 0.5 ? color : "rgba(200,208,220,.55)"} strokeWidth={5} />
        {Array.from({ length: rows * cols }, (_, i) => <rect key={i} x={30 + (i % cols) * ww + 6} y={24 + Math.floor(i / cols) * wh + 6} width={ww - 12} height={wh - 14} rx={3}
          fill={l > 0.5 && (i * 7) % 5 !== 0 ? color : "rgba(200,208,220,.25)"} opacity={l > 0.5 ? 0.85 : 1} />)}
        <rect x={w / 2 - 28} y={h - 64} width={56} height={64} fill="#0B0F14" stroke={l > 0.5 ? color : "rgba(200,208,220,.55)"} strokeWidth={4} />
      </svg>
      {pct && <div style={{ position: "absolute", left: w / 2, bottom: h + 24, transform: `translateX(-50%) scale(${0.8 + 0.2 * pk})`, opacity: pk, ...numStyle(120) }}>{pct}</div>}
      {label.map((t, i) => <div key={i} style={{ position: "absolute", left: w / 2, top: h + 22 + i * labelSize * 1.15, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 800,
        fontSize: labelSize, color: "#fff", whiteSpace: "nowrap", opacity: pk, textShadow: "0 3px 14px rgba(0,0,0,.85)" }}>{t}</div>)}
    </div>
  );
};

/** Faceless side-profile head (outline only, facing left). The paper strip inside = the diploma line that stays in the head. */
export const Head: React.FC<{ x: number; y: number; h?: number; at: number; glowAt?: number; stripAt?: number; color?: string }> = ({ x, y, h = 760, at, glowAt, stripAt, color = ND.twin }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: ease.out });
  const s = stripAt !== undefined ? fade(f, stripAt, 12) : 1;
  const g = glowAt !== undefined ? interpolate(f, [glowAt, glowAt + 8, glowAt + 50], [0, 1, 0.55], clamp) : 0;
  const sc = h / 100;
  const P = "M 66 98 L 66 82 C 82 76, 90 60, 88 42 C 86 18, 68 4, 46 4 C 26 4, 12 18, 11 36 C 10 44, 8 49, 3 56 C 2 59, 4 61, 8 61 L 10 61 C 10 66, 10 70, 13 72 C 11 74, 12 77, 15 78 C 14 83, 17 87, 24 87 C 30 87, 34 86, 38 87 L 38 98";
  return (
    <div style={{ position: "absolute", left: x, top: y, width: h * 0.95, height: h }}>
      <svg width={h * 0.95} height={h} viewBox="0 0 95 100" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={P} fill="rgba(174,182,194,.06)" stroke={color} strokeWidth={1.1} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      </svg>
      <div style={{ position: "absolute", left: 22 * sc, top: 22 * sc, width: 60 * sc, padding: `${2.2 * sc}px ${2.6 * sc}px`, transform: "rotate(-3deg)", opacity: s * (0.55 + 0.45 * g),
        background: `linear-gradient(170deg, ${ND.paper}, ${ND.paperShade})`, borderRadius: 6, borderBottom: `${0.9 * sc}px solid ${ND.line}`,
        boxShadow: g > 0.01 ? `0 0 ${60 * g}px rgba(224,70,90,${0.75 * g})` : "0 10px 30px rgba(0,0,0,.4)",
        fontFamily: FONT.head, fontWeight: 800, fontSize: 5.6 * sc, lineHeight: 1.12, color: ND.ink }}>Высшее<br />образование<br />обязательно</div>
    </div>
  );
};

/** Rising steps. Baseline at y (bottom), first step left at x. Heights in px. Values appear whole on each step's `at`. */
export const Steps: React.FC<{ x: number; y: number; at: number; w?: number; gap?: number; items: { label: string; h: number; text?: string; sub?: string; at: number; color?: string; dimAt?: number }[];
  textColor?: string; textSize?: number; labelSize?: number }> = ({ x, y, at, w = 300, gap = 30, items, textColor = C.lime, textSize = 92, labelSize = 42 }) => {
  const f = useCurrentFrame();
  const k = fade(f, at, 10);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity: k }}>
      <div style={{ position: "absolute", left: x - 30, top: y, width: items.length * (w + gap) + 30, height: 4, background: "rgba(255,255,255,.55)" }} />
      {items.map((it, i) => {
        const g = interpolate(f, [it.at, it.at + 14], [0, 1], { ...clamp, easing: ease.out }); const p = pop(f, it.at + 4);
        const dm = it.dimAt !== undefined ? interpolate(f, [it.dimAt, it.dimAt + 10], [1, 0.38], clamp) : 1;
        const col = it.color ?? ND.grad; const bh = it.h * g; const left = x + i * (w + gap);
        return (
          <div key={i} style={{ position: "absolute", left, top: 0, width: w, opacity: dm }}>
            <div style={{ position: "absolute", left: 0, top: y - bh, width: w, height: bh, borderRadius: "12px 12px 0 0", background: `linear-gradient(180deg, ${col}, ${col}99)`,
              boxShadow: `0 0 30px ${col}44` }} />
            {it.text && <div style={{ position: "absolute", left: w / 2, top: y - it.h - textSize - 24 - (it.sub ? 52 : 0), transform: `translateX(-50%) scale(${0.8 + 0.2 * p})`, opacity: p, ...numStyle(textSize, textColor) }}>{it.text}</div>}
            {it.sub && <div style={{ position: "absolute", left: w / 2, top: y - it.h - 66, transform: "translateX(-50%)", opacity: p, fontFamily: FONT.head, fontWeight: 800, fontSize: 40,
              color: "#fff", whiteSpace: "nowrap", textShadow: "0 3px 14px rgba(0,0,0,.85)" }}>{it.sub}</div>}
            <div style={{ position: "absolute", left: w / 2, top: y + 18, transform: "translateX(-50%)", fontFamily: FONT.head, fontWeight: 800, fontSize: labelSize, color: "#fff",
              whiteSpace: "nowrap", opacity: Math.max(g, 0), textShadow: "0 3px 14px rgba(0,0,0,.85)", textAlign: "center", lineHeight: 1.1 }}>{it.label}</div>
          </div>
        );
      })}
    </div>
  );
};

export const Checklist: React.FC<{ x: number; y: number; at: number; rows: { text: string; at: number }[]; size?: number; gap?: number; color?: string }> = ({ x, y, at, rows, size = 64, gap = 150, color = ND.open }) => {
  const f = useCurrentFrame();
  return (
    <>{rows.map((r, i) => {
      const k = fade(f, at + i * 3, 10); const t = interpolate(f, [r.at, r.at + 10], [0, 1], { ...clamp, easing: ease.out }); const p = pop(f, r.at);
      const b = size * 1.3;
      return (
        <div key={i} style={{ position: "absolute", left: x, top: y + i * gap, display: "flex", alignItems: "center", gap: 36, opacity: k, transform: `translateX(${(1 - k) * -20}px)` }}>
          <div style={{ position: "relative", width: b, height: b, borderRadius: 16, border: `4px solid ${t > 0.3 ? color : "rgba(255,255,255,.55)"}`, background: ND.plate,
            boxShadow: t > 0.3 ? `0 0 30px ${color}55` : "none", transform: `scale(${1 + 0.08 * p * (1 - t)})` }}>
            <div style={{ position: "absolute", left: b * 0.08, top: b * 0.04 }}><Icon name="check" size={b * 0.84} color={color} draw={t} width={12} /></div>
          </div>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, color: t > 0.3 ? "#fff" : "rgba(255,255,255,.72)", whiteSpace: "nowrap", textShadow: "0 4px 18px rgba(0,0,0,.8)" }}>{r.text}</div>
        </div>
      );
    })}</>
  );
};

/** Our drawn licence card (no emblem, no real document). */
export const Licence: React.FC<{ x: number; y: number; at: number; w?: number; rot?: number; stampAt?: number; scale?: number }> = ({ x, y, at, w = 620, rot = -3, stampAt, scale = 1 }) => {
  const f = useCurrentFrame();
  const k = fade(f, at, 12); const st = stampAt !== undefined ? pop(f, stampAt, 8) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: k, transform: `translateY(${(1 - k) * 40}px) rotate(${rot}deg) scale(${scale})`, transformOrigin: "0 0",
      background: `linear-gradient(170deg, ${ND.paper}, ${ND.paperShade})`, borderRadius: 18, padding: "36px 46px 44px", boxShadow: "0 30px 70px rgba(0,0,0,.6)", borderTop: `14px solid ${ND.lawDeep}` }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, letterSpacing: 6, color: ND.inkDim }}>ГОСУДАРСТВО</div>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 84, color: ND.ink, lineHeight: 1.05, marginTop: 6 }}>ЛИЦЕНЗИЯ</div>
      <div style={{ display: "flex", gap: 28, marginTop: 26, alignItems: "center" }}>
        <div style={{ width: 120, height: 150, borderRadius: 10, background: ND.rule, display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden" }}>
          <Icon name="person" size={130} color={ND.inkDim} width={6} />
        </div>
        <div style={{ flex: 1 }}>{[0.9, 0.7, 0.8, 0.5].map((q, i) => <div key={i} style={{ height: 16, width: `${q * 100}%`, borderRadius: 8, background: ND.rule, margin: "14px 0" }} />)}</div>
      </div>
      {st > 0 && <div style={{ position: "absolute", right: 34, bottom: 26, width: 150, height: 150, borderRadius: 75, border: `8px solid ${ND.lawDeep}`, opacity: 0.85 * Math.min(1, st),
        transform: `rotate(-14deg) scale(${1.4 - 0.4 * st})`, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="check" size={100} color={ND.lawDeep} width={12} /></div>}
    </div>
  );
};

/** SP12 pull-back. A 10×10 wall of «должности» tiles centred at (cx, cy). Tile `focus` holds a 10×10 block of person-dots with ONE green
 *  (the +1 на 100). From `pullA` to `pullB` the camera pulls back from that tile (scale `zoom` → 1); other tiles fade in; `lit` tiles turn green at `litAt`. */
export const TileWall: React.FC<{ cx: number; cy: number; at: number; tile?: number; gap?: number; focus?: number; zoom?: number; pullA: number; pullB: number; lit: number[]; litAt: number; litStagger?: number }> = ({
  cx, cy, at, tile = 60, gap = 10, focus = 44, zoom = 9, pullA, pullB, lit, litAt, litStagger = 6 }) => {
  const f = useCurrentFrame();
  const W = 10 * tile + 9 * gap; const x0 = cx - W / 2, y0 = cy - W / 2;
  const fx = x0 + (focus % 10) * (tile + gap) + tile / 2, fy = y0 + Math.floor(focus / 10) * (tile + gap) + tile / 2;
  const p = interpolate(f, [pullA, pullB], [0, 1], { ...clamp, easing: ease.inOut });
  const s = zoom * Math.pow(1 / zoom, p);                      // exponential zoom reads as a steady pull-back
  const tx = (1 - p) * (cx - fx * s), ty = (1 - p) * (cy - fy * s);   // focus tile centred while zoomed in, settles into the wall at p = 1
  const k = fade(f, at, 10); const others = interpolate(p, [0.25, 0.8], [0, 1], clamp);
  const cell = tile / 10;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity: k }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <g transform={`translate(${tx},${ty}) scale(${s})`}>
          {Array.from({ length: 100 }, (_, i) => {
            const x = x0 + (i % 10) * (tile + gap), y = y0 + Math.floor(i / 10) * (tile + gap);
            const li = lit.indexOf(i); const l = li >= 0 ? interpolate(f, [litAt + li * litStagger, litAt + li * litStagger + 8], [0, 1], clamp) : 0;
            if (i === focus) return (
              <g key={i}>
                <rect x={x - 1} y={y - 1} width={tile + 2} height={tile + 2} rx={2} fill={`rgba(91,208,138,${0.10 + 0.25 * l})`} stroke={l > 0.3 || p > 0.5 ? ND.open : "rgba(200,208,220,.55)"} strokeWidth={1.2 / Math.max(1, s / 3)} />
                {Array.from({ length: 100 }, (_, j) => {
                  const dx = x + (j % 10) * cell + cell / 2, dy = y + Math.floor(j / 10) * cell + cell / 2; const g = j === 45;
                  return <g key={j}><circle cx={dx} cy={dy - cell * 0.17} r={cell * 0.15} fill={g ? ND.open : "rgba(200,208,220,.85)"} />
                    <path d={`M ${dx - cell * 0.25} ${dy + cell * 0.3} C ${dx - cell * 0.25} ${dy}, ${dx + cell * 0.25} ${dy}, ${dx + cell * 0.25} ${dy + cell * 0.3} Z`} fill={g ? ND.open : "rgba(200,208,220,.85)"} /></g>;
                })}
              </g>
            );
            return <rect key={i} x={x} y={y} width={tile} height={tile} rx={6} opacity={others} fill={l > 0.5 ? ND.open : "rgba(200,208,220,.16)"}
              stroke={l > 0.5 ? ND.open : "rgba(200,208,220,.35)"} strokeWidth={2} />;
          })}
        </g>
      </svg>
    </div>
  );
};
