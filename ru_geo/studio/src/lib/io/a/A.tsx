// io builder A kit (chapters 1–4). Our own 2D pieces on top of lib/io (NO 3D, no WebGL, no real UI, no Latin, no brands):
//   HubLines   — SP2: a server hub with NET lines out to «мир» dots; each line goes dark (red ✕) at its own frame.
//   LinkKeep   — a NET line A → B that snaps in the middle while the FAR end stays alive (green ✓): «банки выдержали, сломалось звено».
//   LoopFix    — SP3: «починить интернет» ↻ «нужен интернет» — two chips on a circle, arrows run round, the wifi in the middle is struck.
//   ToolChip   — chip with our own wrench/shield/update glyphs (not in the io icon set).
//   TapGrid    — SP7: 2 000 small dots that fill every second (a one-second sweep), seconds ticker under it.
//   PayCard    — SP8: our own QR / «перевод по номеру» mini screens that grey out with a red ✕.
//   ErrorWall  — SP10: a grid of our drawn monitors; each flips to OUR error card (red, «ОШИБКА», no real screen) one after another.
//   HandPass   — SP11: our drawn handwritten boarding pass (no airline), lines «written» left→right.
//   DepBoard   — SP11: our own departures board (Russian cities), rows flip whole to red «ОТМЕНЁН» (no split-flap).
//   SatBeam    — 2.07: a satellite chip with green signal waves down to a point (no internet needed).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../../theme";
import { IO, clamp, ease, rng } from "../theme";
import { Icon, IconChip, IoIcon } from "../Icons";

const pop = (f: number, a: number, d = 9) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: ease.back });
const lin = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: ease.out });

