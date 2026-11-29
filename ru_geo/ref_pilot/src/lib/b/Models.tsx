import { useEffect, useMemo, useState } from "react";
import { continueRender, delayRender } from "remotion";
import * as THREE from "three";
import { useTowerGeometry, TowerOpts, towerTiers, yShape } from "../three/TowerModel";

/**
 * Agent B models. Facade with a real window grid (mullions, spandrel bands, pane-to-pane reflection variation),
 * matte-satin material (roughness ~0.45, low metalness) instead of the glossy plastic of the pilot.
 */
export const useWindowFacade = (cols = 8, rows = 8, glass: [string, string] = ["#8193a5", "#b9c6d2"], mullion = "#eef2f6") => useMemo(() => {
  const N = 512; const c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d")!;
  const cw = N / cols, rh = N / rows;
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const k = 0.25 + 0.75 * rnd();
    const gr = g.createLinearGradient(0, j * rh, 0, (j + 1) * rh);
    gr.addColorStop(0, glass[1]); gr.addColorStop(1, glass[0]);
    g.fillStyle = gr; g.globalAlpha = 1; g.fillRect(i * cw, j * rh, cw, rh);
    g.fillStyle = `rgba(255,255,255,${0.18 * k})`; g.fillRect(i * cw, j * rh, cw, rh * 0.45); // sky reflection on upper pane
  }
  g.globalAlpha = 1;
  g.fillStyle = mullion;
  for (let i = 0; i <= cols; i++) g.fillRect(i * cw - 2, 0, 4, N); // vertical mullions
  for (let j = 0; j <= rows; j++) g.fillRect(0, j * rh - 5, N, 10); // spandrel band per floor
  g.fillStyle = "rgba(90,105,120,.35)"; for (let j = 0; j <= rows; j++) g.fillRect(0, j * rh + 5, N, 2); // shadow line under the band
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}, [cols, rows, glass[0], glass[1], mullion]);

export const satin = (o: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.18, envMapIntensity: 0.9, ...o });

/** Vertical gradient texture (bottom colour → top colour) used for load/heat tints along a tower (uv.y = height). */
export const useGradientTex = (bottom: string, top: string) => useMemo(() => {
  const c = document.createElement("canvas"); c.width = 4; c.height = 256; const g = c.getContext("2d")!;
  const gr = g.createLinearGradient(0, 256, 0, 0); gr.addColorStop(0, bottom); gr.addColorStop(0.55, top); gr.addColorStop(1, top);
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}, [bottom, top]);

/**
 * Burj-like Y-plan supertall (geometry from lib TowerModel) with the window-grid facade.
 * floorsPerTile: how many floors one texture tile covers vertically (8 rows).
 */
export const BurjB: React.FC<TowerOpts & {
  reveal?: number; opacity?: number; position?: [number, number, number]; rotationY?: number; scale?: number; tint?: number;
  tintColors?: [string, string]; color?: string; clipX?: number; emissive?: string; emissiveIntensity?: number; sway?: number;
}> = ({ reveal = 1, opacity = 1, position = [0, 0, 0], rotationY = 0, scale = 1, tint = 0, tintColors = ["#D64058", "#0CB5B4"], color = "#ffffff",
  clipX, emissive, emissiveIntensity = 0, sway = 0, ...o }) => {
  const { parts, H } = useTowerGeometry(o);
  const tex = useWindowFacade();
  const map = useMemo(() => { const t = tex.clone(); t.needsUpdate = true; t.repeat.set(3.2, 160 / 8); return t; }, [tex]);
  const grad = useGradientTex(tintColors[0], tintColors[1]);
  const mat = useMemo(() => {
    const m = satin({ map, color, transparent: opacity < 1, opacity, depthWrite: opacity >= 0.99, side: opacity < 1 ? THREE.DoubleSide : THREE.FrontSide });
    if (emissive) { m.emissive = new THREE.Color(emissive); m.emissiveIntensity = emissiveIntensity; }
    if (clipX !== undefined) { m.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, 0, -1), clipX)]; m.side = THREE.DoubleSide; }
    return m;
  }, [map, opacity, color, clipX, emissive, emissiveIntensity]);
  const tintMat = useMemo(() => new THREE.MeshBasicMaterial({ map: grad, transparent: true, opacity: tint * 0.75, depthWrite: false, blending: THREE.NormalBlending, polygonOffset: true, polygonOffsetFactor: -1 }), [grad, tint]);
  const top = reveal * H;
  return (
    <group position={position} rotation={[0, rotationY, sway]} scale={scale}>
      {parts.map((p, i) => p.y0 < top ? <mesh key={i} geometry={p.g} material={mat} /> : null)}
      {tint > 0.001 && parts.map((p, i) => p.y0 < top ? <mesh key={`t${i}`} geometry={p.g} material={tintMat} /> : null)}
    </group>
  );
};

