import { useMemo } from "react";
import * as THREE from "three";

/**
 * Burj-Khalifa-like supertall: Y-shaped plan (three wings around a hexagonal core) with spiralling setbacks,
 * tiers get shorter towards the top, then a long tapering spire. Height = `height` units (828 m ↔ height).
 * Built from ExtrudeGeometry tiers (shape in XZ, extruded up). Facade floor lines come from a stripe texture.
 */
export type TowerOpts = { height?: number; wing?: number; width?: number; tiers?: number; spireFrac?: number };

export function yShape(l: [number, number, number], w: number) {
  const s = new THREE.Shape();
  const ang = [Math.PI / 2, Math.PI / 2 + (2 * Math.PI) / 3, Math.PI / 2 + (4 * Math.PI) / 3];
  const rv = w / 2 / Math.sin(Math.PI / 3); // concave corner radius between wings
  for (let k = 0; k < 3; k++) {
    const a = ang[k], d = new THREE.Vector2(Math.cos(a), Math.sin(a)), n = new THREE.Vector2(-d.y, d.x);
    const vPrev = new THREE.Vector2(Math.cos(a - Math.PI / 3), Math.sin(a - Math.PI / 3)).multiplyScalar(rv);
    const L = Math.max(l[k], rv + 0.01);
    const p1 = d.clone().multiplyScalar(L).addScaledVector(n, -w / 2);
    if (k === 0) s.moveTo(vPrev.x, vPrev.y); else s.lineTo(vPrev.x, vPrev.y);
    s.lineTo(p1.x, p1.y);
    // rounded wing tip
    const c = d.clone().multiplyScalar(L);
    s.absarc(c.x, c.y, w / 2, a - Math.PI / 2, a + Math.PI / 2, false);
  }
  s.closePath();
  return s;
}

export function towerTiers(o: TowerOpts = {}) {
  const H = o.height ?? 8.28, W = o.width ?? 0.36, L0 = o.wing ?? 0.92, N = o.tiers ?? 27, sf = o.spireFrac ?? 0.22;
  const body = H * (1 - sf);
  const tiers: { y: number; h: number; l: [number, number, number] }[] = [];
  let y = 0;
  for (let i = 0; i < N; i++) {
    const h = (body / N) * (1.35 - 0.7 * (i / N)); // lower tiers taller
    const lk = [0, 1, 2].map((k) => {
      const steps = Math.floor((i + (2 - k)) / 3); // each wing steps back every 3rd tier, staggered → spiral
      const fr = Math.min(1, steps / (N / 3 - 1));
      return L0 * Math.max(0.05, 1 - Math.pow(fr, 0.85));
    }) as [number, number, number];
    tiers.push({ y, h, l: lk });
    y += h;
  }
  const scale = body / y; // normalise to exact body height
  tiers.forEach((t) => { t.y *= scale; t.h *= scale; });
  return { tiers, body, H, W };
}

export const useFacadeTexture = (floors = 160, color = "#e9eef3", line = "#c3ccd5") => useMemo(() => {
  const c = document.createElement("canvas"); c.width = 64; c.height = 1024;
  const g = c.getContext("2d")!;
  g.fillStyle = color; g.fillRect(0, 0, 64, 1024);
  const step = 1024 / 32;
  for (let i = 0; i < 32; i++) { g.fillStyle = line; g.fillRect(0, i * step, 64, step * 0.16); }
  g.fillStyle = "rgba(150,160,172,.25)"; for (let x = 0; x < 64; x += 8) g.fillRect(x, 0, 1, 1024);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1, floors / 32); t.anisotropy = 8;
  return t;
}, [floors, color, line]);

/** Geometries for the whole tower (tiers + spire), y from 0 to H. `cutY` truncates (for "growing" shots). */
export function useTowerGeometry(o: TowerOpts = {}) {
  return useMemo(() => {
    const { tiers, body, H, W } = towerTiers(o);
    const geos: { g: THREE.BufferGeometry; y0: number; y1: number }[] = tiers.map((t) => {
      const g = new THREE.ExtrudeGeometry(yShape(t.l, W), { depth: t.h, bevelEnabled: false, curveSegments: 10 });
      g.rotateX(-Math.PI / 2); g.translate(0, t.y, 0);
      // UV: v along height in world units so floor lines are continuous
      const pos = g.getAttribute("position"), uv = g.getAttribute("uv");
      for (let i = 0; i < pos.count; i++) uv.setY(i, pos.getY(i) / H);
      return { g, y0: t.y, y1: t.y + t.h };
    });
    // spire: stacked tapering cylinders
    const sp = H - body; const segs = 6;
    for (let i = 0; i < segs; i++) {
      const r0 = 0.1 * (1 - i / segs) + 0.01, r1 = 0.1 * (1 - (i + 1) / segs) + 0.006;
      const h = sp / segs;
      const g = new THREE.CylinderGeometry(r1, r0, h, 12); g.translate(0, body + h * (i + 0.5), 0);
      geos.push({ g, y0: body + h * i, y1: body + h * (i + 1) });
    }
    return { parts: geos, H, body };
  }, [JSON.stringify(o)]);
}

