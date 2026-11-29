import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { CutoutCard } from "../../../lib/CutoutCard";
import { Footage, Plate } from "../../../lib/Footage";
import { ForegroundMatte } from "../../../lib/ForegroundMatte";
import { WorldGrade } from "../../../lib/Grade";
import { OutlineText } from "../../../lib/OutlineText";
import { HudBug, HudProgress } from "../../../lib/race/Hud";
import { TrackedLabel, trackAt, type Track } from "../../../lib/race/TrackedLabel";
import { FuelGauge, OnGround, PaintFilter, RollingBib } from "../../../lib/b1/Ground";
import { clamp, ramp, spring } from "../../../lib/b1/util";
import { C, FONT, ease } from "../../../lib/theme";
import board1 from "../../../data/b1/board1.json";
import bib1 from "../../../data/b1/bib1.json";
import bib2 from "../../../data/b1/bib2.json";
import bib3 from "../../../data/b1/bib3.json";
import bib4 from "../../../data/b1/bib4.json";
import one from "../../../data/b1/one.json";
import { FILM_FROM, SHOTS } from "../timeline";

const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
/** film time (s) → local frame of a shot */
const at = (name: string, t: number) => Math.round(t * 30 - FILM_FROM - from(name));
/** race clock continues from the cold open (film time) */
const Bug: React.FC<{ shot: string; title?: string }> = ({ shot, title = "СТАРТ · ПРЯМОЙ ЭФИР" }) => (
  <HudBug title={title} start={-30} clockFrom={(FILM_FROM + from(shot)) / 30} />
);
const Kicker: React.FC<{ text: string; x: number; y: number; start: number; size?: number; color?: string; align?: "left" | "right"; out?: number }> = ({ text, x, y, start, size = 56, color = "#fff", align = "left", out = 1e9 }) => {
  const f = useCurrentFrame(); const k = ramp(f, start, 10) * interpolate(f, [out, out + 8], [1, 0], clamp);
  return <div style={{ position: "absolute", left: align === "left" ? x : undefined, right: align === "right" ? 1920 - x : undefined, top: y, fontFamily: FONT.head, fontWeight: 900, fontSize: size, color,
    lineHeight: 1.05, whiteSpace: "nowrap", opacity: k, transform: `translateY(${(1 - k) * 22}px)`, textShadow: "0 6px 22px rgba(0,0,0,.75)" }}>{text}</div>;
};

// 1.01 card «1 СТАРТ» over the start corral, defocused
export const Card: React.FC = () => <ChapterCardV2 number="1" title="Старт" bg={<Footage src="b1_corral.mp4" vignette={0} />} />;

