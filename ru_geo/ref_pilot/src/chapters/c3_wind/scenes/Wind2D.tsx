import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TechBackground, GraphiteBackground, Grain, Vignette } from "../../../lib/Backgrounds";
import { FlowField, SectionTop, Obstacle } from "../../../lib/c/Flow2D";
import { OutlineGlyphs, Pill } from "../../../lib/Type";
import { Check, io, clamp } from "../../../lib/c/Stage";
import { C, FONT, ease } from "../../../lib/theme";

/** 3.03 «…и срывается с граней вихрями, то с одной стороны, то с другой.» — top view, square section, Kármán street. */
const SQ: Obstacle[] = [{ x: 640, y: 540, r: 120, period: 26, phase: -6 }];
export const S303VortexTop: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const s = io(f, [0, D], [1.08, 1.0]); const rot = io(f, [0, D], [-4, 2]);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <TechBackground seed={31} drift={[f * -0.6, 0]} />
      <AbsoluteFill style={{ transform: `scale(${s}) rotate(${rot}deg)` }}>
        <FlowField obstacles={SQ} U={10} particles={460} seed="v303" />
        <SectionTop x={640} y={540} r={120} kind="square" id="sq303" />
      </AbsoluteFill>
      {/* "N side / S side" beats: small pills follow the shedding side */}
      <Vignette strength={0.4} />
      <Grain id="g303" />
    </AbsoluteFill>
  );
};

/** 3.12 «…так ветер «запутывается»…» — three slices of the Y tower at different heights, each turned differently;
 * vortices behind them small, many colours, out of step. Camera rises along the slices. */
const SL: Obstacle[] = [
  { x: 700, y: 250, r: 78, period: 17, phase: 3, small: true },
  { x: 700, y: 540, r: 78, period: 23, phase: 11, small: true },
  { x: 700, y: 830, r: 78, period: 13, phase: 7, small: true },
];
export const S312Slices: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const ty = io(f, [0, D], [70, -50]);
  const lab = (i: number) => io(f, [4 + i * 9, 12 + i * 9], [0, 1], ease.out);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <TechBackground seed={32} drift={[f * -0.6, 0]} />
      <AbsoluteFill style={{ transform: `translateY(${ty}px) scale(1.04)` }}>
        <FlowField obstacles={SL} U={11} particles={420} seed="v312" />
        {SL.map((o, i) => (
          <div key={i} style={{ opacity: Math.min(1, lab(i) * 2), transform: `translateX(${(1 - lab(i)) * -40}px)`, position: "absolute", inset: 0 }}>
            <SectionTop x={o.x} y={o.y} r={o.r} kind="y" rot={[0, 40, 80][i] + f * 0.2} id={`sl${i}`} />
          </div>
        ))}
      </AbsoluteFill>
      <Vignette strength={0.4} />
      <Grain id="g312" />
    </AbsoluteFill>
  );
};

/** 3.07 «…которые подталкивают вовремя.» — swing on graphite; at each extreme a lime push arrow, amplitude grows,
 * crimson trail arc of the swing gets wider with every push. */
