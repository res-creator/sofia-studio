import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { ChapterCardV2 } from "../../../lib/ChapterCardV2";
import { WsGrade } from "../../../lib/ws/Grade";
import { BigNumber, Leader, Tag } from "../../../lib/ws/Type";
import { SplitFrame, SunDisc, Timetable } from "../../../lib/ws/Objects";
import { MapClock } from "../../../lib/ws/CityMap";
import { Diorama, VARYA_SIDE, routePoint } from "../../../lib/ws/Diorama";
import { DioramaB } from "../../../lib/ws/b/DioramaB";
import { CityMapB, DayBar } from "../../../lib/ws/b/Blocks";
import { NavyBg, Specks, lerp } from "../../../lib/ws/b/Shared";
import { project } from "../../../lib/three/CameraRig";
import type { Cam } from "../../../lib/three/CameraRig";
import { C, FONT, clamp, ease } from "../../../lib/ws/theme";

const fadeOut = (f: number, a: number, d = 6) => interpolate(f, [a, a + d], [1, 0], clamp);
const SPB = { sr: 9.993, ss: 15.887 };
const X = (t: number) => 140 + ((t - 6) / 14) * 1640; // DayBar defaults

const Card: React.FC = () => (
  <ChapterCardV2 number="7" title="Светлое утро или светлый вечер" bg={<Footage src="ws/c7_rink_evening.mp4" scale={[1.1, 1.12]} vignette={0} />} />
);

// 7.02 «Вернёмся к Варе. При нынешних часах она идёт в школу в темноте,» — SP1 again: side tracking shot along the 23 lit lamps.
const VaryaDark: React.FC = () => {
  const f = useCurrentFrame();
  const t = 30 + f / 30, s = 52 + f / 30 * 1.25;
  const p = f / 127;
  const cam: Cam = { pos: routePoint(s + lerp(7.0, 5.6, p), lerp(-3.4, -2.4, p), lerp(2.1, 1.8, p)), target: routePoint(s + 0.4, VARYA_SIDE + 0.6, lerp(1.3, 1.15, p)), fov: 36 };
  const head = project(routePoint(s, VARYA_SIDE, 1.8), cam);
  return (
    <WsGrade look="night" id="g702" top={<>
      <Leader x1={head.x} y1={head.y - 10} x2={head.x - 170} y2={head.y - 150} at={36} />
      <Tag text="СЕЙЧАС" sub="в школу — в темноте" x={head.x - 170} y={head.y - 150} at={40} size={50} dot={C.lime} anchor="right" />
    </>}>
      <Diorama s={s} t={t} cam={cam} />
    </WsGrade>
  );
};

// 7.03 «но после уроков успевает на каток засветло.» — a real outdoor rink in daylight.
const RinkDay: React.FC = () => (
  <WsGrade look="sun" id="g703" top={<Tag text="ПОСЛЕ УРОКОВ — КАТОК ЗАСВЕТЛО" x={110} y={150} at={60} size={50} dot="#FFC46B" />}>
    <Footage src="ws/c7_rink_day.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </WsGrade>
);

// 7.04 «С лишним часом она идёт в темноте, два урока за окном ночь, третий в сумерках.» — real dark window with the city at night;
// the timetable slides in: 1–2 урок НОЧЬ, 3 урок СУМЕРКИ.
const WindowNight: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WsGrade look="night" id="g704" top={<>
      <BigNumber n="+1 ч" x={110} y={110} at={4} size={150} />
      <Timetable x={850} y={190} at={72} rows={["1 УРОК — НОЧЬ", "2 УРОК — НОЧЬ", "3 УРОК — СУМЕРКИ"]} w={980} active={f > 136 ? 2 : -1} />
    </>}>
      <Footage src="ws/c7_window_night.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </WsGrade>
  );
};

// 7.05 «Зато светлым становится вечер.» — a bright rink full of people in the afternoon.
const RinkEvening: React.FC = () => (
  <WsGrade look="sun" id="g705" top={<Tag text="ЗАТО СВЕТЛЫЙ ВЕЧЕР" x={110} y={150} at={6} size={56} dot="#FFC46B" />}>
    <Footage src="ws/c7_rink_bright.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </WsGrade>
);

