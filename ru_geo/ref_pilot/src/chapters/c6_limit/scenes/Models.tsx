import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { TechBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { MotionSmear } from "../../../lib/Transitions";
import { OutlineGlyphs } from "../../../lib/Type";
import { CameraRig, Cam, project } from "../../../lib/three/CameraRig";
import { GLSetup, StudioEnv } from "../../../lib/three/env";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { SteelRope } from "../../../lib/three/SteelRope";
import { TowerModel } from "../../../lib/three/TowerModel";
import { C, ease } from "../../../lib/theme";
import { DimLine, TagPill } from "../../../lib/d/overlays";
import { Stars, Tether, Cabin } from "../../../lib/d/space";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: number[], b: number[], t: number) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)] as [number, number, number];
const ei = (f: number, a: number, b: number, e = ease.inOut) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: e });

/** Tech-blue 3D frame with standard key/rim lights (VISUAL_STANDARD §5). */
const TechFrame: React.FC<{ cam: Cam; id: string; children: React.ReactNode; overlay?: React.ReactNode; smear?: number; exposure?: number; bgOpacity?: number; spaceMix?: number }> = ({
  cam, id, children, overlay, smear = 0, exposure = 1, spaceMix = 0,
}) => (
  <AbsoluteFill>
    <TechBackground lineOpacity={0.07 * (1 - spaceMix)} seed={11} />
    {spaceMix > 0 && <AbsoluteFill style={{ background: "#010309", opacity: spaceMix * 0.8 }} />}
    <MotionSmear amount={smear} axis="y" id={`tm-${id}`}>
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig {...cam} near={0.01} far={3000} />
        <GLSetup exposure={exposure} />
        <StudioEnv intensity={0.9} />
        <directionalLight position={[-5, 9, 6]} intensity={2.2} color="#fff1dc" />
        <directionalLight position={[6, 2, -5]} intensity={1.1} color="#a9cdff" />
        <ambientLight intensity={0.3} color="#9db6d6" />
        {children}
      </ThreeCanvas>
    </MotionSmear>
    {overlay}
    <Vignette strength={0.45} />
    <Grain id={id} opacity={0.03} />
  </AbsoluteFill>
);

// ---- 6.15 graphene sheet rolls into a nanotube -------------------------------------------------------------------
const NX = 18, NY = 22, A = 0.14; // honeycomb columns (zig-zag), rows, bond length
function honeycomb() {
  const pts: [number, number][] = [];
  const dx = A * Math.sqrt(3), dy = A * 1.5;
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const x = i * dx + (j % 2) * dx / 2;
    pts.push([x, j * dy], [x, j * dy + A]);
  }
  const bonds: [number, number][] = [];
  for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++) {
    const d = Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1]);
    if (Math.abs(d - A) < 0.01) bonds.push([a, b]);
  }
  return { pts, bonds, w: NX * dx, h: NY * dy };
}
export const S615Nanotube: React.FC = () => {
  const f = useCurrentFrame();
  const hc = useMemo(honeycomb, []);
  const roll = ei(f, 12, 62);
  const circ = hc.w, R = circ / (2 * Math.PI);
  const k = Math.max(1e-4, roll / R);
  const map = (x: number, y: number) => {
    const u = x - hc.w / 2;
    return new THREE.Vector3(Math.sin(u * k) / k, y - hc.h / 2, (1 - Math.cos(u * k)) / k - (roll > 0.001 ? R * roll : 0));
  };
  const atoms = useMemo(() => {
    const m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 14, 10), new THREE.MeshStandardMaterial({ color: "#d4dbe2", roughness: 0.42, metalness: 0.25 }), hc.pts.length);
    m.frustumCulled = false; return m;
  }, [hc]);
  const bonds = useMemo(() => {
    const m = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.016, 0.016, 1, 8), new THREE.MeshStandardMaterial({ color: "#5fd0d0", roughness: 0.4, metalness: 0.2, emissive: C.teal, emissiveIntensity: 0.15 }), hc.bonds.length);
    m.frustumCulled = false; return m;
  }, [hc]);
  const M = new THREE.Matrix4(), up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion();
  const P = hc.pts.map(([x, y]) => map(x, y));
  P.forEach((p, i) => { M.makeTranslation(p.x, p.y, p.z); atoms.setMatrixAt(i, M); });
  atoms.instanceMatrix.needsUpdate = true;
  hc.bonds.forEach(([a, b], i) => {
    const pa = P[a], pb = P[b], mid = pa.clone().add(pb).multiplyScalar(0.5), d = pb.clone().sub(pa); const len = d.length();
    q.setFromUnitVectors(up, d.normalize()); M.compose(mid, q, new THREE.Vector3(1, len, 1)); bonds.setMatrixAt(i, M);
  });
  bonds.instanceMatrix.needsUpdate = true;
  const ang = interpolate(f, [0, 81], [-0.5, 0.35]);
  const cam: Cam = { pos: [Math.sin(ang) * 6.4, 1.3, Math.cos(ang) * 6.4], target: [0, 0, -0.2], fov: 34 };
  return (
    <TechFrame cam={cam} id="s615" overlay={<TagPill text="углеродная нанотрубка" x={1300} y={900} start={40} size={40} />}>
      <group rotation={[0, 0, 0.35]}>
        <primitive object={atoms} />
        <primitive object={bonds} />
      </group>
    </TechFrame>
  );
};

