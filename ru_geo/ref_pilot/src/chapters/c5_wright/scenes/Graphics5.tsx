import { useMemo } from "react";
import * as THREE from "three";
import { interpolate, staticFile, useCurrentFrame } from "remotion";
import { useImage, useImageTexture } from "../../../lib/b/Models";
import { Stage3D } from "../../../lib/b/Stage";
import { BurjB, Needle, PetalTower, satin } from "../../../lib/b/Models";
import { Arrow2D, Label } from "../../../lib/b/Overlays";
import { Cam, project } from "../../../lib/three/CameraRig";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { SteelRope } from "../../../lib/three/SteelRope";
import { Bracket, LimeNumber, OutlineGlyphs, Pill, SourceCredit } from "../../../lib/Type";
import { C, ease } from "../../../lib/theme";
import { ChapterCard } from "../../../lib/ChapterCard";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const v3 = (a: number[], b: number[], t: number) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)] as [number, number, number];
const NH = 16.09; // 1 mile at the 828 m = 8.28 units scale
const S2_CREDIT = "Снимок Земли: Sentinel-2 cloudless 2016, EOX, CC BY 4.0";

/* ---------------- chapter card «5 миля райта» (Г7), icon = 3D drafting compass ---------------- */
const CompassIcon: React.FC<{ f: number }> = ({ f }) => {
  // pop + slow turn come from the shared ChapterCard; the legs still open on the icon's own clock
  const open = interpolate(f, [10, 24], [0.05, 0.36], { ...clamp, easing: ease.out });
  const chrome = useMemo(() => satin({ color: "#dfe3e7", metalness: 0.92, roughness: 0.22, envMapIntensity: 1.4 }), []);
  const dark = useMemo(() => satin({ color: "#2b2f34", metalness: 0.4, roughness: 0.4 }), []);
  const Leg: React.FC<{ s: number }> = ({ s }) => (
    <group rotation={[0, 0, s * open]}>
      <mesh material={chrome} position={[0, -1.05, 0]}><cylinderGeometry args={[0.1, 0.05, 2.1, 20]} /></mesh>
      <mesh material={dark} position={[0, -2.2, 0]}><coneGeometry args={[0.035, 0.22, 16]} /><meshStandardMaterial /></mesh>
    </group>
  );
  return (
    <group position={[0, 0.6, 0]} scale={0.66} rotation={[0.05, 0, 0.12]}>
      <mesh material={chrome} position={[0, 0.25, 0]}><cylinderGeometry args={[0.055, 0.055, 0.42, 16]} /></mesh>
      <mesh material={chrome} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.2, 0.2, 0.16, 32]} /></mesh>
      <Leg s={1} /><Leg s={-1} />
    </group>
  );
};
export const S5Card: React.FC = () => <ChapterCard number="5" word="Миля Райта" icon={(f) => <CompassIcon f={f} />} iconScale={1} />;

/* ---------------- atom badge (2D) for «лифты на ядерной тяге» ---------------- */
const Atom: React.FC<{ x: number; y: number; start: number; size?: number }> = ({ x, y, start, size = 64 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 8], [0, 1], { ...clamp, easing: ease.back });
  if (k <= 0) return null;
  const r = size / 2;
  return (
    <svg width={size * 1.6} height={size * 1.6} viewBox={`${-size * 0.8} ${-size * 0.8} ${size * 1.6} ${size * 1.6}`} style={{ position: "absolute", left: x - size * 0.8, top: y - size * 0.8, transform: `scale(${k}) rotate(${f * 2}deg)`, filter: "drop-shadow(0 4px 8px rgba(0,0,0,.6))" }}>
      <circle r={r * 1.45} fill="rgba(3,16,27,.75)" stroke="#fff" strokeWidth={4} />
      {[0, 60, 120].map((a) => <ellipse key={a} rx={r * 1.05} ry={r * 0.38} fill="none" stroke="#fff" strokeWidth={5} transform={`rotate(${a})`} />)}
      <circle r={r * 0.2} fill={C.lime} />
    </svg>
  );
};