// 7.06 «Совсем без темноты не выйдет.» — real low winter sun over an icy river: the whole short day in one image.
const ShortDay: React.FC = () => (
  <WsGrade look="sun" id="g706"><Footage src="ws/c7_short_day.mp4" scale={[1.04, 1.1]} vignette={0} /></WsGrade>
);

// 7.07 «В самый короткий день в Петербурге светло меньше шести часов, и никакие стрелки этого не изменят.» — SP12: the daylight bar;
// «< 6 ч»; the bar is nudged back and forth: it moves, but never gets longer.
const DayBar6: React.FC = () => {
  const f = useCurrentFrame();
  const wig = f > 128 && f < 178 ? Math.sin(((f - 128) / 50) * Math.PI * 2) * 0.45 * Math.sin(((f - 128) / 50) * Math.PI) : 0;
  const times = Math.min(interpolate(f, [10, 18], [0, 1], clamp), fadeOut(f, 122, 6));
  return (
    <WsGrade look="data" id="g707" top={<>
      <Tag text="ПЕТЕРБУРГ, 21 ДЕКАБРЯ" x={110} y={150} at={4} size={46} dot={C.lime} />
      <BigNumber n="< 6 ч" label="светового дня — и никакие стрелки этого не изменят" x={110} y={760} at={80} size={170} labelSize={44} labelWidth={1400} />
    </>}>
      <NavyBg /><Specks o={0.35} />
      <DayBar sr={SPB.sr} ss={SPB.ss} shift={wig} y={480} open={interpolate(f, [0, 14], [0.2, 1], { ...clamp, easing: ease.out })} showTimes={times} />
    </WsGrade>
  );
};

// 7.08 «Вопрос только в том, кому отдать эти шесть часов: Варе по дороге в школу или Варе на катке.» — the same bar slides toward
// the school walk, then toward the rink; the sun above it leans with it.
const GiveWho: React.FC = () => {
  const f = useCurrentFrame();
  const shift = f < 140 ? interpolate(f, [100, 124], [0, -1], { ...clamp, easing: ease.inOut }) : interpolate(f, [156, 184], [-1, 1], { ...clamp, easing: ease.inOut });
  const mid = X((SPB.sr + SPB.ss) / 2 + shift);
  return (
    <WsGrade look="data" id="g708" top={<>
      <SunDisc x={mid} y={300} r={44} />
      <Tag text="< 6 ч" x={mid} y={392} at={0} size={44} anchor="center" dot="" />
    </>}>
      <NavyBg /><Specks o={0.35} />
      <DayBar sr={SPB.sr} ss={SPB.ss} shift={shift} y={520} showTimes={0} markers={[
        { at: 7.9, to: 8.6, label: "ВАРЕ ПО ДОРОГЕ В ШКОЛУ", color: C.tealBright, o: interpolate(f, [96, 106], [0, 1], clamp) },
        { at: 15.2, to: 17.6, label: "ВАРЕ НА КАТКЕ", color: "#FFC46B", o: interpolate(f, [150, 160], [0, 1], clamp) },
      ]} />
    </WsGrade>
  );
};

// 7.09 «А теперь обещанное число.» — a real city street before dawn.
const DarkStreet: React.FC = () => (
  <WsGrade look="night" id="g709" top={<Tag text="ОБЕЩАННОЕ ЧИСЛО" x={110} y={150} at={22} size={56} dot={C.lime} />}>
    <Footage src="ws/c7_dark_street.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </WsGrade>
);

