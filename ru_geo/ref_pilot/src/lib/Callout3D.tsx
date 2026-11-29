import { interpolate, useCurrentFrame } from "remotion";
import { Cam, project } from "./three/CameraRig";
import { Callout, LimeNumber } from "./Type";
import { C, ease } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type V3 = [number, number, number];

/**
 * Г2 callouts pinned to 3D points (ref 0:13–0:17, 0:46–0:49): the anchor is a world point projected with the shot's
 * camera every frame, so the leader stays glued to the object while the camera moves. Use OUTSIDE the ThreeCanvas,
 * with the same `cam` you pass to <CameraRig/>.
 *   <Callout3D cam={cam} at={[0.5, 2, 0]} text="61 м" start={10} />
 * Colour convention (§6 Г2): length lime, width teal, height crimson.
 */
export const Callout3D: React.FC<{
  cam: Cam; at: V3; text: string; start?: number; color?: string; rise?: number; shelf?: number; dir?: 1 | -1; up?: 1 | -1; size?: number;
}> = ({ cam, at, ...rest }) => {
  const p = project(at, cam);
  return <Callout from={{ x: p.x, y: p.y }} {...rest} />;
};

/** Edge highlight (§6 Г2 «ребро объекта подсвечивается пунктиром того же цвета»): dashed line a→b in 3D, drawn in 0.3 s. */
export const EdgeDash3D: React.FC<{ cam: Cam; a: V3; b: V3; start?: number; color?: string; width?: number; dash?: number }> = ({
  cam, a, b, start = 0, color = C.lime, width = 6, dash = 16,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + 9], [0, 1], { ...clamp, easing: ease.out });
  if (p <= 0) return null;
  const A = project(a, cam), B = project(b, cam);
  const ex = A.x + (B.x - A.x) * p, ey = A.y + (B.y - A.y) * p;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <line x1={A.x} y1={A.y} x2={ex} y2={ey} stroke={color} strokeWidth={width} strokeDasharray={`${dash} ${dash * 0.6}`} strokeLinecap="butt"
        style={{ filter: `drop-shadow(0 0 6px ${color}88)` }} />
    </svg>
  );
};

/**
 * Г4 bracket between two 3D points (vertical by default: a = bottom, b = top) with a typed lime label beside it.
 * `side` = which way the ticks point back to the object (-1: ticks to the left, bracket stands right of the object).
 * Animated top (`b`) lets the caller stretch it (the "bracket extends" beat).
 */
export const Bracket3D: React.FC<{
  cam: Cam; a: V3; b: V3; start?: number; text?: string; textStart?: number; color?: string; size?: number; tick?: number; w?: number; side?: 1 | -1;
  labelAt?: number; // 0..1 along the bracket where the label sits (default middle)
}> = ({ cam, a, b, start = 0, text, textStart, color = C.lime, size = 86, tick = 30, w = 5, side = -1, labelAt = 0.5 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + 10], [0, 1], { ...clamp, easing: ease.out });
  if (p <= 0) return null;
  const A = project(a, cam), B = project(b, cam);
  const tx = B.x + (A.x - B.x) * (1 - p), ty = A.y + (B.y - A.y) * p;
  const d = `M${A.x + side * tick} ${A.y}H${A.x}L${tx} ${ty}H${tx + side * tick}`;
  const lx = A.x + (B.x - A.x) * labelAt, ly = A.y + (B.y - A.y) * labelAt;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={d} fill="none" stroke="#fff" strokeWidth={w} strokeLinejoin="miter" style={{ filter: "drop-shadow(0 2px 5px rgba(0,0,0,.6))" }} />
      </svg>
      {text && <LimeNumber text={text} size={size} start={textStart ?? start + 8} color={color} x={lx - side * 24} y={ly + size * 0.42} anchor={side === -1 ? "left" : "right"} />}
    </>
  );
};
