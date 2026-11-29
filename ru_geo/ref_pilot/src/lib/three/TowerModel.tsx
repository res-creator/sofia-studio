import { useMemo } from "react";
import * as THREE from "three";

/**
 * Supertall models in one scale (1 unit = 100 m). Three variants:
 *  - "burj"    Burj Khalifa (default): Y plan (three wings round a hexagonal core), spiralling setbacks, long spire. 828 m.
 *  - "taipei"  Taipei 101: square plan, tapered podium + 8 flared "pagoda" modules + crown + spire. 508 m.
 *  - "jeddah"  Jeddah Tower: three-petal plan, the three wings taper away at different heights (sloped faces). ~1000 m.
 * Facade = window grid (floor bands, mullions, glass panes with slight per-pane variation) on a matte-satin material
 * (VISUAL_STANDARD §5: realistic but "clean", not glossy plastic). Caps (floor plates/roofs) get a plain satin material.
 */
export type TowerVariant = "burj" | "taipei" | "jeddah";
export type TowerOpts = { height?: number; wing?: number; width?: number; tiers?: number; spireFrac?: number; variant?: TowerVariant };

export const TOWER_HEIGHT: Record<TowerVariant, number> = { burj: 8.28, taipei: 5.08, jeddah: 10.0 };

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
    const c = d.clone().multiplyScalar(L);
    s.absarc(c.x, c.y, w / 2, a - Math.PI / 2, a + Math.PI / 2, false);
  }
  s.closePath();
  return s;
}

/** Square with chamfered (re-entrant "Taipei" style) corners, half-size r. */
function squareShape(r: number, notch = 0.16) {
  const s = new THREE.Shape(); const n = r * notch;
  const pts: [number, number][] = [[-r + n, -r], [r - n, -r], [r - n, -r + n], [r, -r + n], [r, r - n], [r - n, r - n], [r - n, r], [-r + n, r], [-r + n, r - n], [-r, r - n], [-r, -r + n], [-r + n, -r + n]];
  s.moveTo(...pts[0]); pts.slice(1).forEach((p) => s.lineTo(...p)); s.closePath();
  return s;
}

type Tier = { y: number; h: number; shape: THREE.Shape; s0?: number; s1?: number; l?: [number, number, number] };

/** Burj tiers (kept for callers that need the body height / wing lengths, e.g. cut-away shots). */
export function towerTiers(o: TowerOpts = {}) {
  const H = o.height ?? 8.28, W = o.width ?? 0.36, L0 = o.wing ?? 0.92, N = o.tiers ?? 27, sf = o.spireFrac ?? 0.22;
  const body = H * (1 - sf);
  const tiers: { y: number; h: number; l: [number, number, number] }[] = [];
  let y = 0;
  for (let i = 0; i < N; i++) {
    const h = (body / N) * (1.35 - 0.7 * (i / N));
    const lk = [0, 1, 2].map((k) => {
      const steps = Math.floor((i + (2 - k)) / 3);
      const fr = Math.min(1, steps / (N / 3 - 1));
      return L0 * Math.max(0.05, 1 - Math.pow(fr, 0.85));
    }) as [number, number, number];
    tiers.push({ y, h, l: lk });
    y += h;
  }
  const scale = body / y;
  tiers.forEach((t) => { t.y *= scale; t.h *= scale; });
  return { tiers, body, H, W };
}