const Cross: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 34 }) => k <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${k})`}><circle r={r} fill={IO.plate} stroke={IO.off} strokeWidth={5} />
    <path d={`M ${-r * 0.4} ${-r * 0.4} L ${r * 0.4} ${r * 0.4} M ${r * 0.4} ${-r * 0.4} L ${-r * 0.4} ${r * 0.4}`} stroke={IO.off} strokeWidth={8} strokeLinecap="round" /></g>
);

/** SP2: hub at (hx, hy) → endpoints; `offAt[i]` turns line i dark with a ✕. Packets run on live lines. */
export const HubLines: React.FC<{ hx: number; hy: number; ends: [number, number][]; at: number; offAt: number[]; hubLabel?: string; endLabel?: string }> = ({
  hx, hy, ends, at, offAt, hubLabel = "СЕРВЕРЫ", endLabel }) => {
  const f = useCurrentFrame();
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {ends.map(([x, y], i) => {
          const d = lin(f, at + i * 3 + 4, 14); const off = lin(f, offAt[i], 8);
          const mx = (hx + x) / 2, my = (hy + y) / 2 - 60;
          const path = `M ${hx} ${hy} Q ${mx} ${my} ${x} ${y}`;
          const pt = (t: number) => [(1 - t) ** 2 * hx + 2 * (1 - t) * t * mx + t * t * x, (1 - t) ** 2 * hy + 2 * (1 - t) * t * my + t * t * y];
          const live = d >= 1 && off < 0.5;
          return <g key={i}>
            <path d={path} fill="none" stroke={off > 0 ? IO.offDim : IO.net} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={off > 0 ? "0.4 0.2 1" : "1 1"}
              strokeDashoffset={off > 0 ? 0 : 1 - d} opacity={off > 0 ? 0.7 : 1} style={{ filter: off > 0 ? undefined : `drop-shadow(0 0 6px ${IO.net})` }} />
            {live && [0, 0.5].map((o, j) => { const t = ((f - at) / 22 + o + i * 0.13) % 1; const [px, py] = pt(t); return <circle key={j} cx={px} cy={py} r={7} fill="#fff" />; })}
            <circle cx={x} cy={y} r={16 * pop(f, at + i * 3 + 14)} fill={off > 0.5 ? "#3A4456" : IO.net} style={{ filter: off > 0.5 ? undefined : `drop-shadow(0 0 10px ${IO.net})` }} />
            <Cross x={pt(0.55)[0]} y={pt(0.55)[1]} k={off} r={26} />
          </g>;
        })}
      </svg>
      <IconChip name="server" label={hubLabel} x={hx} y={hy} at={at - 30} size={130} color={IO.net} />
      {endLabel && <div style={{ position: "absolute", left: ends[0][0], top: ends[0][1] + 40, fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "#fff",
        transform: "translateX(-50%)", opacity: lin(f, at + 20), textShadow: "0 3px 14px rgba(0,0,0,.85)", whiteSpace: "nowrap" }}>{endLabel}</div>}
    </>
  );
};

/** A NET line a → b that snaps at `breakAt` while the far end stays alive with a green ✓ (`okAt`). */
export const LinkKeep: React.FC<{ from: [number, number]; to: [number, number]; a: IoIcon; b: IoIcon; la?: string; lb?: string; at: number; breakAt?: number; okAt?: number;
  size?: number; curve?: number; mid?: string; midAt?: number }> = ({ from, to, a, b, la, lb, at, breakAt, okAt, size = 140, curve = -90, mid, midAt }) => {
  const f = useCurrentFrame();
  const d = lin(f, at + 6, 16); const br = breakAt !== undefined ? lin(f, breakAt, 8) : 0;
  const [x1, y1] = from, [x2, y2] = to, mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + curve;
  const pt = (t: number) => [(1 - t) ** 2 * x1 + 2 * (1 - t) * t * mx + t * t * x2, (1 - t) ** 2 * y1 + 2 * (1 - t) * t * my + t * t * y2];
  const c = pt(0.5);
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} fill="none" stroke={br > 0 ? IO.offDim : IO.net} strokeWidth={6} strokeLinecap="round" pathLength={1}
          strokeDasharray={br > 0 ? `${0.44 - 0.06 * br} ${0.12 + 0.12 * br} 1` : "1 1"} strokeDashoffset={br > 0 ? 0 : 1 - d} style={{ filter: br > 0 ? undefined : `drop-shadow(0 0 8px ${IO.net})` }} />
        {d >= 1 && br < 0.5 && [0, 0.33, 0.66].map((o, i) => { const t = ((f - at) / 26 + o) % 1; const [px, py] = pt(t); return <circle key={i} cx={px} cy={py} r={9} fill="#fff" />; })}
        <Cross x={c[0]} y={c[1]} k={br} r={44} />
      </svg>
      {mid && midAt !== undefined && <div style={{ position: "absolute", left: c[0], top: c[1] + 70, transform: "translateX(-50%)", opacity: lin(f, midAt), fontFamily: FONT.head,
        fontWeight: 800, fontSize: 42, color: br > 0.5 ? IO.off : IO.net, whiteSpace: "nowrap", textShadow: "0 3px 14px rgba(0,0,0,.85)" }}>{mid}</div>}
      <IconChip name={a} label={la} x={x1} y={y1} at={at} size={size} color={IO.net} />
      <IconChip name={b} label={lb} x={x2} y={y2} at={at + 8} size={size} color={IO.works} ok={okAt} />
    </>
  );
};

const GLYPH: Record<string, string[]> = {
  wrench: ["M 64 12 C 50 10, 40 22, 44 36 L 14 66 C 8 72, 12 86, 20 86 C 26 88, 30 84, 34 80 L 64 50 C 78 54, 90 44, 88 30 L 76 42 L 64 38 L 60 26 Z"],
  shield: ["M 50 8 L 84 20 L 84 46 C 84 68, 68 84, 50 92 C 32 84, 16 68, 16 46 L 16 20 Z", "M 34 50 L 46 62 L 68 38"],
  update: ["M 78 36 A 32 32 0 1 0 82 58", "M 82 18 L 80 38 L 60 36", "M 50 34 L 50 56", "M 50 66 L 50 67"],
};
/** A chip with one of our extra glyphs (wrench / shield / update). */
export const ToolChip: React.FC<{ g: "wrench" | "shield" | "update"; label?: string; x: number; y: number; at: number; size?: number; color?: string; gone?: number }> = ({
  g, label, x, y, at, size = 140, color = IO.net, gone }) => {
  const f = useCurrentFrame(); const k = pop(f, at); const dr = lin(f, at + 2, 14); const gg = gone !== undefined ? lin(f, gone, 8) : 0; const box = size * 1.35;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * k})`, opacity: Math.min(1, k * 1.5), display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{ position: "relative", width: box, height: box, borderRadius: box * 0.24, background: IO.plate, border: `2px solid ${IO.plateEdge}`, boxShadow: `0 18px 40px rgba(0,0,0,.5), 0 0 30px ${gg > 0.5 ? IO.off : color}33`,
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={size * 0.8} height={size * 0.8} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
          {GLYPH[g].map((p, i) => <path key={i} d={p} fill="none" stroke={gg > 0.5 ? IO.off : color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1}
            strokeDashoffset={1 - Math.max(0, Math.min(1, dr * GLYPH[g].length - i))} />)}
        </svg>
      </div>
      {label && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(38, size * 0.3), color: "#fff", letterSpacing: 2, whiteSpace: "nowrap", textShadow: "0 3px 14px rgba(0,0,0,.85)", opacity: dr }}>{label}</div>}
    </div>
  );
};

