// «Требовать диплом перестали. А без диплома всё равно не берут» (nd) — episode tokens on top of the channel theme (../theme.ts).
// Worlds (no_diploma/SCENE_PLAN.md §0):
//   NIGHT  — a laptop at night, hands on keys, the job search at home (grade "night").
//   OFFICE — real US-style offices, corridors, hiring, crowds (grade "office", cool neutral).
//   WORK   — skilled hands: workshop, warehouse, trucks, electricians, hospital corridors (grade "work", warm).
//   AD     — the signature 2D world on cool slate: OUR drawn job ad, the delete key, dot grids, the twins, counters (grade "ad", NdBg).
//   RU     — Russia: Moscow business district, universities, factories (grade "office" or "work"), ruble tags.
// Colours ARE the argument: LINE crimson (the line «Высшее образование обязательно» = the paper ceiling) · OPEN green (a person WITHOUT a
// diploma who got in / the erased line / the open door) · GRAD blue (a diploma holder, the person «рядом») · TWIN grey (the double) ·
// USD lime (dollars, all numbers) · RUB gold (ruble tags) · LAW steel (licences, law, реестр).
export { C, FONT, ease, sec } from "../theme";
export const ND = {
  ink0: "#0A0D12", ink1: "#121821", ink2: "#1C2531", inkEdge: "#030507",                 // AD world background (cool slate)
  line: "#E0465A", lineDim: "rgba(224,70,90,0.5)",                                          // the diploma line / paper ceiling / ✕
  open: "#5BD08A", openGlow: "rgba(91,208,138,0.35)",                                       // without a diploma, got in / door open
  grad: "#5B9BE8", gradDeep: "#2D5FA8",                                                      // diploma holder
  twin: "#AEB6C2", twinDim: "rgba(174,182,194,0.45)",                                       // the double (faceless)
  rub: "#F2C14E", rubDeep: "#B8861B",                                                       // rubles
  law: "#9FB4C8", lawDeep: "#4A6178",                                                       // law, licences, реестр
  ghost: "rgba(255,255,255,0.26)",
  paper: "#F5F3EE", paperShade: "#E3DFD6", ink: "#161A20", inkDim: "#6B7078", rule: "#D9D5CC",
  plate: "rgba(8,11,15,0.84)", plateEdge: "rgba(255,255,255,0.18)",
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
/** CBR rate used everywhere in the film (RESEARCH §«В рублях», calc/calc_out.txt): 82,2732 ₽ за 1 $, set 28.11.2026. */
export const CBR = { rubPerUsd: 82.2732, date: "28.11.2026" };
