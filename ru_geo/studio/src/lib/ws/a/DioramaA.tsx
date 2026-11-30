import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, random } from "remotion";
import { CameraRig, Cam } from "../../three/CameraRig";
import { GLSetup } from "../../three/env";

/**
 * Builder A copy of lib/ws/Diorama.tsx (chapters 1–3) with: `figure` = "varya" | "mum" (mum pushing a pram, Varya just born) | "none",
 * `inner` = extra 3D nodes inside the canvas (a lit window, an alarm glow…). Everything else identical to the shared Diorama.
 *
 * VARYA'S ROUTE — the episode's recurring 3D set piece (cold open, ВАРЯ again in ЧАСЫ ВНУТРИ and the finale).
 * A stylised miniature-figure girl (no face, matte "model figure" materials, warm ochre coat, cream knit hat, charcoal backpack
 * with a sewn-on reflector) walks a snowy Petersburg-like street at 8:15 in deep-blue darkness under 23 warm street lamps.
 * Never a stock child's face: Varya is always this figurine.
 *
 * World units = metres. The route is a gentle S-curve; `routePoint(s, side)` gives the world point at arclength-ish s
 * (0…ROUTE_LEN) and lateral offset `side` (+ = buildings side, − = road side). Lamps stand at LAMP_S[i] on side +LAMP_SIDE.
 * Scenes drive everything from the frame: Varya's position `s`, camera, lamp "counted" pulses, car headlights, wireframe amount.
 *   <Diorama s={12} cam={{pos, target, fov}} counted={[...frames since counted per lamp]} car={{ s: 4, on: 1 }} wire={0} />
 * 2D overlays: project(routePoint(...)) from ../three/CameraRig with the same cam.
 */
export const ROUTE_LEN = 150;
export const LAMP_N = 23, LAMP_GAP = 6.2, LAMP_S0 = 4, LAMP_SIDE = 2.4, LAMP_H = 5.2;
export const LAMP_S = Array.from({ length: LAMP_N }, (_, i) => LAMP_S0 + i * LAMP_GAP);
export const VARYA_SIDE = 1.2, ROAD_SIDE = -2.6;
const curveX = (s: number) => 9 * Math.sin(s / 34);
const curveDX = (s: number) => (9 / 34) * Math.cos(s / 34);
/** Route point (x, y, z): the route runs toward −z. */
export const routePoint = (s: number, side = 0, y = 0): [number, number, number] => {
  const dx = curveDX(s), n = Math.hypot(dx, 1); // tangent (dx, -1) normalised; normal (1, dx)/n
  return [curveX(s) + (side * 1) / n, y, -s + (side * dx) / n];
};
export const routeYaw = (s: number) => Math.atan2(-curveDX(s), 1); // rotation about y so the figure faces −z along the curve

const glowTex = (() => {
  let t: THREE.Texture | null = null;
  return () => {
    if (t) return t;
    const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d")!;
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.18, "rgba(255,255,255,0.55)"); gr.addColorStop(0.5, "rgba(255,255,255,0.12)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); t = new THREE.CanvasTexture(c); return t;
  };
})();

