// «Наследников нет. Кому достанутся квартира и кот?» (nh) — episode tokens on top of the channel theme (../theme.ts).
// Worlds (no_heirs/SCENE_PLAN.md §0):
//   DUSK   — real Japan at evening: quiet streets, apartment blocks, lit windows, akiya (grade "dusk").
//   HOME   — warm interior: keys, the cat, a table, a window (grade "home").
//   PAPER  — documents, court notices, the family register, price/yen tags, citation cards (grade "paper").
//   TREE   — the signature 2D world on warm graphite: family trees, the estate path, counters (grade "tree", NhBg).
//   TEMPLE — graves, incense, temple gardens; muted cool green (grade "temple").
// Colours ARE the argument: KIN warm amber (a living heir) · CUT crimson (the branch the law cuts) · TREASURY steel blue (казна, the last
// addressee) · JP vermilion (Japanese tree / yen) · RU blue (Russian tree / рубли on tags stay gold) · NEIGHBOUR green (the «особо близкий»).
// Lime stays for numbers only.
export { C, FONT, ease, sec } from "../theme";
export const NH = {
  ink0: "#0B0A09", ink1: "#16130F", ink2: "#25201A", inkEdge: "#040302",                 // tree world background (warm graphite)
  kin: "#F2B65A", kinGlow: "rgba(242,182,90,0.35)",                                         // relatives / heirs
  cut: "#D64058", cutDim: "rgba(214,64,88,0.55)",                                           // cut branch, ✕
  treasury: "#8FB3D9", treasuryDeep: "#3E6489", treasuryGlow: "rgba(143,179,217,0.35)",    // казна
  jp: "#E4572E", jpDeep: "#9E3519",                                                         // Japan tree, yen
  ru: "#5B8FE0", ruDeep: "#2D5BA8",                                                         // Russia tree
  rub: "#F2C14E", rubDeep: "#B8861B",                                                       // rubles
  near: "#6CCB8E",                                                                          // the neighbour / «был рядом»
  ghost: "rgba(255,255,255,0.28)", nodeBg: "rgba(18,16,13,0.9)",
  paper: "#F4EEE2", paperShade: "#E0D5C1", ink: "#1C1A17", inkDim: "#6A645A", tick: "#C2433A",
  plate: "rgba(10,9,8,0.82)", plateEdge: "rgba(255,255,255,0.18)",
};
/** Minimum type sizes (owner rule): main words ≥ 65 px, secondary captions ≥ 38 px; keep 80 px from every edge. */
export const TYPE = { main: 72, mainBig: 120, label: 42, labelMin: 38, safe: 80 };
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const rng = (seed: number) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** keyframe helper: kf(f, [[frame, value], …]) → clamped piecewise-linear value */
import { interpolate } from "remotion";
export const kf = (f: number, keys: [number, number][], easing?: (t: number) => number) =>
  interpolate(f, keys.map((k) => k[0]), keys.map((k) => k[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
/** CBR rate used everywhere in the film (SCRIPT/calc): 51,6337 ₽ за 100 ¥ on 28.11.2026. */
export const CBR = { rubPer100Yen: 51.6337, date: "28.11.2026" };
