import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { GraphiteBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { OutlineGlyphs } from "../../../lib/Type";
import { CameraRig } from "../../../lib/three/CameraRig";
import { GLSetup, StudioEnv } from "../../../lib/three/env";
import { GroundShadow } from "../../../lib/three/GroundShadow";
import { C, FONT, ease } from "../../../lib/theme";
import { DocPage } from "../../../lib/d/DocPage";
import { IconCircle } from "../../../lib/d/IconCircle";
import { Mark, TagPill, TypedWord } from "../../../lib/d/overlays";
import { Earth, OrbitRing, Satellite, SpaceLights, useTexturesReady } from "../../../lib/d/space";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Г11 silver plate with a short caption («конец XIX века»), opens from a strip in 0.3 s. */
const SilverPlate: React.FC<{ text: string; x: number; y: number; start: number }> = ({ text, x, y, start }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [start, start + 9], [0.04, 1], { ...clamp, easing: ease.out });
  const o = interpolate(f, [start, start + 3], [0, 1], clamp);
  return (
    <div style={{
      position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scaleY(${k})`, opacity: o,
      background: "linear-gradient(180deg,#f4f6f8 0%,#c3c9cf 46%,#9aa2aa 54%,#e2e6ea 100%)", borderRadius: 60, padding: "18px 54px",
      boxShadow: "0 14px 30px rgba(0,0,0,.55), inset 0 2px 0 rgba(255,255,255,.9), inset 0 -2px 0 rgba(0,0,0,.25)",
      fontFamily: FONT.head, fontWeight: 800, fontSize: 52, color: "#1b1e22", whiteSpace: "nowrap",
    }}>{text}</div>
  );
};

/**
 * 6.05 «Циолковский в конце девятнадцатого века…» — Г21-style board: his portrait (PD photo) cut out on graphite, slides in,
 * name typed beside it, Г11 silver plate «конец XIX века». Slow 5% push.
 */
export const S605Tsiolkovsky: React.FC = () => {
  const f = useCurrentFrame();
  const inK = interpolate(f, [0, 10], [0, 1], { ...clamp, easing: ease.out });
  const push = interpolate(f, [0, 86], [1, 1.05], clamp);
  return (
    <AbsoluteFill>
      <GraphiteBackground />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <div style={{ position: "absolute", left: 300 - (1 - inK) * 200, top: 150, width: 560, height: 760, opacity: inK, borderRadius: 10, overflow: "hidden",
          boxShadow: "0 30px 70px rgba(0,0,0,.7), 0 0 0 8px #e9ecef", transform: "rotate(-2deg)" }}>
          <Img src={staticFile("img/d6/tsiolkovsky.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.1) sepia(.15)" }} />
        </div>
        <TypedWord text="Константин" x={1000} y={430} size={80} start={6} anchor="left" perChar={1.1} />
        <TypedWord text="Циолковский" x={1000} y={530} size={96} start={14} anchor="left" perChar={1.1} weight={900} />
        <SilverPlate text="конец XIX века" x={1290} y={700} start={30} />
      </AbsoluteFill>
      <Vignette strength={0.35} />
      <Grain id="s605" opacity={0.035} />
    </AbsoluteFill>
  );
};

/** 6.07 «…а позже Юрий Арцутанов…» — name typed on graphite; below it a 3D icon: small Earth, orbit ring, satellite circling. */
export const S607Artsutanov: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [10, 20], [0, 1], { ...clamp, easing: ease.back });
  const a = f * 0.05;
  const ready = useTexturesReady();
  return (
    <AbsoluteFill>
      <GraphiteBackground />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 61], [1, 1.03])})` }}>
        <TypedWord text="Юрий Арцутанов" x={960} y={330} size={104} start={0} perChar={1.3} weight={900} />
        <AbsoluteFill style={{ transform: `translateY(150px) scale(${k})`, opacity: Math.min(1, k * 2) }}>
          {ready && <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
            <CameraRig pos={[0, 1.8, 9]} target={[0, 0, 0]} fov={30} />
            <GLSetup />
            <SpaceLights k={1.1} />
            <group rotation={[0.25, 0, 0.12]}>
              <group rotation={[0, f * 0.01, 0]}><Earth /></group>
              <OrbitRing r={2.3} opacity={0.8} color="#ffffff" />
              <Satellite position={[Math.cos(a) * 2.3, 0, -Math.sin(a) * 2.3]} scale={1.8} rotation={[0, a, Math.PI / 2]} />
            </group>
          </ThreeCanvas>}
        </AbsoluteFill>
      </AbsoluteFill>
      <Vignette strength={0.35} />
      <Grain id="s607" opacity={0.03} />
    </AbsoluteFill>
  );
};

