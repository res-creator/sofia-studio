import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useState } from "react";
import * as THREE from "three";
import { continueRender, delayRender, staticFile } from "remotion";

/**
 * Texture loader for frame-driven ThreeCanvas scenes (use INSIDE the canvas). The lib's plain TextureLoader+delayRender
 * pattern can finish loading after the canvas already drew its single frame (black planes in stills / first chunk frames);
 * this hook keeps the frame blocked until the texture is in React state AND the canvas has re-drawn with it.
 * Returns null until ready (render nothing until then).
 */
const done = new Map<string, THREE.Texture>();
const pending = new Map<string, Promise<THREE.Texture>>();
export function useTex(path: string, color = true): THREE.Texture | null {
  const { invalidate, advance } = useThree() as any;
  const [tex, setTex] = useState<THREE.Texture | null>(() => done.get(path) ?? null);
  const [handle] = useState(() => (done.has(path) ? null : delayRender(`tex ${path}`, { timeoutInMilliseconds: 60000 })));
  useLayoutEffect(() => {
    if (tex) { if (handle !== null) continueRender(handle); return; }
    if (!pending.has(path)) pending.set(path, new THREE.TextureLoader().loadAsync(staticFile(path)).then((t) => { t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; done.set(path, t); return t; }));
    let alive = true;
    pending.get(path)!.then((t) => {
      if (!alive) return;
      setTex(t);
      requestAnimationFrame(() => { try { invalidate(); advance(performance.now()); } catch {} requestAnimationFrame(() => handle !== null && continueRender(handle)); });
    }).catch(() => handle !== null && continueRender(handle));
    return () => { alive = false; };
  }, [path]);
  return tex;
}