// 7.10 «Если во всей России перевести часы на час вперёд, рассвет после десяти утра в самые короткие дни встречали бы почти тридцать
// миллионов человек.» — SP11 map at 10:00 on every wall clock; «+1 ч» makes a third of the dots go dark, they pulse; ≈ 30 млн.
const Map30: React.FC = () => {
  const f = useCurrentFrame();
  const shift = interpolate(f, [44, 70], [0, 1], { ...clamp, easing: ease.inOut });
  const p = f / 270;
  return (
    <WsGrade look="data" id="g710" top={<>
      <MapClock clock={10} x={90} y={70} label="на всех часах" />
      <Tag text="ВСЕ ЧАСЫ +1 Ч" sub="во всех регионах" x={1830} y={130} at={40} size={46} anchor="right" dot="" />
      <BigNumber n="≈ 30 млн" label="встречали бы рассвет после 10:00 (наш расчёт, все часы +1 ч)" x={110} y={760} at={212} size={190} labelSize={42} labelWidth={1500} />
    </>}>
      <CityMapB clock={10} shift={shift} cam={[1.1 + 0.08 * p, 980 - 40 * p, 590]} highlight={f > 74 ? (c) => c.sr !== null && c.sr + 1 >= 10 : undefined} />
    </WsGrade>
  );
};

// 7.11 «И это только большие города, а сейчас таких около миллиона.» — the same map flips back to today's clocks: only a handful pulse.
const NowMillion: React.FC = () => {
  const f = useCurrentFrame();
  const shift = interpolate(f, [60, 80], [1, 0], { ...clamp, easing: ease.inOut });
  return (
    <WsGrade look="data" id="g711" top={<>
      <MapClock clock={10} x={90} y={70} label="на всех часах" />
      <Tag text="ТОЛЬКО БОЛЬШИЕ ГОРОДА" x={1830} y={130} at={10} size={46} anchor="right" dot="" />
      <Tag text="СЕЙЧАС ТАКИХ — ОКОЛО МИЛЛИОНА" x={110} y={940} at={70} size={52} dot={C.tealBright} />
    </>}>
      <CityMapB clock={10} shift={shift} cam={[1.18, 940, 590]} highlight={(c) => c.sr !== null && c.sr + Math.round(shift) >= 10} />
    </WsGrade>
  );
};

// 7.12 «Тридцать миллионов человек вставали бы раньше солнца. Каждое утро в самые тёмные недели.» — real dark-morning commute crowd.
const Commute: React.FC = () => (
  <WsGrade look="night" id="g712" top={<BigNumber n="≈ 30 млн" label="вставали бы раньше солнца" x={110} y={720} at={6} size={170} labelSize={44} labelWidth={1200} />}>
    <Footage src="ws/c7_commute.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} filter="brightness(0.8)" />
  </WsGrade>
);

// 7.13 «Правильного ответа, кажется, нет. Есть только то, чьё время вам дороже.» — the low sun over fog; no text.
const FogSun: React.FC = () => (
  <WsGrade look="sun" id="g713"><Footage src="ws/c7_fog_sun.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [0, -20]]} vignette={0} /></WsGrade>
);

// 7.14 «Варя выходит из школы. Фонари ещё не горят, и она их не считает.» — SP1 closes the loop: the same street in low warm
// afternoon sun, the 23 lamps OFF, no counter; slow crane up behind her.
const VaryaOut: React.FC = () => {
  const f = useCurrentFrame();
  const t = 60 + f / 30, s = 18 + f / 30 * 1.2;
  const p = interpolate(f, [0, 129], [0, 1], { ...clamp, easing: ease.inOut });
  const cam: Cam = { pos: routePoint(s - lerp(3.2, 5.5, p), VARYA_SIDE - lerp(1.6, 2.4, p), lerp(1.6, 3.4, p)), target: routePoint(s + 5, VARYA_SIDE - 0.2, 1.25), fov: 40 };
    return (
    <WsGrade look="sun" amount={0.6} id="g714" top={<>
      <Tag text="ФОНАРИ ЕЩЁ НЕ ГОРЯТ" x={110} y={150} at={52} size={50} dot="" />
    </>}>
      <DioramaB s={s} t={t} cam={cam} warm={1} lampsOn={0} snow={false} fog={0.01} exposure={1.0} />
    </WsGrade>
  );
};

