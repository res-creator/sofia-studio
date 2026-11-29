import { useMemo } from "react";
import * as THREE from "three";
import { useFacadeTexture, satinMaterial, useTowerGeometry, TowerOpts } from "../three/TowerModel";
import { C } from "../theme";

/**
 * Agent-C 3D pieces (chapters 3–4). All matte-satin (lib satinMaterial), window-grid facades (lib useFacadeTexture).
 *  - PencilTower: plain square "pencil" tower for the resonance diagrams; sways about its base (`sway` radians).
 *  - BurjSpiral: Burj model whose tiers light up lime one after another (spiral setbacks beat, 3.10).
 *  - DamperSection: cut-away top of a tower with the 660 t tuned-mass-damper ball on cables (3.21, 3.29, 3.32).
 *  - CoffeeCup: tiny satin cup with a flat coffee surface (stays level = comfort).
 */

export const PencilTower: React.FC<{ h?: number; w?: number; sway?: number; position?: [number, number, number]; rotationY?: number; opacity?: number; color?: string }> = ({
  h = 6, w = 0.7, sway = 0, position = [0, 0, 0], rotationY = 0.6, opacity = 1, color,
}) => {
  const tex = useFacadeTexture(Math.round(h * 20), color);
  const mats = useMemo(() => {
    const side = satinMaterial({ map: tex.map, rough: tex.rough, opacity });
    const cap = satinMaterial({ color: "#dfe4ea", opacity });
    return [side, side, cap, cap, side, side];
  }, [tex, opacity]);
  const geo = useMemo(() => {
    const g = new THREE.BoxGeometry(w, h, w, 1, 24, 1); g.translate(0, h / 2, 0);
    // bend instead of a rigid tilt: lateral offset grows with (y/h)^2 — set per frame via morph below
    const uv = g.getAttribute("uv"), pos = g.getAttribute("position");
    for (let i = 0; i < pos.count; i++) uv.setY(i, pos.getY(i) / h * (h * 20 / 8));
    tex.map.repeat.set(1, 1); tex.rough.repeat.set(1, 1);
    return g;
  }, [h, w, tex]);
  // cantilever bending: x offset = sway * h * (y/h)^2 ; apply to a cloned position buffer each render
  const bent = useMemo(() => geo.clone(), [geo]);
  const src = geo.getAttribute("position"), dst = bent.getAttribute("position");
  for (let i = 0; i < src.count; i++) { const y = src.getY(i); dst.setX(i, src.getX(i) + sway * h * Math.pow(y / h, 2)); }
  dst.needsUpdate = true; bent.computeVertexNormals();
  return <group position={position} rotation={[0, rotationY, 0]}><mesh geometry={bent} material={mats} /></group>;
};

/** Burj with lit tiers: tiers whose index is within `lit` window glow lime (emissive), others normal satin. */
export const BurjSpiral: React.FC<TowerOpts & { lit: number; width?: number; rotationY?: number; position?: [number, number, number]; trail?: number }> = ({
  lit, rotationY = 0, position = [0, 0, 0], trail = 2.5, ...o
}) => {
  const { parts, H } = useTowerGeometry(o);
  const tex = useFacadeTexture(Math.round(H * 20));
  const mats = useMemo(() => [satinMaterial({ color: "#dfe4ea" }), satinMaterial({ map: tex.map, rough: tex.rough })], [tex]);
  const glow = useMemo(() => Array.from({ length: 8 }, (_, k) => {
    const m = satinMaterial({ map: tex.map, rough: tex.rough });
    m.emissive = new THREE.Color(C.lime); m.emissiveIntensity = 0.9 * (1 - k / 8); m.color = new THREE.Color("#f4f8c8");
    return m;
  }), [tex]);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {parts.map((p, i) => {
        const d = lit - i; // tiers below the "head" keep a fading glow
        const k = d >= 0 && d < trail ? Math.min(7, Math.floor((d / trail) * 8)) : -1;
        return <mesh key={i} geometry={p.g} material={k >= 0 ? [glow[k], glow[k]] : mats} />;
      })}
    </group>
  );
};

const gold = () => new THREE.MeshPhysicalMaterial({ color: "#c9a443", metalness: 0.75, roughness: 0.38, clearcoat: 0.2, clearcoatRoughness: 0.6, envMapIntensity: 1.2 });

/** Square frustum (Taipei 101 "pagoda" module: wider at the top), open-ended, facade UVs. */
function moduleGeo(w0: number, w1: number, h: number) {
  const g = new THREE.CylinderGeometry(w1 / Math.SQRT2, w0 / Math.SQRT2, h, 4, 8, true, Math.PI / 4);
  g.translate(0, h / 2, 0);
  return g;
}

/**
 * Cut-away of Taipei 101's upper modules with the 660 t tuned-mass damper: three flared "pagoda" modules stacked; the middle
 * one is cut open towards the camera (+z) and shows the gold ball hanging on 8 near-vertical cables through three floors.
 * `tilt` = tower lean (rad, about a pivot far below), `ball` = pendulum angle of the ball relative to the tower (rad).
 * `wall` 0..1: the front facade of the middle module, sliding to +x (0 = closed, 1 = fully open; ≥1 = no wall).
 */
