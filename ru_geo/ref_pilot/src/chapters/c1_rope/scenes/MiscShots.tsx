import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import { SteelRope, RopeEndCaps } from "../../../lib/three/SteelRope";
import { ScalesModel } from "../../../lib/three/Scales";
import { RopeHank } from "../../../lib/three/RopeHank";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { Cam, project } from "../../../lib/three/CameraRig";
import { Callout3D } from "../../../lib/Callout3D";
import { CounterPlate } from "../../../lib/CounterPlate";
import { GraphiteBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { OutlineGlyphs, Pill, PinLabel, SourceCredit } from "../../../lib/Type";
import { C, FONT, ease } from "../../../lib/theme";
import { Stage, clamp, lerp, ramp } from "./common";

// ---------------------------------------------------------------- Г19 documents (our own mock-ups, no foreign logos)
const Paper: React.FC<{ children: React.ReactNode; grid?: boolean }> = ({ children, grid = true }) => (
  <div style={{
    position: "absolute", left: 0, top: 0, width: 1240, height: 1560, background: grid
      ? "repeating-linear-gradient(0deg, rgba(90,140,200,.22) 0 2px, transparent 2px 40px), repeating-linear-gradient(90deg, rgba(90,140,200,.22) 0 2px, transparent 2px 40px), #f7f8f5"
      : "#fbfbfa", boxShadow: "0 40px 90px rgba(0,0,0,.7), 0 8px 20px rgba(0,0,0,.4)", padding: "90px 100px", boxSizing: "border-box",
  }}>{children}</div>
);
const Marker: React.FC<{ start: number; children: React.ReactNode; size?: number }> = ({ start, children, size = 74 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + 15], [0, 100], { ...clamp, easing: ease.inOut });
  return (
    <div style={{ position: "relative", display: "inline-block", fontFamily: FONT.head, fontWeight: 800, fontSize: size, color: "#16181b", margin: "18px 0" }}>
      <div style={{ position: "absolute", left: -14, right: -14, top: "12%", bottom: "4%", background: C.lime, opacity: 0.85, clipPath: `inset(0 ${100 - p}% 0 0)`, borderRadius: 6, transform: "skewX(-4deg)" }} />
      <span style={{ position: "relative" }}>{children}</span>
    </div>
  );
};
const DocShot: React.FC<{ page: React.ReactNode; focus: [number, number]; pill: string; pillDot: string; pillStart: number; push?: [number, number] }> = ({ page, focus, pill, pillDot, pillStart, push = [8, 34] }) => {
  const f = useCurrentFrame();
  const k = ramp(f, push[0], push[1], ease.inOut);
  const s = lerp(0.62, 1.0, k);
  const tx = lerp(960 - 620 * 0.62, 960 - focus[0], k), ty = lerp(540 - 780 * 0.62, 540 - focus[1], k);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <AbsoluteFill style={{ perspective: 2400 }}>
        <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${tx}px, ${ty}px) scale(${s}) rotateX(10deg) rotateZ(-11deg)`, transformOrigin: `${focus[0]}px ${focus[1]}px` }}>{page}</div>
      </AbsoluteFill>
      <Vignette strength={0.7} />
      <Pill text={pill} x={1180} y={880} start={pillStart} size={46} dot={pillDot} />
      <Grain id="doc" />
    </AbsoluteFill>
  );
};

/** 1.19 «Это расчёт автора,…»: our squared sheet with the formula L = σ / (ρ·g); the line «L ≈ 13–26 км» gets the lime marker. */
export const D19Calc: React.FC = () => (
  <DocShot focus={[560, 820]} pill="расчёт автора" pillDot={C.lime} pillStart={10} push={[0, 30]} page={
    <Paper>
      <div style={{ fontFamily: FONT.small, fontSize: 52, color: "#30353b", fontWeight: 600, marginBottom: 40 }}>Длина, при которой канат рвётся под собственным весом</div>
      <div style={{ fontFamily: FONT.head, fontSize: 120, fontWeight: 800, color: "#16181b", margin: "30px 0 50px" }}>L = σ / (ρ · g)</div>
      <div style={{ fontFamily: FONT.small, fontSize: 50, color: "#30353b", lineHeight: 1.6 }}>σ ≈ 1–2 ГПа (прочность стали)<br />ρ ≈ 7 850 кг/м³ (плотность)<br />g ≈ 9,8 м/с²</div>
      <div style={{ marginTop: 40 }}><Marker start={18} size={104}>L ≈ 13–26 км</Marker></div>
      <div style={{ fontFamily: FONT.small, fontSize: 40, color: "#69707a", marginTop: 40 }}>без износа, без кабины, без запаса прочности</div>
    </Paper>
  } />
);

/** 1.38 «Это заявка производителя,…»: neutral press-release mock-up, lime marker over «до 1 км», crimson pill. */
export const D38Press: React.FC = () => {
  const bar = (w: number, i: number) => <div key={i} style={{ height: 26, width: `${w}%`, background: "#d3d7dc", borderRadius: 6, margin: "22px 0" }} />;
  return (
    <DocShot focus={[600, 880]} pill="заявка производителя" pillDot={C.crimson} pillStart={12} push={[0, 34]} page={
      <Paper grid={false}>
        <div style={{ fontFamily: FONT.head, fontSize: 46, fontWeight: 800, color: "#8b939b", letterSpacing: 6 }}>ПРЕСС-РЕЛИЗ</div>
        <div style={{ fontFamily: FONT.head, fontSize: 84, fontWeight: 800, color: "#16181b", lineHeight: 1.1, margin: "30px 0 40px" }}>Трос из углеродного волокна для высотных лифтов</div>
        {[96, 88, 92, 70].map(bar)}
        <div style={{ fontFamily: FONT.small, fontSize: 54, color: "#30353b", margin: "26px 0 0" }}>Подъём на одной кабине</div>
        <Marker start={16} size={110}>до 1 км</Marker>
        {[94, 86, 90, 60].map(bar)}
      </Paper>
    } />
  );
};

// ---------------------------------------------------------------- 1.24 ×10
/**
 * 1.24 «…они берут запас прочности порядка десяти раз.»: on graphite ten identical weight blocks drop into a row one by
 * one (0.1 s); the first is lime, nine grey; a white bracket under the row; outline «×10» above.
 */
export const B24Ten: React.FC = () => {
  const f = useCurrentFrame();
  const pull = ramp(f, 0, 96, (x) => x);
  const cam: Cam = { pos: [0, 3.2, 15 + pull * 0.8], target: [0, 0.6, 0], fov: 34 };
  const grey = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#7d848c", roughness: 0.5, metalness: 0.45, clearcoat: 0.2, clearcoatRoughness: 0.6 }), []);
  const lime = useMemo(() => new THREE.MeshPhysicalMaterial({ color: C.lime, roughness: 0.45, metalness: 0.05, clearcoat: 0.3, clearcoatRoughness: 0.5 }), []);
  const xs = Array.from({ length: 10 }, (_, i) => (i - 4.5) * 1.05);
  const a = project([xs[0] - 0.5, -0.12, 0.5], cam), b = project([xs[9] + 0.5, -0.12, 0.5], cam);
  return (
    <Stage cam={cam} bg="graphite" id="b24"
      underlay={f >= 50 ? <OutlineGlyphs text="×10" size={330} x={960} y={250} start={52} seed="x10" /> : null}
      overlay={f >= 40 ? (
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <path d={`M${a.x} ${a.y}V${a.y + 40}H${b.x}V${b.y}`} fill="none" stroke="#fff" strokeWidth={6}
            strokeDasharray={3000} strokeDashoffset={3000 * (1 - ramp(f, 40, 50, ease.out))} style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,.6))" }} />
        </svg>) : null}>
      {xs.map((x, i) => {
        const t0 = 6 + i * 3.2;
        const t = Math.max(0, (f - t0) / 7);
        const y = t >= 1 ? Math.max(0, 0.15 * Math.sin((f - t0 - 7) * 0.9) * Math.exp(-(f - t0 - 7) / 3)) : 5 * (1 - t * t);
        return f >= t0 ? (
          <group key={i} position={[x, y + 0.45, 0]}>
            <RoundedBox args={[0.9, 0.9, 0.9]} radius={0.08} smoothness={3} material={i === 0 ? lime : grey} />
            <mesh position={[0, 0.5, 0]} material={i === 0 ? lime : grey}><torusGeometry args={[0.16, 0.05, 10, 24, Math.PI]} /></mesh>
          </group>
        ) : null;
      })}
      <GroundShadow size={[13, 3]} opacity={0.5} />
    </Stage>
  );
};

// ---------------------------------------------------------------- 1.26 three constructions
/** 1.26 «Это тоже расчёт, настоящие нормы строже…»: three different rope sections in the light studio turning; pill «конструкция каната». */
export const S26Sections: React.FC = () => {
  const f = useCurrentFrame();
  const orbit = lerp(-0.18, 0.18, ramp(f, 0, 108, (x) => x));
  const cam: Cam = { pos: [Math.sin(orbit) * 12, 5.2, Math.cos(orbit) * 12], target: [0, 0.4, 0], fov: 32 };
  const kinds = [{ lay: 6, color: "#a3abb3", sc: 1.25 }, { lay: 5, color: "#8d959d", sc: 1.4 }, { lay: 8, color: "#b6bdc4", sc: 1.05 }];
  return (
    <Stage cam={cam} bg="studio" id="s26" exposure={1.0} room="room"
      overlay={<Pill text="конструкция каната" x={760} y={930} start={14} size={46} />}>
      {kinds.map((k, i) => (
        <group key={i} position={[(i - 1) * 3.6, 0, 0]} rotation={[0, f * 0.012 + i, 0]} scale={k.sc}>
          <group scale={0.5} position={[0, -k.lay * 0.25, 0]}>
            <SteelRope periods={1} lay={k.lay} y0={0} color={k.color} roughness={0.3} tubular={70} radial={8} />
            <RopeEndCaps y={k.lay} lay={k.lay} />
          </group>
          <GroundShadow position={[0, -k.lay * 0.25 - 0.02, 0]} size={[3, 3]} opacity={0.35} />
        </group>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- 1.36 scales ×5
/**
 * 1.36 «…трос примерно в пять раз легче стального…»: Г17 scales in the studio: one steel hank on the left; on the right
 * five black carbon hanks drop one after another; on the fifth the beam levels; outline «×5 легче».
 */
export const S36Scales: React.FC = () => {
  const f = useCurrentFrame();
  const drops = [6, 15, 24, 33, 42];
  const n = drops.filter((t) => f >= t + 5).length;
  const elastic = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -8 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1);
  const target = -0.24 + 0.048 * n;
  const lastT = drops.reduce((a, t) => (f >= t + 5 ? t + 5 : a), -100);
  const prev = -0.24 + 0.048 * Math.max(0, n - 1);
  const tilt = n === 0 ? -0.24 : lerp(prev, target, elastic(Math.min(1, (f - lastT) / 18)));
  const cam: Cam = { pos: [0, 2.9, 9.4 - ramp(f, 0, 86, (x) => x) * 0.3], target: [0, 1.95, 0], fov: 34 };
  return (
    <Stage cam={cam} bg="studio" id="s36" exposure={1.05} room="room"
      underlay={f >= 50 ? <OutlineGlyphs text="×5 легче" size={210} x={960} y={190} start={52} seed="x5" color="#3a3f45" glow={0.2} /> : null}>
      <group position={[0, -0.2, 0]}>
        <ScalesModel tilt={tilt}
          left={<group position={[0, 0.3, 0]} scale={0.55}><RopeHank tilt={0} /></group>}
          right={<group>{drops.map((t, i) => {
            if (f < t) return null;
            const k = Math.min(1, (f - t) / 5);
            return <group key={i} position={[(i % 2 ? 0.12 : -0.1), 0.12 + i * 0.13 + (1 - k * k) * 3, (i % 3) * 0.05]} scale={0.42}><RopeHank tilt={0} dark /></group>;
          })}</group>} />
        <GroundShadow size={[3.6, 2.2]} opacity={0.35} />
      </group>
    </Stage>
  );
};

// ---------------------------------------------------------------- 1.44–1.46 Otis 1854 reconstruction
const iron = { color: "#4a4f56", roughness: 0.42, metalness: 0.85 };
/** Oak-like wood grain (canvas): long streaks + a few knots. */
const useWood = () => useMemo(() => {
  const c = document.createElement("canvas"); c.width = 128; c.height = 512; const g = c.getContext("2d")!;
  g.fillStyle = "#7b5536"; g.fillRect(0, 0, 128, 512);
  for (let i = 0; i < 70; i++) {
    const x = random(`wx${i}`) * 128, w = 1 + random(`ww${i}`) * 3, l = random(`wl${i}`) * 0.35;
    g.fillStyle = `rgba(${random(`wc${i}`) > 0.5 ? "40,24,12" : "160,118,78"},${0.15 + l})`; g.fillRect(x, 0, w, 512);
  }
  for (let k = 0; k < 3; k++) { const y = 80 + k * 160, x = 30 + random(`kx${k}`) * 70; g.strokeStyle = "rgba(45,26,12,.5)"; g.lineWidth = 2; for (let r = 3; r < 16; r += 4) { g.beginPath(); g.ellipse(x, y, r, r * 2.6, 0, 0, Math.PI * 2); g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.78, metalness: 0 });
}, []);
/** Toothed rack (ratchet) on a guide post. */
const Rack: React.FC<{ x: number; dir: 1 | -1; wood: THREE.Material }> = ({ x, dir, wood }) => (
  <group position={[x, 0, 0]}>
    <mesh position={[0, 4, 0]} material={wood}><boxGeometry args={[0.36, 8, 0.5]} /></mesh>
    {Array.from({ length: 30 }, (_, i) => (
      <mesh key={i} position={[dir * 0.2, 0.4 + i * 0.25, 0]} rotation={[0, 0, dir * 0.6]}><boxGeometry args={[0.12, 0.14, 0.34]} /><meshStandardMaterial {...iron} /></mesh>
    ))}
  </group>
);

/**
 * 1.44–1.46 «…велел перерубить канат под поднятой кабиной, и она не упала: сработала защёлка.»: our 3D reconstruction
 * (wood + iron, no cartoon): raised platform in a frame with toothed guide racks; an axe swings and cuts the hoist rope,
 * the platform drops a few cm, the spring pawls snap into the teeth (shake); camera pushes to the pawl, callout «защёлка».
 */
export const O44Otis: React.FC = () => {
  const f = useCurrentFrame();
  const cut = 70;
  const drop = f < cut ? 0 : f < cut + 7 ? -0.5 * 9.8 * ((f - cut) / 30) ** 2 * 6 : -0.13 + 0.03 * Math.exp(-(f - cut - 7) / 3) * Math.cos((f - cut - 7) * 1.1);
  const caught = f >= cut + 7;
  const pawl = caught ? 0.95 : f >= cut ? interpolate(f, [cut, cut + 7], [0, 0.95], clamp) : 0;
  const sh = caught ? Math.max(0, 1 - (f - cut - 7) / 9) : 0;
  const macro = ramp(f, 92, 122, ease.inOut);
  const py = 3.2 + drop;
  const wood = useWood();
  const camWide: Cam = { pos: [2.6, 4.1, 8.2 - ramp(f, 0, 90, (x) => x) * 0.8], target: [0, 3.9, 0], fov: 36 };
  const camMacro: Cam = { pos: [0.3, py + 0.9, 3.4], target: [-1.0, py, 0], fov: 34 };
  const cam: Cam = {
    pos: camWide.pos.map((v, i) => lerp(v, camMacro.pos[i], macro) + (i < 2 ? Math.sin(f * (3 + i)) * 0.06 * sh : 0)) as any,
    target: camWide.target.map((v, i) => lerp(v, camMacro.target[i], macro)) as any, fov: 36 - 2 * macro,
  };
  // axe: raised at the right, swings in 62–70
  const swing = ramp(f, 40, 62, ease.out) * 0.4 + ramp(f, 62, 70, ease.in) * 0.6;
  const axeA = lerp(1.6, -0.05, ramp(f, 62, 70, ease.in)) - (f < 62 ? (1 - ramp(f, 40, 62, ease.out)) * 0.6 : 0);
  const axeIn = ramp(f, 30, 50, ease.out);
  const ropeTopGap = f >= cut ? Math.min(1.2, (f - cut) * 0.12) : 0;
  return (
    <Stage cam={cam} id="o44" seed={144} exposure={0.95}
      overlay={f >= 112 ? <Callout3D cam={cam} at={[-1.25, py + 0.1, 0.15]} text="защёлка" start={112} dir={1} rise={110} shelf={380} size={84} /> : null}>
      <Rack x={-1.45} dir={1} wood={wood} />
      <Rack x={1.45} dir={-1} wood={wood} />
      <mesh position={[0, 8.15, 0]} material={wood}><boxGeometry args={[3.6, 0.36, 0.6]} /></mesh>
      <mesh position={[0, 8.0, 0.0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.28, 0.28, 0.3, 24]} /><meshStandardMaterial {...iron} /></mesh>
      {/* platform with arched iron spring */}
      <group position={[0, py, 0]}>
        <mesh material={wood}><boxGeometry args={[2.5, 0.2, 1.6]} /></mesh>
        <mesh position={[0, 0.9, 0]} rotation={[0, 0, 0]}><torusGeometry args={[1.05, 0.05, 10, 40, Math.PI]} /><meshStandardMaterial {...iron} /></mesh>
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 1.05, 0.15, 0]} rotation={[0, 0, s * (-0.9 + pawl * 0.9)]}>
            <mesh position={[s * 0.18, 0, 0]}><boxGeometry args={[0.42, 0.1, 0.24]} /><meshStandardMaterial color={caught ? "#4a4f55" : "#3b3f44"} roughness={0.5} metalness={0.75} emissive={C.lime} emissiveIntensity={caught && macro > 0.5 ? 0.25 : 0} /></mesh>
          </group>
        ))}
        {/* crates on the platform for scale */}
        <mesh position={[-0.5, 0.35, 0.1]}><boxGeometry args={[0.6, 0.56, 0.6]} /><meshStandardMaterial color="#8a6a46" roughness={0.85} /></mesh>
        <mesh position={[0.35, 0.28, -0.2]}><cylinderGeometry args={[0.26, 0.26, 0.42, 20]} /><meshStandardMaterial color="#6d5236" roughness={0.85} /></mesh>
      </group>
      {/* hoist rope: from the arch top to the pulley; cut at `cut` -> upper part flicks up, lower part falls */}
      <mesh position={[0, (py + 1.95 + 8) / 2 + ropeTopGap * 0.6, 0]} scale={[1, Math.max(0.01, 1 - ropeTopGap / 6), 1]}>
        <cylinderGeometry args={[0.035, 0.035, 8 - (py + 1.95), 10]} /><meshStandardMaterial color="#b49b74" roughness={0.9} />
      </mesh>
      {/* axe */}
      <group position={[lerp(4, 0.75, axeIn), 6.1, 0.3]} rotation={[0, 0, axeA]} visible={f >= 30}>
        <mesh position={[0.15, -0.9, 0]} material={wood}><cylinderGeometry args={[0.06, 0.075, 2.1, 12]} /></mesh>
        <mesh position={[-0.28, 0.12, 0]} rotation={[0, 0, 0.1]}><boxGeometry args={[0.75, 0.42, 0.06]} /><meshStandardMaterial color="#9aa1a8" metalness={0.9} roughness={0.28} /></mesh>
        <mesh position={[-0.68, 0.12, 0]}><boxGeometry args={[0.06, 0.6, 0.03]} /><meshStandardMaterial color="#e8ecef" metalness={1} roughness={0.15} /></mesh>
      </group>
      <GroundShadow size={[5, 3]} opacity={0.55} />
      {swing > 2 && null}
    </Stage>
  );
};

// ---------------------------------------------------------------- archive plates in 2.5D (Р1) and the 1854 counter (Г11)
/**
 * Р1 2.5D plate: the engraving/lithograph on two depth layers (full plate + a feathered centre cut-out that moves
 * faster), warm light sweep, drifting dust motes; push 8%.
 */
export const Parallax: React.FC<{ src: string; credit?: string; focus?: [number, number]; children?: React.ReactNode; dim?: number; blur?: number; sepia?: boolean }> = ({ src, credit, focus = [50, 50], children, dim = 0, blur = 0, sepia = true }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(f, [0, durationInFrames], [0, 1], { ...clamp, easing: ease.inOut });
  const filt = `${sepia ? "sepia(.35) " : ""}contrast(1.08) brightness(${1 - dim}) blur(${blur}px)`;
  const img = (s: number, dx: number, dy: number, mask?: string) => (
    <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px) scale(${s})`, transformOrigin: `${focus[0]}% ${focus[1]}%`, WebkitMaskImage: mask, filter: filt }}>
      <Img src={staticFile(src)} style={{ width: 1920, height: 1080, objectFit: "cover" }} />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      {img(1.06 + 0.05 * p, -10 * p, 0)}
      {img(1.08 + 0.1 * p, -36 * p, -8 * p, `radial-gradient(ellipse 34% 40% at ${focus[0]}% ${focus[1] + 6}%, #000 55%, transparent 100%)`)}
      <AbsoluteFill style={{ background: `linear-gradient(${100 + 30 * p}deg, rgba(255,214,150,0) 30%, rgba(255,214,150,.16) 48%, rgba(255,214,150,0) 62%)`, mixBlendMode: "screen" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 46 }, (_, i) => {
          const x = (random(`dx${i}`) * 1920 + f * (0.6 + random(`dv${i}`)) * 3) % 1920, y = (random(`dy${i}`) * 1080 - f * 0.8 * random(`du${i}`) + 1080) % 1080;
          return <circle key={i} cx={x} cy={y} r={1 + random(`dr${i}`) * 2.4} fill="#fff4dc" opacity={0.15 + 0.35 * random(`do${i}`)} />;
        })}
      </svg>
      <Vignette strength={0.55} />
      {children}
      {credit && <SourceCredit text={credit} />}
      <Grain id={`px${src.length}`} opacity={0.05} />
    </AbsoluteFill>
  );
};