// 1.02 «Сколько бегунов на старте? Триста миллионов называют чаще всего, но это верхний край.»
// Real start corral with pace boards; the nearest board is re-signed (tracked, inside the plate): «300 МЛН». The camera pushes toward
// it; «чаще всего» chip; then a lime bracket lifts it to the top: «ВЕРХНИЙ КРАЙ».
export const CorralBoard: React.FC = () => {
  const f = useCurrentFrame();
  const p = trackAt(board1 as Track, Math.min(f, 150));
  const flip = ramp(f, at("corralBoard", 53.4), 9, ease.back);
  const chip = ramp(f, at("corralBoard", 54.3), 10);
  const top = ramp(f, at("corralBoard", 56.15), 12);
  const W = 300, H = 104;
  return (
    <WorldGrade world="race" id="c12" top={<>
      <Bug shot="corralBoard" />
      <Kicker text="СКОЛЬКО НА СТАРТЕ?" x={70} y={880} start={-4} size={64} out={at("corralBoard", 53.3)} />
    </>}>
      <Footage src="b1_corral.mp4" scale={[1.22, 1.46]} pan={[[150, 70], [300, 170]]} vignette={0}>
        <div style={{ position: "absolute", left: p.x - W / 2, top: p.y - H / 2 - 4, width: W, height: H, perspective: 600 }}>
          <div style={{ width: W, height: H, background: "linear-gradient(180deg,#ffffff,#e4e6e3)", border: "4px solid #1b1d20", borderRadius: 4, boxShadow: "0 6px 16px rgba(0,0,0,.45)",
            transform: `rotateX(${(1 - flip) * 90}deg)`, transformOrigin: "50% 0", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: FONT.head, fontWeight: 900, fontSize: 54, color: "#111", letterSpacing: -1, whiteSpace: "nowrap" }}>300 МЛН</div>
          {/* «чаще всего» chip under the board */}
          <div style={{ position: "absolute", left: "50%", top: H + 8, transform: `translateX(-50%) scale(${chip})`, transformOrigin: "50% 0", background: C.lime, color: "#0B0F14",
            fontFamily: FONT.head, fontWeight: 900, fontSize: 28, padding: "4px 12px", whiteSpace: "nowrap" }}>называют чаще всего</div>
          {/* верхний край: bracket + arrow up */}
          <svg width={W + 120} height={H + 200} style={{ position: "absolute", left: -60, top: -170, overflow: "visible", opacity: top, filter: "drop-shadow(0 0 8px rgba(215,224,18,.6))" }}>
            <path d={`M30 ${170 - 10}V${150}H${W + 90}V${170 - 10}`} stroke={C.lime} strokeWidth={6} fill="none" />
            <path d={`M${(W + 120) / 2} 150V${150 - 90 * top}M${(W + 120) / 2 - 20} ${150 - 70 * top}L${(W + 120) / 2} ${150 - 90 * top}L${(W + 120) / 2 + 20} ${150 - 70 * top}`} stroke={C.lime} strokeWidth={6} fill="none" />
          </svg>
          <div style={{ position: "absolute", left: W + 70, top: -150, opacity: top, transform: `translateX(${(1 - top) * -20}px)`, fontFamily: FONT.head, fontWeight: 900, fontSize: 48,
            color: "#fff", whiteSpace: "nowrap", textShadow: "0 4px 14px rgba(0,0,0,.85)" }}>ВЕРХНИЙ <span style={{ color: C.lime }}>КРАЙ</span></div>
        </div>
      </Footage>
    </WorldGrade>
  );
};

// 1.03 «Реальный разброс огромный, от десятков миллионов до нескольких сотен миллионов,» — the range is PAINTED on the asphalt
// across the road (homography), runners pass in front of it (depth matte); the bar stretches as «огромный» lands.
export const RangeRoad: React.FC = () => {
  const f = useCurrentFrame();
  const stretch = interpolate(f, [at("rangeRoad", 57.8), at("rangeRoad", 58.6)], [0.22, 1], { ...clamp, easing: ease.out });
  const lo = ramp(f, at("rangeRoad", 59.35), 10), hi = ramp(f, at("rangeRoad", 60.65), 10);
  const W = 1800, H = 300, x0 = W * 0.5 - (W * 0.46) * stretch, x1 = W * 0.5 + (W * 0.46) * stretch;
  return (
    <WorldGrade world="race" id="c13" top={<>
      <Bug shot="rangeRoad" />
      <Kicker text="РАЗБРОС ОГРОМНЫЙ" x={70} y={150} start={at("rangeRoad", 57.85)} size={72} />
      <Kicker text="от десятков млн" x={70} y={770} start={at("rangeRoad", 59.35)} size={60} />
      <Kicker text="до нескольких сотен млн" x={1850} y={770} start={at("rangeRoad", 60.65)} size={60} align="right" color={C.lime} />
    </>}>
      <Footage src="b1_wide.mp4" scale={[1.02, 1.08]} pan={[[0, 0], [0, -20]]} vignette={0}>
        <PaintFilter id="paint13" />
        <OnGround w={W} h={H} quad={[[250, 868], [1690, 868], [1900, 1010], [20, 1010]]} blend="hard-light" opacity={0.92}>
          <div style={{ position: "absolute", inset: 0, filter: "url(#paint13)" }}>
            <div style={{ position: "absolute", left: x0, width: x1 - x0, top: 100, height: 90, background: `linear-gradient(90deg, ${C.lime} 0%, #fff 100%)`, opacity: 0.95 }} />
            {[x0, x1].map((x, i) => <div key={i} style={{ position: "absolute", left: x - 9, top: 60, width: 18, height: 166, background: "#fff" }} />)}
          </div>
        </OnGround>
        <ForegroundMatte dir="footage/b1_wide_fg" count={156} />
      </Footage>
    </WorldGrade>
  );
};

