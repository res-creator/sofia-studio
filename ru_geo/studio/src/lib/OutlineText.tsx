import { interpolate, useCurrentFrame } from "remotion";
import { useSafeId } from "./Type";
import { FONT, ease } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Clean outline text (Г6 contour numbers, chapter numerals, title words) without the artefacts of the old version:
 *  - ONE <svg> for the whole string (no per-letter filter boxes that clip the glow or leave seams);
 *  - the ring is built from the FILLED glyph alpha (dilate − erode), so overlapping contours of the variable font never show;
 *  - rendered at 2× (SS) and scaled down by CSS → smooth anti-aliased ring, no stair-stepping of feMorphology;
 *  - glow is a blurred copy of the ring underneath, not a drop-shadow on the text.
 * Reveal: `mode` "wipe" (left→right mask), "fade" (scale 1.08→1 + fade) or "type" (per letter).
 */
export const OutlineText: React.FC<{
  text: string; size: number; x: number; y: number; width?: number; start?: number; dur?: number; mode?: "wipe" | "fade" | "type";
  color?: string; stroke?: number; glow?: number; fill?: string; weight?: number; anchor?: "start" | "middle" | "end"; letterSpacing?: number;
  shadow?: number;
}> = ({ text, size, x, y, width = 1920, start = 0, dur = 10, mode = "fade", color = "#fff", stroke, glow = 1, fill = "rgba(255,255,255,0.04)", weight = 800, anchor = "middle", letterSpacing = 0, shadow = 0.45 }) => {
  const f = useCurrentFrame();
  const id = useSafeId("ot");
  const SS = 2;
  const sw = (stroke ?? Math.max(3, size * 0.024)) * SS;
  const k = interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: ease.out });
  const H = size * 1.5;
  const ax = anchor === "middle" ? width / 2 : anchor === "end" ? width - size * 0.1 : size * 0.1;
  const chars = [...text];
  const textEl = (extra: React.SVGProps<SVGTextElement>) => (
    <text x={ax * SS} y={size * 1.12 * SS} textAnchor={anchor} fontFamily={FONT.head} fontWeight={weight} fontSize={size * SS} letterSpacing={letterSpacing * SS} {...extra}>
      {mode === "type" ? chars.map((c, i) => {
        const o = interpolate(f, [start + (i * dur) / chars.length, start + ((i + 1) * dur) / chars.length], [0, 1], clamp);
        return <tspan key={i} opacity={o}>{c}</tspan>;
      }) : text}
    </text>
  );
  const clip = mode === "wipe" ? `inset(-20% ${(1 - k) * 100}% -20% -5%)` : undefined;
  return (
    <div style={{ position: "absolute", left: x - (anchor === "middle" ? width / 2 : anchor === "end" ? width : 0), top: y - size * 0.75, width, height: H,
      opacity: mode === "fade" ? k : 1, transform: mode === "fade" ? `scale(${1.08 - 0.08 * k})` : undefined, transformOrigin: "50% 50%", clipPath: clip }}>
      <svg width={width * SS} height={H * SS} style={{ position: "absolute", left: 0, top: 0, transform: `scale(${1 / SS})`, transformOrigin: "0 0", overflow: "visible" }}>
        <defs>
          <filter id={id} x="-10%" y="-30%" width="120%" height="160%" colorInterpolationFilters="sRGB">
            <feMorphology in="SourceAlpha" operator="dilate" radius={sw / 2} result="d" />
            <feMorphology in="SourceAlpha" operator="erode" radius={sw / 2} result="e" />
            <feComposite in="d" in2="e" operator="out" result="ring" />
            <feGaussianBlur in="ring" stdDeviation={0.6} result="ringAA" />
            <feFlood floodColor={color} />
            <feComposite in2="ringAA" operator="in" result="col" />
            <feGaussianBlur in="col" stdDeviation={size * 0.03 * SS * glow} result="glow" />
            <feFlood floodColor="#000" floodOpacity={shadow} />
            <feComposite in2="d" operator="in" result="sh0" />
            <feGaussianBlur in="sh0" stdDeviation={size * 0.025 * SS} result="sh1" />
            <feOffset in="sh1" dx={size * 0.01 * SS} dy={size * 0.03 * SS} result="sh" />
            <feMerge><feMergeNode in="sh" /><feMergeNode in="glow" /><feMergeNode in="glow" /><feMergeNode in="col" /></feMerge>
          </filter>
        </defs>
        {textEl({ fill, stroke: "none" })}
        {textEl({ fill: "#fff", filter: `url(#${id})` })}
      </svg>
    </div>
  );
};
