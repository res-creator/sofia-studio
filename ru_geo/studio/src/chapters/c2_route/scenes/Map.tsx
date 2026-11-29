import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { WorldGrade } from "../../../lib/Grade";
import { HudBug } from "../../../lib/race/Hud";
import { COURSE_LEN, CourseMap, EGG, GATES, MapFlag, MapGate, mixCam, projectMap, sAtY, type Dots, type MapCam } from "../../../lib/b1/CourseMap";
import { clamp, ramp } from "../../../lib/b1/util";
import { C, FONT, ease } from "../../../lib/theme";
import { FILM_FROM, SHOTS } from "../timeline";

const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
export const at = (name: string, t: number) => Math.round(t * 30 - FILM_FROM - from(name));
const Bug: React.FC<{ shot: string }> = ({ shot }) => <HudBug title="ТРАССА · ПРЯМОЙ ЭФИР" start={-30} clockFrom={(FILM_FROM + from(shot)) / 30} />;
export const Kicker: React.FC<{ text: string; x: number; y: number; start: number; size?: number; color?: string; align?: "left" | "right"; out?: number }> = ({ text, x, y, start, size = 56, color = "#fff", align = "left", out = 1e9 }) => {
  const f = useCurrentFrame(); const k = ramp(f, start, 10) * interpolate(f, [out, out + 8], [1, 0], clamp);
  return <div style={{ position: "absolute", left: align === "left" ? x : undefined, right: align === "right" ? 1920 - x : undefined, top: y, fontFamily: FONT.head, fontWeight: 900, fontSize: size, color,
    lineHeight: 1.05, whiteSpace: "nowrap", opacity: k, transform: `translateY(${(1 - k) * 22}px)`, textShadow: "0 6px 22px rgba(0,0,0,.8)" }}>{text}</div>;
};

/** One shared stream of GPS runner dots (film time) so every map shot shows the same race: most drop out at the acid zone,
 *  many at the sieve, some in the hall; the rest split into both passes and thin out along them; a handful reach the glow. */
// helper so the memoised survival function stays stable while t follows film time
const BASE = new Map<string, Dots>();
function base(f: number, shot: string): Dots {
  if (!BASE.has("d")) {
    const sA = sAtY(GATES.acid.y), sS = sAtY(GATES.sieve.y), M = COURSE_LEN.main, B = COURSE_LEN.branch;
    BASE.set("d", {
      n: 340, seed: "c2dots", speed: 85, spread: M + B, t: 0, from: 0,
      side: (i: number) => (random(`side${i}`) < 0.5 ? 1 : -1),
      survive: (i: number) => {
        const r = random(`sv${i}`), q = random(`sq${i}`);
        if (r < 0.46) return sA - 120 + q * 260;
        if (r < 0.8) return sS - 30 + q * 50;
        if (r < 0.9) return sS + 120 + q * (M - sS - 150);
        return M + q * (r < 0.985 ? B * 0.85 : B);
      },
    });
  }
  return { ...BASE.get("d")!, t: (FILM_FROM + from(shot) + f) / 30 };
}

// 2.01 card «2 ТРАССА» over the course map
export const Card: React.FC = () => (
  <ChapterCardV2 number="2" title="Трасса" bg={<CourseMap cam={{ x: 1800, y: 1900, zoom: 0.36, tilt: 42, rot: 0 }} dof={0} />} />
);

