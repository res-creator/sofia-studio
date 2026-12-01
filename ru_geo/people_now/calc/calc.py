# Расчёты для выпуска «Где прямо сейчас 8 миллиардов людей?» (ru_geo/people_now)
# Все входные числа и их источники: ../RESEARCH.md
# Запуск: python3 calc.py > calc_out.txt
# Нужны: un_wpp/wpp2026_countries.csv и un_wpp/wpp2026_world.csv (их делает prep_wpp.py из файлов ООН WPP 2024)
# и системная база часовых поясов (/usr/share/zoneinfo/zone.tab, модуль zoneinfo).

import csv, os, math
from datetime import datetime, timezone, timedelta
from zoneinfo import ZoneInfo

HERE = os.path.dirname(os.path.abspath(__file__))

# ---------- Стоп-кадр ----------
# Обычная декабрьская среда, 12:00 по Москве = 09:00 UTC.
MOMENT = datetime(2026, 12, 9, 9, 0, tzinfo=timezone.utc)

# ---------- Входные данные (источники в RESEARCH.md) ----------
IATA_PAX_2026 = 5.1e9        # пассажиров (перевозок) в 2026, прогноз IATA 07.06.2026 (перепроверено 01.12.2026: новее нет)
RPK_DEC_2025 = 799e9         # пасс.-км за декабрь 2025, IATA Air Passenger Market Analysis Dec 2025
AIR_SPEED = (750, 800, 850)  # км/ч, средняя скорость в воздухе с учётом взлёта и посадки (НАШЕ ДОПУЩЕНИЕ)
METRO_TRIPS = 58.0e9         # поездок в метро в год, UITP Global Metro Figures (данные 2023)
METRO_RIDE_MIN = (15, 20, 25)  # минут в вагоне за поездку (НАШЕ ДОПУЩЕНИЕ)
CRUISE_PAX_2025 = 37.3e6     # пассажиров круизов 2025, CLIA State of the Cruise Industry 2026
CRUISE_DAYS = 7.0            # средняя длина круиза 2025, CLIA
ISS_CREW = 7                 # МКС на 01.12.2026 (Союз МС-29: 3, Crew-13: 4), spacefacts.de, перепроверено
TIANGONG_CREW = 3            # Тяньгун: Чжу Янчжу (остался на год) + Шэньчжоу-24 (2)
BEDS_PER_1000 = (3.04, 3.29) # коек на 1000 жителей в мире, Всемирный банк SH.MED.BEDS.ZS (2019 / 2021)
BED_OCCUPANCY = 0.72         # заполняемость коек, среднее ОЭСР 2023 (Health at a Glance 2025)
ILO_UNEMP = 186e6            # безработных в 2026, МОТ (Employment and Social Trends 2026)
ILO_UNEMP_RATE = 0.049       # уровень безработицы 2026, МОТ
UNESCO_STUDENTS = 1.4e9      # учащихся в школах в 2024, ЮНЕСКО (GEM Report 2026, вышел 25.03.2026)
UNESCO_OUT_OF_SCHOOL = 273e6 # детей и подростков вне школы в 2024, ЮНЕСКО GEM 2026 (UN News 25.03.2026), рост 7-й год подряд
ILO_INFORMAL_SHARE = 0.578   # доля неформальной занятости в мире, МОТ (ILO modelled estimates, World Informality profile, 2024)
BEDS_JPN = 12.59             # коек на 1000, Япония 2022, Всемирный банк SH.MED.BEDS.ZS
BEDS_LOW = {'Чад (2020)': 0.15, 'Нигер (2020)': 0.28}  # там же, последние доступные годы
LUX_STATEC = 690959          # жителей Люксембурга на 1.01.2026, STATEC
ANTARCTICA_SUMMER = (4400, 5000)  # людей в Антарктиде летом (оценки, см. RESEARCH)
ICON_OF_SEAS = (5610, 7600, 2350) # лайнер Icon of the Seas: пассажиров при 2 в каюте / максимум / экипаж
VIDEO_WORDS = 1241           # слов в озвучке v2 (SCRIPT_read.txt без заголовков)
VIDEO_PAUSE_S = 12           # пауза после столетних, 10–15 с
VIDEO_MIN = VIDEO_WORDS / 125 + VIDEO_PAUSE_S / 60   # длина v2 при темпе breath_tax ~125 слов/мин (≈ 10,1 мин)
VIDEO_MIN_FAST = VIDEO_WORDS / 133 + VIDEO_PAUSE_S / 60  # при темпе ~133 слова/мин (≈ 9,5 мин)

