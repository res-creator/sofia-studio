import { getLength, getPointAtLength } from "@remotion/paths";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { WorldGrade } from "../../../lib/Grade";
import { OutlineText } from "../../../lib/OutlineText";
import { HudBug } from "../../../lib/race/Hud";
import { TrackedLabel, trackAt, type Track } from "../../../lib/race/TrackedLabel";
import { clamp, ramp } from "../../../lib/b1/util";
import { C, FONT, MICRO, ease } from "../../../lib/theme";
import archTrack from "../../../data/b1/arch.json";
import hairTrack from "../../../data/b1/hairpin.json";
import { FILM_FROM, SHOTS } from "../timeline";
import { Kicker, at } from "./Map";

const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
const Bug: React.FC<{ shot: string }> = ({ shot }) => <HudBug title="ТРАССА · ПРЯМОЙ ЭФИР" start={-30} clockFrom={(FILM_FROM + from(shot)) / 30} />;

/** warm fluid backdrop in CSS (amber haze + drifting defocused particles) — cheap stand-in for the micro backdrop behind props */
const AmberFluid: React.FC<{ f: number; seed?: string }> = ({ f, seed = "am" }) => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 60% at 38% 40%, #8a4a1c 0%, #3b1a0a 45%, #120604 100%)" }}>
    {Array.from({ length: 46 }, (_, i) => {
      const r = (k: string) => random(`${seed}${k}${i}`);
      const z = r("z"), s = 8 + z * 70, x = (r("x") * 2100 + f * (0.3 + z * 1.2)) % 2100 - 90, y = r("y") * 1080 + Math.sin(f / 30 + i) * 12;
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", background: r("c") < 0.3 ? "rgba(255,220,160,.5)" : "rgba(255,170,80,.35)",
        filter: `blur(${2 + Math.abs(z - 0.35) * 18}px)`, opacity: 0.35 + 0.5 * (1 - z) }} />;
    })}
  </AbsoluteFill>
);

// 2.03 «Среда в женском организме кислая,» — a real-looking pH test strip dips into the warm fluid, its pads turn orange-red;
// next to it the indicator scale card with a lime marker on the acid side: «КИСЛАЯ».
const SCALE = ["#e1261c", "#ee4a1f", "#f77a22", "#fba629", "#f8d12c", "#d7dc2c", "#9bcb3b", "#4fb348", "#2f9e64", "#2b8f8a", "#2a73a6", "#2d55a8", "#3a3f9a", "#3b2a7a"];
export const PhStrip: React.FC = () => {
  const f = useCurrentFrame();
  const dip = interpolate(f, [0, 14], [-260, 0], { ...clamp, easing: ease.out });
  const read = (i: number) => interpolate(f, [12 + i * 5, 32 + i * 5], [0, 1], { ...clamp, easing: ease.inOut });
  const mark = interpolate(f, [26, 50], [7, 3.6], { ...clamp, easing: ease.inOut });
  const word = ramp(f, at("phStrip", 126.3), 10);
  const mix = (a: string, b: string, k: number) => {
    const h = (s: string) => [1, 3, 5].map((j) => parseInt(s.slice(j, j + 2), 16));
    const A = h(a), B = h(b); return `rgb(${A.map((v, j) => Math.round(v + (B[j] - v) * k)).join(",")})`;
  };
  const padsTo = [SCALE[3], SCALE[2], SCALE[4], SCALE[1]];
  return (
    <WorldGrade world="warm" id="c23" top={<>
      <Kicker text="СРЕДА" x={1840} y={200} start={2} size={60} align="right" />
      <div style={{ position: "absolute", right: 80, top: 270, opacity: word, transform: `scale(${0.9 + 0.1 * word})`, transformOrigin: "100% 0" }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 170, color: "#FF8A3A", lineHeight: 1, textShadow: "0 10px 30px rgba(0,0,0,.6)" }}>КИСЛАЯ</div>
      </div>
    </>}>
      <AmberFluid f={f} />
      {/* strip, slightly turned in 3D */}
      <AbsoluteFill style={{ perspective: 1600 }}>
        <div style={{ position: "absolute", left: 360, top: 60 + dip, width: 120, height: 900, transform: "rotateY(-24deg) rotateZ(-7deg)", transformOrigin: "50% 0",
          background: "linear-gradient(90deg,#d9dcd6,#ffffff 40%,#e8ebe6)", borderRadius: 8, boxShadow: "30px 40px 60px rgba(0,0,0,.55), inset -6px 0 10px rgba(0,0,0,.12)" }}>
          {padsTo.map((c, i) => (
            <div key={i} style={{ position: "absolute", left: 14, right: 14, top: 470 + i * 104, height: 82, borderRadius: 4, background: mix("#e6d75a", c, read(i)),
              boxShadow: "inset 0 2px 4px rgba(0,0,0,.25), inset 0 -2px 0 rgba(255,255,255,.3)" }} />
          ))}
          <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: "#7a7f86", writingMode: "vertical-rl" as any, height: 380 }}>pH · ИНДИКАТОР</div>
        </div>
        {/* the indicator scale card */}
        <div style={{ position: "absolute", left: 640, top: 640, width: 1120, height: 230, transform: "rotateX(18deg) rotateZ(-2deg)", background: "linear-gradient(180deg,#f6f1e4,#e6dcc6)", borderRadius: 10,
          boxShadow: "0 40px 70px rgba(0,0,0,.55)", padding: "22px 30px", filter: `blur(${Math.max(0, 1.6 - f * 0.05)}px)` }}>
          <div style={{ display: "flex", gap: 8 }}>
            {SCALE.map((c, i) => <div key={i} style={{ flex: 1, height: 96, background: c, borderRadius: 4, boxShadow: "inset 0 -3px 0 rgba(0,0,0,.15)" }} />)}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            {SCALE.map((_, i) => <div key={i} style={{ flex: 1, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 38, color: "#3a2a1a" }}>{i + 1}</div>)}
          </div>
          <div style={{ position: "absolute", left: 30 + ((mark - 1) / 14) * 1060 + 8, top: 6, width: 1060 / 14 - 4, height: 134, border: `7px solid ${C.lime}`, borderRadius: 8,
            boxShadow: `0 0 20px ${C.lime}`, opacity: ramp(f, 24, 6) }} />
        </div>
      </AbsoluteFill>
    </WorldGrade>
  );
};

