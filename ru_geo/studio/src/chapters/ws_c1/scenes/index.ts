import { Canal, Card, ClockSunShot, Decree, DecreeLife, EarthNoon, EarthTurn, FrostWindow, NoonShadow, PadsPreview, Siberia, Zones } from "./Scenes";
export const SCENES: Record<string, React.FC> = {
  card: Card, clockSun: ClockSunShot, noonShadow: NoonShadow, earthTurn: EarthTurn, zones: Zones, earthNoon: EarthNoon, siberia: Siberia,
  decree: Decree, decreeLife: DecreeLife, padsPreview: PadsPreview, frostWindow: FrostWindow, canal: Canal,
};
