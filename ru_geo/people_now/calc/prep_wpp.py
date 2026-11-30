# Готовит маленькую таблицу из файлов ООН World Population Prospects 2024 (средний вариант).
# Скачать (≈84 МБ) в любую папку и передать путь:
#   https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/WPP2024_Demographic_Indicators_Medium.csv.gz
#   https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/WPP2024_PopulationBySingleAgeSex_Medium_2024-2100.csv.gz
# Запуск: python3 prep_wpp.py /путь/к/папке   -> un_wpp/wpp2026_countries.csv, un_wpp/wpp2026_world.csv
import csv, gzip, sys, os
src = sys.argv[1]
YEAR = '2026'
here = os.path.dirname(os.path.abspath(__file__))
c = {}
world = {}
with gzip.open(os.path.join(src, 'WPP2024_Demographic_Indicators_Medium.csv.gz'), 'rt', encoding='utf-8-sig') as f:
    for r in csv.DictReader(f):
        if r['Time'] != YEAR: continue
        if r['LocTypeName'] == 'Country/Area' and r['ISO3_code']:
            c[r['ISO3_code']] = dict(iso3=r['ISO3_code'], iso2=r['ISO2_code'], name=r['Location'],
                                     pop=float(r['TPopulation1July']) * 1e3, births=float(r['Births']) * 1e3, kids0_14=0.0, school6_17=0.0)
        if r['Location'] == 'World':
            world = dict(pop=float(r['TPopulation1July']) * 1e3, births=float(r['Births']) * 1e3,
                         deaths=float(r['Deaths']) * 1e3)
        if r['Location'] in ('Asia', 'Africa', 'Europe', 'Northern America', 'Latin America and the Caribbean', 'Oceania'):
            world['region_' + r['Location'].split()[0]] = float(r['TPopulation1July']) * 1e3
with gzip.open(os.path.join(src, 'WPP2024_PopulationBySingleAgeSex_Medium_2024-2100.csv.gz'), 'rt', encoding='utf-8-sig') as f:
    for r in csv.DictReader(f):
        if r['Time'] != YEAR: continue
        a = r['AgeGrp']
        if r['Location'] == 'World':
            if a in ('0', '100+'): world['age_' + a.replace('+', 'plus')] = float(r['PopTotal']) * 1e3
        iso = r['ISO3_code']
        if iso in c and a != '100+':
            ai = int(a); v = float(r['PopTotal']) * 1e3
            if ai <= 14: c[iso]['kids0_14'] += v
            if 6 <= ai <= 17: c[iso]['school6_17'] += v
os.makedirs(os.path.join(here, 'un_wpp'), exist_ok=True)
with open(os.path.join(here, 'un_wpp', 'wpp2026_countries.csv'), 'w', newline='') as o:
    w = csv.DictWriter(o, fieldnames=['iso3', 'iso2', 'name', 'pop', 'births', 'kids0_14', 'school6_17'])
    w.writeheader()
    for r in sorted(c.values(), key=lambda r: -r['pop']):
        w.writerow({k: (round(v) if isinstance(v, float) else v) for k, v in r.items()})
with open(os.path.join(here, 'un_wpp', 'wpp2026_world.csv'), 'w') as o:
    o.write('key,value\n' + ''.join(f'{k},{round(v)}\n' for k, v in world.items()))
print(len(c), 'countries;', world)
