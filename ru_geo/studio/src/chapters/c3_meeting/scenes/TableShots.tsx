import { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { C, FONT, ease } from "../../../lib/theme";
import { Beads, Jar, KeyLight, TableSet, heapFill, jarFill } from "../../../lib/b2/Table";
import { PaperSheet, markerCircle, monthPage } from "../../../lib/b2/Paper";
import { Watch, paintClockFace, paintEnamel } from "../../../lib/b2/Watch";
import { SceneWord, Struck } from "../../../lib/b2/hud";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type V3 = [number, number, number];
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

// 3.02 «Обычно за месяц созревает одна.» — warm world: a real paper month page on the table; a marker circles ONE day,
// an amber bead (the egg) settles inside the circle.
export const CalendarOne: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [38, 60], [0, 1], { ...clamp, easing: ease.inOut });
  const k = interpolate(f, [0, 87], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([-1.0, 10.6, 6.8], [-1.4, 9.4, 5.6], k), target: [-2.3, 0, -0.1], fov: 34, roll: -0.03 };
  const DAY = 18;
  const paint = (g: CanvasRenderingContext2D, W: number, H: number) => monthPage(g, W, H, {
    title: "МАРТ", first: 6, days: 31,
    over: (cellAt) => { const c = cellAt(DAY); markerCircle(g, c.x, c.y, c.c * 0.42, p, "#C8321E", 11, 2); },
  });
  const bead = interpolate(f, [58, 70], [0, 1], { ...clamp, easing: ease.back });
  // day 15 position on the sheet (page 6×7.5, canvas 1024×1280): computed from the same grid as monthPage
  const W = 1024, H = 1280, top = 270, left = 56, cw = (W - 112) / 7, ch = (H - top - 60) / 6.1, kk = DAY - 1 + 6;
  const cx = left + cw * ((kk % 7) + 0.5), cy = top + 70 + ch * (Math.floor(kk / 7) + 0.5);
  const sheetRot = -0.12;
  const lx = ((cx / W) - 0.5) * 6, lz = ((cy / H) - 0.5) * 7.5;
  const bx = lx * Math.cos(sheetRot) + lz * Math.sin(sheetRot), bz = -lx * Math.sin(sheetRot) + lz * Math.cos(sheetRot);
  const pts = useMemo(() => new Float32Array([0, 0, 0, 1]), []);
  return (
    <WorldGrade world="warm" id="c3b" top={<SceneWord text={<>ОДНА<span style={{ color: C.lime }}>.</span></>} x={110} y={760} size={170} start={60} sub="обычно — за месяц" />}>
      <TableSet cam={cam} hdriIntensity={0.8} hdriRot={1.4} exposure={1.05}>
        <KeyLight pos={[-7, 10, 4]} intensity={2.6} />
        <PaperSheet paint={paint} paintKey={`c${Math.round(p * 60)}`} pos={[0, 0.06, 0]} rot={[0, sheetRot, 0]} curl={0.18} />
        <group position={[bx, 0.37, bz]} scale={Math.max(0.001, bead)}><Beads pts={pts} r={0.3} emissive={0.6} /></group>
        {/* a second, earlier month page under it: depth */}
        <PaperSheet paint={(g, w, h) => monthPage(g, w, h, { title: "ФЕВРАЛЬ", first: 6, days: 28 })} paintKey="feb" pos={[4.6, 0.01, -3.4]} rot={[0, -0.32, 0]} curl={0.1} />
      </TableSet>
    </WorldGrade>
  );
};

