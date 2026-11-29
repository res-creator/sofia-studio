import { useMemo } from "react";
import * as THREE from "three";
import { continueRender, delayRender, random, staticFile } from "remotion";
import { C } from "../theme";

/**
 * «Эстафета предков» — a single line of people (real photo cut-outs, rembg) receding to the horizon, each card graded
 * by its age: colour (now) → sepia photo → engraving (hatched ink) → silhouette against the dawn. A lime relay line
 * links every hand (`link` 0..1 draws it from the viewer towards the past) and a glowing baton travels along it
 * (`baton` 0..1, far → near). The Jebel Irhoud skull stands at the end of the road (≈ 300 000 years).
 * Units: metres. Line runs from z=0 (now) to z = -LINE_LEN. Use with <CameraRig/> (no HDRI needed, unlit shaders).
 */
export const LINE_LEN = 300;
const FIG = ["r_relay", "r_sui1", "r_girl1", "r_gbr1", "r_sui2", "r_girl2", "r_bel2"];
const ASPECT: Record<string, number> = { r_relay: 474 / 900, r_sui1: 270 / 733, r_girl1: 194 / 428, r_gbr1: 260 / 713, r_sui2: 293 / 683, r_girl2: 170 / 450, r_bel2: 245 / 555, irhoud: 827 / 900 };
const texCache = new Map<string, THREE.Texture>();
function useTex(name: string) {
  return useMemo(() => {
    if (texCache.has(name)) return texCache.get(name)!;
    const h = delayRender(`tex ${name}`);
    const t = new THREE.TextureLoader().load(staticFile(`img/b4/cut/${name}.png`), () => continueRender(h), undefined, () => continueRender(h));
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; texCache.set(name, t); return t;
  }, [name]);
}

