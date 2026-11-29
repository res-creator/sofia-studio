import { random } from "remotion";
import { Cam, project } from "./three/CameraRig";

/**
 * Spark burst drawn in 2D over a 3D shot (glowing streaks look far better as SVG strokes than as 1px GL lines).
 * Physics in world space (gravity), projected with the shot camera. Deterministic in `t` (seconds since burst).
 */
export const SparksOverlay: React.FC<{ origin: [number, number, number]; dir: [number, number, number]; t: number; cam: Cam; count?: number; seed?: string; speed?: number }> = ({
  origin, dir, t, cam, count = 36, seed = "sp", speed = 6,
}) => {
  if (t < 0) return null;
  const g = -9.8, dt = 0.04;
  const lines = Array.from({ length: count }, (_, i) => {
    const a = random(`${seed}a${i}`) * Math.PI * 2, b = (random(`${seed}b${i}`) - 0.35) * 1.6;
    const sp = speed * (0.3 + random(`${seed}v${i}`));
    let vx = Math.cos(a) * sp * 0.6 + dir[0] * sp, vy = b * sp * 0.6 + dir[1] * sp, vz = Math.sin(a) * sp * 0.6 + dir[2] * sp;
    const life = 0.22 + random(`${seed}l${i}`) * 0.4;
    if (t > life) return null;
    const at = (tt: number): [number, number, number] => [origin[0] + vx * tt, origin[1] + vy * tt + 0.5 * g * tt * tt, origin[2] + vz * tt];
    const p1 = project(at(t), cam), p0 = project(at(Math.max(0, t - dt)), cam);
    const k = 1 - t / life;
    return { p0, p1, k, w: 1.5 + 3 * random(`${seed}w${i}`) * k };
  }).filter(Boolean) as { p0: { x: number; y: number }; p1: { x: number; y: number }; k: number; w: number }[];
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, mixBlendMode: "screen" }}>
      <defs>
        <filter id={`glow${seed}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#glow${seed})`}>
        {lines.map((l, i) => (
          <line key={i} x1={l.p0.x} y1={l.p0.y} x2={l.p1.x} y2={l.p1.y} stroke={`rgba(255,${Math.round(170 + 80 * l.k)},${Math.round(90 + 120 * l.k)},${0.5 + 0.5 * l.k})`}
            strokeWidth={l.w} strokeLinecap="round" />
        ))}
      </g>
      {t < 0.08 && (() => { const c = project(origin, cam); return <circle cx={c.x} cy={c.y} r={40 * (1 - t / 0.08)} fill="rgba(255,220,160,.85)" filter={`url(#glow${seed})`} />; })()}
    </svg>
  );
};
