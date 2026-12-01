import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PnBg, PnGrade } from "../../../lib/pn/Grade";
import { NightMap, MapFrame, mapXY } from "../../../lib/pn/NightMap";
import { IconChip } from "../../../lib/pn/Icons";
import { DotGrid } from "../../../lib/pn/DotGrid";
import { BigNumber, Caption, Kicker, OutlineText, Tag } from "../../../lib/pn/Type";
import { EarthScene } from "../../../lib/bt/Earth";
import { FONT } from "../../../lib/theme";
import { MOMENT, PN, clamp, ease, kf } from "../../../lib/pn/theme";

const MW = 2160; // map width inside MapFrame (height 1080 fills the frame)
/** A chip pinned to a map point (moves with MapFrame's zoom). */
const At: React.FC<{ lat: number; lon: number; children: React.ReactNode }> = ({ lat, lon, children }) => {
  const p = mapXY(lat, lon, MW);
  return <div style={{ position: "absolute", left: p.x, top: p.y }}>{children}</div>;
};

// 0.03 «Почти столько живёт во всей Эстонии.» — our map zoomed to the Baltic (day side at 12:00 МСК), Estonia pinned from frame 0;
// 1,36 млн lands on «Эстонии» (12.64 s → local 61); the sky number stays as a small tag for the comparison.
export const Estonia: React.FC = () => (
  <PnGrade look="map" id="g03" top={<>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(4,8,16,.0) 35%, rgba(4,8,16,.78) 70%)" }} />
    <Tag text="≈ 1,3 МЛН В ВОЗДУХЕ" x={1780} y={250} at={-6} size={46} dot={PN.sky} anchor="right" />
    <BigNumber n="1,36 млн" x={1780} y={380} at={58} size={190} anchor="right" label="живёт во всей Эстонии (Статистика Эстонии, 1.01.2026)" labelSize={40} labelWidth={720} />
  </>}>
    <MapFrame focus={[34, 58.8]} zoom={[2.3, 2.5]} drift={[0, 0]} dur={100}>
      <NightMap id="m03" w={MW} line={0.6} pins={[{ lat: 58.8, lon: 25.5, label: "ЭСТОНИЯ", color: PN.sky, at: -4, side: "left", size: 0.55 }]} />
    </MapFrame>
  </PnGrade>
);

// 0.05 THE ONE 3D SHOT OF THE FILM (4.0 s, lib/bt/Earth via ThreeCanvas; verified it renders headless, not black): Earth at 09:00 UTC on
// 9 Dec (real day/night line, city lights on the night side over the Americas). The camera drifts west and STOPS on «замирают» (22.28 → 71).
// 8,3 млрд on «восемь» (19.98 → 2).
export const Earth: React.FC = () => {
  const f = useCurrentFrame();
  const lon = kf(f, [[0, -4], [71, -22]], ease.out);
  return (
    <PnGrade look="map" id="g05" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(1,3,8,.82) 0%, rgba(1,3,8,.5) 30%, rgba(0,0,0,0) 50%)" }} />
      <BigNumber n="8,3 млрд" x={140} y={330} at={0} size={180} label="население Земли, оценка ООН на 2026 (WPP 2024)" labelSize={40} labelWidth={640} />
      <Tag text="ЗАМИРАЮТ ТАМ, ГДЕ БЫЛИ" x={140} y={720} at={68} size={50} dot={PN.care} />
    </>}>
      <AbsoluteFill style={{ background: "#01040A" }} />
      <AbsoluteFill style={{ transform: "translateX(250px)" }}>
        <EarthScene utc={MOMENT.utc} decl={MOMENT.decl} cam={{ lat: 22, lon, dist: 4.3 }} nightBoost={2.6} dayGain={1.25} />
      </AbsoluteFill>
    </PnGrade>
  );
};

// 0.06 «Мы прикинули, где сейчас они все: кто спит, кто летит, кто за партой.» — the night map at 12:00 МСК (night over the Americas),
// three chips pinned on the words: moon over North America on «спит» (27.02 → 94), plane over the Atlantic on «летит» (27.84 → 118),
// desk over India on «за партой» (28.72 → 145).
export const Who: React.FC = () => (
  <PnGrade look="map" id="g06" top={<>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(2,4,10,.7) 0%, rgba(2,4,10,0) 22%)" }} />
    <Tag text={MOMENT.label} x={140} y={110} at={-8} size={46} dot={PN.care} />
  </>}>
    <MapFrame focus={[-10, 18]} zoom={[1.0, 1.05]} drift={[0, -10]} dur={177}>
      <NightMap id="m06" w={MW}>
        <At lat={38} lon={-98}><IconChip name="moon" label="СПИТ" x={0} y={0} at={90} size={110} color={PN.sleep} /></At>
        <At lat={42} lon={-36}><IconChip name="plane" label="ЛЕТИТ" x={0} y={0} at={115} size={110} color={PN.sky} /></At>
        <At lat={22} lon={79}><IconChip name="desk" label="ЗА ПАРТОЙ" x={0} y={0} at={142} size={110} color={PN.work} /></At>
      </NightMap>
    </MapFrame>
  </PnGrade>
);