/** SP3: two chips on a circle with arrows running round: left «ПОЧИНИТЬ ИНТЕРНЕТ» (wrench) → right «НУЖЕН ИНТЕРНЕТ» (wifi) → back. */
export const LoopFix: React.FC<{ cx: number; cy: number; r: number; at: number; secondAt: number; strikeAt: number; spinFrom: number }> = ({ cx, cy, r, at, secondAt, strikeAt, spinFrom }) => {
  const f = useCurrentFrame();
  const d = lin(f, secondAt + 4, 20);
  const flow = f > spinFrom ? -(f - spinFrom) * 2.2 : 0;
  const arc = (a0: number, a1: number) => { const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`; };
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs><marker id="ioaArr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill={IO.net} /></marker></defs>
        <g opacity={d}>
          <path d={arc(212, 328)} fill="none" stroke={IO.net} strokeWidth={8} strokeLinecap="round" strokeDasharray="26 16" strokeDashoffset={flow} markerEnd="url(#ioaArr)" />
          <path d={arc(32, 148)} fill="none" stroke={IO.net} strokeWidth={8} strokeLinecap="round" strokeDasharray="26 16" strokeDashoffset={flow} markerEnd="url(#ioaArr)" />
        </g>
      </svg>
      <ToolChip g="wrench" label="ПОЧИНИТЬ" x={cx - r} y={cy} at={at} size={130} color={IO.cash} />
      <IconChip name="wifi" label="НУЖЕН ИНТЕРНЕТ" x={cx + r} y={cy} at={secondAt} size={130} color={IO.net} gone={strikeAt} />
    </>
  );
};

/** SP7: 2 000 dots (50 × 40) filled by a sweep that restarts every 30 frames from `at`; seconds counter under it. */
export const TapGrid: React.FC<{ x: number; y: number; at: number; cols?: number; rows?: number; cell?: number; label?: string; inAt?: number }> = ({ x, y, at, cols = 50, rows = 40, cell = 16, label = "1 секунда", inAt }) => {
  const f = useCurrentFrame(); const k = lin(f, inAt ?? at - 6, 8);
  const t = Math.max(0, f - at); const sec = Math.floor(t / 30); const p = (t % 30) / 30;
  const R = rng(11); const order = Array.from({ length: cols * rows }, () => R());
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: k }}>
      <svg width={cols * cell} height={rows * cell}>
        {order.map((o, i) => { const lit = f >= at && o < p; return <circle key={i} cx={(i % cols) * cell + cell / 2} cy={Math.floor(i / cols) * cell + cell / 2} r={cell * 0.32}
          fill={lit ? IO.cash : "rgba(200,208,220,.22)"} />; })}
      </svg>
      <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 18, fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "#fff" }}>
        <div style={{ width: 300, height: 14, borderRadius: 7, background: "rgba(255,255,255,.15)", overflow: "hidden" }}><div style={{ width: `${p * 100}%`, height: "100%", background: IO.cash }} /></div>
        <span style={{ whiteSpace: "nowrap" }}>{label}{sec > 0 ? ` · ещё ${sec + 1}-я` : ""}</span>
      </div>
    </div>
  );
};

/** SP8: our own payment mini screens (QR code / transfer by phone number). `greyAt` dims them, a red ✕ lands. */
export const PayCard: React.FC<{ kind: "qr" | "transfer"; x: number; y: number; at: number; greyAt?: number; label: string; w?: number }> = ({ kind, x, y, at, greyAt, label, w = 460 }) => {
  const f = useCurrentFrame(); const k = pop(f, at, 10); const g = greyAt !== undefined ? lin(f, greyAt, 10) : 0;
  const R = rng(kind === "qr" ? 5 : 9);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translate(-50%,-50%) scale(${0.75 + 0.25 * k})`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ position: "relative", width: w, height: w * 1.25, borderRadius: 40, background: "linear-gradient(160deg, #2B3240, #11151D)", border: "3px solid #3A4456", boxShadow: "0 30px 70px rgba(0,0,0,.55)", padding: 30, boxSizing: "border-box",
        filter: `grayscale(${g}) brightness(${1 - 0.45 * g})` }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 26, background: IO.screen, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
          {kind === "qr" ? <svg width={w * 0.56} height={w * 0.56} viewBox="0 0 21 21">
            <rect width={21} height={21} fill="#fff" rx={1} />
            {Array.from({ length: 21 * 21 }, (_, i) => { const cx = i % 21, cy = Math.floor(i / 21); const fin = (cx < 7 && cy < 7) || (cx > 13 && cy < 7) || (cx < 7 && cy > 13);
              const on = fin ? (cx % 6 === 0 || cy % 6 === 0 || (cx % 7 > 1 && cx % 7 < 5 && cy % 7 > 1 && cy % 7 < 5)) && !((cx === 7) || (cy === 7)) : R() > 0.55;
              return on ? <rect key={i} x={cx} y={cy} width={1} height={1} fill="#111" /> : null; })}
          </svg> : <>
            <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 34, color: IO.screenDim }}>Перевод по номеру</div>
            <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 32, color: "#fff", whiteSpace: "nowrap" }}>+7 ••• ••• •• ••</div>
            <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: "#fff" }}>500 ₽</div>
            <div style={{ padding: "16px 50px", borderRadius: 22, background: IO.net, color: IO.ink, fontFamily: FONT.head, fontWeight: 900, fontSize: 38 }}>Отправить</div>
          </>}
        </div>
      </div>
      {g > 0 && <svg width={w} height={w * 1.25} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <g transform={`translate(${w / 2},${w * 0.625}) scale(${g})`}><circle r={70} fill={IO.plate} stroke={IO.off} strokeWidth={7} /><path d="M -28 -28 L 28 28 M 28 -28 L -28 28" stroke={IO.off} strokeWidth={12} strokeLinecap="round" /></g></svg>}
      <div style={{ marginTop: 26, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 44, color: g > 0.5 ? IO.off : "#fff", textShadow: "0 3px 14px rgba(0,0,0,.85)", whiteSpace: "nowrap" }}>{label}</div>
    </div>
  );
};