/** 6.12 «Это тоже мой расчёт на пальцах,…» — the squared sheet of the author's estimate, new line under the lime marker. */
export const S612CalcSheet: React.FC = () => (
  <DocPage grid markStart={22} focus={0.3} title="Расчёт на пальцах" lines={[
    { text: "Стальной трос рвётся под своим весом:", hand: true, size: 46 },
    { text: "от 13 до 26 км", hand: true, size: 54, bold: true, gap: 50 },
    { text: "Космический лифт: 35,5 тыс. км", hand: true, size: 46 },
    { text: "Трос длиннее больше чем в 1000 раз", hand: true, size: 46, bold: true, mark: true },
  ]}>
    <TagPill text="расчёт автора" x={1360} y={180} start={8} size={42} />
  </DocPage>
);

/** 6.18 «Но по обзорам,…» — our own mock "review" page (paraphrase), lime marker over the key line, pill «пересказ обзоров». */
export const S618Review: React.FC = () => (
  <DocPage markStart={16} focus={0.36} title="Обзор: нанотрубки" tilt={[10, 14, 2]} lines={[
    { bar: 0.94, size: 34 }, { bar: 0.88, size: 34 }, { bar: 0.97, size: 34 }, { bar: 0.6, size: 34, gap: 44 },
    { text: "Длинные нити вырастить пока не умеют:", size: 46, bold: true, mark: true, gap: 8 },
    { text: "получаются только короткие кусочки.", size: 46, bold: true, mark: true, gap: 44 },
    { bar: 0.9, size: 34 }, { bar: 0.95, size: 34 }, { bar: 0.7, size: 34 },
  ]}>
    <TagPill text="пересказ обзоров" x={240} y={180} start={6} size={42} />
  </DocPage>
);

