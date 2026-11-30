// «Что если бы к врачу вас водил наёмный «внук»?» (hg) — episode tokens on top of the channel theme (../theme.ts).
import { C } from "../theme";

/** Fictional characters: one colour each, used on persona cards, labels and map lines. */
export const PERSONA = {
  zhao: "#F3B25F", // бабушка Чжао — warm amber
  wei: "#19C3C0", // сын Вэй — teal (distance, cool)
  lin: "#FF7A59", // Сяо Линь — coral
};

/** Four worlds (SCENE_PLAN.md). */
export const HG = {
  // world 1: hospital city (cool daylight) + app UI
  ui: "#FFFFFF", uiInk: "#14181F", uiDim: "#6B7480", uiLine: "#E3E7EC", uiAccent: "#1FA971", uiBlue: "#2F6FED",
  // world 3: the desk (warm lamp, paper, ink)
  paper: "#F4EFE4", paperShade: "#E2D8C4", ink: "#1C1A17", stamp: "#C8323A", stampInk: "rgba(200,50,58,0.86)",
  lamp: "rgba(255,196,128,0.32)",
  // world 4: light studio
  studio: "#E9ECEF", studioEdge: "#A3ABB4", studioInk: "#1B2027",
  good: C.teal, bad: C.crimsonBright, num: C.lime, numOutline: C.limeOutline,
  shadow: "0 4px 14px rgba(0,0,0,.55)",
};

export const CJK = "'WenQuanYi Zen Hei', 'Noto Sans CJK SC', sans-serif";
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