# Модель сна (НАШЕ ДОПУЩЕНИЕ, опора: Walch et al., Science Advances 2016: чаще всего ложатся в 23:00, встают в 07:00)
SLEEP_ADULT = dict(onset=23.0, onset_sd=1.0, dur=7.7, dur_sd=1.0)   # 15 лет и старше
SLEEP_CHILD = dict(onset=21.0, onset_sd=1.0, dur=10.0, dur_sd=1.0)  # 0–14 лет (дневной сон малышей не учитываем)

# Школьные часы и рабочий день по местному времени (НАШЕ ДОПУЩЕНИЕ)
SCHOOL_HOURS = (8.0, 14.0)   # [начало, конец)
WORK_HOURS = (9.0, 18.0)
# Страны южного полушария с летними каникулами на 9 декабря.
# v2 (фактчек 30.11.2026): в ЮАР, Бразилии, Австралии, Аргентине, Чили, Новой Зеландии и соседях учебный год
# обычно заканчивается только в середине декабря, поэтому 9 декабря каникул ещё нет: список пуст.
# (Прежний список: AUS NZL ZAF ARG CHL URY PRY BRA NAM BWA LSO SWZ. Его убрали; в 09:00 UTC это меняет
# только ЮАР и соседей, где 11:00, остальные страны всё равно вне школьных часов.)
SUMMER_HOLIDAY = set()

# Страны с несколькими поясами: доля населения по поясам (НАША ОЦЕНКА по региональной статистике)
MULTI = {
    'US': {'America/New_York': .47, 'America/Chicago': .29, 'America/Denver': .055, 'America/Phoenix': .022,
           'America/Los_Angeles': .155, 'America/Anchorage': .002, 'Pacific/Honolulu': .004},
    'CA': {'America/St_Johns': .014, 'America/Halifax': .05, 'America/Toronto': .62, 'America/Winnipeg': .07,
           'America/Edmonton': .12, 'America/Vancouver': .135},
    'MX': {'America/Mexico_City': .88, 'America/Mazatlan': .055, 'America/Tijuana': .03, 'America/Cancun': .015},
    'BR': {'America/Sao_Paulo': .93, 'America/Manaus': .065, 'America/Rio_Branco': .005},
    'RU': {'Europe/Kaliningrad': .007, 'Europe/Moscow': .69, 'Europe/Samara': .045, 'Asia/Yekaterinburg': .12,
           'Asia/Omsk': .013, 'Asia/Novosibirsk': .075, 'Asia/Irkutsk': .026, 'Asia/Yakutsk': .014,
           'Asia/Vladivostok': .028, 'Asia/Magadan': .002, 'Asia/Kamchatka': .002},
    'ID': {'Asia/Jakarta': .80, 'Asia/Makassar': .17, 'Asia/Jayapura': .03},
    'AU': {'Australia/Sydney': .615, 'Australia/Brisbane': .205, 'Australia/Adelaide': .069,
           'Australia/Darwin': .01, 'Australia/Perth': .11},
    'CD': {'Africa/Kinshasa': .4, 'Africa/Lubumbashi': .6},
    'UA': {'Europe/Kyiv': 1.0},
    'ES': {'Europe/Madrid': .955, 'Atlantic/Canary': .045},
    'PT': {'Europe/Lisbon': .975, 'Atlantic/Azores': .025},
    'XK': {'Europe/Belgrade': 1.0},
}

def p(label, v, unit=""):
    if isinstance(v, (int, float)):
        s = f"{v:,.2f}".replace(",", " ") if abs(v) < 1000 else f"{v:,.0f}".replace(",", " ")
    else:
        s = str(v)
    print(f"{label:70s} {s} {unit}")