// ---- 6.13 material bars ----------------------------------------------------------------------------------------------
const useWeave = () => useMemo(() => {
  const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d")!;
  g.fillStyle = "#101113"; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) for (let x = 0; x < 128; x += 16) {
    const h = ((x + y) / 16) % 2 === 0;
    const gr = g.createLinearGradient(x, y, h ? x + 16 : x, h ? y : y + 16);
    gr.addColorStop(0, "#2a2c30"); gr.addColorStop(0.5, "#5a5e66"); gr.addColorStop(1, "#1d1f22");
    g.fillStyle = gr; g.fillRect(x + 1, y + 1, 14, 14);
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1.5); t.colorSpace = THREE.SRGBColorSpace; return t;
}, []);
const useBrushed = () => useMemo(() => {
  const c = document.createElement("canvas"); c.width = 256; c.height = 64; const g = c.getContext("2d")!;
  g.fillStyle = "#8a8f95"; g.fillRect(0, 0, 256, 64);
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(255,255,255,${random(`br${i}`) * 0.12})`; g.fillRect(0, random(`by${i}`) * 64, 256, 1); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}, []);

/** 6.13 «…но вывод простой: известные материалы…» — three sample bars drop onto graphite (steel, aluminium, carbon fibre); each gets a crimson cross. */
export const S613Materials: React.FC = () => {
  const f = useCurrentFrame();
  const weave = useWeave(); const brushed = useBrushed();
  const xs = [-2.2, 0, 2.2];
  const mats = [
    <meshStandardMaterial key="s" map={brushed} color="#c3c8ce" metalness={0.9} roughness={0.38} />,
    <meshStandardMaterial key="a" color="#dfe3e7" metalness={0.75} roughness={0.5} />,
    <meshStandardMaterial key="c" map={weave} metalness={0.3} roughness={0.42} />,
  ];
  const labels = ["сталь", "алюминий", "углеволокно"];
  const drop = (i: number) => interpolate(f, [2 + i * 5, 12 + i * 5], [0, 1], { ...clamp, easing: ease.back });
  const push = interpolate(f, [0, 91], [0, 1], clamp);
  const sx = [470, 960, 1455];
  return (
    <AbsoluteFill>
      <GraphiteBackground />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig pos={[0, 2.1, 8.6 - push * 0.4]} target={[0, 0.25, 0]} fov={32} />
        <GLSetup exposure={1.0} />
        <StudioEnv intensity={0.9} />
        <directionalLight position={[-5, 8, 6]} intensity={2.2} color="#fff4e6" />
        <directionalLight position={[6, 2, -5]} intensity={0.8} color="#cfe0ff" />
        <ambientLight intensity={0.25} />
        {xs.map((x, i) => (
          <group key={i} position={[x, 0.32 + (1 - drop(i)) * 3, 0]} rotation={[0, -0.35 + i * 0.05, 0]}>
            <mesh castShadow><boxGeometry args={[1.5, 0.48, 0.6]} />{mats[i]}</mesh>
          </group>
        ))}
        {xs.map((x, i) => <GroundShadow key={i} position={[x, 0.0, 0]} size={[2.8, 1.4]} opacity={0.5 * drop(i)} />)}
      </ThreeCanvas>
      {labels.map((l, i) => <TypedWord key={l} text={l} x={sx[i]} y={760} size={48} start={8 + i * 5} perChar={1} />)}
      {[46, 58, 70].map((t, i) => f >= t ? <Mark key={i} kind="cross" x={sx[i] + 120} y={430} size={110} start={t} /> : null)}
      <Vignette strength={0.35} />
      <Grain id="s613" opacity={0.03} />
    </AbsoluteFill>
  );
};

/** 6.21 «…а материал,…» — Г16 podium: gold «1» with an empty specimen stand, silver/bronze around, outline «?» drops above. */
export const S621Pedestal: React.FC = () => {
  const f = useCurrentFrame();
  const up = (i: number) => interpolate(f, [i * 3, i * 3 + 10], [0, 1], { ...clamp, easing: ease.back });
  const gold = useMemo(() => new THREE.MeshStandardMaterial({ color: "#f4c84e", metalness: 0.35, roughness: 0.38, emissive: "#5a3f08", emissiveIntensity: 0.35 }), []);
  const silver = useMemo(() => new THREE.MeshStandardMaterial({ color: "#eef1f4", metalness: 0.2, roughness: 0.45 }), []);
  const bronze = useMemo(() => new THREE.MeshStandardMaterial({ color: "#e0a06a", metalness: 0.3, roughness: 0.42 }), []);
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1d1f22", metalness: 0.5, roughness: 0.3 }), []);
  const blocks: [number, number, THREE.Material][] = [[-2.05, 1.3, silver], [0, 1.9, gold], [2.05, 0.95, bronze]];
  return (
    <AbsoluteFill>
      <GraphiteBackground />
      <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
        <CameraRig pos={[0, 2.2, 10.2 - f * 0.01]} target={[0, 1.3, 0]} fov={32} />
        <GLSetup />
        <StudioEnv intensity={1.1} />
        <directionalLight position={[-5, 8, 6]} intensity={2.4} color="#fff4e6" />
        <directionalLight position={[6, 2, -5]} intensity={0.8} color="#cfe0ff" />
        <ambientLight intensity={0.25} />
        {blocks.map(([x, h, m], i) => (
          <group key={i} position={[x, (h / 2) * up(i), 0]} scale={[1, Math.max(0.01, up(i)), 1]}>
            <mesh material={m}><boxGeometry args={[2, h, 1.6]} /></mesh>
          </group>
        ))}
        <group position={[0, 1.9 * up(1), 0]} scale={up(1)}>
          <mesh material={dark} position={[0, 0.08, 0]}><cylinderGeometry args={[0.45, 0.55, 0.16, 48]} /></mesh>
          <mesh material={dark} position={[0, 0.3, 0]}><cylinderGeometry args={[0.06, 0.06, 0.3, 16]} /></mesh>
          <mesh material={dark} position={[0, 0.46, 0]}><cylinderGeometry args={[0.32, 0.32, 0.04, 48]} /></mesh>
        </group>
        <GroundShadow position={[0, 0, 0]} size={[8, 2.6]} opacity={0.5} />
      </ThreeCanvas>
      {[["2", 640, 760], ["1", 960, 690], ["3", 1280, 800]].map(([t, x, y], i) => (
        <div key={i} style={{ position: "absolute", left: x as number, top: y as number, transform: "translate(-50%,-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 96,
          color: "rgba(255,255,255,.92)", textShadow: "0 4px 10px rgba(0,0,0,.5)", opacity: up(i) }}>{t}</div>
      ))}
      <OutlineGlyphs text="?" size={250} x={960} y={250} start={10} seed="pq6" />
      <Vignette strength={0.35} />
      <Grain id="s621" opacity={0.03} />
    </AbsoluteFill>
  );
};

// 6.30 / 6.32 / 6.34 / 6.36 — Г18 the three barriers. Each is the same ring in a later state (continuity across cuts).
export const S630CircleIntro: React.FC = () => <IconCircle appear />;
export const S632CirclePile: React.FC = () => <IconCircle checks={[8, null]} spinFrom={71} />;
export const S634CircleWind: React.FC = () => <IconCircle checks={[-20, 8]} spinFrom={132} />;
export const S636CircleRope: React.FC = () => <IconCircle checks={[-20, -20]} ropeRed={2} promised={30} spinFrom={188} />;

/**
 * 6.56 final card (held to the end of the narration): graphite, channel name, «Подписаться» button; on the right a thin rope
 * with the lime cabin «Тимур» riding down (he reads the comments on the way down).
 */
export const S656EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [4, 14], [0, 1], { ...clamp, easing: ease.back });
  const cabY = interpolate(f, [0, 92], [250, 700], { ...clamp, easing: ease.inOut });
  const press = f > 60 && f < 66 ? 0.94 : 1;
  return (
    <AbsoluteFill>
      <GraphiteBackground />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 92], [1, 1.03])})` }}>
        <TypedWord text="Мысленный" x={760} y={420} size={110} start={0} perChar={1} weight={900} />
        <TypedWord text="эксперимент" x={760} y={545} size={110} start={6} perChar={1} weight={900} />
        <div style={{
          position: "absolute", left: 760, top: 700, transform: `translate(-50%,-50%) scale(${k * press})`, opacity: Math.min(1, k * 2),
          background: C.crimson, color: "#fff", fontFamily: FONT.head, fontWeight: 800, fontSize: 56, padding: "22px 64px", borderRadius: 60,
          boxShadow: "0 14px 34px rgba(0,0,0,.5), inset 0 2px 0 rgba(255,255,255,.25)",
        }}>Подписаться</div>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <path d={`M1480 0V${cabY - 60}`} stroke="#c9d0d7" strokeWidth={5} />
          <g transform={`translate(1480 ${cabY})`} style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,.6))" }}>
            <rect x={-70} y={-60} width={140} height={150} rx={12} fill={C.lime} />
            <rect x={-48} y={-36} width={96} height={52} rx={6} fill="#20230f" />
            <path d="M-16 50 L16 50 L0 72 Z" fill="#20230f" />
          </g>
        </svg>
        <TagPill text="Тимур" x={1580} y={cabY} start={10} size={40} />
      </AbsoluteFill>
      <Vignette strength={0.35} />
      <Grain id="s656" opacity={0.03} />
    </AbsoluteFill>
  );
};
