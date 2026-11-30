import { AbsoluteFill } from "remotion";
import { Grain, Vignette } from "../Backgrounds";

/**
 * ws grades — the film plays between two worlds:
 *   night : pre-dawn blue. Contrast up, shadows pushed to navy (#061428), highlights kept warm so lamps stay sodium-orange.
 *   sun   : low winter sun. Warm highlights, slightly lifted blacks, a touch of bloom.
 *   data  : neutral (graphics already in palette): vignette + fine grain only.
 * Wrap a whole shot (footage + in-scene words) so graphics sit INSIDE the image; pass neutral overlays via `top`.
 */
export type WsLook = "night" | "sun" | "data";
const F: Record<WsLook, string> = {
  night: "contrast(1.12) saturate(1.05) brightness(0.93)",
  sun: "contrast(1.06) saturate(1.12) brightness(1.02)",
  data: "none",
};
export const WsGrade: React.FC<{ look: WsLook; children: React.ReactNode; top?: React.ReactNode; id?: string; amount?: number }> = ({ look, children, top, id = "wsg", amount = 1 }) => (
  <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
    <AbsoluteFill style={{ filter: F[look] }}>{children}</AbsoluteFill>
    {look === "night" && <>
      <AbsoluteFill style={{ background: "#0a2448", mixBlendMode: "lighten", opacity: 0.22 * amount }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,20,40,.35), rgba(0,0,0,0) 45%, rgba(6,20,40,.3))", mixBlendMode: "multiply", opacity: amount }} />
    </>}
    {look === "sun" && <>
      <AbsoluteFill style={{ background: "rgba(255,190,120,0.12)", mixBlendMode: "soft-light", opacity: amount }} />
      <AbsoluteFill style={{ background: "#120c1a", mixBlendMode: "lighten", opacity: 0.12 * amount }} />
    </>}
    <Vignette strength={look === "data" ? 0.45 : 0.3} />
    <Grain id={id} opacity={0.03} />
    {top}
  </AbsoluteFill>
);
