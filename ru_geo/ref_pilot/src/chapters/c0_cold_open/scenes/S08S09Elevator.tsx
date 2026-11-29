import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { Pill } from "../../../lib/Type";
import { Grain, Vignette } from "../../../lib/Backgrounds";
import { ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0.08 «Тимур, выдуманный лифтёр,…» — lift doors close in front of us (POV from the cabin), label pill. */
export const S08Doors: React.FC = () => (
  <Footage src="c08_doors.mp4" startFrom={0} scale={[1.04, 1.08]} shake={1.5} credit="Фон: Baycrest, CC BY-SA 2.5"
    overlay={<Pill text="Тимур, выдуманный лифтёр" x={150} y={880} start={9} size={50} />} />
);

// 5×7 dot-matrix font for the floor display (digits + up arrow)
const GLYPHS: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"], "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"], "3": ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"], "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"], "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"], "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  "^": ["00100", "01110", "10101", "00100", "00100", "00100", "00100"],
};
const Dots: React.FC<{ ch: string; x: number; y: number; pitch: number; color: string; dy?: number }> = ({ ch, x, y, pitch, color, dy = 0 }) => (
  <g transform={`translate(${x}, ${y + dy})`}>
    {GLYPHS[ch].flatMap((row, r) => [...row].map((c, k) => (
      <circle key={`${r}-${k}`} cx={k * pitch} cy={r * pitch} r={pitch * 0.36} fill={c === "1" ? color : "rgba(255,80,40,.07)"} />
    )))}
  </g>
);

/**
 * 0.09 «…едет вверх уже третью минуту…» — lift floor indicator, drawn in code (Р5 «свой интерфейс»; no licensed
 * clip of a floor display was available): brushed-steel panel, dot-matrix LED floor number rolling up, arrow pulsing.
 */
export const S09Indicator: React.FC = () => {
  const f = useCurrentFrame();
  const floor = 118 + Math.floor(f / 7);
  const roll = (f % 7) < 2 ? interpolate(f % 7, [0, 2], [-40, 0]) : 0;
  const arrowShift = ((f * 3) % 60) - 30;
  const pitch = 26;
  const drift = { x: Math.sin(f / 9) * 6 + interpolate(f, [0, 54], [0, -20]), y: Math.cos(f / 11) * 4 };
  const col = "#ff5a2a";
  return (
    <AbsoluteFill style={{ background: "#0d0f12", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${drift.x}px, ${drift.y}px) scale(${interpolate(f, [0, 54], [1.06, 1.13])}) rotate(-2deg)` }}>
        {/* brushed steel panel */}
        <AbsoluteFill style={{
          background: "repeating-linear-gradient(90deg, rgba(255,255,255,.025) 0 2px, rgba(0,0,0,.03) 2px 5px), linear-gradient(100deg, #5b6168 0%, #9aa1a8 38%, #6c7279 60%, #a6adb4 82%, #5d636a 100%)",
        }} />
        {/* display glass */}
        <div style={{ position: "absolute", left: 360, top: 250, width: 1200, height: 560, borderRadius: 18, background: "linear-gradient(180deg,#07080a,#0e0f12)",
          boxShadow: "inset 0 0 0 6px #2a2e33, inset 0 0 40px rgba(0,0,0,.9), 0 20px 40px rgba(0,0,0,.45)" }}>
          <svg width={1200} height={560} style={{ position: "absolute", inset: 0, filter: `drop-shadow(0 0 10px ${col}) drop-shadow(0 0 24px rgba(255,80,30,.55))` }}>
            <clipPath id="arrowclip"><rect x={120} y={120} width={160} height={pitch * 7 + 40} /></clipPath>
            <g clipPath="url(#arrowclip)">
              <Dots ch="^" x={150} y={150} pitch={pitch} color={col} dy={-arrowShift} />
              <Dots ch="^" x={150} y={150} pitch={pitch} color={col} dy={-arrowShift + 60 * (arrowShift > 0 ? -1 : 1) * 0} />
            </g>
            <clipPath id="digclip"><rect x={360} y={120} width={760} height={pitch * 7 + 40} /></clipPath>
            <g clipPath="url(#digclip)">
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
      <Grain id="s09" opacity={0.05} />
    </AbsoluteFill>
  );
};