/** 1.41 «Лифт на тросе придумали давно.»: New York Crystal Palace interior (c1853 lithograph, Library of Congress, PD) in 2.5D. */
export const A41Palace: React.FC = () => <Parallax src="img/c1_crystal_palace.jpg" focus={[50, 45]} credit="Литография, ок. 1853, Библиотека Конгресса, общественное достояние" />;

/** 1.42 «В тысяча восемьсот пятьдесят четвёртом году…»: the same plate darkens and blurs (П6), silver counter rolls to «1854», «Нью-Йорк». */
export const A42Year: React.FC = () => {
  const f = useCurrentFrame();
  const d = ramp(f, 0, 9, ease.out);
  return (
    <Parallax src="img/c1_crystal_palace.jpg" focus={[50, 45]} dim={0.62 * d} blur={8 * d}>
      <CounterPlate x={960} y={520} text="1854" from="1800" start={6} rollDur={30} size={170} caption="Нью-Йорк" />
    </Parallax>
  );
};

/** 1.43 «…на выставке в Нью-Йорке Элиша Отис…»: the 1854 engraving of Otis on the raised platform, 2.5D, label «Элиша Отис». */
export const A43Otis: React.FC = () => (
  <Parallax src="img/c1_otis1854.jpg" focus={[50, 40]} credit="Гравюра 1854 г., общественное достояние">
    <PinLabel text="Элиша Отис" x={1130} y={330} start={14} size={46} />
  </Parallax>
);