// 2.02 «…преграда начинается сразу.» — low swoop from the start line along the road; the first gate lights up: КИСЛОТА.
export const MapStart: React.FC = () => {
  const f = useCurrentFrame();
  const cam = mixCam({ x: 1800, y: 2980, zoom: 0.95, tilt: 60, rot: -10 }, { x: 1795, y: 2700, zoom: 1.15, tilt: 63, rot: -2 }, interpolate(f, [0, 47], [0, 1], { ...clamp, easing: ease.inOut }));
  const d = base(f, "mapStart");
  return (
    <WorldGrade world="none" id="c22" top={<>
      <Bug shot="mapStart" />
      <Kicker text="ПЕРВАЯ ПРЕГРАДА —" x={70} y={820} start={0} size={56} />
      <Kicker text="СРАЗУ" x={70} y={884} start={at("mapStart", 123.5)} size={110} color={C.lime} />
    </>}>
      <CourseMap cam={cam} dots={[d]} overlay={<>
        <MapGate cam={cam} mx={GATES.acid.x} my={GATES.acid.y} label={GATES.acid.label} n={1} start={4} lit={ramp(f, 14, 6)} width={300} color="#FFB547" />
      </>} />
    </WorldGrade>
  );
};

// 2.05 «Тех, кто выжил, ждёт шейка матки:» — closer, steeper view over the second gate: a dense crowd of dots piles up in front of СИТО.
export const MapSieve: React.FC = () => {
  const f = useCurrentFrame();
  const cam = mixCam({ x: 1820, y: 2330, zoom: 1.15, tilt: 38, rot: 8 }, { x: 1800, y: 2200, zoom: 1.5, tilt: 44, rot: 0 }, interpolate(f, [0, 77], [0, 1], { ...clamp, easing: ease.inOut }));
  const d = base(f, "mapSieve");
  return (
    <WorldGrade world="none" id="c25" top={<>
      <Bug shot="mapSieve" />
      <Kicker text="ДАЛЬШЕ — ШЕЙКА МАТКИ" x={70} y={880} start={at("mapSieve", 131.2)} size={60} />
    </>}>
      <CourseMap cam={cam} dots={[d]} overlay={<>
        <MapGate cam={cam} mx={GATES.sieve.x} my={GATES.sieve.y} label={GATES.sieve.label} n={2} start={6} lit={ramp(f, 16, 6)} width={300} />
      </>} />
    </WorldGrade>
  );
};

// 2.08 «Дальше матка и вход в узкую маточную трубу.» — the camera rises: the wide hall, then the road forks into two narrow passes
// that draw on; gates ТРУБА on both.
export const MapFork: React.FC = () => {
  const f = useCurrentFrame();
  const cam = mixCam({ x: 1800, y: 1950, zoom: 0.72, tilt: 56, rot: 0 }, { x: 1800, y: 1180, zoom: 0.56, tilt: 46, rot: 0 }, interpolate(f, [0, 120], [0, 1], { ...clamp, easing: ease.inOut }));
  const br = interpolate(f, [at("mapFork", 141.0), at("mapFork", 142.8)], [0, 1], { ...clamp, easing: ease.inOut });
  const d = base(f, "mapFork");
  return (
    <WorldGrade world="none" id="c28" top={<>
      <Bug shot="mapFork" />
      <Kicker text="ВХОД В УЗКУЮ ТРУБУ" x={70} y={150} start={at("mapFork", 141.1)} size={64} />
    </>}>
      <CourseMap cam={cam} branches={br} dots={[{ ...d, survive: (i) => (br < 1 ? Math.min(d.survive(i), COURSE_LEN.main) : d.survive(i)) }]} overlay={<>
        <MapGate cam={cam} mx={GATES.sieve.x} my={GATES.sieve.y} label={GATES.sieve.label} n={2} lit={0} width={300} />
        <MapGate cam={cam} mx={GATES.tubeL.x} my={GATES.tubeL.y} label="ТРУБА" n={3} start={at("mapFork", 142.0)} lit={1} width={260} />
        <MapGate cam={cam} mx={GATES.tubeR.x} my={GATES.tubeR.y} label="ТРУБА" n={3} start={at("mapFork", 142.2)} lit={1} width={260} />
      </>} />
    </WorldGrade>
  );
};