/** 6.19 «…длинные нити… пока вырастить не умеют, только короткие кусочки.» — a thread grows left→right, then falls apart into short pieces. */
export const S619ShortPieces: React.FC = () => {
  const f = useCurrentFrame();
  const grow = ei(f, 2, 58, ease.out);
  const brk = 62, t = Math.max(0, f - brk);
  const N = 9, L = 9.0, x0 = -4.5;
  const cam: Cam = { pos: [0, 0.9, lerp(9.0, 8.4, f / 117)], target: [0, 0, 0], fov: 34 };
  return (
    <TechFrame cam={cam} id="s619" overlay={f >= 70 ? <TagPill text="только короткие кусочки" x={960} y={820} start={72} size={46} anchor="center" /> : null}>
      {t === 0 ? (
        <mesh position={[x0 + (L * grow) / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, Math.max(0.001, L * grow), 20]} /><meshStandardMaterial color="#cdd5dd" roughness={0.38} metalness={0.5} emissive={C.teal} emissiveIntensity={0.08} />
        </mesh>
      ) : Array.from({ length: N }, (_, i) => {
        const seg = L / N, cx = x0 + seg * (i + 0.5);
        const dx = (i - (N - 1) / 2) * 0.05 * t, dy = -0.0007 * t * t * (0.5 + random(`py${i}`)), rz = (random(`pr${i}`) - 0.5) * 0.04 * t;
        return (
          <mesh key={i} position={[cx + dx, dy, (random(`pz${i}`) - 0.5) * 0.03 * t]} rotation={[0, 0, Math.PI / 2 + rz]}>
            <cylinderGeometry args={[0.06, 0.06, seg * 0.9, 20]} /><meshStandardMaterial color="#cdd5dd" roughness={0.38} metalness={0.5} emissive={C.teal} emissiveIntensity={0.08} />
          </mesh>
        );
      })}
      {/* growth tip glow */}
      {t === 0 && <mesh position={[x0 + L * grow, 0, 0]}><sphereGeometry args={[0.12, 16, 12]} /><meshBasicMaterial color="#9ff" transparent opacity={0.6} /></mesh>}
    </TechFrame>
  );
};

/** 6.40 «Ветер гасят шаром,…» — Taipei-style tuned-mass damper: stacked golden plates forming a sphere on four cable bundles, swinging. */
export const S640DamperBall: React.FC = () => {
  const f = useCurrentFrame();
  const sw = 0.16 * Math.sin(f * 0.11 + 0.6);
  const gold = useMemo(() => new THREE.MeshStandardMaterial({ color: "#c9a64e", metalness: 0.75, roughness: 0.35 }), []);
  const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: "#9aa3ad", metalness: 0.85, roughness: 0.35 }), []);
  const plates = useMemo(() => { const a: number[] = []; for (let y = -0.92; y <= 0.92; y += 0.1) a.push(y); return a; }, []);
  return (
    <TechFrame cam={{ pos: [0.6, 0.4, 6.2], target: [0, 0.6, 0], fov: 36 }} id="s640">
      <group position={[0, 3.6, 0]} rotation={[0, 0, sw]}>
        <group position={[0, -3.6, 0]}>
          {plates.map((y) => <mesh key={y} material={gold} position={[0, y, 0]}><cylinderGeometry args={[Math.sqrt(Math.max(0.02, 1 - y * y)), Math.sqrt(Math.max(0.02, 1 - (y + 0.08) ** 2)), 0.085, 64]} /></mesh>)}
          {[[-0.55, -0.55], [0.55, -0.55], [-0.55, 0.55], [0.55, 0.55]].map(([x, z], i) => (
            <group key={i}>
              {[-0.05, 0.05].map((o) => <mesh key={o} material={steel} position={[x + o, 2.4, z]}><cylinderGeometry args={[0.03, 0.03, 3.4, 10]} /></mesh>)}
            </group>
          ))}
        </group>
      </group>
      <GroundShadow position={[0, -1.4, 0]} size={[3, 2]} opacity={0.4} />
    </TechFrame>
  );
};

// ---- towers ----------------------------------------------------------------------------------------------------------
const JED = { height: 10.0, wing: 0.72, width: 0.3, tiers: 30, spireFrac: 0.2 };