# ---------- Загрузка данных ----------
countries = list(csv.DictReader(open(os.path.join(HERE, 'un_wpp', 'wpp2026_countries.csv'))))
world = {r['key']: float(r['value']) for r in csv.DictReader(open(os.path.join(HERE, 'un_wpp', 'wpp2026_world.csv')))}
first_zone = {}
for line in open('/usr/share/zoneinfo/zone.tab'):
    if line.startswith('#'): continue
    cc, _, tz = line.split('\t')[:3]
    first_zone.setdefault(cc, tz.strip())

def zones(iso2):
    if iso2 in MULTI:
        w = MULTI[iso2]; s = sum(w.values())
        return {z: v / s for z, v in w.items()}
    return {first_zone.get(iso2, 'UTC'): 1.0}

def local_hour(tz, t):
    lt = t.astimezone(ZoneInfo(tz))
    return lt.hour + lt.minute / 60, lt.weekday()

# ---------- Вероятность спать в момент местного времени h ----------
def phi(x): return 0.5 * (1 + math.erf(x / math.sqrt(2)))

def p_asleep(h, m):
    # спит, если onset <= h < onset + dur (по кругу суток); численно по распределению onset и dur
    tot = 0.0; n = 0
    for i in range(-30, 31):          # onset: сетка ±3 sd
        o = m['onset'] + i * 0.1 * m['onset_sd']
        wo = math.exp(-0.5 * (i * 0.1) ** 2)
        d = ((h - o) % 24)            # сколько часов прошло с засыпания
        ps = 1 - phi((d - m['dur']) / m['dur_sd'])   # P(dur > d)
        tot += wo * ps; n += wo
    return tot / n

def snapshot(t):
    r = dict(asleep=0.0, night=0.0, work_zone=0.0, school=0.0, school_age_all=0.0, total=0.0)
    by_region = {}
    for c in countries:
        pop = float(c['pop']); kids = float(c['kids0_14']); sch = float(c['school6_17'])
        for tz, share in zones(c['iso2']).items():
            h, wd = local_hour(tz, t)
            a = (pop - kids) * share * p_asleep(h, SLEEP_ADULT) + kids * share * p_asleep(h, SLEEP_CHILD)
            r['asleep'] += a
            r['total'] += pop * share
            if h < 6 or h >= 22: r['night'] += pop * share
            if wd < 5 and WORK_HOURS[0] <= h < WORK_HOURS[1]: r['work_zone'] += pop * share
            r['school_age_all'] += sch * share
            if wd < 5 and SCHOOL_HOURS[0] <= h < SCHOOL_HOURS[1] and c['iso3'] not in SUMMER_HOLIDAY:
                r['school'] += sch * share
            reg = tz.split('/')[0]
            by_region.setdefault(reg, [0.0, 0.0]); by_region[reg][0] += a; by_region[reg][1] += pop * share
    return r, by_region

POP = world['pop']
print("== Население мира (ООН WPP 2024, средний вариант, 2026) ==")
p("население на 1 июля 2026", POP, "чел.")
p("стран и территорий в таблице", len(countries))

print("\n== Стоп-кадр ==")
p("момент (UTC)", MOMENT.strftime('%Y-%m-%d %H:%M %a'))
for tz in ['Europe/Moscow', 'Europe/London', 'America/New_York', 'America/Los_Angeles', 'America/Sao_Paulo',
           'Africa/Lagos', 'Asia/Kolkata', 'Asia/Shanghai', 'Asia/Tokyo', 'Australia/Sydney', 'Pacific/Auckland']:
    p("  местное время: " + tz, MOMENT.astimezone(ZoneInfo(tz)).strftime('%H:%M'))

