import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { C } from "./theme";

/** Film grain (VISUAL_STANDARD §3: "тонкое зерно 3%"). New seed every frame. */
export const Grain: React.FC<{ opacity?: number; id?: string }> = ({ opacity = 0.035, id = "g" }) => {
  const f = useCurrentFrame();
  const fid = `grain-${id}`;
  return (
    <AbsoluteFill style={{ opacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id={fid}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 97} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${fid})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Vignette layer usable over footage (§2: "лёгкая виньетка 15%") or graphics (strong). */
export const Vignette: React.FC<{ strength?: number; color?: string }> = ({ strength = 0.15, color = "0,0,0" }) => (
  <AbsoluteFill style={{
    pointerEvents: "none",
    background: `radial-gradient(ellipse 75% 70% at 50% 48%, rgba(${color},0) 55%, rgba(${color},${strength}) 100%)`,
  }} />
);

/** Blueprint "engineer's tracing paper" decoration for the tech-blue background: grid, circles, dimension arrows. */
const Blueprint: React.FC<{ opacity: number; drift: [number, number]; seed: number }> = ({ opacity, drift, seed }) => {
  const items = Array.from({ length: 7 }, (_, i) => ({
    x: 140 + random(`bx${seed}${i}`) * 1640, y: 90 + random(`by${seed}${i}`) * 900,
    r: 50 + random(`br${seed}${i}`) * 150, kind: i % 3,
  }));
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity, transform: `translate(${drift[0]}px, ${drift[1]}px) scale(1.04)` }}>
      <defs>
        <pattern id={`bpg${seed}`} width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke={C.techLine} strokeWidth="1" opacity="0.55" />
        </pattern>
        <pattern id={`bpg2${seed}`} width="240" height="240" patternUnits="userSpaceOnUse">
          <path d="M240 0H0V240" fill="none" stroke={C.techLine} strokeWidth="1.4" />
        </pattern>
      </defs>
      <rect width="1920" height="1080" fill={`url(#bpg${seed})`} />
      <rect width="1920" height="1080" fill={`url(#bpg2${seed})`} opacity="0.8" />
      <g fill="none" stroke={C.techLine} strokeWidth="1.6">
        {items.map((it, i) => it.kind === 0 ? (
          <g key={i}>
            <circle cx={it.x} cy={it.y} r={it.r} />
            <circle cx={it.x} cy={it.y} r={it.r * 0.72} strokeDasharray="6 8" />
            <circle cx={it.x} cy={it.y} r={it.r * 0.2} />
            <path d={`M${it.x - it.r * 1.2} ${it.y}H${it.x + it.r * 1.2}M${it.x} ${it.y - it.r * 1.2}V${it.y + it.r * 1.2}`} />
          </g>
        ) : it.kind === 1 ? (
          <g key={i}>
            <path d={`M${it.x - it.r} ${it.y}H${it.x + it.r}M${it.x - it.r} ${it.y - 14}V${it.y + 14}M${it.x + it.r} ${it.y - 14}V${it.y + 14}`} />
            <path d={`M${it.x - it.r + 16} ${it.y - 7}L${it.x - it.r} ${it.y}L${it.x - it.r + 16} ${it.y + 7}M${it.x + it.r - 16} ${it.y - 7}L${it.x + it.r} ${it.y}L${it.x + it.r - 16} ${it.y + 7}`} />
            <rect x={it.x - 30} y={it.y - 36} width={60} height={14} />
          </g>
        ) : (
          <g key={i}>
            <rect x={it.x - it.r * 0.6} y={it.y - it.r * 0.4} width={it.r * 1.2} height={it.r * 0.8} />
            <path d={`M${it.x - it.r * 0.6} ${it.y - it.r * 0.4}L${it.x + it.r * 0.6} ${it.y + it.r * 0.4}M${it.x - it.r * 0.6} ${it.y + it.r * 0.4}L${it.x + it.r * 0.6} ${it.y - it.r * 0.4}`} strokeDasharray="4 6" />
          </g>
        ))}
      </g>
    </svg>
  );
};

/** СИН — dark technical blue (3D models, dimensions, height comparisons). Ref 0:00–0:59. */
export const TechBackground: React.FC<{ drift?: [number, number]; lineOpacity?: number; seed?: number }> = ({ drift = [0, 0], lineOpacity = 0.07, seed = 1 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 75% at 50% 45%, #0A1D2C 0%, ${C.techCenter} 45%, ${C.techEdge} 100%)`, overflow: "hidden" }}>
    <Blueprint opacity={lineOpacity} drift={drift} seed={seed} />
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 80% at 50% 45%, rgba(1,2,7,0) 40%, rgba(1,2,7,.85) 100%)` }} />
  </AbsoluteFill>
);

/** ГРАФ — graphite with strong vignette, centre slightly above middle (45%). Ref 17:01, 22:23. */
export const GraphiteBackground: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 62% 70% at 50% 45%, ${C.graphiteCenter} 0%, #2C2D2F 45%, ${C.graphiteEdge} 100%)` }} />
);

/** СВЕТ — light studio (objects, logos, scales). Ref 21:07 (scales). */
export const StudioBackground: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 55% 62% at 50% 42%, #F4F5F6 0%, ${C.studioCenter} 30%, #B9BEC3 70%, ${C.studioEdge} 100%)` }} />
);