function variantTiers(o: TowerOpts): { tiers: Tier[]; body: number; H: number; spire: { r: number; tip: number } } {
  const v = o.variant ?? "burj";
  if (v === "burj") {
    const { tiers, body, H, W } = towerTiers(o);
    return { tiers: tiers.map((t) => ({ y: t.y, h: t.h, l: t.l, shape: yShape(t.l, W) })), body, H, spire: { r: 0.1, tip: 0.006 } };
  }
  if (v === "taipei") {
    const H = o.height ?? 5.08, body = H * 0.88, R = (o.width ?? 0.62) / 2;
    const tiers: Tier[] = [];
    const podium = body * 0.2; // 25-floor tapered base
    tiers.push({ y: 0, h: podium, shape: squareShape(R * 1.12), s0: 1, s1: 0.8 });
    const modH = (body * 0.7) / 8;
    for (let i = 0; i < 8; i++) tiers.push({ y: podium + i * modH, h: modH, shape: squareShape(R * 0.86), s0: 0.86, s1: 1.04 });
    let y = podium + 8 * modH; // crown: three shrinking blocks
    [[0.62, 0.035], [0.5, 0.03], [0.38, 0.03]].forEach(([r, hh]) => { tiers.push({ y, h: body * hh, shape: squareShape(R * r), s0: 1, s1: 0.94 }); y += body * hh; });
    return { tiers, body: y, H, spire: { r: 0.05, tip: 0.008 } };
  }
  // jeddah: three-petal plan, wings taper linearly and end at 0.62, 0.8 and 0.95 of the body
  const H = o.height ?? 10.0, body = H * 0.93, W = o.width ?? 0.34, L0 = o.wing ?? 0.95, N = o.tiers ?? 64;
  const ends = [0.95, 0.62, 0.8];
  const tiers: Tier[] = [];
  for (let i = 0; i < N; i++) {
    const y = (body * i) / N, h = body / N;
    const l = ends.map((e) => L0 * Math.max(0.04, 1 - (i + 0.5) / N / e)) as [number, number, number];
    tiers.push({ y, h, l, shape: yShape(l, W * (1 - 0.35 * (i / N))) });
  }
  return { tiers, body, H, spire: { r: 0.07, tip: 0.006 } };
}

/**
 * Window-grid facade (one tile = 8 floors x 8 bays). Light satin frame, blue-grey glass panes with per-pane brightness
 * variation, darker spandrel line per floor. Returns colour + roughness maps (glass smoother than the frame).
 */
export const useFacadeTexture = (floors = 160, color = "#e9eef3", _line = "#c3ccd5", glass = "#8ea6bd") => useMemo(() => {
  const W = 384, Hh = 512, fl = 8, bays = 12;
  const mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = Hh; return c; };
  const cc = mk(), rc = mk();
  const g = cc.getContext("2d")!, r = rc.getContext("2d")!;
  g.fillStyle = color; g.fillRect(0, 0, W, Hh);
  r.fillStyle = "rgb(150,150,150)"; r.fillRect(0, 0, W, Hh); // frame roughness ~0.6
  const fh = Hh / fl, bw = W / bays;
  const base = new THREE.Color(glass);
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < fl; i++) for (let j = 0; j < bays; j++) {
    const k = 0.82 + rnd() * 0.3;
    const c = base.clone().multiplyScalar(k);
    g.fillStyle = `#${c.getHexString()}`;
    const x = j * bw + bw * 0.16, y = i * fh + fh * 0.1, w = bw * 0.68, h = fh * 0.8;
    g.fillRect(x, y, w, h);
    // soft sky reflection gradient in the upper part of the pane
    const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, "rgba(255,255,255,.22)"); gr.addColorStop(0.5, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(x, y, w, h);
    r.fillStyle = "rgb(70,70,70)"; r.fillRect(x, y, w, h); // glass roughness ~0.27
  }
  // bright stainless vertical fins between panes
  for (let j = 0; j < bays; j++) { g.fillStyle = "rgba(255,255,255,.55)"; g.fillRect(j * bw + bw * 0.02, 0, bw * 0.06, Hh); }
  // spandrel shadow line under every floor + a stronger band every 8 floors (mechanical floor)
  for (let i = 0; i < fl; i++) { g.fillStyle = "rgba(60,72,86,.28)"; g.fillRect(0, i * fh + fh * 0.86, W, fh * 0.06); }
  g.fillStyle = "rgba(70,82,96,.35)"; g.fillRect(0, 0, W, fh * 0.12);
  const mkT = (c: HTMLCanvasElement, srgb: boolean) => {
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.repeat.set(1, floors / fl); t.anisotropy = 8; return t;
  };
  return { map: mkT(cc, true), rough: mkT(rc, false) };
}, [floors, color, glass]);

