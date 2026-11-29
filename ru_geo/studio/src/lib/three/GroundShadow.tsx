import { useMemo } from "react";
import * as THREE from "three";

/** Soft blob/contact shadow on the ground (the reference objects sit on a faint dark pool, no visible floor). */
export const GroundShadow: React.FC<{ position?: [number, number, number]; size?: [number, number]; opacity?: number }> = ({
  position = [0, 0, 0], size = [3, 3], opacity = 0.6,
}) => {
  const tex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const g = c.getContext("2d")!; const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, "rgba(0,0,0,1)"); r.addColorStop(0.35, "rgba(0,0,0,.55)"); r.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = r; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c);
  }, []);
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
};
