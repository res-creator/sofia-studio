import { Alarm, Bars, Card, DarkLaw, DarkMorning, DeepNight, EarthUsa, Gap, HeadClockShot, Jetlag, Komi, LaterClock, Monday, MorningLight, Students } from "./Scenes";
export const SCENES: Record<string, React.FC> = {
  card: Card, morningLight: MorningLight, headClock: HeadClockShot, darkMorning: DarkMorning, laterClock: LaterClock, alarm: Alarm, deepNight: DeepNight,
  jetlag: Jetlag, monday: Monday, gap: Gap, komi: Komi, bars: Bars, students: Students, darkLaw: DarkLaw, earthUsa: EarthUsa,
};
