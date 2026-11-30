// «Что если бы вы платили налог за то, что дышите?» (bt) — episode tokens on top of the channel theme (../theme.ts).
// Three worlds the film plays between (SCENE_PLAN.md §0):
//   AIR    — cool morning air, breath vapour (pale blue-white, teal breath); real footage of people breathing, cities, sky.
//   PAPER  — the FAKE invoice/receipt world: warm off-white paper, black ink, red «ВЫДУМАНО» stamp, wood desk under a lamp.
//   CARBON — where the real bill lies: fossil (oil-black, flare orange) vs. the returning loop (wheat gold, leaf green).
// Lime stays for numbers only. Breath/CO₂ of people = BREATH teal-white; fossil CO₂ = FOSSIL orange-grey.
export { C, FONT, ease, sec } from "../theme";
export const BT = {
  air0: "#071521", air1: "#0E2A3F", air2: "#1F4C6B", sky: "#BFD9EA", // deep → light air blues
  breath: "#DDF3F6", breathCore: "#FFFFFF", breathTint: "#7FD6D9", // exhaled vapour / CO₂ puffs of people
  paper: "#F5F0E6", paperShade: "#E1D7C4", ink: "#1C1A17", inkDim: "#6A645A",
  stamp: "#C8323A", stampInk: "rgba(200,50,58,0.88)",
  ruble: "#F2B84B", rubleDeep: "#B9781E", coin: "#E9C46A", // money: warm amber coins
  fossil: "#E8742A", fossilSmoke: "#5A5650", oil: "#121212", // fuel CO₂ (the real bill)
  wheat: "#E3B65A", leaf: "#6FBF5A", // the loop: carbon returns to the field
  courier: "#FF8A3D", courierBag: "#2B2F36", // Миша: orange jacket, graphite delivery backpack (figurine only)
  navy: "#071422", navyEdge: "#02070D", graphite: "#16191E",
  plate: "rgba(6,14,26,0.82)", plateEdge: "rgba(255,255,255,0.18)",
  good: "#0CB5B4", bad: "#FF4655",
};
/** Minimum type sizes (owner rule): main words ≥ 65 px, secondary captions ≥ 38 px; keep 80 px from every edge. */
export const TYPE = { main: 72, mainBig: 120, label: 40, labelMin: 38, safe: 80 };
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lerp3 = (a: number[], b: number[], t: number) => a.map((v, i) => lerp(v, b[i], t)) as [number, number, number];
/** "2100" → "2 100" (narrow no-break space thousands), for ruble sums. */
export const rub = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
