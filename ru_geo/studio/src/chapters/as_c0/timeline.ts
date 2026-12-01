import type { Shot } from "../../lib/Edit";

// Cold open of «Что если бы вместо стипендии вам платили нейросетью?» — film 0.00–53.36 s (card «1 ЗАРПЛАТА В ТОКЕНАХ» at 53.36).
// 30 fps, local = film (FILM_FROM 0). Cuts sit in real voice pauses (ai_stipend/pauses.txt, silencedetect −38 dB/0.18 s) or 2–4 frames
// before a word start (ai_stipend/words.json, faster-whisper small). NO 3D. See ai_stipend/SCENE_PLAN.md §3.
export const FILM_FROM = 0;
export const SHOTS: Shot[] = [
  { id: "0.01", from: 0, to: 205, name: "wake" },        // 0.00–6.83  «Представьте: понедельник, восемь утра. На ваш студенческий аккаунт приходит начисление.» real: waking with a phone; our notification card
  { id: "0.02", from: 205, to: 312, name: "meter" },     // 6.83–10.40 «Не рубли. До ста миллионов токенов нейросети.» ₽ tag struck → SIGNATURE token meter fills to 100 000 000
  { id: "0.03", from: 312, to: 492, name: "price" },     // 10.40–16.40 «Если платить за них самому, на дорогой модели это больше ста тысяч рублей. В неделю.» hands on a keyboard + price tag «> 100 000 ₽», stamp В НЕДЕЛЮ
  { id: "0.04", from: 492, to: 633, name: "read" },      // 16.40–21.10 «Чтобы прочитать столько текста, вам пришлось бы читать без сна полгода.» 2.5D library (Depth25) + ≈ 186 суток
  { id: "0.05", from: 633, to: 831, name: "shanghai" },  // 21.10–27.70 «Двадцать первого ноября такую норму объявил … один университет в Шанхае.» Shanghai skyline day → dusk
  { id: "0.06", from: 831, to: 1066, name: "balance" },  // 27.70–35.53 «Деньги у них никто не забирал, токены дали сверху. Но представим … деньги или нейросеть.» 2D balance: coins / tokens drop in
  { id: "0.07", from: 1066, to: 1168, name: "stipend" }, // 35.53–38.93 «Хватит ли вашей стипендии хотя бы на неделю такой нормы?» student from behind on campus + gold tag СТИПЕНДИЯ
  { id: "0.08", from: 1168, to: 1276, name: "burn" },    // 38.93–42.53 «Почему студенты не могут потратить и малой части?» empty seats + the meter burns down
  { id: "0.09", from: 1276, to: 1366, name: "school" },  // 42.53–45.53 «И почему школьники с нейросетью решали задачи,» hands writing + our chat UI gives the answer
  { id: "0.10", from: 1366, to: 1473, name: "bars" },    // 45.53–49.10 «почти в полтора раза лучше тех, кто учился без неё,» 2D bars: почти × 1,5
  { id: "0.11", from: 1473, to: 1545, name: "test" },    // 49.10–51.50 «а на контрольной написали хуже них?» test writing + the bar drops below
  { id: "0.12", from: 1545, to: 1601, name: "title", out: "flash" }, // 51.50–53.36 (no voice) title over a campus park → П2 flash into ch.1 card
];
export const TOTAL = 1601;
