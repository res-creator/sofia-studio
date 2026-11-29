import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { MotionSmear } from "../../../lib/Transitions";
import { CameraRig, project, type Cam } from "../../../lib/three/CameraRig";
import { GLSetup } from "../../../lib/three/env";
import { Hdri } from "../../../lib/three/Hdri";
import { CardBlur, CardOverlay } from "../../../lib/b3/CardOverlay";
import { Housing, REEL, Reel, reelState, reelX, type ReelFace } from "../../../lib/b3/Reels";
import { C, FONT, ease } from "../../../lib/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type V3 = [number, number, number];

const EVENTS: string[][] = [["КИСЛОТА", "И СЛИЗЬ"], ["ДОЙТИ", "ДО ТРУБЫ"], ["СОЗРЕЛА", "ВОВРЕМЯ"], ["ВСТРЕЧА", "В ОКНЕ"], ["ОПЛОДО-", "ТВОРЕНИЕ"], ["ЗАРОДЫШ", "ЗАКРЕПИЛСЯ"]];
const FILL: ReelFace[] = [{ lines: ["?"], kind: "q" }, { lines: [""], kind: "miss" }, { lines: ["?"], kind: "q" }, { lines: [""], kind: "miss" }, { lines: [""], kind: "dash" }, { lines: ["?"], kind: "q" }, { lines: [""], kind: "miss" }];
const facesOf = (i: number): ReelFace[] => [{ lines: EVENTS[i], num: String(i + 1), kind: "event" }, ...FILL];

/** Warm dark room behind the machine: amber gradient + soft out-of-focus lamps (no void, depth behind the reels). */
const Room: React.FC<{ drift?: number; seed?: string }> = ({ drift = 0, seed = "r" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 55% 40%, #4A2C14 0%, #1E120A 45%, #070504 100%)" }}>
      {Array.from({ length: 16 }, (_, i) => {
        const x = random(`${seed}x${i}`) * 2200 - 140 - drift * (0.3 + random(`${seed}d${i}`)), y = 80 + random(`${seed}y${i}`) * 700, r = 40 + random(`${seed}s${i}`) * 110;
        const a = 0.12 + 0.18 * random(`${seed}a${i}`) + 0.05 * Math.sin(f / 20 + i);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: r * 2, height: r * 2, borderRadius: "50%", filter: "blur(6px)",
          background: `radial-gradient(circle, rgba(255,${170 + Math.floor(60 * random(`${seed}c${i}`))},90,${a}) 0%, rgba(255,160,80,${a * 0.6}) 60%, rgba(255,160,80,0) 72%)` }} />;
      })}
    </AbsoluteFill>
  );
};

const Machine: React.FC<{ cam: Cam; states: { angle: number; speed: number; lamp: number }[]; title?: number; exposure?: number }> = ({ cam, states, title = 0, exposure = 1.05 }) => (
  <ThreeCanvas width={1920} height={1080} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
    <CameraRig {...cam} />
    <GLSetup exposure={exposure} />
    <Hdri file="studio_small_09_1k.hdr" intensity={0.75} rotation={0.6} />
    <ambientLight intensity={0.15} color="#ffd9a8" />
    <directionalLight position={[-5, 7, 8]} intensity={2.2} color="#ffe2b8" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048}
      shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={6} shadow-camera-bottom={-6} />
    <directionalLight position={[7, 2, -4]} intensity={1.2} color="#9fd8ff" />
    <Housing title="ОДИН МЕСЯЦ" titleLit={title} />
    {states.map((s, i) => <Reel key={i} idx={i} faces={facesOf(i)} angle={s.angle} speed={s.speed} x={reelX(i)} lamp={s.lamp} />)}
  </ThreeCanvas>
);

// lock frames (local) = ends of «…слизь» «…трубы» «…вовремя» «…окне» «…оплодотвориться» «…закрепиться»
const LOCKS = [92, 125, 194, 262, 327, 379];
// camera: close on reel i while it locks, quick whip to the next, then pull back to all six
const FOCUS: [number, number][] = [[0, 0], [100, 0], [112, 1], [133, 1], [148, 2], [202, 2], [215, 3], [270, 3], [283, 4], [334, 4], [347, 5], [386, 5]];
const focusAt = (f: number) => {
  for (let k = 0; k < FOCUS.length - 1; k++) {
    const [fa, ia] = FOCUS[k], [fb, ib] = FOCUS[k + 1];
    if (f <= fb) return ia === ib ? ia : ia + (ib - ia) * interpolate(f, [fa, fb], [0, 1], { ...clamp, easing: ease.inOut });
  }
  return 5;
};
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const closeCam = (fi: number, f: number): Cam => {
  const x = reelX(0) + fi * REEL.pitch;
  const bob = 0.05 * Math.sin(f / 23);
  return { pos: [x + 1.7, 0.95 + bob, 5.6 - 0.12 * Math.sin(f / 31)], target: [x + 0.2, 0.3, 0], fov: 31 };
};
const WIDE: Cam = { pos: [10.5, 3.4, 11.5], target: [-0.6, 0.2, 0], fov: 33 };
const WIDE2: Cam = { pos: [9.6, 3.0, 12.4], target: [-0.9, 0.25, 0], fov: 33 };

