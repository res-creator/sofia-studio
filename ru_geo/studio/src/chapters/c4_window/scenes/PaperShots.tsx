import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { project, type Cam } from "../../../lib/three/CameraRig";
import { C, FONT, ease } from "../../../lib/theme";
import { KeyLight, TableSet } from "../../../lib/b2/Table";
import { PaperSheet, markerCircle, monthPage } from "../../../lib/b2/Paper";
import { SceneWord } from "../../../lib/b2/hud";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type V3 = [number, number, number];
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

/** Lime translucent band over 6 consecutive days (wrapping rows) drawn UNDER the numbers. */
const band = (g: CanvasRenderingContext2D, cellAt: (d: number) => { x: number; y: number; c: number }, d0: number, n: number, k: number) => {
  g.save(); g.fillStyle = "rgba(215,224,18,0.55)";
  for (let d = d0; d < d0 + n * k; d++) { const c = cellAt(d); const w = c.c * 1.05; g.fillRect(c.x - w / 2, c.y - c.c * 0.42, w * Math.min(1, d0 + n * k - d), c.c * 0.84); }
  g.restore();
};

// 4.14 «Сложность в том, что день овуляции заранее почти никто не знает наверняка.» — the March page from «ВСТРЕЧА» again:
// the marker circle can't settle — it hops between days with a «?».
export const UnknownDay: React.FC = () => {
  const f = useCurrentFrame();
  const hops = [16, 13, 18, 15, 12, 17, 14];
  const i = Math.min(hops.length - 1, Math.floor(Math.max(0, f - 20) / 20));
  const local = Math.max(0, f - 20) - i * 20;
  const p = f < 20 ? 0 : interpolate(local, [0, 9], [0, 1], clamp);
  const day = hops[i];
  const paint = (g: CanvasRenderingContext2D, W: number, H: number) => monthPage(g, W, H, {
    title: "МАРТ", first: 6, days: 31,
    over: (cellAt) => {
      const c = cellAt(day); markerCircle(g, c.x, c.y, c.c * 0.42, p, "#C8321E", 11, i);
      if (p > 0.6) { g.save(); g.fillStyle = "#C8321E"; g.globalAlpha = (p - 0.6) / 0.4; g.font = `900 ${c.c * 0.62}px Montserrat`; g.textAlign = "center"; g.textBaseline = "middle";
        g.fillText("?", c.x + c.c * 0.46, c.y - c.c * 0.42); g.restore(); }
    },
  });
  const k = interpolate(f, [0, 164], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([-1.4, 9.6, 5.2], [-1.9, 8.2, 4.0], k), target: [-2.2, 0, -0.3], fov: 34, roll: 0.03 };
  return (
    <WorldGrade world="warm" id="c4n" top={<>
      {/* editor fix: caption moved to the empty desk (top-left) in two lines, it used to sit on the calendar numbers */}
      <SceneWord text={<>ДЕНЬ<br />ОВУЛЯЦИИ<span style={{ color: C.lime }}>?</span></>} x={110} y={250} size={100} start={10} />
      <div style={{ position: "absolute", left: 110, top: 380, fontFamily: FONT.head, fontWeight: 800, fontSize: 40, lineHeight: 1.2, color: "rgba(255,255,255,.88)",
        textShadow: "0 4px 16px rgba(0,0,0,.8)", opacity: interpolate(f, [18, 28], [0, 1], clamp) }}>заранее почти никто<br />не знает наверняка</div>
    </>}>
      <TableSet cam={cam} hdriIntensity={0.8} hdriRot={1.4} exposure={1.05}>
        <KeyLight pos={[-7, 10, 4]} intensity={2.6} />
        <PaperSheet paint={paint} paintKey={`u${i}_${Math.round(p * 30)}`} pos={[0, 0.06, 0]} rot={[0, -0.12, 0]} curl={0.18} />
      </TableSet>
    </WorldGrade>
  );
};

