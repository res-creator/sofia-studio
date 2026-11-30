import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill } from "remotion";
import { CameraRig, Cam } from "../../three/CameraRig";
import { GLSetup } from "../../three/env";
import { Hdri } from "../../three/Hdri";
import { ClockMesh, glowTexture } from "./ClockSun";

/**
 * SP7 «ЧАСЫ ВНУТРИ» — a translucent glass bust (lathe profile: shoulders, neck, head; no face detail) with the SP3 clock glowing
 * inside the head. Two lights act on it: `morning` (cool-warm white from the LEFT) and `evening` (orange from the RIGHT); each tints
 * the fresnel rim on its side and shows as a soft light source. The scene drives the clock hands.
 *   <HeadClock clock={7} morning={0.8} evening={0} cam={...} />
 */
const PROFILE: [number, number][] = [
  [0, -0.2], [1.2, -0.2], [1.28, 0.0], [1.22, 0.22], [0.95, 0.42], [0.55, 0.58], [0.33, 0.72], [0.3, 0.92], [0.34, 1.04], [0.5, 1.16],
  [0.62, 1.36], [0.68, 1.62], [0.66, 1.88], [0.57, 2.1], [0.42, 2.26], [0.22, 2.36], [0, 2.39],
];
const VERT = `varying vec3 vN; varying vec3 vW; varying vec3 vWN; void main(){ vN = normalize(normalMatrix * normal); vWN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w; }`;
const FRAG = `uniform vec3 uL; uniform vec3 uR; uniform float uBase; varying vec3 vN; varying vec3 vW; varying vec3 vWN;
void main(){ vec3 V = normalize(cameraPosition - vW); vec3 N = normalize(vWN); float fr = pow(1. - abs(dot(V, N)), 2.2);
  vec3 wn = N;
  float l = smoothstep(0.1, -0.9, wn.x), r = smoothstep(-0.1, 0.9, wn.x);
  vec3 c = vec3(0.55, 0.72, 1.0) * uBase + uL * l * 1.4 + uR * r * 1.4;
  gl_FragColor = vec4(c * (0.25 + 1.6 * fr), 0.08 + 0.75 * fr); }`;

export const HeadClock: React.FC<{ clock: number; morning: number; evening: number; cam: Cam; children?: React.ReactNode; bg?: React.ReactNode; second?: number }> = ({
  clock, morning, evening, cam, children, bg, second,
}) => {
  const geo = useMemo(() => new THREE.LatheGeometry(PROFILE.map(([r, y]) => new THREE.Vector2(r, y)), 96), []);
  const mat = useMemo(() => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, uniforms: { uL: { value: new THREE.Color() }, uR: { value: new THREE.Color() }, uBase: { value: 0.6 } } }), []);
  mat.uniforms.uL.value.set("#fff1d6").multiplyScalar(2.2 * morning);
  mat.uniforms.uR.value.set("#ff8a2a").multiplyScalar(2.2 * evening);
  const gt = glowTexture();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 80% at 50% 45%, #0d1c33 0%, #02060d 100%)" }}>
      {bg && <AbsoluteFill>{bg}</AbsoluteFill>}
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }}>
        <GLSetup exposure={1.0} />
        <Hdri file="studio_small_09_1k.hdr" intensity={0.6} />
        <CameraRig pos={cam.pos} target={cam.target} fov={cam.fov ?? 30} roll={cam.roll} near={0.05} far={100} />
        <ambientLight intensity={0.25} />
        <directionalLight position={[-5, 2, 3]} intensity={0.3 + 2.4 * morning} color="#fff0d8" />
        <directionalLight position={[5, 2, 3]} intensity={0.2 + 2.4 * evening} color="#ff9a48" />
        {/* light sources: a window glow on the left, a lamp glow on the right */}
        <sprite position={[-2.3, 2.2, -0.8]} scale={[3.6 * morning + 0.01, 3.6 * morning + 0.01, 1]}><spriteMaterial map={gt} color="#fff3dc" transparent opacity={0.9 * morning} blending={THREE.AdditiveBlending} depthWrite={false} /></sprite>
        <sprite position={[2.3, 2.0, -0.8]} scale={[3.4 * evening + 0.01, 3.4 * evening + 0.01, 1]}><spriteMaterial map={gt} color="#ff9a48" transparent opacity={0.95 * evening} blending={THREE.AdditiveBlending} depthWrite={false} /></sprite>
        <group position={[0, 1.66, 0.02]} scale={0.4}><ClockMesh clock={clock} glowAmt={0.8} second={second} /></group>
        <mesh geometry={geo} material={mat} renderOrder={2} />
      </ThreeCanvas>
      {children}
    </AbsoluteFill>
  );
};
