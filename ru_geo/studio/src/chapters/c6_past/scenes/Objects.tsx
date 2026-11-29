import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import { useTex } from "../../../lib/b4/tex";
import { WorldGrade } from "../../../lib/Grade";
import { CameraRig, project, type Cam } from "../../../lib/three/CameraRig";
import { GLSetup } from "../../../lib/three/env";
import { Hdri } from "../../../lib/three/Hdri";
import { SourceCredit } from "../../../lib/Type";
import { LENS, LeeuwenhoekMicroscope } from "../../../lib/b4/Microscope";
import { Dust } from "../../../lib/b4/Paper";
import { clamp, lerp3, ramp, type V3 } from "../../../lib/b4/util";
import { C, FONT, PAPER, ease } from "../../../lib/theme";
import { HistCaption } from "./History";

/** Callout pinned to a projected 3D point: dot + elbow leader + label (draws on). */
const Pin: React.FC<{ p: { x: number; y: number }; label: string; start: number; dx: number; dy: number; f: number; out?: number; size?: number }> = ({ p, label, start, dx, dy, f, out = 1e9, size = 54 }) => {
  const k = ramp(f, start, 10), t = ramp(f, start + 6, 10), o = 1 - ramp(f, out, 8);
  const ex = p.x + dx * k, ey = p.y + dy * k;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", filter: "drop-shadow(0 2px 6px rgba(0,0,0,.7))" }}>
        <circle cx={p.x} cy={p.y} r={9 + 4 * Math.sin(f / 5)} fill="none" stroke={C.lime} strokeWidth={4} opacity={k} />
        <circle cx={p.x} cy={p.y} r={5} fill={C.lime} opacity={k} />
        <path d={`M${p.x} ${p.y}L${ex} ${ey}H${ex + Math.sign(dx || 1) * 60 * t}`} stroke="#fff" strokeWidth={4} fill="none" />
      </svg>
      <div style={{ position: "absolute", left: ex + (dx >= 0 ? 72 : -72), top: ey, transform: `translate(${dx >= 0 ? 0 : -100}%, -50%)`, fontFamily: FONT.head, fontWeight: 900, fontSize: size,
        color: "#fff", whiteSpace: "nowrap", textShadow: "0 4px 16px rgba(0,0,0,.85)", clipPath: dx >= 0 ? `inset(-20% ${(1 - t) * 100}% -20% 0)` : `inset(-20% 0 -20% ${(1 - t) * 100}%)` }}>{label}</div>
    </div>
  );
};

