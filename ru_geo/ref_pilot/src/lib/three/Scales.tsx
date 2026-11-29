import { useMemo } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";

/** Г17 chrome balance scale: base, column, beam (tilt = radians, + = right pan down), chains, pans. */
export const ScalesModel: React.FC<{ tilt: number; left?: React.ReactNode; right?: React.ReactNode; chrome?: THREE.Material }> = ({ tilt, left, right, chrome }) => {
  const mat = useMemo(() => chrome ?? new THREE.MeshPhysicalMaterial({ color: "#dfe3e7", metalness: 1, roughness: 0.14, clearcoat: 0.6, clearcoatRoughness: 0.1 }), [chrome]);
  const brass = useMemo(() => new THREE.MeshStandardMaterial({ color: "#c9a25a", metalness: 1, roughness: 0.25 }), []);
  const panGeo = useMemo(() => {
    const pts = [new THREE.Vector2(0, 0), new THREE.Vector2(0.9, 0.02), new THREE.Vector2(1.25, 0.12), new THREE.Vector2(1.32, 0.2), new THREE.Vector2(1.28, 0.21), new THREE.Vector2(1.2, 0.14), new THREE.Vector2(0.88, 0.06), new THREE.Vector2(0, 0.04)];
    return new THREE.LatheGeometry(pts, 64);
  }, []);
  const beamHalf = 2.2, colH = 3.4, hang = 2.3;
  const ends = [-1, 1].map((s) => new THREE.Vector3(s * beamHalf * Math.cos(tilt), colH - s * beamHalf * Math.sin(tilt), 0));
  const Pan: React.FC<{ at: THREE.Vector3; content?: React.ReactNode }> = ({ at, content }) => {
    const py = at.y - hang;
    return (
      <group>
        {/* three chains (thin rods) from the beam end to the pan rim */}
        {[0, 1, 2].map((k) => {
          const a = (k / 3) * Math.PI * 2 + 0.3;
          const rim = new THREE.Vector3(at.x + Math.cos(a) * 1.15, py + 0.2, Math.sin(a) * 1.15);
          const mid = rim.clone().add(at).multiplyScalar(0.5);
          const len = rim.distanceTo(at);
          const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), at.clone().sub(rim).normalize());
          return <mesh key={k} position={mid} quaternion={q} material={mat}><cylinderGeometry args={[0.018, 0.018, len, 6]} /></mesh>;
        })}
        <mesh position={[at.x, at.y, 0]} material={brass}><sphereGeometry args={[0.07, 16, 12]} /></mesh>
        <group position={[at.x, py, 0]}>
          <mesh geometry={panGeo} material={mat} castShadow receiveShadow />
          <group position={[0, 0.06, 0]}>{content}</group>
        </group>
      </group>
    );
  };
  return (
    <group>
      {/* base */}
      <mesh position={[0, 0.08, 0]} material={mat} castShadow receiveShadow><cylinderGeometry args={[1.0, 1.15, 0.16, 64]} /></mesh>
      <mesh position={[0, 0.24, 0]} material={mat} castShadow><cylinderGeometry args={[0.55, 0.8, 0.18, 48]} /></mesh>
      <mesh position={[0, colH / 2 + 0.2, 0]} material={mat} castShadow><cylinderGeometry args={[0.09, 0.13, colH, 24]} /></mesh>
      <mesh position={[0, colH + 0.32, 0]} material={brass}><coneGeometry args={[0.1, 0.4, 24]} /></mesh>
      {/* beam */}
      <group position={[0, colH, 0]} rotation={[0, 0, -tilt]}>
        <RoundedBox args={[beamHalf * 2 + 0.2, 0.12, 0.14]} radius={0.05} smoothness={3} material={mat} castShadow />
        <mesh rotation={[Math.PI / 2, 0, 0]} material={brass}><cylinderGeometry args={[0.13, 0.13, 0.22, 24]} /></mesh>
        {/* pointer */}
        <mesh position={[0, 0.45, 0]} material={mat}><boxGeometry args={[0.04, 0.8, 0.04]} /></mesh>
      </group>
      <Pan at={ends[0]} content={left} />
      <Pan at={ends[1]} content={right} />
    </group>
  );
};