// 1.04 «и у каждого мужчины число своё, да ещё и меняется от раза к разу.» — every runner's bib shows HIS number (rolling odometer,
// tracked onto the real bibs); on «меняется» all bibs jolt and re-roll.
export const Bibs: React.FC = () => {
  const f = useCurrentFrame();
  const re = at("bibs", 65.4);
  const bibs: [Track, number, number, string][] = [[bib1 as Track, 0, 96, "a"], [bib2 as Track, 2, 999, "b"], [bib3 as Track, 4, 52, "c"], [bib4 as Track, 6, 999, "d"]];
  return (
    <WorldGrade world="race" id="c14" top={<>
      <Bug shot="bibs" />
      <Kicker text="У КАЖДОГО —" x={1850} y={150} start={at("bibs", 62.6)} size={60} align="right" />
      <Kicker text="СВОЁ ЧИСЛО" x={1850} y={218} start={at("bibs", 63.5)} size={92} align="right" color={C.lime} />
      <Kicker text="и меняется от раза к разу" x={1850} y={330} start={re + 4} size={44} align="right" />
    </>}>
      <Footage src="b1_bibs.mp4" scale={[1.0, 1.0]} vignette={0}>
        {bibs.map(([tr, st, end, seed]) => {
          if (f > end + 6) return null;
          const p = trackAt(tr, f); const o = interpolate(f, [end, end + 6], [1, 0], clamp);
          const jolt = f >= re && f < re + 6 ? Math.sin((f - re) * 2.4) * 6 : 0;
          return <RollingBib key={seed} x={p.x + jolt} y={p.y} s={0.62 * p.s} seed={seed} start={st} reroll={re + (seed.charCodeAt(0) % 3)} o={o} />;
        })}
      </Footage>
    </WorldGrade>
  );
};

