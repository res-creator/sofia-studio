import { Courier, EarthBreath, Invoice, Stamp } from "./Three";
import { Aviation, Bath, Breath, CrowdCo2, Jet, JustBreath, Reading, ShopPlane, Title, TonsReal, WheatHook } from "./Real";
import { Meter } from "./Graphic";
export const SCENES: Record<string, React.FC> = {
  breath: Breath, invoice: Invoice, reading: Reading, shopPlane: ShopPlane, justBreath: JustBreath, stamp: Stamp, tonsReal: TonsReal, bath: Bath,
  earthBreath: EarthBreath, crowdCo2: CrowdCo2, aviation: Aviation, wheatHook: WheatHook, meter: Meter, courier: Courier, jet: Jet, title: Title,
};
