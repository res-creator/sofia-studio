import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { WS } from "../theme";

/** Slow snow specks over graphic scenes (same look as ws_c0 Graphic.tsx Specks). */
export const Specks: React.FC<{ n?: number; o?: number }> = ({ n = 90, o = 0.5 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: o }}>
      {Array.from({ length: n }, (_, i) => {
        const x = (random(`sx${i}`) * 1980 + Math.sin(f / 40 + i) * 20) % 1980 - 30, y = ((random(`sy${i}`) * 1100 + f * (0.8 + random(`sv${i}`) * 1.4)) % 1100) - 10;
        return <circle key={i} cx={x} cy={y} r={1 + random(`sr${i}`) * 2.2} fill="#dfeaff" opacity={0.3 + random(`so${i}`) * 0.5} />;
      })}
    </svg>
  );
};
/** Navy data backdrop (as ws_c0 ThreeWinters). */
export const NavyBg: React.FC = () => <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at 45% 45%, #18273b 0%, ${WS.navyEdge} 100%)` }} />;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
