import { useMemo } from "react";
import * as THREE from "three";
import { CameraRig, Cam, project } from "../three/CameraRig";
import { GLSetup } from "../three/env";
import { Earth, Stars, Tether, Satellite, Cabin, Counterweight, OrbitRing, Debris, SpaceLights, WORLD_TILT, GEO } from "./space";

/**
 * One frame-driven space-elevator world (Earth radius 1, tether along +X of the equatorial plane, everything tilted by WORLD_TILT).
 * The `spin` group holds Earth + everything attached to it, so the satellite visibly "hangs over one point" while Earth turns.
 */
export type TetherSpec = { r0: number; r1: number; color?: string; opacity?: number; dashed?: boolean; glow?: number; rad?: number; bend?: number; vib?: { amp: number; phase: number; k: number } };
export type SpaceState = {
  cam: Cam; spin?: number; tethers?: TetherSpec[]; sat?: { r: number; scale?: number; angle?: number } | null; cabin?: number | null; cabinScale?: number;
  cw?: { r: number; scale?: number } | null; ring?: number; equator?: number; pulse?: number; debris?: { p: [number, number, number]; seed: number; scale?: number; rot?: number }[];
  stars?: number; extra?: React.ReactNode; tower?: { h: number; base?: number } | null; exposure?: number;
};

/** World-space position of a point at radius r along the tether (after spin about Y, then the tilt). */
export const tetherPoint = (r: number, spin = 0, off: [number, number, number] = [0, 0, 0]): [number, number, number] => {
  const x = r * Math.cos(spin) + off[0], z = -r * Math.sin(spin) + off[2], y = off[1];
  const c = Math.cos(WORLD_TILT), s = Math.sin(WORLD_TILT);
  return [x * c - y * s, x * s + y * c, z];
};
export const proj = (p: [number, number, number], cam: Cam) => project(p, cam, 1920, 1080, 0.01, 2000);

/** Vibrating / bent tether built as a tube along X (for hits and snaps). */
const WobblyTether: React.FC<{ t: TetherSpec }> = ({ t }) => {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = []; const N = 80;
    for (let i = 0; i <= N; i++) {
      const u = i / N, x = t.r0 + (t.r1 - t.r0) * u;
      let y = (t.bend ?? 0) * Math.sin(Math.PI * u) * (t.r1 - t.r0) * 0.15;
      if (t.vib) y += t.vib.amp * Math.sin(t.vib.k * (x - t.r0)) * Math.sin(t.vib.phase);
      pts.push(new THREE.Vector3(x, y, 0));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, t.rad ?? 0.012, 8, false);
  }, [t.r0, t.r1, t.bend, t.vib?.amp, t.vib?.phase, t.vib?.k, t.rad]);
  const col = t.color ?? "#e9eef4";
  return (
    <group>
      <mesh geometry={geo}><meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.35} roughness={0.45} metalness={0.4} transparent={(t.opacity ?? 1) < 1} opacity={t.opacity ?? 1} /></mesh>
    </group>
  );
};

export const SpaceWorld: React.FC<SpaceState> = ({
  cam, spin = 0, tethers = [], sat, cabin, cabinScale = 1, cw, ring = 0, equator = 0, pulse = 0, debris = [], stars = 0.85, extra, tower, exposure = 1,
}) => {
  const eqLine = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 256; i++) { const a = (i / 256) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * 1.004, 0, Math.sin(a) * 1.004)); }
    return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: "#D7E012", transparent: true }));
  }, []);
  (eqLine.material as THREE.LineBasicMaterial).opacity = equator;
  const towerTex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 64; c.height = 512; const g = c.getContext("2d")!;
    g.fillStyle = "#d9dfe5"; g.fillRect(0, 0, 64, 512); g.strokeStyle = "#7d8792"; g.lineWidth = 2;
    for (let y = 0; y < 512; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(64, y + 16); g.moveTo(64, y); g.lineTo(0, y + 16); g.stroke(); g.fillStyle = "#8f99a3"; g.fillRect(0, y, 64, 2); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 40); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0));
  return (
    <>
      <CameraRig {...cam} near={0.01} far={2000} />
      <GLSetup exposure={exposure} />
      <SpaceLights />
      {stars > 0 && <Stars opacity={stars} />}
      <group rotation={[0, 0, WORLD_TILT]}>
        {ring > 0 && <OrbitRing r={GEO} opacity={0.55 * ring} />}
        <group rotation={[0, spin, 0]}>
          <Earth />
          {equator > 0 && <primitive object={eqLine} />}
          {pulse > 0 && (
            <group position={[1.005, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
              {[0, 0.5].map((o) => {
                const ph = (pulse + o) % 1;
                return <mesh key={o} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.03 + ph * 0.16, 0.045 + ph * 0.16, 48]} /><meshBasicMaterial color="#D7E012" transparent opacity={(1 - ph) * 0.9} side={THREE.DoubleSide} depthWrite={false} /></mesh>;
              })}
              <mesh><sphereGeometry args={[0.022, 16, 12]} /><meshBasicMaterial color="#D7E012" /></mesh>
            </group>
          )}
          {tower && tower.h > 0.001 && (
            <mesh position={[1 + tower.h / 2, 0, 0]} quaternion={q}>
              <cylinderGeometry args={[0.012, tower.base ?? 0.09, tower.h, 4, 1]} />
              <meshStandardMaterial map={towerTex} roughness={0.6} metalness={0.3} />
            </mesh>
          )}
          {tethers.map((t, i) => (t.vib || t.bend) ? <WobblyTether key={i} t={t} /> : (
            <Tether key={i} from={[t.r0, 0, 0]} to={[t.r1, 0, 0]} color={t.color} opacity={t.opacity} dashed={t.dashed} glow={t.glow ?? 0.6} r={t.rad ?? 0.012} />
          ))}
          {sat && <Satellite position={[sat.r, 0, 0]} scale={sat.scale ?? 1} rotation={[0, 0, Math.PI / 2 + (sat.angle ?? 0)]} />}
          {cabin != null && <Cabin position={[cabin, 0, 0]} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0))} scale={cabinScale} />}
          {cw && <Counterweight position={[cw.r, 0, 0]} scale={cw.scale ?? 1} />}
          {debris.map((d, i) => <Debris key={i} position={d.p} seed={d.seed} scale={d.scale} rot={d.rot} />)}
          {extra}
        </group>
      </group>
    </>
  );
};