/** Tapered prism from a closed outline (XZ plane), scaled per level by scale(t), t = 0..1 of height H. uv.v = y / H. */
export function taperGeo(outline: THREE.Vector2[], H: number, levels: number, scale: (t: number) => number, uScale = 1) {
  const M = outline.length; const pos: number[] = []; const uv: number[] = []; const idx: number[] = [];
  const per: number[] = [0];
  for (let i = 1; i <= M; i++) per.push(per[i - 1] + outline[i % M].distanceTo(outline[i - 1]));
  for (let l = 0; l <= levels; l++) {
    const t = l / levels, s = scale(t), y = t * H;
    for (let i = 0; i <= M; i++) {
      const p = outline[i % M];
      pos.push(p.x * s, y, p.y * s); uv.push((per[i] / per[M]) * uScale, t);
    }
  }
  const row = M + 1;
  for (let l = 0; l < levels; l++) for (let i = 0; i < M; i++) {
    const a = l * row + i, b = a + 1, c = a + row, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  // bottom cap (fan)
  const base = pos.length / 3; pos.push(0, 0, 0); uv.push(0.5, 0);
  for (let i = 0; i < M; i++) idx.push(base, i, i + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/** Three-lobed outline: r(θ) = R·(core + (1-core)·((1+cos3θ)/2)^p). */
export function triLobe(R: number, core = 0.42, p = 1.6, n = 96, phase = Math.PI / 2) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const r = R * (core + (1 - core) * Math.pow((1 + Math.cos(3 * (a - phase))) / 2, p));
    return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r);
  });
}

/**
 * Our own stylised mile-high needle (NOT a copy of Wright's 1956 drawing): a slender three-finned shaft tapering to a point,
 * standing on three splayed tripod legs. Height H units (1 mile = 16.09 at the 828 m = 8.28 scale).
 */
export const Needle: React.FC<{
  H?: number; R?: number; position?: [number, number, number]; rotationY?: number; reveal?: number; sway?: number; legs?: boolean;
  legColor?: string; legGlow?: number; wire?: number; solid?: number; color?: string; cabins?: number[]; cabinColor?: string;
}> = ({ H = 16.09, R = 1.2, position = [0, 0, 0], rotationY = 0, reveal = 1, sway = 0, legs = true, legColor = "#eef1f4", legGlow = 0, wire = 0, solid = 1,
  color = "#ffffff", cabins = [], cabinColor = "#D7E012" }) => {
  const geo = useMemo(() => taperGeo(triLobe(R, 0.4, 1.5), H, 140, (t) => Math.max(0.004, Math.pow(1 - t, 1.05) * (1 - 0.18 * Math.pow(t, 3))), 6), [H, R]);
  // blueprint line drawing: outline rings every few levels + generator lines along the three fin tips and the valleys
  const edges = useMemo(() => {
    const out = triLobe(R, 0.4, 1.5); const sc = (t: number) => Math.max(0.004, Math.pow(1 - t, 1.05) * (1 - 0.18 * Math.pow(t, 3)));
    const v: number[] = [];
    for (let l = 0; l <= 40; l++) { const t = l / 40, s = sc(t), y = t * H; for (let i = 0; i < out.length; i++) { const a = out[i], b = out[(i + 1) % out.length]; v.push(a.x * s, y, a.y * s, b.x * s, y, b.y * s); } }
    for (let i = 0; i < out.length; i += out.length / 6) for (let l = 0; l < 60; l++) { const t0 = l / 60, t1 = (l + 1) / 60; const p = out[Math.round(i)]; v.push(p.x * sc(t0), t0 * H, p.y * sc(t0), p.x * sc(t1), t1 * H, p.y * sc(t1)); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); return g;
  }, [H, R]);
  const tex = useWindowFacade(8, 8);
  const map = useMemo(() => { const t = tex.clone(); t.needsUpdate = true; t.repeat.set(4, H * 4); return t; }, [tex, H]);
  const mat = useMemo(() => satin({ map, color, transparent: solid < 1, opacity: solid, depthWrite: solid > 0.98 }), [map, solid, color]);
  const legMat = useMemo(() => satin({ color: legColor, emissive: new THREE.Color(legColor), emissiveIntensity: legGlow }), [legColor, legGlow]);
  const lineMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#cfe6ff", transparent: true, opacity: wire }), [wire]);
  const legGeo = useMemo(() => {
    const top = H * 0.16, rTop = R * 0.62, rFoot = R * 3.1;
    return [0, 1, 2].map((k) => {
      const a = Math.PI / 2 + (k * 2 * Math.PI) / 3;
      const p0 = new THREE.Vector3(Math.cos(a) * rFoot, 0, Math.sin(a) * rFoot), p1 = new THREE.Vector3(Math.cos(a) * rTop, top, Math.sin(a) * rTop);
      const len = p0.distanceTo(p1); const mid = p0.clone().add(p1).multiplyScalar(0.5);
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize());
      return { mid, q, len, rad: R * 0.2 };
    });
  }, [H, R]);
  const clip = useMemo(() => [new THREE.Plane(new THREE.Vector3(0, -1, 0), reveal * H)], [reveal, H]);
  mat.clippingPlanes = reveal < 1 ? clip : null; lineMat.clippingPlanes = reveal < 1 ? clip : null;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <group rotation={[0, 0, sway]}>
        {solid > 0.01 && <mesh geometry={geo} material={mat} />}
        {wire > 0.01 && <lineSegments geometry={edges} material={lineMat} />}
        {cabins.map((y, i) => (
          <mesh key={i} position={[0, y, R * Math.pow(1 - y / H, 1.05) + R * 0.08]} >
            <boxGeometry args={[R * 0.32, R * 0.36, R * 0.22]} />
            <meshStandardMaterial color={cabinColor} emissive={cabinColor} emissiveIntensity={0.35} roughness={0.5} />
          </mesh>
        ))}
        {legs && legGeo.map((l, i) => (
          <mesh key={`l${i}`} position={l.mid} quaternion={l.q} material={legMat}><cylinderGeometry args={[l.rad * 0.55, l.rad, l.len, 16]} /></mesh>
        ))}
      </group>
    </group>
  );
};