// 3.03 «За всю жизнь их созревает лишь несколько сотен, хотя к рождению запас в яичниках был в тысячи раз больше.»
// A glass jar fills bead by bead (a lifetime: a few hundred) → П3 pull-back: behind it, a mountain of the same beads.
const beadTex = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => {
    if (t) return t;
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d")!;
    g.fillStyle = "#3a1d06"; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) {
      const cx = x * 32 + (y % 2) * 16, cy = y * 29;
      const gr = g.createRadialGradient(cx - 5, cy - 6, 2, cx, cy, 16); gr.addColorStop(0, "#ffe2a8"); gr.addColorStop(0.35, "#e39a3b"); gr.addColorStop(1, "#5a2c08");
      g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 15, 0, Math.PI * 2); g.fill();
    }
    t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(70, 30); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
})();
const HEAP_C: V3 = [-2, 0, -56];
const Heap: React.FC = () => {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ map: beadTex(), roughness: 0.35, emissive: new THREE.Color("#e39a3b"), emissiveIntensity: 0.12 }), []);
  const pts = useMemo(() => heapFill(9000, 24, 13, HEAP_C, 0.16, "hp"), []);
  return (
    <>
      <mesh position={[HEAP_C[0], 6.5, HEAP_C[2]]} material={mat} castShadow receiveShadow><coneGeometry args={[24, 13, 96, 1, true]} /></mesh>
      <Beads pts={pts} r={0.2} detail={1} emissive={0.15} />
    </>
  );
};
export const JarHeap: React.FC = () => {
  const f = useCurrentFrame();
  const all = useMemo(() => jarFill(300, 1.45, 0.08, 0.16, "jf"), []);
  // beads fall in: count rises over the lifetime line, each new bead drops from above
  const cf = interpolate(f, [0, 100], [0, 316], { ...clamp, easing: ease.inOut });
  const count = Math.min(300, Math.round(cf));
  const pts = useMemo(() => {
    const p = new Float32Array(all); for (let i = Math.max(0, count - 16); i < count; i++) { const age = Math.min(1, (cf - i) / 16); p[i * 4 + 1] += (1 - age) * 3.0; }
    return p;
  }, [cf, all]);
  const pull = interpolate(f, [100, 196], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = {
    pos: lerp3([3.0, 5.4, 6.4], [6.5, 5.2, 14.5], pull),
    target: lerp3([0, 0.7, 0], [-1.5, 3.2, -40], pull), fov: 34 + 6 * pull,
  };
  const jp = project([1.5, 3.2, 0], cam), hp = project([HEAP_C[0] + 8, 13, HEAP_C[2]], cam);
  return (
    <WorldGrade world="warm" id="c3c" top={<>
      <SceneWord text="НЕСКОЛЬКО СОТЕН" x={110} y={210} size={104} start={58} out={104} sub="за всю жизнь" />
      {f > 100 && <div style={{ position: "absolute", left: jp.x + 20, top: jp.y - 30, fontFamily: FONT.head, fontWeight: 800, fontSize: 34, color: "#fff", textShadow: "0 3px 10px rgba(0,0,0,.8)",
        opacity: interpolate(f, [150, 162], [0, 1], clamp) }}>← за всю жизнь</div>}
      <SceneWord text={<>В ТЫСЯЧИ РАЗ <span style={{ color: C.lime }}>БОЛЬШЕ</span></>} x={960} y={170} size={110} start={176} align="center" sub="запас к рождению" />
    </>}>
      <TableSet cam={cam} hdriIntensity={0.85} hdriRot={0.8} exposure={1.05} tableSize={260}>
        <KeyLight pos={[-14, 26, 6]} intensity={2.5} size={45} target={[0, 0, -26]} />
        <Jar />
        <Beads pts={pts} r={0.16} count={count} />
        <Heap />
      </TableSet>
    </WorldGrade>
  );
};

// 3.10 «дальше про то, чего ему не хватило, и это не скорость.» + silence → the pocket-watch stopwatch (CC0 PBR) ticking
// on the table; «СКОРОСТЬ» struck out; in the silence the camera closes in on the second hand → flash into «4 ОКНО».
export const NotSpeed: React.FC = () => {
  const f = useCurrentFrame();
  const sec = Math.floor(f / 30), fr = (f % 30) / 30;
  const tick = sec + Math.min(1, fr * 6) + 0.06 * Math.sin(Math.min(1, fr * 6) * Math.PI) * Math.exp(-fr * 8);
  const sDeg = (40 + tick) * 6;
  const k = interpolate(f, [0, 174], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([1.6, 3.6, 2.6], [0.55, 2.4, 1.15], k), target: [0.05, 0, -0.1], fov: 32, roll: 0.1 };
  const paint = useMemo(() => (g: CanvasRenderingContext2D, S: number) => { paintEnamel(g, S); paintClockFace(g, S); }, []);
  return (
    <WorldGrade world="warm" id="c3j" top={<>
      <div style={{ position: "absolute", left: 64, top: 56, display: "flex", height: 70, fontFamily: FONT.head, filter: "drop-shadow(0 8px 18px rgba(0,0,0,.5))",
        clipPath: `inset(0 ${100 - interpolate(f, [4, 16], [0, 100], clamp)}% 0 0)` }}>
        <div style={{ background: C.lime, color: "#0B0F14", display: "flex", alignItems: "center", padding: "0 20px", fontWeight: 900, fontSize: 32 }}>ДАЛЕЕ</div>
        <div style={{ background: "rgba(8,12,18,.8)", color: "#fff", display: "flex", alignItems: "center", padding: "0 24px", fontWeight: 800, fontSize: 36 }}>чего ему не хватило</div>
      </div>
      <Struck text="СКОРОСТЬ" x={110} y={850} size={120} start={66} strike={10} />
    </>}>
      <TableSet cam={cam} hdri="studio_small_09_1k.hdr" hdriIntensity={1.3} hdriRot={2.2 + f * 0.002} exposure={1.0}>
        <KeyLight pos={[-3, 6, 2]} intensity={2.2} size={4} />
        <group position={[0, 0.32, 0]} rotation={[-Math.PI / 2, 0, 0.5]}>
          <Watch paint={paint} paintKey="clock" hands={{ h: 305, m: 60, s: sDeg }} />
        </group>
      </TableSet>
    </WorldGrade>
  );
};
