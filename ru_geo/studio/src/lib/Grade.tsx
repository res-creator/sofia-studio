import { AbsoluteFill } from "remotion";
import { Grain, Vignette } from "./Backgrounds";

/**
 * Per-world grade, applied as a wrapper around a whole shot (footage + in-scene graphics), so graphics sit INSIDE the image.
 *   race  : natural daylight, punchy (contrast/saturation up, slightly warm highlights), light vignette
 *   micro : deep teal/cyan with warm amber accents (split-tone), stronger vignette, fine grain
 *   paper : warm paper/sepia (desaturated, lifted blacks), grain, for archive & history
 *   warm  : soft warm data world (for sensitive facts: respectful, no drama)
 * `amount` 0..1 scales the effect. Keep HUD/labels OUTSIDE the wrapper when they must stay neutral-white (pass them as `top`).
 */
export type World = "race" | "micro" | "paper" | "warm" | "none";
const F: Record<World, string> = {
  race: "contrast(1.08) saturate(1.12) brightness(1.01)",
  micro: "contrast(1.1) saturate(1.05)",
  paper: "sepia(0.55) saturate(0.8) contrast(1.05) brightness(1.02)",
  warm: "contrast(1.04) saturate(0.95)",
  none: "none",
};
const TINT: Record<World, { hi: string; lo: string; vig: number; grain: number }> = {
  race: { hi: "rgba(255,226,180,0.08)", lo: "rgba(10,30,60,0.10)", vig: 0.22, grain: 0.025 },
  micro: { hi: "rgba(255,181,71,0.06)", lo: "rgba(0,60,80,0.22)", vig: 0.55, grain: 0.04 },
  paper: { hi: "rgba(255,215,150,0.14)", lo: "rgba(60,35,10,0.18)", vig: 0.45, grain: 0.07 },
  warm: { hi: "rgba(255,190,120,0.10)", lo: "rgba(40,20,10,0.20)", vig: 0.5, grain: 0.035 },
  none: { hi: "rgba(0,0,0,0)", lo: "rgba(0,0,0,0)", vig: 0, grain: 0 },
};
export const WorldGrade: React.FC<{ world: World; amount?: number; children: React.ReactNode; top?: React.ReactNode; id?: string }> = ({
  world, amount = 1, children, top, id = "wg",
}) => {
  const t = TINT[world];
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: amount > 0 ? F[world] : undefined }}>{children}</AbsoluteFill>
      {/* split tone: warm highlights (soft-light) + cool/teal shadows (multiply-ish) */}
      <AbsoluteFill style={{ background: t.hi, mixBlendMode: "soft-light", opacity: amount, pointerEvents: "none" }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${t.lo}, rgba(0,0,0,0) 55%, ${t.lo})`, mixBlendMode: "multiply", opacity: amount, pointerEvents: "none" }} />
      {t.vig > 0 && <Vignette strength={t.vig * amount} />}
      {t.grain > 0 && <Grain id={id} opacity={t.grain * amount} />}
      {top}
    </AbsoluteFill>
  );
};
