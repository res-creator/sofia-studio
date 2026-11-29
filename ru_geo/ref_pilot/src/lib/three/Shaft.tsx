import { useMemo } from "react";
import * as THREE from "three";

/**
 * Dark lift shaft around a vertical rope: four concrete walls, steel ribs (girders) every `rib` units,
 * guide rails, small warm lamps receding into the depth. Fog does the "endless" part.
 */
export const Shaft: React.FC<{ half?: number; top?: number; bottom?: number; rib?: number; lampEvery?: number; lampGlow?: number }> = ({
  half = 6, top = 30, bottom = -400, rib = 5, lampEvery = 15, lampGlow = 1,
}) => {
  const wallMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2c3a4c", roughness: 0.85, metalness: 0.0 }), []);
  const ribMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2b3441", roughness: 0.55, metalness: 0.6 }), []);
  const railMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#5d6773", roughness: 0.35, metalness: 0.9 }), []);
  const lampMat = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffd9a0").multiplyScalar(2.2 * lampGlow), toneMapped: false }), [lampGlow]);
  const glowTex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const g = c.getContext("2d")!; const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, "rgba(255,220,170,0.9)"); r.addColorStop(0.25, "rgba(255,190,120,0.35)"); r.addColorStop(1, "rgba(255,170,90,0)");
    g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  const H = top - bottom, mid = (top + bottom) / 2;
  const ribs = useMemo(() => { const a: number[] = []; for (let y = top; y > bottom; y -= rib) a.push(y); return a; }, [top, bottom, rib]);
  const lamps = useMemo(() => { const a: number[] = []; for (let y = top - 4; y > bottom; y -= lampEvery) a.push(y); return a; }, [top, bottom, lampEvery]);
  return (
    <group>
      {/* walls */}
      {[0, 1, 2, 3].map((k) => (
        <mesh key={k} position={[Math.sin((k * Math.PI) / 2) * half, mid, Math.cos((k * Math.PI) / 2) * half]} rotation={[0, (k * Math.PI) / 2 + Math.PI, 0]} material={wallMat}>
          <planeGeometry args={[half * 2, H]} />
        </mesh>
      ))}
      {/* girder ribs: a frame on all four walls every `rib` units -> rhythmic rings receding into the depth */}
      {ribs.map((y) => (
        <group key={y}>
          {[0, 1, 2, 3].map((k) => (
            <mesh key={k} position={[Math.sin((k * Math.PI) / 2) * (half - 0.25), y, Math.cos((k * Math.PI) / 2) * (half - 0.25)]} rotation={[0, (k * Math.PI) / 2, 0]} material={ribMat}>
              <boxGeometry args={[half * 2, 0.45, 0.5]} />
            </mesh>
          ))}
        </group>
      ))}
      {/* guide rails */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * half * 0.45, mid, -half + 0.6]} material={railMat}><boxGeometry args={[0.22, H, 0.35]} /></mesh>
      ))}
      {/* lamps alternating on the four walls */}
      {lamps.map((y, i) => {
        const k = i % 4; const ang = (k * Math.PI) / 2;
        const px = Math.sin(ang) * (half - 0.15), pz = Math.cos(ang) * (half - 0.15);
        const gx = Math.sin(ang) * (half - 1.2), gz = Math.cos(ang) * (half - 1.2);
        return (
          <group key={y}>
            <mesh material={lampMat} position={[px, y, pz]} rotation={[0, ang, 0]}><boxGeometry args={[1.4, 0.45, 0.2]} /></mesh>
            <sprite position={[gx, y, gz]} scale={[5, 5, 1]}><spriteMaterial map={glowTex} transparent depthWrite={false} depthTest={false} blending={THREE.AdditiveBlending} opacity={0.7} /></sprite>
          </group>
        );
      })}
    </group>
  );
};