// 2.10 «По разным оценкам, к трубам подходят лишь несколько тысяч, а туда, где ждёт яйцеклетка, добираются сотни или меньше.»
// The camera travels along one pass towards the warm glow; the stream is thin now; two broadcast flags give the counts (hedged).
export const MapCounts: React.FC = () => {
  const f = useCurrentFrame();
  const cam = mixCam({ x: 2200, y: 1080, zoom: 0.95, tilt: 56, rot: -22 }, { x: 2820, y: 800, zoom: 1.05, tilt: 52, rot: -38 }, interpolate(f, [0, 248], [0, 1], { ...clamp, easing: ease.inOut }));
  const d = base(f, "mapCounts");
  return (
    <WorldGrade world="none" id="c210" top={<>
      <Bug shot="mapCounts" />
      <Kicker text="ПО РАЗНЫМ ОЦЕНКАМ" x={70} y={900} start={at("mapCounts", 146.8)} size={60} color={C.lime} />
    </>}>
      <CourseMap cam={cam} dots={[d]} overlay={<>
        <MapGate cam={cam} mx={GATES.tubeR.x} my={GATES.tubeR.y} label="ТРУБА" n={3} lit={1} width={260} />
        <MapFlag cam={cam} mx={GATES.tubeR.x} my={GATES.tubeR.y} label="К ТРУБАМ" value="несколько тысяч" start={at("mapCounts", 148.0)} to={[1180, 420]} out={at("mapCounts", 152.3)} size={64} />
        <MapFlag cam={cam} mx={EGG.x} my={EGG.y} label="ТУДА, ГДЕ ЖДЁТ ЯЙЦЕКЛЕТКА" value="сотни или меньше" start={at("mapCounts", 152.8)} to={[1180, 560]} size={64} accent="#FFB547" />
      </>} />
    </WorldGrade>
  );
};

// 2.17 «Как именно бегуны находят дорогу, учёные изучают до сих пор, точной карты нет.» — pull back over the whole course: the far part
// of the map is lost in fog, the passes turn into dashed guesses with question marks.
export const MapUnknown: React.FC = () => {
  const f = useCurrentFrame();
  const cam = mixCam({ x: 1800, y: 1600, zoom: 0.62, tilt: 48, rot: 4 }, { x: 1800, y: 1450, zoom: 0.46, tilt: 36, rot: 0 }, interpolate(f, [0, 163], [0, 1], { ...clamp, easing: ease.inOut }));
  const unk = interpolate(f, [at("mapUnknown", 185.4), at("mapUnknown", 186.2)], [0, 1], { ...clamp, easing: ease.inOut });
  const d = base(f, "mapUnknown");
  const qs: [number, number][] = [[1100, 960], [2500, 960], [700, 760], [2900, 760]];
  return (
    <WorldGrade world="none" id="c217" top={<>
      <Kicker text="КАК НАХОДЯТ ДОРОГУ?" x={70} y={120} start={4} size={66} />
      <Kicker text="изучают до сих пор" x={70} y={200} start={at("mapUnknown", 183.5)} size={46} color={C.lime} />
      <Kicker text="ТОЧНОЙ КАРТЫ НЕТ" x={1850} y={880} start={at("mapUnknown", 185.45)} size={84} align="right" />
    </>}>
      <CourseMap cam={cam} dots={[d]} unknown={unk} overlay={<>
        {qs.map(([mx, my], i) => {
          const p = projectMap(mx, my, cam); const k = ramp(f, at("mapUnknown", 182.4) + i * 5, 10, ease.back);
          return <div key={i} style={{ position: "absolute", left: p.x, top: p.y, transform: `translate(-50%,-50%) scale(${k * Math.min(1.4, p.s)})`, width: 70, height: 70, borderRadius: 35,
            border: `5px solid ${C.lime}`, background: "rgba(8,12,18,.7)", color: C.lime, fontFamily: FONT.head, fontWeight: 900, fontSize: 46, display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 24px rgba(215,224,18,.45)" }}>?</div>;
        })}
      </>} />
    </WorldGrade>
  );
};
export const _u = AbsoluteFill;