// 4.15 «Он плавает от цикла к циклу, и окно сдвигается.» — three month pages in a row; the six-day window band lands on a
// different place on every page.
export const Drift: React.FC = () => {
  const f = useCurrentFrame();
  const pages = [
    { title: "АПРЕЛЬ", first: 2, days: 30, d0: 9, rot: 0.08, pos: [-7.2, 0.04, 0.6] as V3 },
    { title: "МАЙ", first: 4, days: 31, d0: 6, rot: -0.05, pos: [0, 0.05, 0] as V3 },
    { title: "ИЮНЬ", first: 0, days: 30, d0: 13, rot: 0.1, pos: [7.2, 0.06, -0.4] as V3 },
  ];
  const k = interpolate(f, [0, 110], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: lerp3([-6.5, 9.5, 9.5], [4.5, 9.0, 9.0], k), target: lerp3([-4.5, 0, 0], [3.5, 0, -0.3], k), fov: 40 };
  return (
    <WorldGrade world="warm" id="c4o" top={<SceneWord text={<>ОКНО <span style={{ color: C.lime }}>СДВИГАЕТСЯ</span></>} x={110} y={170} size={110} start={30} sub="от цикла к циклу" />}>
      <TableSet cam={cam} hdriIntensity={0.8} hdriRot={1.4} exposure={1.05}>
        <KeyLight pos={[-7, 12, 5]} intensity={2.5} size={16} />
        {pages.map((pg, i) => {
          const bk = interpolate(f, [8 + i * 22, 26 + i * 22], [0, 1], { ...clamp, easing: ease.inOut });
          return <PaperSheet key={i} pos={pg.pos} rot={[0, pg.rot, 0]} curl={0.16} paintKey={`${i}_${Math.round(bk * 24)}`}
            paint={(g, W, H) => monthPage(g, W, H, { title: pg.title, first: pg.first, days: pg.days, under: (cellAt) => band(g, cellAt, pg.d0, 6, bk) })} />;
        })}
      </TableSet>
    </WorldGrade>
  );
};

// 4.17 «А теперь сложим всё вместе.» — prints of this chapter's moments drop onto the wooden table and stack up; silence; flash.
// (CSS 3D over the same CC0 wood texture: photos are plain images, so no GL texture uploads to wait for.)
const PRINTS = ["img/b2/p_egg.jpg", "img/b2/p_leader.jpg", "img/b2/p_dial.jpg", "img/b2/p_waiting.jpg", "img/b2/p_tube.jpg", "img/b2/p_coin.jpg", "img/b2/p_couple.jpg"];
export const Together: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 125], [1, 1.18], { ...clamp, easing: ease.inOut });
  return (
    <WorldGrade world="warm" id="c4q" top={<SceneWord text={<>СЛОЖИМ <span style={{ color: C.lime }}>ВСЁ ВМЕСТЕ</span></>} x={960} y={930} size={110} start={10} align="center" />}>
      <AbsoluteFill style={{ background: "#120c07", perspective: 1800, overflow: "hidden" }}>
        <AbsoluteFill style={{ transform: `scale(${push}) rotateX(28deg) rotateZ(${-4 + f * 0.03}deg)`, transformOrigin: "50% 55%" }}>
          <Img src={staticFile("models/b2/tex/wood_table_worn_diff_2k.jpg")} style={{ position: "absolute", left: -2200, top: -2600, width: 6300, height: 6300, objectFit: "cover", filter: "brightness(0.8) saturate(1.1)" }} />
          <AbsoluteFill style={{ background: "radial-gradient(ellipse 50% 45% at 50% 50%, rgba(255,210,150,.18) 0%, rgba(0,0,0,.55) 100%)" }} />
          {PRINTS.map((src, i) => {
            const t0 = 6 + i * 9;
            const k = interpolate(f, [t0, t0 + 12], [0, 1], { ...clamp, easing: ease.out });
            if (f < t0) return null;
            const rz = (random(`pr${i}`) - 0.5) * 34, x = 960 + (random(`px${i}`) - 0.5) * 240, y = 520 + (random(`pz${i}`) - 0.5) * 160;
            return (
              <div key={src} style={{ position: "absolute", left: x, top: y, width: 760, height: 428, padding: 18, background: "#f4efe6",
                transform: `translate(-50%,-50%) translateZ(${(1 - k) * 600}px) rotate(${rz + (1 - k) * 25}deg)`, opacity: Math.min(1, k * 4),
                boxShadow: `0 ${8 + 30 * (1 - k)}px ${14 + 40 * (1 - k)}px rgba(0,0,0,${0.55 - 0.25 * (1 - k)})` }}>
                <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            );
          })}
        </AbsoluteFill>
      </AbsoluteFill>
    </WorldGrade>
  );
};