/**
 * 6.44–6.46 «Сегодня рекорд 828 м, к километру подбираются, а дальше всё решит материал.»
 * Height ruler (Г4): white Burj model + bracket «828 м»; the Jeddah model grows up to the dashed «1 км» line; then the camera
 * rides up past the line into dark space along a lime thread; pill «материал».
 */
export const S644HeightRuler: React.FC = () => {
  const f = useCurrentFrame();
  const jed = interpolate(f, [100, 150], [0.55, 1.0], { ...clamp, easing: ease.out });
  const rise = ei(f, 156, 205, ease.in);
  const rise2 = ei(f, 156, 222, ease.inOut);
  const cam: Cam = {
    pos: lerp3([1.0, 5.6, 20.5 - f * 0.012], [1.0, 60, 18], rise2 * rise2), target: lerp3([1.0, 5.4, 0], [1.0, 66, 0], rise2 * rise2), fov: 34,
  };
  const sp = (p: [number, number, number]) => project(p, cam, 1920, 1080, 0.01, 3000);
  const burjX = -1.6, jedX = 3.2;
  const lineA = sp([-6, 10, 0]), lineB = sp([8, 10, 0]);
  const smear = interpolate(f, [160, 185, 205, 222], [0, 14, 18, 8], clamp);
  const lineK = interpolate(f, [104, 116], [0, 1], { ...clamp, easing: ease.out });
  const thread = ei(f, 160, 200);
  return (
    <TechFrame cam={cam} id="s644" smear={smear} spaceMix={ei(f, 175, 215)} overlay={
      <>
        {f < 175 && <DimLine a={sp([burjX - 1.1, 0, 0])} b={sp([burjX - 1.1, 8.28, 0])} start={36} text="828 м" off={-40} size={84} anchor="right" />}
        {f >= 104 && f < 200 && (
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
            <path d={`M${lineA.x} ${lineA.y}L${lineA.x + (lineB.x - lineA.x) * lineK} ${lineB.y}`} stroke={C.lime} strokeWidth={5} strokeDasharray="18 12" />
          </svg>
        )}
        {f >= 108 && f < 200 && <TagPill text="1 км" x={lineA.x + 40} y={lineA.y + 52} start={108} size={50} bg={C.lime} />}
        {f >= 186 && <TagPill text="материал" x={1160} y={540} start={188} size={56} />}
      </>
    }>
      {f > 170 && <Stars n={900} r={400} opacity={ei(f, 170, 210)} />}
      <TowerModel position={[burjX, 0, 0]} rotationY={0.5} />
      <TowerModel position={[jedX, 0, 0]} rotationY={-0.3} reveal={jed} {...JED} />
      <GroundShadow position={[1, 0, 0]} size={[12, 4]} opacity={0.45} />
      {thread > 0 && <Tether from={[jedX, 10, 0]} to={[jedX, 10 + 80 * thread, 0]} color={C.lime} r={0.05} glow={1.4} />}
    </TechFrame>
  );
};

/** Vertical gradient texture white → crimson (load in the rope rises towards the top). */
const useLoadTex = () => useMemo(() => {
  const c = document.createElement("canvas"); c.width = 8; c.height = 256; const g = c.getContext("2d")!;
  const gr = g.createLinearGradient(0, 256, 0, 0); gr.addColorStop(0, "#f2f5f8"); gr.addColorStop(0.55, "#f0a2ae"); gr.addColorStop(1, "#e0204f");
  g.fillStyle = gr; g.fillRect(0, 0, 8, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}, []);

/** 6.49 «…но он теперь знает: чем выше, тем она тяжелее,…» — X-ray tower, rope inside glows white→crimson upwards, cabin at the top. */
export const S649Section: React.FC = () => {
  const f = useCurrentFrame();
  const tex = useLoadTex();
  const fill = ei(f, 10, 70);
  const ropeTop = 7.0;
  const up = ei(f, 0, 106);
  const cam: Cam = { pos: [3.2, lerp(2.2, 6.4, up), 9.5], target: [0, lerp(2.4, 5.6, up), 0], fov: 34 };
  const sp = (p: [number, number, number]) => project(p, cam, 1920, 1080, 0.01, 3000);
  const b0 = sp([1.25, 0.2, 0]), b1 = sp([1.25, ropeTop, 0]);
  return (
    <TechFrame cam={cam} id="s649" overlay={
      <>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <defs><linearGradient id="ld649" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#f2f5f8" /><stop offset="0.55" stopColor="#f0a2ae" /><stop offset="1" stopColor={C.crimsonBright} /></linearGradient></defs>
          <rect x={b0.x - 14} y={b1.y} width={28} height={b0.y - b1.y} rx={14} fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.5)" strokeWidth={2} />
          <rect x={b0.x - 10} y={b0.y - (b0.y - b1.y) * fill} width={20} height={(b0.y - b1.y) * fill} rx={10} fill="url(#ld649)" />
        </svg>
        {f >= 30 && <TagPill text="нагрузка" x={b0.x + 40} y={b1.y + 40} start={30} size={40} bg={C.crimson} fg="#fff" />}
      </>
    }>
      <TowerModel opacity={0.22} edges slabs rotationY={0.4} />
      <mesh position={[0, ropeTop / 2 + 0.1, 0]}>
        <cylinderGeometry args={[0.035, 0.035, ropeTop - 0.2, 16]} />
        <meshStandardMaterial map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={0.35 + 0.5 * fill} roughness={0.4} metalness={0.3} />
      </mesh>
      <Cabin position={[0, ropeTop - 0.1, 0]} scale={2.0} />
      <GroundShadow position={[0, 0, 0]} size={[4, 3]} opacity={0.45} />
    </TechFrame>
  );
};

