import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { IoBg, IoGrade } from "../../../lib/io/Grade";
import { IconChip, IconRow, Icon } from "../../../lib/io/Icons";
import { AskLink } from "../../../lib/io/Links";
import { PayTerminal } from "../../../lib/io/Terminal";
import { Wallet as WalletChip } from "../../../lib/io/Hud";
import { BigNumber, Caption, Kicker, OutlineText, Strike, Tag } from "../../../lib/io/Type";
import { IO, clamp, ease, kf } from "../../../lib/io/theme";

// 0.02 «…которые перестали их слушаться. Одни, по их словам, застряли полусидя. У других кровать грела и не давала себя выключить.» —
// SIGNATURE «СПРОСИТЬ РАЗРЕШЕНИЯ»: our bed chip, a NET line far out to the data centre, packets running (on screen from frame 0).
// Caption from frame 0 («слушаться» 6.48 → 38); tags on «застряли» (8.90 → 111) and «грела» (11.42 → 187).
export const Bed: React.FC = () => (
  <IoGrade look="ui" id="g02">
    <IoBg glow={[40, 50]} />
    <AskLink from={[380, 560]} to={[1540, 420]} a="bed" b="server" la="КРОВАТЬ" lb="ДАТА-ЦЕНТР" at={-24} size={130} curve={-160} />
    <Caption text="КРОВАТЬ ПЕРЕСТАЛА СЛУШАТЬСЯ" x={140} y={110} at={-2} size={84} width={1640} hl="ПЕРЕСТАЛА" />
    <Tag text="ЗАСТРЯЛИ ПОЛУСИДЯ" x={140} y={860} at={109} size={50} dot={IO.off} />
    <Tag text="ГРЕЕТ И НЕ ВЫКЛЮЧАЕТСЯ" x={140} y={950} at={185} size={50} dot={IO.off} />
  </IoGrade>
);

// 0.05 «Не на минуту, а ровно на сутки. Свет есть. Звонки и эсэмэски проходят.» — «1 МИНУТА» from frame 0, struck on «а ровно» (26.36 → 34);
// 24 ЧАСА on «сутки» (26.90 → 50) = the HUD clock appears (00:00). Three WORKS chips on «Свет» (27.26 → 61), «Звонки» (28.68 → 103),
// «эсэмэски» (29.36 → 124), each ticked green.
export const Day24: React.FC = () => (
  <IoGrade look="ui" id="g05">
    <IoBg glow={[50, 40]} />
    <div style={{ position: "absolute", left: 0, top: 120, width: 1920, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: "Montserrat", fontWeight: 900, fontSize: 96, color: "rgba(255,255,255,.8)" }}>НЕ 1 МИНУТА</div>
    </div>
    <Strike x={640} y={178} w={640} at={32} color={IO.off} />
    <BigNumber n="24 часа" x={960} y={300} at={48} size={200} anchor="center" label="допущение: свет и звонки есть" labelSize={42} labelWidth={900} />
    <IconRow y={800} at={[59, 101, 122]} names={["bulb", "landline", "bubble"]} labels={["СВЕТ", "ЗВОНКИ", "СМС"]} colors={[IO.works, IO.works, IO.works]}
      ok={[67, 109, 130]} size={110} gap={380} />
  </IoGrade>
);

// 0.07 «У вас в кошельке пятьсот рублей наличными. На них вам жить до полуночи.» — THE WALLET, big, from frame 0; glows on «пятьсот»
// (35.02 → 39); caption on «полуночи» (37.92 → 124); it flies into the HUD corner (136 → 154) where the HUD wallet takes over (film 1156).
export const Wallet: React.FC = () => {
  const f = useCurrentFrame();
  const fl = interpolate(f, [134, 154], [0, 1], { ...clamp, easing: ease.inOut });
  const x = 1340 + (1840 - 1340) * fl, y = 360 + (220 - 360) * fl, s = 2.4 + (1 - 2.4) * fl;
  const txt = 1;
  const glow = interpolate(f, [38, 42, 80], [0, 1, 0.2], clamp);
  return (
    <IoGrade look="ui" id="g07">
      <IoBg glow={[50, 45]} />
      <div style={{ opacity: txt }}>
        <Caption text="ЖИТЬ ДО ПОЛУНОЧИ" x={960} y={720} at={122} size={96} width={1600} anchor="center" hl="ДО ПОЛУНОЧИ" hlColor={IO.cash} />
        <Tag text="НАЛИЧНЫМИ · УСЛОВИЕ ЭКСПЕРИМЕНТА" x={960} y={620} at={56} size={46} dot={IO.cash} anchor="center" />
      </div>
      {f < 155 && <div style={{ position: "absolute", left: x, top: y, transform: `scale(${s})`, transformOrigin: "100% 0" }}>
        <WalletChip x={0} y={0} glow={glow} />
      </div>}
    </IoGrade>
  );
};

// 0.09 «Так что сломается первым? И почему самые большие деньги в этот день не пропадут?» — our terminal thinking from frame 0, fails on
// «первым» (46.60 → 36); question on «сломается» (46.12 → 22); the second question on «самые» (47.86 → 74), «БОЛЬШИЕ ДЕНЬГИ» in CASH gold.
export const Question: React.FC = () => (
  <IoGrade look="ui" id="g09">
    <IoBg glow={[35, 50]} />
    <PayTerminal x={560} y={560} h={800} thinkAt={-10} failAt={34} />
    <Caption text="ЧТО СЛОМАЕТСЯ ПЕРВЫМ?" x={980} y={360} at={20} size={84} width={860} hl="ПЕРВЫМ?" hlColor={IO.off} />
    <Caption text="ПОЧЕМУ БОЛЬШИЕ ДЕНЬГИ НЕ ПРОПАДУТ?" x={980} y={680} at={72} size={72} width={860} hl="БОЛЬШИЕ ДЕНЬГИ" hlColor={IO.cash} />
  </IoGrade>
);

// 0.10 (no voice, 2.1 s) title over the struck-out net → П2 flash into the card «00:00 ТИШИНА». HUD hidden here.
export const Title: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <IoGrade look="ui" id="g10" top={<>
      <OutlineText text="ИНТЕРНЕТ ВЫКЛЮЧИЛИ" size={104} x={960} y={360} width={1760} start={-8} dur={8} stroke={5} glow={1} />
      <OutlineText text="НА СУТКИ." size={104} x={960} y={500} width={1760} start={-4} dur={8} stroke={5} glow={1} />
      <OutlineText text="ЧТО СЛОМАЕТСЯ ПЕРВЫМ?" size={96} x={960} y={660} width={1760} start={0} dur={8} stroke={5} glow={1} color={IO.net} />
    </>}>
      <IoBg glow={[50, 50]} />
      <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.14, transform: `scale(${kf(f, [[0, 1.6], [64, 1.7]])})` }}>
        <Icon name="wifi" size={600} color={IO.off} width={5} />
      </AbsoluteFill>
    </IoGrade>
  );
};
export { IconChip, Kicker };
