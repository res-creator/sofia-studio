import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { PnBg, PnGrade, Darken } from "../../../lib/pn/Grade";
import { NightMap, MapFrame, mapXY } from "../../../lib/pn/NightMap";
import { Icon, IconChip } from "../../../lib/pn/Icons";
import { BigNumber, Caption, Kicker, PnChapterCard, Tag } from "../../../lib/pn/Type";
import { PN, clamp, ease } from "../../../lib/pn/theme";
import { FONT } from "../../../lib/theme";
import { Photo, SkyField, TickRow, YearRing, atOf } from "../../../lib/pn/b/Kit";
import { SHOTS, FILM_FROM } from "../timeline";

const MW = 2160;
const T = (id: string) => atOf(SHOTS, FILM_FROM, id);
const At: React.FC<{ lat: number; lon: number; children: React.ReactNode }> = ({ lat, lon, children }) => {
  const p = mapXY(lat, lon, MW);
  return <div style={{ position: "absolute", left: p.x, top: p.y }}>{children}</div>;
};

// 6.00 card over Earth from the ISS (blurred; same prepared clip as 6.07, so c6_iss stays at 2 uses).
const Card: React.FC = () => <PnChapterCard number="6" title="ДЕСЯТЬ НАД ВСЕМИ" size={84} bg={<Footage src="pn/c6_orbit.mp4" scale={[1.1, 1.12]} vignette={0} />} />;

// 6.01 «Выше всех в нашем стоп-кадре всего 10 человек.» — Earth over a station truss (NASA, PD). Kicker on «Выше всех» (434.42 → 0),
// «10» on «10» (437.10).
const Iss: React.FC = () => {
  const t = T("6.01");
  return (
    <PnGrade look="orbit" id="g601" top={<><Darken side="left" a={0.6} />
      <Kicker text="ВЫШЕ ВСЕХ В СТОП-КАДРЕ" x={140} y={250} at={-4} size={56} color={PN.orbit} />
      <BigNumber n="10" x={140} y={340} at={t(437.0)} size={260} label="человек на орбите" labelSize={48} labelWidth={700} color={PN.orbit} /></>}>
      <Footage src="pn/c6_iss.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 6.02 SP18 «Семеро на МКС, трое на китайской станции Тяньгун. На каждого из них приходится примерно 130 тысяч человек в самолётах.» —
// 10 ORBIT dots on an arc high above our map from frame 0; 7 glow + chip «7 · МКС» on «Семеро» (438.48); 3 glow + «3 · ТЯНЬГУН» on «трое»
// (441.32); on «130» (445.60) the chips leave, a dense SKY field fills the map below and «≈ 130 000» lands.
const Ten: React.FC = () => {
  const t = T("6.02"); const f = useCurrentFrame();
  const a7 = interpolate(f, [t(438.4), t(438.7)], [0, 1], clamp), a3 = interpolate(f, [t(441.25), t(441.55)], [0, 1], clamp);
  const out = interpolate(f, [t(444.9), t(445.3)], [1, 0], clamp);
  const dots = Array.from({ length: 10 }, (_, i) => { const x = 330 + i * 140 + (i >= 7 ? 120 : 0); const y = 250 - 60 * Math.sin((Math.PI * (x - 200)) / 1520); return { x, y, iss: i < 7 }; });
  return (
    <PnGrade look="map" id="g602">
      <PnBg glow={[50, 25]} />
      <div style={{ position: "absolute", left: 0, top: 420, width: 1920, height: 660, overflow: "hidden", opacity: 0.85 }}>
        <NightMap id="m602" w={1920} y={-150} line={0.6} />
        <SkyField x={0} y={0} w={1920} h={660} at={t(445.5)} n={1500} fill={18} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,11,20,.95) 0%, rgba(8,11,20,.6) 38%, rgba(8,11,20,0) 52%)" }} />
      <svg width={1920} height={500} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d="M 150 300 Q 960 60 1770 300" fill="none" stroke={PN.orbit} strokeWidth={3} strokeDasharray="10 12" opacity={0.5} />
        {dots.map((d, i) => { const lit = d.iss ? a7 : a3; return <g key={i}>
          <circle cx={d.x} cy={d.y} r={34} fill={PN.orbit} opacity={0.18 + 0.25 * lit} />
          <circle cx={d.x} cy={d.y} r={16} fill={PN.orbit} style={{ filter: `drop-shadow(0 0 ${8 + 16 * lit}px ${PN.orbit})` }} />
        </g>; })}
      </svg>
      <div style={{ opacity: out }}>
        <IconChip name="station" label="7 · МКС" x={680} y={480} at={t(438.45)} size={110} color={PN.orbit} />
        <IconChip name="station" label="3 · ТЯНЬГУН" x={1660} y={480} at={t(441.3)} size={110} color={PN.life} />
      </div>
      <BigNumber n="≈ 130 000" x={960} y={560} at={t(445.5)} size={190} anchor="center" label="человек в самолётах — на каждого на орбите (наш расчёт)" labelSize={44} labelWidth={1200} color={PN.sky} />
    </PnGrade>
  );
};