/* ---------------- 5.04 + 5.05 the needle rises, bracket «1 миля»; cabins with atom badges; «как писали о проекте» ---------------- */
export const S5NeedleRise: React.FC = () => {
  const f = useCurrentFrame();
  const reveal = interpolate(f, [0, 36], [0.02, 1], { ...clamp, easing: ease.out });
  const back = interpolate(f, [0, 50], [0, 1], { ...clamp, easing: ease.inOut });
  const near = interpolate(f, [70, 112], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: v3(v3([0, 1.8, 11], [0, 8.6, 34], back), [4.2, 10.4, 12.5], near), target: v3(v3([0, 1.8, 0], [0, 8.1, 0], back), [0, 9.3, 0], near), fov: 36 };
  const cab = [0, 1, 2].map((i) => 6.2 + i * 2.6 + Math.max(0, f - 76) * 0.045);
  const fadeBr = 1 - interpolate(f, [66, 76], [0, 1], clamp);
  const pb = project([2.9, 0, 0], cam), pt = project([2.9, NH, 0], cam);
  return (
    <Stage3D id="s504" cam={cam} seed={54} clipping
      overlay={<>
        <div style={{ opacity: fadeBr }}>
          {f >= 34 && <Bracket x={pb.x} yTop={pt.y} yBottom={pb.y} start={34} tick={28} />}
          {f >= 34 && <LimeNumber text="1 миля" size={92} start={42} x={pb.x + 26} y={(pb.y + pt.y) / 2 + 40} />}
        </div>
        {f >= 76 && cab.map((y, i) => { const p = project([0.75, y, 0.9], cam); return <Atom key={i} x={p.x + 70} y={p.y} start={90 + i * 6} size={60} />; })}
        <div style={{ position: "absolute", left: 140, top: 150 }}><Pill text="как писали о проекте" x={0} y={0} start={128} size={48} dot={C.lime} /></div>
      </>}>
      <Needle reveal={reveal} legs={false} cabins={f >= 76 ? cab : []} />
      <GroundShadow position={[0, 0.01, 0]} size={[5, 5]} opacity={0.7} />
    </Stage3D>
  );
};

/* ---------------- 5.07 + 5.08 + 5.09 needle → blueprint line drawing → lineup with Burj (828 м) and Jeddah (не ниже 1 км),
   bracket «больше 1,5 км»; then the needle alone sways (crimson arrows) ---------------- */
export const S5Lineup: React.FC = () => {
  const f = useCurrentFrame();
  const toWire = interpolate(f, [6, 26], [0, 1], { ...clamp, easing: ease.inOut });
  const toSolid = interpolate(f, [44, 62], [0, 1], { ...clamp, easing: ease.inOut });
  const solid = 1 - toWire + toSolid; const wire = Math.min(1, toWire) * (1 - 0.75 * toSolid);
  const wide = interpolate(f, [46, 84], [0, 1], { ...clamp, easing: ease.inOut });
  const close = interpolate(f, [128, 160], [0, 1], { ...clamp, easing: ease.inOut });
  const NX = 4.5;
  const cam: Cam = {
    pos: v3(v3([NX + 4.2, 10.0, 13.0], [0.6, 8.4, 28], wide), [NX + 1.5, 11.5, 17], close),
    target: v3(v3([NX, 9.3, 0], [0.6, 7.9, 0], wide), [NX, 10.8, 0], close), fov: 36,
  };
  const others = 1 - interpolate(f, [130, 150], [0, 0.85], clamp);
  const sway = Math.sin((f - 138) * 0.22) * 0.03 * interpolate(f, [136, 146], [0, 1], clamp);
  const labels = 1 - interpolate(f, [126, 134], [0, 1], clamp);
  const pb = project([NX + 3.2, 0, 0], cam), pt = project([NX + 3.2, NH, 0], cam);
  const burjTop = project([-6.0, 8.28, 0], cam), jedTop = project([-1.0, 10.0, 0], cam);
  const tip = project([NX + Math.sin(sway) * -14, 14.0, 0], cam);
  return (
    <Stage3D id="s507" cam={cam} seed={57} lineOpacity={0.07 + 0.11 * toWire * (1 - toSolid * 0.6)}
      overlay={<>
        <div style={{ opacity: labels }}>
          <Label text="828 м" x={burjTop.x} y={burjTop.y - 46} start={62} size={44} anchor="center" opacity={0.55} />
          <Label text="не ниже 1 км" x={jedTop.x} y={jedTop.y - 46} start={70} size={44} anchor="center" opacity={0.55} />
          {f >= 84 && <Bracket x={pb.x} yTop={pt.y} yBottom={pb.y} start={84} tick={28} />}
          {f >= 84 && <LimeNumber text="больше 1,5 км" size={78} start={90} x={pb.x + 24} y={(pb.y + pt.y) / 2 + 34} />}
        </div>
        <Arrow2D a={{ x: tip.x - 170, y: tip.y }} b={{ x: tip.x + 170, y: tip.y }} start={150} w={10} color={C.crimson} curve={-0.18} />
        <Arrow2D a={{ x: tip.x + 170, y: tip.y + 60 }} b={{ x: tip.x - 170, y: tip.y + 60 }} start={160} w={10} color={C.crimson} curve={-0.18} />
      </>}>
      <Needle position={[NX, 0, 0]} legs={false} solid={Math.min(1, Math.max(0, solid))} wire={wire} sway={sway} />
      {wide > 0.02 && <BurjB position={[-6.0, 0, 0]} rotationY={0.5} opacity={Math.max(0.05, others * Math.min(1, wide * 2))} />}
      {wide > 0.02 && <PetalTower position={[-1.0, 0, 0]} opacity={Math.max(0.05, others * Math.min(1, wide * 2))} />}
      <GroundShadow position={[NX, 0.01, 0]} size={[5, 5]} opacity={0.7} />
    </Stage3D>
  );
};

