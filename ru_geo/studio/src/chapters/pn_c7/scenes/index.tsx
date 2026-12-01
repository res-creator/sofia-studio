import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { PnBg, PnGrade, Darken } from "../../../lib/pn/Grade";
import { NightMap, MapFrame, mapXY } from "../../../lib/pn/NightMap";
import { FreezeFx, StopClock } from "../../../lib/pn/Clock";
import { IconChip, IconRow } from "../../../lib/pn/Icons";
import { BigNumber, Caption, Counter, Kicker, PnChapterCard, Tag } from "../../../lib/pn/Type";
import { MOMENT, PN, clamp, ease } from "../../../lib/pn/theme";
import { FONT } from "../../../lib/theme";
import { Photo, RunClock, atOf } from "../../../lib/pn/b/Kit";
import { SHOTS, FILM_FROM } from "../timeline";

const MW = 2160;
const T = (id: string) => atOf(SHOTS, FILM_FROM, id);
const At: React.FC<{ lat: number; lon: number; children: React.ReactNode }> = ({ lat, lon, children }) => {
  const p = mapXY(lat, lon, MW);
  return <div style={{ position: "absolute", left: p.x, top: p.y }}>{children}</div>;
};

// 7.00 card over the glowing phone (blurred; same prepared clip as 7.12 — the c0 crowd source 6387 stays at 2 uses: c0 + recap).
const Card: React.FC = () => <PnChapterCard number="7" title="ВЫ В ЭТОМ КАДРЕ" size={84} bg={<Footage src="pn/c7_phone.mp4" scale={[1.1, 1.12]} vignette={0} />} />;

// 7.01 «Вернёмся вниз. Сегодня день рождения примерно у 23 миллионов человек.» — birthday candles burning (photo, push). Kicker from frame 0
// («Вернёмся» 490.36); «≈ 23 млн» (gold) on «23» (493.56).
const Cake: React.FC = () => {
  const t = T("7.01");
  return (
    <PnGrade look="night" id="g701" top={<><Darken side="left" a={0.7} />
      <Kicker text="ВЕРНЁМСЯ ВНИЗ" x={140} y={200} at={-4} size={56} color={PN.life} />
      <BigNumber n="≈ 23 млн" x={140} y={320} at={t(493.45)} size={200} label="человек сегодня празднуют день рождения (наш расчёт: население / 365)" labelSize={44} labelWidth={820} color={PN.life} /></>}>
      <Photo src="img/pn/b/c7_cake.jpg" scale={[1.04, 1.14]} pan={[[0, 0], [-30, 0]]} />
    </PnGrade>
  );
};

