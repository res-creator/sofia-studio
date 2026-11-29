import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { SourceCredit } from "../../../lib/Type";
import { Desk, Dust } from "../../../lib/b4/Paper";
import { clamp, ramp } from "../../../lib/b4/util";
import { C, FONT, PAPER, ease } from "../../../lib/theme";
import H from "../../../data/b4_homunculus.json";
import { HistCaption } from "./History";

// Hartsoeker's 1694 engraving (Wellcome, CC BY 4.0), cropped to the head: 920×960 px (public/img/b4/hartsoeker_crop.png).
// Droste geometry: the bright «head» circle (466,430) r≈280 holds a copy of the whole crop at s=0.5, placed at (230,190);
// the self-similar fixed point is P = (460, 380) → zooming ×2 about P lands exactly on the next level.
const S = 0.5, NX = 230, NY = 190, PX = 460, PY = 380;
const CREDIT = "Н. Хартсукер, «Опыт диоптрики», 1694 · Wellcome Collection, CC BY 4.0";

/** The engraving printed on warm paper, with `levels` nested copies inside the head (matryoshka). */
export const Plate: React.FC<{ levels?: number; fadeNest?: number; ink?: number }> = ({ levels = 0, fadeNest = 1, ink = 1 }) => {
  const img = (
    <Img src={staticFile("img/b4/hartsoeker_crop.png")} style={{ position: "absolute", left: 0, top: 0, width: 920, height: 960, mixBlendMode: "multiply", opacity: ink, filter: "contrast(1.1)" }} />
  );
  const nest = (n: number): React.ReactNode => n <= 0 ? null : (
    <div style={{ position: "absolute", left: NX, top: NY, width: 920, height: 960, transform: `scale(${S})`, transformOrigin: "0 0", opacity: fadeNest,
      clipPath: `circle(${H.circle[2] / S}px at ${(H.circle[0] - NX) / S}px ${(H.circle[1] - NY) / S}px)` }}>
      <div style={{ position: "absolute", inset: 0, background: "#f3e8cf" }} />
      {img}
      {nest(n - 1)}
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 920, height: 960, background: "#f3e8cf" }}>
      {img}
      {nest(levels)}
    </div>
  );
};
/** Places the 920×960 plate on screen: centre (cx, cy), scale `s`, zoom `z` (2^levels) about the fixed point. */
export const Place: React.FC<{ cx: number; cy: number; s: number; z?: number; children: React.ReactNode; rot?: number }> = ({ cx, cy, s, z = 1, children, rot = 0 }) => (
  <div style={{ position: "absolute", left: cx - PX, top: cy - PY, width: 920, height: 960, transformOrigin: `${PX}px ${PY}px`, transform: `scale(${s * z}) rotate(${rot}deg)` }}>{children}</div>
);
const paperEdges: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 920, height: 960, boxShadow: "0 40px 90px rgba(0,0,0,.6)" };

// 6.08 «Дальше начались причуды. Рисунок конца семнадцатого века показывает крошечного человечка, свернувшегося в головке бегуна:»
// «ПРИЧУДЫ» lands in big warm type over the desk; the engraving slides in like a print laid on the table; brackets find the
// little man; the race-bib plate (film's label language) names the place: «ГОЛОВКА БЕГУНА».
// local: «причуды» 35 · «Рисунок конца XVII века» 59–108 · «крошечного человечка» 131–175 · «в головке бегуна» 198–231.
export const Homunculus: React.FC = () => {
  const f = useCurrentFrame();
  const word = ramp(f, 6, 12, ease.back), wordOut = ramp(f, 52, 10);
  const slide = ramp(f, 50, 22, ease.out);
  const push = interpolate(f, [60, 261], [0.62, 0.8], { ...clamp, easing: ease.inOut });
  const cx = 1180 - 500 * (1 - slide), cy = 470;
  const br = ramp(f, 131, 10, ease.back);
  const pl = ramp(f, 198, 10, ease.out);
  // body bounding box in plate coords: (280..640, 630..940) → screen
  const sc = push;
  const bx = (x: number) => cx + (x - PX) * sc, by = (y: number) => cy + (y - PY) * sc;
  return (
    <WorldGrade world="paper" amount={0.4} id="c6h" top={<>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", opacity: word * (1 - wordOut), transform: `scale(${1.15 - 0.15 * word + 0.05 * wordOut})`,
        fontFamily: FONT.head, fontWeight: 900, fontSize: 200, letterSpacing: 8, color: PAPER.light, textShadow: "0 14px 50px rgba(0,0,0,.8)" }}>ПРИЧУДЫ</div>
      {f > 55 && <HistCaption kicker="РИСУНОК" text="конец XVII века" x={110} y={120} start={60} size={64} />}
      {br > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: Math.min(1, br), filter: "drop-shadow(0 2px 6px rgba(0,0,0,.6))" }}>
          {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => {
            const x = sx < 0 ? bx(270) : bx(650), y = sy < 0 ? by(620) : by(950), L = 50;
            const ox = sx * (1 - br) * 40, oy = sy * (1 - br) * 40;
            return <path key={i} d={`M${x + ox} ${y + oy - sy * L}V${y + oy}H${x + ox - sx * L}`} stroke={C.lime} strokeWidth={7} fill="none" />;
          })}
        </svg>
      )}
      {br > 0 && <div style={{ position: "absolute", left: bx(650) + 40, top: by(780), opacity: br, fontFamily: FONT.head, fontWeight: 900, fontSize: 58, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,.85)" }}>человечек</div>}
      <div style={{ position: "absolute", left: 110, top: 520, opacity: pl, clipPath: `inset(0 ${(1 - pl) * 100}% 0 0)`, filter: "drop-shadow(0 10px 22px rgba(0,0,0,.5))" }}>
        <div style={{ display: "flex" }}>
          <div style={{ background: "#fff", color: "#0B0F14", fontFamily: FONT.head, fontWeight: 900, fontSize: 58, padding: "10px 20px 6px", whiteSpace: "nowrap" }}>в головке <span style={{ color: "#0B0F14", background: C.lime, padding: "0 10px" }}>бегуна</span></div>
        </div>
      </div>
      <SourceCredit text={CREDIT} />
    </>}>
      <Desk light={[60, 25]} />
      <div style={{ position: "absolute", inset: 0, opacity: slide }}>
        <Place cx={cx} cy={cy} s={push} rot={-3 + 2 * slide}><div style={paperEdges}><Plate /></div></Place>
      </div>
      <Dust n={46} seed="d7" opacity={0.5} />
    </WorldGrade>
  );
};

