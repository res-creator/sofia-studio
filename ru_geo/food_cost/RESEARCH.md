# RESEARCH: «Если бы еда стоила столько, сколько вредит»

Тема владелицы: «Еда стоит столько, сколько она вредит» (мысленный эксперимент про настоящую цену еды). Канал «Мысленный эксперимент», плейлист «А если бы это был ты?». Дата сбора: 01.12.2026. Папка `ru_geo/food_cost/`.

Статус проверки (честно): исполнительное резюме SOFA 2024 скачано curl и прочитано (openknowledge.fao.org). Фоновый доклад ФАО (Lord 2023, cc8581en.pdf) скачан и прочитан (pdftotext): страна-уровень для России. Статья Pieper et al. 2020 (Nature Communications) скачана как PDF, таблица 3 прочитана. Данные Poore & Nemecek 2018 скачаны с Our World in Data (CSV). Курсы ЦБ на 01.12.2026 скачаны (XML_daily). ППС и население России: API Всемирного банка. Статьи 181 и 193 НК РФ открыты (zakonrf.info, действующая редакция). Страницы ВОЗ (13.01.2026, 28.07.2025), REWE (итоги эксперимента 2023), gov.uk (консультация SDIL) открыты через WebFetch. **Сайты Росстата (rosstat.gov.ru и региональные) из этой среды недоступны** (таймаут / 503), поэтому цены в России и структура расходов взяты из пересказов данных Росстата в СМИ (помечено «Средняя» или «Низкая»).

Шкала: **Высокая** (первоисточник открыт), **Средняя** (надёжный пересказ первоисточника), **Низкая** (выдача поиска / один пересказ), **Расчёт** (наш счёт, `calc/calc.py` → `calc/calc_out.txt`; в озвучке «наш расчёт», «грубо»).

Персонажа нет, силуэтов нет: обращение к зрителю на «вы». Политиков нет. Немецкая сеть не названа (в озвучке и на экране «одна немецкая сеть»; в RESEARCH для проверки: Penny, группа REWE). Марки товаров (Mühlenhof, Lindenhof, Naturgut) не звучат и не видны. Фонд Рокфеллера, ВОЗ, ФАО, университеты названы как источники.

---

## ВАРИАНТЫ НАЗВАНИЯ

**Рабочее:** «Если бы еда стоила столько, сколько вредит»

Запасные:
1. «Настоящая цена еды: ваш чек вырос бы почти вдвое»
2. «Сосиски за 6 евро вместо 3: что, если в ценник добавить весь вред»

Отклонено: «Колбаса должна стоить втрое дороже» (нет такого источника для России; Springmann «больше чем вдвое» только для богатых стран в модели 2018 г.); «Еда убивает: настоящая цена» (медицинский кликбейт, нарушает тон канала).

Обложка (идея): наш нарисованный ценник на сосисках, старая цена зачёркнута красным, новая крупно; надпись 2–3 слова «НАСТОЯЩАЯ ЦЕНА?» Без брендов и упаковок.

---

## 0. Проверка насыщенности

Не делалась отдельным прогоном YouTube в этой сессии (нет времени и vidIQ-кредитов). Известно: на русском YouTube есть ролики «почему еда дорожает» и про налог на сахар, но разбор true cost accounting ФАО + немецкий эксперимент + свой пересчёт для российской корзины нам не встречался. **Риск:** проверить насыщенность перед монтажом (запросы «настоящая цена еды», «скрытые издержки еды ФАО», «налог на газировку Россия»).

---

## 1. ФАО: скрытые издержки агропродовольственных систем