// 0.08 «А сколько на самом деле? И почему почти все спящие собрались в одной части света?» — first 100 people-dots with a third lit
// SLEEP indigo and «?» (frames 0–56), then the night map: the night side glows on «спящие» (36.34 → 94) and a big «?» lands on the
// Americas on «одной» (37.58 → 131) with the tag «В ОДНОЙ ЧАСТИ СВЕТА?».
export const Where: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [52, 62], [1, 0], clamp);
  const q = interpolate(f, [128, 138], [0, 1], { ...clamp, easing: ease.back });
  const glow = interpolate(f, [92, 110], [0, 1], clamp);
  const am = mapXY(15, -80, MW);
  return (
    <PnGrade look="map" id="g08">
      <MapFrame focus={[-30, 12]} zoom={[1.06, 1.12]} drift={[0, 0]} dur={171}>
        <NightMap id="m08" w={MW} nightTint={PN.sleep} line={1}>
          <div style={{ position: "absolute", left: am.x, top: am.y, width: 520, height: 900, transform: "translate(-50%,-50%)", borderRadius: "50%",
            background: `radial-gradient(ellipse, ${PN.sleep}55 0%, rgba(0,0,0,0) 65%)`, opacity: glow }} />
          <div style={{ position: "absolute", left: am.x, top: am.y, transform: `translate(-50%,-50%) scale(${0.5 + 0.5 * q})`, opacity: q,
            fontFamily: FONT.head, fontWeight: 900, fontSize: 330, color: PN.sleep, textShadow: "0 0 50px rgba(124,140,255,.7), 0 10px 30px rgba(0,0,0,.8)" }}>?</div>
        </NightMap>
      </MapFrame>
      <Tag text="В ОДНОЙ ЧАСТИ СВЕТА?" x={1780} y={880} at={130} size={56} dot={PN.sleep} anchor="right" />
      <AbsoluteFill style={{ opacity: a }}>
        <PnBg />
        <Kicker text="СКОЛЬКО СПИТ НА САМОМ ДЕЛЕ?" x={960} y={150} at={2} size={64} anchor="center" />
        <DotGrid x={180} y={330} at={-30} n={100} cols={20} cell={68} lit={Array.from({ length: 33 }, (_, i) => Math.floor(i * 3.03))} litAt={-30} litStagger={0} litColor={PN.sleep} ring={false} />
        <div style={{ position: "absolute", left: 1700, top: 500, transform: "translate(-50%,-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 300, color: PN.sleep,
          opacity: interpolate(f, [24, 32], [0, 1], clamp) }}>?</div>
        <Tag text="1 ИЗ 3?" x={180} y={760} at={6} size={52} dot={PN.sleep} />
      </AbsoluteFill>
    </PnGrade>
  );
};

// 0.10 «А в конце вы узнаете, кого на Земле больше прямо сейчас: тех, кому сто лет и больше, или тех, кому меньше одного дня.» —
// two chips (pop on «кого», 45.08 → 70/78) over two empty dashed counters «?» that glow on «сто лет» (48.08 → 162) and «меньше одного дня» (50.34 → 230).
// Kicker «В КОНЦЕ ВЫПУСКА» and the two empty dashed counters «?» are on screen from frame 0; the question on «кого» (45.08 → 74).
export const Ages: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 275], [1, 1.05], clamp);
  const qa = (at: number) => interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: ease.back });
  const Q: React.FC<{ x: number; at: number; c: string; hot: number }> = ({ x, at, c, hot }) => {
    const h = interpolate(f, [hot, hot + 6, hot + 20], [0, 1, 0.35], clamp);
    return <div style={{ position: "absolute", left: x, top: 820, transform: `translate(-50%,-50%) scale(${(0.6 + 0.4 * qa(at)) * (1 + 0.12 * h)})`, opacity: qa(at), padding: "6px 60px",
      borderRadius: 24, border: `3px dashed ${c}`, fontFamily: FONT.head, fontWeight: 900, fontSize: 120, color: c, boxShadow: `0 0 ${50 * h}px ${c}` }}>?</div>;
  };
  return (
    <PnGrade look="map" id="g10">
      <PnBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Kicker text="В КОНЦЕ ВЫПУСКА" x={960} y={110} at={-4} size={50} color={PN.life} anchor="center" />
        <Caption text="КОГО НА ЗЕМЛЕ БОЛЬШЕ?" x={960} y={170} at={72} size={96} width={1700} anchor="center" hl="БОЛЬШЕ?" hlColor={PN.life} />
        <IconChip name="cake" label="100 ЛЕТ И БОЛЬШЕ" x={560} y={520} at={70} size={170} color={PN.life} />
        <IconChip name="baby" label="МЕНЬШЕ 1 ДНЯ" x={1360} y={520} at={78} size={170} color={PN.life} />
        <div style={{ position: "absolute", left: 960, top: 500, transform: "translate(-50%,-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 80, color: "#fff",
          opacity: interpolate(f, [84, 92], [0, 1], clamp) }}>ИЛИ</div>
        <Q x={560} at={-6} c={PN.life} hot={162} /><Q x={1360} at={-2} c={PN.life} hot={230} />
      </AbsoluteFill>
    </PnGrade>
  );
};

// 0.11 (no voice, 2.1 s) title over the night map + the stopped clock → П2 flash into the card «1 КТО СПИТ».
export const Title: React.FC = () => (
  <PnGrade look="map" id="g11" top={<>
    <AbsoluteFill style={{ background: "rgba(3,6,12,.6)" }} />
    <OutlineText text="МЫ ОСТАНОВИЛИ ВРЕМЯ." size={96} x={960} y={360} width={1760} start={-8} dur={8} stroke={5} glow={1} />
    <OutlineText text="ГДЕ СЕЙЧАС ВСЕ" size={96} x={960} y={500} width={1760} start={-4} dur={8} stroke={5} glow={1} />
    <OutlineText text="8 МИЛЛИАРДОВ ЛЮДЕЙ?" size={96} x={960} y={640} width={1760} start={0} dur={8} stroke={5} glow={1} color={PN.sky} />
  </>}>
    <MapFrame focus={[0, 15]} zoom={[1.02, 1.06]} drift={[0, 0]} dur={64}>
      <NightMap id="m11" w={MW} />
    </MapFrame>
  </PnGrade>
);
