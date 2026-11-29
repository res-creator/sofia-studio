import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ease } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/**
 * Real object cut out of a licensed photo (tools/cutout.py → rembg → RGBA PNG) used as a 2.5D card inside a scene:
 * perspective tilt, slow float/rotation, soft contact shadow on the "floor" (y = floor), rim light in the world's colour,
 * enters by dropping in (ease-back) or sliding. Use for archive objects (microscopes, instruments, books), props, people.
 */
export const CutoutCard: React.FC<{
  src: string; x: number; y: number; h: number; start?: number; enter?: "drop" | "slide" | "fade"; tilt?: [number, number]; spin?: number;
  rim?: string; floor?: number; shadow?: number; float?: number; z?: number;
}> = ({ src, x, y, h, start = 0, enter = "drop", tilt = [8, -14], spin = 6, rim = "rgba(255,220,170,.55)", floor, shadow = 0.5, float = 8, z = 0 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 11], [0, 1], { ...clamp, easing: enter === "drop" ? ease.back : ease.out });
  const dy = enter === "drop" ? (1 - k) * -260 : 0, dx = enter === "slide" ? (1 - k) * 300 : 0;
  const fl = Math.sin(f / 22) * float;
  const ry = tilt[1] + spin * Math.sin(f / 40);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-100%) translate(${dx}px, ${dy + fl}px)`, perspective: 1600, opacity: enter === "fade" ? k : Math.min(1, k * 3), zIndex: z }}>
      {floor !== undefined && (
        <div style={{ position: "absolute", left: "50%", top: `calc(100% + ${floor - fl}px)`, width: h * 0.9, height: h * 0.12, transform: "translate(-50%,-50%)",
          background: `radial-gradient(ellipse at center, rgba(0,0,0,${shadow}) 0%, rgba(0,0,0,0) 70%)`, filter: "blur(6px)" }} />
      )}
      <Img src={staticFile(src)} style={{ height: h, transform: `rotateX(${tilt[0]}deg) rotateY(${ry}deg)`, transformOrigin: "50% 100%",
        filter: `drop-shadow(-3px -2px 0 ${rim}) drop-shadow(0 24px 30px rgba(0,0,0,.45))` }} />
    </div>
  );
};
