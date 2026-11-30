# Расчёты для выпуска «Что если бы вместо стипендии вам платили нейросетью?»
# Все входные числа и их источники: ../RESEARCH.md. Всё ниже: НАШ РАСЧЁТ.
# Запуск: python3 calc.py > calc_out.txt

# --- Входные данные ---
WEEK_TOKENS = 100e6        # токенов в неделю, SUFE (WeChat 21.11.2026; Sixth Tone 25.11.2026; The Paper 23.11.2026)
WEEKS_PER_MONTH = 52 / 12  # 4,33
USD_RUB = 82.2732          # ЦБ РФ, курс установлен 28.11.2026 (действует 30.11.2026)
CNY_RUB = 12.3270          # там же
STIPEND = 2296             # руб./мес., норматив академ. стипендии вуза с 01.09.2026 (письмо Минобрнауки МН-11/1940 от 04.08.2026)
STIPEND_SOC = 3448         # руб./мес., норматив социальной стипендии вуза, там же

# Цены API, долларов за 1 млн токенов (страницы открыты 30.11.2026)
CHEAP_OFF = dict(inp=0.15, out=0.60, cache=0.003)   # дешёвая китайская модель, ночной (off-peak) тариф, api-docs.deepseek.com
CHEAP_PEAK = dict(inp=0.30, out=1.20, cache=0.006)  # то же, пиковый тариф
TOP = dict(inp=8.00, out=40.00, cache=0.40)         # флагман американской компании, developers.openai.com/api/docs/pricing
TELECOM_CNY_PER_10M = 9.9   # юаней в месяц за 10 млн токенов, самый дешёвый тариф China Telecom (Sixth Tone)
XIE_CNY, XIE_TOK = 3.57, 14e6  # реальный счёт разработчика из Чунцина: 14 млн токенов за 3,57 юаня (Dazhong News)

# Токенизатор: o200k_base (tiktoken), измерен на русском тексте 1268 слов / 7821 знак = 2365 токенов
TOK_PER_WORD_RU = 2365 / 1268
CHARS_PER_TOK_RU = 7821 / 2365
PAGE_CHARS = 1800          # стандартная машинописная страница
BOOK_PAGES = 300           # «обычная книга», наше допущение
READ_WPM = 200             # скорость чтения про себя, слов в минуту (допущение, типичная оценка 200-250)

# Смесь «3 токена на входе : 1 на выходе», без кэша (наше допущение)
MIX_IN, MIX_OUT = 0.75, 0.25

USTC_DAILY = 30e9; USTC_USERS = 12000; USTC_QUOTA = 100e6  # Huxiu 03.11.2026: >300 млрд токенов/день, >12 тыс. пользователей на начало сентября 2026

def p(label, v, unit=""):
    num = f"{v:,.2f}".replace(",", " ").replace(".", ",")
    print(f"{label:70s} {num} {unit}")

def per_m(price, mix="3:1"):
    if mix == "cache":
        return price["cache"]
    return MIX_IN * price["inp"] + MIX_OUT * price["out"]

print("== 1. Что такое 100 млн токенов в тексте (русский язык) ==")
words = WEEK_TOKENS / TOK_PER_WORD_RU
chars = WEEK_TOKENS * CHARS_PER_TOK_RU
pages = chars / PAGE_CHARS
books = pages / BOOK_PAGES
p("токенов на русское слово (o200k)", TOK_PER_WORD_RU)
p("слов в 100 млн токенов", words / 1e6, "млн слов")
p("знаков", chars / 1e6, "млн знаков")
p("машинописных страниц (1800 знаков)", pages, "стр.")
p("книг по 300 страниц", books, "книг")
p("книг в день", books / 7, "книг/день")
read_h = words / READ_WPM / 60
p("часов чтения подряд (200 слов/мин)", read_h, "ч")
p("суток чтения без сна", read_h / 24, "сут")
p("сколько людей должны читать круглые сутки, чтобы прочесть за неделю", read_h / 168, "чел.")

