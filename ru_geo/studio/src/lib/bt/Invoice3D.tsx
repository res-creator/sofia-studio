// SP1 «КВИТАНЦИЯ» in real 3D (copy of the desk/paper/stamp approach of lib/hg/Doc3D.tsx, own content): a warm-lit PBR wood desk
// (Poly Haven CC0 wood, hard-linked to public/bt/tex/), a kraft envelope, our FAKE invoice (drawInvoice canvas texture) that slides
// out of it, and a rubber stamp «ВЫДУМАНО» that slams down and leaves a grainy red imprint.
//   <ThreeCanvas width={1920} height={1080}><InvoiceDesk3D f={f} cam={cam} slide={0..1} shown={rows} total="2 100 ₽" stampAt={..} /></ThreeCanvas>
// World: desk plane y=0, the invoice lies centred at the origin, A4-ish (docW × 1.414 docW), its top edge toward −z.
import React, { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { continueRender, delayRender, interpolate, staticFile } from "remotion";
import { CameraRig, type Cam } from "../three/CameraRig";
import { GLSetup, StudioEnv } from "../three/env";
import { ease } from "../theme";
import { BT, clamp } from "./theme";
import { drawInvoice, type InvRow } from "./Invoice";
import { useFontGate } from "./fontGate";

const texCache = new Map<string, THREE.Texture>();
/** Texture from public/ that blocks the frame until decoded and forces a redraw (same pattern as lib/hg/Doc3D useTex). */
export function useTex(file: string, srgb = true, repeat = 1) {
  const { invalidate, advance } = useThree() as any;
  return useMemo(() => {
    const key = `${file}|${srgb}|${repeat}`;
    if (texCache.has(key)) return texCache.get(key)!;
    const h = delayRender(`tex ${file}`, { timeoutInMilliseconds: 60000 });
    const done = () => { try { invalidate(); advance(performance.now()); } catch {} requestAnimationFrame(() => requestAnimationFrame(() => continueRender(h))); };
    const t = new THREE.TextureLoader().load(staticFile(file), done, undefined, () => continueRender(h));
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat * 0.66); t.anisotropy = 8;
    texCache.set(key, t); return t;
  }, [file, srgb, repeat]);
}

/** Canvas texture redrawn whenever `key` changes (after the fonts are ready). */
export function useCanvasTex(W: number, H: number, key: string, draw: (g: CanvasRenderingContext2D, W: number, H: number) => void) {
  const ready = useFontGate();
  const { invalidate, advance } = useThree() as any;
  const { tex, g } = useMemo(() => {
    const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d")!;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { tex: t, g };
  }, [W, H]);
  // draw → upload → force one more GL render → only then release the frame (otherwise the page renders black on a still)
  useLayoutEffect(() => {
    if (!ready) return;
    const h = delayRender(`canvas tex ${key}`, { timeoutInMilliseconds: 60000 });
    g.clearRect(0, 0, W, H); draw(g, W, H); tex.needsUpdate = true;
    try { invalidate(); advance(performance.now()); } catch {}
    requestAnimationFrame(() => { try { advance(performance.now()); } catch {} requestAnimationFrame(() => continueRender(h)); });
  }, [ready, key]);
  return tex;
}

const Paper: React.FC<{ w: number; tex: THREE.Texture; curl?: number }> = ({ w, tex, curl = 0.03 }) => {
  const geo = useMemo(() => {
    const h = w * 1.414; const g = new THREE.PlaneGeometry(w, h, 40, 56); const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const u = x / w + 0.5, v = y / h + 0.5;
      p.setZ(i, curl * (Math.pow(Math.abs(u - 0.5) * 2, 3) * 0.6 + Math.pow(Math.max(0, v - 0.75) * 4, 2) * 0.5 + 0.15 * Math.sin(u * 3.1 + v * 2))); }
    g.computeVertexNormals(); return g;
  }, [w, curl]);
  return <mesh geometry={geo} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow><meshStandardMaterial map={tex} roughness={0.85} side={THREE.DoubleSide} /></mesh>;
};

/** Kraft envelope lying flat, open flap folded back (window-less, no printed marks). */
const Envelope: React.FC<{ w: number }> = ({ w }) => {
  const h = w * 0.62;
  const flap = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h * 0.55); s.lineTo(-w / 2, 0); return new THREE.ShapeGeometry(s); }, [w]);
  return (
    <group>
      <mesh position={[0, 0.012, 0]} castShadow receiveShadow><boxGeometry args={[w, 0.024, h]} /><meshStandardMaterial color="#C9A877" roughness={0.9} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.026, -h / 2]} geometry={flap}><meshStandardMaterial color="#BB9966" roughness={0.9} side={THREE.DoubleSide} /></mesh>
    </group>
  );
};

