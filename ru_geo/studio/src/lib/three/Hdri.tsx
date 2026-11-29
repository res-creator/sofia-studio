import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useState } from "react";
import * as THREE from "three";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import { continueRender, delayRender, staticFile } from "remotion";

/**
 * Real HDRI image-based lighting (Poly Haven, CC0) for PBR objects: metal, glass, plastic look like product photography.
 * Files live in public/hdri/*.hdr (1k is enough for reflections; download more with
 *   curl -o public/hdri/<id>_1k.hdr https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/<id>_1k.hdr ).
 * Rendering waits (delayRender) until the HDR is loaded and prefiltered. `background` shows it blurred behind the scene.
 */
const cache = new Map<string, Promise<THREE.DataTexture>>();
export const Hdri: React.FC<{ file: string; intensity?: number; rotation?: number; background?: boolean; blur?: number }> = ({
  file, intensity = 1, rotation = 0, background = false, blur = 0.4,
}) => {
  const { gl, scene, invalidate, advance } = useThree() as any;
  const [, setReady] = useState(0);
  const [handle] = useState(() => delayRender(`hdri ${file}`, { timeoutInMilliseconds: 60000 }));
  useLayoutEffect(() => {
    let alive = true; let rt: THREE.WebGLRenderTarget | null = null; const pm = new THREE.PMREMGenerator(gl);
    if (!cache.has(file)) cache.set(file, new RGBELoader().loadAsync(staticFile(`hdri/${file}`)));
    cache.get(file)!.then((tex) => {
      if (!alive) return;
      tex.mapping = THREE.EquirectangularReflectionMapping;
      rt = pm.fromEquirectangular(tex);
      scene.environment = rt.texture; (scene as any).environmentIntensity = intensity;
      (scene as any).environmentRotation = new THREE.Euler(0, rotation, 0);
      if (background) { scene.background = rt.texture; (scene as any).backgroundBlurriness = blur; (scene as any).backgroundRotation = new THREE.Euler(0, rotation, 0); }
      setReady((r) => r + 1); invalidate(); try { advance(performance.now()); } catch {}
      requestAnimationFrame(() => continueRender(handle));
    }).catch((e) => { console.error(e); continueRender(handle); });
    return () => { alive = false; rt?.dispose(); pm.dispose(); scene.environment = null; if (background) scene.background = null; };
  }, [gl, scene, file]);
  useLayoutEffect(() => { (scene as any).environmentIntensity = intensity; (scene as any).environmentRotation = new THREE.Euler(0, rotation, 0); }, [scene, intensity, rotation]);
  return null;
};
