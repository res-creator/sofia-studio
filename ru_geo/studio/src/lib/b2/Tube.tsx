import { useMemo } from "react";
import * as THREE from "three";
import { NOISE } from "../micro/shaders";

/**
 * Inside the tube («зал ожидания» of the micro world): a long soft-walled tunnel along x with longitudinal folds (stylised,
 * a race-course tunnel, not an anatomical drawing). Warm translucent walls, `sweep` = time-lapse light band running along the
 * tunnel (0..1 per «hour»), `warm` = amber glow arriving from +x (the egg coming).
 */
const VERT = /* glsl */ `
varying vec3 vP; varying vec3 vN; varying vec3 vV; uniform float uTime;
${NOISE}
void main(){
  vec3 p = position; float ang = atan(p.z, p.x);
  float fold = 0.55 * sin(ang * 9. + p.y * 0.05) + 0.35 * sin(ang * 17. - p.y * 0.08);
  vec3 radial = normalize(vec3(p.x, 0., p.z));
  p -= radial * fold;
  vP = p; vec4 mv = modelViewMatrix * vec4(p, 1.); vV = -mv.xyz; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * mv;
}`;
const FRAG = /* glsl */ `
uniform float uTime; uniform float uSweep; uniform float uWarm; uniform vec3 uA; uniform vec3 uB; uniform vec3 uAmber;
varying vec3 vP; varying vec3 vN; varying vec3 vV;
${NOISE}
void main(){
  vec3 V = normalize(vV); vec3 N = normalize(vN);
  float ang = atan(vP.z, vP.x); float L = -vP.y;               // local y = tube axis (world +x after the rotation)
  float fold = 0.5 + 0.5 * sin(ang * 9. + vP.y * 0.05);
  float g = fbm(vec2(L * 0.12, ang * 3.) + uTime * 0.02);
  vec3 col = mix(uA, uB, fold * 0.6 + g * 0.5);
  float fr = pow(1. - abs(dot(N, V)), 1.5);
  col += uB * fr * 0.5;
  float band = exp(-pow((fract(L / 90. - uSweep) - 0.5) * 6., 2.));
  col *= 0.55 + 0.9 * band;
  col += uAmber * uWarm * smoothstep(-20., 60., L) * (0.4 + 0.6 * fold);
  float d = length(vV); col = mix(col, uA * 0.25, smoothstep(60., 170., d));
  gl_FragColor = vec4(col, 1.);
}`;
export const Tube: React.FC<{ t: number; r?: number; sweep?: number; warm?: number }> = ({ t, r = 9, sweep = 0, warm = 0 }) => {
  const mat = useMemo(() => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: THREE.BackSide,
    uniforms: { uTime: { value: 0 }, uSweep: { value: 0 }, uWarm: { value: 0 }, uA: { value: new THREE.Color("#2c4a43") }, uB: { value: new THREE.Color("#d6a47c") }, uAmber: { value: new THREE.Color("#FFB547") } } }), []);
  mat.uniforms.uTime.value = t; mat.uniforms.uSweep.value = sweep; mat.uniforms.uWarm.value = warm;
  return <mesh material={mat} rotation={[0, 0, Math.PI / 2]} renderOrder={-5}><cylinderGeometry args={[r, r, 260, 96, 80, true]} /></mesh>;
};
