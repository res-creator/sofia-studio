import { useMemo } from "react";
import * as THREE from "three";
import { random } from "remotion";

/** Twisted-strand texture for rope tubes (diagonal lay lines + per-strand shading). u = along the rope, v = round it. */
export const useStrandTexture = (base = "#8b939b", hi = "#e4e8ec", repeat = 90) => useMemo(() => {
  const c = document.createElement("canvas"); c.width = 128; c.height = 64;
  const g = c.getContext("2d")!;
  g.fillStyle = base; g.fillRect(0, 0, 128, 64);
  g.setTransform(1, 0, -0.5, 1, 32, 0); // slanted lay: x shifts 32 px over the tile height
  for (let k = -3; k < 9; k++) {
    const x = k * 21.333;
    const gr = g.createLinearGradient(x, 0, x + 21.333, 0);
    gr.addColorStop(0, "#2c3036"); gr.addColorStop(0.3, hi); gr.addColorStop(0.55, base); gr.addColorStop(1, "#3a3f46");
    g.fillStyle = gr; g.fillRect(x, 0, 21.333, 64);
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.repeat.set(repeat, 1); t.needsUpdate = true;
  return t;
}, [base, hi, repeat]);

/**
 * «Моток троса» icon (chapter card 1, scales): a hank of steel rope — 3×4 turns bundled into a fat ring, slight
 * irregularity per turn, one loose end leaving the coil. About 2.2 units wide, centred at the origin, lying flat-ish.
 */
export const RopeHank: React.FC<{ tube?: number; radius?: number; color?: string; tilt?: number; dark?: boolean }> = ({ tube = 0.085, radius = 0.85, color, tilt = 1.05, dark = false }) => {
  const tex = useStrandTexture(color ?? (dark ? "#2a2d31" : "#8b939b"), dark ? "#6b7178" : "#e4e8ec");
  const mat = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({ metalness: dark ? 0.15 : 0.6, roughness: dark ? 0.45 : 0.34 });
    m.map = tex; m.needsUpdate = true;
    return m;
  }, [tex, dark]);
  const rings = useMemo(() => {
    const a: { r: number; y: number; rx: number; rz: number }[] = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
      const k = i * 4 + j;
      a.push({ r: radius + (i - 1) * tube * 2.05, y: (j - 1.5) * tube * 2.0, rx: (random(`hx${k}`) - 0.5) * 0.06, rz: (random(`hz${k}`) - 0.5) * 0.06 });
    }
    return a;
  }, [radius, tube]);
  const end = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(radius + tube * 2, tube * 3, 0), new THREE.Vector3(radius + 0.35, tube * 4, 0.25),
      new THREE.Vector3(radius + 0.7, tube * 2, 0.55), new THREE.Vector3(radius + 0.95, -tube, 0.95),
    ]);
    return new THREE.TubeGeometry(c, 40, tube, 12, false);
  }, [radius, tube]);
  return (
    <group rotation={[tilt, 0, 0.12]}>
      {rings.map((r, k) => (
        <mesh key={k} position={[0, r.y, 0]} rotation={[Math.PI / 2 + r.rx, 0, r.rz]} material={mat}>
          <torusGeometry args={[r.r, tube, 12, 96]} />
        </mesh>
      ))}
      <mesh geometry={end} material={mat} />
      {/* bound with two thin straps like a real hank */}
      {[0.4, 2.6].map((a) => (
        <mesh key={a} position={[Math.cos(a) * radius, 0, Math.sin(a) * radius]} rotation={[0, -a, 0]}>
          <torusGeometry args={[tube * 4.6, tube * 0.35, 8, 32]} />
          <meshStandardMaterial color="#c9a25a" metalness={0.8} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
};
