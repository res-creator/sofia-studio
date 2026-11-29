import { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { WorldGrade } from "../../../lib/Grade";
import { HudBug, HudStat } from "../../../lib/race/Hud";
import { TrackedLabel } from "../../../lib/race/TrackedLabel";
import { CameraRig, project, type Cam } from "../../../lib/three/CameraRig";
import { GLSetup } from "../../../lib/three/env";
import { C, FONT, ease } from "../../../lib/theme";
import { Cells } from "../../../lib/b2/Egg";
import { SHOTS, FILM_FROM } from "../timeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;

// 3.07 «Гоша пришёл вторым.» — a race PHOTO-FINISH print built in code: line-scan look (the static world smears into
// horizontal streaks, only what crosses the line is drawn sharp), time scale along the bottom, the finish line, two heads.
const streaks = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => {
    if (t) return t;
    const cv = document.createElement("canvas"); cv.width = 64; cv.height = 1024; const g = cv.getContext("2d")!;
    let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let y = 0; y < 1024; y++) {
      const v = 0.5 + 0.5 * Math.sin(y * 0.031) * Math.sin(y * 0.0071 + 1) + (r() - 0.5) * 0.35;
      const warm = Math.max(0, Math.sin(y * 0.004 + 0.6));
      g.fillStyle = `rgb(${Math.round(18 + 70 * v * warm + 14 * v)},${Math.round(40 + 50 * v)},${Math.round(44 + 46 * v * (1 - warm))})`; g.fillRect(0, y, 64, 1);
    }
    t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
})();
export const PhotoFinish: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 44], [0, 1], { ...clamp, easing: ease.out });
  const cam: Cam = { pos: [-0.7 - 0.5 * push, 0.05, 44 - 10 * push], target: [-0.7 - 0.5 * push, 0.05, 0], fov: 8.5 };
  const bg = useMemo(() => new THREE.MeshBasicMaterial({ map: streaks(), toneMapped: false }), []);
  const tFreeze = 219.0;
  const A: [number, number, number] = [0.42, 0.75, 0], B: [number, number, number] = [-0.12, -0.7, 0]; // winner head past the line, Гоша a hair behind
  const a = project(A, cam), b = project(B, cam);
  const lx = project([0.18, 0, 0], cam).x;
  const pop = interpolate(f, [2, 9], [0, 1], { ...clamp, easing: ease.out });
  return (
    <WorldGrade world="micro" amount={0.5} id="c3g" top={<>
      {/* finish line + time scale like a real photo-finish print */}
      <div style={{ position: "absolute", left: lx - 3, top: 0, width: 6, height: 1080, background: C.lime, boxShadow: "0 0 18px rgba(215,224,18,.7)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <rect x={0} y={990} width={1920} height={90} fill="rgba(8,10,12,.82)" />
        {Array.from({ length: 97 }, (_, i) => <line key={i} x1={i * 20} x2={i * 20} y1={990} y2={i % 5 === 0 ? 1030 : 1010} stroke="#fff" strokeWidth={i % 5 === 0 ? 3 : 1.5} opacity={0.8} />)}
      </svg>
      <div style={{ position: "absolute", left: 64, top: 56, background: "#fff", color: "#0B0F14", fontFamily: FONT.head, fontWeight: 900, fontSize: 44, padding: "10px 22px",
        clipPath: `inset(0 ${100 - pop * 100}% 0 0)` }}>ФОТОФИНИШ</div>
      <TrackedLabel at={{ x: a.x, y: a.y, s: 1 }} box={[200, 120]} name="1" side="right" lead={[90, -40]} start={4} size={70} color="#ffffff" />
      <TrackedLabel at={{ x: b.x, y: b.y, s: 1 }} box={[200, 120]} name="ГОША" chip="2" sub="пришёл вторым" side="left" lead={[90, 150]} start={10} size={84} />
    </>}>
      <AbsoluteFill style={{ background: "#0a1416" }}>
        <ThreeCanvas width={1920} height={1080} gl={{ antialias: true }}>
          <CameraRig {...cam} near={1} far={500} />
          <GLSetup exposure={1.1} />
          <mesh material={bg} position={[0, 0, -5]}><planeGeometry args={[30, 12]} /></mesh>
          <Cells n={2} t={tFreeze} seed="pf" cell={(i) => ({ p: i === 0 ? [A[0] - 0.02, A[1], 0] : [B[0] - 0.02, B[1], 0], d: [1, 0, 0], hi: i === 1 ? 0.35 : 0 })} />
        </ThreeCanvas>
      </AbsoluteFill>
    </WorldGrade>
  );
};

// 3.08 «Миллионы шагов, и ничего.» — back in the race: a runner's legs pass the low camera; broadcast stats: шагов → приз.
export const Steps: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WorldGrade world="race" id="c3h" top={<>
      <HudBug title="ЗАБЕГ · ПРЯМОЙ ЭФИР" start={-30} clockFrom={(FILM_FROM + from("steps")) / 30} />
      <HudStat label="шагов" value="миллионы" x={64} y={640} size={96} start={2} />
      <HudStat label="приз" value="—" x={64} y={840} size={96} start={34} accent={C.crimsonBright} />
    </>}>
      <Footage src="b2_steps.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    </WorldGrade>
  );
};
