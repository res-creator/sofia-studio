import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { PnBg, PnGrade, Darken } from "../../../lib/pn/Grade";
import { NightMap, MapFrame, mapXY } from "../../../lib/pn/NightMap";
import { CityClock } from "../../../lib/pn/Clock";
import { IconChip } from "../../../lib/pn/Icons";
import { DotGrid } from "../../../lib/pn/DotGrid";
import { BigNumber, Caption, CitationCard, Kicker, PnChapterCard, Strike, Tag } from "../../../lib/pn/Type";
import { PN, clamp, ease } from "../../../lib/pn/theme";
import { FONT } from "../../../lib/theme";
import { DayChart, GrowBars, UsaDots, WorkZone, atOf } from "../../../lib/pn/b/Kit";
import { SHOTS, FILM_FROM } from "../timeline";

const MW = 2160;
const T = (id: string) => atOf(SHOTS, FILM_FROM, id);
const At: React.FC<{ lat: number; lon: number; children: React.ReactNode }> = ({ lat, lon, children }) => {
  const p = mapXY(lat, lon, MW);
  return <div style={{ position: "absolute", left: p.x, top: p.y }}>{children}</div>;
};

// 4.00 chapter card over the market from above (blurred; same prepared clip as 4.01).
const Card: React.FC = () => <PnChapterCard number="4" title="РАБОЧИЙ ПОЛДЕНЬ" size={84} bg={<Footage src="pn/c4_market.mp4" startFrom={60} scale={[1.1, 1.12]} vignette={0} />} />;

// 4.01 «А остальная планета работает.» — 3 fast real plans (≈ 0.75 s): port cranes / market from above / office from behind.
// Kicker on «работает» (308.00).
const Works: React.FC = () => {
  const t = T("4.01");
  return (
    <PnGrade look="day" id="g401" top={<><Darken side="bottom" a={0.55} />
      <Caption text="ОСТАЛЬНАЯ ПЛАНЕТА РАБОТАЕТ" x={960} y={850} at={t(307.0)} size={96} width={1760} anchor="center" hl="РАБОТАЕТ" hlColor={PN.work} /></>}>
      <Sequence durationInFrames={22}><Footage src="pn/c4_cranes.mp4" scale={[1.06, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} /></Sequence>
      <Sequence from={22} durationInFrames={23}><Footage src="pn/c4_market.mp4" scale={[1.05, 1.1]} vignette={0} /></Sequence>
      <Sequence from={45}><Footage src="pn/c4_office.mp4" scale={[1.04, 1.08]} pan={[[0, 0], [-16, 0]]} vignette={0} /></Sequence>
    </PnGrade>
  );
};

// 4.02 SP14 «По нашему расчёту, полдень по Москве как раз самый рабочий час на Земле: восемь человек из десяти живут там, где сейчас будний
// день и рабочие часы.» — the night map from frame 0; kicker «НАШ РАСЧЁТ»; the WORK zone sweeps in on «рабочий» (312.14); the 24-bar day chart
// builds and its 12:00 bar glows on «час» (312.56) with «84 %»; 10 people-dots, 8 turn green on «восемь» (313.62) + «8 ИЗ 10»;
// tag «БУДНИ · 9:00–18:00» on «будний» (316.72); the Americas stay dark («НОЧЬ»).
const Zone: React.FC = () => {
  const t = T("4.02"); const f = useCurrentFrame();
  const dim = interpolate(f, [t(313.3), t(313.6)], [0, 1], clamp);
  return (
    <PnGrade look="map" id="g402" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(2,4,10,.75) 0%, rgba(2,4,10,0) 24%, rgba(2,4,10,0) 62%, rgba(2,4,10,.8) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(2,4,10,0) 55%, rgba(2,4,10,.7) 85%)" }} />
      <Kicker text="НАШ РАСЧЁТ · 12:00 ПО МОСКВЕ" x={120} y={96} at={t(309.0)} size={50} color={PN.work} />
      <Caption text="САМЫЙ РАБОЧИЙ ЧАС НА ЗЕМЛЕ" x={120} y={160} at={t(311.6)} size={80} width={1300} hl="РАБОЧИЙ" hlColor={PN.work} out={t(313.4)} />
      <DayChart x={120} y={640} at={t(310.0)} peakAt={t(312.5)} w={600} h={150} caption="ДОЛЯ В РАБОЧЕЙ ЗОНЕ ПО ЧАСАМ" />
      <BigNumber n="84 %" x={1800} y={150} at={t(312.5)} size={150} anchor="right" label="живут там, где будни и 9:00–18:00" labelSize={40} labelWidth={700} />
      <div style={{ opacity: dim }}>
        <DotGrid x={1210} y={600} at={t(313.3)} n={10} cols={5} cell={118} fill={6} lit={[0, 1, 2, 3, 4, 5, 6, 7]} litAt={t(313.62)} litStagger={2} litColor={PN.work} ring={false} />
        <Tag text="8 ИЗ 10" x={1800} y={880} at={t(314.8)} size={60} dot={PN.work} anchor="right" />
      </div>
      <Tag text="БУДНИ · 9:00–18:00" x={1800} y={470} at={t(316.7)} size={46} dot={PN.work} anchor="right" />
    </>}>
      <MapFrame focus={[10, 18]} zoom={[1.0, 1.04]} drift={[0, 0]} dur={309}>
        <NightMap id="m402" w={MW} line={0.8}>
          <WorkZone w={MW} at={t(312.0)} id="wz402" />
          <At lat={40} lon={-98}><div style={{ transform: "translate(-50%,-50%)", fontFamily: FONT.head, fontWeight: 900, fontSize: 52, color: PN.sleep, letterSpacing: 3,
            textShadow: "0 4px 18px rgba(0,0,0,.9)", opacity: interpolate(f, [t(312.6), t(313.0)], [0, 1], clamp) }}>НОЧЬ</div></At>
        </NightMap>
      </MapFrame>
    </PnGrade>
  );
};

