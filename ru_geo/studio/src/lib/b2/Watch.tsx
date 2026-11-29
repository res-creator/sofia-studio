import { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { useGltf } from "./assets";

/**
 * Real PBR pocket watch (Poly Haven «Pocket Watch» by PierreB3D, CC0; public/models/b2/pocket_watch, 2k textures) with OUR dial:
 * a disc with a canvas texture sits on the original dial (so the face can be repainted per frame: clock → 28-day cycle dial,
 * glowing arcs on the emissive map), and the three hands rotate. Model units ×K (K=40 → watch radius ≈ 1.15).
 *   <Watch paint={(g,S)=>…} glow={(g,S)=>…} paintKey={key} hands={{ h: deg, m: deg, s: deg }} />  (angles clockwise from 12)
 * The watch faces +z. The dial disc radius in world units is DIAL_R.
 */
export const K = 40;
export const DIAL_R = 0.0252 * K;
const REST = { h: 147, m: 305.5, s: 30 }; // rest angles of the model's hands (clockwise from 12, measured from mesh bounds)
const SZ = 1024;

export type Painter = (g: CanvasRenderingContext2D, S: number) => void;

function useCanvasTex(paint: Painter | undefined, key: string, srgb: boolean) {
  const { cv, tex } = useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = cv.height = SZ;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; tex.anisotropy = 8;
    return { cv, tex };
  }, [srgb]);
  useMemo(() => {
    const g = cv.getContext("2d")!; g.save(); g.clearRect(0, 0, SZ, SZ);
    if (!srgb) { g.fillStyle = "#000"; g.fillRect(0, 0, SZ, SZ); }
    paint?.(g, SZ); g.restore(); tex.needsUpdate = true;
  }, [key, paint ? 1 : 0]);
  return tex;
}

