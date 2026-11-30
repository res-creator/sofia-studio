import { PhoneOrder, FeetTimer, HospitalAerial, EldersPark, ShanghaiWord, HallTop, Office, NightTrain, Carer, Wheelchair, Title } from "./Real";
import { IdCards, Glyphs, Talon, Roles, UnTeaser } from "./Graphic";
import { StandardDoc } from "./Doc";

export const SCENES: Record<string, React.FC> = {
  phoneOrder: PhoneOrder, feetTimer: FeetTimer, hospitalAerial: HospitalAerial, eldersPark: EldersPark, idCards: IdCards, shanghaiWord: ShanghaiWord,
  standardDoc: StandardDoc, hallTop: HallTop, glyphs: Glyphs, office: Office, talon: Talon, roles: Roles, nightTrain: NightTrain, unTeaser: UnTeaser,
  carer: Carer, wheelchair: Wheelchair, title: Title,
};
