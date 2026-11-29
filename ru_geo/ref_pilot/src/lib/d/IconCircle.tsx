import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { GraphiteBackground, Grain, Vignette } from "../Backgrounds";
import { CameraRig } from "../three/CameraRig";
import { GLSetup, StudioEnv } from "../three/env";
import { RopeCoil } from "../three/Scales";
import { OutlineGlyphs } from "../Type";
import { C, ease } from "../theme";
import { Mark, TypedWord } from "./overlays";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PX = 1080 / (2 * 10 * Math.tan((15 * Math.PI) / 180)); // px per world unit at z=0 (camera z=10, fov 30)
const W = (x: number, y: number): [number, number, number] => [(x - 960) / PX, (540 - y) / PX, 0];

/** 3D icon: pile foundation (concrete pile under a pile cap). Matte-satin concrete. */
export const PileIcon: React.FC = () => {
  const conc = useMemo(() => new THREE.MeshStandardMaterial({ color: "#c9c3b8", roughness: 0.78, metalness: 0.02 }), []);
  const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: "#8b939b", roughness: 0.4, metalness: 0.8 }), []);
  return (
    <group>
      <mesh material={conc} position={[0, 0.32, 0]}><boxGeometry args={[0.78, 0.16, 0.5]} /></mesh>
      {[-0.22, 0.22].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh material={conc} position={[0, -0.1, 0]}><cylinderGeometry args={[0.1, 0.1, 0.68, 32]} /></mesh>
          <mesh material={conc} position={[0, -0.5, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.1, 0.14, 32]} /></mesh>
        </group>
      ))}
      {[-0.28, -0.1, 0.1, 0.28].map((x) => <mesh key={x} material={steel} position={[x, 0.47, 0]}><cylinderGeometry args={[0.012, 0.012, 0.16, 8]} /></mesh>)}
    </group>
  );
};

/** 3D icon: wind vortex — a funnel spiral tube, teal to white. */
export const VortexIcon: React.FC = () => {
  const geo = useMemo(() => {
    class Sp extends THREE.Curve<THREE.Vector3> {
      constructor() { super(); }
      getPoint(t: number, o = new THREE.Vector3()) { const a = t * Math.PI * 2 * 3.2, r = 0.42 - 0.34 * t; return o.set(Math.cos(a) * r, 0.42 - t * 0.9, Math.sin(a) * r); }
    }
    return new THREE.TubeGeometry(new Sp(), 300, 0.035, 10, false);
  }, []);
  return <mesh geometry={geo}><meshStandardMaterial color="#7fe3e2" roughness={0.38} metalness={0.15} emissive={C.teal} emissiveIntensity={0.15} /></mesh>;
};

type Slot = { x: number; y: number; label: string; icon: React.ReactNode };

/**
 * Г18 «Круг из иконок» (ref 19:15, 30:45) for the three barriers: dashed ring on graphite, three dark plates with white rims
 * clockwise (top «вес» — pile, lower-right «ветер» — vortex, lower-left «трос» — rope coil), outline «3» in the centre.
 * `appear` animates the plates in clockwise (0.27 s apart); `checks` adds teal ticks; `ropeRed` turns the rope plate crimson;
 * `promised` adds a dashed lime plate with a dark carbon coil and an outline «?» next to it.
 */