/* ---------------- 5.11 tripod: three splayed legs at the base light up lime, the sway calms down (orbit) ---------------- */
export const S5Tripod: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 63], [0.25, 1.0], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [Math.sin(a) * 15, 4.4, Math.cos(a) * 15], target: [0, 4.2, 0], fov: 40 };
  const glow = interpolate(f, [4, 14], [0, 0.7], clamp);
  const amp = interpolate(f, [8, 50], [0.022, 0.003], clamp);
  const sway = Math.sin(f * 0.25) * amp;
  const feet = [0, 1, 2].map((k) => { const an = Math.PI / 2 + (k * 2 * Math.PI) / 3; return project([Math.cos(an) * 0.95 * 3.1, 0.05, Math.sin(an) * 0.95 * 3.1], cam); });
  return (
    <Stage3D id="s511" cam={cam} seed={61}
      overlay={<>
        {feet.map((p, i) => <Arrow2D key={i} a={{ x: p.x + (p.x > 960 ? 120 : -120), y: p.y + 110 }} b={{ x: p.x + (p.x > 960 ? 18 : -18), y: p.y + 16 }} start={8 + i * 4} w={8} color={C.lime} />)}
        <Pill text="треножник" x={1240} y={300} start={24} size={52} dot={C.lime} />
      </>}>
      <Needle sway={sway} legColor="#e9f08a" legGlow={glow * 0.45} />
      <GroundShadow position={[0, 0.01, 0]} size={[8, 8]} opacity={0.75} />
    </Stage3D>
  );
};