const Ground: React.FC = () => {
  const snow = useMemo(() => {
    const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d")!;
    g.fillStyle = "#b9c9de"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) { const v = 170 + Math.floor(random(`sn${i}`) * 70); g.fillStyle = `rgba(${v},${v + 10},${v + 25},0.35)`; g.fillRect(random(`sx${i}`) * 512, random(`sy${i}`) * 512, 2, 2); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(40, 40); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  // road ribbon (dark wet asphalt with snow edges) built along the route
  const road = useMemo(() => {
    const pts: number[] = [], idx: number[] = []; const N = 160;
    for (let i = 0; i <= N; i++) {
      const s = -20 + (i / N) * (ROUTE_LEN + 60);
      const a = routePoint(s, ROAD_SIDE - 3.4, 0.012), b = routePoint(s, ROAD_SIDE + 2.6, 0.012);
      pts.push(...a, ...b); if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }, []);
  const walk = useMemo(() => {
    const pts: number[] = [], idx: number[] = []; const N = 160;
    for (let i = 0; i <= N; i++) {
      const s = -20 + (i / N) * (ROUTE_LEN + 60);
      const a = routePoint(s, VARYA_SIDE - 0.9, 0.02), b = routePoint(s, VARYA_SIDE + 0.9, 0.02);
      pts.push(...a, ...b); if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -60]}><planeGeometry args={[400, 400]} /><meshStandardMaterial map={snow} color="#c4d3e8" roughness={0.92} /></mesh>
      <mesh geometry={road}><meshStandardMaterial color="#1d2430" roughness={0.35} metalness={0.1} /></mesh>
      <mesh geometry={walk}><meshStandardMaterial color="#8e9db3" roughness={0.8} /></mesh>
    </group>
  );
};

/** Petersburg-like courtyard blocks behind the lamps: dark facades, a few warm windows (instanced). */
const Buildings: React.FC = () => {
  const { blocks, wins, dark } = useMemo(() => {
    const blocks: { p: [number, number, number]; s: [number, number, number]; yaw: number; c: string }[] = [];
    const wins: THREE.Matrix4[] = [], dark: THREE.Matrix4[] = [];
    let s = -16; let k = 0;
    while (s < ROUTE_LEN + 40) {
      const w = 16 + random(`bw${k}`) * 14, h = 15 + random(`bh${k}`) * 9, d = 12;
      const p = routePoint(s + w / 2, 11 + d / 2, h / 2); const yaw = routeYaw(s + w / 2) + Math.PI / 2; // box width runs along the street
      blocks.push({ p, s: [w, h, d], yaw, c: ["#26314a", "#2b3650", "#222c42", "#303b55"][k % 4] });
      // windows: 4 floors x n cols on the street-facing side
      const cols = Math.floor(w / 3.2), floors = Math.floor((h - 3) / 3.1);
      for (let f = 0; f < floors; f++) for (let c = 0; c < cols; c++) {
        const ss = s + 1.6 + c * 3.2; const q = routePoint(ss, 11 - 0.06, 2.4 + f * 3.1);
        const m = new THREE.Matrix4().makeRotationY(routeYaw(ss) + Math.PI / 2); m.setPosition(q[0], q[1], q[2]); // window plane lies on the facade
        (random(`wn${k}-${f}-${c}`) < 0.45 ? wins : dark).push(m);
      }
      s += w + 1.5; k++;
    }
    return { blocks, wins, dark };
  }, []);
  const inst = useMemo(() => {
    const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.3, 1.7), new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffb56a").multiplyScalar(0.8), side: THREE.DoubleSide }), wins.length);
    wins.forEach((w, i) => m.setMatrixAt(i, w)); m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; return m;
  }, [wins]);
  const instDark = useMemo(() => {
    const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.3, 1.7), new THREE.MeshStandardMaterial({ color: "#0b1322", metalness: 0.6, roughness: 0.25, side: THREE.DoubleSide }), dark.length);
    dark.forEach((w, i) => m.setMatrixAt(i, w)); m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; return m;
  }, [dark]);
  return (
    <group>
      {blocks.map((b, i) => (
        <mesh key={i} position={b.p} rotation={[0, b.yaw, 0]}><boxGeometry args={b.s} /><meshStandardMaterial color={b.c} roughness={0.95} /></mesh>
      ))}
      <primitive object={inst} />
      <primitive object={instDark} />
    </group>
  );
};