// 2.06 «её слизь работает как сито,» — the plain kitchen sieve (real footage, macro): powder falls through the mesh.
export const Sift: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WorldGrade world="warm" id="c26" amount={0.6} top={<>
      <OutlineText text="СИТО" size={240} x={1340} y={330} width={1000} start={at("sift", 133.85)} dur={10} mode="fade" stroke={9} glow={0.5} />
      <Kicker text="СЛИЗЬ РАБОТАЕТ КАК" x={1840} y={520} start={at("sift", 132.9)} size={50} align="right" />
    </>}>
      <Footage src="b2_sift.mp4" scale={[1.08, 1.2]} pan={[[0, 0], [-30, 20]]} vignette={0.2} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(0,0,0,0) 40%, rgba(10,8,6,.45) 100%)" }} />
      <div style={{ display: "none" }}>{f}</div>
    </WorldGrade>
  );
};

// 2.09 «На каждом повороте бегунов становится меньше.» — real mountain switchbacks from a drone with a live GPS tracker on the
// road (pinned by global tracking): the stream of dots thins at every hairpin; drop-outs flash.
const HP: [number, number][] = [[660, 100], [720, 90], [760, 125], [760, 200], [740, 320], [640, 420], [520, 500], [450, 570], [420, 650], [425, 710], [470, 750], [540, 742],
  [620, 690], [760, 600], [880, 520], [960, 440], [990, 320], [992, 200], [1020, 150], [1080, 140], [1110, 175]];
