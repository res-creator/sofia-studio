// «Мы остановили время. Где сейчас все 8 миллиардов людей?» (pn) — episode tokens on top of the channel theme (../theme.ts).
// Worlds (people_now/SCENE_PLAN.md §0):
//   MAP    — the signature 2D world: OUR flat world map (NASA Blue Marble / Black Marble, PD) with the real day/night line for
//            Wed 9 Dec 2026, 12:00 МСК (09:00 UTC), people-dots, city clocks (grade "map", PnBg).
//   SKY    — planes, cabins, airports (grade "sky", cool bright).
//   NIGHT  — sleeping cities of the Americas, night streets, a hospital corridor at night (grade "night", deep blue).
//   UNDER  — metro, platforms, trains; ships/sea (grade "under", warm sodium).
//   DAY    — work, markets, schools, offices of Asia/Africa/Europe at midday (grade "day", warm neutral).
//   ORBIT  — ISS/space footage (NASA, PD) (grade "orbit", cold).
// Colours ARE the argument: SLEEP indigo (asleep, the night side) · SKY cyan (in the air) · UNDER amber (metro, under ground, ships) ·
// WORK green (working, at school) · ORBIT violet-white (the ten above) · CARE rose (hospital) · LIFE gold (born today / 100+).
// Lime C.lime = numbers only.
export { C, FONT, ease, sec } from "../theme";
export const PN = {
  ink0: "#070B14", ink1: "#0E1524", ink2: "#18223A", inkEdge: "#02040A",
  sleep: "#7C8CFF", sleepDim: "rgba(124,140,255,0.45)",
  sky: "#5FD4F4", skyDim: "rgba(95,212,244,0.4)",
  under: "#F2A23C", underDim: "rgba(242,162,60,0.45)",
  work: "#5BD08A", workDim: "rgba(91,208,138,0.4)",
  orbit: "#D9CCFF", orbitGlow: "rgba(200,180,255,0.35)",
  care: "#F07A9A",
  life: "#F2C14E",
  ghost: "rgba(255,255,255,0.26)",
  paper: "#F5F3EE", ink: "#161A20", inkDim: "#6B7078",
  plate: "rgba(6,10,18,0.84)", plateEdge: "rgba(255,255,255,0.18)",
};
/** Minimum type sizes (owner rule): main words ≥ 65 px, secondary captions ≥ 38 px; keep 80 px from every edge. */
export const TYPE = { main: 72, mainBig: 120, label: 42, labelMin: 38, safe: 80 };
/** The stop-frame moment used everywhere: Wednesday 9 Dec 2026, 12:00 MSK = 09:00 UTC. Sun declination ≈ −22.9°. */
export const MOMENT = { utc: 9, decl: -22.9, label: "СРЕДА · 12:00 ПО МОСКВЕ" };
export { clamp, lerp, rng, kf } from "../nd/theme";