/** One of our monitors; `errAt` flips it to OUR error card (dark red, «!» and «ОШИБКА»). */
const Monitor: React.FC<{ x: number; y: number; w: number; at: number; errAt: number; big?: boolean }> = ({ x, y, w, at, errAt, big }) => {
  const f = useCurrentFrame(); const k = lin(f, at, 6); const e = f >= errAt; const ek = pop(f, errAt, 6); const h = w * 0.6;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: k }}>
      <div style={{ width: w, height: h, borderRadius: w * 0.04, background: "#1A2130", border: `${Math.max(3, w * 0.02)}px solid #3A4456`, overflow: "hidden", position: "relative",
        boxShadow: e ? `0 0 ${w * 0.15}px ${IO.offDim}` : "0 10px 30px rgba(0,0,0,.5)" }}>
        {!e ? <div style={{ position: "absolute", inset: w * 0.06, display: "flex", flexDirection: "column", gap: w * 0.04 }}>
          {[0.8, 0.6, 0.7, 0.45].map((v, i) => <div key={i} style={{ height: w * 0.05, width: `${v * 100}%`, borderRadius: w * 0.025, background: i ? "#2A3446" : IO.netDim }} />)}</div> :
          <div style={{ position: "absolute", inset: 0, background: "#3A1219", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: w * 0.03, transform: `scale(${0.85 + 0.15 * ek})` }}>
            <div style={{ width: w * 0.2, height: w * 0.2, borderRadius: "50%", border: `${w * 0.02}px solid ${IO.off}`, display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: FONT.head, fontWeight: 900, fontSize: w * 0.14, color: IO.off, lineHeight: 1 }}>!</div>
            {big && <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: w * 0.085, color: "#fff", letterSpacing: 2 }}>ОШИБКА</div>}
            {big && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: w * 0.05, color: "rgba(255,255,255,.7)" }}>Перезагрузка не помогла</div>}
          </div>}
      </div>
      <div style={{ width: w * 0.24, height: w * 0.06, margin: "0 auto", background: "#2A3446" }} /><div style={{ width: w * 0.4, height: w * 0.025, margin: "0 auto", borderRadius: 6, background: "#3A4456" }} />
    </div>
  );
};
/** SP10: grid of monitors; the first (big, left) flips at `firstAt`, then the rest spread from it (seeded order) between spreadAt..spreadAt+spreadDur. */
export const ErrorWall: React.FC<{ x: number; y: number; cols: number; rows: number; w: number; gap: number; at: number; spreadAt: number; spreadDur: number }> = ({ x, y, cols, rows, w, gap, at, spreadAt, spreadDur }) => {
  const R = rng(21); const n = cols * rows; const order = Array.from({ length: n }, (_, i) => ({ i, o: R() })).sort((a, b) => a.o - b.o).map((d, j) => [d.i, j] as const);
  const when = new Map(order.map(([i, j]) => [i, spreadAt + (j / n) * spreadDur]));
  return <>{Array.from({ length: n }, (_, i) => <Monitor key={i} x={x + (i % cols) * (w + gap)} y={y + Math.floor(i / cols) * (w * 0.75 + gap)} w={w} at={at + (i % cols)} errAt={when.get(i)!} />)}</>;
};
export { Monitor };

