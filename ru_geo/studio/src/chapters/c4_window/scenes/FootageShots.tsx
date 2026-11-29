import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { WorldGrade } from "../../../lib/Grade";
import { HudBug } from "../../../lib/race/Hud";
import { TrackedLabel, trackAt, type Track } from "../../../lib/race/TrackedLabel";
import { C, FONT, ease } from "../../../lib/theme";
import { CardRack } from "../../../lib/b2/CardRack";
import { SceneWord } from "../../../lib/b2/hud";
import leaderTrack from "../../../data/b2_track_leader.json";
import { SHOTS, FILM_FROM } from "../timeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const from = (name: string) => SHOTS.find((s) => s.name === name)!.from;
const Bug: React.FC<{ shot: string }> = ({ shot }) => <HudBug title="ЗАБЕГ · ПРЯМОЙ ЭФИР" start={-30} clockFrom={(FILM_FROM + from(shot)) / 30} />;

// 4.01 card «4 ОКНО» → rack focus into the race: the leader, far ahead of the pack, is tagged «САМЫЙ БЫСТРЫЙ»…
// and on «не самый быстрый» the tag turns crimson: «приз — не ему».
export const Leader: React.FC = () => {
  const f = useCurrentFrame();
  const flip = f >= 60;
  const tr = leaderTrack as Track;
  const p = trackAt(tr, f);
  return (
    <CardRack number="4" title="Окно" hold={30} out={14}>
      <WorldGrade world="race" id="c4a" top={<>
        <Bug shot="leader" />
        {p.x > 60 && <TrackedLabel track={tr} box={[130, 250]} name={flip ? "НЕ ЕМУ" : "САМЫЙ БЫСТРЫЙ"} chip={flip ? "✕" : "1"} sub={flip ? "приз получает не самый быстрый" : undefined}
          side="right" lead={[200, 640 - (p.y - 125 * p.s)]} start={flip ? 60 : 40} size={66} color={flip ? C.crimsonBright : C.lime} />}
      </>}>
        <Footage src="b2_leader.mp4" scale={[1.02, 1.08]} vignette={0} />
      </WorldGrade>
    </CardRack>
  );
};

