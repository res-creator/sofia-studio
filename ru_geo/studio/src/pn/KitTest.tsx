// Look-dev board for the pn kit (stills at frames 0, 60, 149). Not part of the film.
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PnBg, PnGrade } from "../lib/pn/Grade";
import { NightMap } from "../lib/pn/NightMap";
import { StopClock, CityClock } from "../lib/pn/Clock";
import { DotGrid } from "../lib/pn/DotGrid";
import { IconRow } from "../lib/pn/Icons";
import { PN, kf } from "../lib/pn/theme";

const Q: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 1920, height: 1080, transform: "scale(0.5)", transformOrigin: "0 0", overflow: "hidden" }}>{children}</div>
);
export const KitTest: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Q x={0} y={0}><PnGrade look="map" id="k1"><PnBg />
        <NightMap id="km" w={1920} y={60} utc={kf(f, [[0, 9], [149, 22]])} pins={[{ lat: 40.7, lon: -74, label: "НЬЮ-ЙОРК", sub: "04:00", color: PN.sleep, at: 0 },
          { lat: 55.75, lon: 37.6, label: "МОСКВА", sub: "12:00", color: PN.life, at: 6, side: "left" }]} /></PnGrade></Q>
      <Q x={960} y={0}><PnGrade look="map" id="k2"><PnBg />
        <StopClock x={600} y={480} at={0} stopAt={40} />
        <CityClock x={1080} y={300} at={10} city="ЛОНДОН" time="09:00" />
        <CityClock x={1080} y={460} at={16} city="ЛОС-АНДЖЕЛЕС" time="01:00" night /></PnGrade></Q>
      <Q x={0} y={540}><PnGrade look="map" id="k3"><PnBg />
        <DotGrid x={160} y={200} at={0} n={100} cols={20} cell={70} lit={Array.from({ length: 13 }, (_, i) => i * 7)} litAt={30} litColor={PN.sleep} />
        </PnGrade></Q>
      <Q x={960} y={540}><PnGrade look="map" id="k4"><PnBg />
        <IconRow y={400} at={[0, 6, 12, 18, 24]} names={["moon", "plane", "metro", "work", "desk"]} labels={["СПИТ", "ЛЕТИТ", "МЕТРО", "РАБОТА", "ПАРТА"]}
          colors={[PN.sleep, PN.sky, PN.under, PN.work, PN.work]} size={100} gap={330} />
        <IconRow y={780} at={[0, 6, 12, 18, 24]} names={["ship", "hospital", "station", "baby", "cake"]} labels={["ЛАЙНЕР", "БОЛЬНИЦА", "ОРБИТА", "< 1 ДНЯ", "100+"]}
          colors={[PN.under, PN.care, PN.orbit, PN.life, PN.life]} size={100} gap={330} /></PnGrade></Q>
      <div style={{ position: "absolute", left: 10, top: 10, color: "#fff", fontSize: 24 }}>{f}</div>
    </AbsoluteFill>
  );
};