print("\n== 2. Цена недельной нормы по прайсам API ==")
rows = [
    ("дешёвая модель, ночь, смесь 3:1", per_m(CHEAP_OFF)),
    ("дешёвая модель, пик, смесь 3:1", per_m(CHEAP_PEAK)),
    ("дешёвая модель, всё из кэша (нижняя граница)", per_m(CHEAP_OFF, "cache")),
    ("флагман, смесь 3:1", per_m(TOP)),
    ("флагман, всё на выходе (верхняя граница)", TOP["out"]),
]
for name, usd_m in rows:
    wk_usd = usd_m * WEEK_TOKENS / 1e6
    wk_rub = wk_usd * USD_RUB
    p(f"{name}: $ за 1 млн", usd_m, "$")
    p(f"   неделя, $", wk_usd, "$")
    p(f"   неделя, руб.", wk_rub, "руб.")
    p(f"   месяц (4,33 нед.), руб.", wk_rub * WEEKS_PER_MONTH, "руб.")
    p(f"   месяц / академ. стипендия", wk_rub * WEEKS_PER_MONTH / STIPEND, "раз")

tel_week_cny = TELECOM_CNY_PER_10M * WEEK_TOKENS / 10e6
p("розница China Telecom: неделя, юаней", tel_week_cny, "юаней")
p("розница China Telecom: неделя, руб.", tel_week_cny * CNY_RUB, "руб.")
p("розница China Telecom: месяц, руб.", tel_week_cny * CNY_RUB * WEEKS_PER_MONTH, "руб.")
xie_week_cny = XIE_CNY / XIE_TOK * WEEK_TOKENS
p("реальный счёт разработчика: неделя, юаней", xie_week_cny, "юаней")
p("реальный счёт разработчика: неделя, руб.", xie_week_cny * CNY_RUB, "руб.")
p("реальный счёт разработчика: месяц, руб.", xie_week_cny * CNY_RUB * WEEKS_PER_MONTH, "руб.")
lo = per_m(CHEAP_OFF, "cache") * 100 * USD_RUB; hi = per_m(TOP) * 100 * USD_RUB
p("разброс флагман 3:1 / дешёвая ночь 3:1", per_m(TOP) / per_m(CHEAP_OFF), "раз")

print("\n== 3. Что купит месячная стипендия ==")
st_usd = STIPEND / USD_RUB
p("академ. стипендия 2296 руб. в долларах", st_usd, "$")
for name, usd_m in [("дешёвая ночь 3:1", per_m(CHEAP_OFF)), ("флагман 3:1", per_m(TOP))]:
    tok = st_usd / usd_m * 1e6
    p(f"токенов на стипендию, {name}", tok / 1e6, "млн")
    p(f"   доля недельной нормы", tok / WEEK_TOKENS * 100, "%")
    p(f"   дней нормы", tok / (WEEK_TOKENS / 7), "дн.")

print("\n== 4. Сколько реально тратят (USTC) ==")
per_user = USTC_DAILY / USTC_USERS
p("токенов на пользователя в день (в среднем по всем пользователям)", per_user / 1e6, "млн")
p("доля дневной квоты 100 млн", per_user / USTC_QUOTA * 100, "%")

print("\n== 5. Прочее ==")
p("Цинхуа: 1000 юаней в рублях", 1000 * CNY_RUB, "руб.")
p("Цинхуа: 1000 юаней в академ. стипендиях", 1000 * CNY_RUB / STIPEND, "мес.")
p("Хунань: 2 млн/день за неделю", 2e6 * 7 / 1e6, "млн/нед")
p("USTC: 100 млн/день за неделю", 100e6 * 7 / 1e6, "млн/нед")
p("Китай: 500 трлн токенов/день на жителя (1,41 млрд)", 500e12 / 1.408e9, "токенов")
p("Bastani: практика GPT Base +48 %, экзамен", -17, "%")
p("Kestin: прирост знаний AI / класс (медианы 1,75 / 0,75)", 1.75 / 0.75, "раз")

print("\n== 6. Курсовая ==")
kurs_tok = 30 * PAGE_CHARS / CHARS_PER_TOK_RU
p("токенов в курсовой на 30 страниц", kurs_tok, "ток.")
p("100 переписываний курсовой, млн токенов", kurs_tok * 100 / 1e6, "млн")
p("   доля недельной нормы", kurs_tok * 100 / WEEK_TOKENS * 100, "%")
p("Китай, рост дневного расхода токенов дек.2025 -> июнь 2026", 4, "раза (Sixth Tone, «почти в 4 раза»)")
