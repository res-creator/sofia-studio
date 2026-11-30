// «Что если вы видите чужую дружбу лучше, чем свою?» (fb) — episode tokens on top of the channel theme (../theme.ts).
// Three worlds (SCENE_PLAN.md §0):
//   CAMPUS  — real footage of students / campus / city in warm autumn daylight (grade "campus").
//   NETWORK — the signature 2D friendship graph on deep ink-navy: warm glowing nodes = people, threads = friendships (grade "network").
//   SELF    — cool window/reflection world for «а свою?» moments (grade "window").
// Edge colours ARE the argument: MUTUAL warm white · GHOST cyan dashed (a friendship somebody «sees» that isn't there yet) ·
// NEW green (formed) · BROKEN coral (dissolves) · ONE-WAY amber arrow (I call you a friend, you don't). Lime stays for numbers only.
export { C, FONT, ease, sec } from "../theme";
export const FB = {
  ink0: "#060B14", ink1: "#0D1726", ink2: "#18263D", inkEdge: "#020408", // network world background (navy-ink)
  node: "#FFF3E2", nodeGlow: "#FFC98A", nodeDim: "#7D8796",                 // people = warm lamp-lit dots
  mutual: "#FFE9CC", ghost: "#7FD8EA", made: "#5BD69B", broken: "#FF6B5E", oneway: "#F4B544",
  you: "#FFB547",                                                            // the viewer's own node «ВЫ»
  paper: "#F6F1E7", paperShade: "#E3D9C6", ink: "#1C1A17", inkDim: "#6A645A", tick: "#D64058",
  plate: "rgba(6,12,22,0.82)", plateEdge: "rgba(255,255,255,0.18)",
  sky: "#BFD9EA", warm: "#F2C38A",
};
/** Minimum type sizes (owner rule): main words ≥ 65 px, secondary captions ≥ 38 px; keep 80 px from every edge. */
export const TYPE = { main: 72, mainBig: 120, label: 42, labelMin: 38, safe: 80 };
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Deterministic PRNG (mulberry32) — every network layout is reproducible frame to frame and render to render. */
export const rng = (seed: number) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