export const S307Pendulum: React.FC = () => {
  const f = useCurrentFrame();
  const P = 26; // half period (frames) of the swing
  const pushes = [0, 1, 2, 3].map((k) => 4 + k * P * 2); // push at left extreme every full period
  const amp = 10 + pushes.reduce((a, t0) => a + 9 * io(f, [t0, t0 + 8], [0, 1], ease.out), 0); // degrees
  const ang = -amp * Math.cos(((f - 4) / P) * Math.PI);
  const px = 960, py = 170, L = 640;
  const rad = (ang * Math.PI) / 180;
  const sx = px + Math.sin(rad) * L, sy = py + Math.cos(rad) * L;
  const arc = (a: number) => { const r1 = (-a * Math.PI) / 180, r2 = (a * Math.PI) / 180; return `M${px + Math.sin(r1) * L} ${py + Math.cos(r1) * L}A${L} ${L} 0 0 0 ${px + Math.sin(r2) * L} ${py + Math.cos(r2) * L}`; };
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="seat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3f5f7" /><stop offset="1" stopColor="#9aa3ad" /></linearGradient>
          <filter id="sh307"><feGaussianBlur stdDeviation="8" /></filter>
        </defs>
        {/* beam */}
        <rect x={px - 340} y={py - 34} width={680} height={30} rx={6} fill="url(#seat)" />
        <rect x={px - 340} y={py - 34} width={680} height={30} rx={6} fill="none" stroke="#fff" strokeOpacity={0.5} />
        {/* trail arcs of earlier amplitudes (crimson, widening) */}
        {pushes.map((t0, k) => {
          const a = 10 + 9 * (k + 1); const o = io(f, [t0 + 4, t0 + 12], [0, 1], ease.out);
          return o > 0 ? <path key={k} d={arc(a)} fill="none" stroke={C.crimson} strokeWidth={5} strokeDasharray="18 12" opacity={o * (0.35 + 0.65 * (k === Math.floor((f - 4) / (2 * P)) ? 1 : 0.5))} /> : null;
        })}
        {/* ropes + seat */}
        <g style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,.6))" }}>
          <line x1={px - 60} y1={py} x2={sx - 60 * Math.cos(rad)} y2={sy + 60 * Math.sin(rad)} stroke="#d9dee3" strokeWidth={7} />
          <line x1={px + 60} y1={py} x2={sx + 60 * Math.cos(rad)} y2={sy - 60 * Math.sin(rad)} stroke="#d9dee3" strokeWidth={7} />
          <g transform={`translate(${sx} ${sy}) rotate(${-ang})`}>
            <rect x={-110} y={-10} width={220} height={36} rx={10} fill="url(#seat)" stroke="#fff" strokeOpacity={0.7} />
          </g>
        </g>
        <circle cx={px} cy={py} r={14} fill="#fff" />
      </svg>
      {/* lime push arrows at the left extreme, exactly when the swing turns */}
      {pushes.map((t0, k) => {
        const o = io(f, [t0 - 2, t0 + 3], [0, 1], ease.back) * io(f, [t0 + 12, t0 + 20], [1, 0]);
        if (o <= 0) return null;
        const a = ((10 + 9 * k) * Math.PI) / 180; const x = px - Math.sin(a) * L - 230, y = py + Math.cos(a) * L - 20;
        return (
          <svg key={k} width={260} height={120} style={{ position: "absolute", left: x, top: y - 60, opacity: Math.min(1, o), transform: `translateX(${(1 - o) * -60}px)` }}>
            <path d="M10 45H170V15L245 60L170 105V75H10Z" fill={C.lime} stroke={C.limeOutline} strokeWidth={6} strokeLinejoin="round" />
          </svg>
        );
      })}
      <Pill text="толчок в такт" x={1180} y={930} start={12} size={44} />
      <Vignette strength={0.45} />
      <Grain id="g307" />
    </AbsoluteFill>
  );
};

/** 3.22–3.23 «…по данным разработчиков, до сорока процентов колебаний.» — the sway of the tower top drawn as two arcs:
 * outer dashed crimson «без шара», inner teal «с шаром» (60 % of the swing); then outline «до 40%» and a source pill. */
export const S322Arcs: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const s = io(f, [0, D], [1.0, 1.04]);
  const cx = 960, cy = 1300, R = 980, A1 = 34, A2 = 34 * 0.6;
  const pt = (deg: number, r = R) => { const a = (deg * Math.PI) / 180; return { x: cx + Math.sin(a) * r, y: cy - Math.cos(a) * r }; };
  const arc = (deg: number, r = R) => { const p0 = pt(-deg, r), p1 = pt(deg, r); return `M${p0.x} ${p0.y}A${r} ${r} 0 0 1 ${p1.x} ${p1.y}`; };
  const outer = io(f, [2, 14], [0, 1], ease.out), inner = io(f, [12, 24], [0, 1], ease.out);
  const t = Math.sin((f / 20) * Math.PI);
  const o1 = pt(A1 * t), o2 = pt(A2 * t);
  const big = io(f, [44, 52], [1, 0.45]);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <TechBackground seed={322} />
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: big }}>
          {/* ghost tower (side view) leaning with the teal swing */}
          <g transform={`rotate(${A2 * t} ${cx} ${cy})`} opacity={0.35}>
            <path d={`M${cx - 120} 1080L${cx - 70} ${cy - R + 30}H${cx + 70}L${cx + 120} 1080Z`} fill="#dfe5eb" />
          </g>
          <path d={arc(A1)} fill="none" stroke={C.crimson} strokeWidth={10} strokeDasharray="30 20" opacity={outer} style={{ filter: `drop-shadow(0 0 10px ${C.crimson})` }} />
          <path d={arc(A2, R)} fill="none" stroke={C.teal} strokeWidth={14} opacity={inner} style={{ filter: `drop-shadow(0 0 10px ${C.teal})` }} />
          {outer > 0.5 && <circle cx={o1.x} cy={o1.y} r={22} fill={C.crimson} stroke="#fff" strokeWidth={5} />}
          {inner > 0.5 && <circle cx={o2.x} cy={o2.y} r={22} fill={C.teal} stroke="#fff" strokeWidth={5} />}
        </svg>
        <div style={{ position: "absolute", left: pt(-A1).x - 300, top: pt(-A1).y - 30, opacity: outer * big, fontFamily: FONT.head, fontWeight: 800, fontSize: 52, color: C.crimson, textShadow: C.textShadow }}>без шара</div>
        <div style={{ position: "absolute", left: pt(A2).x + 40, top: pt(A2).y - 90, opacity: inner * big, fontFamily: FONT.head, fontWeight: 800, fontSize: 52, color: C.tealBright, textShadow: C.textShadow }}>с шаром</div>
        <OutlineGlyphs text="до 40%" size={300} start={44} x={960} y={560} seed="p40" />
      </AbsoluteFill>
      <Pill text="по данным разработчиков" x={960} y={960} start={4} size={42} anchor="center" dot={C.crimson} />
      <Vignette strength={0.4} />
      <Grain id="g322" />
    </AbsoluteFill>
  );
};