// 1.05 «Есть и нижняя отметка. Тридцать девять миллионов в одной порции считают нижней границей обычного диапазона:»
// An athletics track in fog (real photo, slow push): a lime line is painted across the lanes, then «39 МЛН» in track-paint
// letters lies on the lanes like the lane numbers; label «нижняя граница обычного диапазона».
export const Track39: React.FC = () => {
  const f = useCurrentFrame();
  const line = interpolate(f, [at("track39", 68.3), at("track39", 69.1)], [0, 1], { ...clamp, easing: ease.inOut });
  const num = ramp(f, at("track39", 69.5), 14);
  const lab = ramp(f, at("track39", 72.5), 12);
  const fog = Math.sin(f / 40) * 30;
  return (
    <WorldGrade world="race" id="c15" amount={0.8} top={<>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,14,18,.62) 0%, rgba(10,14,18,.25) 30%, rgba(10,14,18,0) 45%)" }} />
      <Kicker text="НИЖНЯЯ ОТМЕТКА" x={70} y={120} start={2} size={64} />
      <div style={{ position: "absolute", left: 70, top: 200, opacity: lab, transform: `translateX(${(1 - lab) * -20}px)`, fontFamily: FONT.head, fontWeight: 800, fontSize: 44, color: "#fff",
        textShadow: "0 4px 14px rgba(0,0,0,.6)", lineHeight: 1.2 }}>
        <div>в одной порции —</div><div><span style={{ color: C.lime }}>нижняя граница</span> обычного диапазона</div>
      </div>
    </>}>
      <Plate src="img/b1/pi_1201014.jpg" scale={[1.08, 1.16]} pan={[[0, 30], [0, 60]]}>
        <PaintFilter id="paint15" seed={8} />
        {/* the painted line across all lanes */}
        <div style={{ position: "absolute", left: -40, top: 618, width: 2000, height: 28, clipPath: `inset(0 ${(1 - line) * 100}% 0 0)`, mixBlendMode: "hard-light" }}>
          <div style={{ width: 2000, height: 28, background: C.lime, filter: "url(#paint15)" }} />
        </div>
        <OnGround w={1400} h={420} quad={[[600, 690], [1320, 690], [1640, 960], [280, 960]]} blend="hard-light" opacity={num}>
          <div style={{ width: 1400, height: 420, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 330,
            color: "#fff", letterSpacing: -6, filter: "url(#paint15)", transform: `scaleY(${0.6 + 0.4 * num})` }}>39 МЛН</div>
        </OnGround>
        {/* drifting fog bank at the horizon */}
        <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 18% at ${50 + fog / 20}% 32%, rgba(255,255,255,.55) 0%, rgba(255,255,255,0) 100%)` }} />
      </Plate>
    </WorldGrade>
  );
};

// 1.06 «ниже оказывается примерно каждый двадцатый мужчина из тех, чьи партнёрши забеременели.» — telestrator on a frozen race
// frame: 20 runners get counted (white rings), one of them turns lime and drops BELOW the drawn line; «≈ 1 из 20».
const HEADS: [number, number, number][] = [ // x, y, ring radius (head positions in still20.jpg, 1920×1080)
  [160, 300, 46], [468, 380, 40], [672, 272, 50], [808, 410, 40], [380, 486, 32], [320, 532, 30], [912, 624, 22], [1056, 614, 22], [1168, 654, 20],
  [1332, 494, 30], [1484, 544, 24], [1416, 658, 20], [1580, 654, 22], [1752, 380, 36], [1846, 262, 44], [1272, 688, 18], [1112, 700, 16], [1676, 660, 20], [1224, 700, 16], [1452, 680, 16],
];
export const OneIn20: React.FC = () => {
  const f = useCurrentFrame();
  const count = Math.floor(interpolate(f, [4, at("oneIn20", 77.4)], [0, 20], clamp));
  const pick = 9;
  const sel = ramp(f, at("oneIn20", 77.5), 10, ease.back);
  const drop = interpolate(f, [at("oneIn20", 77.9), at("oneIn20", 78.5)], [0, 1], { ...clamp, easing: ease.inOut });
  const sub = ramp(f, at("oneIn20", 78.6), 12);
  const [hx, hy] = HEADS[pick];
  return (
    <WorldGrade world="race" id="c16" top={<>
      <div style={{ position: "absolute", right: 70, top: 120, textAlign: "right", fontFamily: FONT.head, filter: "drop-shadow(0 8px 20px rgba(0,0,0,.6))" }}>
        <div style={{ fontWeight: 800, fontSize: 40, color: "#fff", opacity: ramp(f, at("oneIn20", 76.6), 8) }}>примерно</div>
        <div style={{ fontWeight: 900, fontSize: 150, lineHeight: 1, color: C.lime, opacity: sel, WebkitTextStroke: `8px ${C.limeOutline}`, paintOrder: "stroke fill" }}>1 из {Math.max(count, 1)}</div>
        <div style={{ fontWeight: 800, fontSize: 40, color: "#fff", opacity: sub, marginTop: 8 }}>среди тех, чьи партнёрши</div>
        <div style={{ fontWeight: 800, fontSize: 40, color: "#fff", opacity: sub }}>забеременели</div>
      </div>
    </>}>
      <Plate src="img/b1/still20.jpg" scale={[1.04, 1.12]} pan={[[0, 0], [-30, -10]]}>
        <AbsoluteFill style={{ background: "rgba(5,8,12,.28)" }} />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", filter: "drop-shadow(0 2px 4px rgba(0,0,0,.7))" }}>
          {/* telestrator line = the 39 МЛН mark */}
          <path d={`M60 760 Q960 ${740 + 6 * Math.sin(f / 9)} 1860 760`} stroke={C.lime} strokeWidth={8} fill="none" strokeDasharray="2400" strokeDashoffset={2400 * (1 - ramp(f, 2, 14))} />
          <text x={230} y={812} fontFamily={FONT.head} fontWeight={900} fontSize={40} fill={C.lime} opacity={ramp(f, 10, 8)}>39 МЛН</text>
          {HEADS.map(([x, y, r], i) => {
            if (i >= count) return null;
            const isP = i === pick;
            const k = ramp(f, 4 + i * 3.4, 6, ease.back);
            const yy = isP ? y + drop * (840 - y) : y;
            return <g key={i}>
              <circle cx={x} cy={yy} r={r * (1.4 - 0.4 * k)} fill="none" stroke={isP && sel > 0 ? C.lime : "#fff"} strokeWidth={isP && sel > 0 ? 7 : 4} opacity={k * (isP ? 1 : 1 - 0.45 * sel)} />
              {!isP && <text x={x} y={y - r - 10} textAnchor="middle" fontFamily={FONT.head} fontWeight={800} fontSize={28} fill="#fff" opacity={k * (1 - 0.6 * sel)}>{i + 1}</text>}
            </g>;
          })}
          {sel > 0 && <path d={`M${hx} ${hy + 34}V${hy + drop * (840 - hy) - 34}`} stroke={C.lime} strokeWidth={4} strokeDasharray="10 8" opacity={drop} />}
        </svg>
        {sel > 0 && <div style={{ position: "absolute", left: hx + 40, top: hy + drop * (840 - hy) + 10, opacity: drop, fontFamily: FONT.head, fontWeight: 900, fontSize: 36, background: C.lime, color: "#0B0F14", padding: "4px 14px", whiteSpace: "nowrap" }}>НИЖЕ ОТМЕТКИ</div>}
      </Plate>
    </WorldGrade>
  );
};

// 1.08 «Зачем столько бегунов, если нужен один? Единого ответа нет.» — the corral again, tighter; «ЗАЧЕМ СТОЛЬКО?» in clean outline
// floats over the heads; on «нужен один» the crowd dims, one runner is ringed; then the question stays open.
export const WhyMany: React.FC = () => {
  const f = useCurrentFrame();
  const oneAt = at("whyMany", 88.9);
  const noAns = at("whyMany", 90.25);
  return (
    <WorldGrade world="race" id="c18" top={<>
      <Bug shot="whyMany" />
      <div style={{ position: "absolute", inset: 0, opacity: interpolate(f, [noAns - 6, noAns], [1, 0], clamp) }}>
        <OutlineText text="ЗАЧЕМ СТОЛЬКО?" size={170} x={960} y={870} start={at("whyMany", 87.0)} dur={12} mode="wipe" stroke={8} glow={0.5} />
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: ramp(f, noAns, 10) }}>
        <OutlineText text="ЕДИНОГО ОТВЕТА НЕТ" size={130} x={960} y={880} start={noAns} dur={12} mode="fade" stroke={7} glow={0.5} />
      </div>
    </>}>
      <Footage src="b1_corral2.mp4" scale={[1.08, 1.16]} pan={[[0, 30], [-40, 40]]} vignette={0}>
        <TrackedLabel track={one as Track} name="НУЖЕН ОДИН" box={[150, 170]} side="left" lead={[120, -40]} start={oneAt} size={52} dimOthers={1} />
      </Footage>
    </WorldGrade>
  );
};

// 1.09 «Самая простая версия: на дороге с таким количеством фильтров нужен запас,» — a long road trip (real, golden hour); the route
// strip shows the filters ahead; a real jerrycan drops onto the shoulder: «ЗАПАС».
export const RoadSpare: React.FC = () => {
  const f = useCurrentFrame();
  const can = at("roadSpare", 95.6);
  const br = ramp(f, can + 8, 10);
  const wps = [0.28, 0.55, 0.82].map((a, i) => ({ at: a, label: "фильтр", start: at("roadSpare", 94.4) + i * 4 }));
  return (
    <WorldGrade world="race" id="c19" top={<>
      <Kicker text="САМАЯ ПРОСТАЯ ВЕРСИЯ" x={70} y={120} start={0} size={52} />
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(5,8,12,.6) 0%, rgba(5,8,12,0) 30%)", opacity: ramp(f, at("roadSpare", 93.6), 10) }} />
      {f > at("roadSpare", 93.6) && <HudProgress x={160} y={890} w={1080} pos={0.04} start={at("roadSpare", 93.6)} from="СТАРТ" to="ФИНИШ" waypoints={wps} />}
      <div style={{ position: "absolute", left: 1370, top: 330, opacity: br, transform: `translateY(${(1 - br) * 16}px)`, fontFamily: FONT.head, fontWeight: 900, fontSize: 72, color: C.lime,
        textShadow: "0 6px 18px rgba(0,0,0,.7)" }}>ЗАПАС</div>
    </>}>
      <Footage src="b1_norway.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-20, 10]]} vignette={0}>
        <CutoutCard src="img/b1/jerrycan_cut.png" x={1460} y={890} h={430} start={can} floor={0} shadow={0.6} tilt={[4, -18]} spin={4} float={2} rim="rgba(255,210,140,.6)" />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: br, filter: "drop-shadow(0 0 6px rgba(215,224,18,.5))" }}>
          {[[1300, 440, 1, 1], [1620, 440, -1, 1], [1300, 900, 1, -1], [1620, 900, -1, -1]].map(([x, y, sx, sy], i) =>
            <path key={i} d={`M${x} ${y + sy * 50}V${y}H${x + sx * 50}`} stroke={C.lime} strokeWidth={6} fill="none" />)}
        </svg>
      </Footage>
    </WorldGrade>
  );
};

// 1.10 «как берут лишний бензин в долгий путь.» — the car's fuel gauge in close-up (dash at dusk, road bokeh behind): the needle
// passes F and keeps going into a lime reserve arc.
export const Gauge: React.FC = () => {
  const f = useCurrentFrame();
  const lvl = interpolate(f, [2, at("gauge", 97.7)], [0.15, 1.0], { ...clamp, easing: ease.inOut }) + 0.95 * interpolate(f, [at("gauge", 97.7), at("gauge", 98.6)], [0, 1], { ...clamp, easing: ease.out });
  const res = interpolate(f, [at("gauge", 97.5), at("gauge", 98.4)], [0, 1], { ...clamp, easing: ease.out });
  const wob = Math.sin(f * 0.9) * 0.008 * (1 - res * 0.5);
  return (
    <WorldGrade world="race" id="c110" amount={0.7}>
      <AbsoluteFill style={{ filter: "blur(22px) brightness(0.55) saturate(1.2)", transform: "scale(1.15)" }}>
        <Footage src="b1_norway.mp4" startFrom={90} scale={[1.2, 1.25]} vignette={0} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 55% 60% at 50% 55%, rgba(0,0,0,0) 0%, rgba(0,0,0,.6) 100%)" }} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 71], [1.0, 1.08])}) rotate(${-3 + f * 0.04}deg)` }}>
        <FuelGauge x={960} y={560} r={360} level={lvl + wob} reserve={res} label="ЗАПАС" />
      </AbsoluteFill>
    </WorldGrade>
  );
};