/** Rope coil (a wound steel rope): stacked helical turns of a tube with a twisted-strand bump texture. */
export const RopeCoil: React.FC<{ turns: number; radius?: number; layers?: number; tube?: number }> = ({ turns, radius = 0.6, layers = 1, tube = 0.085 }) => {
  const tex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 256; c.height = 32;
    const g = c.getContext("2d")!; g.fillStyle = "#8a9097"; g.fillRect(0, 0, 256, 32);
    for (let x = -32; x < 256 + 32; x += 10) { g.strokeStyle = "#e3e7eb"; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 18, 32); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  const geo = useMemo(() => {
    const n = Math.max(0.3, turns);
    class Coil extends THREE.Curve<THREE.Vector3> {
      constructor() { super(); }
      getPoint(t: number, out = new THREE.Vector3()) {
        const a = t * n * Math.PI * 2;
        const layer = Math.floor((t * n) / Math.max(1, n / layers));
        const r = radius + layer * tube * 2.05 * 0;
        return out.set(Math.cos(a) * r, tube + (t * n) * tube * 2.02, Math.sin(a) * r);
      }
    }
    const g = new THREE.TubeGeometry(new Coil(), Math.ceil(n * 64), tube, 10, false);
    tex.repeat.set(n * 22, 1);
    return g;
  }, [turns, radius, layers, tube, tex]);
  return (
    <mesh geometry={geo} castShadow receiveShadow>
      <meshStandardMaterial map={tex} metalness={0.85} roughness={0.38} bumpMap={tex} bumpScale={0.02} />
    </mesh>
  );
};

/** Lift cabin for the scales: brushed-steel box with door seam + 3 small grey mannequin figures inside a glass front. */
export const MiniCabin: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: "#b8bec5", metalness: 0.9, roughness: 0.3 }), []);
  const fig = useMemo(() => new THREE.MeshStandardMaterial({ color: "#7d848c", roughness: 0.6 }), []);
  return (
    <group scale={scale}>
      {/* back + sides + roof as a hollow box */}
      <mesh position={[0, 0.55, -0.32]} material={steel} castShadow><boxGeometry args={[0.9, 1.1, 0.05]} /></mesh>
      <mesh position={[-0.43, 0.55, 0]} material={steel} castShadow><boxGeometry args={[0.05, 1.1, 0.68]} /></mesh>
      <mesh position={[0.43, 0.55, 0]} material={steel} castShadow><boxGeometry args={[0.05, 1.1, 0.68]} /></mesh>
      <mesh position={[0, 1.12, 0]} material={steel} castShadow><boxGeometry args={[0.92, 0.06, 0.7]} /></mesh>
      <mesh position={[0, 0.02, 0]} material={steel}><boxGeometry args={[0.92, 0.04, 0.7]} /></mesh>
      {/* glass front */}
      <mesh position={[0, 0.55, 0.33]}><boxGeometry args={[0.84, 1.06, 0.01]} /><meshPhysicalMaterial color="#cfe6f2" transparent opacity={0.18} roughness={0.05} metalness={0} /></mesh>
      {[-0.22, 0.04, 0.26].map((x, i) => (
        <group key={i} position={[x, 0.05, -0.05 + (i % 2) * 0.1]}>
          <mesh position={[0, 0.33, 0]} material={fig}><capsuleGeometry args={[0.075, 0.38, 4, 12]} /></mesh>
          <mesh position={[0, 0.68, 0]} material={fig}><sphereGeometry args={[0.065, 16, 12]} /></mesh>
        </group>
      ))}
      {/* hoist hitch */}
      <mesh position={[0, 1.2, 0]} material={steel}><cylinderGeometry args={[0.04, 0.04, 0.12, 12]} /></mesh>
    </group>
  );
};
