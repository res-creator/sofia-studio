// io: film-time tables for the HUD (lib/io/Hud.tsx). FILL-IN from internet_off/film.json + words.json (director, step 2); film FRAMES (30 fps).
//   CLOCK_KEYS: [film frame, minutes of the day] — piecewise linear. Flat = the clock runs slowly inside a chapter; steep = the spins in the
//   music pauses (00:00 → 07:00, 11:00 → 14:00) and the jumps on the chapter cards.
//   HUD_FROM: the clock appears on «…ровно на сутки» (cold open). WALLET: the 500 ₽ chip events.
import { interpolate } from "remotion";
export const CLOCK_KEYS: [number, number][] = [[0, 0], [1, 0]];
export const HUD_FROM = 0;
export const WALLET = { pop: 0, shake: [] as number[], glow: [] as number[], shrink: 0 };
const c = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const dayMinutes = (F: number) => interpolate(F, CLOCK_KEYS.map((k) => k[0]), CLOCK_KEYS.map((k) => k[1]), c);
export const hudOn = (F: number) => interpolate(F, [HUD_FROM, HUD_FROM + 8], [0, 1], c);
export const walletFx = (F: number) => {
  const pop = interpolate(F, [WALLET.pop, WALLET.pop + 10], [0, 1], c);
  const bump = (a: number, len: number) => interpolate(F, [a, a + 4, a + len], [0, 1, 0], c);
  const shake = Math.max(0, ...WALLET.shake.map((a) => bump(a, 22)));
  const glow = Math.max(0, ...WALLET.glow.map((a) => bump(a, 40)));
  const shrink = WALLET.shrink ? interpolate(F, [WALLET.shrink, WALLET.shrink + 12], [0, 1], c) : 0;
  return { pop, shake, glow, shrink };
};