export const DamperSection: React.FC<{ tilt?: number; ball?: number; wall?: number; ballGlow?: number; position?: [number, number, number] }> = ({
  tilt = 0, ball = 0, wall = 1, ballGlow = 0, position = [0, 0, 0],
}) => {
  const tex = useFacadeTexture(40);
  const H = 5.6, W0 = 4.2, W1 = 5.0;
  const geo = useMemo(() => moduleGeo(W0, W1, H), []);
  const shellCut = useMemo(() => { const m = satinMaterial({ map: tex.map, rough: tex.rough, clipX: 0.0 }); return m; }, [tex]);
  const shell = useMemo(() => { const m = satinMaterial({ map: tex.map, rough: tex.rough }); m.side = THREE.DoubleSide; return m; }, [tex]);
  const inner = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#22313f", roughness: 0.85, metalness: 0.05, side: THREE.BackSide, clippingPlanes: [new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)] }), []);
  const slabM = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#c7cfd8", roughness: 0.75, metalness: 0.05, sheen: 0.2, clippingPlanes: [new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.02)] }), []);
  const goldM = useMemo(gold, []);
  goldM.emissive = new THREE.Color("#ffd75a"); goldM.emissiveIntensity = ballGlow * 0.35;
  const cableM = useMemo(() => new THREE.MeshStandardMaterial({ color: "#b89a52", metalness: 0.6, roughness: 0.45 }), []);
  const pivotY = -60;
  const R = 1.25, hangY = H - 0.2, L = 3.1;
  const bx = Math.sin(ball) * L, by = hangY - Math.cos(ball) * L;
  const cables = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
    const a = Math.floor(k / 2) * (Math.PI / 2) + Math.PI / 4 + (k % 2 ? 0.16 : -0.16);
    const top = new THREE.Vector3(Math.cos(a) * R * 0.95, hangY, Math.sin(a) * R * 0.95);
    const bot = new THREE.Vector3(bx + Math.cos(a) * R * 0.78, by + R * 0.55, Math.sin(a) * R * 0.78);
    const mid = top.clone().add(bot).multiplyScalar(0.5); const len = top.distanceTo(bot);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), bot.clone().sub(top).normalize());
    return { mid, len, q };
  });
  const slab = (y: number) => { const w = W0 + (W1 - W0) * (y / H); return <mesh position={[0, y, 0]} material={slabM}><boxGeometry args={[w * 0.99, 0.14, w * 0.99]} /></mesh>; };
  return (
    <group position={position}>
      <group position={[0, pivotY, 0]} rotation={[0, 0, -tilt]}>
        <group position={[0, -pivotY, 0]}>
          {/* module below and above (complete), the middle one cut open */}
          <mesh geometry={geo} material={shell} position={[0, -H, 0]} />
          <mesh geometry={geo} material={shell} position={[0, H, 0]} />
          <mesh geometry={geo} material={shellCut} />
          <mesh geometry={geo} material={inner} scale={[0.985, 1, 0.985]} />
          {slab(0.0)}{slab(H - 0.05)}
          <group position={[bx, by, 0]}>
            <mesh material={goldM}><sphereGeometry args={[R, 64, 48]} /></mesh>
            {Array.from({ length: 13 }, (_, k) => { const yy = -R + 0.12 + k * (2 * R - 0.24) / 12; const rr = Math.sqrt(Math.max(0, R * R - yy * yy)); return (
              <mesh key={k} position={[0, yy, 0]} rotation={[Math.PI / 2, 0, 0]} material={goldM}><torusGeometry args={[rr * 1.005, 0.02, 8, 64]} /></mesh>
            ); })}
          </group>
          {cables.map((c, k) => (
            <mesh key={k} position={c.mid} quaternion={c.q} material={cableM}><cylinderGeometry args={[0.04, 0.04, c.len, 8]} /></mesh>
          ))}
          {wall < 1 && <mesh geometry={geo} material={shell} position={[(W1 + 0.4) * wall, 0, 0]} />}
        </group>
      </group>
    </group>
  );
};

export const CoffeeCup: React.FC<{ position?: [number, number, number]; scale?: number; tilt?: number }> = ({ position = [0, 0, 0], scale = 1, tilt = 0 }) => {
  const m = useMemo(() => satinMaterial({ color: "#f2f3f5" }), []);
  const cof = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3b2416", roughness: 0.25, metalness: 0.0 }), []);
  return (
    <group position={position} scale={scale} rotation={[0, 0, tilt]}>
      <mesh material={m} position={[0, 0.3, 0]}><cylinderGeometry args={[0.32, 0.25, 0.6, 32, 1, true]} /></mesh>
      <mesh material={m} position={[0, 0.0, 0]}><cylinderGeometry args={[0.25, 0.25, 0.02, 32]} /></mesh>
      <mesh material={m} position={[0.36, 0.32, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.12, 0.035, 10, 24]} /></mesh>
      {/* coffee surface stays horizontal in world: counter-rotate */}
      <mesh material={cof} position={[0, 0.52, 0]} rotation={[0, 0, -tilt]}><cylinderGeometry args={[0.3, 0.3, 0.01, 32]} /></mesh>
      <mesh material={m} position={[0, -0.02, 0]}><cylinderGeometry args={[0.5, 0.46, 0.04, 40]} /></mesh>
    </group>
  );
};