/* ---------------- 5.14 x-ray needle: the lift rope climbs from the cabin but ends far below the top; the gap in crimson ---------------- */
export const S5RopeShort: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [0, 76], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [3.4, lerp(2.4, 10.4, tilt), lerp(7.5, 10, tilt)], target: [0, lerp(2.6, 10.0, tilt), 0], fov: 40 };
  const ropeTop = interpolate(f, [2, 24], [1.7, 6.4], { ...clamp, easing: ease.out });
  const ropeM = useMemo(() => satin({ color: "#e8edf2", metalness: 0.6, roughness: 0.3, emissive: new THREE.Color("#9fd8ff"), emissiveIntensity: 0.25 }), []);
  const end = project([0, 6.4, 0.2], cam), top = project([0, 15.6, 0.2], cam);
  const burst = interpolate(f, [24, 38], [0, 1], clamp);
  const gap = interpolate(f, [30, 58], [0, 1], { ...clamp, easing: ease.out });
  return (
    <Stage3D id="s514" cam={cam} seed={64}
      overlay={<>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {f >= 24 && <circle cx={end.x} cy={end.y} r={8 + burst * 60} fill="none" stroke={C.crimson} strokeWidth={6 * (1 - burst)} opacity={1 - burst} />}
          {f >= 24 && <g stroke={C.crimsonBright} strokeWidth={7} strokeLinecap="round"><line x1={end.x - 18} y1={end.y - 18} x2={end.x + 18} y2={end.y + 18} /><line x1={end.x + 18} y1={end.y - 18} x2={end.x - 18} y2={end.y + 18} /></g>}
          {f >= 30 && <line x1={end.x} y1={end.y} x2={lerp(end.x, top.x, gap)} y2={lerp(end.y, top.y, gap)} stroke={C.crimson} strokeWidth={6} strokeDasharray="16 12" style={{ filter: "drop-shadow(0 0 6px rgba(214,64,88,.8))" }} />}
        </svg>
        {f >= 58 && <Bracket x={end.x + 90} yTop={top.y} yBottom={end.y} start={58} tick={26} />}
      </>}>
      <Needle legs solid={0.2} wire={0.45} cabins={[1.2]} />
      <mesh material={ropeM} position={[0, (1.7 + ropeTop) / 2, 0.2]}><cylinderGeometry args={[0.035, 0.035, ropeTop - 1.7, 10]} /></mesh>
      <GroundShadow position={[0, 0.01, 0]} size={[7, 7]} opacity={0.6} />
    </Stage3D>
  );
};

/* ---------------- Earth pieces (Sentinel-2 cloudless texture) + fresnel atmosphere ---------------- */
const Atmosphere: React.FC<{ r: number; color?: string; power?: number; strength?: number }> = ({ r, color = "#6fb8ff", power = 3, strength = 1.2 }) => {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { c: { value: new THREE.Color(color) }, p: { value: power }, s: { value: strength } },
    vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",
    fragmentShader: "uniform vec3 c; uniform float p; uniform float s; varying vec3 vN; varying vec3 vV; void main(){ float k = pow(1.0 - abs(dot(vN, vV)), p) * s; gl_FragColor = vec4(c*k, k); }",
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
  }), [color, power, strength]);
  return <mesh material={mat}><sphereGeometry args={[r, 96, 64]} /></mesh>;
};
const EarthBall: React.FC<{ r: number; seg?: number; img: HTMLImageElement }> = ({ r, seg = 128, img }) => {
  const tex = useImageTexture(img);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: tex ?? undefined, color: tex ? "#ffffff" : "#1b3550", roughness: 0.85, metalness: 0 }), [tex]);
  return <mesh material={mat}><sphereGeometry args={[r, seg, seg / 2]} /></mesh>;
};

/* ---------------- 5.18 huge pull-back: the needle becomes a point on the curve of the Earth, atmosphere layers, outline «?» ---------------- */
const RE = 63710; // Earth radius in units (1 unit = 100 m)
export const S5Pullback: React.FC = () => {
  const f = useCurrentFrame();
  const img = useImage(staticFile("img/b/world_s2.jpg"));
  const t = interpolate(f, [3, 36], [0, 1], { ...clamp, easing: ease.inOut });
  const D0 = 34, D1 = 2.4 * RE;
  const d = D0 * Math.pow(D1 / D0, t);
  const target: [number, number, number] = [0, 8 * (1 - t) - 0.45 * RE * Math.pow(d / D1, 2), 0];
  const dir = new THREE.Vector3(0, lerp(0.02, 0.25, t), 1).normalize();
  const cam: Cam = { pos: [target[0] + dir.x * d, target[1] + dir.y * d, target[2] + dir.z * d], target, fov: 36 };
  const smear = interpolate(f, [3, 12, 28, 36], [0, 12, 12, 0], clamp);
  const pt = project([0, 8, 0], cam, 1920, 1080, d * 0.01, d * 10 + 3 * RE);
  const dot = interpolate(f, [20, 30], [0, 1], clamp);
  if (!img) return null;
  return (
    <Stage3D id="s518" cam={cam} seed={68} smear={smear} near={d * 0.01} far={d * 10 + 3 * RE} keyI={2.6}
      overlay={<>
        {dot > 0 && <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <circle cx={pt.x} cy={pt.y} r={7} fill={C.lime} opacity={dot} />
          <circle cx={pt.x} cy={pt.y} r={26 + (1 - dot) * 40} fill="none" stroke={C.lime} strokeWidth={4} opacity={dot} />
        </svg>}
        {f >= 40 && <OutlineGlyphs text="?" size={330} x={1460} y={430} start={40} seed="q518" />}
        <SourceCredit text={S2_CREDIT} />
      </>}>
      <group position={[0, -RE, 0]} rotation={[-1.134, 3.93, 0]}>
        <EarthBall r={RE} seg={192} img={img} />
      </group>
      <group position={[0, -RE, 0]}>
        <Atmosphere r={RE + 120} strength={0.5} power={4} />
        <Atmosphere r={RE + 500} strength={0.7} power={5} color="#9fd2ff" />
        <Atmosphere r={RE + 1000} strength={0.9} power={6} color="#cfe8ff" />
      </group>
      <Needle legs />
    </Stage3D>
  );
};