// 1.11 «Другие объяснения учёные обсуждают до сих пор.» — a real desert road sign pointing both ways (2.5D parallax): the debate.
export const Debate: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WorldGrade world="race" id="c111" amount={0.7} top={<>
      <Kicker text="ДРУГИЕ ОБЪЯСНЕНИЯ" x={70} y={800} start={0} size={66} />
      <Kicker text="обсуждают до сих пор" x={70} y={880} start={at("debate", 100.3)} size={52} color={C.lime} />
    </>}>
      <Plate src="img/b1/pi_1834859_c.jpg" scale={[1.3, 1.5]} pan={[[200, -120], [275, -175]]}>
        {[[-1, 830, 598], [1, 1112, 598]].map(([s, x, y], i) => {
          const k = ramp(f, at("debate", 99.8) + i * 8, 10, ease.back);
          return <div key={i} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k})`, width: 54, height: 54, borderRadius: 27, background: C.lime,
            display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.head, fontWeight: 900, fontSize: 40, color: "#0B0F14", boxShadow: "0 6px 14px rgba(0,0,0,.5)" }}>?</div>;
        })}
      </Plate>
    </WorldGrade>
  );
};

// 1.15 «Но это была лёгкая часть.» — back in the race: the course strip shows how little of the route is done; ahead: КИСЛОТА, СИТО, ТРУБА.
export const EasyPart: React.FC = () => {
  const f = useCurrentFrame();
  const pos = interpolate(f, [0, 120], [0.03, 0.06], clamp);
  return (
    <WorldGrade world="race" id="c115" top={<>
      <Bug shot="easyPart" />
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(5,8,12,.78) 0%, rgba(5,8,12,0) 40%)" }} />
      <HudProgress x={200} y={850} w={1520} pos={pos} start={2} runner="ГОША" to="ФИНИШ"
        waypoints={[{ at: 0.22, label: "КИСЛОТА", start: 12 }, { at: 0.42, label: "СИТО", start: 18 }, { at: 0.66, label: "ТРУБА", start: 24 }]} />
      <Kicker text="ЛЁГКАЯ ЧАСТЬ" x={70} y={170} start={at("easyPart", 118.3)} size={96} />
      <Kicker text="позади" x={74} y={278} start={at("easyPart", 118.9)} size={56} color={C.lime} />
    </>}>
      <Footage src="b1_behind.mp4" scale={[1.04, 1.14]} pan={[[0, 0], [0, -20]]} vignette={0} />
    </WorldGrade>
  );
};
export const _unused = spring;
