// «Мысленный эксперимент» — visual tokens from docs/VISUAL_STANDARD.md v2 (section 2–4).
import { Easing } from "remotion";

export const C = {
  graphiteCenter: "#444546",
  graphiteEdge: "#0F1013",
  techCenter: "#03101B",
  techEdge: "#010207",
  techGrid: "#0A1C2A",
  techLine: "#6FA8D6", // blueprint line colour, used at 5–8% opacity
  studioCenter: "#E6E8EA",
  studioEdge: "#8E959C",
  lime: "#D7E012",
  limeOutline: "#1A1A1A",
  teal: "#0CB5B4",
  tealBright: "#00D8D8",
  crimson: "#D64058",
  crimsonBright: "#E0204F",
  ourBlue: "#264F8B",
  theirRed: "#7E4344",
  white: "#FFFFFF",
  textShadow: "0 4px 12px rgba(0,0,0,.6)",
};

export const FONT = {
  head: "Montserrat", // ExtraBold/Black: numbers, big words, chapter words
  small: "Golos Text", // small captions, sources
};

export const W = 1920;
export const H = 1080;
export const FPS = 30;

// Easing presets measured on the reference (section 5–6)
export const ease = {
  out: Easing.bezier(0.16, 1, 0.3, 1), // ease-out-cubic-ish, slides 0.4 s
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  in: Easing.bezier(0.5, 0, 0.75, 0),
  back: Easing.bezier(0.34, 1.56, 0.64, 1), // ease-out-back, drops 0.35 s
  snap: Easing.bezier(0.05, 0.9, 0.1, 1), // very fast pull-backs (П3)
};

export const sec = (s: number) => Math.round(s * FPS);

// ---- «Почему почти невозможно стать папой?» (studio kit): three worlds, each with its own palette ----
/** Race world (real, human scale, daylight): broadcast-HUD colours. */
export const RACE = {
  panel: "rgba(8,12,18,0.78)", panelEdge: "rgba(255,255,255,0.16)", accent: C.lime, live: "#FF3B3B", text: "#FFFFFF", dim: "rgba(255,255,255,0.62)",
};
/** Micro world (scientific macro): deep teal fluid, cyan rims, warm amber accents, lab-instrument HUD. */
export const MICRO = {
  deep: "#01090D", fluid: "#05323C", haze: "#14707C", rim: "#A6F6FF", core: "#2E95A3", amber: "#FFB547", amberDeep: "#C8741E",
  hud: "#BFF6FF", hudDim: "rgba(191,246,255,0.55)", tag: C.lime,
};
/** Data / history world: warm paper, sepia ink, soft daylight. */
export const PAPER = {
  light: "#EFE4CF", mid: "#D8C6A3", dark: "#3A2A1A", ink: "#2B1D10", warm: "#F3B25F", red: "#B4432F",
};