// 4.04 «а бегуны в удачных условиях ждут в трубе до пяти дней.» — a real waiting hall (silhouettes against a big window):
// the race world's word for the tube. Day counter flips 1 → 5.
export const Waiting: React.FC = () => {
  const f = useCurrentFrame();
  const d = Math.min(5, 1 + Math.floor(interpolate(f, [20, 92], [0, 4.999], clamp)));
  const flip = (f - 20) % 18;
  return (
    <WorldGrade world="race" amount={0.7} id="c4d" top={<>
      <SceneWord text="ЗАЛ ОЖИДАНИЯ" x={110} y={170} size={92} start={4} sub="бегуны ждут в трубе" />
      <div style={{ position: "absolute", right: 120, top: 120, display: "flex", alignItems: "flex-end", gap: 18, fontFamily: FONT.head, filter: "drop-shadow(0 12px 26px rgba(0,0,0,.6))",
        opacity: interpolate(f, [10, 20], [0, 1], clamp) }}>
        <div style={{ fontWeight: 900, fontSize: 52, color: "#fff", marginBottom: 26 }}>до</div>
        <div style={{ width: 170, height: 210, background: "linear-gradient(180deg,#2c3036 0 49%,#111316 50%,#24272c 51%)", borderRadius: 14, display: "flex", alignItems: "center",
          justifyContent: "center", fontWeight: 900, fontSize: 170, color: d === 5 ? C.lime : "#F4F1E8", transform: `rotateX(${f >= 20 && flip < 4 && d < 5 ? (4 - flip) * 12 : 0}deg)` }}>{d}</div>
        <div style={{ fontWeight: 900, fontSize: 64, color: "#fff", marginBottom: 20 }}>дней</div>
      </div>
    </>}>
      <Footage src="b2_waiting.mp4" scale={[1.03, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0.2} />
    </WorldGrade>
  );
};

// 4.13 «даже в лучшие дни это меньше, чем в игре „орёл или решка“.» — a real coin spins on a table; two bars in the scene:
// coin toss vs the best day.
export const Coin: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [30, 54], [0, 1], { ...clamp, easing: ease.out });
  const b = interpolate(f, [54, 78], [0, 1], { ...clamp, easing: ease.out });
  const Bar: React.FC<{ label: string; frac: number; k: number; color: string; y: number; val: string }> = ({ label, frac, k, color, y, val }) => (
    <div style={{ position: "absolute", left: 110, top: y, width: 900, opacity: Math.min(1, k * 2), fontFamily: FONT.head }}>
      <div style={{ fontWeight: 800, fontSize: 40, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,.8)", marginBottom: 10 }}>{label}</div>
      <div style={{ position: "relative", height: 54, background: "rgba(255,255,255,.18)", borderRadius: 6, backdropFilter: "blur(6px)" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${frac * 100 * k}%`, background: color, borderRadius: 6 }} />
        <div style={{ position: "absolute", left: `${frac * 100 * k}%`, top: -8, marginLeft: 14, fontWeight: 900, fontSize: 60, color: "#fff", lineHeight: 1, textShadow: "0 3px 12px rgba(0,0,0,.8)" }}>{val}</div>
      </div>
    </div>
  );
  return (
    <WorldGrade world="warm" id="c4m" top={<>
      <Bar label="орёл или решка" frac={0.5} k={a} color="#ffffff" y={110} val="" />
      <Bar label="лучший день цикла" frac={1 / 3} k={b} color={C.lime} y={270} val="до 1/3" />
    </>}>
      <Footage src="b2_coin.mp4" scale={[1.05, 1.12]} pan={[[0, 30], [0, -10]]} vignette={0.25} />
    </WorldGrade>
  );
};

// 4.16 «Поэтому парам, которые стараются, часто нужно несколько месяцев, и это обычное дело.» — real couple at sunset (warm,
// backs, respectful); a row of small month dials lights up one by one in the sky.
export const Couple: React.FC = () => {
  const f = useCurrentFrame();
  const N = 6;
  return (
    <WorldGrade world="warm" id="c4p" top={<>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 4px 10px rgba(0,0,0,.4))" }}>
        {Array.from({ length: N }, (_, i) => {
          const k = interpolate(f, [40 + i * 16, 52 + i * 16], [0, 1], { ...clamp, easing: ease.back });
          const cx = 535 + i * 170, cy = 120, r = 52;
          const w0 = ((8 + i * 1.3) % 28) / 28, w1 = w0 + 6 / 28; // the window sits a little differently every month
          const A = (u: number) => [cx + Math.sin(u * 6.283) * r, cy - Math.cos(u * 6.283) * r];
          const [x0, y0] = A(w0), [x1, y1] = A(w1);
          return (
            <g key={i} opacity={k} transform={`translate(${cx} ${cy}) scale(${0.6 + 0.4 * k}) translate(${-cx} ${-cy})`}>
              <circle cx={cx} cy={cy} r={r} fill="rgba(20,12,6,.35)" stroke="rgba(255,240,220,.85)" strokeWidth={4} />
              <path d={`M${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`} fill="none" stroke={C.lime} strokeWidth={10} strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
      <SceneWord text="НЕСКОЛЬКО МЕСЯЦЕВ" x={960} y={420} size={92} start={52} align="center" />
      <SceneWord text={<>и это <span style={{ color: C.lime }}>обычное дело</span></>} x={960} y={540} size={72} start={132} align="center" />
    </>}>
      <Footage src="b2_couple.mp4" scale={[1.02, 1.09]} pan={[[0, 0], [0, -20]]} vignette={0.2} />
    </WorldGrade>
  );
};
