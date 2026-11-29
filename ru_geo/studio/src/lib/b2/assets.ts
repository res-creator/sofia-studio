import { useMemo, useState, useLayoutEffect } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { continueRender, delayRender, staticFile } from "remotion";

/**
 * b2 kit (chapters «ВСТРЕЧА» / «ОКНО»): asset loading that blocks the frame until ready (delayRender), cached per bundle.
 *   useGltf("models/b2/pocket_watch/pocket_watch.gltf")  → a fresh clone of the scene (materials cloned too)
 *   useTex("models/b2/tex/wood_table_worn_diff_2k.jpg", { srgb: true, repeat: [2, 2] })
 */
const gltfCache = new Map<string, Promise<THREE.Group>>();
export function useGltf(path: string) {
  const [scene, setScene] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender(`gltf ${path}`, { timeoutInMilliseconds: 90000 }));
  useLayoutEffect(() => {
    let alive = true;
    if (!gltfCache.has(path)) gltfCache.set(path, new GLTFLoader().loadAsync(staticFile(path)).then((g) => g.scene));
    gltfCache.get(path)!.then((s) => {
      if (!alive) return;
      const c = s.clone(true);
      c.traverse((o: any) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; o.receiveShadow = true; } });
      setScene(c);
      requestAnimationFrame(() => continueRender(handle));
    }).catch((e) => { console.error(e); continueRender(handle); });
    return () => { alive = false; };
  }, [path]);
  return scene;
}

const texCache = new Map<string, THREE.Texture>();
export function useTex(path: string, o: { srgb?: boolean; repeat?: [number, number] } = {}) {
  return useMemo(() => {
    const key = `${path}|${o.srgb}|${o.repeat}`;
    if (texCache.has(key)) return texCache.get(key)!;
    const h = delayRender(`tex ${path}`, { timeoutInMilliseconds: 60000 });
    const t = new THREE.TextureLoader().load(staticFile(path), () => continueRender(h), undefined, () => continueRender(h));
    t.colorSpace = o.srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...o.repeat); }
    t.anisotropy = 8;
    texCache.set(key, t); return t;
  }, [path, o.srgb, o.repeat?.join()]);
}

/** Load an image element once (for canvas painting of textures). */
const imgCache = new Map<string, Promise<HTMLImageElement>>();
export function useImage(path: string) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [handle] = useState(() => delayRender(`img ${path}`, { timeoutInMilliseconds: 60000 }));
  useLayoutEffect(() => {
    let alive = true;
    if (!imgCache.has(path)) imgCache.set(path, new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = staticFile(path); }));
    imgCache.get(path)!.then((i) => { if (alive) { setImg(i); requestAnimationFrame(() => continueRender(handle)); } }).catch(() => continueRender(handle));
    return () => { alive = false; };
  }, [path]);
  return img;
}
