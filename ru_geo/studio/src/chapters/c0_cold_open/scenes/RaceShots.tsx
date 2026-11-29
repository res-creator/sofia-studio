import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { ForegroundMatte } from "../../../lib/ForegroundMatte";
import { WorldGrade } from "../../../lib/Grade";
import { Word3D } from "../../../lib/Word3D";
import { HudBug, HudProgress, HudStat } from "../../../lib/race/Hud";
import { TrackedLabel, type Track } from "../../../lib/race/TrackedLabel";
import { StatusCard } from "../../../lib/micro/LabHud";
import { C, FONT, ease } from "../../../lib/theme";
import archTrack from "../../../data/track_finish_arch.json";
import goshaTrack from "../../../data/track_gosha_runner.json";
import spectMan from "../../../data/ed2/spect_man.json";
import { SHOTS } from "../timeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
/** Race clock keeps running across every race shot (film time), the HUD bug is the race world's continuity thread. */
const Bug: React.FC<{ shot: string; start?: number; title?: string }> = ({ shot, start = -30, title = "ЗАБЕГ · ПРЯМОЙ ЭФИР" }) => (
  <HudBug title={title} start={start} clockFrom={from(shot) / 30} />
);

// 0.01 «Представьте забег,» — low tracking shot of feet on asphalt; HUD bug wipes in, clock starts at 00:00.
export const FeetStart: React.FC = () => (
  <WorldGrade world="race" id="a" top={<Bug shot="feetStart" start={10} />}>
    <Footage src="c0_feet.mp4" scale={[1.05, 1.16]} pan={[[30, 10], [-40, -10]]} vignette={0} />
  </WorldGrade>
);

// 0.02 «где на старте стоят миллионы» — the word stands INSIDE the start corral: near runners pass in front (depth matte).
export const CorralWord: React.FC = () => (
  <WorldGrade world="race" id="b" top={<Bug shot="corralWord" />}>
    <Footage src="c0_corral.mp4" scale={[1.0, 1.07]} pan={[[0, 0], [-20, 10]]} vignette={0}>
      <Word3D text="МИЛЛИОНЫ" x={1010} y={500} size={250} start={3} revealDur={14} depth={0.06} rotY={-8} rotX={6} extrudeDir={[0.5, 1]}
        shadow={{ dx: 30, dy: 60, blur: 18, opacity: 0.35, skewX: -20, scaleY: 0.4 }} />
      <ForegroundMatte dir="footage/c0_corral_fg" count={72} />
    </Footage>
  </WorldGrade>
);

// 0.03 «участников, а до финиша добираются всего несколько сотен.» — drone over the finish; the arch is tagged (global track).
export const FinishAerial: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WorldGrade world="race" id="c" top={<>
      <Bug shot="finishAerial" />
      <HudStat label="на старте" value="миллионы" x={64} y={640} size={78} start={2} />
      <HudStat label="до финиша" value="несколько сотен" x={64} y={840} size={78} start={72} accent={C.crimsonBright} />
    </>}>
      <Footage src="c0_finish_aerial.mp4" scale={[1.04, 1.1]} vignette={0}>
        <TrackedLabel track={archTrack as Track} name="ФИНИШ" box={[230, 260]} side="left" lead={[120, 330]} start={14} size={64} />
      </Footage>
    </WorldGrade>
  );
};

