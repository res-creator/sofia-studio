import { useCurrentFrame } from "remotion";
import { EarthScene } from "../lib/bt/Earth";
import { kf } from "../lib/pn/theme";
export const EarthTest: React.FC = () => { const f = useCurrentFrame(); return <EarthScene utc={9} decl={-22.9} cam={{ lat: 20, lon: kf(f, [[0, 10], [120, 30]]), dist: 3.2 }} nightBoost={2.6} dayGain={1.3} />; };