// 6.09 «думали, что все люди заранее спрятаны в мужской клетке, как матрёшки.» — Droste zoom: inside the little man's head
// sits the next one, and the next (×2 per level, seamless); a real matryoshka set lines up on «как матрёшки».
export const Matryoshka: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 125], [0, 2.4], { ...clamp, easing: ease.inOut });
  const z = Math.pow(1 / S, p);
  const m = ramp(f, 96, 14, ease.back);
  return (
    <WorldGrade world="paper" amount={0.4} id="c6i" top={<>
      <HistCaption kicker="ПРЕДСТАВЛЕНИЕ XVII ВЕКА" text="все люди — заранее внутри" x={110} y={110} start={8} size={60} />
      <div style={{ position: "absolute", right: 90, bottom: 70, transform: `translateY(${(1 - m) * 260}px)`, opacity: Math.min(1, m * 2) }}>
        <Img src={staticFile("img/b4/cut/matry.png")} style={{ height: 330, filter: "drop-shadow(0 26px 30px rgba(0,0,0,.6)) drop-shadow(-3px -2px 0 rgba(255,220,170,.5))" }} />
        <div style={{ textAlign: "right", fontFamily: FONT.head, fontWeight: 900, fontSize: 70, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.8)", marginTop: -10 }}>как матрёшки</div>
      </div>
      <SourceCredit text={CREDIT + " · матрёшки: Pixabay / Couleur"} />
    </>}>
      <Desk light={[50, 30]} />
      <Place cx={960} cy={540} s={0.98} z={z}><Plate levels={4} /></Place>
      <Dust n={40} seed="d8" opacity={0.45} />
    </WorldGrade>
  );
};

// 6.10 «Автор оговаривал, что сам этого не видел, а рисовал, что можно было бы увидеть.» — the printed little man fades
// to a dashed lime contour (a hypothesis, not an observation); stamp «НЕ ВИДЕЛ», then «могло бы быть».
// local: «сам этого не видел» 45–75 · «а рисовал, что можно было бы увидеть» 91–148.
export const NotSeen: React.FC = () => {
  const f = useCurrentFrame();
  const fade = ramp(f, 40, 30, ease.inOut);
  const draw = ramp(f, 44, 40, ease.inOut);
  const stamp = ramp(f, 58, 8, ease.back);
  const could = ramp(f, 96, 14);
  const s = interpolate(f, [0, 171], [1.02, 1.1], clamp);
  const cx = 700, cy = 430;
  return (
    <WorldGrade world="paper" amount={0.4} id="c6j" top={<>
      <div style={{ position: "absolute", left: 1300, top: 300, transform: `rotate(-9deg) scale(${1.6 - 0.6 * stamp})`, opacity: stamp, border: `8px solid ${PAPER.red}`, borderRadius: 14, padding: "10px 26px",
        fontFamily: FONT.head, fontWeight: 900, fontSize: 84, color: PAPER.red, letterSpacing: 4, background: "rgba(243,232,207,.12)", boxShadow: "0 0 0 3px rgba(180,67,47,.3)" }}>НЕ ВИДЕЛ</div>
      <div style={{ position: "absolute", left: 1300, top: 520, opacity: could, transform: `translateY(${(1 - could) * 20}px)` }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 38, letterSpacing: 5, color: PAPER.warm }}>РИСОВАЛ</div>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 76, lineHeight: 1.02, color: "#fff", textShadow: "0 6px 20px rgba(0,0,0,.8)" }}>что <span style={{ color: C.lime }}>могло бы</span><br />быть видно</div>
      </div>
      <SourceCredit text={CREDIT} />
    </>}>
      <Desk light={[35, 25]} />
      <Place cx={cx} cy={cy} s={s * 0.86}>
        <div style={paperEdges}>
          <div style={{ position: "absolute", inset: 0 }}><Plate ink={1} /></div>
          {/* the little man alone fades: paper-coloured veil over his body + head circle */}
          <svg width={920} height={960} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <defs><filter id="c6jsoft"><feGaussianBlur stdDeviation="6" /></filter></defs>
            <g opacity={0.82 * fade} filter="url(#c6jsoft)">
              <path d={H.body} fill="#f3e8cf" />
            </g>
            <path d={H.body} fill="none" stroke={C.lime} strokeWidth={7} strokeDasharray="22 14" pathLength={1000}
              strokeDashoffset={0} opacity={draw} style={{ filter: "drop-shadow(0 0 6px rgba(215,224,18,.6))" }}
              clipPath={undefined} />
            <circle cx={H.circle[0]} cy={H.circle[1]} r={H.circle[2]} fill="none" stroke={C.lime} strokeWidth={6} strokeDasharray={`${22 * draw} 14`} opacity={draw * 0.9} />
          </svg>
        </div>
      </Place>
      <Dust n={40} seed="d9" opacity={0.45} />
    </WorldGrade>
  );
};
