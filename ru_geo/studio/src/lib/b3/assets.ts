// Chapter «ЦЕНА МЕСЯЦА» (c5_month) kit: loaders that hold the frame (delayRender) until textures / glTF models are ready.
import { useEffect, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { continueRender, delayRender, staticFile } from "remotion";

const texCache = new Map<string, Promise<THREE.Texture>>();
/** Image texture from public/ (sRGB for colour maps, linear for normal/roughness). Repeats if `repeat` given. */
export function useTex(path: string, opts: { srgb?: boolean; repeat?: [number, number] } = {}) {
  const key = `${path}|${opts.srgb !== false}`;
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const { invalidate, advance } = useThree() as any;
  const [h] = useState(() => delayRender(`tex ${path}`, { timeoutInMilliseconds: 90000 }));
  useEffect(() => {
    if (!texCache.has(key)) texCache.set(key, new THREE.TextureLoader().loadAsync(staticFile(path)).then((t) => {
      t.colorSpace = opts.srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
    }));
    let alive = true;
    texCache.get(key)!.then((t) => { if (!alive) return; setTex(t); requestAnimationFrame(() => { invalidate(); try { advance(performance.now()); } catch {} requestAnimationFrame(() => continueRender(h)); }); }).catch((e) => { console.error(e); continueRender(h); });
    return () => { alive = false; };
  }, [key]);
  if (tex && opts.repeat) tex.repeat.set(opts.repeat[0], opts.repeat[1]);
  return tex;
}

const gltfCache = new Map<string, Promise<THREE.Group>>();
/** glTF model (Poly Haven CC0, public/c5/models/<name>/<name>.gltf). Returns a fresh clone of the scene, or null while loading. */
export function useGltf(path: string) {
  const [g, setG] = useState<THREE.Group | null>(null);
  const { invalidate, advance } = useThree() as any;
  const [h] = useState(() => delayRender(`gltf ${path}`, { timeoutInMilliseconds: 120000 }));
  useEffect(() => {
    if (!gltfCache.has(path)) gltfCache.set(path, new GLTFLoader().loadAsync(staticFile(path)).then((r) => r.scene));
    let alive = true;
    gltfCache.get(path)!.then((s) => { if (!alive) return; setG(s.clone(true)); requestAnimationFrame(() => { invalidate(); try { advance(performance.now()); } catch {} requestAnimationFrame(() => continueRender(h)); }); }).catch((e) => { console.error(e); continueRender(h); });
    return () => { alive = false; };
  }, [path]);
  return g;
}

/** Fit a loaded model: centre on x/z, put its base on y=0 and scale so its largest dimension = `size`. */
export function normalise(obj: THREE.Object3D, size: number) {
  const box = new THREE.Box3().setFromObject(obj); const s = new THREE.Vector3(); box.getSize(s); const c = new THREE.Vector3(); box.getCenter(c);
  const k = size / Math.max(s.x, s.y, s.z);
  obj.scale.setScalar(k); obj.position.set(-c.x * k, -box.min.y * k, -c.z * k);
  obj.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return { size: s.multiplyScalar(k) };
}