/** Satin material for facades/caps: soft wide highlight, a hint of clearcoat, no plastic gloss. */
export function satinMaterial(opts: { color?: string; map?: THREE.Texture; rough?: THREE.Texture; opacity?: number; clipX?: number; envMapIntensity?: number }) {
  const m = new THREE.MeshPhysicalMaterial({
    color: opts.map ? "#ffffff" : (opts.color ?? "#e6eaee"), map: opts.map ?? null, roughnessMap: opts.rough ?? null,
    roughness: opts.rough ? 1.0 : 0.55, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.55, sheen: 0.2, sheenRoughness: 0.8,
    envMapIntensity: opts.envMapIntensity ?? 1.0, transparent: (opts.opacity ?? 1) < 1, opacity: opts.opacity ?? 1, depthWrite: (opts.opacity ?? 1) >= 1,
    side: (opts.opacity ?? 1) < 1 ? THREE.DoubleSide : THREE.FrontSide,
  });
  if (opts.clipX !== undefined) { m.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, 0, -1), opts.clipX)]; m.side = THREE.DoubleSide; }
  return m;
}

/** Geometries for the whole tower (tiers + spire), y from 0 to H. */
export function useTowerGeometry(o: TowerOpts = {}) {
  return useMemo(() => {
    const { tiers, body, H, spire } = variantTiers(o);
    const geos: { g: THREE.BufferGeometry; y0: number; y1: number }[] = tiers.map((t) => {
      const g = new THREE.ExtrudeGeometry(t.shape, { depth: t.h, bevelEnabled: false, curveSegments: 10 });
      g.rotateX(-Math.PI / 2); g.translate(0, t.y, 0);
      const pos = g.getAttribute("position"), uv = g.getAttribute("uv");
      const s0 = t.s0 ?? 1, s1 = t.s1 ?? 1;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        if (s0 !== 1 || s1 !== 1) { const k = s0 + (s1 - s0) * ((y - t.y) / t.h); pos.setX(i, pos.getX(i) * k); pos.setZ(i, pos.getZ(i) * k); }
      }
      // side UVs: u = distance along the outline (continuous mullions), v = height (continuous floors)
      const nonIdx = g.index === null;
      if (nonIdx) {
        for (let i = 0; i < pos.count; i++) uv.setY(i, pos.getY(i) / H);
        const side = g.groups.find((gr) => gr.materialIndex === 1);
        if (side) {
          const pts = t.shape.extractPoints(10).shape;
          if (pts.length > 1 && pts[0].distanceTo(pts[pts.length - 1]) < 1e-6) pts.pop();
          const cum: number[] = [0];
          for (let k = 1; k <= pts.length; k++) cum.push(cum[k - 1] + pts[k - 1].distanceTo(pts[k % pts.length]));
          const total = cum[pts.length];
          const sm = (s0 + s1) / 2;
          for (let q = side.start; q < Math.min(pos.count, side.start + side.count); q += 6) {
            const us: number[] = [];
            for (let v = 0; v < 6 && q + v < pos.count; v++) {
              const idx = q + v; const ky = s0 + (s1 - s0) * ((pos.getY(idx) - t.y) / t.h);
              const x = pos.getX(idx) / ky, z = -pos.getZ(idx) / ky;
              let best = 0, bd = 1e9;
              for (let k = 0; k < pts.length; k++) { const d = (pts[k].x - x) ** 2 + (pts[k].y - z) ** 2; if (d < bd) { bd = d; best = k; } }
              us.push(cum[best]);
            }
            const mx = Math.max(...us), hasZero = us.some((u) => u === 0);
            for (let v = 0; v < us.length; v++) {
              let u = us[v]; if (hasZero && u === 0 && mx > total * 0.5) u = total;
              uv.setX(q + v, u * sm * 2.2);
            }
          }
        }
      }
      if (s0 !== 1 || s1 !== 1) g.computeVertexNormals();
      return { g, y0: t.y, y1: t.y + t.h };
    });
    const sp = H - body; const segs = 6;
    for (let i = 0; i < segs; i++) {
      const r0 = spire.r * (1 - i / segs) + spire.tip * 1.6, r1 = spire.r * (1 - (i + 1) / segs) + spire.tip;
      const h = sp / segs;
      const g = new THREE.CylinderGeometry(r1, r0, h, 16); g.translate(0, body + h * (i + 0.5), 0);
      g.clearGroups(); g.addGroup(0, Infinity, 0);
      geos.push({ g, y0: body + h * i, y1: body + h * (i + 1) });
    }
    return { parts: geos, H, body, tiers };
  }, [JSON.stringify(o)]);
}

