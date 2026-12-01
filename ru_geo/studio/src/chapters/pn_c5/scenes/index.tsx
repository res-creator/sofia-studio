import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { PnBg, PnGrade, Darken } from "../../../lib/pn/Grade";
import { CityClock } from "../../../lib/pn/Clock";
import { IconChip } from "../../../lib/pn/Icons";
import { Bars } from "../../../lib/pn/Money";
import { BigNumber, Caption, Kicker, PnChapterCard, Tag } from "../../../lib/pn/Type";
import { PN, clamp, ease } from "../../../lib/pn/theme";
import { FONT } from "../../../lib/theme";
import { atOf } from "../../../lib/pn/b/Kit";
import { SHOTS, FILM_FROM } from "../timeline";

const T = (id: string) => atOf(SHOTS, FILM_FROM, id);

// 5.00 card over the IV drips (blurred; same prepared clip as 5.02, so the corridor clip stays at 2 uses).
const Card: React.FC = () => <PnChapterCard number="5" title="САМЫЕ ТИХИЕ ЦИФРЫ" size={84} bg={<Footage src="pn/c5_drip.mp4" scale={[1.1, 1.12]} vignette={0} />} />;

// 5.01 «Есть люди, которые сейчас ни в дороге, ни на работе.» — an empty corridor, lights overhead, slow push (real, nobody close).
// Caption on «ни в дороге» (400.90).
const Corridor: React.FC = () => {
  const t = T("5.01");
  return (
    <PnGrade look="night" id="g501" top={<><Darken side="bottom" a={0.55} />
      <Caption text="НИ В ДОРОГЕ, НИ НА РАБОТЕ" x={960} y={840} at={t(400.8)} size={96} width={1760} anchor="center" hl="НИ НА РАБОТЕ" hlColor={PN.care} /></>}>
      <Footage src="pn/c5_corridor.mp4" scale={[1.04, 1.16]} vignette={0} filter="brightness(1.35)" />
    </PnGrade>
  );
};

// 5.02 «По нашей грубой оценке, от 18 до 20 миллионов человек лежат в больнице.» — IV drip bottles (real, no people). Hospital chip from frame 0;
// «≈ 18–20 млн» on «18» (405.42); tag «НАША ГРУБАЯ ОЦЕНКА» on «грубой» (404.10).
const Drip: React.FC = () => {
  const t = T("5.02");
  return (
    <PnGrade look="night" id="g502" top={<><Darken side="left" a={0.78} />
      <IconChip name="hospital" x={140} y={210} at={-6} size={110} color={PN.care} anchor="left" />
      <Tag text="НАША ГРУБАЯ ОЦЕНКА" x={340} y={185} at={t(404.0)} size={46} dot={PN.care} />
      <BigNumber n="≈ 18–20 млн" x={140} y={390} at={t(405.35)} size={190} label="человек сейчас лежат в больнице" labelSize={46} labelWidth={900} /></>}>
      <Footage src="pn/c5_drip.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [20, 0]]} vignette={0} />
    </PnGrade>
  );
};

// 5.03 «Мы взяли число коек в мире и заполняемость, как в развитых странах.» — a dark room with a night city window (real, nobody in frame).
// Tag «3,0–3,3 КОЙКИ НА 1000» on «коек» (410.80); «× 72 % ЗАПОЛНЯЕМОСТЬ» on «заполняемость» (412.12); source line.
const Calc: React.FC = () => {
  const t = T("5.03");
  return (
    <PnGrade look="night" id="g503" top={<><Darken side="bottom" a={0.7} />
      <Kicker text="КАК МЫ СЧИТАЛИ" x={140} y={500} at={t(409.8)} size={50} color={PN.care} />
      <Tag text="3,0–3,3 КОЙКИ НА 1000 ЖИТЕЛЕЙ" x={140} y={650} at={t(410.7)} size={56} dot={PN.care} />
      <Tag text="× 72 % ЗАПОЛНЯЕМОСТЬ, КАК В РАЗВИТЫХ СТРАНАХ" x={140} y={770} at={t(412.0)} size={56} dot={PN.care} />
      <div style={{ position: "absolute", left: 140, top: 890, fontFamily: FONT.head, fontWeight: 700, fontSize: 38, color: "rgba(255,255,255,.7)" }}>
        Всемирный банк (2019–2021), ОЭСР (2023) · наш расчёт</div></>}>
      <Footage src="pn/c5_window.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0} filter="brightness(1.25)" />
    </PnGrade>
  );
};