const catmull = (p: [number, number][]) => {
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return d;
};
const HPATH = catmull(HP); const HLEN = getLength(HPATH);
const TURNS = [0.08, 0.42, 0.6, 0.9]; // fraction of length at the hairpins
export const Hairpin: React.FC = () => {
  const f = useCurrentFrame();
  const tr = trackAt(hairTrack as Track, f), t0 = (hairTrack as Track).pts[0];
  const dx = tr.x - t0[0], dy = tr.y - t0[1], s = tr.s / t0[2];
  const tt = (FILM_FROM + from("hairpin") + f) / 30;
  const dots: React.ReactNode[] = [];
  for (let i = 0; i < 120; i++) {
    const r = (k: string) => random(`hp${k}${i}`);
    const u = ((r("p") + tt * 0.11 * (0.8 + 0.4 * r("v"))) % 1);
    const dies = r("d") < 0.35 ? TURNS[0] : r("d") < 0.62 ? TURNS[1] : r("d") < 0.8 ? TURNS[2] : r("d") < 0.92 ? TURNS[3] : 2;
    if (u > dies + 0.03) continue;
    const fade = interpolate(u, [dies - 0.01, dies + 0.03], [1, 0], clamp);
    const p = getPointAtLength(HPATH, u * HLEN); const off = (r("o") - 0.5) * 16;
    const lead = r("l") < 0.05;
    dots.push(<circle key={i} cx={p.x + off} cy={p.y + off * 0.5} r={lead ? 9 : 6} fill={lead ? C.lime : "#F2FFFF"} opacity={fade} />);
  }
  return (
    <WorldGrade world="race" id="c29" top={<>
      <Bug shot="hairpin" />
      <Kicker text="НА КАЖДОМ ПОВОРОТЕ —" x={1850} y={800} start={at("hairpin", 143.6)} size={56} align="right" />
      <Kicker text="МЕНЬШЕ" x={1850} y={866} start={at("hairpin", 145.2)} size={120} align="right" color={C.lime} />
    </>}>
      <Footage src="b2_hairpin.mp4" scale={[1.0, 1.0]} vignette={0}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs><filter id="hpglow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
          <g transform={`translate(${960 + dx} ${540 + dy}) scale(${s}) translate(-960 -540)`}>
            <path d={HPATH} stroke="rgba(215,224,18,.35)" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray={HLEN} strokeDashoffset={HLEN * (1 - ramp(f, 0, 20, ease.inOut))} />
            <g filter="url(#hpglow)">{dots}</g>
            {TURNS.map((u, i) => { const p = getPointAtLength(HPATH, u * HLEN); const k = ramp(f, 10 + i * 8, 10, ease.back);
              return <g key={i} opacity={k}><circle cx={p.x} cy={p.y} r={30 * k} fill="none" stroke={C.lime} strokeWidth={4} strokeDasharray="8 6" /></g>; })}
          </g>
        </svg>
      </Footage>
    </WorldGrade>
  );
};

