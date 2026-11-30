# «Что если бы к врачу вас водил наёмный «внук»?» — scene plan (director pass, 30.11.2026)

Narration `vo_clone/vo.mp3` 616.3 s, never changed. Sentence/caption timings: `film.json`; voice pauses (silencedetect −38 dB,
≥0.18 s): `pauses.txt`; word times (faster-whisper small): see BUILDER_BRIEF. Chapters (film s): ХОЛОДНЫЙ СТАРТ 0 · ГОРОД-БОЛЬНИЦА 66.0 ·
ГДЕ ДЕТИ 138.02 · ОДИН ДЕНЬ ВНУЧКИ 208.0 · ЦЕНА ЗАБОТЫ 288.16 · КРАСНЫЕ ЛИНИИ 366.29 · КАК У ДРУГИХ 472.86 · ЧЕРЕЗ ТРИДЦАТЬ ЛЕТ 542.31.
Production mode: owner's «средний путь» (29.11.2026): per chapter 2–3 strong 3D scenes (marked **3D**), the rest real footage,
2.5D, compositing, fast 2D in the channel's type system. Bar: the cold open `studio/out/episodes/hired_grandchild/hg_c0.mp4`.

## Concept: «чужая забота как сервис»
The previous film was dark (race HUD + teal micro world). This one is **daylight and paper**: a hospital that works like a city and an
app, and a warm desk where care becomes an order, a receipt and a rule. Four worlds, each with its own grade, one type system
(Montserrat heavy white + lime numbers, teal good / crimson bad, Golos small):
1. **ГОРОД-БОЛЬНИЦА (real, cool daylight)** — big hospital buildings, halls, corridors, crowds from above, trains, phones; graded clean
   (neutral whites, slight cyan shadows). Graphics live INSIDE the footage: tracked labels, in-scene words, queue tickets, our own app UI
   (order card, SMS-code modal, video call) built in code, Chinese wayfinding signs (КРОВЬ / СНИМОК / КАССА, 采血 / 放射 / 收费).
2. **КАРТА СЕМЬИ (navy tech + warm lights)** — 3D relief of China, migration arcs, Вэй's line 1000 км, the 4‑2‑1 family as physical
   figurines on a plinth that tips over.
3. **СТОЛ (warm wood desk under a lamp)** — the national standard as a real paper document, stamps, receipts, banknotes, talons;
   «12 можно / 7 нельзя» as rows on the document that get stamped. Same desk in c0, c4, c5 → recurring set, visual continuity.
4. **БУДУЩЕЕ (light studio, airy)** — UN ratio as physical figures on a balance; 4,5 → 1,5 (China), 3,5 → 2,25 (Russia).

