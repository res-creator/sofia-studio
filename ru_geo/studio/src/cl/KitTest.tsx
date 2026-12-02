// Look-dev board for the cl kit (stills at frames 0, 60, 149). Not part of the film.
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ClBg, ClGrade } from "../lib/cl/Grade";
import { ClTerminal, Atm } from "../lib/cl/Terminal";
import { BankCard } from "../lib/cl/Card";
import { Banknote, NoteFan, Coin, Envelope } from "../lib/cl/Cash";
import { Receipt } from "../lib/cl/Receipt";
import { Calculator } from "../lib/cl/Calc";
import { HandSign, RefuseSign, QrStand } from "../lib/cl/Signs";
import { Phone, PayScreen, PocketScreen, WalletScreen } from "../lib/cl/Phone";
import { IconRow } from "../lib/cl/Icons";
import { CL, kf } from "../lib/cl/theme";

const Q: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 1920, height: 1080, transform: "scale(0.5)", transformOrigin: "0 0", overflow: "hidden" }}>{children}</div>
);
export const KitTest: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Q x={0} y={0}><ClGrade look="ui" id="k1"><ClBg />
        <ClTerminal x={300} y={540} h={760} tapAt={10} thinkAt={30} failAt={70} />
        <Atm x={800} y={540} h={800} thinkAt={10} failAt={60} />
        <Calculator x={1230} y={540} h={700} keys={[[0, "?????"], [80, "17 000"]]} glowAt={80} />
        <Phone x={1660} y={540} h={820}><PayScreen failAt={50} /></Phone></ClGrade></Q>
      <Q x={960} y={0}><ClGrade look="ui" id="k2"><ClBg />
        <BankCard x={420} y={260} w={480} tapAt={40} />
        <Banknote x={420} y={620} w={480} kind="krona" value="1000" unit="КРОН" strikeAt={90} />
        <Banknote x={1000} y={300} w={420} kind="rupee" value="500" unit="РУПИЙ" dim={0.8} />
        <NoteFan x={1000} y={760} n={6} count={kf(f, [[0, 6], [149, 3]])} w={380} kind="ruble" value="5000" unit="₽" />
        <Coin x={1540} y={300} d={180} value="10" />
        <Envelope x={1540} y={760} w={520} fill={kf(f, [[0, 1], [149, 0]])} label="НА НЕДЕЛЮ" /></ClGrade></Q>
      <Q x={0} y={540}><ClGrade look="ui" id="k3"><ClBg />
        <Receipt x={380} y={120} lines={[{ l: "Корзина", r: "4 870 ₽", at: 0 }, { l: "Наличные", r: "0 ₽", at: 20, color: CL.off }]} total={{ l: "ИТОГО", r: "?", at: 40 }} />
        <HandSign x={1200} y={330} lines={["КАРТОЙ ОПЛАТИТЬ НЕЛЬЗЯ", "ТОЛЬКО НАЛИЧНЫЕ"]} at={0} w={1000} size={64} />
        <RefuseSign x={1000} y={800} w={460} />
        <QrStand x={1560} y={800} h={420} ok={90} /></ClGrade></Q>
      <Q x={960} y={540}><ClGrade look="ui" id="k4"><ClBg />
        <Phone x={330} y={540} h={860}><PocketScreen items={[{ t: "08:12", where: "Буфет", sum: "−90 ₽", at: 0 }, { t: "13:40", where: "Киоск", sum: "−45 ₽", at: 20 }, { t: "16:05", where: "Магазин", sum: "−120 ₽", at: 40 }]} /></Phone>
        <Phone x={800} y={540} h={860}><WalletScreen /></Phone>
        <IconRow cx={1450} y={300} at={[0, 6, 12]} names={["receipt", "envelope", "calc"]} labels={["ЧЕК", "КОНВЕРТ", "РАСЧЁТ"]} colors={[CL.cash, CL.cash, CL.fee]} size={90} gap={230} />
        <IconRow cx={1450} y={700} at={[0, 6, 12]} names={["basket", "extinguisher", "candle"]} labels={["КОРЗИНА", "ЗАПАС", "СВЕТ"]} gone={[undefined, undefined, 60]} ok={[60, 66, undefined]} size={90} gap={230} /></ClGrade></Q>
    </AbsoluteFill>
  );
};