/** Solid / translucent tower. `reveal` 0..1 shows tiers from the bottom (growing), `ghost` makes it dashed-outline only. */
export const TowerModel: React.FC<TowerOpts & {
  reveal?: number; opacity?: number; color?: string; position?: [number, number, number]; rotationY?: number; clipX?: number;
  castShadow?: boolean; edges?: boolean; slabs?: boolean;
}> = ({ reveal = 1, opacity = 1, color = "#eef1f4", position = [0, 0, 0], rotationY = 0, clipX, castShadow = false, edges = false, slabs = false, ...o }) => {
  const { parts, H } = useTowerGeometry(o);
  const tex = useFacadeTexture(160, color);
  const mat = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({ map: tex, color: "#ffffff", roughness: 0.3, metalness: 0.3, envMapIntensity: 1.6, transparent: opacity < 1, opacity, depthWrite: opacity >= 1, side: opacity < 1 ? THREE.DoubleSide : THREE.FrontSide });
    if (clipX !== undefined) { m.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, 0, -1), clipX)]; m.side = THREE.DoubleSide; }
    return m;
  }, [tex, opacity, clipX]);
  // floor slabs for section views: thin Y-shaped plates, 3 per tier
  const slabGeos = useMemo(() => {
    if (!slabs) return [];
    const { tiers, W } = towerTiers(o);
    return tiers.flatMap((t) => [0, 1 / 3, 2 / 3].map((k) => {
      const g = new THREE.ExtrudeGeometry(yShape(t.l, W * 0.98), { depth: 0.025, bevelEnabled: false, curveSegments: 8 });
      g.rotateX(-Math.PI / 2); g.translate(0, t.y + t.h * k, 0); return { g, y: t.y + t.h * k };
    }));
  }, [slabs, JSON.stringify(o)]);
  const slabMat = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({ color: "#c9d2db", roughness: 0.7, metalness: 0.05 });
    if (clipX !== undefined) m.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, 0, -1), clipX)];
    return m;
  }, [clipX]);
  const edgeGeos = useMemo(() => edges ? parts.map((p) => new THREE.EdgesGeometry(p.g, 25)) : [], [parts, edges]);
  const top = reveal * H;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {parts.map((p, i) => p.y0 < top ? (
        <mesh key={i} geometry={p.g} material={mat} castShadow={castShadow} receiveShadow={castShadow}
          scale={[1, 1, 1]} visible={p.y0 < top} />
      ) : null)}
      {slabGeos.map((sg, i) => sg.y < top ? <mesh key={`s${i}`} geometry={sg.g} material={slabMat} /> : null)}
      {edges && edgeGeos.map((g, i) => parts[i].y0 < top ? (
        <lineSegments key={`e${i}`} geometry={g}><lineBasicMaterial color="#ffffff" transparent opacity={0.35} /></lineSegments>
      ) : null)}
    </group>
  );
};

/** Ghost tower: dashed white outline + faint fill (Г4 "пунктирный призрак башни выше неё"). */
export const GhostTower: React.FC<TowerOpts & { position?: [number, number, number]; rotationY?: number; reveal?: number; opacity?: number }> = ({
  position = [0, 0, 0], rotationY = 0, reveal = 1, opacity = 1, ...o
}) => {
  const { parts, H } = useTowerGeometry(o);
  const lines = useMemo(() => parts.map((p) => {
    const e = new THREE.EdgesGeometry(p.g, 30);
    const ls = new THREE.LineSegments(e, new THREE.LineDashedMaterial({ color: "#d9ecff", dashSize: 0.09, gapSize: 0.07, transparent: true, opacity: 0.9 }));
    ls.computeLineDistances();
    return ls;
  }), [parts]);
  const fill = useMemo(() => new THREE.MeshBasicMaterial({ color: "#9cc8ff", transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide }), []);
  const top = reveal * H;
  lines.forEach((l) => { (l.material as THREE.LineDashedMaterial).opacity = 0.9 * opacity; });
  fill.opacity = 0.07 * opacity;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {parts.map((p, i) => p.y0 < top ? (
        <group key={i}>
          <primitive object={lines[i]} />
          <mesh geometry={p.g} material={fill} />
        </group>
      ) : null)}
    </group>
  );
};