**Characters are fictional and never stock faces**: Чжао (amber), Вэй (teal), Сяо Линь (coral #FF7A59) appear as persona cards
(ID-card style: rim-lit cut-out silhouette, name, age, role, tag «ПЕРСОНАЖ ВЫМЫШЛЕН») — `src/lib/hg/Persona.tsx`. In real footage
people are anonymous (backs, hands, feet, crowds from above) and only tagged by ROLE («ВНУЧКА», «КЛИЕНТКА»), never by name.
Real people (Ли Суюй) only by name caption + source («Sixth Tone»), no photo. Russia bridge: our own поликлиника талон, chat
bubble «отпрошусь», регистратура window; never a real organisation's logo.

## Set pieces (14)
| # | Set piece | Film s | World | 3D? |
|---|---|---|---|---|
| SP1 | «Заказ»: real hands on a phone, our order card «ИСПОЛНИТЕЛЬ НАЙДЕН / ОПЛАЧЕНО», then «ВНУЧКА» stands on the pavement among real feet, 2‑hour timer | 0–7 | 1 | |
| SP2 | «Стандарт на столе»: PBR paper document on the wood desk, stamp «1.11.2026», «РЕКОМЕНДАТЕЛЬНЫЙ ≠ ЗАКОН» | 19.8–27 | 3 | **3D** |
| SP3 | «Три иероглифа»: 陪 诊 师 on light studio with meanings, «пэйчжэньши», sticker «ВНУК ПО ВЫЗОВУ» | 29.9–36.4 | 4 | |
| SP4 | «Талон»: Russian поликлиника talon printing out (thermal paper), «Две роли» role cards dealt on the desk | 40.6–51 | 3 | |
| SP5 | «Больница-город»: hospital campus as a 3D mini-city (корпуса КРОВЬ / СНИМОК / КАССА, route, clock to 12:00) | 119–131 | 1/3 | **3D** |
| SP6 | «Всё в телефоне»: our app (номерок, оплата, анализы) → SMS-code modal goes blurry («очки дома»); 50% of 60+ online as a row of figures | 97–118, 127–131 | 1 | |
| SP7 | «10 миллиардов»: crowd hall from above, counter rolls to «10 000 000 000+» | 89.6–97 | 1 | |
| SP8 | «Карта семьи»: 3D China relief, Вэй's arc 1000 км, 376 млн arcs, bar vs население США | 139–152 | 2 | **3D** |
| SP9 | «4‑2‑1»: figurines on a plinth: 4 → 2 → 1; the 1 under the weight of 4 sick («расчетвериться») | 152.5–172 | 2 | **3D** |
| SP10 | «День внучки»: clock 5:00 → 7:30 → обед; checklist of 6 tasks ticking over real footage; video-call UI «Всё хорошо, мне внучка помогла» | 209–288 | 1 | |
| SP11 | «Весы цены»: receipt 188 ¥ ≈ 2 300 ₽ vs one work day 520 / 280 ¥ on a balance; 1 lit figure among 1 500 | 289–353 | 3 | **3D** (balance) |
| SP12 | «Жёлтые быки»: talons multiplying on a hacker terminal (own UI), price tag 450 ¥, «> 1 000 000 ¥» stamp | 367–407 | 1/3 | |
| SP13 | «12 / 7»: the standard document again, 12 rows tick teal, 7 rows get crimson «НЕЛЬЗЯ» stamps; passport/diagnosis/password cards slide to a stranger | 408–470 | 3 | **3D** (document reuse) |
| SP14 | «Весы поколений»: light studio, figures 15–64 vs one 65+; China 4,5 → 1,5, Russia 3,5 → 2,25 | 543–584 | 4 | **3D** |
Plus «Три города» (Сеул / Токио / Москва price tags on real city footage, 473–533) and a 3‑beat finale (598–616).

## Cold open as built (0–66.0 s, 17 shots; cuts on voice pauses)
| id | film s | words | picture |
|---|---|---|---|
| 0.01 | 0.00–3.05 | «Эту девушку наняли за деньги.» | real hands on phone; our order card already in frame, status → «ИСПОЛНИТЕЛЬ НАЙДЕН», stamp «ОПЛАЧЕНО» |
| 0.02 | 3.05–7.00 | «…два часа побыть чужой внучкой.» | low shot of feet on pavement; timer 2:00:00 ticking; «ВНУЧКА» rises in the scene |
| 0.03 | 7.00–10.00 | «Семь тридцать утра, вход в огромную больницу.» | drone down a huge hospital block; silver plate 07:28 → 07:30; tracked pin «БОЛЬНИЦА» |
| 0.04 | 10.00–12.30 | «Рядом бабушка с пакетом бумаг.» | elderly pair from behind in an avenue; tracked label «КЛИЕНТКА · пакет бумаг» |
| 0.05 | 12.30–16.15 | «Они не родственники. Эту сцену мы сочинили.» | two persona cards (silhouettes) on the desk, dashed link + stamp «НЕ РОДСТВЕННИКИ», tag «СЦЕНА ВЫМЫШЛЕНА» |
| 0.06 | 16.15–19.75 | «А вот работа настоящая. В Китае это профессия,» | Shanghai skyline; «ПРОФЕССИЯ» stands behind the towers (sky matte) |
| 0.07 | 19.75–27.05 | «…с 1 ноября 2026 … стандарт. Он рекомендательный, это не закон.» | **3D** document on the desk, stamp lands, 1.11.2026, РЕКОМЕНДАТЕЛЬНЫЙ ✓ / ЗАКОН ✗ |
| 0.08 | 27.05–29.90 | «Официально это «сопровождающий к врачу»,» | crowd hall from above, one walker tracked with ring + label |
| 0.09 | 29.90–36.40 | «по-китайски «пэйчжэньши». А «внук по вызову» …» | light studio: 陪 诊 师 with meanings, transliteration, sticker «ВНУК ПО ВЫЗОВУ» |
| 0.10 | 36.40–40.60 | «Если вы хоть раз отпрашивались с работы…» | office corridor, someone hurries out; our chat bubble «Отпрошусь на 2 часа: маму в поликлинику» |
| 0.11 | 40.60–45.00 | «в поликлинику, вы уже понимаете…» | Russian talon printing out of a terminal slot: ТАЛОН № 027 · ТЕРАПЕВТ · КАБ. 214 · 08:30 |
| 0.12 | 45.00–50.95 | «Сегодня у вас две роли. Сначала вас ведут. Потом ведёте вы.» | role cards dealt on the desk: РОЛЬ 1 ВАС ВЕДУТ / РОЛЬ 2 ВЕДЁТЕ ВЫ |
| 0.13 | 50.95–53.90 | «А может, вы и есть тот далёкий сын.» | night train window, card РОЛЬ 3 · ДАЛЁКИЙ СЫН slides in |
| 0.14 | 53.90–58.20 | «В конце я назову одно число из прогноза ООН.» | light studio teaser: figures on a balance, the number under frosted glass «ПРОГНОЗ ООН» |
| 0.15 | 58.20–60.70 | «Оно отвечает на неудобный вопрос: кто поведёт» | carer's hand on an old woman's shoulder (faces out of frame); «КТО ПОВЕДЁТ ВАС?» |
| 0.16 | 60.70–63.75 | «к врачу вас, лет через тридцать.» | wheelchair, hands; silver plate 2026 → 2056 |
| 0.17 | 63.75–66.00 | (pause) | title «НАЁМНЫЙ «ВНУК»» in the hospital aerial → П2 flash into card 1 |

## Chapter plans (builders: improve, never weaken; align every cut to pauses.txt)
**1 ГОРОД-БОЛЬНИЦА 66.0–138.0** (card: hospital aerial blurred). 67–84: persona card Чжао (78, «собрана из реальных историй»), her
abacus/coins habit as macro hands counting change (footage «counting money hands»), the app icon that she «не может пересчитать» (our
app screen with too many buttons). 84.6–97: SP7 — big hospital buildings/corridors (Coverr/Pixabay «hospital building», «corridor»,
«crowd from above»), word «МАЛЕНЬКИЙ ГОРОД» in scene; counter 10 000 000 000+. 97–118: SP6 phone UI (номерок, оплата, результаты),
row of 10 elderly figures, 5 lit «≈ половина 60+ в интернете (2025)»; «живые окошки» = window/регистратура footage + sign «人工窗口 ·
ЖИВОЕ ОКОШКО», queue tracked. 119–138: **SP5 3D campus** (three corpus blocks, route line, clock to 12:00), SMS modal blurs, «очки дома»,
ends on empty corridor «Но где он?». 3D: SP5 + optional 3D clock. Footage: hospital exterior, hallway, queue, ticket machine, phone.

**2 ГДЕ ДЕТИ 138.0–208.0** (card: night train window). 139–152: **SP8 3D map** (China relief from Natural Earth/SRTM-like heightmap, arc
Чжао → Вэй «1 000 км», persona Вэй in teal), 376 млн arcs; bar «376 млн > население США». 152.5–172: **SP9 3D 4‑2‑1 figurines**; years
1980–2015 on a silver plate; «расчетвериться» = the middle pair's 2 figures stretched to 4 directions. 172.6–187: real: elderly alone
(park, window), grid of 4 figures with 1 lit = «каждый четвёртый 60+», «больше половины отдельно от детей (2022)». 187.6–197: hand at an
elbow in a queue (footage), app «ЗАКАЗАТЬ ВНУЧКУ». 197–208 subscribe beat: app «Ищем исполнителя…» spinner + our subscribe button (no
YouTube logo), «без кода из СМС и без очков».

**3 ОДИН ДЕНЬ ВНУЧКИ 208.0–288.2** (card: city dawn). 209–221: persona Сяо Линь (24, вымышлена), clock 5:00 → 7:30, dawn city/bus.
221.7–241: name card «Ли Суюй, 22 · Шанхай · источник: Sixth Tone» (text only), «нет медобразования», «≈ 28 заказов в месяц» as a month
calendar filling. 241–262: SP10 checklist over fast real cuts (номерок, кровь, снимок, оплата, записать слово в слово, лекарства) 0.8–1.5 s
each; the queue chat beat as two speech bubbles (20 мин / 40 мин) — light humour. 262–272: certificate document on the desk (Red Cross
cross icon generic, no real logo), «экзамен, сертификат». 272–288: our video-call UI («Всё хорошо, мне внучка помогла»), Вэй's
persona card, «детей пока нет», end on price tag «?» → into ch4. 3D: optional 3D alarm clock; the rest footage + UI.

**4 ЦЕНА ЗАБОТЫ 288.2–366.3** (card: the desk). NOT a slow number chapter: max ONE number per shot, every number is an object.
289–300: receipt prints on the desk «2 ч · 188 ¥», a rubber-banded wad becomes «≈ 2 300 ₽ (курс ноября 2026)». 300–327: **SP11 3D
balance**: left pan the receipt, right pan «1 день работы: 520 ¥ (город) / 280 ¥ (частная фирма)» as bills; «полдня» tips it level; Вэй's
train tickets drop on the right pan. 327–341: salary range as a slider «2 000 → 10 000 ¥ / мес · «Ицай»». 341–353: grid of 1 500 dots,
one lit «1 из ≈1 500 визитов», «> 7 млн услуг (2025)». 354–366: a yellow talon flips to reveal a bull silhouette (into ch5), «ООН …
и Россия — через две главы».

**5 КРАСНЫЕ ЛИНИИ 366.3–472.9** (card: crimson-tinted queue). 367–382: SP12 «жёлтый бык» as a yellow-ticket silhouette, price tag 450 ¥,
source caption «по данным Синьхуа». 382.8–396: our hacker-terminal UI swallowing talons, «4 сопровождающих», stamp «> 1 000 000 ¥»,
«по версии полиции Шанхая». 396–408: lab slides (footage «microscope slides»), court gavel/document, «20 000 ¥ моральный вред». 408–450:
**SP13** the desk document again (reuse SP2 3D): организация + договор + цены, обучение/экзамен/справка; 12 rows tick teal; 7 rows,
each «Нельзя …» line gets a crimson stamp exactly on its words; the «лейкоциты» joke = phone search bar typing «лейкоциты норма».
450–472: three cards (ПАСПОРТ / ДИАГНОЗ / ПАРОЛЬ) slide across the desk to a stranger's silhouette; «соглашение о приватности +
страховка»; closing «$4 / час … и это не Китай» on Seoul skyline teaser.

**6 КАК У ДРУГИХ 472.9–542.3** (card: Seoul night). Three cities as one continuous move on a 2.5D map strip with real city footage
inserts: Сеул (since late 2021, «≈ $4/ч с мая 2026», «48 раз в год бесплатно», «6 из 10 жили одни» as 10 figures); Токио (≈ треть 65+
as a pie of figures, Минато «370 ¥/ч сиделка»); Москва (social coordinators in hospitals: «по кабинетам не водят», «сотни тысяч дел»,
then поликлиника: соцработники, сиделки, волонтёры; «отдельной профессии со стандартом мы не нашли»). 533–542: back to the office
corridor of c0 («отпрашиваясь с работы») — visual rhyme, then fewer figures.

**7 ЧЕРЕЗ ТРИДЦАТЬ ЛЕТ 542.3–616.3** (card: light studio). 543–560: role card РОЛЬ 1 again, aged +30 (silver plate 2026 → 2056).
560–574: **SP14 3D balance of figures** (light studio): China «> 4,5» figures on one side vs 1, they leave until «≈ 1,5»; hold on «1,5»
(«Вот оно, это число»); Russia «3,5 → ≈ 2,25». Caption «ООН, World Population Prospects 2024, средний вариант; расчёт канала».
574–598: honest hedge (no new numbers), three reasons as three words in scene: ДАЛЕКО · НА РАБОТЕ · ИХ МАЛО. Finale 598–616 = exactly
three beats + question: Чжао's window (home, warm), a bus at dusk (Сяо Линь, «ещё 2 заказа»), a ticket «ДОМОЙ» on a phone (Вэй); end
card «Кто пойдёт с вами к врачу? родные · друг · наёмный внук · сам». No extra beats.

## Rules for every builder (from the editor critique the owner agreed with)
- Content in frame from frame 1 of every graphic shot; no empty/dark openings. No split-flap boards.
- Text never touches frame edges (safe margin 80 px) and never overlaps other text; secondary captions ≥ 35 px (3.2%),
  main words ≥ 65 px (6%).
- One stock clip at most twice in the whole film (different trims); generic «doctor with tablet / woman with headphones» stock is banned.
- Persona cards only for Чжао / Вэй / Сяо Линь; never put a name on a real face.
- SFX quiet: whooshes/scrapes soft and low-passed, SFX bus ≥ 18 dB below the voice (tools/hg/sfx_hg.py helpers do this).
- Numbers exactly as narrated, with hedges («около», «примерно», «по оценке»).
- 2–3 **3D** shots per chapter max; everything else footage / 2.5D / 2D.

## Audio
`ru_geo/hired_grandchild/music_full.wav` (617.3 s, one continuous bed, Mixkit Stock Music Free License, built by
`studio/tools/hg/music_bed.py`): 601 «Skyline» (0–193) → 22 «Piano Reflections» (189–368) → 606 «Drawing the Sky» (364–542) →
614 «Silent Descent» (537–end, its natural ending lands on the film end). Mix per chapter: `studio/tools/hg/mix_hg.py`
(voice + ducked music + SFX, −14 LUFS).
