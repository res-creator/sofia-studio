import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { BrandBlur } from "../../../lib/bt/BrandBlur";
import { OutlineText } from "../../../lib/OutlineText";
import { AsGrade, ScreenBg } from "../../../lib/as/Grade";
import { TokenHex, TokenMeter } from "../../../lib/as/Meter";
import { PriceTag, Stamp } from "../../../lib/as/Money";
import { AsChapterCard, BigNumber, Caption, Kicker, Tag } from "../../../lib/as/Type";
import { AS, clamp, ease, rng } from "../../../lib/as/theme";
import { FONT } from "../../../lib/theme";
import { Chip, Darken, Receipt } from "../../../lib/as/a/Kit";

// Chapter 3 «СКОЛЬКО ЭТО В РУБЛЯХ». Frames are shot-local (event = word frame − shot start; see timeline.ts). Numbers = calc/calc_out.txt
// (прайсы 30.11.2026, курс ЦБ, смесь ¾ чтение / ¼ запись, без скидки за кэш).

const Card: React.FC = () => <AsChapterCard number="3" title="Сколько это в рублях" size={96} bg={<Footage src="as/c3_coin.mp4" startFrom={100} vignette={0} />} />;

// 3.02 «Цены на токены открыты. Мы всё посчитали по прайсам на 30 ноября этого года.» — calculator + hands (real).
const Calc: React.FC = () => (
  <AsGrade look="paper" id="a302" top={<>
    <Darken side="left" a={0.6} />
    <Kicker text="ЦЕНЫ ОТКРЫТЫ" x={140} y={140} at={0} size={80} color={AS.rub} />
    <Caption text="МЫ ВСЁ ПОСЧИТАЛИ" x={140} y={260} at={52} size={84} width={1200} />
    <Tag text="ПРАЙСЫ НА 30.11.2026 · КУРС ЦБ" x={140} y={860} at={110} size={50} dot={AS.rub} />
  </>}>
    <Footage src="as/c3_calc.mp4" scale={[1.45, 1.5]} pan={[[-300, 150], [-330, 150]]} vignette={0} />
  </AsGrade>
);

/** One bar split ¾ (reads, teal) / ¼ (writes, white) — the price mix we assume. */
const SplitBar: React.FC<{ x: number; y: number; w: number; at: number }> = ({ x, y, w, at }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [at, at + 18], [0, 1], { ...clamp, easing: ease.out });
  const b = interpolate(f, [at + 14, at + 28], [0, 1], { ...clamp, easing: ease.out });
  const lab = (t: string, l: number, wd: number, o: number, col: string) => <div style={{ position: "absolute", left: l, top: 170, width: wd, textAlign: "center", opacity: o,
    fontFamily: FONT.head, fontWeight: 900, fontSize: 66, color: col }}>{t}</div>;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 260 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: 140, borderRadius: 70, background: "rgba(4,10,14,.78)", border: "3px solid rgba(255,255,255,.22)" }} />
      <div style={{ position: "absolute", left: 12, top: 12, width: (w * 0.75 - 18) * a, height: 116, borderRadius: "58px 0 0 58px", background: AS.token, boxShadow: `0 0 30px ${AS.tokenGlow}` }} />
      <div style={{ position: "absolute", left: w * 0.75 + 4, top: 12, width: (w * 0.25 - 16) * b, height: 116, borderRadius: "0 58px 58px 0", background: "#E9EEF2" }} />
      {lab("¾ ЧИТАЕТ", 0, w * 0.75, a, AS.token)}{lab("¼ ПИШЕТ", w * 0.75, w * 0.25, b, "#fff")}
    </div>
  );
};
// 3.03 «Скидки за повторно прочитанный текст не считаем, поэтому реальный счёт обычно меньше.»
const Split: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="a303" top={<>
      <Tag text="БЕЗ СКИДКИ ЗА ПОВТОР" x={140} y={160} at={0} size={52} dot={AS.burn} />
      <Caption text="РЕАЛЬНЫЙ СЧЁТ ОБЫЧНО МЕНЬШЕ" x={140} y={800} at={112} size={84} width={1640} hl="МЕНЬШЕ" />
    </>}>
      <ScreenBg glow={[50, 50]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 185], [1, 1.04], clamp)})` }}>
        <SplitBar x={140} y={390} w={1640} at={18} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 3.04 «На одной из самых дешёвых китайских моделей неделя обошлась бы примерно в 2000 рублей, если работать ночью по льготному тарифу.»
const Night: React.FC = () => (
  <AsGrade look="city" id="a304" top={<>
    <Darken side="left" a={0.55} />
    <Kicker text="ОДНА ИЗ САМЫХ ДЕШЁВЫХ" x={140} y={140} at={28} size={64} />
    <Kicker text="КИТАЙСКИХ МОДЕЛЕЙ" x={140} y={222} at={36} size={64} color={AS.token} />
    <PriceTag x={900} y={420} at={126} price="≈ 2 160 ₽" w={620} size={120} label="неделя нормы" />
    <Tag text="НОЧЬЮ · ЛЬГОТНЫЙ ТАРИФ" x={140} y={880} at={184} size={52} dot={AS.token} />
  </>}>
    <Footage src="as/c3_night.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
  </AsGrade>
);

// 3.05 «Днём вдвое дороже. А» — the city by day (real) + × 2.
const Day: React.FC = () => (
  <AsGrade look="campus" id="a305" top={<Stamp text="ДНЁМ × 2" x={960} y={420} at={2} size={130} color={AS.rub} />}>
    <Footage src="as/c3_day.mp4" scale={[1.04, 1.08]} vignette={0}><Darken a={0.25} /></Footage>
  </AsGrade>
);

// 3.06 SP8 «на флагманской модели одной американской компании больше 130 тысяч рублей в неделю. Разница в 60 раз.»
const Flagship: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="a306" top={<>
      <Kicker text="ФЛАГМАН АМЕРИКАНСКОЙ КОМПАНИИ" x={140} y={120} at={44} size={60} color={AS.rub} />
      <BigNumber n="× 60" label="разница" x={140} y={700} at={212} size={190} labelSize={52} />
    </>}>
      <ScreenBg glow={[55, 45]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 248], [1, 1.04], clamp)})` }}>
        <PriceTag x={160} y={380} at={-12} price="≈ 2 160 ₽" w={440} size={76} label="дешёвая, ночью" rot={-6} out={200} />
        <PriceTag x={760} y={330} at={95} price="≈ 131 600 ₽" w={760} size={124} gold label="флагман · неделя" rot={-3} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 3.07 «Как одна и та же дорога на автобусе» — a city bus (real, no operator logo readable).
