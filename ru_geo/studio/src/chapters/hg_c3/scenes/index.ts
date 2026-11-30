import { Card, LinCard, Alarm, Bus, Entrance, RealSchedule, Suyu, DoctorWords, Month, ChecklistScene, QueueTalk, Cpr, CertificateScene, Exit, VideoCall, Wei, PriceTagScene } from "./Scenes";

export const SCENES: Record<string, React.FC> = {
  card: Card, linCard: LinCard, alarm: Alarm, bus: Bus, entrance: Entrance, realSchedule: RealSchedule, suyu: Suyu, doctorWords: DoctorWords, month: Month,
  checklist: ChecklistScene, queueTalk: QueueTalk, cpr: Cpr, certificate: CertificateScene, exit: Exit, videoCall: VideoCall, wei: Wei, priceTag: PriceTagScene,
};
