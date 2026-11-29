import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ease } from "./theme";
import { PinLabel, SourceCredit } from "./Type";
import { Vignette } from "./Backgrounds";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Г12 satellite plate with a continuous camera (centre in plate px + zoom). Overlays are given in plate pixel
 * coordinates and live inside the same transform, so they stick to the ground. `tiltDeg` adds a slight
 * perspective tilt (the reference map moves 2–5 %/s and leans a little).
 */
export const MapSatellite: React.FC<{
  src: string; w: number; h: number; cam: { cx: number; cy: number; zoom: number }; tiltDeg?: number; credit?: string; children?: React.ReactNode;
}> = ({ src, w, h, cam, tiltDeg = 0, credit, children }) => {
  const k = (1920 / w) * cam.zoom;
  return (
    <AbsoluteFill style={{ background: "#0b141d", overflow: "hidden", perspective: 2200 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transformOrigin: "0 0",
        transform: `translate(960px, 540px) rotateX(${tiltDeg}deg) scale(${k}) translate(${-cam.cx}px, ${-cam.cy}px)` }}>
        <Img src={staticFile(src)} style={{ width: w, height: h, display: "block" }} />
        {children}
      </div>
      <Vignette strength={0.55} />
      {credit && <SourceCredit text={credit} />}
    </AbsoluteFill>
  );
};

/**
 * Г9/Г10 country "pushed out" of the map, raised with side faces and a shadow. Top face = `fill` (flat accent colour,
 * §2 map fills — preferred) or a `flag` texture. Do NOT use a whole-country flag fill for flags that carry religious
 * script (e.g. Saudi Arabia): use `fill` + a small <FlagPin/> instead (PRODUCTION_BRIEF).
 */
export const CountryPop: React.FC<{ id: string; d: string; bbox: number[]; flag?: string; fill?: string; start: number; height?: number; flagFit?: "cover" | "fill" }> = ({
  id, d, bbox, flag, fill, start, height = 26,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + 9], [0, 1], { ...clamp, easing: ease.back });
  if (p <= 0) return null;
  const [x0, y0, x1, y1] = bbox; const bw = x1 - x0, bh = y1 - y0;
  const lift = height * p;
  const layers = 10;
  return (
    <svg width={3840} height={2160} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <clipPath id={`cp-${id}`}><path d={d} /></clipPath>
        <filter id={`sh-${id}`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={10 + 14 * p} /></filter>
      </defs>
      {/* cast shadow on the map */}
      <path d={d} fill="#000" opacity={0.55 * p} filter={`url(#sh-${id})`} transform={`translate(${10 * p}, ${18 * p})`} />
      {/* side faces (stacked copies, darker going down) */}
      {Array.from({ length: layers }, (_, i) => {
        const t = i / layers;
        return <path key={i} d={d} fill={`rgb(${Math.round(40 + 40 * t)},${Math.round(44 + 40 * t)},${Math.round(48 + 40 * t)})`} transform={`translate(0, ${-lift * t})`} />;
      })}
      {/* top face: the flag */}
      <g transform={`translate(0, ${-lift})`}>
        <g clipPath={`url(#cp-${id})`}>
          {flag && !fill && <image href={staticFile(flag)} x={x0} y={y0} width={bw} height={bh} preserveAspectRatio="xMidYMid slice" />}
          {fill && <>
            <defs><linearGradient id={`fg-${id}`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.28} /><stop offset="0.55" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.22} /></linearGradient></defs>
            <rect x={x0} y={y0} width={bw} height={bh} fill={fill} opacity={0.92} />
            <rect x={x0} y={y0} width={bw} height={bh} fill={`url(#fg-${id})`} />
          </>}
        </g>
        <path d={d} fill="none" stroke="rgba(255,255,255,.85)" strokeWidth={3} />
      </g>
    </svg>
  );
};

/** Dashed white route between two plate points, drawn over `dur` frames, slightly arched. */
export const DashedRoute: React.FC<{ a: number[]; b: number[]; start: number; dur?: number; arch?: number; width?: number }> = ({ a, b, start, dur = 24, arch = 0.18, width = 7 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: ease.inOut });
  if (p <= 0) return null;
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; const dx = b[0] - a[0], dy = b[1] - a[1];
  const cx = mx - dy * arch, cy = my + dx * arch * -1;
  const d = `M${a[0]} ${a[1]}Q${cx} ${cy} ${b[0]} ${b[1]}`;
  const L = Math.hypot(dx, dy) * 1.08;
  return (
    <svg width={3840} height={2160} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs><mask id="route-m"><path d={d} fill="none" stroke="#fff" strokeWidth={width * 3} strokeDasharray={L} strokeDashoffset={L * (1 - p)} /></mask></defs>
      <path d={d} fill="none" stroke="rgba(0,0,0,.5)" strokeWidth={width + 4} strokeDasharray={`${width * 3} ${width * 2.2}`} mask="url(#route-m)" transform="translate(3,5)" />
      <path d={d} fill="none" stroke="#fff" strokeWidth={width} strokeLinecap="round" strokeDasharray={`${width * 3} ${width * 2.2}`} mask="url(#route-m)" />
    </svg>
  );
};

/** Pin label scaled to plate coordinates (counter-scales so text stays the §4 size on screen). */
export const MapPin: React.FC<{ x: number; y: number; text: string; start: number; screenScale: number; side?: "left" | "right" }> = ({ x, y, text, start, screenScale, side = "right" }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${1 / screenScale})`, transformOrigin: "0 0" }}>
    <PinLabel text={text} x={0} y={0} start={start} size={44} side={side} />
  </div>
);

/**
 * Small round flag badge on a stem (Г10 «круглая эмблема» / Antarctica-style flag pins), counter-scaled like MapPin.
 * Pops with a bounce at `start`. Use with a flat-colour CountryPop instead of a whole-country flag fill.
 */
export const FlagPin: React.FC<{ x: number; y: number; flag: string; start: number; screenScale: number; size?: number }> = ({ x, y, flag, start, screenScale, size = 74 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 9], [0, 1], { ...clamp, easing: ease.back });
  if (k <= 0) return null;
  const stem = size * 0.55;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${1 / screenScale})`, transformOrigin: "0 0" }}>
      <div style={{ position: "absolute", left: -2, top: -stem * k, width: 4, height: stem * k, background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,.6)" }} />
      <div style={{ position: "absolute", left: -size / 2, top: -stem * k - size, width: size, height: size, borderRadius: "50%", overflow: "hidden",
        border: `${size * 0.07}px solid #fff`, boxShadow: "0 6px 16px rgba(0,0,0,.6)", transform: `scale(${k})`, transformOrigin: "50% 100%", background: "#fff" }}>
        <img src={staticFile(flag)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ position: "absolute", left: -6, top: -6, width: 12, height: 12, borderRadius: "50%", background: "#fff", boxShadow: "0 2px 5px rgba(0,0,0,.6)", transform: `scale(${k})` }} />
    </div>
  );
};
