import { useMemo } from "react";
import * as THREE from "three";
import { random } from "remotion";

/**
 * Spark burst as motion-blurred streaks (LineSegments, additive). Deterministic: positions are a pure
 * function of `t` (seconds since the burst). Gravity pulls down; each spark lives 0.25–0.6 s.
 */
export const Sparks: React.FC<{ origin: [number, number, number]; t: number; count?: number; seed?: string; speed?: number; dir?: [number, number, number] }> = ({
  origin, t, count = 46, seed = "sp", speed = 7, dir = [0, 0, 1],
}) => {
  const parts = useMemo(() => Array.from({ length: count }, (_, i) => {
    const a = random(`${seed}a${i}`) * Math.PI * 2, b = (random(`${seed}b${i}`) - 0.3) * 1.4;
    const v = new THREE.Vector3(Math.cos(a), b, Math.sin(a)).normalize().multiplyScalar(speed * (0.35 + random(`${seed}v${i}`)));
    v.add(new THREE.Vector3(...dir).multiplyScalar(speed * 0.6));
    return { v, life: 0.25 + random(`${seed}l${i}`) * 0.35, hot: random(`${seed}h${i}`) };
  }), [count, seed, speed, dir.join()]);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 6), 3));
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(count * 6), 3));
    return g;
  }, [count]);
  const pos = geo.getAttribute("position") as THREE.BufferAttribute;
  const col = geo.getAttribute("color") as THREE.BufferAttribute;
  const g = -9.8, dt = 0.045;
  parts.forEach((p, i) => {
    const at = (tt: number) => [origin[0] + p.v.x * tt, origin[1] + p.v.y * tt + 0.5 * g * tt * tt, origin[2] + p.v.z * tt];
    const alive = t >= 0 && t < p.life;
    const a = at(Math.max(0, t)), b = at(Math.max(0, t - dt));
    pos.setXYZ(i * 2, a[0], a[1], a[2]); pos.setXYZ(i * 2 + 1, b[0], b[1], b[2]);
    const k = alive ? 1 - t / p.life : 0;
    const c = new THREE.Color().setHSL(0.09 - 0.05 * p.hot * k, 1, 0.5 + 0.45 * k).multiplyScalar(3 * k);
    col.setXYZ(i * 2, c.r, c.g, c.b); col.setXYZ(i * 2 + 1, c.r * 0.3, c.g * 0.2, c.b * 0.1);
  });
  pos.needsUpdate = true; col.needsUpdate = true;
  return (
    <lineSegments geometry={geo} frustumCulled={false}>
      <lineBasicMaterial vertexColors transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
    </lineSegments>
  );
};
