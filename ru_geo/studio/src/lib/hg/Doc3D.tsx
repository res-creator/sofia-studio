// World 3 in real 3D: PBR wood desk (Poly Haven CC0 «wood_table_worn»), a paper document with a soft curl, a wooden rubber stamp
// that presses and leaves an ink imprint, warm lamp light with soft shadows. Used for SP2 (cold open: the national standard) and
// reusable for SP13 (12 allowed / 7 forbidden rows: pass `drawExtra` to paint rows/stamps onto the page per frame).
//   <ThreeCanvas ...><DocDesk3D f={f} cam={cam} stampAt={30} /></ThreeCanvas>
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { continueRender, delayRender, interpolate, staticFile } from "remotion";
import { CameraRig, type Cam } from "../three/CameraRig";
import { GLSetup, StudioEnv } from "../three/env";
import { ease } from "../theme";
import { CJK, HG, clamp } from "./theme";

const texCache = new Map<string, THREE.Texture>();
/** Texture from public/, returned at once (loads async; the frame waits via delayRender until decoded). Same pattern as lib/b2/assets. */
export function useTex(file: string, srgb = true, repeat = 1) {
  const { invalidate, advance } = useThree() as any;
  return useMemo(() => {
    const key = `${file}|${srgb}|${repeat}`;
    if (texCache.has(key)) return texCache.get(key)!;
    const h = delayRender(`tex ${file}`, { timeoutInMilliseconds: 60000 });
    // after decode: force r3f to draw again (ThreeCanvas renders on demand), then release the frame
    const done = () => { try { invalidate(); advance(performance.now()); } catch {} requestAnimationFrame(() => requestAnimationFrame(() => continueRender(h))); };
    const t = new THREE.TextureLoader().load(staticFile(file), done, undefined, () => continueRender(h));
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat * 0.66); t.anisotropy = 8;
    texCache.set(key, t); return t;
  }, [file, srgb, repeat]);
}

