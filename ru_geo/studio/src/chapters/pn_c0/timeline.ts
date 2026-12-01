import type { Shot } from "../../lib/Edit";

// Cold open of «Мы остановили время. Где сейчас все 8 миллиардов людей?» — film 0.00–53.90 s (card «1 КТО СПИТ» at 53.91 s = frame 1617).
// 30 fps, local = film (FILM_FROM 0). Cuts sit in real voice pauses (people_now/pauses.txt, silencedetect −38 dB/0.18 s) or 2–4 frames
// before a word start (people_now/words.json, faster-whisper small). Voice starts at 1.06 s; frame 0 already shows the wing over the clouds.
// The ONE 3D shot of the film is 0.05 (Earth, 4.0 s, lib/bt/Earth ThreeCanvas — verified NOT black headless). See people_now/SCENE_PLAN.md §3.
export const FILM_FROM = 0;
export const SHOTS: Shot[] = [
  { id: "0.01", from: 0, to: 138, name: "wing" },       // 0.00–4.60  «Прямо сейчас над вашей головой летит целая Эстония.» real: wing above a cloud tower
  { id: "0.02", from: 138, to: 318, name: "air" },      // 4.60–10.60 «Примерно миллион триста тысяч человек сидят в креслах самолётов, большинство выше облаков.» real: passenger at a window; ≈ 1,3 млн
  { id: "0.03", from: 318, to: 418, name: "estonia" },  // 10.60–13.93 «Почти столько живёт во всей Эстонии.» 2D map zoomed to the Baltic: ЭСТОНИЯ 1,36 млн ≈ 1,3 млн в воздухе
  { id: "0.04", from: 418, to: 597, name: "freeze" },   // 13.93–19.90 «Давайте остановим время. Обычная декабрьская среда, ровно двенадцать часов по Москве.» real crowd FREEZES; stop clock 12:00
  { id: "0.05", from: 597, to: 717, name: "earth" },    // 19.90–23.90 «Восемь миллиардов триста миллионов человек замирают там, где были.» THE 3D shot: Earth with the real day/night line; 8,3 млрд
  { id: "0.06", from: 717, to: 894, name: "who" },      // 23.90–29.80 «Мы прикинули, где сейчас они все: кто спит, кто летит, кто за партой.» 2D night map; 3 icon chips on the 3 words
  { id: "0.07", from: 894, to: 996, name: "third" },    // 29.80–33.20 «Кажется, что сейчас спит треть человечества.» real: night apartment blocks; «СПИТ ТРЕТЬ?»
  { id: "0.08", from: 996, to: 1167, name: "where" },   // 33.20–38.90 «А сколько на самом деле? И почему почти все спящие собрались в одной части света?» 2D: dots 1/3 → «?»; map night side + «?»
  { id: "0.09", from: 1167, to: 1278, name: "skyunder" }, // 38.90–42.60 «Где сейчас больше людей, в небе или под землёй?» split: clouds / metro tunnel
  { id: "0.10", from: 1278, to: 1553, name: "ages" },   // 42.60–51.77 «А в конце вы узнаете, кого … больше: тех, кому сто лет и больше, или тех, кому меньше одного дня.» 2D: 100+ vs < 1 дня, «?»
  { id: "0.11", from: 1553, to: 1617, name: "title", out: "flash" }, // 51.77–53.90 (no voice) title over the night map → П2 flash into the ch.1 card
];
export const TOTAL = 1617;