const CARD_VERT = `varying vec2 vUv; varying float vDepth; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.); vDepth = -mv.z; gl_Position = projectionMatrix * mv; }`;
const CARD_FRAG = `uniform sampler2D uMap; uniform float uEra; uniform vec3 uFog; uniform float uFogNear; uniform float uFogFar; uniform float uLift; uniform float uCheck;
varying vec2 vUv; varying float vDepth;
void main(){
  vec4 c = texture2D(uMap, vUv); if (c.a < 0.35) discard;
  float l = dot(c.rgb, vec3(.299,.587,.114));
  vec3 col = c.rgb;
  vec3 sep = vec3(l*1.05+0.04, l*0.86+0.02, l*0.62) ;
  col = mix(col, sep, clamp(uEra, 0., 1.));
  // engraving: diagonal hatch whose density follows the tone
  float h = sin((gl_FragCoord.x + gl_FragCoord.y) * 1.15) * 0.5 + 0.5;
  float ink = smoothstep(h - 0.18, h + 0.18, l * 1.25);
  vec3 eng = mix(vec3(0.17,0.11,0.06), vec3(0.93,0.86,0.72), ink);
  col = mix(col, eng, clamp(uEra - 1., 0., 1.));
  vec3 sil = vec3(0.10,0.06,0.04) + 0.10 * vec3(1.,.6,.3) * (1. - vUv.y);
  col = mix(col, sil, clamp(uEra - 2., 0., 1.));
  col += uLift * vec3(1.,.85,.6);
  col = mix(col, vec3(0.84,0.88,0.10), uCheck * 0.35);
  float fog = smoothstep(uFogNear, uFogFar, vDepth);
  gl_FragColor = vec4(mix(col, uFog, fog * 0.92), 1.);
}`;
const SKY_VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.); }`;
const SKY_FRAG = `uniform float uHorizon; uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uSun; varying vec2 vUv;
void main(){ float y = vUv.y; float t = smoothstep(uHorizon - 0.02, 1.0, y);
  vec3 col = mix(uMid, uTop, pow(t, 0.7));
  float d = length((vUv - vec2(0.5, uHorizon)) * vec2(1.7778, 1.0));
  col += uSun * (exp(-d * 5.0) * 0.9 + exp(-d * 1.4) * 0.25);
  col = mix(col, uMid * 0.55, smoothstep(uHorizon, uHorizon - 0.25, y));
  gl_FragColor = vec4(col, 1.); }`;
const GROUND_VERT = `varying vec3 vW; varying float vDepth; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; vec4 mv = viewMatrix * w; vDepth = -mv.z; gl_Position = projectionMatrix * mv; }`;
const GROUND_FRAG = `uniform vec3 uFog; uniform float uFogNear; uniform float uFogFar; varying vec3 vW; varying float vDepth;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
void main(){
  float z = -vW.z; float age = smoothstep(0., 140., z);
  vec3 tartan = vec3(0.50,0.17,0.10); vec3 dirt = vec3(0.42,0.30,0.19);
  vec3 col = mix(tartan, dirt, age);
  float n = hash(floor(vW.xz * 18.)) * 0.08; col *= 0.92 + n;
  float lane = smoothstep(0.035, 0.0, abs(abs(vW.x) - 1.25)) * (1. - age);
  col = mix(col, vec3(0.92,0.9,0.85), lane * 0.85);
  float path = smoothstep(2.4, 0.6, abs(vW.x)); col *= 0.75 + 0.25 * path;
  float fog = smoothstep(uFogNear, uFogFar, vDepth);
  gl_FragColor = vec4(mix(col, uFog, fog), 1.);
}`;

export type Fig = { name: string; z: number; x: number; h: number; era: number; flip: boolean };
export function makeLine(n = 90, seed = "anc"): Fig[] {
  const out: Fig[] = [];
  let z = -3.2;
  for (let i = 0; i < n; i++) {
    const r = (k: string) => random(`${seed}${k}${i}`);
    const name = i === 0 ? "r_relay" : FIG[Math.floor(r("n") * FIG.length)];
    const era = Math.min(3, Math.pow(Math.max(0, -z - 6) / 95, 0.85) * 1.6);
    out.push({ name, z, x: (i % 2 ? 0.55 : -0.55) + (r("x") - 0.5) * 0.3, h: name.startsWith("r_girl") ? 1.5 : 1.75 + (r("h") - 0.5) * 0.12, era, flip: r("f") < 0.5 });
    z -= 2.3 + i * 0.045;
    if (-z > LINE_LEN) break;
  }
  return out;
}
export const handPoint = (g: Fig): [number, number, number] => [g.x + (g.flip ? -0.18 : 0.18), g.h * 0.52, g.z + 0.02];

const Card: React.FC<{ g: Fig; fog: THREE.Color; lift: number; check: number }> = ({ g, fog, lift, check }) => {
  const map = useTex(g.name);
  const mat = useMemo(() => new THREE.ShaderMaterial({ vertexShader: CARD_VERT, fragmentShader: CARD_FRAG, side: THREE.DoubleSide,
    uniforms: { uMap: { value: map }, uEra: { value: g.era }, uFog: { value: fog }, uFogNear: { value: 40 }, uFogFar: { value: 300 }, uLift: { value: 0 }, uCheck: { value: 0 } } }), [map, g.era]);
  mat.uniforms.uLift.value = lift; mat.uniforms.uCheck.value = check;
  const w = g.h * ASPECT[g.name];
  return <mesh material={mat} position={[g.x, g.h / 2, g.z]} scale={[g.flip ? -w : w, g.h, 1]}><planeGeometry args={[1, 1]} /></mesh>;
};

export const AncestorWorld: React.FC<{
  line: Fig[]; link?: number; baton?: number; batonDrop?: number; horizon?: number; checks?: number; skull?: number; lift?: (i: number) => number;
}> = ({ line, link = 0, baton = -1, batonDrop = 0, horizon = 0.42, checks = 0, skull = 1, lift }) => {
  const fog = useMemo(() => new THREE.Color("#c98a4c"), []);
  const sky = useMemo(() => new THREE.ShaderMaterial({ vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, depthWrite: false, depthTest: false,
    uniforms: { uHorizon: { value: horizon }, uTop: { value: new THREE.Color("#2a1a12") }, uMid: { value: new THREE.Color("#d2955a") }, uSun: { value: new THREE.Color("#ffe3a8") } } }), []);
  sky.uniforms.uHorizon.value = horizon;
  const ground = useMemo(() => new THREE.ShaderMaterial({ vertexShader: GROUND_VERT, fragmentShader: GROUND_FRAG, uniforms: { uFog: { value: fog }, uFogNear: { value: 30 }, uFogFar: { value: 330 } } }), [fog]);
  // relay line through every hand, from now (i=0) to the past
  const { tube, curve, total } = useMemo(() => {
    const pts = line.map((g) => new THREE.Vector3(...handPoint(g)));
    const cv = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    const tg = new THREE.TubeGeometry(cv, line.length * 10, 0.022, 6, false);
    return { tube: tg, curve: cv, total: tg.index!.count };
  }, [line]);
  tube.setDrawRange(0, Math.floor((total * Math.max(0, Math.min(1, link))) / 6) * 6);
  const lime = useMemo(() => new THREE.MeshBasicMaterial({ color: C.lime, toneMapped: false }), []);
  const glow = useMemo(() => {
    const s = 128, c = document.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d")!;
    const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); gr.addColorStop(0, "rgba(240,250,120,1)"); gr.addColorStop(0.3, "rgba(215,224,18,.5)"); gr.addColorStop(1, "rgba(215,224,18,0)");
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
    return new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  }, []);
  const bp = baton >= 0 ? curve.getPointAt(1 - Math.min(1, baton)) : null;
  const skullMap = useTex("irhoud");
  const skullMat = useMemo(() => new THREE.ShaderMaterial({ vertexShader: CARD_VERT, fragmentShader: CARD_FRAG, side: THREE.DoubleSide,
    uniforms: { uMap: { value: skullMap }, uEra: { value: 0.35 }, uFog: { value: fog }, uFogNear: { value: 400 }, uFogFar: { value: 900 }, uLift: { value: 0.05 }, uCheck: { value: 0 } } }), [skullMap, fog]);
  const last = line[line.length - 1];
  const sz = last.z - 9;
  return (
    <group>
      <mesh material={sky} frustumCulled={false} renderOrder={-10}><planeGeometry args={[2, 2]} /></mesh>
      <mesh material={ground} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -LINE_LEN / 2]}><planeGeometry args={[60, LINE_LEN + 120, 1, 1]} /></mesh>
      {line.map((g, i) => <Card key={i} g={g} fog={fog} lift={lift ? lift(i) : 0} check={i < checks * line.length ? 1 : 0} />)}
      <mesh geometry={tube} material={lime} />
      {bp && (
        <group position={[bp.x, bp.y - batonDrop, bp.z]} rotation={[0.2 + batonDrop * 2.2, 0, 0.5]}>
          <mesh material={lime}><cylinderGeometry args={[0.035, 0.035, 0.32, 12]} /></mesh>
          <sprite material={glow} scale={[0.9, 0.9, 1]} />
        </group>
      )}
      {skull > 0.01 && <mesh material={skullMat} position={[0, 1.6, sz]} scale={[3.2 * ASPECT.irhoud, 3.2, 1]}><planeGeometry args={[1, 1]} /></mesh>}
    </group>
  );
};
/** Screen point of the skull / a figure, for 2D labels (use with project()). */
export const skullPos = (line: Fig[]): [number, number, number] => [0, 1.6, line[line.length - 1].z - 9];
