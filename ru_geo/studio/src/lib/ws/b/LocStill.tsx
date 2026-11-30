// Locator renders were saved to public/ws/b/loc_{us,eu,es,kg}.jpg (EarthScene, dist 3, daylight). Kept for re-generation.
import { EarthScene } from "../Earth";
/** Look-dev only: full-frame Earth renders centred on a place (daylight); saved once as public/ws/b/loc_*.jpg for the CountryCard disc. */
const mk = (lat: number, lon: number, utc: number, dist = 3.0): React.FC => () => (
  <EarthScene utc={utc} dots={false} nightBoost={1.5} cam={{ lat, lon, dist, tlat: lat, tlon: lon, tdist: 0, fov: 30 }} />
);
export const LocUs = mk(32.7, -89.7, 17.5);
export const LocEu = mk(52.5, -1.5, 12.0);
export const LocEs = mk(41.0, -5.0, 12.0);
export const LocKg = mk(39.5, 76.0, 6.5);