/* ---------------- 5.19 «Есть.» — rope macro, a hard jerk ---------------- */
export const S5RopeJerk: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 3, 6, 21], [0, 0.9, 0.72, 0.78], { ...clamp, easing: ease.out });
  const sh = Math.max(0, 1 - f / 8) * 0.05;
  const cam: Cam = { pos: [0.9 + Math.sin(f * 3.7) * sh, 0.2 + Math.cos(f * 4.1) * sh, 3.7], target: [0, 0.1, 0], fov: 30, roll: 0.06 };
  const smear = interpolate(f, [0, 2, 6], [16, 12, 0], clamp);
  return (
    <Stage3D id="s519" cam={cam} seed={69} smear={smear} env={1}>
      <group position={[0, -y, 0]}><SteelRope periods={2} lay={6} y0={-6} color="#9aa2aa" roughness={0.36} tubular={150} radial={12} /></group>
    </Stage3D>
  );
};

/* ---------------- 5.21 a glowing thread rises from the equator into space; camera pulls back; П2 flash out ---------------- */
export const S5Thread: React.FC = () => {
  const f = useCurrentFrame();
  const img = useImage(staticFile("img/b/world_s2.jpg"));
  const L = interpolate(f, [6, 70], [0, 15], { ...clamp, easing: ease.inOut });
  const back = interpolate(f, [0, 111], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: v3([3.2, 1.3, 9.5], [7.5, 2.4, 24], back), target: v3([3.2, 0.4, 0], [7.2, 1.2, 0], back), fov: 36 };
  const core = useMemo(() => new THREE.MeshBasicMaterial({ color: "#f4ffd0" }), []);
  const halo = useMemo(() => new THREE.MeshBasicMaterial({ color: C.lime, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false }), []);
  const tilt = 0.32;
  if (!img) return null;
  return (
    <Stage3D id="s521" cam={cam} seed={71} keyI={2.8} rim={1.6}
      overlay={<SourceCredit text={S2_CREDIT} />}>
      <group rotation={[0, 0, tilt]}>
        <group rotation={[0, -0.64 + 0.35 - f * 0.0025, 0]}><EarthBall r={3} img={img} /></group>
        <Atmosphere r={3.08} strength={1.3} power={3} />
        {L > 0.01 && <group position={[3 + L / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <mesh material={core}><cylinderGeometry args={[0.02, 0.02, L, 8]} /></mesh>
          <mesh material={halo}><cylinderGeometry args={[0.1, 0.1, L, 12]} /></mesh>
        </group>}
        {L > 0.01 && <mesh material={core} position={[3 + L, 0, 0]}><sphereGeometry args={[0.07, 16, 12]} /></mesh>}
        {L > 0.01 && <mesh material={halo} position={[3 + L, 0, 0]}><sphereGeometry args={[0.22, 16, 12]} /></mesh>}
      </group>
    </Stage3D>
  );
};
