import type { Shot } from "../../lib/Edit";

// Chapter 3 «ЧЕГО ЭТА ЦИФРА НЕ ЗНАЧИТ» — film 223.28–287.64 s (FILM_FROM 6698, TOTAL 1931). Local = round(film s × 30) − 6698.
// Cuts in voice pauses (no_diploma/pauses.txt) or 2–4 frames before a word (words.json). NO 3D. TWIN 3 (3.03) = the film's last twin scene.
// SP10 error bar + draft → journal (3.05, 3.07), SP11 two desks (3.09). See no_diploma/SCENE_PLAN.md §4.
export const FILM_FROM = 6698;
export const SHOTS: Shot[] = [
  { id: "3.00", from: 0, to: 30, name: "card" },        // 223.28–224.28 card «3 ЧЕГО ЭТА ЦИФРА НЕ ЗНАЧИТ» (bg: magnifier, blurred)
  { id: "3.01", from: 30, to: 97, name: "q" },          // 224.28–226.50 «А теперь о том, чего эта цифра не значит.» «+4 600 $» + crimson «?»
  { id: "3.02", from: 97, to: 171, name: "dice" },      // 226.50–228.97 «Вас взяли не по жребию,» real: two dice roll
  { id: "3.03", from: 171, to: 280, name: "twin3" },    // 228.97–232.60 «может, вы просто сильнее двойника и пробились бы и так.» TWIN 3
  { id: "3.04", from: 280, to: 445, name: "lens" },     // 232.60–238.10 «Учёные сравнивали похожих людей, но всего … в данных не увидишь.» real: a magnifier
  { id: "3.05", from: 445, to: 667, name: "error" },    // 238.10–245.50 «И точность скромная. С учётом погрешности прибавка может быть и 4 %, и 23.» SP10
  { id: "3.06", from: 667, to: 726, name: "pen" },      // 245.50–247.47 «А в черновике этой статьи» real: a pen writing
  { id: "3.07", from: 726, to: 1077, name: "paper" },   // 247.47–259.17 «в 2025 году стояло 6 000 … в журнале 4 600. 1 400 долларов потерялись где-то по дороге.» paper notes
  { id: "3.08", from: 1077, to: 1152, name: "usa" },    // 259.17–261.67 «И всё это только про США.» real: a US street + stamp
  { id: "3.09", from: 1152, to: 1483, name: "desks" },  // 261.67–272.70 «И главное … по ранней версии … человек без диплома обычно получал меньше.» SP11
  { id: "3.10", from: 1483, to: 1641, name: "quote" },  // 272.70–277.97 «Учёные прямо пишут: отказ от требования снижает расходы на зарплату.» real: hands count money + quote card
  { id: "3.11", from: 1641, to: 1726, name: "less" },   // 277.97–280.80 «Работа та же, а платить можно меньше.» real: same hands, later trim
  { id: "3.12", from: 1726, to: 1861, name: "papers" }, // 280.80–285.30 «Казалось бы, бери таких людей. Но брать их больше почти не стали.» real: an office copier corner
  { id: "3.13", from: 1861, to: 1931, name: "tail", out: "flash" }, // 285.30–287.64 (no voice) same corner, later trim → П2 flash into the ch.4 card
];
export const TOTAL = 1931;
