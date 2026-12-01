import type { Shot } from "../../lib/Edit";

// Chapter 6 «ЯПОНСКИЙ ОТВЕТ» — film 410.81–482.93 s (FILM_FROM 12324, TOTAL 2164; card «7 А КАК В РОССИИ» at 482.93). Builder B.
// Cuts in voice pauses (no_heirs/pauses.txt) or 2–4 frames before a word (words.json; «сюкацу» is heard as «сюк отцу»). NO 3D.
export const FILM_FROM = 12324;
export const SHOTS: Shot[] = [
  { id: "6.01", from: 0, to: 31, name: "card" },          // 410.81–411.84 card «6 ЯПОНСКИЙ ОТВЕТ» over the morning lake (blurred)
  { id: "6.02", from: 31, to: 339, name: "shukatsu" },    // 411.84–422.10 «У японцев есть слово сюкацу … и читается точно так же.» 2D: СЮКАЦУ + two cards 終活 / 就活
  { id: "6.03", from: 339, to: 467, name: "catarm" },     // 422.10–426.37 «Только здесь ищут не работу, а того, кто возьмёт кота.» real kitten in an arm
  { id: "6.04", from: 467, to: 549, name: "letter" },     // 426.37–429.10 «Завещание, написанное от руки,» real hand writing
  { id: "6.05", from: 549, to: 674, name: "archive" },    // 429.10–433.27 «можно сдать государству на хранение, как чемодан в камеру.» 2.5D archive + envelope
  { id: "6.06", from: 674, to: 852, name: "count" },      // 433.27–439.20 «К лету 25-го года заявок … больше 100 тысяч.» 2D counter 100 000+
  { id: "6.07", from: 852, to: 1043, name: "yokosuka" },  // 439.20–445.57 «В Йокосуке можно заранее записать в мэрии…» map pin ЙОКОСУКА + 2 chips
  { id: "6.08", from: 1043, to: 1229, name: "yokohama" }, // 445.57–451.77 «А Йокогама сама принимает наследство … на что пойдут деньги,» real skyline
  { id: "6.09", from: 1229, to: 1365, name: "choice" },   // 451.77–456.30 «на свой район или … на помощь людям с инвалидностью.» 2D two options
  { id: "6.10", from: 1365, to: 1601, name: "diet" },     // 456.30–464.17 «И самое свежее. В июне 26-го года парламент принял поправки…» 2.5D National Diet Building
  { id: "6.11", from: 1601, to: 1706, name: "hands" },    // 464.17–467.67 «Для пожилых без родных появится общественная служба.» real hands holding hands
  { id: "6.12", from: 1706, to: 1914, name: "help" },     // 467.67–474.60 «Она поможет лечь в больницу … разберёт вещи.» 2D paper checklist ticking
  { id: "6.13", from: 1914, to: 2164, name: "by2028", out: "flash" }, // 474.60–482.93 «Для небогатых бесплатно или недорого. … не позже 28-го года.» real night bay, К 2028 → flash
];
export const TOTAL = 2164;
