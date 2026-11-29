import { useMemo } from "react";
import * as THREE from "three";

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
};

const RS = 0.66; // strand centre radius
const SR = 0.33; // strand radius
const WR = 0.112; // wire radius
const WO = 0.218; // outer wire offset inside strand

function wirePoint(strand: number, wire: number, y: number, lay: number, out = new THREE.Vector3()) {
  // strand centre
  const phiS = (strand / 6) * Math.PI * 2 + (y / lay) * Math.PI * 2;
  const cx = strand < 6 ? Math.cos(phiS) * RS : 0;
  const cz = strand < 6 ? Math.sin(phiS) * RS : 0;
  if (wire === 6) return out.set(cx, y, cz);
  // wires twist the opposite way (regular lay), 2 turns per strand period
  const psi = (wire / 6) * Math.PI * 2 - (y / lay) * Math.PI * 2 * 2.0 + (strand < 6 ? phiS : 0);
  return out.set(cx + Math.cos(psi) * WO, y, cz + Math.sin(psi) * WO);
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
      const f = Math.pow(Math.max(0, (k - 0.55) / 0.45), 2) * this.splay.amount;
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
      color, metalness: 1, roughness, anisotropy: 0.35, anisotropyRotation: Math.PI / 2,
      clearcoat: 0.15, clearcoatRoughness: 0.4,
    });
    return m;
  }, [color, roughness]);

export const SteelRope: React.FC<RopeProps> = ({
  periods = 6, lay = 10, color, roughness, tubular = 120, radial = 10, y0 = 0, broken = [], emissive, emissiveIntensity = 0,
}) => {
  const mat = useRopeMaterial(color, roughness);
  if (emissive) { mat.emissive = new THREE.Color(emissive); mat.emissiveIntensity = emissiveIntensity; }
  // geometry of one period (all 49 wires merged per strand to keep draw calls low)
  const period = useMemo(() => {
    const geos: THREE.BufferGeometry[] = [];
    for (let s = 0; s < 7; s++) for (let w = 0; w < 7; w++) {
      geos.push(new THREE.TubeGeometry(new WireCurve(s, w, 0, lay, lay), tubular, WR, radial, false));
    }
    return geos;
  }, [lay, tubular, radial]);
  const brokenSet = new Set(broken.map((b) => `${b.strand}:${b.wire}`));
  const brokenGeos = useMemo(() => broken.flatMap((b) => {
    const gap = 0.18;
    return [
      new THREE.TubeGeometry(new WireCurve(b.strand, b.wire, y0, b.at - gap, lay, { end: "top", amount: b.open }), 160, WR, radial, false),
      new THREE.TubeGeometry(new WireCurve(b.strand, b.wire, b.at + gap, y0 + periods * lay, lay, { end: "bottom", amount: b.open }), 160, WR, radial, false),
    ];
  }), [JSON.stringify(broken), lay, periods, y0, radial]);

  const instances = useMemo(() => Array.from({ length: periods }, (_, i) => y0 + i * lay), [periods, lay, y0]);
  return (
    <group>
      {instances.map((y) => (
        <group key={y} position={[0, y, 0]}>
          {period.map((g, k) => {
            const s = Math.floor(k / 7), w = k % 7;
            if (brokenSet.has(`${s}:${w}`)) return null;
            return <mesh key={k} geometry={g} material={mat} castShadow receiveShadow />;
          })}
        </group>
      ))}
      {brokenGeos.map((g, k) => <mesh key={`b${k}`} geometry={g} material={mat} castShadow />)}
    </group>
  );
};
