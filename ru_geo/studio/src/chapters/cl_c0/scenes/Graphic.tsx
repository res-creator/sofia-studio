import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ClBg, ClGrade } from "../../../lib/cl/Grade";
import { IconChip, IconRow, Icon } from "../../../lib/cl/Icons";
import { ClTerminal, Atm } from "../../../lib/cl/Terminal";
import { Banknote, Envelope } from "../../../lib/cl/Cash";
import { Calculator } from "../../../lib/cl/Calc";
import { Phone, PayScreen } from "../../../lib/cl/Phone";
import { BigNumber, Caption, Kicker, OutlineText, Tag } from "../../../lib/cl/Type";
import { CL, clamp, ease, kf } from "../../../lib/cl/theme";

// Event frames are LOCAL to each shot = round(word start × 30) − shot start (cashless/words.json).
// THE TERMINAL of 0.02 (x 620, y 560, h 820, tilt −4) is the film's anchor: c8 «Вернёмся на ту кассу» reuses this exact layout.

// 0.02 «прикладываете карту. Терминал молчит,» — OUR terminal from frame 0 (amount 4 870 ₽); the card taps on «карту» (4.10 → 24),
// spinner from 32, fails on «молчит» (5.36 → 62) → «НЕТ СВЯЗИ». Caption on «Терминал» (4.84 → 46).
export const TILL = { x: 620, y: 560, h: 820, tilt: -4 };
export const Till: React.FC = () => (
  <ClGrade look="ui" id="g02">
    <ClBg glow={[32, 50]} />
    <ClTerminal x={TILL.x} y={TILL.y} h={TILL.h} tilt={TILL.tilt} tapAt={22} thinkAt={32} failAt={62} />
    <Caption text="ТЕРМИНАЛ МОЛЧИТ" x={1060} y={500} at={44} size={100} width={760} hl="МОЛЧИТ" hlColor={CL.off} />
    <Tag text="КАРТА НЕ ПРОХОДИТ" x={1060} y={760} at={64} size={48} dot={CL.off} />
  </ClGrade>
);

// 0.04 «Телефон тоже не помогает, нет связи, а наличных у вас нет.» — OUR phone pay screen from frame 0, fails on «нет» (9.92 → 58);
// then the cash chip pops on «наличных» (11.16 → 95) and is struck on «нет» (12.18 → 125) = the first slip of the ЧЕК HUD (film 365).
export const PhoneNoCash: React.FC = () => (
  <ClGrade look="ui" id="g04">
    <ClBg glow={[30, 50]} />
    <Phone x={560} y={560} h={860} tilt={3}><PayScreen failAt={56} /></Phone>
    <Caption text="ТЕЛЕФОН ТОЖЕ НЕ ПОМОГАЕТ" x={1000} y={470} at={2} size={80} width={800} hl="НЕ ПОМОГАЕТ" hlColor={CL.off} />
    <IconChip name="cash" label="НАЛИЧНЫЕ" x={1180} y={790} at={93} size={150} color={CL.cash} gone={123} />
    <Caption text="НЕТ" x={1440} y={730} at={123} size={130} width={380} hl="НЕТ" hlColor={CL.off} />
  </ClGrade>
);

// 0.06 «Во многих местах встали терминалы и банкоматы, многие магазины просто закрылись.» — three chips on screen from frame 0, struck on
// «терминалы» (21.66 → 50), «банкоматы» (22.42 → 73) and «закрылись» (24.54 → 136).
export const Stopped: React.FC = () => (
  <ClGrade look="ui" id="g06">
    <ClBg glow={[50, 40]} tint="#2A2430" />
    <Kicker text="ИСПАНИЯ И ПОРТУГАЛИЯ · 28.04.2025" x={140} y={110} at={-6} size={46} color={CL.off} />
    <IconRow y={460} at={[-14, -10, -6]} names={["terminal", "atm", "shop"]} labels={["ТЕРМИНАЛЫ", "БАНКОМАТЫ", "МАГАЗИНЫ"]} colors={[CL.card, CL.card, CL.cash]}
      gone={[50, 73, 134]} size={140} gap={480} />
    <Caption text="ВСТАЛИ ТЕРМИНАЛЫ И БАНКОМАТЫ" x={960} y={740} at={48} size={72} width={1720} anchor="center" hl="ВСТАЛИ" hlColor={CL.off} />
    <Tag text="МНОГИЕ МАГАЗИНЫ ПРОСТО ЗАКРЫЛИСЬ" x={960} y={910} at={134} size={50} dot={CL.off} anchor="center" />
  </ClGrade>
);