const Bus: React.FC = () => (
  <AsGrade look="campus" id="a307" top={<>
    <Darken side="bottom" a={0.55} />
    <Kicker text="ОДНА И ТА ЖЕ ДОРОГА" x={140} y={140} at={0} size={66} />
    <Caption text="НА АВТОБУСЕ" x={140} y={860} at={44} size={96} width={1200} hl="АВТОБУСЕ" hlColor={AS.rub} />
  </>}>
    <Footage src="as/c3_bus.mp4" scale={[1.06, 1.1]} vignette={0} />
  </AsGrade>
);

// 3.08 «или на вертолёте.» — a helicopter far below over ice (real).
const Heli: React.FC = () => (
  <AsGrade look="campus" id="a308" top={<>
    <Caption text="ИЛИ НА ВЕРТОЛЁТЕ" x={140} y={860} at={4} size={96} width={1400} hl="ВЕРТОЛЁТЕ" hlColor={AS.rub} />
  </>}>
    <Footage src="as/c3_heli.mp4" scale={[1.35, 1.45]} pan={[[60, 0], [40, 0]]} vignette={0} />
  </AsGrade>
);

// 3.09 «Студентам в Хэфэе, например, дают китайские модели.» — a Chinese city at dusk (real, generic) + tag ХЭФЭЙ.
const Hefei: React.FC = () => (
  <AsGrade look="city" id="a309" top={<>
    <Darken side="bottom" a={0.6} />
    <Tag text="ХЭФЭЙ" x={140} y={180} at={18} size={56} dot={AS.token} />
    <Chip text="КИТАЙСКИЕ МОДЕЛИ" x={140} y={820} at={66} size={64} />
  </>}>
    <Footage src="as/c3_city.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

// 3.10 «А разработчик из Чунцина по фамилии Се показал журналистам свой счёт.» — Chongqing at night (real).
const Chongqing: React.FC = () => (
  <AsGrade look="city" id="a310" top={<>
    <Darken side="bottom" a={0.65} />
    <Tag text="ЧУНЦИН" x={140} y={180} at={30} size={56} dot={AS.token} />
    <Kicker text="РАЗРАБОТЧИК ПО ФАМИЛИИ СЕ" x={140} y={760} at={52} size={64} />
    <Caption text="ПОКАЗАЛ СВОЙ СЧЁТ" x={140} y={850} at={94} size={96} width={1400} hl="СЧЁТ" hlColor={AS.rub} />
  </>}>
    <Footage src="as/c3_chongqing.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
  </AsGrade>
);

// 3.11 «14 миллионов токенов обошлись ему меньше, чем в 50 рублей. Почти весь текст шёл со скидкой за повторное чтение.» — our receipt.
const ReceiptShot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AsGrade look="screen" id="a311" top={<>
      <Stamp text="СКИДКА ЗА ПОВТОР" x={1460} y={820} at={186} size={64} color={AS.token} rot={-10} />
    </>}>
      <ScreenBg glow={[50, 45]} />
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 252], [1, 1.05], clamp)})` }}>
        <Receipt x={560} y={150} at={-14} w={800} title="СЧЁТ РАЗРАБОТЧИКА"
          rows={[{ l: "токенов", r: "14 000 000", at: 0 }, { l: "итого", r: "< 50 ₽", at: 100, hl: true }]}
          foot={{ text: "почти всё со скидкой за повторное чтение", at: 180 }} />
      </AbsoluteFill>
    </AsGrade>
  );
};

// 3.12 «Недельная норма стоила бы около 300, но это счёт одного человека.» — a coin on a table (real) + ≈ 300 ₽.
const Coin: React.FC = () => (
  <AsGrade look="paper" id="a312" top={<>
    <Darken side="left" a={0.6} />
    <BigNumber n="≈ 300 ₽" label="недельная норма по этому счёту" x={140} y={260} at={62} size={190} labelSize={50} labelWidth={1100} />
    <Tag text="НО ЭТО СЧЁТ ОДНОГО ЧЕЛОВЕКА" x={140} y={860} at={90} size={52} dot={AS.burn} />
  </>}>
    <Footage src="as/c3_coin.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

// 3.13 «А теперь ваша стипендия. Минимальная академическая с 1 сентября этого года 2296 рублей в месяц.» — a snowy park walk (real, backs)
// + the gold stipend tag on «2296».
const Stipend: React.FC = () => (
  <AsGrade look="campus" id="a313" top={<>
    <Darken side="left" a={0.55} />
    <Kicker text="А ТЕПЕРЬ ВАША СТИПЕНДИЯ" x={140} y={140} at={16} size={70} color={AS.rub} />
    <Tag text="МИНИМАЛЬНАЯ АКАДЕМИЧЕСКАЯ" x={140} y={290} at={60} size={50} dot={AS.rub} />
    <PriceTag x={980} y={440} at={164} price="2 296 ₽" w={640} size={140} gold label="в месяц · с 01.09.2026" />
  </>}>
    <Footage src="as/c3_winter.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

// 3.14 SP9 «На дешёвой китайской модели по ночному тарифу это примерно одна шанхайская неделя. Ваш месяц равен их неделе. Днём хватит на
// полнедели.» — the stipend tag pours into the weekly meter: full week (night) → half (day). calc: 7,4 / 3,7 дня.
const Fill: React.FC = () => {
  const f = useCurrentFrame();
  const R = rng(4);
  const coins = Array.from({ length: 14 }, (_, i) => [i, R()]);
  return (
    <AsGrade look="screen" id="a314" top={<>
      <Kicker text="ДЕШЁВАЯ МОДЕЛЬ · НОЧЬЮ" x={140} y={410} at={4} size={56} color={AS.token} out={222} />
      <Kicker text="ДНЁМ" x={140} y={410} at={228} size={56} color={AS.rub} />
      <Caption text="ВАШ МЕСЯЦ = ИХ НЕДЕЛЯ" x={140} y={790} at={160} size={96} width={1640} hl="ИХ НЕДЕЛЯ" out={220} />
      <Caption text="ДНЁМ ХВАТИТ НА ПОЛНЕДЕЛИ" x={140} y={790} at={230} size={96} width={1640} hl="ПОЛНЕДЕЛИ" hlColor={AS.rub} />
    </>}>
      <ScreenBg glow={[40, 50]} />
      <PriceTag x={140} y={170} at={-12} price="2 296 ₽" w={460} size={92} gold label="ваш месяц" />
      <TokenMeter x={140} y={500} w={1640} h={120} at={-10} keys={[[14, 0], [140, 1], [226, 1], [250, 0.5]]} count={false} days />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {coins.map(([i, r]) => {
          const t0 = 14 + i * 9; const t = interpolate(f, [t0, t0 + 16], [0, 1], { ...clamp, easing: ease.in }); if (t <= 0 || t >= 1) return null;
          const x1 = 420, y1 = 300, x2 = 200 + (i / 13) * 1500, y2 = 560;
          return <g key={i} transform={`translate(${x1 + (x2 - x1) * t},${y1 + (y2 - y1) * t - Math.sin(Math.PI * t) * (120 + 60 * r)})`}>
            <circle r={18} fill={AS.rub} stroke="#FFE7A6" strokeWidth={2} /><text y={7} textAnchor="middle" fontFamily={FONT.head} fontWeight={900} fontSize={20} fill={AS.rubDeep}>₽</text></g>;
        })}
      </svg>
    </AsGrade>
  );
};

// 3.15 «А на американском флагмане меньше, чем на 2 %.» — calculator (2nd trim) + a sliver of the meter.
const Sliver: React.FC = () => (
  <AsGrade look="paper" id="a315" top={<>
    <Darken a={0.62} />
    <Kicker text="АМЕРИКАНСКИЙ ФЛАГМАН" x={140} y={140} at={10} size={66} color={AS.rub} />
    <BigNumber n="< 2 %" label="недельной нормы на всю стипендию" x={140} y={250} at={72} size={190} labelSize={50} labelWidth={1200} />
    <TokenMeter x={140} y={700} w={1640} h={110} at={-10} keys={[[20, 0], [60, 0.0174]]} count={false} />
  </>}>
    <Footage src="as/c3_calc2.mp4" scale={[1.45, 1.5]} pan={[[-330, 150], [-300, 150]]} vignette={0} />
  </AsGrade>
);

// 3.16 «Выходит, студенты в Шанхае богачи.» — Shanghai river (2nd trim) + token hexes rain lightly.
const Rich: React.FC = () => {
  const f = useCurrentFrame();
  const R = rng(21);
  const drops = Array.from({ length: 22 }, () => [R(), R(), R()]);
  return (
    <AsGrade look="city" id="a316" top={<>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {drops.map(([a, b, c], i) => <TokenHex key={i} x={100 + a * 1720} y={((f * (4 + 4 * c) + b * 1200) % 1240) - 80} r={16 + 16 * c} glow={0.5} opacity={0.75} />)}
      </svg>
      <Darken side="bottom" a={0.55} />
      <Kicker text="СТУДЕНТЫ В ШАНХАЕ" x={140} y={740} at={20} size={66} />
      <Caption text="БОГАЧИ" x={140} y={830} at={56} size={130} width={1200} hl="БОГАЧИ" hlColor={AS.rub} />
    </>}>
      <Footage src="as/c3_bund2.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0}>
        {/* editor pass (Dec 1 2026): neon brand signs softened */}
        <BrandBlur keys={[[0, 686, 330, 100, 200, 0], [31, 710, 320, 100, 200, 0], [62, 736, 320, 100, 200, 0], [85, 756, 318, 100, 200, 0]]} blur={14} />
        <BrandBlur keys={[[0, 1816, 350, 130, 90, 0], [31, 1866, 344, 130, 90, 0], [62, 1890, 340, 130, 90, 0], [85, 1905, 338, 130, 90, 0]]} blur={14} />
      </Footage>
    </AsGrade>
  );
};

// 3.17 «Вопрос, что они делают с этим богатством.» — feet crossing a plaza (real) + a big «?» → П2 flash.
const What: React.FC = () => (
  <AsGrade look="campus" id="a317" top={<>
    <Darken side="left" a={0.5} />
    <Caption text="ЧТО ОНИ ДЕЛАЮТ С ЭТИМ БОГАТСТВОМ?" x={140} y={160} at={-12} size={88} width={1300} hl="БОГАТСТВОМ" hlColor={AS.rub} />
    <OutlineText text="?" size={460} x={1600} y={520} width={500} start={60} dur={10} stroke={10} glow={1} color={AS.token} />
  </>}>
    <Footage src="as/c3_walkers.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </AsGrade>
);

export const SCENES: Record<string, React.FC> = {
  card: Card, calc: Calc, split: Split, night: Night, day: Day, flagship: Flagship, bus: Bus, heli: Heli, hefei: Hefei, chongqing: Chongqing,
  receipt: ReceiptShot, coin: Coin, stipend: Stipend, fill: Fill, sliver: Sliver, rich: Rich, what: What,
};