// 6.06 «Свои микроскопы Левенгук делал сам: крошечная линза в металлической пластинке, которую держали у самого глаза.»
// A real-looking brass microscope (hammered PBR + HDRI) turns in the warm window light; callouts on the lens and the plate;
// on «у самого глаза» the camera pushes right up to the bead, which lights up like a window.
// local voice: «делал сам» 69 · «крошечная линза» 79–113 · «в металлической пластинке» 125–150 · «у самого глаза» 205–225.
const CAMS: { f: number; c: Cam }[] = [
  { f: 0, c: { pos: [-4.2, 1.6, 7.6], target: [0.1, -0.2, 0], fov: 32 } },
  { f: 110, c: { pos: [-1.6, 1.2, 8.6], target: [0, 0.1, 0], fov: 32 } },
  { f: 185, c: { pos: [1.4, 1.3, 7.4], target: [0, 0.5, 0], fov: 32 } },
  { f: 250, c: { pos: [0.05, 1.47, 0.95], target: [0, 1.45, 0], fov: 32 } },
];
const camAt = (f: number): Cam => {
  let i = 0; while (i < CAMS.length - 2 && f > CAMS[i + 1].f) i++;
  const a = CAMS[i], b = CAMS[i + 1];
  const k = ease.inOut(interpolate(f, [a.f, b.f], [0, 1], clamp));
  return { pos: lerp3(a.c.pos, b.c.pos, k), target: lerp3(a.c.target, b.c.target, k), fov: 32 };
};
export const Microscope: React.FC = () => {
  const f = useCurrentFrame();
  const cam = camAt(f);
  const spin = interpolate(f, [0, 175], [2.45, -0.05], { ...clamp, easing: ease.inOut });
  const lensP = project([Math.sin(spin) * 0.0 + LENS[0], LENS[1], 0.1], { ...cam }); // lens sits on the rotation axis
  const plateP = project([Math.cos(spin) * -0.75, -0.6, Math.sin(spin) * 0.75 + 0.06], cam);
  const glow = interpolate(f, [180, 245], [0.35, 1], clamp);
  const white = interpolate(f, [228, 250], [0, 0.85], clamp);
  return (
    <WorldGrade world="warm" id="c6f" top={<>
      <Pin p={lensP} label="ЛИНЗА" start={82} dx={-170} dy={-120} f={f} out={185} />
      <Pin p={plateP} label="МЕТАЛЛИЧЕСКАЯ ПЛАСТИНКА" start={124} dx={160} dy={130} f={f} out={185} size={48} />
      <HistCaption kicker="ДЕЛАЛ САМ" text="микроскоп Левенгука" x={110} y={110} start={40} size={58} />
      <div style={{ position: "absolute", inset: 0, opacity: ramp(f, 200, 12) * (1 - ramp(f, 238, 8)) }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 72, color: "#fff", textShadow: "0 6px 22px rgba(0,0,0,.8)" }}>
          держали <span style={{ color: C.lime }}>у самого глаза</span></div>
      </div>
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${lensP.x}px ${lensP.y}px, rgba(255,246,220,${white}) 0%, rgba(255,226,170,${white * 0.6}) 25%, rgba(255,200,120,0) 60%)` }} />
    </>}>
      {/* the room: Delft through a window, defocused far behind the instrument */}
      <AbsoluteFill style={{ filter: "blur(22px) brightness(.55) saturate(.9)", transform: `scale(1.25) translateX(${-f * 0.4}px)` }}>
        <Img src={staticFile("img/b4/delft169.jpg")} style={{ width: 1920, height: 1080, objectFit: "cover" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 70% at 55% 45%, rgba(40,22,8,0) 0%, rgba(18,10,4,.75) 80%)" }} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} near={0.02} far={200} />
        <GLSetup exposure={1.05} />
        <Hdri file="brown_photostudio_02_1k.hdr" intensity={1.25} rotation={1.6} />
        <directionalLight position={[-5, 6, 4]} intensity={2.2} color="#ffd9a0" />
        <directionalLight position={[5, 2, -4]} intensity={1.4} color="#fff2dc" />
        <group rotation={[0.05, spin, 0]}><LeeuwenhoekMicroscope glow={glow} /></group>
      </ThreeCanvas>
      <Dust n={50} seed="d5" opacity={0.5} />
    </WorldGrade>
  );
};

// 6.07 «Увидеть что-то настолько мелкое мог только тот, кто умел шлифовать стекло лучше всех в округе, а таких было немного.»
// The same glass bead, now huge, rolls across Blaeu's 1649 map of Delft and really refracts it (three.js transmission);
// «лучше всех в округе» — the lens gets the lime ring; «таких было немного» — the rest of the town dims.
// local: «шлифовать стекло» 113–135 · «лучше всех в округе» 141–173 · «а таких было немного» 196–222.
const MapPlane: React.FC = () => {
  const map = useMemo(() => {
    const h = delayRender("blaeu");
    const t = new THREE.TextureLoader().load(staticFile("img/b4/blaeu.jpg"), () => continueRender(h), undefined, () => continueRender(h));
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }, []);
  const mat = useMemo(() => map && new THREE.MeshStandardMaterial({ map, roughness: 0.85, metalness: 0 }), [map]);
  if (!mat) return null;
  return <mesh material={mat} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[2.6 * 3.2, 2.045 * 3.2]} /></mesh>;
};
export const LensMap: React.FC = () => {
  const f = useCurrentFrame();
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.02, transmission: 1, thickness: 1.6, ior: 1.52, envMapIntensity: 1.4, clearcoat: 1, attenuationColor: new THREE.Color("#f2fbff"), attenuationDistance: 6 }), []);
  const k = interpolate(f, [0, 248], [0, 1], { ...clamp, easing: ease.inOut });
  const lens: V3 = [-0.9 + 2.0 * k, 0.75, 0.5 - 0.6 * k]; // rolls across the town (map plane = y 0)
  const cam: Cam = { pos: [lens[0] - 0.4, 4.2 - 0.6 * k, lens[2] + 3.6 - 0.3 * k], target: [lens[0] + 0.5, 0, lens[2] - 0.6], fov: 34 };
  const lp = project(lens, cam);
  const ring = ramp(f, 142, 12, ease.back);
  const dim = ramp(f, 196, 20, ease.inOut);
  const r = 200 * (cam.pos[1] > 0 ? 4.6 / Math.hypot(cam.pos[0] - lens[0], cam.pos[1] - lens[1], cam.pos[2] - lens[2]) : 1);
  return (
    <WorldGrade world="paper" amount={0.35} id="c6g" top={<>
      <AbsoluteFill style={{ background: `radial-gradient(circle ${r * 1.5}px at ${lp.x}px ${lp.y}px, rgba(0,0,0,0) 60%, rgba(14,8,3,${0.72 * dim}) 100%)` }} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", filter: "drop-shadow(0 0 10px rgba(215,224,18,.6))" }}>
        {ring > 0 && <circle cx={lp.x} cy={lp.y} r={r * (1.35 - 0.15 * ring)} fill="none" stroke={C.lime} strokeWidth={7} opacity={Math.min(1, ring)} />}
      </svg>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(14,8,3,.75) 0%, rgba(14,8,3,0) 40%), linear-gradient(0deg, rgba(14,8,3,.7) 0%, rgba(14,8,3,0) 35%)" }} />
      <HistCaption kicker="РЕМЕСЛО" text="шлифовать стекло" x={110} y={110} start={108} size={66} />
      <div style={{ position: "absolute", left: 110, top: 300, opacity: ramp(f, 146, 10), fontFamily: FONT.head, fontWeight: 900, fontSize: 66, color: C.lime, textShadow: "0 6px 20px rgba(0,0,0,.85)" }}>лучше всех в округе</div>
      <div style={{ position: "absolute", right: 110, bottom: 120, textAlign: "right", opacity: ramp(f, 198, 12), transform: `translateY(${(1 - ramp(f, 198, 12)) * 20}px)` }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 34, letterSpacing: 5, color: PAPER.warm }}>ТАКИХ БЫЛО</div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 110, color: "#fff", lineHeight: 1, textShadow: "0 8px 26px rgba(0,0,0,.8)" }}>НЕМНОГО</div>
      </div>
      <SourceCredit text="Йоан Блау, план Делфта, 1649 · общественное достояние" />
    </>}>
      <AbsoluteFill style={{ background: "#1a1008" }} />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} near={0.05} far={100} />
        <GLSetup exposure={1.0} />
        <Hdri file="brown_photostudio_02_1k.hdr" intensity={0.9} rotation={0.4} />
        <directionalLight position={[-4, 7, 3]} intensity={2.4} color="#ffe0b0" castShadow />
        <MapPlane />
        <mesh material={glass} position={lens} rotation={[0, 0, -k * 6]} castShadow><sphereGeometry args={[0.75, 96, 64]} /></mesh>
      </ThreeCanvas>
      <Dust n={40} seed="d6" opacity={0.45} />
    </WorldGrade>
  );
};
