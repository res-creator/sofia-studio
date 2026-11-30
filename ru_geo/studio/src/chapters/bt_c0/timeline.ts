import type { Shot } from "../../lib/Edit";

// Cold open of «Что если бы вы платили налог за то, что дышите?» — film 0.00–57.04 s (card «1 ВЫДОХ ЧЕЛОВЕЧЕСТВА» at 57.04).
// 30 fps, local = film (FILM_FROM 0). Cuts sit in real voice pauses (breath_tax/pauses.txt, silencedetect −38 dB/0.18 s) or just
// before word starts (breath_tax/words.json, faster-whisper small). See breath_tax/SCENE_PLAN.md §ХОЛОДНЫЙ СТАРТ.
export const FILM_FROM = 0;
export const SHOTS: Shot[] = [
  { id: "0.01", from: 0, to: 82, name: "breath" },          // 0.00–2.72  «Вам пришёл счёт за воздух.»                       real: calm breath outdoors, «СЧЁТ ЗА ВОЗДУХ»
  { id: "0.02", from: 82, to: 284, name: "invoice" },       // 2.72–9.47  «Квитанция … Начислено за год: две тысячи сто рублей.» 3D desk: invoice out of envelope, 2 100 ₽
  { id: "0.03", from: 284, to: 348, name: "reading" },      // 9.47–11.60 «Вы перечитываете её дважды.»                     real: reading papers, «ДВАЖДЫ»
  { id: "0.04", from: 348, to: 441, name: "shopPlane" },    // 11.60–14.70 «Вы ничего не покупали и никуда не летали.»       real ×2, each struck out
  { id: "0.05", from: 441, to: 495, name: "justBreath" },   // 14.70–16.50 «Вы просто дышали.»                              real breath + lungs inflate
  { id: "0.06", from: 495, to: 548, name: "stamp" },        // 16.50–18.27 «Квитанцию мы придумали.»                        3D: stamp «ВЫДУМАНО» slams
  { id: "0.07", from: 548, to: 605, name: "tonsReal" },     // 18.27–20.17 «А вот тонны настоящие.»                         real crowd + breath puffs, word
  { id: "0.08", from: 605, to: 714, name: "bath" },         // 20.17–23.80 «Учёные из английского университета Бат вместе с коллегами» real Roman Baths, tag
  { id: "0.09", from: 714, to: 930, name: "earthBreath" },  // 23.80–31.00 «…сложили выдохи всех людей на Земле. За 2015 год вышло больше двух миллиардов» 3D Earth + puffs, > 2 млрд т
  { id: "0.10", from: 930, to: 993, name: "crowdCo2" },     // 31.00–33.10 «…тонн углекислого газа.»                       real crowd trim B + puffs, number holds
  { id: "0.11", from: 993, to: 1095, name: "aviation" },    // 33.10–36.50 «Больше чем вдвое против всей мировой авиации.»   real takeoff + two bars in the sky
  { id: "0.12", from: 1095, to: 1275, name: "wheatHook" },  // 36.50–42.50 «Только есть подвох … не греют планету. Почему, расскажу.» wheat + flat thermometer, «ПОЧЕМУ?»
  { id: "0.13", from: 1275, to: 1413, name: "meter" },      // 42.50–47.10 «Сегодня вы попробуете этот налог заплатить и даже уменьшить.» lungs + tariff gauge up/down
  { id: "0.14", from: 1413, to: 1581, name: "courier" },    // 47.10–52.70 «А в конце узнаете … курьер на велосипеде платил бы больше,» 3D figurine courier
  { id: "0.15", from: 1581, to: 1650, name: "jet" },        // 52.70–55.00 «…чем пассажир частного самолёта.»               real private jet, ПЛАТИТ МЕНЬШЕ
  { id: "0.16", from: 1650, to: 1711, name: "title", out: "flash" }, // 55.00–57.04 (no voice) title over steam → П2 flash into ch.1 card
];
export const TOTAL = 1711;