// 5.01 card «5 ЦЕНА МЕСЯЦА» over the machine → «Бегун должен пережить кислоту и слизь. Дойти до трубы. … Минимум шесть событий, и все в одном месяце.»
export const Locks: React.FC = () => {
  const f = useCurrentFrame();
  const fi = focusAt(f);
  const pb = interpolate(f, [386, 436], [0, 1], { ...clamp, easing: ease.inOut });
  const close = closeCam(fi, f);
  const wide = { pos: lerp3(WIDE.pos, WIDE2.pos, interpolate(f, [436, 489], [0, 1], clamp)), target: WIDE.target, fov: 33 } as Cam;
  const cam: Cam = { pos: lerp3(close.pos, wide.pos, pb), target: lerp3(close.target, wide.target, pb), fov: 31 + 2 * pb };
  const v = Math.abs(focusAt(f + 1) - focusAt(f - 1)) * REEL.pitch * 0.5; // world units/frame of the whip
  const smear = Math.min(28, v * 70);
  const states = LOCKS.map((L, i) => { const s = reelState(f, L, 0, { speed: 0.5 + 0.04 * i }); return { ...s, lamp: f >= L ? 1 : 0 }; });
  const hd = interpolate(f, [392, 404], [0, 1], { ...clamp, easing: ease.out });
  const mo = interpolate(f, [442, 452], [0, 1], { ...clamp, easing: ease.out });
  // lime bracket under all six reels (projected), «в одном месяце»
  const pa = project([reelX(0) - REEL.W / 2, -REEL.R * 1.25, 0.6], cam), pbb = project([reelX(5) + REEL.W / 2, -REEL.R * 1.25, 0.6], cam);
  const ex = pa.x + (pbb.x - pa.x) * mo, ey = pa.y + (pbb.y - pa.y) * mo;
  return (
    <AbsoluteFill>
      <CardBlur outAt={36}>
        <WorldGrade world="warm" id="c5a" amount={0.7} top={<>
          <div style={{ position: "absolute", left: 96, top: 74, opacity: hd, transform: `translateY(${(1 - hd) * 20}px)`, fontFamily: FONT.head, filter: "drop-shadow(0 8px 20px rgba(0,0,0,.6))" }}>
            <div style={{ fontWeight: 800, fontSize: 40, color: C.lime, letterSpacing: 5 }}>МИНИМУМ</div>
            <div style={{ fontWeight: 900, fontSize: 118, lineHeight: 1, color: "#fff" }}>6 СОБЫТИЙ</div>
          </div>
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: mo, filter: "drop-shadow(0 0 8px rgba(215,224,18,.5))" }}>
            <path d={`M${pa.x} ${pa.y - 30}L${pa.x} ${pa.y}L${ex} ${ey}${mo > 0.98 ? `L${pbb.x} ${pbb.y - 30}` : ""}`} fill="none" stroke={C.lime} strokeWidth={7} strokeLinejoin="round" />
          </svg>
          <div style={{ position: "absolute", left: (pa.x + pbb.x) / 2, top: (pa.y + pbb.y) / 2 + 40, transform: `translate(-50%,0) rotate(${Math.atan2(pbb.y - pa.y, pbb.x - pa.x)}rad) translateY(${(1 - mo) * 16}px)`, opacity: mo,
            fontFamily: FONT.head, fontWeight: 900, fontSize: 76, color: "#fff", whiteSpace: "nowrap", textShadow: "0 6px 20px rgba(0,0,0,.8)" }}>
            ВСЕ — В ОДНОМ <span style={{ color: C.lime }}>МЕСЯЦЕ</span>
          </div>
        </>}>
          <Room drift={cam.pos[0] * 60} seed="lk" />
          <MotionSmear amount={smear} axis="x" id="c5lk">
            <Machine cam={cam} states={states} title={f >= 442 ? 1 : 0} />
          </MotionSmear>
        </WorldGrade>
      </CardBlur>
      <CardOverlay number="5" title="Цена месяца" outAt={36} />
    </AbsoluteFill>
  );
};

// 5.03 «Это ответ на вопрос заголовка для одного месяца: чаще нет, чем да.» — the same machine from a low side angle: all six spin
// again, three land on their events, the rest miss; «ЧАЩЕ НЕТ, ЧЕМ ДА».
export const ReelsNo: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 146], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: [-9.6 + 1.4 * k, -0.9 + 0.3 * k, 10.4 - 1.6 * k], target: [0.8, 0.35, 0], fov: 30, roll: -0.03 };
  const lands = [[56, 0], [64, 0], [72, 0], [82, 4], [90, 2], [98, 5]] as const;
  const states = lands.map(([L, face], i) => {
    const s = reelState(f, L, face, { speed: 0.48 + 0.03 * i, spinFrom: 6 + i * 2 });
    const lamp = f < 6 + i * 2 ? 1 : f >= L && face === 0 ? 1 : 0;
    return { ...s, lamp };
  });
  const q = interpolate(f, [10, 22], [0, 1], { ...clamp, easing: ease.out });
  const no = interpolate(f, [100, 110], [0, 1], { ...clamp, easing: ease.back });
  return (
    <WorldGrade world="warm" id="c5c" amount={0.7} top={<>
      <div style={{ position: "absolute", right: 90, top: 80, textAlign: "right", fontFamily: FONT.head, filter: "drop-shadow(0 8px 20px rgba(0,0,0,.7))" }}>
        <div style={{ fontWeight: 800, fontSize: 40, color: "rgba(255,255,255,.85)", letterSpacing: 3, opacity: q }}>ОДИН МЕСЯЦ — ОТВЕТ:</div>
        <div style={{ fontWeight: 900, fontSize: 128, lineHeight: 1.02, color: "#fff", opacity: no, transform: `scale(${0.9 + 0.1 * no})`, transformOrigin: "100% 0" }}>
          ЧАЩЕ <span style={{ color: C.lime }}>НЕТ</span>,<br />ЧЕМ ДА
        </div>
      </div>
    </>}>
      <Room drift={-200 + f * 1.5} seed="no" />
      <Machine cam={cam} states={states} title={1} exposure={1.0} />
    </WorldGrade>
  );
};