// 4.03 «В Лагосе десять утра, офисы и рынки уже работают.» — Lagos Island from above (real). Clock on «Лагосе» (319.64); caption on «офисы» (320.70).
const Lagos: React.FC = () => {
  const t = T("4.03");
  return (
    <PnGrade look="day" id="g403" top={<><Darken side="bottom" a={0.55} />
      <CityClock x={120} y={150} at={t(319.55)} city="ЛАГОС" time="10:00" size={64} />
      <Caption text="ОФИСЫ И РЫНКИ УЖЕ РАБОТАЮТ" x={120} y={840} at={t(320.6)} size={86} width={1650} hl="РАБОТАЮТ" hlColor={PN.work} /></>}>
      <Footage src="pn/c4_lagos.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 4.04 «В Москве скоро обед.» — Moscow in the midday haze (real). Clock from frame 0 (cut sits right before «Москве» 323.32); tag on «обед» (324.20).
const Moscow: React.FC = () => {
  const t = T("4.04");
  return (
    <PnGrade look="day" id="g404" top={<><Darken side="bottom" a={0.5} />
      <CityClock x={120} y={150} at={-6} city="МОСКВА" time="12:00" size={64} />
      <Caption text="СКОРО ОБЕД" x={120} y={850} at={t(324.0)} size={96} width={1400} hl="ОБЕД" hlColor={PN.life} /></>}>
      <Footage src="pn/c4_moscow.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 4.05 «В Шанхае пять вечера, рабочий день подходит к концу.» — the sun sets behind Shanghai towers (real). Clock on «Шанхае» (325.18), caption on «рабочий» (326.34).
const Shanghai: React.FC = () => {
  const t = T("4.05");
  return (
    <PnGrade look="day" id="g405" top={<><Darken side="bottom" a={0.6} />
      <CityClock x={120} y={150} at={t(325.1)} city="ШАНХАЙ" time="17:00" size={64} />
      <Caption text="РАБОЧИЙ ДЕНЬ ПОДХОДИТ К КОНЦУ" x={120} y={860} at={t(326.2)} size={80} width={1760} hl="К КОНЦУ" hlColor={PN.under} /></>}>
      <Footage src="pn/c4_shanghai.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -10]]} vignette={0} />
    </PnGrade>
  );
};

// 4.06 «И только обе Америки ещё спят или просыпаются.» — our map on the Americas (night), NEW YORK 04:00 on «Америки» (329.72),
// SAO PAULO 06:00 on «просыпаются» (331.64). Tag «ЕЩЁ СПЯТ» on «спят» (330.80).
const Americas: React.FC = () => {
  const t = T("4.06");
  return (
    <PnGrade look="map" id="g406" top={<>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(2,4,10,.7) 0%, rgba(2,4,10,0) 30%)" }} />
      <Kicker text="ОБЕ АМЕРИКИ" x={120} y={600} at={t(329.5)} size={64} color={PN.sleep} />
      <Tag text="ЕЩЁ СПЯТ" x={120} y={720} at={t(330.7)} size={56} dot={PN.sleep} />
      <Tag text="ИЛИ ПРОСЫПАЮТСЯ" x={120} y={830} at={t(331.5)} size={56} dot={PN.life} />
    </>}>
      <MapFrame focus={[-75, 12]} zoom={[1.6, 1.68]} drift={[0, 0]} dur={129}>
        <NightMap id="m406" w={MW} line={1}>
          <At lat={40.7} lon={-74}><CityClock x={0} y={0} at={t(329.6)} city="НЬЮ-ЙОРК" time="04:00" night size={30} /></At>
          <At lat={-23.5} lon={-46.6}><CityClock x={0} y={0} at={t(331.5)} city="САН-ПАУЛУ" time="06:00" night size={30} /></At>
        </NightMap>
      </MapFrame>
    </PnGrade>
  );
};

// 4.07 «Но для большинства работа совсем не похожа на офис.» — a farmer carries maize stalks in a field (real, far). Caption on «совсем» (334.96).
const Farmer: React.FC = () => {
  const t = T("4.07");
  return (
    <PnGrade look="day" id="g407" top={<><Darken side="bottom" a={0.55} />
      <Caption text="СОВСЕМ НЕ ПОХОЖЕ НА ОФИС" x={960} y={840} at={t(334.9)} size={92} width={1760} anchor="center" hl="НЕ ПОХОЖЕ" hlColor={PN.work} /></>}>
      <Footage src="pn/c4_farmer.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 4.08 «По оценке Международной организации труда,» — a street vendor's hands at a grill (real). Tag on «организации» (338.26).
const Vendor: React.FC = () => {
  const t = T("4.08");
  return (
    <PnGrade look="day" id="g408" top={<><Darken side="bottom" a={0.55} />
      <Tag text="ОЦЕНКА МЕЖДУНАРОДНОЙ ОРГАНИЗАЦИИ ТРУДА" x={120} y={900} at={t(337.4)} size={50} dot={PN.work} /></>}>
      <Footage src="pn/c4_vendor.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [-14, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 4.09 «больше половины работающих людей мира заняты» — a building site from above (real, tiny figures). «58 %» on «половины» (340.04).
const Build: React.FC = () => {
  const t = T("4.09");
  return (
    <PnGrade look="day" id="g409" top={<><Darken side="right" a={0.75} />
      <BigNumber n="58 %" x={1790} y={300} at={t(339.95)} size={200} anchor="right" label="работающих людей мира заняты неофициально (МОТ, модельная оценка, 2024)" labelSize={40} labelWidth={760} /></>}>
      <Footage src="pn/c4_build.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [0, -14]]} vignette={0} />
    </PnGrade>
  );
};

// 4.10 «неофициально: без договора, отпуска и больничного.» — the vendor (other trim, darkened); kicker on «неофициально» (342.80);
// three chips pop on «договора» (344.08), «отпуска» (344.98), «больничного» (345.88), each struck by a rose ✕ right after.
const NoContract: React.FC = () => {
  const t = T("4.10");
  return (
    <PnGrade look="day" id="g410" top={<>
      <AbsoluteFill style={{ background: "rgba(5,8,14,.72)" }} />
      <Kicker text="НЕОФИЦИАЛЬНО — ЗНАЧИТ, БЕЗ:" x={960} y={170} at={t(342.6)} size={64} anchor="center" color={PN.work} />
      <IconChip name="work" label="ДОГОВОРА" x={480} y={560} at={t(343.95)} size={170} color={PN.work} gone={t(344.5)} />
      <IconChip name="sun" label="ОТПУСКА" x={960} y={560} at={t(344.85)} size={170} color={PN.life} gone={t(345.4)} />
      <IconChip name="hospital" label="БОЛЬНИЧНОГО" x={1440} y={560} at={t(345.75)} size={170} color={PN.care} gone={t(346.25)} />
    </>}>
      <Footage src="pn/c4_vendor.mp4" startFrom={0} rate={0.6} scale={[1.14, 1.18]} vignette={0} />
    </PnGrade>
  );
};

// 4.11 «Особенно часто так работают в сельском хозяйстве.» — the maize field (other trim). Caption on «сельском» (348.98).
const Field: React.FC = () => {
  const t = T("4.11");
  return (
    <PnGrade look="day" id="g411" top={<><Darken side="bottom" a={0.55} />
      <Caption text="ЧАЩЕ ВСЕГО — В СЕЛЬСКОМ ХОЗЯЙСТВЕ" x={960} y={840} at={t(348.8)} size={88} width={1760} anchor="center" hl="СЕЛЬСКОМ ХОЗЯЙСТВЕ" hlColor={PN.work} /></>}>
      <Footage src="pn/c4_field.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 4.12 «А сколько детей сейчас за партой, точно не скажет никто.» — a classroom (real, wide). Caption on «за партой» (351.94), tag on «никто» (353.76).
const Class: React.FC = () => {
  const t = T("4.12");
  return (
    <PnGrade look="day" id="g412" top={<><Darken side="bottom" a={0.65} />
      <Caption text="СКОЛЬКО ДЕТЕЙ СЕЙЧАС ЗА ПАРТОЙ?" x={960} y={800} at={t(351.8)} size={80} width={1760} anchor="center" hl="ЗА ПАРТОЙ?" hlColor={PN.work} />
      <Tag text="ТОЧНО НЕ СКАЖЕТ НИКТО" x={960} y={950} at={t(353.5)} size={46} dot={PN.care} anchor="center" /></>}>
      <Footage src="pn/c4_class.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-16, 0]]} vignette={0} />
      {/* editor pass: state emblem + flag on the shelf (top right) */}
      <BrandBlur keys={[[-10, 1850, 135, 250, 170, 0], [127, 1835, 138, 250, 170, 0]]} blur={16} />
    </PnGrade>
  );
};

// 4.13 «В школах мира, по данным ЮНЕСКО, в 24 году учились миллиард 400 миллионов детей и подростков.» — 2D: the desk chip + paper
// citation card from frame 0 («ЮНЕСКО» on 356.06, «2024» on 356.98); «1,4 млрд» on «миллиард» (358.80).
const Pupils: React.FC = () => {
  const t = T("4.13"); const f = useCurrentFrame();
  return (
    <PnGrade look="map" id="g413">
      <PnBg glow={[30, 50]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 216], [1, 1.04], clamp)})` }}>
        <IconChip name="desk" label="ЗА ПАРТОЙ" x={420} y={330} at={-6} size={180} color={PN.work} />
        <CitationCard x={150} y={600} at={t(355.1)} w={640} kicker="ДАННЫЕ" big="ЮНЕСКО" lines={["все школы мира", "учебный 2024 год"]} />
        <BigNumber n="1,4 млрд" x={900} y={330} at={t(358.1)} size={170} label="детей и подростков учились в школах мира в 2024 году" labelSize={44} labelWidth={800} />
      </AbsoluteFill>
    </PnGrade>
  );
};

// 4.14 «В Индии сейчас половина третьего.» — an Indian street in the afternoon (real, crowd far). Clock on «Индии» (361.90).
const India: React.FC = () => {
  const t = T("4.14");
  return (
    <PnGrade look="day" id="g414" top={<><Darken side="bottom" a={0.55} />
      <CityClock x={960} y={850} at={t(361.8)} city="ИНДИЯ" time="14:30" size={80} anchor="center" /></>}>
      <Footage src="pn/c4_india.mp4" scale={[1.05, 1.1]} pan={[[0, 0], [-16, 0]]} vignette={0} />
      {/* editor pass: shop signs with Latin names / a logo billboard (left and centre) */}
      <BrandBlur keys={[[-10, 470, 320, 600, 300, 0], [80, 450, 320, 600, 300, 0]]} blur={16} />
      <BrandBlur keys={[[-10, 865, 300, 250, 300, 0], [80, 845, 300, 250, 300, 0]]} blur={16} />
    </PnGrade>
  );
};

// 4.15 «Если уроки там ещё идут, то по нашей грубой модели за партами около 900 миллионов,» — a pupil's hand writing (real, no face).
// Kicker on «Если» (364.16); «≈ 900 млн» on «900» (368.90); tag «ГРУБАЯ МОДЕЛЬ» on «грубой» (366.74).
const Lessons: React.FC = () => {
  const t = T("4.15");
  return (
    <PnGrade look="day" id="g415" top={<><Darken side="right" a={0.72} />
      <Kicker text="ЕСЛИ УРОКИ ЕЩЁ ИДУТ" x={1000} y={170} at={t(364.1)} size={64} color={PN.work} />
      <Tag text="НАША ГРУБАЯ МОДЕЛЬ" x={1000} y={290} at={t(366.6)} size={46} dot={PN.life} />
      <BigNumber n="≈ 900 млн" x={1000} y={440} at={t(368.8)} size={140} label="учеников сейчас за партами" labelSize={44} labelWidth={700} /></>}>
      <Footage src="pn/c4_writing.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 4.16 «если уже закончились, чуть больше полумиллиарда.» — school shoes stream out (real, feet only). Kicker on «если» (370.56);
// the old number stays small and struck; «≈ 0,55 млрд» on «полумиллиарда» (372.52).
const Bell: React.FC = () => {
  const t = T("4.16");
  return (
    <PnGrade look="day" id="g416" top={<><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,8,14,.8) 0%, rgba(5,8,14,.55) 55%, rgba(5,8,14,0) 85%)" }} />
      <Kicker text="ЕСЛИ УЖЕ ЗАКОНЧИЛИСЬ" x={120} y={110} at={t(370.5)} size={64} color={PN.under} />
      <div style={{ position: "absolute", left: 120, top: 210, fontFamily: FONT.head, fontWeight: 900, fontSize: 80, color: "rgba(255,255,255,.55)" }}>≈ 900 млн</div>
      <Strike x={110} y={252} w={420} at={t(371.0)} color={PN.care} thick={14} />
      <BigNumber n="≈ 0,55 млрд" x={120} y={350} at={t(372.4)} size={170} label="за партами: чуть больше полумиллиарда" labelSize={44} labelWidth={900} /></>}>
      <Footage src="pn/c4_feet.mp4" scale={[1.04, 1.08]} vignette={0} />
    </PnGrade>
  );
};

// 4.17 SP16 «Разница больше 300 миллионов, почти целые Соединённые Штаты, и всё решает расписание уроков.» — two bars (≈ 0,9 / ≈ 0,55 млрд)
// from frame 0; the gap glows and «> 300 млн» on «300» (374.68); the gap flies into a dot-USA on «Соединённые» (376.74) «≈ США»;
// caption on «расписание» (378.94).
const Usa: React.FC = () => {
  const t = T("4.17"); const f = useCurrentFrame();
  const gap = interpolate(f, [t(374.4), t(374.9)], [0, 1], clamp);
  const fly = interpolate(f, [t(376.3), t(376.9)], [0, 1], { ...clamp, easing: ease.inOut });
  const H = 560, s = H / 0.9;
  return (
    <PnGrade look="map" id="g417">
      <PnBg glow={[40, 50]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 204], [1, 1.03], clamp)})` }}>
        <Kicker text="РАЗНИЦА" x={140} y={100} at={-6} size={56} color={PN.work} />
        {[["УРОКИ ИДУТ", 0.9, PN.work], ["ЗАКОНЧИЛИСЬ", 0.55, PN.under]].map(([l, v, c], i) => (
          <div key={i} style={{ position: "absolute", left: 160 + i * 400, top: 260 + H - (v as number) * s, width: 220, height: (v as number) * s, background: c as string, borderRadius: "14px 14px 0 0",
            opacity: 0.9 }}>
            <div style={{ position: "absolute", bottom: -70, width: 380, left: -80, textAlign: "center", fontFamily: FONT.head, fontWeight: 800, fontSize: 40, color: "#fff" }}>{l as string}</div>
          </div>
        ))}
        <div style={{ position: "absolute", left: 560 + fly * 450, top: 260 + fly * 120, width: 220, height: 0.35 * s, border: `5px dashed ${PN.life}`, borderRadius: 14,
          background: `rgba(242,193,78,${0.25 * gap})`, opacity: gap * (1 - fly), boxShadow: `0 0 ${40 * gap}px ${PN.life}` }} />
        <BigNumber n="> 300 млн" x={1300} y={150} at={t(374.6)} size={150} anchor="center" label="разница — почти целые США" labelSize={42} labelWidth={700} color={PN.life} />
        <UsaDots x={960} y={420} w={760} at={t(376.6)} color={PN.life} dot={10} />
        <Caption text="ПОЧТИ ЦЕЛЫЕ США" x={1340} y={860} at={t(376.8)} size={72} width={900} anchor="center" hl="США" hlColor={PN.life} out={t(378.6)} />
        <Caption text="ВСЁ РЕШАЕТ РАСПИСАНИЕ" x={1340} y={860} at={t(378.85)} size={72} width={900} anchor="center" hl="РАСПИСАНИЕ" hlColor={PN.work} />
      </AbsoluteFill>
    </PnGrade>
  );
};

// 4.18 «А 273 миллиона детей и подростков не ходят в школу вовсе.» — an empty swing (real). «273 млн» on «273» (381.06).
const OutSchool: React.FC = () => {
  const t = T("4.18");
  return (
    <PnGrade look="day" id="g418" top={<><Darken side="left" a={0.72} />
      <BigNumber n="273 млн" x={140} y={300} at={t(380.95)} size={200} label="детей и подростков не ходят в школу вовсе (ЮНЕСКО, 2024)" labelSize={44} labelWidth={760} /></>}>
      <Footage src="pn/c4_swing.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 4.19 «По данным ЮНЕСКО, их число растёт уже седьмой год подряд.» — 7 rising bars (2018…2024); kicker on «растёт» (387.70);
// «7-Й ГОД ПОДРЯД» on «седьмой» (388.38).
const Seven: React.FC = () => {
  const t = T("4.19"); const f = useCurrentFrame();
  return (
    <PnGrade look="map" id="g419">
      <PnBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 124], [1, 1.04], clamp)})` }}>
        <Kicker text="ДЕТЕЙ ВНЕ ШКОЛЫ · ЮНЕСКО" x={960} y={110} at={-6} size={52} anchor="center" />
        <GrowBars x={150} y={260} at={t(386.0)} n={7} h={500} bw={100} gap={30} color={PN.care} labels={["2018", "2019", "2020", "2021", "2022", "2023", "2024"]} />
        <Caption text="РАСТЁТ 7-Й ГОД ПОДРЯД" x={1780} y={420} at={t(388.3)} size={96} width={640} anchor="right" hl="7-Й ГОД" hlColor={PN.care} />
      </AbsoluteFill>
    </PnGrade>
  );
};

// 4.20 «Одна из главных причин: быстрый рост населения,» — a crowded West African street market (real, faces in passing). Kicker on «Одна»
// (389.52 → frame 0), caption on «рост» (392.14).
const Growth: React.FC = () => {
  const t = T("4.20");
  return (
    <PnGrade look="day" id="g420" top={<><Darken side="bottom" a={0.6} />
      <Kicker text="ОДНА ИЗ ГЛАВНЫХ ПРИЧИН" x={960} y={760} at={t(390.3)} size={50} anchor="center" color={PN.life} />
      <Caption text="БЫСТРЫЙ РОСТ НАСЕЛЕНИЯ" x={960} y={840} at={t(391.5)} size={96} width={1760} anchor="center" hl="РОСТ" hlColor={PN.life} /></>}>
      <Footage src="pn/c4_africa_street.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 4.21 «особенно в Африке к югу от Сахары.» — green hills with a village far below (real). Tag on «Африке» (394.00); П2 flash at the end.
const Sahara: React.FC = () => {
  const t = T("4.21");
  return (
    <PnGrade look="day" id="g421" top={<><Darken side="bottom" a={0.55} />
      <Caption text="АФРИКА К ЮГУ ОТ САХАРЫ" x={960} y={840} at={t(393.8)} size={96} width={1760} anchor="center" hl="К ЮГУ ОТ САХАРЫ" hlColor={PN.life} /></>}>
      <Footage src="pn/c4_africa_hills.mp4" scale={[1.04, 1.12]} pan={[[0, 0], [-30, 0]]} vignette={0} />
    </PnGrade>
  );
};

export const SCENES: Record<string, React.FC> = {
  card: Card, works: Works, zone: Zone, lagos: Lagos, moscow: Moscow, shanghai: Shanghai, americas: Americas, farmer: Farmer, vendor: Vendor, build: Build,
  nocontract: NoContract, field: Field, class: Class, pupils: Pupils, india: India, lessons: Lessons, bell: Bell, usa: Usa, outschool: OutSchool, seven: Seven,
  growth: Growth, sahara: Sahara,
};
