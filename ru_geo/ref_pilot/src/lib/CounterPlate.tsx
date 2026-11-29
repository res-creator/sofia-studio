import { interpolate, useCurrentFrame } from "remotion";
import { FONT, ease } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Г11 «Счётчик в серебряной плашке» (ref 3:10–3:13): brushed-silver tablet that opens from a thin strip (0.3 s),
 * digits roll like a mechanical counter and stop; small caption under it.
 *
 * Two modes:
 *  - `text` (e.g. "1854", "13 км"): every digit rolls from `from` (same length, default all 0) to its target over
 *    `rollDur` frames starting at `start + 6`; lower places spin more turns, all stop together with an ease-out.
 *  - `value` (number, e.g. km driven by the scene): odometer — the last digit glides, higher ones flip on carry.
 *    `digits` = integer places shown, `suffix` (e.g. " км") static after the digits, `prefix` before.
 * Non-digit characters in `text` (space, "?", letters) are static.
 */
export const CounterPlate: React.FC<{
  x: number; y: number; text?: string; from?: string; value?: number; digits?: number; prefix?: string; suffix?: string;
  start?: number; rollDur?: number; size?: number; caption?: string; anchor?: "center" | "left" | "right"; tilt?: number;
}> = ({ x, y, text, from, value, digits = 2, prefix = "", suffix = "", start = 0, rollDur = 24, size = 120, caption, anchor = "center", tilt = 0 }) => {
  const f = useCurrentFrame();
  const open = interpolate(f, [start, start + 9], [0, 1], { ...clamp, easing: ease.out });
  const openW = interpolate(f, [start, start + 5], [0.35, 1], { ...clamp, easing: ease.out });
  const roll = interpolate(f, [start + 6, start + 6 + rollDur], [0, 1], { ...clamp, easing: ease.out });
  const cellH = size * 1.08;
  type Cell = { kind: "digit"; pos: number } | { kind: "static"; ch: string };
  let cells: Cell[] = [];
  if (value !== undefined) {
    const v = Math.max(0, value);
    const s = Math.floor(v).toString().padStart(digits, "0").slice(-digits);
    const frac = v - Math.floor(v);
    cells = [...prefix].map((ch) => ({ kind: "static", ch } as Cell));
    [...s].forEach((d, i) => {
      const place = s.length - 1 - i;
      // last digit glides; higher digits flip during the last 15% of the lower digit's turn when it carries
      let pos = Number(d);
      if (place === 0) pos += frac;
      else {
        const lower = Math.floor(v) % Math.pow(10, place);
        if (lower === Math.pow(10, place) - 1) pos += Math.max(0, (frac - 0.85) / 0.15);
      }
      // leading zeros hidden
      if (place > 0 && Math.floor(v) < Math.pow(10, place) && pos < 1) cells.push({ kind: "static", ch: " " });
      else cells.push({ kind: "digit", pos });
    });
    cells.push(...[...suffix].map((ch) => ({ kind: "static", ch } as Cell)));
  } else {
    const t = [...(text ?? "")]; const fr = [...(from ?? "")];
    cells = t.map((ch, i) => {
      if (!/[0-9]/.test(ch)) return { kind: "static", ch };
      const target = Number(ch), src = /[0-9]/.test(fr[i] ?? "") ? Number(fr[i]) : 0;
      const turns = (t.length - i) % 3 + 1; // lower places spin more
      const dist = ((target - src + 10) % 10) + 10 * turns;
      return { kind: "digit", pos: src + dist * roll };
    });
  }
  const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${tx}, -50%) perspective(1600px) rotateY(${tilt}deg)` }}>
      <div style={{
        transform: `scale(${openW}, ${0.06 + 0.94 * open})`, opacity: Math.min(1, open * 3),
        background: "linear-gradient(180deg, #fbfcfd 0%, #dfe3e7 22%, #b6bcc3 48%, #e9ecef 62%, #c3c8ce 82%, #9aa1a9 100%)",
        borderRadius: size * 0.16, padding: `${size * 0.1}px ${size * 0.34}px`,
        boxShadow: "0 18px 40px rgba(0,0,0,.55), 0 3px 8px rgba(0,0,0,.35), inset 0 2px 0 rgba(255,255,255,.95), inset 0 -3px 6px rgba(60,66,74,.35)",
        display: "flex", alignItems: "center", position: "relative", overflow: "hidden",
      }}>
        {/* brushed streaks */}
        <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 2px, rgba(0,0,0,.035) 2px 5px)", pointerEvents: "none" }} />
        {cells.map((c, i) => c.kind === "static" ? (
          <span key={i} style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: size, lineHeight: `${cellH}px`, color: "#16181b", whiteSpace: "pre", position: "relative" }}>{c.ch}</span>
        ) : (
          <span key={i} style={{ display: "inline-block", height: cellH, overflow: "hidden", position: "relative", width: size * 0.66, textAlign: "center", opacity: c.pos < 0 ? 0 : 1 }}>
            <span style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${-((c.pos % 10) + 10) * cellH}px)`, filter: roll > 0 && roll < 0.85 && value === undefined ? `blur(${(1 - roll) * 2.2}px)` : undefined }}>
              {Array.from({ length: 31 }, (_, k) => (
                <div key={k} style={{ height: cellH, fontFamily: FONT.head, fontWeight: 800, fontSize: size, lineHeight: `${cellH}px`, color: "#16181b" }}>{k % 10}</div>
              ))}
            </span>
          </span>
        ))}
        {/* top/bottom shade over the rolling window */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: "26%", background: "linear-gradient(180deg, rgba(150,156,164,.55), rgba(150,156,164,0))", pointerEvents: "none" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "26%", background: "linear-gradient(0deg, rgba(110,116,124,.55), rgba(110,116,124,0))", pointerEvents: "none" }} />
      </div>
      {caption && (
        <div style={{
          marginTop: size * 0.16, textAlign: "center", fontFamily: FONT.head, fontWeight: 700, fontSize: size * 0.3, color: "#fff",
          textShadow: "0 3px 10px rgba(0,0,0,.8)", opacity: interpolate(f, [start + 10, start + 16], [0, 1], clamp), letterSpacing: size * 0.01,
        }}>{caption}</div>
      )}
    </div>
  );
};