export const Watch: React.FC<{
  paint: Painter; glow?: Painter; paintKey: string; hands?: { h: number; m: number; s: number }; handsOpacity?: number; glass?: number; glowGain?: number;
  shadow?: boolean;
}> = ({ paint, glow, paintKey, hands = { h: 300, m: 60, s: 0 }, handsOpacity = 1, glass = 0.1, glowGain = 2.2 }) => {
  const scene = useGltf("models/b2/pocket_watch/pocket_watch.gltf");
  const { advance, invalidate } = useThree() as any;
  useLayoutEffect(() => { if (scene) { invalidate(); try { advance(performance.now()); } catch {} } }, [scene]);
  const map = useCanvasTex(paint, paintKey, true);
  const emi = useCanvasTex(glow, paintKey, false);
  const dialMat = useMemo(() => new THREE.MeshPhysicalMaterial({ map, emissiveMap: emi, emissive: new THREE.Color("#ffffff"), emissiveIntensity: glowGain,
    roughness: 0.32, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.15, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), [map, emi]);
  dialMat.emissiveIntensity = glowGain;
  if (scene && scene.userData.glass !== glass) {
    scene.userData.glass = glass;
    scene.traverse((o: any) => {
      if (!o.isMesh) return;
      if (o.material?.name === "pocket_watch_glass" || o.userData.isGlass) {
        // cheap glass (no transmission pass under software GL): thin clear coat that still mirrors the HDRI
        o.userData.isGlass = true;
        o.material = new THREE.MeshPhysicalMaterial({ color: "#ffffff", transparent: true, opacity: glass, roughness: 0.04, metalness: 0, clearcoat: 1, envMapIntensity: 2.2, depthWrite: false });
        o.renderOrder = 5;
      }
    });
  }
  // applied during render (not in an effect) so the very frame that is rendered already has the hands in place
  if (scene) {
    const set = (name: string, deg: number, rest: number) => {
      const o = scene.getObjectByName(name); if (!o) return;
      o.rotation.set(0, 0, -((deg - rest) * Math.PI) / 180); o.updateMatrix();
      o.traverse((m: any) => { if (m.isMesh) { m.material.transparent = handsOpacity < 1; m.material.opacity = handsOpacity; m.visible = handsOpacity > 0.01; } });
    };
    set("pocket_watch_hand_hours", hands.h, REST.h); set("pocket_watch_hand_minutes", hands.m, REST.m); set("pocket_watch_hand_secondes", hands.s, REST.s);
  }
  if (!scene) return null;
  return (
    <group scale={K}>
      <primitive object={scene} />
      <mesh position={[0, 0, 0.0041]} material={dialMat} receiveShadow><circleGeometry args={[0.0252, 128]} /></mesh>
    </group>
  );
};

// ---------------- dial painters ----------------
const INK = "#1b1611";
/** Cream enamel base with a soft radial falloff and fine grain (painted once per key). */
const enamelCache = new Map<string, HTMLCanvasElement>();
export function paintEnamel(g: CanvasRenderingContext2D, S: number, tint = "#f3ecdc") {
  const key = `${S}${tint}`;
  if (!enamelCache.has(key)) {
    const cv = document.createElement("canvas"); cv.width = cv.height = S; const e = cv.getContext("2d")!; const c = S / 2;
    const gr = e.createRadialGradient(c * 0.85, c * 0.8, S * 0.05, c, c, S * 0.52);
    gr.addColorStop(0, tint); gr.addColorStop(0.75, "#e9dfc8"); gr.addColorStop(1, "#c9bb9c");
    e.fillStyle = gr; e.fillRect(0, 0, S, S);
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 9000; i++) { e.fillStyle = `rgba(${rnd() < 0.5 ? "60,45,20" : "255,255,255"},${0.025 + rnd() * 0.03})`; e.fillRect(rnd() * S, rnd() * S, 1.5, 1.5); }
    enamelCache.set(key, cv);
  }
  g.drawImage(enamelCache.get(key)!, 0, 0);
}
/** Classic stopwatch face: 60 ticks, bold 5-s bars, numerals 5…60, inner track. `alpha` lets the face fade during a morph. */
export function paintClockFace(g: CanvasRenderingContext2D, S: number, alpha = 1) {
  const c = S / 2; g.save(); g.globalAlpha = alpha; g.translate(c, c);
  g.strokeStyle = INK; g.lineCap = "butt";
  g.lineWidth = 5; g.beginPath(); g.arc(0, 0, S * 0.47, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 2; g.beginPath(); g.arc(0, 0, S * 0.455, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 300; i++) {
    const a = (i / 300) * Math.PI * 2, big = i % 25 === 0, mid = i % 5 === 0;
    const r0 = S * (big ? 0.39 : mid ? 0.42 : 0.437), r1 = S * 0.455;
    g.lineWidth = big ? 9 : mid ? 3.5 : 1.4;
    g.beginPath(); g.moveTo(Math.sin(a) * r0, -Math.cos(a) * r0); g.lineTo(Math.sin(a) * r1, -Math.cos(a) * r1); g.stroke();
  }
  g.fillStyle = INK; g.font = `800 ${S * 0.07}px Montserrat`; g.textAlign = "center"; g.textBaseline = "middle";
  for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2, r = S * 0.33; g.fillText(String(i * 5), Math.sin(a) * r, -Math.cos(a) * r); }
  // small seconds sub-dial ring
  g.lineWidth = 2.5; g.beginPath(); g.arc(0, S * 0.17, S * 0.085, 0, Math.PI * 2); g.stroke();
  g.restore();
}
/** 28-day cycle face: 28 day ticks with day numbers, inner track; day 1 at 12 o'clock, clockwise. */
export const dayAngle = (d: number) => ((d - 1) / 28) * Math.PI * 2; // radians clockwise from 12, centre of day d at d-0.5
export function paintCycleFace(g: CanvasRenderingContext2D, S: number, alpha = 1, opt: { dim?: number[]; ovu?: number } = {}) {
  const c = S / 2; g.save(); g.globalAlpha = alpha; g.translate(c, c);
  g.strokeStyle = INK; g.fillStyle = INK;
  g.lineWidth = 5; g.beginPath(); g.arc(0, 0, S * 0.47, 0, Math.PI * 2); g.stroke();
  for (let d = 0; d < 28; d++) {
    const a = (d / 28) * Math.PI * 2;
    g.lineWidth = 5; g.beginPath(); g.moveTo(Math.sin(a) * S * 0.405, -Math.cos(a) * S * 0.405); g.lineTo(Math.sin(a) * S * 0.47, -Math.cos(a) * S * 0.47); g.stroke();
    const am = ((d + 0.5) / 28) * Math.PI * 2;
    g.font = `800 ${S * 0.036}px Montserrat`; g.textAlign = "center"; g.textBaseline = "middle";
    g.save(); g.translate(Math.sin(am) * S * 0.437, -Math.cos(am) * S * 0.437); g.rotate(am); g.fillText(String(d + 1), 0, 0); g.restore();
  }
  g.lineWidth = 2; g.beginPath(); g.arc(0, 0, S * 0.405, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, S * 0.25, 0, Math.PI * 2); g.stroke();
  g.restore();
}
/** Glowing arc on the emissive map between day positions a..b (days, fractional), at radius band [r0,r1] (fractions of S). */
export function arc(g: CanvasRenderingContext2D, S: number, a: number, b: number, r0: number, r1: number, color: string, alpha = 1) {
  if (b <= a || alpha <= 0) return;
  const c = S / 2, A = (a / 28) * Math.PI * 2 - Math.PI / 2, B = (b / 28) * Math.PI * 2 - Math.PI / 2;
  g.save(); g.globalAlpha = alpha; g.fillStyle = color;
  g.beginPath(); g.arc(c, c, S * r1, A, B); g.arc(c, c, S * r0, B, A, true); g.closePath(); g.fill(); g.restore();
}

/** World point on a FACE-UP watch (group at [0, WATCH_Y, 0], rotation [-π/2, 0, 0], no spin): day d (fractional, 0 = 12 o'clock,
 *  clockwise seen from above), radius as a fraction of the dial radius, height h above the dial. */
export const WATCH_Y = 0.32;
export const DIAL_TOP = WATCH_Y + 0.0041 * K;
export function dialPoint(day: number, rFrac: number, h = 0): [number, number, number] {
  const a = (day / 28) * Math.PI * 2, r = rFrac * DIAL_R;
  return [Math.sin(a) * r, DIAL_TOP + h, -Math.cos(a) * r];
}
