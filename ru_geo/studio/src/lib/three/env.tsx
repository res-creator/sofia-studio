import { useThree } from "@react-three/fiber";
import { useLayoutEffect } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Studio reflections without any network HDR: three's RoomEnvironment through PMREM.
// intensity scales how strongly metals reflect the "softbox room".
// "softbox" = dark room with a few emissive panels: gives contrasty, product-shot reflections on metal.
function softboxRoom(warm = "#fff4e6", cool = "#cfe2ff", base = 0.02) {
  const sc = new THREE.Scene();
  sc.background = new THREE.Color(base, base * 1.05, base * 1.2);
  const panel = (w: number, h: number, color: string, k: number, pos: [number, number, number]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 0, 0); sc.add(m);
  };
  panel(6, 4, warm, 3, [-6, 7, 5]); // key softbox, top-left front
  panel(1.2, 12, cool, 2.5, [8, 1, -4]); // rim strip, right back
  panel(10, 1.5, "#ffffff", 0.4, [0, -6, 6]); // faint floor bounce
  panel(2, 2, "#ffffff", 1.2, [4, 6, 7]); // small fill
  return sc;
}

export const StudioEnv: React.FC<{ intensity?: number; rotation?: number; room?: "softbox" | "room" }> = ({ intensity = 1, rotation = 0, room = "softbox" }) => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const rt = pm.fromScene(room === "room" ? new RoomEnvironment() : softboxRoom(), 0.03);
    scene.environment = rt.texture;
    (scene as any).environmentIntensity = intensity;
    (scene as any).environmentRotation = new THREE.Euler(0, rotation, 0);
    return () => { rt.dispose(); pm.dispose(); scene.environment = null; };
  }, [gl, scene, intensity, rotation, room]);
  return null;
};

// Renderer defaults for the channel look: ACES, sRGB, soft shadows.
export const GLSetup: React.FC<{ exposure?: number; clipping?: boolean }> = ({ exposure = 1, clipping = false }) => {
  const { gl } = useThree();
  useLayoutEffect(() => {
    gl.localClippingEnabled = clipping;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = exposure;
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
  }, [gl, exposure, clipping]);
  return null;
};
