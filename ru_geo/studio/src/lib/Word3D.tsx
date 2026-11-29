import { interpolate, useCurrentFrame } from "remotion";
import { FONT, ease } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Г5 «Огромное слово в сцене»: big white extruded letters standing in the perspective of a real shot.
 * Extrusion = stacked offset copies (grey side faces, darker with depth), plus a cast shadow on the scene.
 * Letters reveal left → right in `revealDur` frames, each rising 10% with opacity (ref 0:44 «MSC Irina»).
 * Place it inside the footage transform so it moves with the camera push-in. Occlusion: render a cut-out
 * of the plate on top (see <PlateCutout/>).
 */
export type Word3DProps = {
  text: string; x: number; y: number; size: number; start?: number; revealDur?: number;
  rotX?: number; rotY?: number; rotZ?: number; perspective?: number; depth?: number; // depth in px of extrusion
  extrudeDir?: [number, number]; // unit-ish 2D direction of the side faces on screen
  face?: string; side?: [string, string]; shadow?: { dx: number; dy: number; blur: number; opacity: number; skewX?: number; scaleY?: number };
  weight?: number; letterSpacing?: number; anchor?: "center" | "left" | "right";
};

export const Word3D: React.FC<Word3DProps> = ({
  text, x, y, size, start = 0, revealDur = 12, rotX = 0, rotY = 0, rotZ = 0, perspective = 1400, depth = 0.07,
  extrudeDir = [0.35, 1], face = "#ffffff", side = ["#c4cad1", "#6f767e"], shadow, weight = 900, letterSpacing = -0.02,
  anchor = "center",
}) => {
  const f = useCurrentFrame();
  const chars = [...text];
  const steps = 14;
  const d = size * depth; // extrusion length
  const [ex, ey] = extrudeDir; const n = Math.hypot(ex, ey) || 1;
  const layers = Array.from({ length: steps }, (_, i) => {
    const t = (i + 1) / steps;
    const mix = (a: string, b: string) => {
      const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
      const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t);
      return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
    };
    return `${((ex / n) * d * t).toFixed(1)}px ${((ey / n) * d * t).toFixed(1)}px 0 ${mix(side[0], side[1])}`;
  }).join(",");
  const per = chars.length > 1 ? revealDur / chars.length : revealDur;
  const glyph = (i: number, ch: string) => {
    const t0 = start + i * per;
    const k = interpolate(f, [t0, t0 + 7], [0, 1], { ...clamp, easing: ease.out });
    return { k, ch: ch === " " ? " " : ch };
  };
  const common: React.CSSProperties = {
    fontFamily: FONT.head, fontWeight: weight, fontSize: size, lineHeight: 1, letterSpacing: size * letterSpacing, whiteSpace: "pre",
  };
  return (
    <div style={{ position: "absolute", left: x, top: y, perspective, transformStyle: "preserve-3d" }}>
      <div style={{ transform: `translate(${anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0"},-50%) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`, transformOrigin: "50% 100%" }}>
        {shadow && (
          <div style={{
            ...common, position: "absolute", left: 0, top: 0, color: `rgba(0,0,0,${shadow.opacity})`, filter: `blur(${shadow.blur}px)`,
            transform: `translate(${shadow.dx}px, ${shadow.dy}px) skewX(${shadow.skewX ?? 0}deg) scaleY(${shadow.scaleY ?? 1})`, transformOrigin: "50% 100%",
          }}>
            {chars.map((c, i) => { const g = glyph(i, c); return <span key={i} style={{ opacity: g.k }}>{g.ch}</span>; })}
          </div>
        )}
        <div style={{ ...common, position: "relative", color: face }}>
          {chars.map((c, i) => {
            const g = glyph(i, c);
            return (
              <span key={i} style={{
                display: "inline-block", opacity: g.k, transform: `translateY(${(1 - g.k) * size * 0.1}px)`,
                textShadow: `${layers}, ${(ex / n) * d * 1.2}px ${(ey / n) * d * 1.6 + 6}px ${size * 0.12}px rgba(0,0,0,.45)`,
                // subtle top-lit gradient on the face
                backgroundImage: "linear-gradient(180deg,#ffffff 0%,#ffffff 55%,#e6e9ec 100%)", WebkitBackgroundClip: "text",
              }}>{g.ch}</span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
