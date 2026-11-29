import { useEffect, useMemo, useState } from "react";
import { continueRender, delayRender, random, staticFile } from "remotion";
import * as THREE from "three";

/**
 * Space-elevator kit (agent D, chapter 6): Earth (NASA Blue Marble, matte), atmosphere rim, GEO orbit ring,
 * tether from the equator, satellite, lime cabin (Тимур's marker), counterweight, debris, star field.
 * Units: Earth radius = 1. GEO radius = 6.62 (35 786 km altitude). Tether runs along +X in the equatorial plane;
 * scenes tilt the whole world group (WORLD_TILT) so the tether climbs up-right on screen.
 */
export const GEO = 6.62;
export const WORLD_TILT = 0.5; // rad around Z

/** Rotate a point by the world tilt (for cameras and 2D overlays pinned to world points). */
export const tilt = (p: [number, number, number], a = WORLD_TILT): [number, number, number] => {
  const c = Math.cos(a), s = Math.sin(a);
  return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]];
};

/**
 * Textures are preloaded OUTSIDE the three canvas (delayRender until decoded) and then read synchronously inside it,
 * because the remotion three canvas does not redraw after an async state change inside the canvas.
 */
const texCache = new Map<string, THREE.Texture>();
const texPending = new Map<string, Promise<void>>();
export const SPACE_TEXTURES = ["img/d6/earth.jpg", "img/d6/earth_night.jpg"];
function loadTex(path: string) {
  if (!texPending.has(path)) {
    texPending.set(path, new Promise<void>((res) => {
      new THREE.TextureLoader().load(staticFile(path), (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; texCache.set(path, t); res(); },
        undefined, (e) => { console.error("TEXFAIL", path, String(e)); res(); });
    }));
  }
  return texPending.get(path)!;
}
/** Hook for the component that mounts the canvas: true once all `paths` are decoded (blocks the frame until then). */
export function useTexturesReady(paths: string[] = SPACE_TEXTURES) {
  const [ready, setReady] = useState(() => paths.every((p) => texCache.has(p)));
  const [handle] = useState(() => (ready ? null : delayRender(`tex ${paths.join(",")}`)));
  useEffect(() => {
    if (ready) return;
    Promise.all(paths.map(loadTex)).then(() => { setReady(true); if (handle !== null) continueRender(handle); });
  }, []);
  return ready;
}
export const useTex = (path: string) => texCache.get(path) ?? null;

const atmoVert = `varying vec3 vN; varying vec3 vV;
void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`;
const atmoFrag = `uniform vec3 uColor; uniform float uPow; uniform float uK; varying vec3 vN; varying vec3 vV;
void main(){ float f = pow(1.0 - abs(dot(vN, vV)), uPow); gl_FragColor = vec4(uColor*f*uK, f*uK); }`;