| Утверждение (как в озвучке) | Точная формулировка источника | Источник | Уверенность |
|---|---|---|---|
| ФАО второй год подряд (2023 и 2024) считала скрытые издержки | SOFA 2023 и SOFA 2024 оба посвящены true cost accounting; «For the first time, in 2024, The State of Food and Agriculture builds on the previous year's edition» | SOFA 2024, Executive summary ([openknowledge.fao.org](https://openknowledge.fao.org/server/api/core/bitstreams/f0ae2b1e-f24c-4847-b1d5-0ce182b298f1/content/state-of-food-and-agriculture-2024/executive-summary.html)) | Высокая |
| Почти 12 трлн $ в год, 156 стран | «the new quantified hidden costs amount to 11.6 trillion 2020 PPP dollars for 156 countries globally»; пресс-релиз ФАО: «approximately $12 trillion annually» | там же; [FAO newsroom](https://www.fao.org/newsroom/detail/SOFA2024-8-trillion-in-annual-hidden-health-costs/en) | Высокая |
| 70 % это здоровье (рацион) | «health hidden costs decreasing by around 13 percent to 8.1 trillion 2020 PPP dollars, but remaining equivalent to 70 percent of global hidden costs» | там же | Высокая |
| Что входит: выбросы, азот (удобрения), вырубка, бедность | Пресс-релиз: «greenhouse gas emissions, nitrogen runoff, land-use changes, and water pollution»; социальные: «poverty and undernourishment» | FAO newsroom | Высокая |
| Болезни сердца, инсульт, диабет; считают потерянные годы и продуктивность | Пресс-релиз: «non-communicable diseases such as heart disease, stroke, and diabetes»; SOFA 2023 Lord: «productivity losses from dietary patterns» (DALY × продуктивность) | FAO newsroom; Lord 2023 | Высокая |
| Первое место: мало цельных злаков (18 %), затем много соли и мало фруктов (по 16 %) | «diets low in whole grains are of concern (18 percent of global quantified health hidden costs), alongside diets high in sodium and low in fruits (16 percent each)» | SOFA 2024 ES | Высокая |
| В 2024 убрали высокий ИМТ, добавили сладкие напитки; health −13 % | «it drops the hidden costs of high body mass index (BMI)… the health hidden costs of diets high in sugar-sweetened beverages are added»; «decreasing by around 13 percent» | SOFA 2024 ES | Высокая |
| Субсидии на фрукты и овощи работают там, где спрос чувствителен к цене; смесь мер (налоги, субсидии, этикетки, разные ставки НДС) | «subsidizing fruits and vegetables has shown positive results where demand is price sensitive. Reforming existing tax regimes, such as differentiating value added tax rates… mandatory nutrient labels» | SOFA 2024 ES | Высокая |
| Где-то нужно больше продуктов животного происхождения | «in some places, higher consumption of animal products may be necessary for a balanced diet» | SOFA 2024 ES | Высокая |
| Пестициды, деградация почв, устойчивость к антибиотикам не посчитаны | SOFA 2023: «some categories of hidden costs – such as pesticide exposure, land degradation, AMR and the overexploitation of biological resources – have not been included» | SOFA 2023 (через выдачу поиска, [FAO](https://www.fao.org/3/cc7724en/online/state-of-food-and-agriculture-2023/hidden-costs-global-level.html)) | Средняя |

### 1a. Россия в оценке для ФАО (Lord 2023, фоновый доклад к SOFA 2023)

Lord, S. 2023. *Hidden costs of agrifood systems and recent trends from 2016 to 2023.* FAO Agricultural Development Economics Technical Study No. 31. https://doi.org/10.4060/cc8581en (PDF прочитан).

| Утверждение | Точная формулировка | Уверенность |
|---|---|---|
| Россия ≈ 520 млрд $ в год (PPP 2020), 2023 | «the Russian Federation (0.52 trillion 2020 PPP dollars) – are the top generators of costs in 2023» | Высокая |
| Больше трёх четвертей от рациона | «Hidden costs for China, India, the Russian Federation and the United States of America are predominantly (more than 75 percent) from dietary patterns» | Высокая |
| Потери от рациона на человека 2 909 $ (5–95 %: 1 853–4 106) | таблица 6: DPPCAP Russian Federation 2 909 (1 853, 4 106); DPIR 0,104 (≈10 % ВВП на душу) | Высокая |

Оговорка: это методика SOFA 2023 (с высоким ИМТ). По методике 2024 health-часть в мире ниже на ~13 %; в расчёте сделана поправка (вариант «мин.»). Оценка включает весь агросектор страны (в т.ч. производство на экспорт), а не только еду, которую съели россияне.

---

## 2. Немецкий эксперимент «настоящих цен» (2023)

Сеть: Penny (группа REWE). **В фильме не называем.** Даты: 31.07–05.08.2023, все 2 150 магазинов в Германии, 9 товаров.

| Утверждение | Источник | Уверенность |
|---|---|---|
| Неделя, 9 товаров, «настоящие цены»; климат, почва, вода, здоровье | [REWE Group, итоги](https://one.rewe-group.com/en/magazin/magazine-article/item/Article/showMag/penny-project-true-costs-2023-analysed): «soil, climate, water and health factors»; Reuters (через перепечатку): «climate, health, soil and water costs» | Высокая |
| Считали Университет Грайфсвальда и Технический университет Нюрнберга | REWE; [TH Nürnberg](https://www.th-nuernberg.de/en/research-innovation/transfer-and-cooperation/international-research-projects/wahre-kosten-true-costs/) | Высокая |
| Сосиски 3,19 € → 6,01 € (+88 %) | RetailDetail; The Portugal News; Business Insider (перепечатка); наш пересчёт 6,01/3,19 = +88,4 % | Средняя |
| Сыр маасдам 2,49 € → 4,84 € (+94 %) | Food Matters Live, RetailDetail; пересчёт +94,4 % | Средняя |
| Моцарелла +74 %, фруктовый йогурт (био) 1,19 → 1,56 € (+31 %), веганский шницель +5 % | RetailDetail; Öko-Test (йогурт); REWE («low price premium of just 5%» для веганского) | Средняя / Высокая (5 %) |
| За выбросы к пачке сыра больше 80 центов (84–85 ц.), почва 76 ц., пестициды 63 ц. | Yahoo/Reuters-перепечатка («85 cents»), RetailDetail («84 cents») | Средняя |
| Чем выше наценка, тем сильнее падение продаж; органика теряла меньше; веганский товар покупали чаще | REWE: «the greater the mark-up… the greater the drop in customer demand»; «The vegan product was the only one in greater demand» | Высокая |
| 85 % назвали цену главной причиной не покупать | REWE: «85 per cent said price was the main reason for not buying» | Высокая |
| 46 % сочли акцию маркетингом | Schwäbische / dpa: «46 percent said the campaign was merely marketing» | Средняя |
| Разница (325 000 € + 50 000 €) ушла на проект «Zukunftsbauer» для фермеров | REWE | Высокая |
| Критика: «PR-трюк» (Foodwatch), «гринвошинг» (Немецкий союз фермеров) | RetailDetail, Yahoo | Средняя (в фильме не звучит; можно в описание) |

---

## 3. Наш расчёт по продуктам (климат) и данные для него

Выбросы: Poore J., Nemecek T. *Reducing food's environmental impacts through producers and consumers.* Science 360, 987–992 (2018), через [Our World in Data](https://ourworldindata.org/grapher/ghg-per-kg-poore) (CSV скачан): кг CO2-экв. на кг продукта, среднее по миру, вся цепочка.

| Продукт | кг CO2-экв./кг | Уверенность |
|---|---|---|
| Говядина (мясное стадо) | 99,48 | Высокая |
| Говядина (молочное стадо) | 33,30 | Высокая |
| Свинина | 12,31 | Высокая |
| Курица | 9,87 | Высокая |
| Рис | 4,45 | Высокая |
| Пшеница и рожь (замена гречки, верхняя оценка) | 1,57 | Высокая (как число), замена гречки = наше допущение |
| Яблоки | 0,43 | Высокая |
| Свекловичный сахар | 1,81 | Высокая |

Германия (Pieper M., Michalke A., Gaugler T. *Calculation of external climate costs for food highlights inadequate pricing of animal products.* Nature Communications 11, 6117 (2020), DOI 10.1038/s41467-020-19474-6, табл. 1 и 3, PDF прочитан): говядина (ruminants, conv., без LUC) 24,84 кг/кг; злаки 0,36 кг/кг. Ставка ущерба **180 €/т CO2-экв.** («emission cost rate of 180 €/tCO2eq»; рекомендация немецкого Umweltbundesamt). Важно: наценки в процентах у Pieper даны к **цене производителя**, не к рознице, поэтому мы берём абсолютные €/кг и прикладываем к розничным ценам в России.

Цены в России (Росстат недоступен напрямую):

| Цена | Источник | Уверенность |
|---|---|---|
| Говядина ≈ 752 ₽/кг (на кости, август 2026); 744,9 ₽ (июль 2026) | пересказы данных Росстата (finance.mail.ru, «Амител»); [выдача](https://www.osnmedia.ru/ekonomika/rosstat-tsena-govyadiny-vyrosla-na-15-58-za-god/) | Средняя/Низкая → в озвучке «около семисот пятидесяти» |
| Гречка 88,3 ₽/кг (07.09.2026) | «Российская газета» по данным Росстата (через выдачу) | Средняя → «около девяноста» |
| Сладкая газировка: ≈ 10,6 г сахара / 100 мл | типичная классическая кола (наше допущение для оценки; на экране «≈ 3 ₽», «20 ложек») | Расчёт |

Здоровье, переработанное мясо: Springmann M. et al. *Health-motivated taxes on red and processed meat: A modelling study on optimal tax levels and associated health impacts.* PLoS ONE 13(11): e0204139 (2018). «prices for processed meat increased by 25% on average, ranging from 1% in low-income countries to over 100% in high-income countries»; пресс-релиз Оксфорда: «processed meat would need to cost more than double». [PMC6219766](https://pmc.ncbi.nlm.nih.gov/articles/PMC6219766/). Уверенность: Высокая (абстракт). В фильме: «в богатых странах больше чем вдвое», к России напрямую не прикладываем.

---

## 4. Россия: корзина целиком (наш расчёт)

| Вход | Значение | Источник | Уверенность |
|---|---|---|---|
| Скрытые издержки России | 0,52 трлн $ PPP 2020 (2023) | Lord 2023 | Высокая |
| Население 2023 | 143 826 130 | World Bank SP.POP.TOTL | Высокая |
| ППС 2020 / 2024 | 23,145 / 29,033 руб. за межд. $ | World Bank PA.NUS.PPP (api.worldbank.org) | Высокая |
| ИПЦ дек/дек 2021–2024 | 8,4 %; 11,9 %; 7,4 %; 9,5 % | Росстат (по памяти, широко известные цифры; сайт недоступен, сверить) | Средняя |
| Траты на продукты и безалк. напитки, 2025 | 10 439 ₽/мес на человека (32 % расходов) | ОБДХ Росстата, пересказ [Т—Ж](https://t-j.ru/news/food-share-2026/) | Средняя |

Расчёт (`calc_out.txt`): 0,52 трлн / 143,8 млн = **3 615 $ PPP** на человека в год. В рубли двумя способами: × ППС 2024 = 104 968 ₽; × ППС 2020 × инфляция 2020→2024 (×1,427) = 119 372 ₽. С поправкой на методику SOFA 2024 (health −13 % на ≥75 % доли): 94 700 ₽ … 107 700 ₽. **Диапазон для озвучки: ≈ 95–120 тыс. ₽** (мин. = вариант А с поправкой; макс. = вариант Б без поправки). Видимые траты: 10 439 × 12 = **125 268 ₽**. Скрытый/видимый = 76–95 %. **Корзина 1 000 ₽ → ≈ 1 760–1 950 ₽** («почти вдвое»).

Честно о слабостях: (1) скрытые издержки ФАО в основном «потерянная продуктивность» (оценка лет здоровья в деньгах), это не чек и не налог; (2) годы разные (2023 издержки, 2025 траты); (3) оценка всего агросектора, включая экспорт; (4) 90 % интервал на человека от 1 853 до 4 106 $ только для рациона. Поэтому в озвучке «очень грубо», «наш расчёт с кучей допущений», «порядок понятен».

США: Rockefeller Foundation, *True Cost of Food: Measuring What Matters to Transform the U.S. Food System*, июль 2021: «In 2019, American consumers spent an estimated $1.1 trillion on food… they add an estimated $2.1 trillion, bringing the true cost of food to $3.2 trillion annually» ([PDF](https://www.rockefellerfoundation.org/wp-content/uploads/2021/07/True-Cost-of-Food-Full-Report-Final.pdf), через выдачу и WEF). Уверенность: Высокая. 3,2 / 1,1 = 2,9 («почти втрое»).

---

## 5. Налоги на сладкие напитки

| Утверждение | Точная формулировка | Источник | Уверенность |
|---|---|---|---|
| Не меньше 116 стран облагают сладкие напитки; медианный налог ≈ 2 % цены газировки | «at least 116 countries tax sugary drinks»; «the median tax accounting for only about 2% of the price of a common sugary soda» | [ВОЗ, 13.01.2026](https://who.int/news/item/13-01-2026-cheaper-drinks-will-see-a-rise-in-noncommunicable-diseases-and-injuries) (Global report on the use of SSB taxes 2025) | Высокая |
| ВОЗ «3 by 35»: поднять реальные цены на табак, алкоголь и сладкие напитки минимум на 50 % к 2035 через налоги | ВОЗ, 02.07.2025 | [who.int](https://www.who.int/news/item/02-07-2025-who-launches-bold-push-to-raise-health-taxes-and-save-millions-of-lives) | Высокая |
| Британия: с апреля 2018; 18 п/л (5–8 г/100 мл) и 24 п/л (> 8 г) | gov.uk: «a lower rate of 18p per litre and a higher rate of 24p per litre» | [gov.uk, итоги консультации](https://www.gov.uk/government/consultations/strengthening-the-soft-drinks-industry-levy/outcome/strengthening-the-soft-drinks-industry-levy-summary-of-responses); старт апрель 2018 (Institute for Government) | Высокая |
| 24 п ≈ 26 ₽ | 0,24 × 107,9531 (ЦБ, 01.12.2026) = 25,9 ₽ | Расчёт | Расчёт |
| Сахар на 100 мл −47 %, весь проданный сахар −40 %, литры +13,5 % (2015–2024, напитки под налогом) | OHID, «Sugar reduction in drinks 2015 to 2024» (03.07.2025): −47,4 %; −39,8 %; +13,5 % | [gov.uk](https://www.gov.uk/government/statistics/sugar-reduction-in-drinks-2015-to-2024) + пересказ [Action on Sugar](https://www.actiononsugar.org/news-centre/sugar-in-the-news/2025/2025-news-stories/new-statistics-reveal-significant-sugar-reduction-as-a-result-of-the-soft-drinks-industry-levy-.html) | Средняя/Высокая |
| С 01.01.2028 порог снизят до 4,5 г, уберут льготу молочным напиткам | gov.uk | Высокая (в фильм не вошло) |
| Россия: акциз с 01.07.2023, 7 ₽/л | ФЗ от 21.11.2022 № 443-ФЗ; [ФНС](https://www.nalog.gov.ru/rn86/news/activities_fts/13538204/) | Высокая |
| Порог: углеводов > 5 г на 100 мл; в составе сахар/сироп/мёд; не облагаются соки, морсы, нектары, молочная продукция | НК РФ ст. 181 п. 1 пп. 23 и п. 3 ([zakonrf.info](https://www.zakonrf.info/nk/181/)) | Высокая |
| 2026: 11 ₽/л | НК РФ ст. 193 (ред. 425-ФЗ от 28.11.2025): «с 1 января 2026 года - 11 рублей за 1 литр» ([zakonrf.info](https://www.zakonrf.info/nk/193/)) | Высокая |
| Статус на 01.12.2026 | Акциз действует; индексация на 2027 обсуждается в общем законопроекте об акцизах (ставку для напитков не нашли). В фильме нейтрально, без оценок | — |

---

## 6. Кто заплатит

| Утверждение | Источник | Уверенность |
|---|---|---|
| Беднейшие 20 %: продукты и безалк. напитки 49,9 % потребительских расходов (продукты 46,6 %); богатейшие 20 %: 25,5 % (2023) | Росстат, «Структура потребительских расходов домашних хозяйств… по 20-процентным группам, 2023» (публикация Владимирстата, [33.rosstat.gov.ru](https://33.rosstat.gov.ru/storage/mediabank/Структура%20потребительских%20расходов(дециль).pdf), открыть не удалось, цифры из выдачи) | Средняя/Низкая → «почти половина / около четверти» |
| +45 % бюджета бедным при еде +90 % (если покупать то же) | 49,9 × 0,9 = 44,9 п.п. | Расчёт |
| Голод 2024: 8,2 %, ≈ 673 млн; здоровый рацион недоступен 2,6 млрд | SOFI 2025 (ФАО, МФСР, ЮНИСЕФ, ВПП, ВОЗ), [ВОЗ 28.07.2025](https://www.who.int/news/item/28-07-2025-global-hunger-declines-but-rises-in-africa-and-western-asia-un-report) | Высокая |

---

## 7. Безопасность и тон

- Никаких советов по диете и медицинских утверждений сверх источников. «Часть вреда от того, чего на тарелке нет» = формулировка ФАО о рисках рациона, не совет.
- Компания не названа, марки не видны. Немецкий эксперимент назван экспериментом и рекламной акцией одновременно (честно).
- Акциз в России: только факты из НК, без оценки «хорошо/плохо», без политиков.
- Баланс: бедные семьи, голод в мире, «дешёвая еда это достижение», ФАО о том, что где-то нужно больше животного белка, ограничения метода.
- Визуал: реальные кадры еды, рынков, полей, кухонь; 2.5D; 2D-ценники свои. Без 3D (максимум 0), без ИИ-картинок, без новостных роликов.

## 8. Непроверенное / осторожно

1. Цены Росстата (говядина, гречка) и структура расходов взяты из пересказов: перед озвучкой по возможности сверить на rosstat.gov.ru (из этой среды недоступен).
2. Гречку считаем как пшеницу/злаки (своих данных о выбросах гречки нет).
3. 46 % «реклама» и цены сыра/сосисок: пересказы (dpa, отраслевые СМИ, Reuters-перепечатки); первичную таблицу Penny (FAQ PDF) прочитать не удалось.
4. ИПЦ 2021–2024 из памяти (8,39 / 11,94 / 7,42 / 9,52 %). Влияет только на верхнюю границу диапазона.
5. Ставка 180 €/т: выбор (UBA 2019). При 90 €/т все климатические наценки вдвое меньше (в фильме сказано).

## 10. Источники подписей (для описания ролика)

| Подпись на экране | Полный источник |
|---|---|
| 3,19 € → 6,01 € / сосиски, Германия, 2023 | эксперимент немецкой сети, 31.07–05.08.2023; расчёт Университета Грайфсвальда и TH Nürnberg; RetailDetail, Reuters |
| ≈ 11,6 трлн $ / ФАО 2024 (PPP 2020) | FAO, The State of Food and Agriculture 2024, Executive summary |
| 70 % / доля здоровья | там же (8,1 трлн из 11,6) |
| 18 / 16 / 16 % | там же: мало цельных злаков / много натрия / мало фруктов, доля health hidden costs |
| +94 / +88 / +74 / +31 / +5 % | эксперимент 2023 (REWE; RetailDetail; Öko-Test) |
| 180 € за 1 т CO₂ | Pieper, Michalke, Gaugler, Nature Communications, 2020 (ставка UBA) |
| 750 ₽ → 1 150…2 370 ₽ (говядина) | наш расчёт: 752 ₽ (Росстат, авг. 2026, пересказ) + 24,84…99,48 кг CO2/кг (Pieper 2020; Poore & Nemecek 2018) × 180 €/т × 90,2519 ₽/€ (ЦБ 01.12.2026) |
| × 2 и больше / переработанное мясо | Springmann et al., PLoS ONE, 2018 (страны с высоким доходом, «over 100%») |
| ≈ 3 ₽ / 20 ложек | наш расчёт: 106 г сахара × 1,81 кг CO2/кг × 180 €/т; 106 г / 5 г |
| + ≈ 72 ₽ (рис) | наш расчёт: 4,45 кг CO2/кг (Poore & Nemecek 2018) × 180 €/т × курс ЦБ |
| +6…25 ₽ / + ≈ 7 ₽ (гречка / яблоки) | наш расчёт: 0,36…1,57 и 0,43 кг CO2/кг × 180 €/т × курс ЦБ |
| ≈ 520 млрд $ / Россия, 2023 | Lord S., FAO Technical Study No. 31, 2023 |
| ≈ 95–120 тыс. ₽ / видимый ≈ 125 тыс. | наш расчёт (§4); видимые: ОБДХ Росстата 2025 (10 439 ₽/мес) |
| 1 000 ₽ → 1 750–1 950 ₽ | наш расчёт (§4) |
| 1,1 → 3,2 трлн $ / США, 2019 | Rockefeller Foundation, True Cost of Food, 2021 |
| 116 стран / ≈ 2 % | ВОЗ, Global report on the use of SSB taxes 2025 (13.01.2026) |
| −47 % / +13 % | OHID, Sugar reduction in drinks 2015 to 2024 (2025) |
| 7 → 11 ₽ за литр | НК РФ ст. 181, 193; ФЗ 443-ФЗ, 425-ФЗ |
| +50 % к 2035 | ВОЗ, инициатива «3 by 35», 02.07.2025 |
| ≈ 50 % / ≈ 25 % | Росстат, структура потребительских расходов по 20-% группам, 2023 |
| +45 % бюджета | наш расчёт: 49,9 % × 0,9 |
| 673 млн / 2,6 млрд | SOFI 2025 |
| 1 850 – 4 100 $ | Lord 2023, табл. 6 (5–95 перцентили) |