/** Solid / translucent tower. `reveal` 0..1 shows tiers from the bottom (growing). */
export const TowerModel: React.FC<TowerOpts & {
  reveal?: number; opacity?: number; color?: string; position?: [number, number, number]; rotationY?: number; clipX?: number;
  castShadow?: boolean; edges?: boolean; slabs?: boolean; scale?: number; glass?: string;
}> = ({ reveal = 1, opacity = 1, color = "#e9edf1", position = [0, 0, 0], rotationY = 0, clipX, castShadow = false, edges = false, slabs = false, scale = 1, glass, ...o }) => {
  const { parts, H, tiers } = useTowerGeometry(o);
  const tex = useFacadeTexture(Math.round(H * 20), color, undefined, glass);
  const mats = useMemo(() => {
    const cap = satinMaterial({ color: "#dfe4ea", opacity, clipX });
    const side = satinMaterial({ map: tex.map, rough: tex.rough, opacity, clipX });
    return [cap, side];
  }, [tex, opacity, clipX]);
  const slabGeos = useMemo(() => {
    if (!slabs) return [];
    return tiers.flatMap((t) => [0, 1 / 3, 2 / 3].map((k) => {
      const g = new THREE.ExtrudeGeometry(t.shape, { depth: 0.025, bevelEnabled: false, curveSegments: 8 });
      g.rotateX(-Math.PI / 2); g.translate(0, t.y + t.h * k, 0);
      const sk = (t.s0 ?? 1) + ((t.s1 ?? 1) - (t.s0 ?? 1)) * k; g.scale(sk * 0.98, 1, sk * 0.98);
      return { g, y: t.y + t.h * k };
    }));
  }, [slabs, tiers]);
  const slabMat = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({ color: "#c9d2db", roughness: 0.7, metalness: 0.05 });
    if (clipX !== undefined) m.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, 0, -1), clipX)];
    return m;
  }, [clipX]);
  const edgeGeos = useMemo(() => edges ? parts.map((p) => new THREE.EdgesGeometry(p.g, 25)) : [], [parts, edges]);
  const top = reveal * H;
  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {parts.map((p, i) => p.y0 < top ? (
        <mesh key={i} geometry={p.g} material={mats} castShadow={castShadow} receiveShadow={castShadow} />
      ) : null)}
      {slabGeos.map((sg, i) => sg.y < top ? <mesh key={`s${i}`} geometry={sg.g} material={slabMat} /> : null)}
      {edges && edgeGeos.map((g, i) => parts[i].y0 < top ? (
        <lineSegments key={`e${i}`} geometry={g}><lineBasicMaterial color="#ffffff" transparent opacity={0.35} /></lineSegments>
      ) : null)}
    </group>
  );
};

/** Ghost tower: dashed white outline + faint fill (Г4 "пунктирный призрак башни выше неё"). */
export const GhostTower: React.FC<TowerOpts & { position?: [number, number, number]; rotationY?: number; reveal?: number; opacity?: number; color?: string }> = ({
  position = [0, 0, 0], rotationY = 0, reveal = 1, opacity = 1, color = "#d9ecff", ...o
}) => {
  const { parts, H } = useTowerGeometry(o);
  const lines = useMemo(() => parts.map((p) => {
    const e = new THREE.EdgesGeometry(p.g, 30);
    const ls = new THREE.LineSegments(e, new THREE.LineDashedMaterial({ color, dashSize: 0.09, gapSize: 0.07, transparent: true, opacity: 0.9 }));
    ls.computeLineDistances();
    return ls;
  }), [parts, color]);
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
