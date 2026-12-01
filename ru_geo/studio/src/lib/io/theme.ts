// «Интернет выключили на сутки. Что сломается первым?» (io) — episode tokens on top of the channel theme (../theme.ts).
// Worlds (internet_off/SCENE_PLAN.md §0):
//   UI      — the signature 2D world: OUR neutral drawn phone / terminal / map / app screens, links «X → Y», the day clock (grade "ui", IoBg).
//   NIGHT   — sleeping city, server rooms, data centres at night (grade "night", deep blue).
//   DAY     — streets, shops, taxis, airports, hospitals, schools in daylight (grade "day", neutral warm).
//   SERVER  — data centres, cables, racks, blue LEDs (grade "server", cold cyan).
//   EVENING — radio, candles, lamps, the 18:00 world (grade "evening", amber).
//   ISLAND  — the Tonga sea, ocean, the cable ship (grade "island", teal).
// Colours ARE the argument: NET cyan = anything that must ASK someone far away over the internet (lines, spinners) · OFF red = the line
// broke / «нет связи» · WORKS green = what works without asking (radio, satellites, cash, paper, chalk, the antenna) · CASH gold = YOUR
// 500 ₽ (wallet chip) · lime C.lime = numbers only.
export { C, FONT, ease, sec } from "../theme";
export const IO = {
  ink0: "#080B12", ink1: "#101724", ink2: "#1A2436", inkEdge: "#02040A",
  net: "#5FD4F4", netDim: "rgba(95,212,244,0.38)",
  off: "#F0566A", offDim: "rgba(240,86,106,0.45)",
  works: "#5BD08A", worksDim: "rgba(91,208,138,0.4)",
  cash: "#F2C14E", cashDeep: "#B8861B",
  radio: "#F2A23C",
  ghost: "rgba(255,255,255,0.26)",
  screen: "#0E141F", screenEdge: "#2A3446", screenText: "#E8EEF6", screenDim: "#7D8899",
  paper: "#F5F3EE", ink: "#161A20", inkDim: "#6B7078",
  plate: "rgba(6,10,18,0.84)", plateEdge: "rgba(255,255,255,0.18)",
};
/** Minimum type sizes (owner rule): main words ≥ 65 px, secondary captions ≥ 38 px; keep 80 px from every edge. */
export const TYPE = { main: 72, mainBig: 120, label: 42, labelMin: 38, safe: 80 };
export { clamp, lerp, rng, kf } from "../nd/theme";