// 0.05 «Карты нет, подсказок нет,» — runners coming at us; the navigation panel fails line by line.
export const NoMap: React.FC = () => (
  <WorldGrade world="race" id="e" top={<>
    <Bug shot="noMap" />
    <StatusCard x={1190} y={250} w={600} title="НАВИГАЦИЯ" start={0} rows={[{ k: "КАРТА", v: "НЕТ", at: 3 }, { k: "ПОДСКАЗКИ", v: "НЕТ", at: 30 }]} accent={C.crimsonBright} />
  </>}>
    <Footage src="c0_road_low.mp4" scale={[1.03, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
  </WorldGrade>
);

// 0.06 «а путь в тысячи раз длиннее самого бегуна.» — start on one runner-length (unit bar), a lime ruler runs up the road to
// the arch while the camera pulls back 1.55 → 1.0; the multiplier rolls ×1 → ×10 → ×100 → ×1000.
export const RouteRuler: React.FC = () => {
  const f = useCurrentFrame();
  const a: [number, number] = [930, 1010], b: [number, number] = [984, 440];
  const g = interpolate(f, [12, 80], [0, 1], { ...clamp, easing: ease.inOut });
  const x = a[0] + (b[0] - a[0]) * g, y = a[1] + (b[1] - a[1]) * g;
  const mult = g < 0.25 ? "× 1" : g < 0.5 ? "× 10" : g < 0.8 ? "× 100" : "× 1 000";
  const unit = interpolate(f, [2, 10], [0, 1], { ...clamp, easing: ease.back });
  const lab = interpolate(f, [70, 82], [0, 1], { ...clamp, easing: ease.out });
  return (
    <WorldGrade world="race" id="f" top={<>
      <Bug shot="routeRuler" />
      <div style={{ position: "absolute", right: 70, bottom: 90, textAlign: "right", fontFamily: FONT.head, filter: "drop-shadow(0 8px 20px rgba(0,0,0,.6))" }}>
        <div style={{ fontWeight: 800, fontSize: 38, color: "rgba(255,255,255,.8)", letterSpacing: 2 }}>ДЛИНА ПУТИ</div>
        <div style={{ fontWeight: 900, fontSize: 150, lineHeight: 1, color: C.lime, WebkitTextStroke: `8px ${C.limeOutline}`, paintOrder: "stroke fill" }}>{mult}</div>
        <div style={{ fontWeight: 800, fontSize: 40, color: "#fff", opacity: lab }}>длины самого бегуна</div>
      </div>
    </>}>
      <Footage src="c0_dresden.mp4" scale={[1.55, 1.0]} pan={[[10, -285], [0, 0]]} vignette={0} easing={ease.inOut}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible", filter: "drop-shadow(0 3px 5px rgba(0,0,0,.6))" }}>
          {/* unit = one runner */}
          <g opacity={unit} transform={`translate(${a[0] - 40} ${a[1]}) scale(${unit})`}>
            <path d="M0 0V-62M-10 0H10M-10 -62H10" stroke={C.lime} strokeWidth={6} />
          </g>
          <path d={`M${a[0]} ${a[1]}L${x} ${y}`} stroke={C.lime} strokeWidth={14} strokeLinecap="round" opacity={0.25} />
          <path d={`M${a[0]} ${a[1]}L${x} ${y}`} stroke={C.lime} strokeWidth={6} strokeLinecap="round" />
          {[0.25, 0.5, 0.8].map((t, i) => {
            if (t > g) return null;
            const px = a[0] + (b[0] - a[0]) * t, py = a[1] + (b[1] - a[1]) * t;
            return <path key={i} d={`M${px - 30} ${py}H${px + 30}`} stroke={C.lime} strokeWidth={6} />;
          })}
          <circle cx={x} cy={y} r={11} fill="#fff" stroke={C.lime} strokeWidth={5} opacity={g > 0.02 ? 1 : 0} />
        </svg>
        <div style={{ position: "absolute", left: a[0] - 70, top: a[1] - 40, transform: "translate(-100%,-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 38, color: "#fff",
          opacity: unit * interpolate(f, [40, 55], [1, 0], clamp), textShadow: "0 3px 10px rgba(0,0,0,.8)", whiteSpace: "nowrap" }}>1 бегун</div>
      </Footage>
    </WorldGrade>
  );
};

// 0.08 «Знакомьтесь, Гоша.» — a real runner, tracked with OpenCV (tools/track.py); the crowd dims around him.
export const GoshaRunner: React.FC = () => (
  <WorldGrade world="race" id="h" top={<Bug shot="goshaRunner" />}>
    <Footage src="c0_gosha_runner.mp4" scale={[1.0, 1.0]} vignette={0}>
      <TrackedLabel track={goshaTrack as Track} name="ГОША" chip="№ 1" box={[118, 156]} side="right" lead={[150, -40]} start={4} size={76} dimOthers={1} />
    </Footage>
  </WorldGrade>
);

// 0.13 «почему вы вообще слушаете эти слова.» — the listener (you), plain and real; slow push.
// editor round 2: the generic «woman with headphones» stock is replaced by the race world — a spectator at the roadside
// (the viewer): plate ВЫ · «смотрите забег» tracked on him (hand-keyed from the clip).
export const Listener: React.FC = () => (
  <WorldGrade world="race" id="m" amount={0.6} top={<>
    <Bug shot="listener" />
    <TrackedLabel track={spectMan as Track} name="ВЫ" chip="?" sub="почему вы это слушаете" box={[300, 420]} side="right" lead={[110, -20]} start={4} size={84} />
  </>}>
    <Footage src="c0_spect.mp4" scale={[1.0, 1.0]} vignette={0.1} />
  </WorldGrade>
);

// 0.14 «А по дороге вы узнаете цифру, о которой почти никто не говорит:» — the race strip: ВЫ at the start, «?» half-way, ЧИСЛО at the end.
export const RoadAhead: React.FC = () => {
  const f = useCurrentFrame();
  const pos = interpolate(f, [0, 135], [0.04, 0.16], clamp);
  return (
    <WorldGrade world="race" id="n" top={<>
      <Bug shot="roadAhead" />
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(5,8,12,.75) 0%, rgba(5,8,12,0) 38%)" }} />
      <HudProgress x={200} y={850} w={1520} pos={pos} start={2} runner="ВЫ" to="ФИНИШ"
        waypoints={[{ at: 1, label: "ЧИСЛО", start: 10, color: "#fff" }, { at: 0.5, label: "ЦИФРА ?", start: 38 }]} />
    </>}>
      <Footage src="c0_road.mp4" scale={[1.02, 1.08]} pan={[[0, 0], [-10, -10]]} vignette={0} />
    </WorldGrade>
  );
};
