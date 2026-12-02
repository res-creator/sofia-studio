// io: film-time tables for the HUD (lib/io/Hud.tsx). FILL-IN from internet_off/film.json + words.json (director, step 2); film FRAMES (30 fps).
//   CLOCK_KEYS: [film frame, minutes of the day] — piecewise linear. Flat = the clock runs slowly inside a chapter; steep = the spins in the
//   music pauses (00:00 → 07:00, 11:00 → 14:00) and the jumps on the chapter cards.
//   HUD_FROM: the clock appears on «…ровно на сутки» (cold open). WALLET: the 500 ₽ chip events.
import { interpolate } from "remotion";
export const CLOCK_KEYS: [number, number][] = [
  [0, 0], [1594, 0],                                   // cold open + card «00:00 ТИШИНА»: 00:00
  [3162, 40], [3351, 418], [3370, 420],                // c1 runs to 00:40; MUSIC PAUSE after «А утром проснутся остальные.» spins to 07:00 (card)
  [4826, 490], [4996, 490], [5061, 540],               // c2 07:00 → 08:10, FREEZES during the subscribe gag (160.8–166.5 s), card 09:00
  [7863, 630], [7927, 660],                            // c3 09:00 → 10:30, card 11:00
  [10268, 700], [10470, 838], [10482, 840],            // c4 11:00 → 11:40; MUSIC PAUSE after «А днём сломается…» spins to 14:00 (card)
  [12066, 990], [12161, 1080],                         // c5 14:00 → 16:30, card 18:00
  [12809, 1120], [12976, 1200], [15002, 1300], [15066, 1320], // c6 18:00 → 18:40, MUSIC PAUSE (427–432.5 s) → 20:00, → 21:40, card 22:00
  [17364, 1430], [17429, 1440],                        // c7 22:00 → 23:50, card «24:00 СЕТЬ ВЕРНУЛАСЬ»: 24:00 to the end
];
export const HUD_FROM = 807;
// pop: lands at the end of c0 0.07. shake: «500 рублей на весь день … Ехать или идти пешком?» (156.28 s, 158.46 s). glow: «ваши 500 рублей
// теперь самые важные деньги» (258.40 s), finale «в кошельке прямо сейчас» (624.26 s). shrink: «из тех самых 500 рублей» (батарейки, 439.16 s).
export const WALLET = { pop: 1156, shake: [4688, 4754], glow: [7752, 18728], shrink: 13175 };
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