export const IconCircle: React.FC<{ appear?: boolean; checks?: [number | null, number | null]; ropeRed?: number | null; promised?: number | null; spinFrom?: number }> = ({
  appear = false, checks = [null, null], ropeRed = null, promised = null, spinFrom = 0,
}) => {
  const f = useCurrentFrame();
  const ang = (spinFrom + f) * 0.0009; // whole ring turns slowly
  const cx = 960, cy = 520, R = 320;
  const pos = (a: number) => ({ x: cx + R * Math.cos(a + ang), y: cy + R * Math.sin(a + ang) });
  const slots: Slot[] = [
    { ...pos(-Math.PI / 2), label: "вес", icon: <PileIcon /> },
    { ...pos(Math.PI / 6), label: "ветер", icon: <VortexIcon /> },
    { ...pos((5 * Math.PI) / 6), label: "трос", icon: <RopeCoil turns={4.2} radius={0.3} tube={0.065} /> },
  ];
  const k = slots.map((_, i) => appear ? interpolate(f, [6 + i * 8, 14 + i * 8], [0, 1], { ...clamp, easing: ease.back }) : 1);
  const ring = appear ? interpolate(f, [0, 22], [0, 1], { ...clamp, easing: ease.out }) : 1;
  const red = ropeRed == null ? 0 : interpolate(f, [ropeRed, ropeRed + 8], [0, 1], clamp);
  const pk = promised == null ? 0 : interpolate(f, [promised, promised + 9], [0, 1], { ...clamp, easing: ease.back });
  const pp = { x: slots[2].x - 330, y: slots[2].y + 10 };
  const circ = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      <GraphiteBackground />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={4} strokeDasharray="14 14"
          style={{ strokeDashoffset: circ * (1 - ring) }} transform={`rotate(${-90 + (ang * 180) / Math.PI} ${cx} ${cy})`} />
        <defs>
          <radialGradient id="ic-plate" cx="0.5" cy="0.38" r="0.65"><stop offset="0" stopColor="#3b3e43" /><stop offset="1" stopColor="#151618" /></radialGradient>
        </defs>
        {slots.map((s, i) => {
          const isRope = i === 2;
          const rim = isRope && red > 0 ? `rgb(${Math.round(255 + (214 - 255) * red)},${Math.round(255 + (64 - 255) * red)},${Math.round(255 + (88 - 255) * red)})` : "#ffffff";
          return (
            <g key={i} transform={`translate(${s.x} ${s.y}) scale(${k[i]})`} opacity={Math.min(1, k[i] * 2)}>
              <circle r={128} fill={isRope && red > 0 ? `rgba(214,64,88,${0.35 * red})` : "rgba(0,0,0,0)"} style={{ filter: "blur(18px)" }} />
              <circle r={118} fill="url(#ic-plate)" stroke={rim} strokeWidth={7} style={{ filter: "drop-shadow(0 14px 22px rgba(0,0,0,.6))" }} />
            </g>
          );
        })}
        {pk > 0 && (
          <g transform={`translate(${pp.x} ${pp.y}) scale(${pk})`}>
            <circle r={104} fill="url(#ic-plate)" stroke={C.lime} strokeWidth={6} strokeDasharray="16 12" style={{ filter: "drop-shadow(0 14px 22px rgba(0,0,0,.6))" }} />
          </g>
        )}
      </svg>
      <OutlineGlyphs text="3" size={300} x={cx} y={cy + 10} start={appear ? 26 : -20} seed="c3" />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig pos={[0, 0, 10]} target={[0, 0, 0]} fov={30} />
        <GLSetup exposure={1.05} />
        <StudioEnv intensity={0.6} room="room" />
        <directionalLight position={[-4, 6, 6]} intensity={2.2} color="#fff6ea" />
        <directionalLight position={[5, -1, -3]} intensity={0.9} color="#cfe0ff" />
        <ambientLight intensity={0.35} />
        {slots.map((s, i) => (
          <group key={i} position={W(s.x, s.y - 6)} scale={0.9 * k[i] * PX / 201.5} rotation={[0.35, f * 0.02 + i, 0]}>
            {s.icon}
            {i === 2 && red > 0 && <pointLight position={[0, 0.4, 0.8]} color={C.crimson} intensity={3 * red} distance={3} />}
          </group>
        ))}
        {pk > 0 && (
          <group position={W(pp.x, pp.y - 6)} scale={0.8 * pk} rotation={[0.35, f * 0.02, 0]}>
            <mesh>
              <torusGeometry args={[0.28, 0.05, 12, 64]} /><meshStandardMaterial color="#26282b" roughness={0.35} metalness={0.3} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}><torusGeometry args={[0.28, 0.05, 12, 64]} /><meshStandardMaterial color="#1d1f22" roughness={0.35} metalness={0.3} /></mesh>
          </group>
        )}
      </ThreeCanvas>
      {slots.map((s, i) => (
        <TypedWord key={i} text={s.label} x={s.x} y={s.y + 160} size={50} start={appear ? 10 + i * 8 : -30} />
      ))}
      {checks.map((c, i) => c != null ? <Mark key={i} kind="check" x={slots[i].x + 92} y={slots[i].y - 86} size={96} start={c} /> : null)}
      {pk > 0 && <OutlineGlyphs text="?" size={220} x={pp.x} y={pp.y - 10} start={(promised ?? 0) + 6} seed="pq" />}
      {pk > 0 && <TypedWord text="углеродный" x={pp.x} y={pp.y + 160} size={44} start={(promised ?? 0) + 4} color={C.lime} />}
      <Vignette strength={0.35} />
      <Grain id="ic" opacity={0.03} />
    </AbsoluteFill>
  );
};