// 0.09 «И при этом Центробанк Швеции советует держать дома около 1000 крон наличными на каждого взрослого.» — kicker on «Центробанк»
// and OUR envelope with generic krona notes from frame 0; «≈ 1 000 крон» on «1000» (39.68 → 119); tag on «каждого» (41.58 → 176).
export const EnvelopeKr: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ClGrade look="ui" id="g09">
      <ClBg glow={[34, 55]} tint="#26303C" />
      <Kicker text="ЦЕНТРОБАНК ШВЕЦИИ СОВЕТУЕТ" x={140} y={110} at={-6} size={52} color={CL.card} />
      <div style={{ position: "absolute", inset: 0, transform: `scale(${kf(f, [[0, 1], [219, 1.04]])})` }}>
        <Envelope x={600} y={600} w={660} at={-12} kind="krona" value="1000" unit="КРОН" label="НА ЧЁРНЫЙ ДЕНЬ" />
      </div>
      <BigNumber n="≈ 1 000 крон" label="наличными дома на каждого взрослого" x={1060} y={430} at={117} size={120} labelSize={44} labelWidth={740} />
      <Tag text="ДЕРЖАТЬ ДОМА" x={1060} y={800} at={174} size={50} dot={CL.cash} />
    </ClGrade>
  );
};

// 0.12 «что снимает наличные на случай, если безнал не сработает. А ещё мы посчитали, сколько безнал может стоить обычной российской семье.
// Вышло пятизначное число.» — 2D, two halves joined by a camera slide: OUR ATM dispenses generic notes on «снимает» (53.78 → 26), caption on
// «случай» (55.26 → 71); slide on «посчитали» (58.46 → 167); OUR calculator fills «?» by «?» (59.5 … 63.2) and glows on «пятизначное» (63.20 → 309).
export const Calc: React.FC = () => {
  const f = useCurrentFrame();
  const sl = interpolate(f, [160, 180], [0, 1], { ...clamp, easing: ease.inOut });
  return (
    <ClGrade look="ui" id="g12">
      <ClBg glow={[40 - 10 * sl, 50]} />
      <div style={{ position: "absolute", left: -1920 * sl, top: 0, width: 3840, height: 1080 }}>
        <Atm x={560} y={540} h={820} dispenseAt={24} kind="ruble" />
        <Caption text="НА СЛУЧАЙ, ЕСЛИ БЕЗНАЛ НЕ СРАБОТАЕТ" x={1000} y={480} at={69} size={80} width={820} hl="НЕ СРАБОТАЕТ" hlColor={CL.off} />
        <Calculator x={1920 + 600} y={560} h={800} keys={[[0, "0"], [196, "?"], [223, "??"], [250, "???"], [277, "????"], [304, "?????"]]} glowAt={309} color={CL.cash} />
        <Tag text="НАШ РАСЧЁТ" x={1920 + 1040} y={470} at={167} size={50} dot={CL.fee} />
        <Caption text="СКОЛЬКО БЕЗНАЛ СТОИТ СЕМЬЕ?" x={1920 + 1040} y={560} at={186} size={76} width={780} hl="СТОИТ" hlColor={CL.fee} />
        <Caption text="ПЯТИЗНАЧНОЕ ЧИСЛО" x={1920 + 1040} y={830} at={307} size={70} width={780} hl="ПЯТИЗНАЧНОЕ" hlColor={CL.cash} />
      </div>
    </ClGrade>
  );
};

// 0.13 (no voice, 2.2 s) title over a faint grey generic banknote (no strike: it crossed the text) → П2 flash into the ch.1 card. HUD hidden here.
export const Title: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <ClGrade look="ui" id="g13" top={<>
      <OutlineText text="МИР БЕЗ НАЛИЧНЫХ." size={112} x={960} y={400} width={1760} start={-8} dur={8} stroke={5} glow={1} />
      <OutlineText text="ВЫ В МИНУСЕ?" size={120} x={960} y={580} width={1760} start={0} dur={8} stroke={5} glow={1} color={CL.off} />
    </>}>
      <ClBg glow={[50, 50]} />
      <AbsoluteFill style={{ opacity: 0.16, transform: `scale(${kf(f, [[0, 1.5], [66, 1.6]])})` }}>
        <Banknote x={960} y={540} w={900} at={-20} kind="neutral" value="" unit="" rot={-4} dim={0.6} />
      </AbsoluteFill>
    </ClGrade>
  );
};
