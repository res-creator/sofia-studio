import { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/**
 * Procedural 6x7 steel wire rope (6 outer strands + core strand, 7 wires each), regular lay.
 * One lay period is built as geometry and instanced along the rope -> cheap even for "endless" ropes.
 * Rope axis = +Y, radius 1 (scale the group for other sizes). Period = `lay` units.
 */
export type RopeProps = {
  periods?: number; // how many lay periods (rope length = periods*lay)
  lay?: number;
  color?: string;
  roughness?: number;
  tubular?: number; // segments per wire per period
  radial?: number;
  y0?: number; // start of rope (bottom)
  broken?: { strand: number; wire: number; at: number; open: number }[]; // wires cut at y=at, ends splayed by open (0..1)
  emissive?: string;
  emissiveIntensity?: number;
  castShadow?: boolean;
};

const RS = 0.66; // strand centre radius
const SR = 0.33; // strand radius
const WR = 0.066; // wire radius (6x19: 1 + 6 + 12 wires per strand)
export const WIRES = 19;
const wireLayer = (w: number) => (w === 0 ? { r: 0, n: 1, i: 0 } : w <= 6 ? { r: 2 * WR, n: 6, i: w - 1 } : { r: 3.95 * WR, n: 12, i: w - 7 });

function wirePoint(strand: number, wire: number, y: number, lay: number, out = new THREE.Vector3()) {
  // strand centre
  const phiS = (strand / 6) * Math.PI * 2 + (y / lay) * Math.PI * 2;
  const cx = strand < 6 ? Math.cos(phiS) * RS : 0;
  const cz = strand < 6 ? Math.sin(phiS) * RS : 0;
  const L = wireLayer(wire);
  if (L.r === 0) return out.set(cx, y, cz);
  // regular lay: wires twist against the strand; net slow rotation keeps crown wires near-parallel to the axis
  const psi = (L.i / L.n) * Math.PI * 2 + (L.n === 12 ? Math.PI / 12 : 0) - (y / lay) * Math.PI * 2 * 2.0;
  return out.set(cx + Math.cos(psi) * L.r, y, cz + Math.sin(psi) * L.r);
}

class WireCurve extends THREE.Curve<THREE.Vector3> {
  constructor(private s: number, private w: number, private ya: number, private yb: number, private lay: number,
    private splay?: { end: "top" | "bottom"; amount: number }) { super(); }
  getPoint(t: number, out = new THREE.Vector3()) {
    const y = this.ya + (this.yb - this.ya) * t;
    wirePoint(this.s, this.w, y, this.lay, out);
    if (this.splay && this.splay.amount > 0) {
      // broken end curls outward from the rope axis
      const k = this.splay.end === "top" ? 1 - t : t; // 1 at the broken end
      const f = Math.pow(Math.max(0, (k - 0.6) / 0.4), 2) * this.splay.amount * 2.0;
      const r = Math.hypot(out.x, out.z) || 1;
      out.x += (out.x / r) * f * 1.1;
      out.z += (out.z / r) * f * 1.1;
      out.y += (this.splay.end === "top" ? 1 : -1) * f * 0.35;
    }
    return out;
  }
}

export const useRopeMaterial = (color = "#c3c9d0", roughness = 0.27) =>
  useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      color, metalness: 1, roughness, anisotropy: 0.3, anisotropyRotation: Math.PI / 2,
      clearcoat: 0.15, clearcoatRoughness: 0.4,
    });
    return m;
  }, [color, roughness]);

/**
 * Low-detail rope for distant sections: 7 strand tubes per period (no individual wires) — ~60x fewer vertices.
 * Same lay geometry, so it continues the detailed rope seamlessly when placed below it.
 */
export const SteelRopeLite: React.FC<{ periods: number; lay?: number; y0?: number; color?: string; roughness?: number }> = ({
  periods, lay = 10, y0 = 0, color, roughness,
}) => {
  const mat = useRopeMaterial(color, roughness);
  const geo = useMemo(() => {
    class StrandCurve extends THREE.Curve<THREE.Vector3> {
      constructor(private s: number) { super(); }
      getPoint(t: number, out = new THREE.Vector3()) { return wirePoint(this.s, 0, t * lay, lay, out); }
    }
    return mergeGeometries(Array.from({ length: 7 }, (_, s) => new THREE.TubeGeometry(new StrandCurve(s), 40, SR * 0.98, 8, false)), false);
  }, [lay]);
  const inst = useMemo(() => {
    const m = new THREE.InstancedMesh(geo, mat, periods);
    const t = new THREE.Matrix4();
    for (let i = 0; i < periods; i++) { t.makeTranslation(0, y0 + i * lay, 0); m.setMatrixAt(i, t); }
    m.frustumCulled = false;
    return m;
  }, [geo, mat, periods, y0, lay]);
  return <primitive object={inst} />;
};

