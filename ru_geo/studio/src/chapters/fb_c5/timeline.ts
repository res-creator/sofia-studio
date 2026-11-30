import type { Shot } from "../../lib/Edit";

// Chapter 5 «САМОПРОВЕРКА» — film 427.71–523.42 s (FILM_FROM 12831 = round(427.71×30), TOTAL 2872 → next chapter at frame 15703).
// Local frame = film × 30 − 12831. Voice starts at 428.76 (pause end; whisper says 428.30) = local 32 → card 0–29. Cuts in pauses
// (friend_breakup/pauses.txt) or 2–4 frames before a word start (words.json). NO 3D. Builder B. The music bed nearly drops out at
// film ≈ 509–515 (shots 5.15/5.16): the picture keeps moving there and the SFX bus carries a soft pad (tools/fb/sfx_fb_c5.py).
export const FILM_FROM = 12831;
export const SHOTS: Shot[] = [
  { id: "5.01", from: 0, to: 30, name: "card" },            // 427.71–428.71 card «5 САМОПРОВЕРКА» over the self-check card world, blurred
  { id: "5.02", from: 30, to: 197, name: "intro" },         // 428.71–434.27 «Это самопроверка, а не прогноз. 4 вопроса …» notebook + card «НЕ ПРОГНОЗ» (pause 434.09–434.40)
  { id: "5.03", from: 197, to: 425, name: "pause" },        // 434.27–441.87 «Вспомните одного друга … ставьте себе галочку.» coffee + pause icon + tick demo (pause 441.45–442.25)
  { id: "5.04", from: 425, to: 582, name: "q1" },           // 441.87–447.10 «Первый. Сколько у вас общих друзей? Если ни одного, галочка,» ВЫ + друг, 0 общих (pause 446.96–447.23)
  { id: "5.05", from: 582, to: 721, name: "photos" },       // 447.10–451.73 «это не приговор … друг из другой жизни.» 2.5D old photos (pause 451.56–451.97)
  { id: "5.06", from: 721, to: 909, name: "firstYear" },    // 451.73–458.00 «Просто у первокурсников … связано с распадом.» SP8 callback: triangles hold, lone pair snaps (pause 457.64–458.44)
  { id: "5.07", from: 909, to: 1151, name: "q2" },          // 458.00–466.07 «Второй. … не вам, а вашему общему знакомому.» three friends far, observer node (pause 465.95–466.17)
  { id: "5.08", from: 1151, to: 1325, name: "q2b" },        // 466.07–471.87 «Если бы его спросили … замялся, галочка,» observer + bubble + tick (pause 471.75–472.01)
  { id: "5.09", from: 1325, to: 1503, name: "noCheck" },    // 471.87–477.80 «для вашей пары это никто не проверял …» friends from behind, НАША АДАПТАЦИЯ (pause 477.39–478.17)
  { id: "5.10", from: 1503, to: 1767, name: "q3" },         // 477.80–486.60 «Третий. Сколько часов … меньше двух, галочка,» hour bar < 2 ч (cut 3 f before «лайки» 486.70)
  { id: "5.11", from: 1767, to: 1927, name: "likes" },      // 486.60–491.93 «лайки не считаются, стикеры тоже. И надо как-нибудь встретиться тоже.» our icons struck (pause 491.61–492.33)
  { id: "5.12", from: 1927, to: 2157, name: "q4" },         // 491.93–499.60 «Четвёртый. … если не уверены, галочка.» SILHOUETTES 3/3, one-way arrow, «?» (pause 499.29–500.03)
  { id: "5.13", from: 2157, to: 2288, name: "scale" },      // 499.60–503.97 «Теперь считаем. Шкалу мы придумали сами …» notebook (other trim) + stamp (pause 503.85–504.12)
  { id: "5.14", from: 2288, to: 2453, name: "band01" },     // 503.97–509.47 «Ноль или одна галочка. У дружбы есть опоры …» band 0–1 (pause 509.30–509.65)
  { id: "5.15", from: 2453, to: 2538, name: "write" },      // 509.47–512.30 «Две. Просто повод написать первым.» hands on a phone + band 2 (pause 512.09–512.48)
  { id: "5.16", from: 2538, to: 2872, name: "band34", out: "flash" }, // 512.30–523.42 «Три или четыре … общих людей и общего времени.» all bands, 3–4 lit → П2 flash
];
export const TOTAL = 2872;