/** 6.50 «…а лёгкая нить пока только обещана.» — the real steel rope (as in 0.01) next to a dashed lime "light thread"; pill «обещана». */
export const S650Promised: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 78], [-0.35, 0.05]);
  const cam: Cam = { pos: [Math.sin(a) * 9 + 1.2, 1.2, Math.cos(a) * 9], target: [1.2, 0.6, 0], fov: 34 };
  const d = ei(f, 6, 30);
  return (
    <TechFrame cam={cam} id="s650" exposure={0.9} overlay={<TagPill text="обещана" x={1240} y={300} start={34} size={50} bg={C.lime} />}>
      <group scale={0.55} position={[-0.4, -6, 0]}><SteelRope periods={4} lay={6} y0={0} color="#9aa2aa" roughness={0.34} tubular={70} radial={8} /></group>
      <Tether from={[2.4, -6, 0]} to={[2.4, -6 + 14 * d, 0]} color={C.lime} r={0.05} glow={1.2} dashed dash={0.35} />
    </TechFrame>
  );
};

/** 6.51 «Лифт на километр, пожалуй, дело времени,…» — Jeddah model with bracket «1 км» and a 3D clock icon with spinning hands. */
export const S651JeddahClock: React.FC = () => {
  const f = useCurrentFrame();
  const cam: Cam = { pos: [2.4, 5.2, lerp(19, 17.2, f / 87)], target: [2.0, 5.0, 0], fov: 34 };
  const sp = (p: [number, number, number]) => project(p, cam, 1920, 1080, 0.01, 3000);
  const ck = interpolate(f, [16, 26], [0, 1], { ...clamp, easing: ease.back });
  const white = useMemo(() => new THREE.MeshStandardMaterial({ color: "#f1f3f5", roughness: 0.45, metalness: 0.1 }), []);
  const lime = useMemo(() => new THREE.MeshStandardMaterial({ color: C.lime, roughness: 0.4, metalness: 0.2, emissive: C.lime, emissiveIntensity: 0.15 }), []);
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1c1f24", roughness: 0.4 }), []);
  return (
    <TechFrame cam={cam} id="s651" overlay={<DimLine a={sp([-0.9, 0, 0])} b={sp([-0.9, 10, 0])} start={4} text="1 км" off={40} size={90} anchor="right" />}>
      <TowerModel rotationY={0.3 + f * 0.002} {...JED} />
      <GroundShadow position={[0, 0, 0]} size={[5, 3]} opacity={0.45} />
      <group position={[4.6, 6.6, 0]} scale={1.8 * ck} rotation={[0.1, -0.35 + f * 0.003, 0]}>
        <mesh material={white} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1, 1, 0.22, 64]} /></mesh>
        <mesh material={lime}><torusGeometry args={[1.0, 0.1, 16, 64]} /></mesh>
        {Array.from({ length: 12 }, (_, i) => <mesh key={i} material={dark} position={[Math.sin(i * Math.PI / 6) * 0.8, Math.cos(i * Math.PI / 6) * 0.8, 0.12]}><boxGeometry args={[0.05, 0.14, 0.02]} /></mesh>)}
        <group position={[0, 0, 0.14]} rotation={[0, 0, -f * 0.25]}><mesh material={dark} position={[0, 0.32, 0]}><boxGeometry args={[0.06, 0.64, 0.03]} /></mesh></group>
        <group position={[0, 0, 0.16]} rotation={[0, 0, -f * 0.02]}><mesh material={dark} position={[0, 0.22, 0]}><boxGeometry args={[0.09, 0.44, 0.03]} /></mesh></group>
        <mesh material={lime} position={[0, 0, 0.18]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.08, 0.08, 0.04, 24]} /></mesh>
      </group>
    </TechFrame>
  );
};

void OutlineGlyphs;
