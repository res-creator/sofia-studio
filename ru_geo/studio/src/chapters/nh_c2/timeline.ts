import type { Shot } from "../../lib/Edit";

// Chapter 2 «КТО ВАМ РОДНЯ» — film 109.10–181.69 s (FILM_FROM 3273, TOTAL 2178). Local = round(film s × 30) − 3273.
// Cuts in voice pauses (pauses.txt) or 2–4 frames before word starts (words.json). NO 3D. SP2 the Japanese tree drawn on the words (two parts with a
// real «последняя ветка» insert), cousins cut, subscribe gag, SP6 map 2,9 → 4,5 млн, the tree empties, a silent phone.
export const FILM_FROM = 3273;
export const SHOTS: Shot[] = [
  { id: "2.01", from: 0, to: 30, name: "card" },        // 109.10–110.10 card «2 КТО ВАМ РОДНЯ» (bg: the tree world)
  { id: "2.02", from: 30, to: 138, name: "ink" },       // 110.10–113.70 «Нарисуем ваше семейное дерево по японскому закону.» a hand writing with a pen
  { id: "2.03", from: 138, to: 420, name: "tree1" },    // 113.70–123.10 «Супруг наследует всегда … дети. Если детей нет, родители. … братья и сестры.» SP2
  { id: "2.04", from: 420, to: 468, name: "branch" },   // 123.10–124.70 «И последняя ветка,» bare branches against the sky
  { id: "2.05", from: 468, to: 677, name: "tree2" },    // 124.70–131.67 «если брат или сестра уже умерли, их дети – ваши племянники. На этом дерево обрывается.»
  { id: "2.06", from: 677, to: 857, name: "cousins" },  // 131.67–137.67 «Двоюродные братья и сестры … не наследники, даже если вы дружили всю жизнь,» two kids walking away
  { id: "2.07", from: 857, to: 1032, name: "will" },    // 137.67–143.50 «получить что-то они могут по завещанию. Или через суд, но об этом чуть позже.» a pen signing
  { id: "2.08", from: 1032, to: 1287, name: "sub" },    // 143.50–152.00 «Кстати, подписка … Нажмите, пока закон не передумал.» our own button; the cousins' ✕ lifts
  { id: "2.09", from: 1287, to: 1452, name: "walker" }, // 152.00–157.50 «А людей, у которых нет никого даже в этом узком кругу, становится всё больше.» a man walking alone, far
  { id: "2.10", from: 1452, to: 1639, name: "map1" },   // 157.50–163.74 «По оценке японского исследовательского института, пожилых без родственников до третьей степени,» map
  { id: "2.11", from: 1639, to: 1695, name: "windows" },// 163.74–165.60 «то есть даже без племянников» 2.5D apartment balconies at night
  { id: "2.12", from: 1695, to: 1944, name: "map2" },   // 165.60–173.90 «в 24-м году было почти 3 миллиона. К 2050-му … почти 4,5 миллиона.» SP6 dots
  { id: "2.13", from: 1944, to: 2075, name: "empty" },  // 173.90–178.25 «А теперь представьте, что в этом узком кругу никого нет» the tree empties over a dark block
  { id: "2.14", from: 2075, to: 2178, name: "phone", out: "flash" }, // 178.25–181.69 «и никто не звонит.» 2.5D a phone lying silent on a table
];
export const TOTAL = 2178;
