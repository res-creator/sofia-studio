import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraRig } from "./three/CameraRig";
import { ease } from "./theme";

/**
 * 2.5D parallax from a single photo / painting / engraving: the image is displaced by its monocular depth map
 * (tools/depth.py image …) on a dense plane, and a real perspective camera dollies/orbits → true parallax, not a flat zoom.
 *   <DepthPhoto src="img/hartsoeker.jpg" depth="img/hartsoeker_depth.png" move={{ from:[0,0,0], to:[0.25,0.05,-0.6] }} amount={0.35} />
 * Keep moves small (amount 0.2–0.45, camera travel < 0.4) so depth edges don't tear; add WorldGrade "paper" for archive.
 */
const VERT = `uniform sampler2D uDepth; uniform float uAmt; varying vec2 vUv;
void main(){ vUv = uv; float d = texture2D(uDepth, uv).r; vec3 p = position; p.z += d * uAmt; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.); }`;
const FRAG = `uniform sampler2D uMap; varying vec2 vUv; void main(){ gl_FragColor = texture2D(uMap, vUv); }`;
const loaded = new Map<string, THREE.Texture>();
function useTex(path: string) {
  return useMemo(() => {
    if (loaded.has(path)) return loaded.get(path)!;
    const h = delayRender(`tex ${path}`);
    const t = new THREE.TextureLoader().load(staticFile(path), () => continueRender(h), undefined, () => continueRender(h));
    t.colorSpace = THREE.SRGBColorSpace; loaded.set(path, t); return t;
  }, [path]);
}
const Plane: React.FC<{ src: string; depth: string; amount: number; aspect: number }> = ({ src, depth, amount, aspect }) => {
  const map = useTex(src), dep = useTex(depth);
  const mat = useMemo(() => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { uMap: { value: map }, uDepth: { value: dep }, uAmt: { value: amount } } }), [map, dep, amount]);
  dep.colorSpace = THREE.NoColorSpace;
  return <mesh material={mat}><planeGeometry args={[2 * aspect, 2, 320, Math.round(320 / aspect)]} /></mesh>;
};
export const DepthPhoto: React.FC<{ src: string; depth: string; aspect?: number; amount?: number; move?: { from: [number, number, number]; to: [number, number, number] }; fov?: number; children?: React.ReactNode }> = ({
  src, depth, aspect = 16 / 9, amount = 0.35, move = { from: [0, 0, 0], to: [0.2, 0.05, -0.4] }, fov = 30, children,
}) => {
  const f = useCurrentFrame(); const { durationInFrames } = useVideoConfig();
  const p = interpolate(f, [0, durationInFrames], [0, 1], { extrapolateRight: "clamp", easing: ease.inOut });
  const d0 = 1 / Math.tan((fov * Math.PI) / 360) * 1.02; // fills the frame height at z=0
  const c = move.from.map((v, i) => v + (move.to[i] - v) * p) as [number, number, number];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>
        <CameraRig pos={[c[0], c[1], d0 + c[2]]} target={[c[0] * 0.4, c[1] * 0.4, 0]} fov={fov} />
        <Plane src={src} depth={depth} amount={amount} aspect={aspect} />
      </ThreeCanvas>
      {children}
    </AbsoluteFill>
  );
};