/** One street lamp (Petersburg-style pole + arm over the walk + warm head), glow sprite, light pool on the snow, count ring. */
const Lamp: React.FC<{ s: number; on: number; counted: number }> = ({ s, on, counted }) => {
  const base = routePoint(s, LAMP_SIDE), head = routePoint(s, LAMP_SIDE - 1.1, LAMP_H - 0.25), yaw = routeYaw(s);
  const pool = routePoint(s, LAMP_SIDE - 1.4, 0.03);
  const tex = glowTex();
  // counted pulse: ring grows 0→3.5 m in 0.5 s and fades; head flashes brighter
  const cp = counted >= 0 ? Math.min(1, counted / 15) : -1;
  const flash = counted >= 0 ? Math.exp(-counted / 6) : 0;
  return (
    <group>
      <group position={base} rotation={[0, yaw, 0]}>
        <mesh position={[0, LAMP_H / 2, 0]}><cylinderGeometry args={[0.07, 0.11, LAMP_H, 10]} /><meshStandardMaterial color="#20252c" metalness={0.6} roughness={0.45} /></mesh>
        <mesh position={[-0.55, LAMP_H - 0.05, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.035, 0.035, 1.2, 8]} /><meshStandardMaterial color="#20252c" metalness={0.6} roughness={0.45} /></mesh>
        <mesh position={[-1.1, LAMP_H - 0.2, 0]}><coneGeometry args={[0.32, 0.3, 14, 1, true]} /><meshStandardMaterial color="#2a3038" metalness={0.5} roughness={0.5} side={THREE.DoubleSide} /></mesh>
        <mesh position={[-1.1, LAMP_H - 0.3, 0]}><sphereGeometry args={[0.15, 12, 8]} /><meshBasicMaterial color={new THREE.Color("#fff0d0").multiplyScalar(0.3 + 1.2 * on + flash)} /></mesh>
      </group>
      <sprite position={head} scale={[3.2 + flash * 2, 3.2 + flash * 2, 1]}>
        <spriteMaterial map={tex} color="#ffc070" transparent opacity={0.8 * on + 0.5 * flash} blending={THREE.AdditiveBlending} depthWrite={false} />
      </sprite>
      <mesh position={pool} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4.6, 40]} />
        <meshBasicMaterial map={tex} color="#ff9e45" transparent opacity={0.55 * on} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {cp >= 0 && cp < 1 && (
        <mesh position={routePoint(s, LAMP_SIDE - 1.4, 0.05)} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.6 + cp * 3.6, 0.85 + cp * 3.6, 48]} />
          <meshBasicMaterial color="#D7E012" transparent opacity={(1 - cp) * 0.95} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
};