// 5.04 SP17 «И койки на планете распределены очень неровно. В Японии их больше 12 на тысячу жителей, а в Чаде и Нигере меньше одной.» —
// 2D: kicker from frame 0, «НЕРОВНО» on «неровно» (417.44); Japan bar grows on «12» (419.30), Chad/Niger bar (a sliver) on «одной» (422.34).
const Beds: React.FC = () => {
  const t = T("5.04"); const f = useCurrentFrame();
  return (
    <PnGrade look="map" id="g504">
      <PnBg glow={[45, 55]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 266], [1, 1.04], clamp)})` }}>
        <Kicker text="КОЕК НА 1000 ЖИТЕЛЕЙ" x={140} y={110} at={-6} size={52} color={PN.care} />
        <Caption text="ОЧЕНЬ НЕРОВНО" x={140} y={180} at={t(416.3)} size={96} width={1100} hl="НЕРОВНО" hlColor={PN.care} />
        <Bars x={1080} y={180} at={-6} max={13} h={600} bw={260} gap={160} items={[
          { label: "ЯПОНИЯ · 2022", v: 12.6, text: "> 12", color: PN.care, at: t(419.2) },
          { label: "ЧАД, НИГЕР · 2020", v: 0.3, text: "< 1", color: PN.care, at: t(422.2) },
        ]} />
        <IconChip name="hospital" label="ВСЕМИРНЫЙ БАНК" x={430} y={620} at={-4} size={150} color={PN.care} />
      </AbsoluteFill>
    </PnGrade>
  );
};

// 5.05 «В Чикаго, 3 часа ночи, медсестра идёт по тихому коридору, а в Дели половина третьего дня и дневной обход.» — split frame: the
// night corridor (left, from frame 0) + ЧИКАГО 03:00 on «Чикаго» (424.24); the day half wipes in before «Дели» (428.52): a nurse at the
// monitors seen from behind + ДЕЛИ 14:30. Ends 2.3 s after the voice → П2 flash.
const Split: React.FC = () => {
  const t = T("5.05"); const f = useCurrentFrame();
  const w = interpolate(f, [t(428.1), t(428.5)], [0, 1], { ...clamp, easing: ease.inOut });
  const half = 1920 - 960 * w;
  return (
    <PnGrade look="map" id="g505" top={<>
      {w > 0 && <div style={{ position: "absolute", left: half - 2, top: 0, width: 4, height: 1080, background: "rgba(255,255,255,.85)", boxShadow: "0 0 18px rgba(255,255,255,.6)" }} />}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(2,4,10,0) 60%, rgba(2,4,10,.75) 100%)" }} />
      <CityClock x={140} y={900} at={t(424.15)} city="ЧИКАГО" time="03:00" night size={60} />
      <Tag text="ТИХИЙ КОРИДОР" x={140} y={780} at={t(427.0)} size={46} dot={PN.sleep} />
      {w > 0 && <CityClock x={1100} y={900} at={t(428.45)} city="ДЕЛИ" time="14:30" size={60} />}
      {w > 0 && <Tag text="ДНЕВНОЙ ОБХОД" x={1100} y={780} at={t(430.4)} size={46} dot={PN.life} />}
    </>}>
      <AbsoluteFill style={{ clipPath: `inset(0 ${1920 - half}px 0 0)` }}>
        <AbsoluteFill style={{ transform: `translateX(${-240 * w}px)`, filter: "saturate(0.7) hue-rotate(10deg)" }}>
          <Footage src="pn/c5_corridor.mp4" startFrom={40} rate={0.5} scale={[1.12, 1.18]} vignette={0} filter="brightness(1.3)" />
        </AbsoluteFill>
      </AbsoluteFill>
      <Sequence from={t(428.1)}><AbsoluteFill style={{ clipPath: `inset(0 0 0 ${half}px)` }}>
        <AbsoluteFill style={{ transform: "translateX(560px)" }}>
          <Footage src="pn/c5_rounds.mp4" scale={[1.3, 1.34]} pan={[[180, 0], [160, 0]]} vignette={0} />
        </AbsoluteFill>
      </AbsoluteFill></Sequence>
      {/* editor pass: the monitor maker's logo (top bezel) */}
      <BrandBlur keys={[[238, 1005, 55, 140, 70, 0], [246, 1020, 55, 140, 70, 0], [270, 1075, 55, 140, 70, 0], [294, 1135, 55, 140, 70, 0], [305, 1160, 55, 140, 70, 0]]} blur={10} />
    </PnGrade>
  );
};

export const SCENES: Record<string, React.FC> = { card: Card, corridor: Corridor, drip: Drip, calc: Calc, beds: Beds, split: Split };
