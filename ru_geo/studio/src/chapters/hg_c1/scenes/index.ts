import { Card, Accountant, Coins, TwoDoctors, SmallCity, TenBillion, ElderPhone, LiveWindow, Queue, YouNow, SmsGlasses, NoTime, WhereSon } from "./Real";
import { ZhaoCard, Clutter, PhoneApp, HalfOnline, Campus } from "./Graphic";

export const SCENES: Record<string, React.FC> = {
  card: Card, zhaoCard: ZhaoCard, accountant: Accountant, coins: Coins, clutter: Clutter, twoDoctors: TwoDoctors, smallCity: SmallCity, tenBillion: TenBillion,
  phoneApp: PhoneApp, elderPhone: ElderPhone, halfOnline: HalfOnline, liveWindow: LiveWindow, queue: Queue, youNow: YouNow, campus: Campus, smsGlasses: SmsGlasses,
  noTime: NoTime, whereSon: WhereSon,
};
