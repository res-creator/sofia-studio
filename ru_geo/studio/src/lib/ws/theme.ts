// «Что если бы солнце зимой вставало в 10 утра?» — episode palette on top of the channel tokens (lib/theme.ts C / FONT / ease).
// Two worlds that the whole film plays between: the deep-blue PRE-DAWN world (night, lamps, snow) and the WARM LOW SUN.
// Data lives on graphite/navy. Lime stays for numbers only, teal = "light / good", crimson = "dark / bad".
export { C, FONT, ease, sec } from "../theme";
export const WS = {
  night0: "#02060E", night1: "#061428", night2: "#0B2242", night3: "#173A66", // pre-dawn blues (deep → horizon)
  snow: "#C9D8EC", snowShadow: "#5D7496",
  lamp: "#FFC46B", lampCore: "#FFF1D2", lampPool: "rgba(255,180,90,0.55)", // sodium-ish warm street lamp
  sun: "#FFB547", sunCore: "#FFF4D6", sunDeep: "#E8742A", // low winter sun
  navy: "#071422", navyEdge: "#02070D", graphite: "#16191E",
  land: "#16304D", landEdge: "#5E8DBF", landDim: "#0E1A28",
  dotDark: "#3B5A80", dotLit: "#FFC861",
  plate: "rgba(6,14,26,0.82)", plateEdge: "rgba(255,255,255,0.18)",
};
/** Minimum type sizes (owner rule): main words ≥ 6% of frame height, secondary captions ≥ 3.2%. */
export const TYPE = { main: 72, mainBig: 120, label: 38, labelMin: 35 };
/** Decimal hours → "9:57" (no leading zero, like the narration). */
export const hm = (h: number) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`; };
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
