import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { NdBg, NdGrade } from "../../../lib/nd/Grade";
import { JobAd } from "../../../lib/nd/JobAd";
import { DeleteKey } from "../../../lib/nd/DeleteKey";
import { IconChip } from "../../../lib/nd/Icons";
import { BigNumber, Caption, CitationCard, Counter, Kicker, Tag } from "../../../lib/nd/Type";
import { FONT } from "../../../lib/theme";
import { ND, clamp, ease } from "../../../lib/nd/theme";

// THE AD: one layout used by 0.02 and 0.04 (same place, same size → the erase reads as the same paper). Our own drawing, no logos.
export const AD = { x: 150, y: 200, role: "Менеджер проектов", lines: ["Опыт работы от 2 лет", "Уверенный пользователь ПК", "Ответственность"] };

// 0.02 «И видите строчку: «Высшее образование обязательно». Диплома у вас нет.» — the ad is on screen from frame 0; the key line lights up
// crimson on «высшее» (4.90 s → local 51); ДИПЛОМ chip lands on «Диплома» (7.60 → 132) and is crossed on «нет» (8.60 → 162). Slow push.
export const Ad: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 186], [1, 1.05], clamp);
  return (
    <NdGrade look="ad" id="g02">
      <NdBg glow={[35, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "30% 45%" }}>
        <JobAd x={AD.x} y={AD.y} at={-12} role={AD.role} lines={AD.lines} hlAt={49} />
        <IconChip name="diploma" label="ДИПЛОМ" x={1530} y={470} at={130} size={180} color={ND.twin} gone={160} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 0.04 «эту строчку стёрли.» — the same ad (same place); the line is backspaced on «стёрли» (11.34 → local 20) and collapses; the ⌫ key presses.
export const Erase: React.FC = () => (
  <NdGrade look="ad" id="g04">
    <NdBg glow={[35, 45]} />
    <AbsoluteFill style={{ transform: "scale(1.05)", transformOrigin: "30% 45%" }}>
      <JobAd x={AD.x} y={AD.y} at={-30} role={AD.role} lines={AD.lines} hlAt={-30} eraseAt={18} eraseDur={16} />
      <DeleteKey x={1530} y={520} at={-12} press={[16, 23, 30]} size={260} />
    </AbsoluteFill>
  </NdGrade>
);

// 0.07 «Только те устроились туда, где диплом не спрашивали никогда. И разница держалась минимум пять лет.» — two small ads: LEFT the line is
// struck («ТУТ СТРОЧКУ СТЁРЛИ», green), RIGHT an ad that never had it («ТУТ ЕЁ НЕ БЫЛО НИКОГДА» on «никогда» 23.98 → 99). Under them a 5-year
// ruler: ticks 1…5 on «разница держалась минимум 5 лет» (132…176), green gap between the two lines grows; МИНИМУМ 5 ЛЕТ (178).
export const Two: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 215], [1, 1.04], clamp);
  const yr = (i: number) => 132 + i * 11;
  const g = interpolate(f, [130, 178], [0, 1], { ...clamp, easing: ease.inOut });
  return (
    <NdGrade look="ad" id="g07" top={<Kicker text="МИНИМУМ 5 ЛЕТ" x={960} y={905} at={178} size={64} color={ND.open} anchor="center" />}>
      <NdBg glow={[50, 40]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Tag text="ТУТ СТРОЧКУ СТЁРЛИ" x={160} y={130} at={-10} size={46} dot={ND.open} />
        <JobAd x={160} y={210} at={-12} scale={0.62} rot={-1} role={AD.role} lines={AD.lines} strikeAt={-10} />
        <Tag text="ТУТ ЕЁ НЕ БЫЛО НИКОГДА" x={1030} y={130} at={97} size={46} dot={ND.twin} />
        <JobAd x={1030} y={210} at={4} scale={0.62} rot={1} role="Менеджер проектов" lines={["Опыт работы от 2 лет", "Уверенный пользователь ПК", "Ответственность"]} noKey />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <line x1={200} y1={760} x2={1720} y2={760} stroke="rgba(255,255,255,.35)" strokeWidth={4} opacity={interpolate(f, [120, 130], [0, 1], clamp)} />
          <line x1={200} y1={760} x2={200 + 1520 * g} y2={760 - 60 * g} stroke={ND.open} strokeWidth={8} strokeLinecap="round" />
          {[1, 2, 3, 4, 5].map((n, i) => {
            const k = interpolate(f, [yr(i), yr(i) + 6], [0, 1], { ...clamp, easing: ease.back });
            const x = 200 + 304 * (i + 1);
            return <g key={n} opacity={k}><line x1={x} y1={745} x2={x} y2={775} stroke="#fff" strokeWidth={4} />
              <text x={x} y={830} fill="#fff" fontFamily={FONT.head} fontWeight={800} fontSize={44} textAnchor="middle">{n}</text></g>;
          })}
        </svg>
      </AbsoluteFill>
    </NdGrade>
  );
};