/** Cover of GB/T 47801-2026 «社会化陪同就医服务 基本要求» recreated as a page texture (only facts from RESEARCH.md: number, title, 2026-11-01). */
export function drawStandardCover(g: CanvasRenderingContext2D, W: number, H: number) {
  g.fillStyle = "#F7F4EC"; g.fillRect(0, 0, W, H);
  // paper fibre noise
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(120,100,70,${Math.random() * 0.045})`; g.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5); }
  g.fillStyle = "#151515"; g.textAlign = "center"; g.textBaseline = "alphabetic";
  g.font = `700 ${W * 0.034}px ${CJK}`; g.textAlign = "left"; g.fillText("ICS", W * 0.08, H * 0.06);
  g.textAlign = "right"; g.font = `900 ${W * 0.16}px Montserrat, sans-serif`; g.fillText("GB", W * 0.92, H * 0.15);
  g.textAlign = "center"; g.font = `700 ${W * 0.058}px ${CJK}`; g.fillText("中华人民共和国国家标准", W / 2, H * 0.25);
  g.textAlign = "right"; g.font = `800 ${W * 0.042}px Montserrat, sans-serif`; g.fillText("GB/T 47801—2026", W * 0.92, H * 0.3);
  g.fillRect(W * 0.08, H * 0.315, W * 0.84, H * 0.004);
  g.textAlign = "center"; g.font = `700 ${W * 0.085}px ${CJK}`; g.fillText("社会化陪同就医服务", W / 2, H * 0.47);
  g.font = `700 ${W * 0.075}px ${CJK}`; g.fillText("基本要求", W / 2, H * 0.55);
  g.fillRect(W * 0.08, H * 0.86, W * 0.84, H * 0.003);
  g.textAlign = "right"; g.font = `700 ${W * 0.04}px ${CJK}`; g.fillText("2026-11-01 实施", W * 0.92, H * 0.84);
}

function canvasTex(W: number, H: number, draw: (g: CanvasRenderingContext2D, W: number, H: number) => void) {
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d")!; draw(g, W, H);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** Curled paper sheet (A4 proportions, `w` world units wide). */
const Paper: React.FC<{ w: number; tex: THREE.Texture; curl?: number }> = ({ w, tex, curl = 0.03 }) => {
  const geo = useMemo(() => {
    const h = w * 1.414; const g = new THREE.PlaneGeometry(w, h, 40, 56); const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const u = x / w + 0.5, v = y / h + 0.5;
      p.setZ(i, curl * (Math.pow(Math.abs(u - 0.5) * 2, 3) * 0.6 + Math.pow(Math.max(0, v - 0.75) * 4, 2) * 0.5 + 0.15 * Math.sin(u * 3.1 + v * 2))); }
    g.computeVertexNormals(); return g;
  }, [w, curl]);
  return <mesh geometry={geo} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow><meshStandardMaterial map={tex} roughness={0.85} side={THREE.DoubleSide} /></mesh>;
};

/** Wooden rubber stamp: lathe handle, block, red rubber. `press` 0..1 = height above paper (0 = touching). */
const RubberStamp: React.FC<{ y: number; squash: number }> = ({ y, squash }) => {
  const handle = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.1, 0], [0.11, 0.05], [0.07, 0.12], [0.06, 0.3], [0.12, 0.42], [0.13, 0.5], [0.08, 0.56], [0, 0.57]].map(([a, b]) => new THREE.Vector2(a, b)), 40), []);
  return (
    <group position={[0, y, 0]} scale={[1 + squash * 0.03, 1 - squash * 0.05, 1 + squash * 0.03]}>
      <mesh position={[0, 0.025, 0]} castShadow><boxGeometry args={[0.62, 0.05, 0.34]} /><meshStandardMaterial color="#8f1f26" roughness={0.6} /></mesh>
      <mesh position={[0, 0.1, 0]} castShadow><boxGeometry args={[0.66, 0.1, 0.38]} /><meshStandardMaterial color="#6b4527" roughness={0.45} metalness={0.05} /></mesh>
      <mesh geometry={handle} position={[0, 0.15, 0]} castShadow><meshStandardMaterial color="#7a5232" roughness={0.35} /></mesh>
    </group>
  );
};

export const DocDesk3D: React.FC<{
  f: number; cam: Cam; stampAt?: number; stampPos?: [number, number]; stampText?: string[]; docW?: number; exposure?: number;
}> = ({ f, cam, stampAt = 30, stampPos = [0.38, 0.5], stampText = ["С 1.11.2026", "ВСТУПИЛ В СИЛУ"], docW = 2.1, exposure = 1.05 }) => {
  const wood = useTex("hg/tex/wood_diff.jpg", true, 2), nor = useTex("hg/tex/wood_nor.jpg", false, 2), rough = useTex("hg/tex/wood_rough.jpg", false, 2);
  const cover = useMemo(() => canvasTex(1400, 1980, drawStandardCover), []);
  const ink = useMemo(() => canvasTex(900, 420, (g, W, H) => {
    g.clearRect(0, 0, W, H); g.strokeStyle = g.fillStyle = "rgba(196,40,48,0.92)"; g.lineWidth = 22; g.beginPath(); (g as any).roundRect(16, 16, W - 32, H - 32, 40); g.stroke();
    g.lineWidth = 6; g.beginPath(); (g as any).roundRect(46, 46, W - 92, H - 92, 26); g.stroke();
    g.textAlign = "center"; g.font = "900 120px Montserrat, sans-serif"; g.fillText(stampText[0], W / 2, H * 0.5);
    g.font = "800 62px Montserrat, sans-serif"; g.fillText(stampText[1] ?? "", W / 2, H * 0.8);
    g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.8})`; g.fillRect(Math.random() * W, Math.random() * H, 3, 3); }
  }), [stampText.join("|")]);
  // stamp motion: comes down from above (ease-in), squashes 4 frames, lifts and leaves frame
  const down = interpolate(f, [stampAt - 14, stampAt], [1.6, 0], { ...clamp, easing: ease.in });
  const up = interpolate(f, [stampAt + 5, stampAt + 20], [0, 4.5], { ...clamp, easing: ease.in });
  const sy = f < stampAt + 5 ? down : up;
  const squash = f >= stampAt && f < stampAt + 5 ? Math.sin(((f - stampAt) / 5) * Math.PI) : 0;
  const inkO = f >= stampAt ? 1 : 0;
  const h = docW * 1.414;
  const sx = (stampPos[0] - 0.5) * docW, sz = (stampPos[1] - 0.5) * h;
  return (
    <>
      <CameraRig {...cam} />
      <GLSetup exposure={exposure} />
      <StudioEnv intensity={0.55} room="room" />
      <ambientLight intensity={0.12} color="#ffe6c8" />
      <spotLight position={[-2.6, 4.2, 1.6]} angle={0.75} penumbra={0.85} intensity={60} distance={14} decay={2} color="#ffd9a8" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-radius={6} />
      <directionalLight position={[3, 2.5, -3]} intensity={0.35} color="#bcd4ff" />
      <mesh rotation={[-Math.PI / 2, 0, 0.12]} receiveShadow position={[0, -0.003, 0]}>
        <planeGeometry args={[14, 9]} />
        <meshStandardMaterial map={wood} normalMap={nor} roughnessMap={rough} roughness={0.8} normalScale={[0.6, 0.6] as any} />
      </mesh>
      <group rotation={[0, -0.09, 0]}>
        <Paper w={docW} tex={cover} />
        {/* a second sheet under it for thickness */}
        <mesh rotation={[-Math.PI / 2, 0, 0.03]} position={[0.04, -0.002, 0.03]} receiveShadow><planeGeometry args={[docW, h]} /><meshStandardMaterial color={HG.paperShade} roughness={0.9} /></mesh>
        <mesh rotation={[-Math.PI / 2, 0, -0.12]} position={[sx, 0.012, sz]} visible={inkO > 0}>
          <planeGeometry args={[0.6 * 1.18, 0.28 * 1.18]} /><meshBasicMaterial map={ink} transparent depthWrite={false} toneMapped={false} opacity={0.9} />
        </mesh>
        <group position={[sx, 0.01, sz]} rotation={[0, -0.12, 0]} visible={f < stampAt + 20}><RubberStamp y={sy} squash={squash} /></group>
      </group>
    </>
  );
};