/** Earth with matte land/ocean, faint night lights on the dark side, blue atmosphere rim. `spin` = rotation about its axis. */
export const Earth: React.FC<{ spin?: number; atmo?: number; night?: number; tint?: string }> = ({ spin = 0, atmo = 1, night = 0.6, tint = "#ffffff" }) => {
  const day = useTex("img/d6/earth.jpg");
  const lights = useTex("img/d6/earth_night.jpg");
  const mat = useMemo(() => {
    if (!day) return null;
    const m = new THREE.MeshStandardMaterial({ map: day, roughness: 0.82, metalness: 0.0, color: tint });
    if (lights) { m.emissiveMap = lights; m.emissive = new THREE.Color("#ffc98a"); m.emissiveIntensity = night; }
    // night lights only on the dark side
    m.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader.replace("#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
         float nl = dot(normal, normalize((viewMatrix*vec4(-3.0,4.0,5.0,0.0)).xyz));
         totalEmissiveRadiance *= smoothstep(0.15, -0.25, nl);`);
    };
    return m;
  }, [day, lights, night, tint]);
  const atmoMat = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color("#5fa8ff") }, uPow: { value: 3.2 }, uK: { value: 1.25 * atmo } },
    vertexShader: atmoVert, fragmentShader: atmoFrag, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide,
  }), [atmo]);
  const haloMat = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color("#3d8bff") }, uPow: { value: 5.0 }, uK: { value: 0.9 * atmo } },
    vertexShader: atmoVert, fragmentShader: `uniform vec3 uColor; uniform float uPow; uniform float uK; varying vec3 vN; varying vec3 vV;
void main(){ float f = pow(abs(dot(vN, vV)), uPow); gl_FragColor = vec4(uColor*f*uK, f*uK); }`,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide,
  }), [atmo]);
  if (!mat) return null;
  return (
    <group>
      <mesh material={mat} rotation={[0, spin, 0]}><sphereGeometry args={[1, 128, 96]} /></mesh>
      <mesh material={atmoMat}><sphereGeometry args={[1.006, 96, 64]} /></mesh>
      <mesh material={haloMat}><sphereGeometry args={[1.09, 96, 64]} /></mesh>
    </group>
  );
};

/** Star field: points on a big sphere, fixed seed. */
export const Stars: React.FC<{ n?: number; r?: number; opacity?: number }> = ({ n = 1400, r = 300, opacity = 0.85 }) => {
  const geo = useMemo(() => {
    const p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const u = random(`su${i}`) * 2 - 1, th = random(`st${i}`) * Math.PI * 2, s = Math.sqrt(1 - u * u);
      p[i * 3] = r * s * Math.cos(th); p[i * 3 + 1] = r * u; p[i * 3 + 2] = r * s * Math.sin(th);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); return g;
  }, [n, r]);
  return <points geometry={geo}><pointsMaterial color="#cfe0ff" size={1.3} sizeAttenuation={false} transparent opacity={opacity} /></points>;
};

/** Thin glowing line between two points (tube + additive halo). `dashed` makes a broken line (for "обещанная нить"). */
export const Tether: React.FC<{
  from: [number, number, number]; to: [number, number, number]; r?: number; color?: string; glow?: number; opacity?: number; dashed?: boolean; dash?: number;
}> = ({ from, to, r = 0.012, color = "#e9eef4", glow = 0.6, opacity = 1, dashed = false, dash = 0.25 }) => {
  const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to);
  const len = a.distanceTo(b);
  if (len < 1e-4) return null;
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  const segs = dashed ? Math.max(1, Math.floor(len / dash / 2)) : 1;
  return (
    <group position={mid} quaternion={q}>
      {Array.from({ length: segs }, (_, i) => {
        const L = dashed ? len / segs * 0.55 : len;
        const y = dashed ? -len / 2 + (i + 0.5) * (len / segs) : 0;
        return (
          <group key={i} position={[0, y, 0]}>
            <mesh><cylinderGeometry args={[r, r, L, 10, 1]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} roughness={0.45} metalness={0.4} transparent={opacity < 1} opacity={opacity} /></mesh>
            {glow > 0 && <mesh><cylinderGeometry args={[r * 4, r * 4, L, 10, 1, true]} /><meshBasicMaterial color={color} transparent opacity={0.12 * glow * opacity} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>}
          </group>
        );
      })}
    </group>
  );
};

/** Small comms satellite: gold-foil body, two blue solar wings, dish. Scale ~1 = 0.4 Earth radii wide. */
export const Satellite: React.FC<{ scale?: number; position?: [number, number, number]; rotation?: [number, number, number] }> = ({ scale = 1, position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  const panel = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 128; c.height = 64; const g = c.getContext("2d")!;
    g.fillStyle = "#13264a"; g.fillRect(0, 0, 128, 64); g.strokeStyle = "#5d84c4"; g.lineWidth = 2;
    for (let x = 0; x <= 128; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 64); g.stroke(); }
    for (let y = 0; y <= 64; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(128, y); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh><boxGeometry args={[0.16, 0.16, 0.16]} /><meshStandardMaterial color="#d8b25a" metalness={0.8} roughness={0.35} /></mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * 0.12, 0, 0]}><boxGeometry args={[0.08, 0.012, 0.012]} /><meshStandardMaterial color="#9aa3ad" metalness={0.8} roughness={0.3} /></mesh>
          <mesh position={[s * 0.3, 0, 0]}><boxGeometry args={[0.3, 0.008, 0.13]} /><meshStandardMaterial map={panel} metalness={0.3} roughness={0.4} /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.11, 0]} rotation={[0, 0, 0]}><coneGeometry args={[0.06, 0.04, 24, 1, true]} /><meshStandardMaterial color="#e8ecef" side={THREE.DoubleSide} roughness={0.5} /></mesh>
    </group>
  );
};

/** Lime cabin marker (Тимур's lift as in the cold open graphics): rounded box with a dark window band. */
export const Cabin: React.FC<{ scale?: number; position?: [number, number, number]; quaternion?: THREE.Quaternion; glow?: number }> = ({ scale = 1, position = [0, 0, 0], quaternion, glow = 0.4 }) => (
  <group position={position} quaternion={quaternion} scale={scale}>
    <mesh><boxGeometry args={[0.12, 0.16, 0.12]} /><meshStandardMaterial color="#D7E012" emissive="#D7E012" emissiveIntensity={glow} roughness={0.55} metalness={0.1} /></mesh>
    <mesh position={[0, 0.02, 0.061]}><boxGeometry args={[0.09, 0.05, 0.002]} /><meshStandardMaterial color="#1a1d12" roughness={0.3} /></mesh>
  </group>
);

/** Counterweight: dark steel block with a lime stripe. */
export const Counterweight: React.FC<{ position: [number, number, number]; scale?: number }> = ({ position, scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh><boxGeometry args={[0.45, 0.3, 0.3]} /><meshStandardMaterial color="#59616b" metalness={0.75} roughness={0.42} /></mesh>
    <mesh position={[0, 0, 0.152]}><boxGeometry args={[0.45, 0.05, 0.003]} /><meshStandardMaterial color="#D7E012" emissive="#D7E012" emissiveIntensity={0.3} /></mesh>
  </group>
);

/** Thin orbit ring in the equatorial plane (XZ). */
export const OrbitRing: React.FC<{ r?: number; opacity?: number; color?: string; dashed?: boolean }> = ({ r = GEO, opacity = 0.5, color = "#9cc8ff", dashed = true }) => {
  const line = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 256; i++) { const a = (i / 256) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r)); }
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    const m = dashed ? new THREE.LineDashedMaterial({ color, dashSize: 0.25, gapSize: 0.18, transparent: true, opacity }) : new THREE.LineBasicMaterial({ color, transparent: true, opacity });
    const l = new THREE.Line(g, m); l.computeLineDistances(); return l;
  }, [r, color, dashed]);
  (line.material as THREE.LineBasicMaterial).opacity = opacity;
  return <primitive object={line} />;
};

/** Debris chunk: irregular dark-metal icosahedron. */
export const Debris: React.FC<{ position: [number, number, number]; seed: number; scale?: number; rot?: number }> = ({ position, seed, scale = 0.05, rot = 0 }) => {
  const geo = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(1, 0); const p = g.getAttribute("position");
    for (let i = 0; i < p.count; i++) { const k = 0.6 + random(`db${seed}-${i % 12}`) * 0.7; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.7, p.getZ(i) * k); }
    g.computeVertexNormals(); return g;
  }, [seed]);
  return (
    <mesh geometry={geo} position={position} scale={scale} rotation={[rot, rot * 1.3 + seed, rot * 0.7]}>
      <meshStandardMaterial color="#8d8f93" metalness={0.6} roughness={0.5} flatShading />
    </mesh>
  );
};

/** Standard lighting for space shots: sun key from upper-left-front, faint blue fill. */
export const SpaceLights: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <>
    <directionalLight position={[-3, 4, 5]} intensity={3.0 * k} color="#fff4e4" />
    <directionalLight position={[5, -2, -4]} intensity={0.35 * k} color="#8fb8ff" />
    <ambientLight intensity={0.06} color="#9fb8ff" />
  </>
);
