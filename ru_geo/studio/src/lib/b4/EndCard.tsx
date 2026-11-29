import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../Footage";
import { Grain, Vignette } from "../Backgrounds";
import { clamp, ramp } from "./util";
import { C, FONT, ease } from "../theme";

/**
 * Final card of the episode (held to the end of the audio): the race at golden hour, defocused; channel name
 * «МЫСЛЕННЫЙ ЭКСПЕРИМЕНТ» in the film's type, a subscribe button (no platform logos), and the comment prompt.
 * Everything settles within ~0.6 s and then only breathes (slow push, button pulse), so any frame can be the last one.
 */
export const EndCard: React.FC<{ bg: string; prompt?: string; promptSub?: string }> = ({ bg, prompt = "Напишите в комментариях", promptSub }) => {
  const f = useCurrentFrame();
  const a = ramp(f, 0, 12), b = ramp(f, 5, 12), c = ramp(f, 10, 12, ease.back);
  const pulse = 1 + 0.025 * Math.sin(f / 6);
  return (
    <AbsoluteFill style={{ background: "#07090c", overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: "blur(16px) brightness(.5) saturate(1.15) sepia(.25)", transform: `scale(${1.12 + f * 0.0006})` }}>
        <Footage src={bg} scale={[1, 1.03]} vignette={0} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(255,190,110,.18), rgba(0,0,0,.55) 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", opacity: a, transform: `translateY(${(1 - a) * 24}px)` }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 34, letterSpacing: 10, color: C.lime }}>КАНАЛ</div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 112, lineHeight: 1.0, color: "#fff", marginTop: 14, textShadow: "0 10px 40px rgba(0,0,0,.7)" }}>МЫСЛЕННЫЙ<br />ЭКСПЕРИМЕНТ</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 590, display: "flex", justifyContent: "center", gap: 30, opacity: b }}>
        <div style={{ transform: `scale(${c * pulse})`, display: "flex", alignItems: "center", gap: 18, background: C.lime, color: "#0B0F14", borderRadius: 14, padding: "22px 46px",
          fontFamily: FONT.head, fontWeight: 900, fontSize: 52, boxShadow: "0 18px 40px rgba(0,0,0,.45), 0 0 0 8px rgba(215,224,18,.18)" }}>
          <svg width={46} height={46} viewBox="0 0 24 24"><path d="M12 22a2.5 2.5 0 0 0 2.4-2h-4.8A2.5 2.5 0 0 0 12 22Zm7-6V11a7 7 0 0 0-5.5-6.8V3a1.5 1.5 0 0 0-3 0v1.2A7 7 0 0 0 5 11v5l-2 2v1h18v-1Z" fill="#0B0F14" /></svg>
          ПОДПИСАТЬСЯ
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 790, textAlign: "center", opacity: interpolate(f, [12, 24], [0, 1], clamp) }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 18, background: "rgba(8,12,18,.72)", border: "2px solid rgba(255,255,255,.18)", borderRadius: 12, padding: "16px 34px" }}>
          <svg width={44} height={44} viewBox="0 0 24 24"><path d="M4 4h16v11H8l-4 4Z" fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round" /></svg>
          <span style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 44, color: "#fff" }}>{prompt}</span>
        </div>
        {promptSub && <div style={{ fontFamily: FONT.head, fontWeight: 700, fontSize: 36, color: "rgba(255,255,255,.75)", marginTop: 18 }}>{promptSub}</div>}
      </div>
      <Vignette strength={0.4} />
      <Grain id="endc" opacity={0.03} />
    </AbsoluteFill>
  );
};