/** Varya: stylised miniature figure. `phase` drives the walk; `wire` 0..1 dissolves her into a white wireframe ("we invented her"). */
const Varya: React.FC<{ s: number; phase: number; reflector: number; wire: number; turn?: number }> = ({ s, phase, reflector, wire, turn = 0 }) => {
  const p = routePoint(s, VARYA_SIDE), yaw = routeYaw(s) + turn;
  const sw = Math.sin(phase) * 0.5, bob = Math.abs(Math.sin(phase)) * 0.035;
  const solid = 1 - wire;
  const M: React.FC<{ color: string; rough?: number; children: React.ReactNode; pos?: [number, number, number]; rot?: [number, number, number] }> = ({ color, rough = 0.75, children, pos, rot }) => (
    <group position={pos} rotation={rot}>
      <mesh>{children}<meshStandardMaterial color={color} roughness={rough} transparent={solid < 1} opacity={solid} /></mesh>
      {wire > 0 && <mesh>{children}<meshBasicMaterial color="#dfefff" wireframe transparent opacity={wire * 0.85} /></mesh>}
    </group>
  );
  const coat = "#C08A3E", legs = "#1d2a3f", hat = "#E9E2D2", pack = "#2b313b";
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      {/* soft contact shadow */}
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.42, 24]} /><meshBasicMaterial color="#000" transparent opacity={0.35 * solid} depthWrite={false} /></mesh>
      <group position={[0, bob, 0]}>
        {/* legs pivot at hips */}
        <group position={[0.085, 0.72, 0]} rotation={[sw, 0, 0]}><M color={legs} pos={[0, -0.36, 0]}><capsuleGeometry args={[0.07, 0.56, 4, 10]} /></M></group>
        <group position={[-0.085, 0.72, 0]} rotation={[-sw, 0, 0]}><M color={legs} pos={[0, -0.36, 0]}><capsuleGeometry args={[0.07, 0.56, 4, 10]} /></M></group>
        {/* coat (flared) */}
        <M color={coat} pos={[0, 0.98, 0]}><cylinderGeometry args={[0.16, 0.25, 0.7, 18]} /></M>
        <M color={coat} pos={[0, 1.32, 0]}><sphereGeometry args={[0.165, 16, 10]} /></M>
        {/* arms pivot at shoulders, swing opposite to legs */}
        <group position={[0.19, 1.3, 0]} rotation={[-sw * 0.8, 0, -0.05]}><M color={coat} pos={[0, -0.23, 0]}><capsuleGeometry args={[0.055, 0.4, 4, 8]} /></M></group>
        <group position={[-0.19, 1.3, 0]} rotation={[sw * 0.8, 0, 0.05]}><M color={coat} pos={[0, -0.23, 0]}><capsuleGeometry args={[0.055, 0.4, 4, 8]} /></M></group>
        {/* head + scarf + knit hat with pompom */}
        <M color="#d9c6b3" rough={0.6} pos={[0, 1.55, 0]}><sphereGeometry args={[0.135, 20, 14]} /></M>
        <M color="#8E2F3A" pos={[0, 1.42, 0]}><torusGeometry args={[0.11, 0.045, 8, 18]} /></M>
        <M color={hat} rough={0.95} pos={[0, 1.6, 0]}><sphereGeometry args={[0.145, 18, 10, 0, Math.PI * 2, 0, Math.PI / 1.9]} /></M>
        <M color={hat} rough={0.95} pos={[0, 1.77, 0]}><sphereGeometry args={[0.055, 10, 8]} /></M>
        {/* backpack on her back (+z is behind: she faces −z) */}
        <M color={pack} rough={0.6} pos={[0, 1.1, 0.24]}><boxGeometry args={[0.32, 0.38, 0.15]} /></M>
        {/* reflector: retro-reflective square, flares in headlights */}
        <mesh position={[0, 1.08, 0.318]}>
          <planeGeometry args={[0.11, 0.11]} />
          <meshBasicMaterial color={new THREE.Color("#cfe9ff").multiplyScalar(0.35 + 3.2 * reflector)} transparent opacity={solid} />
        </mesh>
        {reflector > 0.05 && (
          <sprite position={[0, 1.08, 0.34]} scale={[0.4 + 1.1 * reflector, 0.4 + 1.1 * reflector, 1]}>
            <spriteMaterial map={glowTex()} color="#e6f4ff" transparent opacity={Math.min(1, reflector) * solid} blending={THREE.AdditiveBlending} depthWrite={false} />
          </sprite>
        )}
      </group>
    </group>
  );
};