// 7.02 «А пока идёт это видео, родятся больше 2000 человек. Наш стоп-кадр устарел, ещё не закончившись.» — 2D: our stop clock (stopped,
// pause badge) from frame 0; the counter rolls to «> 2 000» on «2000» (498.52); on «устарел» (501.30) the badge drops and the second hand RUNS
// again; caption «СТОП-КАДР УСТАРЕЛ».
const Born: React.FC = () => {
  const t = T("7.02"); const f = useCurrentFrame();
  return (
    <PnGrade look="map" id="g702">
      <PnBg glow={[65, 50]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 240], [1, 1.04], clamp)})` }}>
        <Kicker text="ПОКА ИДЁТ ЭТО ВИДЕО" x={140} y={180} at={-4} size={56} color={PN.life} />
        <Counter to={2000} a={t(497.9)} b={t(498.7)} x={140} y={290} size={200} prefix="> " label="родятся (наш расчёт по ООН)" labelSize={44} />
        <RunClock x={1400} y={470} at={-8} runAt={t(501.3)} size={420} label={MOMENT.label} />
        <Caption text="СТОП-КАДР УСТАРЕЛ" x={140} y={700} at={t(501.2)} size={100} width={900} hl="УСТАРЕЛ" hlColor={PN.care} />
      </AbsoluteFill>
    </PnGrade>
  );
};

// 7.03 «За последние сутки на Земле родились около 363 тысяч человек.» — a baby's hand holds a grown-up finger (photo, push). «≈ 363 тыс.» on «363» (506.88).
const Baby: React.FC = () => {
  const t = T("7.03");
  return (
    <PnGrade look="day" id="g703" top={<><Darken side="right" a={0.7} />
      <BigNumber n="≈ 363 тыс." x={960} y={300} at={t(506.8)} size={160} label="родились за последние сутки (наш расчёт по ООН)" labelSize={44} labelWidth={820} color={PN.life} /></>}>
      <Photo src="img/pn/b/c7_babyhand.jpg" scale={[1.04, 1.12]} pan={[[0, 0], [-30, 0]]} />
    </PnGrade>
  );
};

// 7.04 «Все они в нашем стоп-кадре младше одного дня.» — tiny fingers on a grown-up hand (photo). Caption on «младше» (511.36).
const Younger: React.FC = () => {
  const t = T("7.04");
  return (
    <PnGrade look="day" id="g704" top={<><Darken side="bottom" a={0.6} />
      <IconChip name="baby" x={140} y={160} at={-6} size={100} color={PN.life} anchor="left" />
      <Caption text="ВСЕ ОНИ МЛАДШЕ ОДНОГО ДНЯ" x={960} y={850} at={t(511.2)} size={84} width={1760} anchor="center" hl="МЛАДШЕ ОДНОГО ДНЯ" hlColor={PN.life} /></>}>
      <Photo src="img/pn/b/c7_babyfingers.jpg" scale={[1.04, 1.1]} pan={[[0, 0], [20, 0]]} />
    </PnGrade>
  );
};

// 7.05 «Больше чем каждый шестой из них родился в Индии. Следом идут Китай и Нигерия, почти вровень, а потом Пакистан.» — our map (day side),
// gold births glow: India on «Индии» (515.56) + tag «БОЛЬШЕ ЧЕМ КАЖДЫЙ ШЕСТОЙ»; China (516.96), Nigeria (517.64), Pakistan (519.84).
const Births: React.FC = () => {
  const t = T("7.05"); const f = useCurrentFrame();
  const Glow: React.FC<{ r: number; at: number }> = ({ r, at }) => {
    const k = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: ease.back });
    return <div style={{ position: "absolute", left: -r, top: -r, width: 2 * r, height: 2 * r, borderRadius: "50%", transform: `scale(${k})`, opacity: k,
      background: `radial-gradient(circle, ${PN.life}cc 0%, ${PN.life}55 45%, rgba(0,0,0,0) 72%)` }} />;
  };
  return (
    <PnGrade look="map" id="g705" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(2,4,10,.7) 0%, rgba(2,4,10,0) 22%, rgba(2,4,10,0) 75%, rgba(2,4,10,.75) 100%)" }} />
      <Kicker text="ГДЕ РОДИЛИСЬ ЗА СУТКИ" x={120} y={100} at={-4} size={56} color={PN.life} />
      <Tag text="ИНДИЯ: БОЛЬШЕ ЧЕМ КАЖДЫЙ ШЕСТОЙ" x={120} y={930} at={t(515.5)} size={50} dot={PN.life} />
    </>}>
      <MapFrame focus={[55, 22]} zoom={[1.6, 1.66]} drift={[0, 0]} dur={241}>
        <NightMap id="m705" w={MW} line={0.6} pins={[
          { lat: 22, lon: 79, label: "ИНДИЯ", color: PN.life, at: t(515.45), side: "right", size: 0.8 },
          { lat: 35, lon: 104, label: "КИТАЙ", color: PN.life, at: t(516.85), side: "right", size: 0.8 },
          { lat: 9, lon: 8, label: "НИГЕРИЯ", color: PN.life, at: t(517.55), side: "left", size: 0.8 },
          { lat: 30, lon: 69, label: "ПАКИСТАН", color: PN.life, at: t(519.75), side: "left", size: 0.8 },
        ]}>
          <At lat={22} lon={79}><Glow r={120} at={t(515.45)} /></At>
          <At lat={33} lon={108}><Glow r={80} at={t(516.85)} /></At>
          <At lat={9} lon={8}><Glow r={78} at={t(517.55)} /></At>
          <At lat={30} lon={69}><Glow r={55} at={t(519.75)} /></At>
        </NightMap>
      </MapFrame>
    </PnGrade>
  );
};

// 7.06 THE ANSWER to the c0 «Ages» layout (pn_c0 0.10): same kicker line, same two chips (cake «100 ЛЕТ И БОЛЬШЕ» / baby «МЕНЬШЕ 1 ДНЯ»),
// same dashed «?» boxes from frame 0. «ОБЕЩАННЫЙ ВОПРОС» on «обещанный» (521.62); the cake box fills «≈ 672 тыс.» on «670» (526.96);
// «ИЛИ» turns into «>» and the caption «ПОЧТИ ВДВОЕ БОЛЬШЕ» on «вдвое» (529.56); the baby box fills «≈ 363 тыс.» on «тех» (530.78);
// two gold bars (672 : 363) under them.
const Ages: React.FC = () => {
  const t = T("7.06"); const f = useCurrentFrame();
  const push = interpolate(f, [0, 349], [1, 1.05], clamp);
  const Box: React.FC<{ x: number; fill: number; n: string; bar: number }> = ({ x, fill, n, bar }) => {
    const k = interpolate(f, [fill, fill + 10], [0, 1], { ...clamp, easing: ease.back });
    const b = interpolate(f, [fill + 4, fill + 20], [0, 1], { ...clamp, easing: ease.out });
    return <>
      <div style={{ position: "absolute", left: x, top: 820, transform: `translate(-50%,-50%) scale(${1 + 0.1 * Math.sin(Math.PI * Math.min(1, k))})`, padding: "6px 50px", borderRadius: 24,
        border: `3px ${k > 0.5 ? "solid" : "dashed"} ${PN.life}`, background: k > 0.5 ? "rgba(6,10,18,.85)" : "transparent", fontFamily: FONT.head, fontWeight: 900,
        fontSize: k > 0.5 ? 96 : 120, color: PN.life, whiteSpace: "nowrap", boxShadow: `0 0 ${40 * k}px ${PN.life}66` }}>{k > 0.5 ? n : "?"}</div>
      <div style={{ position: "absolute", left: x - 260, top: 925, width: 520 * bar * b, height: 22, borderRadius: 11, background: PN.life, opacity: 0.85, boxShadow: `0 0 20px ${PN.life}88` }} />
    </>;
  };
  const gt = interpolate(f, [t(529.45), t(529.75)], [0, 1], clamp);
  return (
    <PnGrade look="map" id="g706">
      <PnBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Kicker text="ОБЕЩАННЫЙ ВОПРОС" x={960} y={110} at={t(521.5)} size={50} color={PN.life} anchor="center" />
        <Caption text="КОГО НА ЗЕМЛЕ БОЛЬШЕ?" x={960} y={170} at={-12} size={96} width={1700} anchor="center" hl="БОЛЬШЕ?" hlColor={PN.life} out={t(529.2)} />
        <Caption text="СТОЛЕТНИХ ПОЧТИ ВДВОЕ БОЛЬШЕ" x={960} y={180} at={t(529.45)} size={80} width={1760} anchor="center" hl="ВДВОЕ БОЛЬШЕ" hlColor={PN.life} />
        <IconChip name="cake" label="100 ЛЕТ И БОЛЬШЕ" x={560} y={520} at={-20} size={170} color={PN.life} />
        <IconChip name="baby" label="МЕНЬШЕ 1 ДНЯ" x={1360} y={520} at={-20} size={170} color={PN.life} />
        <div style={{ position: "absolute", left: 960, top: 500, transform: "translate(-50%,-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 80, color: "#fff", opacity: 1 - gt }}>ИЛИ</div>
        <div style={{ position: "absolute", left: 960, top: 500, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * gt})`, fontFamily: FONT.head, fontWeight: 900, fontSize: 200,
          color: PN.life, opacity: gt, textShadow: `0 0 40px ${PN.life}` }}>&gt;</div>
        <Box x={560} fill={t(526.85)} n="≈ 672 тыс." bar={1} />
        <Box x={1360} fill={t(530.7)} n="≈ 363 тыс." bar={363 / 672} />
        <div style={{ position: "absolute", left: 960, top: 990, transform: "translate(-50%,-100%)", fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: "rgba(255,255,255,.7)",
          whiteSpace: "nowrap", opacity: interpolate(f, [t(527.2), t(527.6)], [0, 1], clamp) }}>100+: оценка ООН (WPP 2024) · младше суток: наш расчёт</div>
      </AbsoluteFill>
    </PnGrade>
  );
};