/** SP11: our handwritten boarding pass (no airline, no barcode). Fields written in ink one after another from `at` (every `step` frames). */
export const HandPass: React.FC<{ x: number; y: number; at: number; step?: number; rot?: number; scale?: number }> = ({ x, y, at, step = 9, rot = -4, scale = 1 }) => {
  const f = useCurrentFrame(); const k = pop(f, at - 10, 12);
  const ink = "#1F3C8A";
  const hand = (t: string, i: number, size = 54, w = 1) => {
    const p = lin(f, at + i * step, step + 4);
    return <div style={{ fontFamily: FONT.small, fontStyle: "italic", fontWeight: 500, fontSize: size, color: ink, transform: `rotate(${(i % 3 - 1) * 1.2}deg) skewX(-10deg)`, whiteSpace: "nowrap",
      clipPath: `inset(-20% ${(1 - p) * 100}% -20% -2%)`, letterSpacing: 1, opacity: w }}>{t}</div>;
  };
  const field = (lab: string, val: string, i: number, wd: number) => (
    <div style={{ width: wd }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 26, color: IO.inkDim, letterSpacing: 3 }}>{lab}</div>
      <div style={{ borderBottom: `3px solid ${IO.inkDim}55`, paddingBottom: 4, minHeight: 66 }}>{hand(val, i)}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${scale * (0.85 + 0.15 * k)})`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ width: 1060, height: 470, borderRadius: 26, background: `linear-gradient(170deg, ${IO.paper}, #E6E1D6)`, boxShadow: "0 40px 80px rgba(0,0,0,.55)", display: "flex", overflow: "hidden" }}>
        <div style={{ flex: 1, padding: "36px 44px", display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 40, color: IO.ink, letterSpacing: 4 }}>ПОСАДОЧНЫЙ ТАЛОН</div>
          <div style={{ display: "flex", gap: 40 }}>{field("ОТКУДА", "Дели", 0, 300)}{field("КУДА", "Мумбаи", 1, 320)}</div>
          <div style={{ display: "flex", gap: 40 }}>{field("ВЫХОД", "12", 2, 160)}{field("МЕСТО", "14 А", 3, 180)}{field("ВРЕМЯ", "11:40", 4, 200)}</div>
        </div>
        <div style={{ width: 230, borderLeft: `4px dashed ${IO.inkDim}66`, padding: "36px 28px", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 26, color: IO.inkDim, letterSpacing: 3 }}>МЕСТО</div>
          {hand("14 А", 5, 72)}
          <div style={{ marginTop: 30 }}>{hand("от руки", 6, 40)}</div>
        </div>
      </div>
    </div>
  );
};

