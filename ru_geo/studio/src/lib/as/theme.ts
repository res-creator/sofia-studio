// «Что если бы вместо стипендии вам платили нейросетью?» (as) — episode tokens on top of the channel theme (../theme.ts).
// Worlds (SCENE_PLAN.md §0):
//   CAMPUS — real students / campus / libraries in cool modern daylight (grade "campus").
//   SCREEN — the signature 2D token world on deep graphite-teal: the TOKEN METER, our own neutral chat UI (grade "screen").
//   NIGHT  — desk lamps, midnight, the weekly burn (grade "night").
//   CITY   — Shanghai / Chinese cities at dusk (grade "city").
//   PAPER  — price tags, stipend, citation cards (grade "paper").
// Colours ARE the argument: TOKEN cyan-teal · RUBLE warm gold · BURN ember-coral (tokens that expire at midnight) ·
// GOOD green (learning) · BAD crimson (worse on the test). Lime stays for numbers only.
export { C, FONT, ease, sec } from "../theme";
export const AS = {
  ink0: "#05090D", ink1: "#0B141B", ink2: "#132530", inkEdge: "#020406",   // screen world background (graphite-teal)
  token: "#3FE0D0", tokenDeep: "#0CB5B4", tokenGlow: "rgba(63,224,208,0.35)", // tokens
  rub: "#F2C14E", rubDeep: "#B8861B",                                           // rubles / stipend
  burn: "#FF6A3D", burnHot: "#FFC36A", ash: "#5B6168",                          // burning down at midnight
  good: "#5BD69B", bad: "#E0485F",
  ui: "#121B23", uiEdge: "rgba(255,255,255,0.12)", uiText: "#E9EEF2", uiDim: "#8A98A5", me: "#1F3A4A", bot: "#18242E",
  paper: "#F6F1E7", paperShade: "#E3D9C6", ink: "#1C1A17", inkDim: "#6A645A", tick: "#D64058",
  plate: "rgba(6,12,18,0.82)", plateEdge: "rgba(255,255,255,0.18)",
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