/** 3.34 «Ветер гасят формой и шаром.» — Г20 split on graphite: left the Y plan (form), right the gold ball; teal checks. */
export const S334FormBall: React.FC = () => {
  const f = useCurrentFrame();
  const inL = io(f, [0, 10], [0, 1], ease.out), inR = io(f, [8, 18], [0, 1], ease.out);
  const sw = Math.sin(f / 9) * 6;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <div style={{ position: "absolute", left: 0, top: 0, width: 960, height: 1080, transform: `translateX(${(1 - inL) * -200}px)`, opacity: inL }}>
        <SectionTop x={480} y={500} r={200} kind="y" rot={180 + f * 0.25} id="fb" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 64, color: "#fff", textShadow: C.textShadow }}>форма</div>
      </div>
      <div style={{ position: "absolute", left: 958, top: 120, width: 4, height: 840, background: "rgba(255,255,255,.5)", transform: `scaleY(${io(f, [0, 12], [0, 1], ease.out)})` }} />
      <div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080, transform: `translateX(${(1 - inR) * 200}px)`, opacity: inR }}>
        <svg width={960} height={1080} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <radialGradient id="ballg" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stopColor="#fff2b8" /><stop offset="0.35" stopColor="#d8b552" /><stop offset="0.8" stopColor="#8a6a22" /><stop offset="1" stopColor="#4d3a12" /></radialGradient>
            <filter id="bsh"><feGaussianBlur stdDeviation="16" /></filter>
          </defs>
          <g transform={`rotate(${sw} 480 140)`}>
            {[-90, -40, 40, 90].map((dx) => <line key={dx} x1={480 + dx * 1.6} y1={140} x2={480 + dx} y2={420} stroke="#c9ad68" strokeWidth={9} />)}
            <ellipse cx={500} cy={720} rx={190} ry={30} fill="#000" opacity={0.5} filter="url(#bsh)" />
            <circle cx={480} cy={520} r={175} fill="url(#ballg)" />
            {Array.from({ length: 9 }, (_, k) => { const yy = 380 + k * 32; const rr = Math.sqrt(Math.max(0, 175 * 175 - (yy - 520) ** 2)); return <line key={k} x1={480 - rr} y1={yy} x2={480 + rr} y2={yy} stroke="#6b5219" strokeOpacity={0.35} strokeWidth={3} />; })}
          </g>
        </svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 64, color: "#fff", textShadow: C.textShadow }}>шар</div>
      </div>
      <Check x={700} y={300} start={14} />
      <Check x={1660} y={300} start={24} />
      <Vignette strength={0.45} />
      <Grain id="g334" />
    </AbsoluteFill>
  );
};

/** 3.11 «По словам главного конструктора,…» — Г19 card on graphite (our own layout, paraphrase + source line). */
export const S311Quote: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const s = io(f, [0, D], [0.92, 1.04]);
  const mk = io(f, [20, 34], [0, 100], ease.inOut);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <GraphiteBackground />
      <AbsoluteFill style={{ transform: `scale(${s}) perspective(1800px) rotateY(-8deg) rotateX(4deg) rotateZ(-2deg)`, alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 1180, background: "linear-gradient(180deg,#ffffff,#eef0f2)", borderRadius: 6, padding: "64px 80px 56px", boxShadow: "0 40px 90px rgba(0,0,0,.65), 0 8px 20px rgba(0,0,0,.4)",
          opacity: interpolate(f, [0, 6], [0, 1], clamp), transform: `translateY(${io(f, [0, 10], [60, 0], ease.out)}px)` }}>
          <div style={{ fontFamily: FONT.small, fontSize: 30, color: "#5b6168", letterSpacing: 1 }}>Уильям Бейкер · главный инженер-конструктор Бурдж-Халифы (SOM)</div>
          <div style={{ height: 3, background: "#d0d4d8", margin: "26px 0 34px" }} />
          <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 78, color: "#16181b", lineHeight: 1.12 }}>
            Ступенчатая форма{" "}
            <span style={{ position: "relative", whiteSpace: "nowrap" }}>
              <span style={{ position: "absolute", left: -8, right: -8, top: "18%", bottom: "4%", background: C.lime, clipPath: `inset(0 ${100 - mk}% 0 0)`, zIndex: 0 }} />
              <span style={{ position: "relative" }}>«запутывает»</span>
            </span>{" "}ветер
          </div>
          <div style={{ fontFamily: FONT.small, fontSize: 26, color: "#7a8087", marginTop: 40 }}>Пересказ. Источник: Irwin, Baker и др., журнал Structure, 2006; материалы SOM</div>
        </div>
      </AbsoluteFill>
      <Vignette strength={0.55} />
      <Grain id="g311" />
    </AbsoluteFill>
  );
};