/** SP11: our departures board (Russian city names, no airline). Row i flips WHOLE to red «ОТМЕНЁН» at `cancelAt[i]`. */
export const DepBoard: React.FC<{ x: number; y: number; at: number; cancelAt: number[]; w?: number }> = ({ x, y, at, cancelAt, w = 900 }) => {
  const f = useCurrentFrame(); const k = lin(f, at - 8, 10);
  const rows = [["09:10", "ДАЛЛАС"], ["09:25", "ЧИКАГО"], ["09:40", "МАЙАМИ"], ["10:05", "ДЕНВЕР"], ["10:20", "БОСТОН"], ["10:35", "СИЭТЛ"], ["10:50", "ХЬЮСТОН"]];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: k, background: "#0B1018", border: "3px solid #2A3446", borderRadius: 24, padding: "24px 34px", boxShadow: "0 30px 70px rgba(0,0,0,.55)" }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: IO.cash, letterSpacing: 4, marginBottom: 12 }}>ВЫЛЕТ</div>
      {rows.map(([t, c], i) => { const off = f >= (cancelAt[i] ?? 1e9); const p = cancelAt[i] !== undefined ? pop(f, cancelAt[i], 6) : 0;
        return <div key={i} style={{ display: "flex", alignItems: "center", gap: 30, height: 74, borderTop: "2px solid #1C2433", fontFamily: FONT.head, fontWeight: 800, fontSize: 42, color: "#fff", fontVariantNumeric: "tabular-nums" }}>
          <span style={{ width: 150, color: IO.screenDim }}>{t}</span><span style={{ flex: 1 }}>{c}</span>
          <span style={{ width: 280, textAlign: "right", color: off ? IO.off : IO.works, transform: off ? `scale(${0.8 + 0.2 * p})` : undefined, display: "inline-block" }}>{off ? "ОТМЕНЁН" : "ПО ПЛАНУ"}</span>
        </div>; })}
    </div>
  );
};

/** 2.07: satellite chip high up; green signal arcs travel down to (tx, ty) every 20 frames from `at`. */
export const SatBeam: React.FC<{ sx: number; sy: number; tx: number; ty: number; at: number; okAt?: number }> = ({ sx, sy, tx, ty, at, okAt }) => {
  const f = useCurrentFrame(); const ang = (Math.atan2(ty - sy, tx - sx) * 180) / Math.PI; const L = Math.hypot(tx - sx, ty - sy);
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <g transform={`translate(${sx},${sy}) rotate(${ang})`}>
          <line x1={90} y1={0} x2={L - 40} y2={0} stroke={IO.worksDim} strokeWidth={3} strokeDasharray="6 14" opacity={lin(f, at)} />
          {f >= at && [0, 1, 2].map((i) => { const t = (((f - at) / 36 + i / 3) % 1); const d = 90 + t * (L - 130);
            return <path key={i} d={`M ${d} -${30 + 20 * t} A ${40 + 30 * t} ${40 + 30 * t} 0 0 1 ${d} ${30 + 20 * t}`} fill="none" stroke={IO.works} strokeWidth={6} strokeLinecap="round" opacity={1 - t * 0.6} />; })}
        </g>
      </svg>
      <IconChip name="satellite" label="СПУТНИКИ" x={sx} y={sy} at={at - 4} size={120} color={IO.works} ok={okAt} />
    </>
  );
};

/** Fades its children in/out on frame ranges (local). */
export const Show: React.FC<{ from?: number; to?: number; children: React.ReactNode; d?: number }> = ({ from = -100, to = 1e9, children, d = 8 }) => {
  const f = useCurrentFrame(); const o = interpolate(f, [from, from + d, to, to + d], [0, 1, 1, 0], clamp);
  return o <= 0 ? null : <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};
export { Icon };
