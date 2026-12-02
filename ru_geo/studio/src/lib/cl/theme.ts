// «Мир без наличных. Вы в минусе?» (cl) — episode tokens on top of the channel theme (../theme.ts). SCENE_PLAN: ru_geo/cashless/SCENE_PLAN.md.
// Worlds (grade looks in Grade.tsx):
//   UI     — the signature 2D world: OUR neutral terminal, card, banknotes, ATM, receipt, calculator, signs (grade "ui", ClBg).
//   STORE  — supermarket checkout, queues, shop counters (grade "store", neutral warm fluorescent).
//   NORDIC — Stockholm/Oslo/Bergen, winter, red country houses (grade "nordic", cool, a touch desaturated).
//   DARK   — blackout: dark streets, candles, night city (grade "dark", deep blue with warm candle highlights).
//   INDIA  — Indian streets, markets, vendors (grade "india", warm dusty gold).
//   RUSSIA — Russian winter city, evening shops (grade "russia", cold blue-grey with warm windows).
// Colours ARE the argument: CARD blue = безнал (anything that needs power + network + a server) · CASH gold = наличные (paper in your
// hand) · OFF red = сбой / отказ / «нет связи» · OK green = работает, «плюс» · FEE orange = комиссия, скрытая цена · lime C.lime = numbers only.
export { C, FONT, ease, sec } from "../theme";
export const CL = {
  ink0: "#0A0C10", ink1: "#12161E", ink2: "#1C2230", inkEdge: "#030407",
  card: "#6EA8FF", cardDim: "rgba(110,168,255,0.38)", cardDeep: "#2C4F8F",
  cash: "#F2C14E", cashDeep: "#B8861B", cashDim: "rgba(242,193,78,0.4)",
  off: "#F0566A", offDim: "rgba(240,86,106,0.45)",
  ok: "#5BD08A", okDim: "rgba(91,208,138,0.4)",
  fee: "#FF9A4A", feeDim: "rgba(255,154,74,0.4)",
  ghost: "rgba(255,255,255,0.26)",
  screen: "#0E141F", screenEdge: "#2A3446", screenText: "#E8EEF6", screenDim: "#7D8899",
  paper: "#F4F1EA", paperShade: "#DCD6C8", ink: "#161A20", inkDim: "#6B7078", marker: "#1B2A6B",
  plate: "rgba(8,10,16,0.84)", plateEdge: "rgba(255,255,255,0.18)",
  // banknote tints (generic notes, NO real designs): neutral paper tones per «currency world»
  noteKrona: ["#B9C7D9", "#6E86A6"], noteRupee: ["#D7C3E0", "#8E6FA3"], noteRuble: ["#D9CDB5", "#9A8360"], noteEuro: ["#C9D9C5", "#6F9A6A"],
  noteNeutral: ["#D6D9CF", "#8A9182"],
};
/** Minimum type sizes (owner rule): main words ≥ 65 px, secondary captions ≥ 38 px; keep 80 px from every edge. */
export const TYPE = { main: 72, mainBig: 120, label: 42, labelMin: 38, safe: 80 };
export { clamp, lerp, rng, kf } from "../nd/theme";
