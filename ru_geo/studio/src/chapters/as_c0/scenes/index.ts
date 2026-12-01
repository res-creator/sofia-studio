import { Wake, Price, Read, Shanghai, Stipend, Burn, School, Test, Title } from "./Real";
import { Meter, Balance0, Bars0 } from "./Graphic";
export const SCENES: Record<string, React.FC> = {
  wake: Wake, meter: Meter, price: Price, read: Read, shanghai: Shanghai, balance: Balance0, stipend: Stipend, burn: Burn, school: School, bars: Bars0, test: Test, title: Title,
};