/** Stylised Jeddah-like tower: three sloping petals tapering to a spire, ≥ 1 km (10 units). */
export const PetalTower: React.FC<{ H?: number; R?: number; position?: [number, number, number]; rotationY?: number; opacity?: number }> = ({
  H = 10.0, R = 1.25, position = [0, 0, 0], rotationY = 0, opacity = 1 }) => {
  const geo = useMemo(() => taperGeo(triLobe(R, 0.55, 0.9, 96, Math.PI / 6), H, 120, (t) => Math.max(0.01, 1 - Math.pow(t, 0.9) * 0.985), 6), [H, R]);
  const tex = useWindowFacade(8, 8);
  const map = useMemo(() => { const t = tex.clone(); t.needsUpdate = true; t.repeat.set(5, H * 4); return t; }, [tex, H]);
  const mat = useMemo(() => satin({ map, transparent: opacity < 1, opacity, depthWrite: opacity > 0.98 }), [map, opacity]);
  return <mesh geometry={geo} material={mat} position={position} rotation={[0, rotationY, 0]} />;
};

/** Y-plan footprint points (for piles, slabs). l = wing lengths, w = wing width. */
export function yFootprint(l: number, w: number) { return yShape([l, l, l], w); }
export { towerTiers, yShape };

/** Texture loader that holds the Remotion render until the image is decoded (no Suspense needed inside ThreeCanvas). */
export function useTex(url: string) {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const [handle] = useState(() => delayRender(`tex ${url}`));
  useEffect(() => {
    const img = new Image();
    img.onload = () => { const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; setTex(t); };
    img.onerror = () => { console.error("useTex failed", url); continueRender(handle); };
    img.src = url;
  }, [url]);
  useEffect(() => { if (tex) requestAnimationFrame(() => requestAnimationFrame(() => continueRender(handle))); }, [tex]);
  return tex;
}

/** Preload an image OUTSIDE the r3f canvas (holds the render via delayRender); mount the canvas only when it is ready,
 *  so the first GL frame already has the texture (ThreeCanvas does not redraw on async state changes). */
export function useImage(url: string) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [handle] = useState(() => delayRender(`img ${url}`));
  useEffect(() => {
    const im = new Image();
    im.onload = () => { setImg(im); continueRender(handle); };
    im.onerror = () => { console.error("useImage failed", url); continueRender(handle); };
    im.src = url;
  }, [url]);
  return img;
}
export const useImageTexture = (img: HTMLImageElement | null) => useMemo(() => {
  if (!img) return null;
  const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t;
}, [img]);