snap, reg = snapshot(MOMENT)
print("\n== Сон (наша модель) ==")
p("проверка: сумма населения по поясам", snap['total'], "чел.")
p("доля спящих: взрослый в 04:00 местного", p_asleep(4, SLEEP_ADULT) * 100, "%")
p("доля спящих: взрослый в 23:00 местного", p_asleep(23, SLEEP_ADULT) * 100, "%")
p("доля спящих: взрослый в 07:00 местного", p_asleep(7, SLEEP_ADULT) * 100, "%")
p("доля спящих: взрослый в 12:00 местного", p_asleep(12, SLEEP_ADULT) * 100, "%")
p("спят в 12:00 МСК", snap['asleep'], "чел.")
p("  доля человечества", snap['asleep'] / POP * 100, "%")
p("  это каждый N-й", POP / snap['asleep'])
p("живут там, где сейчас ночь (22:00–06:00)", snap['night'], "чел.")
for k in sorted(reg, key=lambda k: -reg[k][0]):
    if reg[k][0] > 1e6:
        p(f"  спят: зоны {k}", reg[k][0], f"чел. из {reg[k][1]:,.0f}".replace(",", " "))
amer = reg.get('America', [0, 0])
p("  доля спящих, которые в Америке", amer[0] / snap['asleep'] * 100, "%")

print("\n  Сутки по часам (UTC -> МСК): сколько спит")
curve = []
for hh in range(0, 24):
    t = MOMENT.replace(hour=hh)
    s, _ = snapshot(t)
    curve.append((hh, s['asleep']))
    print(f"   {hh:02d}:00 UTC = {(hh + 3) % 24:02d}:00 МСК  спят {s['asleep'] / 1e9:5.2f} млрд  ({s['asleep'] / POP * 100:4.1f} %)")
mx = max(curve, key=lambda x: x[1]); mn = min(curve, key=lambda x: x[1])
p("максимум спящих, час МСК", (mx[0] + 3) % 24); p("  максимум, чел.", mx[1]); p("  максимум, % ", mx[1] / POP * 100)
p("минимум спящих, час МСК", (mn[0] + 3) % 24); p("  минимум, чел.", mn[1]); p("  минимум, % ", mn[1] / POP * 100)
p("среднее за сутки, %", sum(c[1] for c in curve) / 24 / POP * 100)

print("\n  Сутки по часам (UTC -> МСК): доля людей, у кого будний день и 9–18 (проверка «самого рабочего момента»)")
wcurve = []
for hh in range(0, 24):
    t = MOMENT.replace(hour=hh)
    s, _ = snapshot(t)
    wcurve.append((hh, s['work_zone'] / POP * 100))
    print(f"   {hh:02d}:00 UTC = {(hh + 3) % 24:02d}:00 МСК  в рабочей зоне {s['work_zone'] / POP * 100:4.1f} %")
wmx = max(wcurve, key=lambda x: x[1])
p("максимум доли в рабочей зоне, час МСК", (wmx[0] + 3) % 24); p("  максимум, %", wmx[1])

print("\n== В воздухе ==")
pkm_per_hour = RPK_DEC_2025 / (31 * 24)
p("пасс.-км в час (декабрь 2025)", pkm_per_hour)
for v in AIR_SPEED:
    p(f"  в воздухе при средней скорости {v} км/ч", pkm_per_hour / v, "чел.")
AIR = pkm_per_hour / AIR_SPEED[1]
p("перевозок в секунду в 2026 (IATA 5,1 млрд)", IATA_PAX_2026 / (365 * 86400))
p("проверка: средняя длина перелёта, если RPK года ~ 12 x декабрь", RPK_DEC_2025 * 12 / IATA_PAX_2026, "км")
p("  его время в воздухе при 800 км/ч", RPK_DEC_2025 * 12 / IATA_PAX_2026 / AIR_SPEED[1], "ч")
p("один из скольких людей сейчас в небе", POP / AIR)

print("\n== Метро ==")
for m in METRO_RIDE_MIN:
    p(f"  в вагонах метро в среднем, поездка {m} мин", METRO_TRIPS * m / 60 / 8760, "чел.")
METRO = METRO_TRIPS * METRO_RIDE_MIN[1] / 60 / 8760

print("\n== Море, космос ==")
CRUISE = CRUISE_PAX_2025 * CRUISE_DAYS / 365
p("на круизных лайнерах в среднем", CRUISE, "чел.")
p("на орбите", ISS_CREW + TIANGONG_CREW, "чел.")
p("в воздухе на одного человека на орбите", AIR / (ISS_CREW + TIANGONG_CREW))