// 7.07 «Столетних на Земле уже почти целый Люксембург.» — very old hands at work (real). Tag on «почти целый» (534.26).
const Lux: React.FC = () => {
  const t = T("7.07");
  return (
    <PnGrade look="day" id="g707" top={<><Darken side="bottom" a={0.6} />
      <Caption text="ПОЧТИ ЦЕЛЫЙ ЛЮКСЕМБУРГ" x={960} y={800} at={t(534.1)} size={96} width={1760} anchor="center" hl="ЛЮКСЕМБУРГ" hlColor={PN.life} />
      <Tag text="ЛЮКСЕМБУРГ: 691 ТЫС. ЖИТЕЛЕЙ" x={960} y={930} at={t(534.6)} size={44} dot={PN.life} anchor="center" /></>}>
      <Footage src="pn/c7_oldhands.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 7.08 «В одном и том же полдне кто-то делает первый вдох,» — a newborn's feet in a parent's hand (photo; editor pass: was a second crop of the 7.03 baby-hand photo). Small kicker on «первый вдох» (539.42).
const Breath: React.FC = () => {
  const t = T("7.08");
  return (
    <PnGrade look="day" id="g708" top={<><Darken side="bottom" a={0.5} />
      <Kicker text="ПЕРВЫЙ ВДОХ" x={960} y={900} at={t(539.3)} size={64} color={PN.life} anchor="center" /></>}>
      <Photo src="img/pn/b/c7_babyfeet.jpg" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} />
    </PnGrade>
  );
};

// 7.09 «а кто-то отмечает сто первый день рождения.» — the old hands (other trim, slowed). Kicker on «сто первый» (541.66).
const Hundred: React.FC = () => {
  const t = T("7.09");
  return (
    <PnGrade look="day" id="g709" top={<><Darken side="bottom" a={0.5} />
      <Kicker text="101-Й ДЕНЬ РОЖДЕНИЯ" x={960} y={900} at={t(541.55)} size={64} color={PN.life} anchor="center" /></>}>
      <Footage src="pn/c7_oldhands.mp4" startFrom={60} rate={0.7} scale={[1.2, 1.26]} pan={[[0, 0], [-16, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 7.10 «Между ними целая жизнь, и все мы где-то на этой линии.» + THE MUSIC PAUSE (547.27–559.81): an old hand and a young hand (real), very
// slow push; a thin gold line draws across on «линии» (546.44) and fades by 549; soft 0.5 s cross-fade at 551.5 to two hands held while
// walking (real). NO text anywhere in this shot.
const Hands: React.FC = () => {
  const t = T("7.10"); const f = useCurrentFrame();
  const line = interpolate(f, [t(546.3), t(546.9)], [0, 1], { ...clamp, easing: ease.inOut });
  const lineO = interpolate(f, [t(548.3), t(549.3)], [1, 0], clamp);
  const x2 = interpolate(f, [235, 250], [0, 1], clamp);
  return (
    <PnGrade look="day" id="g710" top={<>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <line x1={200} y1={860} x2={200 + 1520 * line} y2={860} stroke={PN.life} strokeWidth={5} opacity={lineO} style={{ filter: `drop-shadow(0 0 10px ${PN.life})` }} />
        {line > 0 && <circle cx={200} cy={860} r={11} fill={PN.life} opacity={lineO} />}
        {line > 0.98 && <circle cx={1720} cy={860} r={11} fill={PN.life} opacity={lineO} />}
      </svg>
    </>}>
      <Sequence durationInFrames={252}>
        <Footage src="pn/c7_hands.mp4" scale={[1.04, 1.14]} pan={[[0, 0], [-30, 0]]} vignette={0} />
      </Sequence>
      <Sequence from={235}>
        <AbsoluteFill style={{ opacity: x2 }}>
          <Footage src="pn/c7_hands2.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [24, 0]]} vignette={0} />
        </AbsoluteFill>
      </Sequence>
    </PnGrade>
  );
};

// 7.11 «Почти миллиард спит, десять смотрят сверху, и никто из 8 миллиардов не знает, что попал в наш стоп-кадр.» — recap, 3 real cuts:
// night apartment blocks (c0 source, other trim) / night Earth from the ISS / the crowd from above (c0 source, other trim) frozen with the
// stop clock; caption on «никто» (562.94).
const Recap: React.FC = () => {
  const t = T("7.11");
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={45}>
        <PnGrade look="night" id="g711a" top={<><Darken side="bottom" a={0.55} />
          <Caption text="ПОЧТИ МИЛЛИАРД СПИТ" x={960} y={850} at={2} size={96} width={1760} anchor="center" hl="СПИТ" hlColor={PN.sleep} /></>}>
          <Footage src="pn/c7_nightcity.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [-16, 0]]} vignette={0} />
        </PnGrade>
      </Sequence>
      <Sequence from={45} durationInFrames={46}>
        <PnGrade look="orbit" id="g711b" top={<><Darken side="bottom" a={0.4} />
          <Caption text="ДЕСЯТЬ СМОТРЯТ СВЕРХУ" x={960} y={850} at={2} size={96} width={1760} anchor="center" hl="СВЕРХУ" hlColor={PN.orbit} /></>}>
          <Footage src="pn/c7_orbit.mp4" scale={[1.04, 1.08]} vignette={0} />
        </PnGrade>
      </Sequence>
      <Sequence from={91}>
        <PnGrade look="day" id="g711c" top={<>
          <AbsoluteFill style={{ background: "radial-gradient(ellipse 40% 55% at 50% 42%, rgba(4,8,16,.75), rgba(4,8,16,.25) 70%, rgba(0,0,0,0))" }} />
          <Darken side="bottom" a={0.6} />
          <StopClock x={960} y={420} at={-4} stopAt={4} size={330} label={null} />
          <Caption text="НИКТО ИЗ 8 МЛРД НЕ ЗНАЕТ" x={960} y={790} at={t(562.85) - 91} size={84} width={1760} anchor="center" hl="НЕ ЗНАЕТ" hlColor={PN.care} />
          <Kicker text="ЧТО ПОПАЛ В НАШ СТОП-КАДР" x={960} y={910} at={t(565.2) - 91} size={56} anchor="center" color={PN.care} /></>}>
          <FreezeFx at={6}>
            <Footage src="pn/c7_crowd.mp4" scale={[1.06, 1.1]} pan={[[0, 0], [0, -10]]} vignette={0} />
          </FreezeFx>
        </PnGrade>
      </Sequence>
    </AbsoluteFill>
  );
};

// 7.12 «Кроме вас. Вы тоже в этом кадре: один из тех, кто не спит, а смотрит в экран.» — a hand over a glowing phone in the dark (real, no face).
// Caption on «Кроме вас» (567.50); tag «ВЫ В ЭТОМ КАДРЕ» on «вы тоже» (568.64).
const You: React.FC = () => {
  const t = T("7.12");
  return (
    <PnGrade look="night" id="g712" top={<><Darken side="bottom" a={0.5} />
      <Caption text="КРОМЕ ВАС" x={960} y={130} at={t(567.4)} size={110} width={1760} anchor="center" hl="ВАС" hlColor={PN.life} />
      <Tag text="ВЫ ТОЖЕ В ЭТОМ КАДРЕ" x={960} y={900} at={t(568.55)} size={60} dot={PN.care} anchor="center" /></>}>
      <Footage src="pn/c7_phone.mp4" scale={[1.04, 1.12]} vignette={0} filter="brightness(1.2)" />
    </PnGrade>
  );
};

// 7.13 SP20 «А где вы в этом кадре? В среду в полдень по Москве вы спите, летите, едете в метро, работаете или сидите за партой? Напишите
// свой город и одно слово.» — the night map (dimmed) from frame 0 with the question; «СРЕДА · 12:00 ПО МОСКВЕ» on «среду» (575.12); five chips
// on the five words; «НАПИШИТЕ: ГОРОД + ОДНО СЛОВО» on «Напишите» (582.18), held to the last frame (585.14; ≤ 1 s after «слово» 584.24).
const Final: React.FC = () => {
  const t = T("7.13");
  return (
    <PnGrade look="map" id="g713" top={<>
      <AbsoluteFill style={{ background: "rgba(3,6,12,.62)" }} />
      <Caption text="А ГДЕ ВЫ В ЭТОМ КАДРЕ?" x={960} y={120} at={-6} size={100} width={1760} anchor="center" hl="ВЫ" hlColor={PN.life} />
      <Tag text={MOMENT.label} x={960} y={280} at={t(575.0)} size={50} dot={PN.care} anchor="center" />
      <IconRow y={560} at={[t(576.7), t(577.45), t(578.35), t(579.45), t(580.7)]} names={["moon", "plane", "metro", "work", "desk"]}
        labels={["СПИТЕ", "ЛЕТИТЕ", "В МЕТРО", "РАБОТАЕТЕ", "ЗА ПАРТОЙ"]} colors={[PN.sleep, PN.sky, PN.under, PN.work, PN.work]} size={130} gap={330} />
      <Caption text="НАПИШИТЕ: ГОРОД + ОДНО СЛОВО" x={960} y={810} at={t(582.1)} size={80} width={1760} anchor="center" hl="ГОРОД + ОДНО СЛОВО" hlColor={PN.life} />
    </>}>
      <MapFrame focus={[0, 15]} zoom={[1.02, 1.08]} drift={[0, 0]} dur={364}>
        <NightMap id="m713" w={MW} />
      </MapFrame>
    </PnGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, cake: Cake, born: Born, baby: Baby, younger: Younger, births: Births, ages: Ages, lux: Lux, breath: Breath, hundred: Hundred, hands: Hands,
  recap: Recap, you: You, final: Final,
};
