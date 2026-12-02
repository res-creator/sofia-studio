// Look-dev board for the io kit (stills at frames 0, 60, 149). Not part of the film.
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { IoBg, IoGrade } from "../lib/io/Grade";
import { Phone, Spinner, TaxiScreen, MapScreen, ChatScreen, NotifyFlood, SubscribeCard } from "../lib/io/Phone";
import { PayTerminal } from "../lib/io/Terminal";
import { AskLink } from "../lib/io/Links";
import { IconRow } from "../lib/io/Icons";
import { DayClock, Wallet } from "../lib/io/Hud";
import { IO, kf } from "../lib/io/theme";

const Q: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 1920, height: 1080, transform: "scale(0.5)", transformOrigin: "0 0", overflow: "hidden" }}>{children}</div>
);
export const KitTest: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Q x={0} y={0}><IoGrade look="ui" id="k1"><IoBg />
        <Phone x={330} y={540} h={860}><Spinner failAt={60} /></Phone>
        <Phone x={800} y={540} h={860}><TaxiScreen fadeAt={30} failAt={80} /></Phone>
        <Phone x={1270} y={540} h={860}><MapScreen fixAt={40} fillAt={90} /></Phone>
        <Phone x={1700} y={540} h={860} buzz={0.5}><NotifyFlood at={20} /></Phone></IoGrade></Q>
      <Q x={960} y={0}><IoGrade look="ui" id="k2"><IoBg />
        <PayTerminal x={480} y={540} h={820} tapAt={10} thinkAt={30} failAt={70} />
        <PayTerminal x={1100} y={540} h={820} atm thinkAt={10} failAt={50} failText={"БАНКОМАТ\nНЕ РАБОТАЕТ"} />
        <Phone x={1600} y={540} h={820}><ChatScreen failAt={50} /></Phone></IoGrade></Q>
      <Q x={0} y={540}><IoGrade look="ui" id="k3"><IoBg />
        <AskLink from={[360, 700]} to={[1560, 380]} a="terminal" b="bank" la="ТЕРМИНАЛ" lb="БАНК" at={0} breakAt={80} />
        <DayClock minutes={kf(f, [[0, 0], [149, 1440]])} x={1840} y={80} size={0.82} />
        <Wallet x={1840} y={220} shake={kf(f, [[40, 0], [44, 1], [62, 0]])} glow={kf(f, [[90, 0], [94, 1], [130, 0]])} /></IoGrade></Q>
      <Q x={960} y={540}><IoGrade look="ui" id="k4"><IoBg />
        <IconRow y={300} at={[0, 6, 12, 18, 24]} names={["wifi", "card", "taxi", "plane", "hospital"]} labels={["СЕТЬ", "КАРТА", "ТАКСИ", "РЕЙС", "БОЛЬНИЦА"]} gone={[60, 66, 72, 78, 84]} size={100} gap={330} />
        <IconRow y={700} at={[0, 6, 12, 18, 24]} names={["radio", "satellite", "cash", "chalk", "antenna"]} labels={["РАДИО", "СПУТНИК", "НАЛИЧНЫЕ", "МЕЛ", "АНТЕННА"]}
          colors={[IO.works, IO.works, IO.cash, IO.works, IO.works]} ok={[60, 66, 72, 78, 84]} size={100} gap={330} />
        <SubscribeCard x={960} y={950} at={0} pressAt={100} scale={0.55} /></IoGrade></Q>
    </AbsoluteFill>
  );
};
