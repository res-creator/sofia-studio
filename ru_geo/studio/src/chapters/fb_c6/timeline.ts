import type { Shot } from "../../lib/Edit";

// Chapter 6 «ПРОГНОЗ МОЖНО ИЗМЕНИТЬ» — film 523.42–581.30 s (FILM_FROM 15703 = round(523.42×30), TOTAL 1736 → film end frame 17439).
// Local frame = film × 30 − 15703. Voice starts at 524.48 (pause end; whisper says 523.92) = local 32 → card 0–30. Cuts in pauses
// (friend_breakup/pauses.txt). Last word «четырёх» ends 580.50; the last image holds to 581.30 (0.8 s). NO 3D. Builder B.
export const FILM_FROM = 15703;
export const SHOTS: Shot[] = [
  { id: "6.01", from: 0, to: 31, name: "card" },            // 523.42–524.45 card «6 ПРОГНОЗ МОЖНО ИЗМЕНИТЬ» over the SP1 network, blurred
  { id: "6.02", from: 31, to: 233, name: "ghosts" },        // 524.45–531.18 «Так видим ли мы чужую дружбу лучше своей? Чужую иногда угадываем наперёд, хоть и редко.» c0 callback on a NEW crowd (pause 531.00–531.45)
  { id: "6.03", from: 233, to: 463, name: "recip" },        // 531.18–538.85 «Свою чаще переоцениваем … примерно в половине случаев.» 10 one-way arrows, half get a return (pause 538.49–539.26)
  { id: "6.04", from: 463, to: 691, name: "weather" },      // 538.85–546.45 «Но у прогноза о дружбе есть свойство … можно влиять.» clouds timelapse + a thread thickens (pause 546.38–546.58)
  { id: "6.05", from: 691, to: 826, name: "call" },         // 546.45–550.95 «Ни одна из этих работ не проверяла. Спасает ли дружбу звонок?» 2.5D phone on a table (pause 550.79–551.17)
  { id: "6.06", from: 826, to: 1067, name: "invest" },      // 550.95–558.98 «Но в британской работе Данбара … слабели медленнее.» friends from behind + citation + thick thread (pause 558.66–559.40)
  { id: "6.07", from: 1067, to: 1289, name: "circle" },     // 558.98–566.38 «И ещё одно утешение … кто-то уходит, кто-то приходит.» station + swap ring (pause 566.28–566.53)
  { id: "6.08", from: 1289, to: 1520, name: "zoom" },       // 566.38–574.08 «Вопрос только в том, кого вы хотите оставить … конкретный день.» SP1 zoom out, one node lit, calendar (pause 573.76–574.53)
  { id: "6.09", from: 1520, to: 1736, name: "digits" },     // 574.08–581.30 «Напишите в комментариях одну цифру … от нуля до четырёх?» dusk + digits 0–4; ends 0.8 s after the last word
];
export const TOTAL = 1736;