/** Mum (taller figurine, dark-teal coat, grey hat) pushing a pram along the route; same matte "model figure" language as Varya. */
const Mum: React.FC<{ s: number; phase: number }> = ({ s, phase }) => {
  const p = routePoint(s, VARYA_SIDE), yaw = routeYaw(s);
  const sw = Math.sin(phase) * 0.42, bob = Math.abs(Math.sin(phase)) * 0.03;
  const coat = "#2E5560", legs = "#1a2233", hat = "#9aa3ad", pram = "#3a2f4a";
  return (
    <group position={p} rotation={[0, yaw, 0]}>
      <mesh position={[0, 0.015, -0.4]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.75, 24]} /><meshBasicMaterial color="#000" transparent opacity={0.35} depthWrite={false} /></mesh>
      <group position={[0, bob, 0]}>
        <group position={[0.1, 0.86, 0]} rotation={[sw, 0, 0]}><mesh position={[0, -0.43, 0]}><capsuleGeometry args={[0.08, 0.68, 4, 10]} /><meshStandardMaterial color={legs} roughness={0.75} /></mesh></group>
        <group position={[-0.1, 0.86, 0]} rotation={[-sw, 0, 0]}><mesh position={[0, -0.43, 0]}><capsuleGeometry args={[0.08, 0.68, 4, 10]} /><meshStandardMaterial color={legs} roughness={0.75} /></mesh></group>
        <mesh position={[0, 1.2, 0]}><cylinderGeometry args={[0.19, 0.3, 0.95, 18]} /><meshStandardMaterial color={coat} roughness={0.75} /></mesh>
        <mesh position={[0, 1.66, 0]}><sphereGeometry args={[0.2, 16, 10]} /><meshStandardMaterial color={coat} roughness={0.75} /></mesh>
        {/* arms forward to the pram handle */}
        <group position={[0.22, 1.62, 0]} rotation={[1.15, 0, 0]}><mesh position={[0, -0.27, 0]}><capsuleGeometry args={[0.06, 0.48, 4, 8]} /><meshStandardMaterial color={coat} roughness={0.75} /></mesh></group>
        <group position={[-0.22, 1.62, 0]} rotation={[1.15, 0, 0]}><mesh position={[0, -0.27, 0]}><capsuleGeometry args={[0.06, 0.48, 4, 8]} /><meshStandardMaterial color={coat} roughness={0.75} /></mesh></group>
        <mesh position={[0, 1.92, 0]}><sphereGeometry args={[0.15, 20, 14]} /><meshStandardMaterial color="#d9c6b3" roughness={0.6} /></mesh>
        <mesh position={[0, 1.98, 0]}><sphereGeometry args={[0.162, 18, 10, 0, Math.PI * 2, 0, Math.PI / 1.9]} /><meshStandardMaterial color={hat} roughness={0.95} /></mesh>
      </group>
      {/* pram ahead of her (−z) */}
      <group position={[0, 0, -0.95]}>
        <mesh position={[0, 0.78, 0.42]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.025, 0.025, 0.5, 8]} /><meshStandardMaterial color="#c9ccd2" metalness={0.7} roughness={0.3} /></mesh>
        <mesh position={[0, 0.62, 0.3]} rotation={[0.5, 0, 0]}><boxGeometry args={[0.04, 0.4, 0.04]} /><meshStandardMaterial color="#c9ccd2" metalness={0.7} roughness={0.3} /></mesh>
        <mesh position={[0, 0.55, -0.05]}><boxGeometry args={[0.48, 0.32, 0.72]} /><meshStandardMaterial color={pram} roughness={0.6} /></mesh>
        <mesh position={[0, 0.7, 0.18]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.26, 0.26, 0.5, 20, 1, false, 0, Math.PI]} /><meshStandardMaterial color={pram} roughness={0.6} side={THREE.DoubleSide} /></mesh>
        {[[-0.22, -0.3], [0.22, -0.3], [-0.22, 0.22], [0.22, 0.22]].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.14, z]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.12, 0.03, 8, 20]} /><meshStandardMaterial color="#15181d" roughness={0.5} /></mesh>
        ))}
      </group>
    </group>
  );
};

/** Car on the road behind Varya: two headlight glows + a real spot light so the snow and her backpack catch the beam. */
const Car: React.FC<{ s: number; on: number }> = ({ s, on }) => {
  const tex = glowTex();
  const a = routePoint(s, ROAD_SIDE - 0.7, 0.7), b = routePoint(s, ROAD_SIDE + 0.7, 0.7), tgt = routePoint(s + 14, ROAD_SIDE + 1.2, 0);
  const body = routePoint(s - 2.2, ROAD_SIDE, 0.75), yaw = routeYaw(s - 2.2);
  const spot = useMemo(() => new THREE.SpotLight("#eef4ff", 0, 40, 0.42, 0.7, 1.6), []);
  spot.position.set((a[0] + b[0]) / 2, 0.8, (a[2] + b[2]) / 2); spot.target.position.set(...tgt); spot.intensity = on * 220;
  spot.updateMatrixWorld(); spot.target.updateMatrixWorld();
  return (
    <group>
      <mesh position={body} rotation={[0, yaw, 0]}><boxGeometry args={[1.8, 1.0, 4.2]} /><meshStandardMaterial color="#0c0f14" metalness={0.5} roughness={0.35} /></mesh>
      {[a, b].map((p, i) => <sprite key={i} position={p} scale={[1.9, 1.9, 1]}><spriteMaterial map={tex} color="#f2f6ff" transparent opacity={on} blending={THREE.AdditiveBlending} depthWrite={false} /></sprite>)}
      <primitive object={spot} />
      <primitive object={spot.target} />
    </group>
  );
};

