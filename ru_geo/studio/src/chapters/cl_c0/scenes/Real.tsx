import { useCurrentFrame } from "remotion";
import { Footage } from "../../../lib/Footage";
import { ClGrade, Darken } from "../../../lib/cl/Grade";
import { BigNumber, Caption, Kicker, OutlineText, Tag } from "../../../lib/cl/Type";
import { Bars } from "../../../lib/cl/Money";
import { CL, kf } from "../../../lib/cl/theme";

// Event frames are LOCAL to each shot = round(word start × 30) − shot start (cashless/words.json).

// 0.01 «Вы стоите на кассе с полной корзиной,» — a shopper with a basket from behind (Coverr «shopping for frozen food», no face).
// Kicker «МЫСЛЕННЫЙ ЭКСПЕРИМЕНТ» from frame 0 (script note: small label in the cold open); caption at the voice start (1.06 → 32).
export const Basket: React.FC = () => (
  <ClGrade look="store" id="g01" top={<>
    <Darken side="bottom" a={0.6} />
    <Kicker text="МЫСЛЕННЫЙ ЭКСПЕРИМЕНТ" x={140} y={110} at={-6} size={52} color={CL.card} />
    <Caption text="ВЫ НА КАССЕ С ПОЛНОЙ КОРЗИНОЙ" x={140} y={820} at={30} size={88} width={1650} hl="ПОЛНОЙ КОРЗИНОЙ" hlColor={CL.cash} />
  </>}>
    <Footage src="cl/c0_basket.mp4" scale={[1.06, 1.12]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </ClGrade>
);

// 0.03 «сзади вздыхает очередь.» — carts and people at the tills from behind (Pixabay 1735, far, no face in focus). Tag on «вздыхает» (6.58 → 17).
export const Queue: React.FC = () => (
  <ClGrade look="store" id="g03" top={<>
    <Darken side="bottom" a={0.6} />
    <Tag text="СЗАДИ ВЗДЫХАЕТ ОЧЕРЕДЬ" x={140} y={900} at={15} size={54} dot={CL.off} />
  </>}>
    <Footage src="cl/c0_queue.mp4" scale={[1.08, 1.14]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(1.05)" />
  </ClGrade>
);

// 0.05 «Так было весной 25-го года в Испании и Португалии. Пропал свет, местами почти на сутки.» — a Spanish street (Pixabay 48686, slowed
// to 0.7); the LIGHT DROPS on «Пропал» (17.30 → 131). Date on «весной» (13.78 → 25); tags on «Пропал» and «почти» (18.90 → 179).
export const Spain: React.FC = () => {
  const f = useCurrentFrame();
  const b = kf(f, [[0, 1.0], [129, 1.0], [141, 0.42], [212, 0.38]]);
  return (
    <ClGrade look="dark" id="g05" top={<>
      <Darken side="left" a={0.6} />
      <BigNumber n="28.04.2025" label="блэкаут в Испании и Португалии" x={140} y={560} at={23} size={150} labelSize={44} labelWidth={1100} />
      <Tag text="ПРОПАЛ СВЕТ" x={140} y={150} at={131} size={52} dot={CL.off} />
      <Tag text="МЕСТАМИ ПОЧТИ НА СУТКИ" x={140} y={240} at={177} size={52} dot={CL.off} />
    </>}>
      <Footage src="cl/c0_spain_street.mp4" rate={0.7} scale={[1.05, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} filter={`brightness(${b}) saturate(${0.6 + 0.4 * b})`} />
    </ClGrade>
  );
};

// 0.07 «А теперь Швеция. 15 лет назад последнюю покупку в магазине наличными оплачивали» — Stockholm old town at dusk (Pixabay 85765,
// trim 0–6 s). Kicker on «Швеция» (26.50 → 18), «15 ЛЕТ НАЗАД» on «15» (27.10 → 36), tag on «последнюю» (28.54 → 79).
export const Sweden: React.FC = () => (
  <ClGrade look="nordic" id="g07" top={<>
    <Darken side="bottom" a={0.6} />
    <Kicker text="А ТЕПЕРЬ ШВЕЦИЯ" x={140} y={110} at={16} size={56} color={CL.card} />
    <Caption text="15 ЛЕТ НАЗАД" x={140} y={760} at={34} size={96} width={1200} hl="15 ЛЕТ" />
    <Tag text="ПОСЛЕДНЯЯ ПОКУПКА: НАЛИЧНЫМИ?" x={140} y={920} at={77} size={50} dot={CL.cash} />
  </>}>
    <Footage src="cl/c0_stockholm.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-30, 0]]} vignette={0} filter="brightness(1.1)" />
  </ClGrade>
);

// 0.08 «40 % шведов. В 25-м году, 5.» — bars over Stockholm by day (Pixabay 8054, darkened): 40 % grows in from frame 0 («40» 32.00 → 3), 5 % on
// «5» (35.18 → 98). Label = SCRIPT big: «оплатили наличными последнюю покупку, Швеция ≈2010 → 2025».
export const Bars2: React.FC = () => (
  <ClGrade look="nordic" id="g08" top={<>
    <Darken side="all" a={0.62} />
    <Bars x={620} y={230} at={-8} max={44} h={470} bw={260} gap={200} items={[
      { label: "≈ 2010", v: 40, text: "40 %", color: CL.cash, at: -6 },
      { label: "2025", v: 5, text: "5 %", color: CL.cash, at: 96 },
    ]} />
    <Tag text="ОПЛАТИЛИ НАЛИЧНЫМИ ПОСЛЕДНЮЮ ПОКУПКУ, ШВЕЦИЯ" x={960} y={930} at={6} size={44} dot={CL.cash} anchor="center" />
  </>}>
    <Footage src="cl/c0_stockholm2.mp4" scale={[1.06, 1.1]} pan={[[0, 0], [-20, 0]]} vignette={0} />
  </ClGrade>
);

// 0.10 «Одна из самых безналичных стран мира просит запасать купюры. Почему?» — Stockholm at dusk, 2nd trim (85765 from 6.5 s).
// Kicker from frame 0; caption on «просит» (45.32 → 70); «ПОЧЕМУ?» on «Почему» (47.24 → 127).
export const Why: React.FC = () => (
  <ClGrade look="nordic" id="g10" top={<>
    <Darken side="bottom" a={0.7} />
    <Kicker text="ОДНА ИЗ САМЫХ БЕЗНАЛИЧНЫХ СТРАН" x={140} y={680} at={-4} size={52} color={CL.card} />
    <Caption text="ПРОСИТ ЗАПАСАТЬ КУПЮРЫ" x={140} y={770} at={68} size={96} width={1650} hl="ЗАПАСАТЬ КУПЮРЫ" hlColor={CL.cash} />
    <OutlineText text="ПОЧЕМУ?" size={150} x={960} y={330} width={1400} start={125} dur={8} stroke={5} glow={1} color={CL.cash} />
  </>}>
    <Footage src="cl/c0_stockholm.mp4" startFrom={195} scale={[1.08, 1.04]} pan={[[-20, 0], [10, 0]]} vignette={0} filter="brightness(1.1)" />
  </ClGrade>
);

// 0.11 «И это не только про Швецию. В России 41 % владельцев карт говорит,» — people at wall ATMs from behind, rain (Pixabay 115772).
// Kicker on «России» (50.38 → 65); 41 % on «41» (50.72 → 76).
export const Russia: React.FC = () => (
  <ClGrade look="russia" id="g11" top={<>
    <Darken side="left" a={0.7} />
    <Kicker text="РОССИЯ" x={140} y={430} at={63} size={60} color={CL.card} />
    <BigNumber n="41 %" label="держателей карт снимают наличные на случай сбоя безнала (опрос ЦБ, 2025)" x={140} y={520} at={74} size={190} labelSize={44} labelWidth={1000} />
  </>}>
    <Footage src="cl/c0_atm_rain.mp4" scale={[1.04, 1.1]} pan={[[0, 0], [-24, 0]]} vignette={0} />
  </ClGrade>
);