/** SP13 split, shared by the question and the end card (footage keeps running across the cut). */
const SplitWorld: React.FC<{ offset: number; lean: number; open: number; end?: boolean }> = ({ offset, lean, open, end = false }) => (
  <SplitFrame split={0.5} lean={lean} open={open}
    left={<AbsoluteFill style={{ clipPath: `inset(0 ${(1 - open) * 50}% 0 ${(1 - open) * 50}%)` }}><Footage src="ws/c7_split_morning.mp4" startFrom={offset} scale={end ? [1.2, 1.215] : [1.16, 1.2]} pan={end ? [[70, 0], [64, 0]] : [[90, 0], [70, 0]]} vignette={0} /></AbsoluteFill>}
    right={<AbsoluteFill style={{ clipPath: `inset(0 ${(1 - open) * 50}% 0 ${(1 - open) * 50}%)` }}><Footage src="ws/c7_split_evening.mp4" startFrom={offset} scale={end ? [1.2, 1.215] : [1.16, 1.2]} pan={end ? [[-80, 0], [-86, 0]] : [[-60, 0], [-80, 0]]} vignette={0} /></AbsoluteFill>} />
);
const Lab: React.FC<{ t: string; x: number; at: number }> = ({ t, x, at }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: ease.back });
  return <div style={{ position: "absolute", left: x, top: 820, transform: `translateX(-50%) scale(${0.7 + 0.3 * k})`, opacity: k, fontFamily: FONT.head, fontWeight: 900,
    fontSize: 120, color: "#fff", letterSpacing: 6, textShadow: "0 8px 30px rgba(0,0,0,.7)" }}>{t}</div>;
};

// 7.15 «А вы что бы выбрали: светлое утро или светлый вечер? Одно слово в комментариях:» — SP13 returns: light morning | light
// evening; one sun leans to the word being said.
const Question: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [0, 8], [0.86, 1], { ...clamp, easing: ease.out });
  const lean = interpolate(f, [50, 64, 88, 102, 130, 150], [0, -0.9, -0.9, 0.9, 0.9, 0], clamp);
  return (
    <WsGrade look="sun" amount={0.5} id="g715" top={<>
      <SunDisc x={960 + lean * 420} y={210 - Math.abs(lean) * 20} r={54} o={interpolate(f, [8, 18], [0, 1], clamp)} />
      <Lab t="УТРО" x={480} at={56} />
      <Lab t="ВЕЧЕР" x={1440} at={93} />
    </>}>
      <SplitWorld offset={0} lean={lean} open={open} />
    </WsGrade>
  );
};

// 7.16 «Утро или вечер?» — end card over the same split: the sun stays centred, the question and the call to answer.
const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 12], [0, 1], { ...clamp, easing: ease.out });
  const k2 = interpolate(f, [10, 22], [0, 1], { ...clamp, easing: ease.out });
  const push = interpolate(f, [0, 90], [1, 1.03], clamp);
  return (
    <WsGrade look="sun" amount={0.5} id="g716" top={<>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 45% at 50% 50%, rgba(4,8,14,.62) 0%, rgba(4,8,14,0) 100%)", opacity: k }} />
      <SunDisc x={960} y={210} r={54} />
      <Lab t="УТРО" x={480} at={-20} />
      <Lab t="ВЕЧЕР" x={1440} at={-20} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", transform: `scale(${push})` }}>
        <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 124, color: "#fff", lineHeight: 1, textShadow: "0 10px 40px rgba(0,0,0,.8)",
          clipPath: `inset(-20% ${(1 - k) * 100}% -20% 0)` }}>УТРО <span style={{ color: C.lime, WebkitTextStroke: `6px ${C.limeOutline}`, paintOrder: "stroke fill" }}>или</span> ВЕЧЕР?</div>
        <div style={{ marginTop: 26, fontFamily: FONT.head, fontWeight: 800, fontSize: 52, color: "#fff", textShadow: "0 4px 18px rgba(0,0,0,.9)", opacity: k2,
          transform: `translateY(${(1 - k2) * 14}px)` }}>одно слово в комментариях</div>
      </AbsoluteFill>
    </>}>
      <SplitWorld offset={159} lean={0} open={1} end />
    </WsGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, varyaDark: VaryaDark, rinkDay: RinkDay, windowNight: WindowNight, rinkEvening: RinkEvening, shortDay: ShortDay, dayBar6: DayBar6,
  giveWho: GiveWho, darkStreet: DarkStreet, map30: Map30, nowMillion: NowMillion, commute: Commute, fogSun: FogSun, varyaOut: VaryaOut,
  question: Question, endCard: EndCard,
};