// 0.09 «исследование в одном из журналов «Нэйчер». Почти полмиллиона наймов в США за 10 с лишним лет.» — paper citation card from frame 0
// (Russian only, no masthead); counter 446 500 rolls on «полмиллиона» (33.44 → local 88); «10+ ЛЕТ ДАННЫХ» on «10 с лишним» (35.78 → 158).
export const Study: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 200], [1, 1.04], clamp);
  return (
    <NdGrade look="ad" id="g09">
      <NdBg glow={[60, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <CitationCard x={130} y={190} at={-12} w={900} kicker="ИССЛЕДОВАНИЕ · 2026" big="Не мнение, а данные"
          lines={["научный журнал из семьи «Нэйчер»", "3 исследователя из США", "вакансии + данные переписи"]} />
        <Counter to={446500} a={86} b={124} x={1140} y={300} size={150} label="наймов в США, 2011–2021" labelSize={44} />
        <Tag text="10+ ЛЕТ ДАННЫХ" x={1140} y={600} at={156} size={52} dot={ND.open} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 0.11 «Строчку компании убирали. А вот брать людей без диплома больше почти не стали.» — the ad (scale .8) on the left: the line is backspaced
// on «убирали» (41.20 → 18) and a green ✓ tag «СТРОЧКУ УБРАЛИ» lands (40); on the right a DOOR chip, still shut; on «брать людей» (43.28 → 83)
// the door gets a crimson ✕ … on «почти не стали» (45.42 → 146) the kicker «А БРАТЬ ПОЧТИ НЕ СТАЛИ».
export const Door: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 177], [1, 1.04], clamp);
  return (
    <NdGrade look="ad" id="g11" top={<Kicker text="А БРАТЬ БОЛЬШЕ ПОЧТИ НЕ СТАЛИ" x={960} y={900} at={144} size={64} color={ND.line} anchor="center" />}>
      <NdBg glow={[50, 45]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <JobAd x={140} y={120} at={-12} scale={0.8} role={AD.role} lines={AD.lines} hlAt={-12} eraseAt={14} eraseDur={14} />
        <Tag text="СТРОЧКУ УБРАЛИ" x={160} y={750} at={38} size={52} dot={ND.open} />
        <IconChip name="door" label="ДВЕРЬ" x={1460} y={430} at={-10} size={230} color={ND.twin} gone={86} />
      </AbsoluteFill>
    </NdGrade>
  );
};

// 0.14 «Сколько эта строчка стоит в рублях?» — the key line as a torn paper strip, a gold «? ₽» lands on «рублях» (58.38 → local 58).
export const Price: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 80], [1, 1.05], clamp);
  return (
    <NdGrade look="ad" id="g14" top={<Caption text="СКОЛЬКО СТОИТ ЭТА СТРОЧКА?" x={960} y={170} at={-6} size={88} width={1760} anchor="center" hl="СТОИТ" />}>
      <NdBg glow={[50, 55]} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <div style={{ position: "absolute", left: 230, top: 470, padding: "34px 60px", transform: "rotate(-2deg)", background: `linear-gradient(170deg, ${ND.paper}, ${ND.paperShade})`,
          borderRadius: 8, boxShadow: "0 30px 70px rgba(0,0,0,.55)", fontFamily: FONT.head, fontWeight: 800, fontSize: 64, color: ND.ink, whiteSpace: "nowrap",
          borderBottom: `8px solid ${ND.line}` }}>Высшее образование обязательно</div>
        <BigNumber n="? ₽" x={1560} y={640} at={56} size={170} anchor="center" color={ND.rub} />
      </AbsoluteFill>
    </NdGrade>
  );
};