/** Wooden rubber stamp (handle + block + red rubber). */
const RubberStamp: React.FC<{ y: number; squash: number }> = ({ y, squash }) => {
  const handle = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.1, 0], [0.11, 0.05], [0.07, 0.12], [0.06, 0.3], [0.12, 0.42], [0.13, 0.5], [0.08, 0.56], [0, 0.57]].map(([a, b]) => new THREE.Vector2(a, b)), 40), []);
  return (
    <group position={[0, y, 0]} scale={[1 + squash * 0.03, 1 - squash * 0.05, 1 + squash * 0.03]}>
      <mesh position={[0, 0.025, 0]} castShadow><boxGeometry args={[0.9, 0.05, 0.34]} /><meshStandardMaterial color="#8f1f26" roughness={0.6} /></mesh>
      <mesh position={[0, 0.1, 0]} castShadow><boxGeometry args={[0.94, 0.1, 0.38]} /><meshStandardMaterial color="#6b4527" roughness={0.45} metalness={0.05} /></mesh>
      <mesh geometry={handle} position={[0, 0.15, 0]} castShadow><meshStandardMaterial color="#7a5232" roughness={0.35} /></mesh>
    </group>
  );
};

export const InvoiceDesk3D: React.FC<{
  f: number; cam: Cam; slide?: number; shown?: number; total?: string; rows?: InvRow[]; name?: string; stampAt?: number; docW?: number; exposure?: number;
  envelope?: boolean; children?: React.ReactNode;
}> = ({ f, cam, slide = 1, shown = 4, total, rows, name, stampAt = 99999, docW = 2.0, exposure = 1.05, envelope = true, children }) => {
  const wood = useTex("bt/tex/wood_diff.jpg", true, 2), nor = useTex("bt/tex/wood_nor.jpg", false, 2), rough = useTex("bt/tex/wood_rough.jpg", false, 2);
  const page = useCanvasTex(1000, 1414, `${shown}|${total}|${name}|${(rows ?? []).length}`, (g, W, H) => drawInvoice(g, W, H, { rows, shown, total, name }));
  const ink = useCanvasTex(1000, 340, "ink", (g, W, H) => {
    g.strokeStyle = g.fillStyle = "rgba(196,40,48,0.92)"; g.lineWidth = 22; g.beginPath(); (g as any).roundRect(16, 16, W - 32, H - 32, 40); g.stroke();
    g.lineWidth = 6; g.beginPath(); (g as any).roundRect(46, 46, W - 92, H - 92, 26); g.stroke();
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = "900 150px Montserrat, sans-serif"; g.fillText("ВЫДУМАНО", W / 2, H / 2 + 6);
    g.globalCompositeOperation = "destination-out"; let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(0,0,0,${r() * 0.8})`; g.fillRect(r() * W, r() * H, 3, 3); }
  });
  const h = docW * 1.414;
  const down = interpolate(f, [stampAt - 12, stampAt], [1.6, 0], { ...clamp, easing: ease.in });
  const up = interpolate(f, [stampAt + 5, stampAt + 18], [0, 4.5], { ...clamp, easing: ease.in });
  const sy = f < stampAt + 5 ? down : up;
  const squash = f >= stampAt && f < stampAt + 5 ? Math.sin(((f - stampAt) / 5) * Math.PI) : 0;
  // the invoice slides out of the envelope toward +z (viewer); slide 0 = inside, 1 = fully out and lying flat
  const pz = (1 - slide) * -h * 0.62, py = 0.03 + (1 - slide) * 0.01;
  return (
    <>
      <CameraRig {...cam} />
      <GLSetup exposure={exposure} />
      <StudioEnv intensity={0.55} room="room" />
      <ambientLight intensity={0.14} color="#ffe6c8" />
      <spotLight position={[-2.6, 4.4, 1.8]} angle={0.8} penumbra={0.85} intensity={65} distance={14} decay={2} color="#ffd9a8" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-radius={6} />
      <directionalLight position={[3, 2.5, -3]} intensity={0.35} color="#bcd4ff" />
      <mesh rotation={[-Math.PI / 2, 0, 0.12]} receiveShadow position={[0, -0.003, 0]}>
        <planeGeometry args={[16, 10]} />
        <meshStandardMaterial map={wood} normalMap={nor} roughnessMap={rough} roughness={0.8} normalScale={[0.6, 0.6] as any} />
      </mesh>
      <group rotation={[0, -0.08, 0]}>
        {envelope && <group position={[0.1, 0, -h * 0.55]} rotation={[0, 0.05, 0]}><Envelope w={docW * 1.25} /></group>}
        <group position={[0, py, pz]}><Paper w={docW} tex={page} /></group>
        <mesh rotation={[-Math.PI / 2, 0, -0.1]} position={[0.05, py + 0.012, pz + h * 0.06]} visible={f >= stampAt}>
          <planeGeometry args={[1.5, 0.51]} /><meshBasicMaterial map={ink} transparent depthWrite={false} toneMapped={false} opacity={0.9} />
        </mesh>
        <group position={[0.05, py, pz + h * 0.06]} rotation={[0, -0.1, 0]} visible={f >= stampAt - 12 && f < stampAt + 18}><RubberStamp y={sy} squash={squash} /></group>
      </group>
      {children}
    </>
  );
};
/** Paper colour for 2D overlays near the 3D page. */
export const INVOICE_PAPER = BT.paper;