// 2.11 «Источники дают разные цифры.» — two stadium LED boards side by side; editor round 2: each rolls briefly and SETTLES on a
// readable value as narrated just before («сотни или меньше»): ИСТОЧНИК 1 · СОТНИ, ИСТОЧНИК 2 · ДЕСЯТКИ. No held blur.
const LedWord: React.FC<{ f: number; seed: string; word: string; settle: number }> = ({ f, seed, word, settle }) => {
  const rolling = f < settle;
  const k = interpolate(f, [settle, settle + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "relative", height: 150, display: "flex", gap: 10 }}>
      {rolling ? [0, 1, 2, 3, 4].map((i) => {
        // whole digits only, changing every 2 frames (no motion-blurred half digits)
        const d = Math.floor(random(`${seed}${i}_${Math.floor(f / 2)}`) * 10);
        return <div key={i} style={{ width: 96, height: 150, lineHeight: "150px", textAlign: "center", background: "#0b0705", borderRadius: 8, fontFamily: FONT.head, fontWeight: 800,
          fontSize: 130, color: "#FFB547", textShadow: "0 0 18px rgba(255,170,60,.9)" }}>{d}</div>;
      }) : (
        <div style={{ width: 660, height: 150, lineHeight: "150px", textAlign: "center", background: "#0b0705", borderRadius: 8, fontFamily: FONT.head, fontWeight: 900, fontSize: 100,
          color: "#FFB547", letterSpacing: 4, textShadow: `0 0 ${18 + 30 * (1 - k)}px rgba(255,170,60,.9)`, transform: `scale(${1.06 - 0.06 * k})` }}>{word}</div>
      )}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle, rgba(0,0,0,0) 45%, rgba(0,0,0,.55) 46%)", backgroundSize: "7px 7px", pointerEvents: "none" }} />
    </div>
  );
};
export const Sources: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 72], [1, 1.06]);
  return (
    <WorldGrade world="race" id="c211" top={<>
      <Kicker text="ИСТОЧНИКИ ДАЮТ" x={960 - 560} y={110} start={0} size={60} />
      <Kicker text="РАЗНЫЕ ЦИФРЫ" x={960 - 560} y={180} start={at("sources", 156.0)} size={96} color={C.lime} />
    </>}>
      <AbsoluteFill style={{ filter: "blur(16px) brightness(.4)", transform: "scale(1.1)" }}><Footage src="b2_finish.mp4" startFrom={120} vignette={0} /></AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${push})`, perspective: 2000 }}>
        {[0, 1].map((b) => (
          <div key={b} style={{ position: "absolute", left: b === 0 ? 150 : 1000, top: 380, width: 760, padding: "26px 40px 34px", transform: `rotateY(${b === 0 ? 12 : -12}deg)`,
            background: "linear-gradient(180deg,#1b1d20,#0d0e10)", border: "6px solid #2b2f34", borderRadius: 20, boxShadow: "0 50px 90px rgba(0,0,0,.7)" }}>
            <div style={{ fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "rgba(255,255,255,.8)", letterSpacing: 4, marginBottom: 18 }}>ИСТОЧНИК {b + 1}</div>
            <LedWord f={f} seed={`s${b}`} word={b === 0 ? "СОТНИ" : "ДЕСЯТКИ"} settle={b === 0 ? 10 : 18} />
          </div>
        ))}
      </AbsoluteFill>
    </WorldGrade>
  );
};

// 2.12 «Часть бегунов отдыхает:» — night on the route: a lit tent under the Milky Way, the race's rest stop.
export const Tent: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WorldGrade world="race" id="c212" amount={0.5} top={<>
      <Bug shot="tent" />
      <Kicker text="ЧАСТЬ БЕГУНОВ" x={70} y={160} start={2} size={60} />
      <Kicker text="ОТДЫХАЕТ" x={70} y={230} start={at("tent", 158.1)} size={110} color={C.lime} />
    </>}>
      <Footage src="b2_tent.mp4" scale={[1.1, 1.16]} pan={[[-40, -40], [-90, -60]]} vignette={0.3}>
        <TrackedLabel at={{ x: 1700, y: 985, s: 1 }} box={[300, 150]} name="ПРИЮТ" side="left" lead={[140, -200]} start={at("tent", 158.4)} size={60} />
      </Footage>
      <div style={{ display: "none" }}>{f}</div>
    </WorldGrade>
  );
};

// 2.18 «Но впереди финиш, и там его ждёт тот, кто сам не бежит.» — the real finish arch from the drone (tracked tag, rhyme with the
// cold open), slow push; on «тот, кто сам не бежит» a warm amber light wakes up inside the arch.
export const Finish: React.FC = () => {
  const f = useCurrentFrame();
  const p = trackAt(archTrack as Track, f);
  const glow = interpolate(f, [at("finish", 189.3), at("finish", 190.6)], [0, 1], { ...clamp, easing: ease.inOut });
  return (
    <WorldGrade world="race" id="c218" top={<>
      <Bug shot="finish" />
      <Kicker text="ВПЕРЕДИ —" x={70} y={800} start={at("finish", 186.9)} size={56} />
      <Kicker text="ФИНИШ" x={70} y={866} start={at("finish", 187.4)} size={120} color={C.lime} />
    </>}>
      <Footage src="b2_finish.mp4" scale={[1.0, 1.08]} pan={[[0, 0], [-60, 20]]} vignette={0}>
        <div style={{ position: "absolute", left: p.x - 260, top: p.y - 260, width: 520, height: 520, borderRadius: "50%", opacity: glow, mixBlendMode: "screen",
          background: `radial-gradient(circle, rgba(255,214,150,.95) 0%, rgba(255,181,71,.55) 25%, rgba(255,140,40,0) 70%)` }} />
        <TrackedLabel track={archTrack as Track} name="ФИНИШ" sub={glow > 0.05 ? "там ждёт тот, кто сам не бежит" : undefined} box={[220, 300]} side="left" lead={[140, 300]} start={at("finish", 187.4)} size={64} />
      </Footage>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 50% 50% at ${p.x / 19.2}% ${p.y / 10.8}%, rgba(255,181,71,${0.18 * glow}) 0%, rgba(0,0,0,0) 70%)`, mixBlendMode: "screen" }} />
    </WorldGrade>
  );
};
export const _m = MICRO;
