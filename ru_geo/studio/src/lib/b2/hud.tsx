import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, RACE, ease } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const kk = (f: number, a: number, d: number, e = ease.out) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: e });

/** Race-broadcast «subscribe» bug in the place of the LIVE bug: [● LIVE][ПОДПИСАТЬСЯ][＋], wipes in, the button gets a soft press. */
export const SubscribeBug: React.FC<{ start?: number; press?: number; x?: number; y?: number; sub?: string }> = ({ start = 0, press = 30, x = 64, y = 56, sub }) => {
  const f = useCurrentFrame();
  const w = kk(f, start, 12);
  const p = kk(f, press, 5) * (1 - kk(f, press + 5, 8));
  const lit = kk(f, press + 3, 6);
  return (
    <div style={{ position: "absolute", left: x, top: y, filter: "drop-shadow(0 10px 22px rgba(0,0,0,.5))" }}>
      <div style={{ display: "flex", alignItems: "stretch", height: 78, clipPath: `inset(0 ${100 - w * 100}% 0 0)`, fontFamily: FONT.head }}>
        <div style={{ background: RACE.live, color: "#fff", display: "flex", alignItems: "center", gap: 10, padding: "0 20px", fontWeight: 900, fontSize: 30 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#fff", opacity: 0.55 + 0.45 * Math.sin(f / 5) ** 2 }} />LIVE
        </div>
        <div style={{ background: RACE.panel, color: "#fff", display: "flex", alignItems: "center", padding: "0 28px", fontWeight: 900, fontSize: 40, letterSpacing: 1,
          borderTop: `1px solid ${RACE.panelEdge}`, borderBottom: `1px solid ${RACE.panelEdge}` }}>ПОДПИШИТЕСЬ</div>
        <div style={{ background: lit > 0.5 ? C.lime : "#fff", color: "#0B0F14", width: 78, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 56,
          transform: `scale(${1 - 0.12 * p})` }}>{lit > 0.5 ? "✓" : "+"}</div>
      </div>
      {sub && <div style={{ marginTop: 10, display: "inline-block", background: "rgba(8,12,18,.82)", color: "#fff", fontFamily: FONT.head, fontWeight: 700, fontSize: 32,
        padding: "8px 18px", clipPath: `inset(0 ${100 - kk(f, start + 8, 12) * 100}% 0 0)` }}>{sub}</div>}
    </div>
  );
};

/** Word struck out with a crimson bar that draws across (e.g. «СКОРОСТЬ»). */
export const Struck: React.FC<{ text: string; x: number; y: number; size?: number; start?: number; strike?: number; color?: string; anchor?: "left" | "center" }> = ({
  text, x, y, size = 96, start = 0, strike = 12, color = "#fff", anchor = "left",
}) => {
  const f = useCurrentFrame();
  const a = kk(f, start, 10); const s = kk(f, start + strike, 8);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${anchor === "center" ? "-50%" : "0"}, -50%) translateY(${(1 - a) * 20}px)`, opacity: a }}>
      <div style={{ position: "relative", fontFamily: FONT.head, fontWeight: 900, fontSize: size, color, lineHeight: 1, letterSpacing: 2, textShadow: "0 8px 26px rgba(0,0,0,.65)", whiteSpace: "nowrap" }}>
        {text}
        <div style={{ position: "absolute", left: -12, top: "52%", height: size * 0.11, width: `calc(${s * 100}% + ${24 * s}px)`, background: C.crimsonBright, transform: "rotate(-4deg)",
          boxShadow: "0 4px 14px rgba(0,0,0,.5)" }} />
      </div>
    </div>
  );
};

/** Big clean caption in the scene's light (white heavy caps + optional lime word), wipes in from the left. */
export const SceneWord: React.FC<{ text: React.ReactNode; x: number; y: number; size?: number; start?: number; out?: number; align?: "left" | "center" | "right"; sub?: string }> = ({
  text, x, y, size = 110, start = 0, out, align = "left", sub,
}) => {
  const f = useCurrentFrame();
  const w = kk(f, start, 12); const o = out !== undefined ? 1 - kk(f, out, 8) : 1;
  const tx = align === "center" ? "-50%" : align === "right" ? "-100%" : "0";
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${tx}, -50%)`, opacity: o, textAlign: align }}>
      <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: size, color: "#fff", lineHeight: 1, whiteSpace: "nowrap", textShadow: "0 8px 30px rgba(0,0,0,.7)",
        clipPath: `inset(-20% ${(1 - w) * 100}% -20% 0)`, transform: `translateX(${(1 - w) * -24}px)` }}>{text}</div>
      {sub && <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: Math.max(32, size * 0.36), color: "rgba(255,255,255,.85)", marginTop: size * 0.16, whiteSpace: "nowrap",
        textShadow: "0 4px 16px rgba(0,0,0,.8)", opacity: kk(f, start + 8, 10) }}>{sub}</div>}
    </div>
  );
};
