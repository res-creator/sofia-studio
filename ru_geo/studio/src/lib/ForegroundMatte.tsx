import { Img, staticFile, useCurrentFrame } from "remotion";

/**
 * Occlusion matte for footage: RGBA PNG sequence of the NEAR part of a clip (tools/depth.py fgseq), drawn on top of in-scene
 * graphics so words/HUD stand BETWEEN foreground and background objects (ref Г5 «слово в сцене»). Put it inside the same
 * transform as the plate (Footage children) and after the graphic. `offset` = first PNG index for local frame 0.
 */
export const ForegroundMatte: React.FC<{ dir: string; count: number; offset?: number; rate?: number }> = ({ dir, count, offset = 0, rate = 1 }) => {
  const f = useCurrentFrame();
  const i = Math.max(0, Math.min(count - 1, Math.floor(offset + f * rate)));
  return <Img src={staticFile(`${dir}/${String(i).padStart(4, "0")}.webp`)} style={{ position: "absolute", inset: 0, width: 1920, height: 1080 }} />;
};