print("\n== Больницы ==")
for b in BEDS_PER_1000:
    p(f"  лежат в больнице: {b} коек на 1000 x {BED_OCCUPANCY:.0%}", POP * b / 1000 * BED_OCCUPANCY, "чел.")
HOSP = POP * sum(BEDS_PER_1000) / 2 / 1000 * BED_OCCUPANCY

print("\n== Рождения, смерти, возраст ==")
b_s = world['births'] / (365 * 86400); d_s = world['deaths'] / (365 * 86400)
p("рождений в 2026", world['births']); p("смертей в 2026", world['deaths'])
p("рождений в секунду", b_s); p("смертей в секунду", d_s)
p("людей младше одних суток", world['births'] / 365, "чел.")
p("людей 100 лет и старше (ООН, 2026)", world['age_100plus'], "чел.")
p("столетних на одного младенца младше суток", world['age_100plus'] / (world['births'] / 365))
p("день рождения сегодня (население / 365,25)", POP / 365.25, "чел.")
p(f"родится за {VIDEO_MIN:.1f} мин видео", b_s * VIDEO_MIN * 60, "чел.")
p(f"умрёт за {VIDEO_MIN:.1f} мин видео", d_s * VIDEO_MIN * 60, "чел.")
p("прирост за видео", (b_s - d_s) * VIDEO_MIN * 60, "чел.")
p(f"родится за {VIDEO_MIN_FAST:.1f} мин видео (быстрый темп)", b_s * VIDEO_MIN_FAST * 60, "чел.")
p("родится за 9,3 мин (длина v1, для сравнения)", b_s * 9.3 * 60, "чел.")

print("\n== Работа и школа ==")
labour = ILO_UNEMP / ILO_UNEMP_RATE; employed = labour - ILO_UNEMP
p("рабочая сила 2026 (186 млн / 4,9 %)", labour, "чел."); p("занятые 2026", employed, "чел.")
p("доля людей, у кого сейчас будний рабочий день 9–18", snap['work_zone'] / POP * 100, "%")
p("занятые, у кого сейчас рабочие часы (пропорционально населению)", employed * snap['work_zone'] / POP, "чел.")
p("доля школьного возраста 6–17, у кого сейчас уроки 8–14 (без летних каникул юга)", snap['school'] / snap['school_age_all'] * 100, "%")
SCHOOL = UNESCO_STUDENTS * snap['school'] / snap['school_age_all']
p("учеников за партой сейчас (1,4 млрд x доля)", SCHOOL, "чел.")

print("\n== Сводка стоп-кадра (12:00 МСК, среда 9.12.2026) ==")
rows = [("спят", snap['asleep']), ("школьники на уроках", SCHOOL), ("лежат в больнице", HOSP),
        ("в метро (среднее)", METRO), ("в воздухе", AIR), ("на круизных лайнерах", CRUISE),
        ("моложе одних суток", world['births'] / 365), ("на орбите", ISS_CREW + TIANGONG_CREW)]
for k, v in rows:
    p("  " + k, v, f"чел. ({v / POP * 100:.4f} %)")

print("\n== Проверка чувствительности (насколько выводы зависят от наших допущений) ==")
_base_a, _base_c = dict(SLEEP_ADULT), dict(SLEEP_CHILD)
for label, ad, ch in [("взрослые спят 7,0 ч", dict(_base_a, dur=7.0), _base_c),
                      ("взрослые спят 8,5 ч", dict(_base_a, dur=8.5), _base_c),
                      ("засыпают в 00:00", dict(_base_a, onset=24.0), dict(_base_c, onset=22.0)),
                      ("разброс засыпания 1,5 ч", dict(_base_a, onset_sd=1.5), dict(_base_c, onset_sd=1.5))]:
    SLEEP_ADULT.clear(); SLEEP_ADULT.update(ad); SLEEP_CHILD.clear(); SLEEP_CHILD.update(ch)
    s, _ = snapshot(MOMENT)
    p(f"  спят в 12:00 МСК, если {label}", s['asleep'] / POP * 100, "%")