const Snowfall: React.FC<{ t: number; center: [number, number, number]; n?: number; size?: number }> = ({ t, center, n = 2600, size = 0.07 }) => {
  const base = useMemo(() => Array.from({ length: n }, (_, i) => [random(`fx${i}`) * 50 - 25, random(`fy${i}`) * 18, random(`fz${i}`) * 50 - 25, 0.6 + random(`fv${i}`) * 0.6]), [n]);
  const geo = useMemo(() => new THREE.BufferGeometry(), []);
  const pos = new Float32Array(n * 3);
  base.forEach(([x, y, z, v], i) => {
    const yy = ((y - t * v * 1.1) % 18 + 18) % 18;
    pos[i * 3] = center[0] + x + Math.sin(t * 0.7 + i) * 0.3; pos[i * 3 + 1] = yy; pos[i * 3 + 2] = center[2] + z;
  });
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  return <points geometry={geo}><pointsMaterial map={glowTex()} size={size} color="#e8f0ff" transparent opacity={0.85} depthWrite={false} sizeAttenuation /></points>;
};

export type CarState = { s: number; on: number };
export const DioramaA: React.FC<{
  s: number; cam: Cam; t: number; counted?: number[]; lampsOn?: number[] | number; car?: CarState; wire?: number; reflector?: number;
  snow?: boolean; turn?: number; fog?: number; exposure?: number; children?: React.ReactNode; sky?: string; figure?: "varya" | "mum" | "none"; inner?: React.ReactNode;
}> = ({ s, cam, t, counted = [], lampsOn = 1, car, wire = 0, reflector = 0, snow = true, turn = 0, fog = 0.018, exposure = 1.05, children, sky, figure = "varya", inner }) => {
  const phase = (s / 1.05) * Math.PI;
  const vp = routePoint(s, VARYA_SIDE);
  // the two lamps nearest Varya get real point lights (the rest use pools + glows: cheap on CPU rendering)
  const near = LAMP_S.map((ls, i) => [Math.abs(ls - s), i]).sort((a, b) => a[0] - b[0]).slice(0, 2).map((x) => x[1]);
  const onOf = (i: number) => (typeof lampsOn === "number" ? lampsOn : lampsOn[i] ?? 1);
  return (
    <AbsoluteFill style={{ background: sky ?? "linear-gradient(180deg, #050d1c 0%, #0a1c36 55%, #163259 100%)" }}>
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }}>
        <GLSetup exposure={exposure} />
        <fogExp2 attach="fog" args={["#0c1f3a", fog]} />
        <CameraRig pos={cam.pos} target={cam.target} fov={cam.fov ?? 35} roll={cam.roll} near={0.05} far={600} />
        <hemisphereLight args={["#4a6fa8", "#0b1424", 0.85]} />
        <directionalLight position={[-30, 40, 20]} intensity={0.25} color="#9db8e8" />
        <directionalLight position={[20, 18, -60]} intensity={0.9} color="#7fa6e6" />
        {near.map((i) => <pointLight key={i} position={routePoint(LAMP_S[i], LAMP_SIDE - 1.1, LAMP_H - 0.5)} intensity={60 * onOf(i)} distance={16} decay={1.7} color="#ffb46a" />)}
        <Ground />
        <Buildings />
        {LAMP_S.map((ls, i) => <Lamp key={i} s={ls} on={onOf(i)} counted={counted[i] ?? -1} />)}
        {figure === "varya" && <Varya s={s} phase={phase} reflector={reflector} wire={wire} turn={turn} />}
        {figure === "mum" && <Mum s={s} phase={phase * 0.85} />}
        {inner}
        {car && <Car s={car.s} on={car.on} />}
        {snow && <Snowfall t={t} center={vp} />}
      </ThreeCanvas>
      {children}
    </AbsoluteFill>
  );
};