export const SteelRope: React.FC<RopeProps> = ({
  periods = 6, lay = 10, color, roughness, tubular = 120, radial = 10, y0 = 0, broken = [], emissive, emissiveIntensity = 0, castShadow = false,
}) => {
  const mat = useRopeMaterial(color, roughness);
  if (emissive) { mat.emissive = new THREE.Color(emissive); mat.emissiveIntensity = emissiveIntensity; }
  // geometry of one period (all 49 wires merged per strand to keep draw calls low)
  const period = useMemo(() => {
    const geos: THREE.BufferGeometry[] = [];
    for (let s = 0; s < 7; s++) for (let w = 0; w < WIRES; w++) {
      geos.push(new THREE.TubeGeometry(new WireCurve(s, w, 0, lay, lay), tubular, WR, radial, false));
    }
    return geos;
  }, [lay, tubular, radial]);
  const brokenSet = new Set(broken.map((b) => `${b.strand}:${b.wire}`));
  // all intact wires of one period merged into ONE geometry -> one InstancedMesh draw call for the whole rope
  const merged = useMemo(() => {
    const keep = period.filter((_, k) => !brokenSet.has(`${Math.floor(k / WIRES)}:${k % WIRES}`));
    return mergeGeometries(keep, false);
  }, [period, JSON.stringify(broken)]);
  const brokenGeos = useMemo(() => broken.flatMap((b) => {
    const gap = 0.12 + 0.25 * b.open;
    return [
      new THREE.TubeGeometry(new WireCurve(b.strand, b.wire, y0, b.at - gap, lay, { end: "top", amount: b.open }), 200, WR, radial, false),
      new THREE.TubeGeometry(new WireCurve(b.strand, b.wire, b.at + gap, y0 + periods * lay, lay, { end: "bottom", amount: b.open }), 200, WR, radial, false),
    ];
  }), [JSON.stringify(broken), lay, periods, y0, radial]);
  const inst = useMemo(() => {
    const m = new THREE.InstancedMesh(merged, mat, periods);
    const t = new THREE.Matrix4();
    for (let i = 0; i < periods; i++) { t.makeTranslation(0, y0 + i * lay, 0); m.setMatrixAt(i, t); }
    m.castShadow = castShadow; m.receiveShadow = castShadow; m.frustumCulled = false;
    return m;
  }, [merged, mat, periods, y0, lay, castShadow]);
  return (
    <group>
      <primitive object={inst} />
      {brokenGeos.map((g, k) => <mesh key={`b${k}`} geometry={g} material={mat} castShadow />)}
    </group>
  );
};

/**
 * Cut face of the rope at height `y` (rope axis +Y, radius 1 like SteelRope): one bright disc per wire (fresh-cut steel)
 * over a dark backing disc, so an end-on view shows the 7 strands × 19 wires (Г1 «срез показывает пряди и проволоки»).
 * `flip` = face pointing down (bottom end).
 */
export const RopeEndCaps: React.FC<{ y: number; lay?: number; flip?: boolean; color?: string; glow?: string; glowIntensity?: number }> = ({ y, lay = 10, flip = false, color = "#e3e7eb", glow, glowIntensity = 0 }) => {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color, metalness: 0.9, roughness: 0.22, emissive: glow ? new THREE.Color(glow) : new THREE.Color(0), emissiveIntensity: glowIntensity }), [color, glow, glowIntensity]);
  const inst = useMemo(() => {
    const g = new THREE.CircleGeometry(WR * 0.97, 14);
    g.rotateX(flip ? Math.PI / 2 : -Math.PI / 2);
    const m = new THREE.InstancedMesh(g, mat, 7 * WIRES);
    const v = new THREE.Vector3(), t = new THREE.Matrix4();
    let k = 0;
    for (let s = 0; s < 7; s++) for (let w = 0; w < WIRES; w++) { wirePoint(s, w, y, lay, v); t.makeTranslation(v.x, y + (flip ? -0.004 : 0.004), v.z); m.setMatrixAt(k++, t); }
    m.frustumCulled = false;
    return m;
  }, [y, lay, flip, mat]);
  return (
    <group>
      <mesh position={[0, y, 0]} rotation={[flip ? Math.PI / 2 : -Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.0, 48]} /><meshStandardMaterial color="#14171b" roughness={0.8} />
      </mesh>
      <primitive object={inst} />
    </group>
  );
};
