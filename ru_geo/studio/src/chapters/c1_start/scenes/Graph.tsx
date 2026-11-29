import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { WorldGrade } from "../../../lib/Grade";
import { PaintFilter } from "../../../lib/b1/Ground";
import { clamp, ramp } from "../../../lib/b1/util";
import { C, FONT, PAPER, ease } from "../../../lib/theme";
import { FILM_FROM, SHOTS } from "../timeline";

const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
const at = (name: string, t: number) => Math.round(t * 30 - FILM_FROM - from(name));

// 1.07 «Сама по себе эта линия ничего не решает, это просто отметка на графике.» — race → data match cut: the camera cranes up
// over a real athletics track until it looks straight down; the painted lime line stays put while the track turns into graph
// paper: axes draw on, a cloud of points (men) sits on both sides of it — the line is only a mark on a chart.
export const CraneGraph: React.FC = () => {
  const f = useCurrentFrame();
  const g0 = at("craneGraph", 83.6);
  const crane = interpolate(f, [0, g0], [0, 1], { ...clamp, easing: ease.inOut });
  const tilt = 62 * (1 - crane);
  const toPaper = interpolate(f, [g0 - 10, g0 + 14], [0, 1], { ...clamp, easing: ease.inOut });
  const axes = ramp(f, g0, 16, ease.inOut);
  const lab = ramp(f, at("craneGraph", 84.4), 12);
  const LY = 560; // line height on screen once flat
  const pts = Array.from({ length: 140 }, (_, i) => {
    const r = (k: string) => random(`g7${k}${i}`);
    const below = i % 20 === 7;
    const x = 320 + r("x") * 1000;
    const y = below ? LY + 40 + r("y") * 220 : LY - 30 - Math.pow(r("y"), 0.7) * 230;
    return { x, y, below, d: r("d") };
  });
  return (
    <WorldGrade world={toPaper > 0.5 ? "paper" : "race"} amount={toPaper > 0.5 ? toPaper * 0.8 : 0.7} id="c17" top={<>
      <div style={{ position: "absolute", left: 70, top: 110, fontFamily: FONT.head, fontWeight: 900, fontSize: 60, color: toPaper > 0.5 ? PAPER.ink : "#fff",
        opacity: ramp(f, at("craneGraph", 81.9), 10) * interpolate(f, [g0 - 8, g0], [1, 0], clamp), textShadow: "0 4px 14px rgba(0,0,0,.5)" }}>ЛИНИЯ НИЧЕГО НЕ РЕШАЕТ</div>
      <div style={{ position: "absolute", right: 90, top: 120, textAlign: "right", fontFamily: FONT.head, opacity: lab, transform: `translateY(${(1 - lab) * 18}px)` }}>
        <div style={{ fontWeight: 900, fontSize: 84, color: PAPER.ink, lineHeight: 1 }}>ПРОСТО ОТМЕТКА</div>
        <div style={{ fontWeight: 800, fontSize: 46, color: PAPER.red, marginTop: 8 }}>на графике</div>
      </div>
    </>}>
      <AbsoluteFill style={{ background: "#0d0f10" }} />
      {/* the track plane, craning up to top-down */}
      <AbsoluteFill style={{ perspective: 1300, perspectiveOrigin: "960px 300px" }}>
        <div style={{ position: "absolute", left: -1200, top: -1400, width: 4320, height: 2860, transformOrigin: `2160px ${1400 + LY}px`,
          transform: `rotateX(${tilt}deg) scale(${1 + 0.35 * (1 - crane)})` }}>
          <Img src={staticFile("img/b1/pi_1867053.jpg")} style={{ position: "absolute", width: 4, height: 4, opacity: 0 }} />
          <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${staticFile("img/b1/pi_1867053.jpg")})`, backgroundSize: "2400px 1840px", backgroundPosition: "960px 1020px", backgroundRepeat: "repeat", opacity: 1 - toPaper, filter: "saturate(1.1) contrast(1.05)" }} />
          {/* paper sheet that replaces the track */}
          <div style={{ position: "absolute", inset: 0, opacity: toPaper, background: `${PAPER.light}`,
            backgroundImage: "linear-gradient(rgba(58,42,26,.10) 2px, transparent 2px), linear-gradient(90deg, rgba(58,42,26,.10) 2px, transparent 2px), linear-gradient(rgba(58,42,26,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(58,42,26,.05) 1px, transparent 1px)",
            backgroundSize: "200px 200px, 200px 200px, 40px 40px, 40px 40px" }} />
          <PaintFilter id="paint17" seed={5} />
          {/* the lime line: paint on the track → ink on the paper */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 1400 + LY - 13, height: 26, background: C.lime, borderTop: toPaper > 0.5 ? `3px solid ${PAPER.ink}` : undefined, borderBottom: toPaper > 0.5 ? `3px solid ${PAPER.ink}` : undefined, filter: toPaper < 0.5 ? "url(#paint17)" : undefined,
            boxShadow: toPaper > 0.5 ? "0 2px 0 rgba(0,0,0,.25)" : undefined }} />
        </div>
      </AbsoluteFill>
      {/* chart overlays (screen space, appear only once the view is flat) */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: axes }}>
        <path d={`M260 ${980}V${120 + (1 - axes) * 860}`} stroke={PAPER.ink} strokeWidth={6} />
        <path d={`M260 980H${260 + 1560 * axes}`} stroke={PAPER.ink} strokeWidth={6} />
        <text x={230} y={150} textAnchor="end" fontFamily={FONT.head} fontWeight={800} fontSize={32} fill={PAPER.ink} transform="rotate(-90 230 150)">млн в порции</text>
        {pts.map((p, i) => {
          const k = ramp(f, g0 + 6 + p.d * 30, 8, ease.back);
          return <circle key={i} cx={p.x} cy={p.y} r={11 * k} fill={p.below ? PAPER.red : PAPER.dark} opacity={0.82} />;
        })}
        <text x={1830} y={LY - 26} textAnchor="end" fontFamily={FONT.head} fontWeight={900} fontSize={44} fill={PAPER.ink}>39 млн</text>
      </svg>
    </WorldGrade>
  );
};