SLEEP_ADULT.clear(); SLEEP_ADULT.update(_base_a); SLEEP_CHILD.clear(); SLEEP_CHILD.update(_base_c)
for win in [(8.0, 15.0), (8.0, 15.5), (7.5, 13.5)]:
    SCHOOL_HOURS = win
    s, _ = snapshot(MOMENT)
    p(f"  учеников за партой, если уроки {win[0]}–{win[1]}", UNESCO_STUDENTS * s['school'] / s['school_age_all'], "чел.")

print("\n== Где живут люди (ООН WPP 2024, 2026) ==")
amer_pop = world['region_Latin'] + world['region_Northern']
p("Северная + Латинская Америка", amer_pop, f"чел. ({amer_pop / POP * 100:.1f} %)")
p("Азия", world['region_Asia'], f"чел. ({world['region_Asia'] / POP * 100:.1f} %)")
p("Африка", world['region_Africa'], f"чел. ({world['region_Africa'] / POP * 100:.1f} %)")
p("Европа", world['region_Europe'], f"чел. ({world['region_Europe'] / POP * 100:.1f} %)")

print("\n== Где рождаются (ООН WPP 2024, 2026) ==")
for c in sorted(countries, key=lambda c: -float(c['births']))[:6]:
    b = float(c['births'])
    p(f"  {c['name']}", b, f"рождений ({b / world['births'] * 100:.1f} %, каждый {world['births'] / b:.1f}-й)")

print("\n== Россия в стоп-кадре ==")
for tz in ['Europe/Kaliningrad', 'Europe/Moscow', 'Asia/Yekaterinburg', 'Asia/Novosibirsk', 'Asia/Vladivostok', 'Asia/Kamchatka']:
    p("  местное время: " + tz, MOMENT.astimezone(ZoneInfo(tz)).strftime('%H:%M'))
for tz in ['Africa/Lagos', 'Asia/Karachi', 'Asia/Dhaka', 'Asia/Tashkent', 'Asia/Almaty']:
    p("  местное время: " + tz, MOMENT.astimezone(ZoneInfo(tz)).strftime('%H:%M'))

print("\n== Очередь из пассажиров в небе ==")
def hav(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 2 * 6371 * math.asin(math.sqrt(h))
p("очередь по 1 м на человека, км", AIR / 1000, "км")
p("Москва (Красная площадь) — Сочи по прямой", hav((55.7539, 37.6208), (43.5855, 39.7231)), "км")

print("\n== v2: числа для озвучки (округления) ==")
p("в воздухе, округлённо (вслух «примерно миллион триста тысяч»)", round(AIR, -5), "чел.")
p("в воздухе на одного на орбите при 1,3 млн (вслух «примерно сто тридцать тысяч»)", round(AIR, -5) / (ISS_CREW + TIANGONG_CREW))
p("столетних (ООН) / жителей Люксембурга (STATEC 1.01.2026)", world['age_100plus'] / LUX_STATEC * 100, "%")
p("доля рождений Индии, больше 1/6 = 16,67 %?", 'да' if [float(c['births']) for c in countries if c['name'] == 'India'][0] / world['births'] > 1 / 6 else 'нет')

print("\n== v2: вставки о трудной стороне (внешние числа, деления нет) ==")
p("вне школы, 2024 (ЮНЕСКО GEM 2026)", UNESCO_OUT_OF_SCHOOL, "чел.")
p("доля неформальной занятости в мире (МОТ), больше половины?", ILO_INFORMAL_SHARE * 100, "%")
p("  неформально занятых при 3,61 млрд занятых (наш расчёт, вслух не звучит)", employed * ILO_INFORMAL_SHARE, "чел.")
p("коек на 1000: Япония 2022", BEDS_JPN)
for k, v in BEDS_LOW.items(): p("коек на 1000: " + k, v)
p("Антарктида летом < самый большой лайнер (пассажиры при 2 в каюте + экипаж)?", 'да' if ANTARCTICA_SUMMER[1] < ICON_OF_SEAS[0] + ICON_OF_SEAS[2] else 'нет')
