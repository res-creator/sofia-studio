import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { EarthScene } from "./Earth";
import { Diorama, routePoint, VARYA_SIDE } from "./Diorama";
import { CityMap, MapClock } from "./CityMap";

// Look-dev of the ws kit: 0–39 Earth over Russia (8:15 MSK), 40–79 Varya diorama, 80–119 city map at 9:30.
const E: React.FC = () => <EarthScene utc={5.25} clockMsk={8.25} cam={{ lat: 52, lon: 38, dist: 2.6, tlat: 56, tlon: 60, tdist: 0.2 }} />;
const D: React.FC = () => {
  const f = useCurrentFrame(); const s = 20 + f * 0.04; const v = routePoint(s, VARYA_SIDE);
  return <Diorama s={s} t={f / 30} cam={{ pos: [v[0] - 6, 3.2, v[2] + 7], target: [v[0], 1.1, v[2] - 1], fov: 38 }} reflector={0.3} />;
};
const M: React.FC = () => <CityMap clock={9.5} cam={[1, 960, 540]}><MapClock clock={9.5} /></CityMap>;
export const KitTest: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={40}><E /></Sequence>
    <Sequence from={40} durationInFrames={40}><D /></Sequence>
    <Sequence from={80} durationInFrames={40}><M /></Sequence>
  </AbsoluteFill>
);
