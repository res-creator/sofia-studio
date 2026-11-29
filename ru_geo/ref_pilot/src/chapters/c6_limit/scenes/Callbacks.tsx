import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Grain, Vignette } from "../../../lib/Backgrounds";
import { S01RopePullback } from "../../c0_cold_open/scenes/S01RopePullback";
import { S12Scales } from "../../c0_cold_open/scenes/S12Scales";
import { S09Indicator } from "../../c0_cold_open/scenes/S08S09Elevator";

// Callbacks to the cold open (6.37, 6.38, 6.42) reuse the cold-open scenes as they are, entered later in their own time
// (negative Sequence offset), so the shot is literally "the first frame of the film again".

/** 6.37 «Вот ответ на вопрос,…» — the opening rope macro + pull-back into the shaft (0.01), entered 4 frames in. */
export const S637RopeMacro: React.FC = () => <Sequence from={-4}><S01RopePullback /></Sequence>;

/** 6.38 «…с которого мы начали.» — Тимур's floor display again (0.09), later floors. */
export const S638IndicatorUp: React.FC = () => <Sequence from={-60}><S09Indicator /></Sequence>;

/** 6.42 «…а трос сам себя не облегчит.» — the scales from 0.12: the coil grows again and outweighs the cabin. */
export const S642Scales: React.FC = () => <Sequence from={-30}><S12Scales /></Sequence>;

// 5×7 dot-matrix font for the floor display (digits + up arrow)
const GLYPHS: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"], "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"], "3": ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"], "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"], "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"], "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  "^": ["00100", "01110", "10101", "00100", "00100", "00100", "00100"],
  "v": ["00100", "00100", "00100", "00100", "10101", "01110", "00100"],
};
const Dots: React.FC<{ ch: string; x: number; y: number; pitch: number; color: string; dy?: number }> = ({ ch, x, y, pitch, color, dy = 0 }) => (
  <g transform={`translate(${x}, ${y + dy})`}>
    {GLYPHS[ch].flatMap((row, r) => [...row].map((c, k) => (
      <circle key={`${r}-${k}`} cx={k * pitch} cy={r * pitch} r={pitch * 0.36} fill={c === "1" ? color : "rgba(255,80,40,.07)"} />
    )))}
  </g>
);

/** 6.55 «Напишите в комментариях,…» — the same floor display, now counting down with a down arrow (Тимур едет вниз). */
export const S655IndicatorDown: React.FC = () => {
  const f = useCurrentFrame();
  const floor = 163 - Math.floor(f / 7);
  const roll = (f % 7) < 2 ? interpolate(f % 7, [0, 2], [-40, 0]) : 0;
  const arrowShift = -(((f * 3) % 60) - 30);
  const pitch = 26;
  const drift = { x: Math.sin(f / 9) * 6 + interpolate(f, [0, 42], [0, 20]), y: Math.cos(f / 11) * 4 };
  const col = "#ff5a2a";
  return (
    <AbsoluteFill style={{ background: "#0d0f12", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${drift.x}px, ${drift.y}px) scale(${interpolate(f, [0, 42], [1.12, 1.06])}) rotate(2deg)` }}>
        {/* brushed steel panel */}
        <AbsoluteFill style={{
          background: "repeating-linear-gradient(90deg, rgba(255,255,255,.025) 0 2px, rgba(0,0,0,.03) 2px 5px), linear-gradient(100deg, #5b6168 0%, #9aa1a8 38%, #6c7279 60%, #a6adb4 82%, #5d636a 100%)",
        }} />
        {/* display glass */}
        <div style={{ position: "absolute", left: 360, top: 250, width: 1200, height: 560, borderRadius: 18, background: "linear-gradient(180deg,#07080a,#0e0f12)",
          boxShadow: "inset 0 0 0 6px #2a2e33, inset 0 0 40px rgba(0,0,0,.9), 0 20px 40px rgba(0,0,0,.45)" }}>
          <svg width={1200} height={560} style={{ position: "absolute", inset: 0, filter: `drop-shadow(0 0 10px ${col}) drop-shadow(0 0 24px rgba(255,80,30,.55))` }}>
            <clipPath id="arrowclip6"><rect x={120} y={120} width={160} height={pitch * 7 + 40} /></clipPath>
            <g clipPath="url(#arrowclip6)">
              <Dots ch="v" x={150} y={150} pitch={pitch} color={col} dy={-arrowShift} />
              <Dots ch="v" x={150} y={150} pitch={pitch} color={col} dy={-arrowShift + 60 * (arrowShift > 0 ? -1 : 1) * 0} />
            </g>
            <clipPath id="digclip6"><rect x={360} y={120} width={760} height={pitch * 7 + 40} /></clipPath>
            <g clipPath="url(#digclip6)">
              {[...String(floor)].map((d, i) => <Dots key={i} ch={d} x={400 + i * pitch * 7.2} y={150} pitch={pitch} color={col} dy={i === 2 ? roll : 0} />)}
            </g>
          </svg>
          {/* glass reflection */}
          <div style={{ position: "absolute", inset: 0, borderRadius: 18, background: "linear-gradient(115deg, rgba(255,255,255,0) 30%, rgba(255,255,255,.08) 42%, rgba(255,255,255,0) 52%)" }} />
        </div>
        {/* screws */}
        {[[300, 200], [1620, 200], [300, 860], [1620, 860]].map(([x, y], i) => (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: 26, height: 26, borderRadius: 13, background: "radial-gradient(circle at 35% 35%, #d9dde1, #61676e)", boxShadow: "0 2px 3px rgba(0,0,0,.5)" }} />
        ))}
      </AbsoluteFill>
      {/* shallow depth of field: soft edges */}
      <AbsoluteFill style={{ backdropFilter: "blur(0px)", background: "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)" }} />
      <Vignette strength={0.3} />
      <Grain id="s655" opacity={0.05} />
    </AbsoluteFill>
  );
};