// 6.03 «И только у этих десяти никто не спорит за подлокотник.» — rows of airliner seats and armrests (photo, nobody in frame). Caption on «никто» (449.80).
const Armrest: React.FC = () => {
  const t = T("6.03");
  return (
    <PnGrade look="sky" id="g603" top={<><Darken side="bottom" a={0.65} />
      <Caption text="НИКТО НЕ СПОРИТ ЗА ПОДЛОКОТНИК" x={960} y={830} at={t(449.7)} size={92} width={1760} anchor="center" hl="ПОДЛОКОТНИК" /></>}>
      <Photo src="img/pn/b/c6_cabin.jpg" scale={[1.38, 1.46]} pan={[[0, -230], [0, -250]]} />
    </PnGrade>
  );
};

// 6.04 «Трое из них россияне: Пётр Дубров, Анна Кикина и Сергей Тетерятников.» — Earth past the station's arrays (NASA). «3 из 10» on «Трое»
// (452.48); names as tags on each name (454.02, 455.14, 456.32) — no portraits.
const Russians: React.FC = () => {
  const t = T("6.04");
  return (
    <PnGrade look="orbit" id="g604" top={<><Darken side="left" a={0.72} />
      <BigNumber n="3 из 10" x={140} y={150} at={t(452.4)} size={170} label="на орбите — россияне" labelSize={46} labelWidth={700} color={PN.orbit} />
      <Tag text="ПЁТР ДУБРОВ" x={140} y={560} at={t(453.95)} size={54} dot={PN.orbit} />
      <Tag text="АННА КИКИНА" x={140} y={680} at={t(455.05)} size={54} dot={PN.orbit} />
      <Tag text="СЕРГЕЙ ТЕТЕРЯТНИКОВ" x={140} y={800} at={t(456.25)} size={54} dot={PN.orbit} /></>}>
      <Footage src="pn/c6_iss2.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 6.05 «И командует станцией сейчас Дубров.» — the station truss over Earth (NASA, other trim). Caption on «командует» (457.98).
const Commander: React.FC = () => {
  const t = T("6.05");
  return (
    <PnGrade look="orbit" id="g605" top={<><Darken side="bottom" a={0.4} />
      <Caption text="КОМАНДИР МКС — ПЁТР ДУБРОВ" x={960} y={420} at={t(457.9)} size={92} width={1760} anchor="center" hl="ПЁТР ДУБРОВ" hlColor={PN.orbit} /></>}>
      <Footage src="pn/c6_iss.mp4" startFrom={130} scale={[1.1, 1.14]} pan={[[0, 0], [16, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 6.06 «А на китайской станции космонавт Чжу Янчжу, по плану, проведёт на орбите целый год, впервые для Китая.» — 2D: the station icon
// inside a 365-tick ring from frame 0; name tag on «Джуянчу» (462.80); the ring fills toward «целый год» (465.48–465.98);
// caption «ПЕРВЫЙ ГОДОВОЙ ПОЛЁТ КИТАЯ» on «впервые» (466.50); «(по плану)».
const Tiangong: React.FC = () => {
  const t = T("6.06"); const f = useCurrentFrame();
  return (
    <PnGrade look="map" id="g606">
      <PnBg glow={[32, 50]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 229], [1, 1.04], clamp)})` }}>
        <Kicker text="СТАНЦИЯ ТЯНЬГУН" x={1000} y={150} at={-6} size={50} color={PN.life} />
        <YearRing x={520} y={540} size={600} at={-8} fillA={t(463.6)} fillB={t(466.0)} color={PN.life}>
          <Icon name="station" size={220} color={PN.life} width={5} />
          <div style={{ fontFamily: FONT.head, fontWeight: 900, fontSize: 64, color: "#fff", marginTop: 10, opacity: interpolate(f, [t(465.4), t(465.8)], [0, 1], clamp) }}>365 ДНЕЙ</div>
        </YearRing>
        <Tag text="ЧЖУ ЯНЧЖУ" x={1000} y={300} at={t(462.7)} size={54} dot={PN.life} />
        <Caption text="ЦЕЛЫЙ ГОД НА ОРБИТЕ" x={1000} y={450} at={t(465.4)} size={92} width={820} hl="ЦЕЛЫЙ ГОД" hlColor={PN.life} />
        <Tag text="ВПЕРВЫЕ ДЛЯ КИТАЯ (ПО ПЛАНУ)" x={960} y={720} at={t(466.4)} size={40} dot={PN.care} />
      </AbsoluteFill>
    </PnGrade>
  );
};

// 6.07 «Станция облетает Землю примерно за полтора часа.» — Earth sliding below (NASA). «≈ 1,5 ч» on «полтора» (470.76).
const Orbit: React.FC = () => {
  const t = T("6.07");
  return (
    <PnGrade look="orbit" id="g607" top={<><Darken side="left" a={0.55} />
      <BigNumber n="≈ 1,5 ч" x={140} y={260} at={t(470.6)} size={200} label="один виток вокруг Земли" labelSize={46} labelWidth={700} color={PN.orbit} /></>}>
      <Footage src="pn/c6_orbit.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 6.08 «За сутки экипаж видит около 16 рассветов и закатов,» — the sun breaks over the horizon (NASA). 16 ticks light on «16» (473.76);
// «≈ 16» + label.
const Sunrise: React.FC = () => {
  const t = T("6.08");
  return (
    <PnGrade look="orbit" id="g608" top={<><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(2,3,10,.75) 0%, rgba(2,3,10,0) 40%)" }} />
      <BigNumber n="≈ 16" x={140} y={110} at={t(473.65)} size={170} label="рассветов и закатов за сутки" labelSize={46} labelWidth={800} color={PN.orbit} />
      <TickRow x={1000} y={170} n={16} at={t(473.7)} step={1.6} size={34} gap={12} /></>}>
      <Footage src="pn/c6_sunrise.mp4" scale={[1.04, 1.08]} vignette={0} />
    </PnGrade>
  );
};

// 6.09 «и они видят своими глазами всю линию, которая делит наш стоп-кадр —» — night city lights roll by and the dawn line glows on the
// horizon (NASA). Caption on «линию» (477.82).
const Terminator: React.FC = () => {
  const t = T("6.09");
  return (
    <PnGrade look="orbit" id="g609" top={<>
      <Caption text="ВСЮ ЛИНИЮ, КОТОРАЯ ДЕЛИТ НАШ СТОП-КАДР" x={960} y={110} at={t(477.7)} size={80} width={1760} anchor="center" hl="ЛИНИЮ" hlColor="#FFD08A" /></>}>
      <Footage src="pn/c6_terminator.mp4" startFrom={90} scale={[1.04, 1.1]} vignette={0} filter="brightness(1.25)" />
    </PnGrade>
  );
};

// 6.10 «день, где работает и учится большинство, и ночь, где спит почти миллиард, почти весь в обеих Америках.» — MATCH-CUT: our map zoomed
// in on the dawn line over the Atlantic pulls back to the whole world; «ДЕНЬ» (WORK green) on «день» (480.42) + tag on «большинство»
// (482.20); «НОЧЬ · ≈ 1 МЛРД СПИТ» (indigo) on «ночь» (483.28); «ПОЧТИ ВСЕ — В ОБЕИХ АМЕРИКАХ» on «обеих» (486.24). → П2 flash.
const Line: React.FC = () => {
  const t = T("6.10"); const f = useCurrentFrame();
  const glow = interpolate(f, [0, 30, 70], [2.2, 1.6, 1], clamp);
  const word = (x: string, c: string, at: number, s = 92) => <div style={{ transform: "translate(-50%,-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: s, color: c, letterSpacing: 4,
    textShadow: "0 6px 26px rgba(0,0,0,.95)", opacity: interpolate(f, [at, at + 8], [0, 1], clamp), whiteSpace: "nowrap" }}>{x}</div>;
  return (
    <PnGrade look="map" id="g610" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(2,4,10,0) 70%, rgba(2,4,10,.75) 100%)" }} />
      <Tag text="ГДЕ РАБОТАЕТ И УЧИТСЯ БОЛЬШИНСТВО" x={1800} y={820} at={t(481.0)} size={46} dot={PN.work} anchor="right" />
      <Tag text="ПОЧТИ ВСЕ СПЯЩИЕ — В ОБЕИХ АМЕРИКАХ" x={120} y={930} at={t(485.6)} size={46} dot={PN.sleep} />
    </>}>
      <MapFrame focus={[-40, 8]} zoom={[2.3, 1.0]} drift={[0, 0]} dur={60}>
        <NightMap id="m610" w={MW} line={glow}>
          <At lat={10} lon={60}>{word("ДЕНЬ", PN.work, t(480.35))}</At>
          <At lat={36} lon={-100}>{word("НОЧЬ", PN.sleep, t(483.2))}</At>
          <At lat={22} lon={-100}>{word("≈ 1 МЛРД СПИТ", "#fff", t(484.4), 60)}</At>
        </NightMap>
      </MapFrame>
    </PnGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, iss: Iss, ten: Ten, armrest: Armrest, russians: Russians, commander: Commander, tiangong: Tiangong, orbit: Orbit, sunrise: Sunrise,
  terminator: Terminator, line: Line,
};
