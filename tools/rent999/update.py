"""Собирает долгосрочную аренду квартир до 300 € с 999.md и готовит страницу."""
import collections, concurrent.futures as cf, datetime, io, json, pathlib, re, shutil, subprocess, sys, time
from PIL import Image, ImageOps

HERE = pathlib.Path(__file__).parent
MAX_EUR, PAGE = 300, 78
W, H, COLS, PER = 240, 180, 4, 24          # размер фото и раскладка листа с фото


def curl(*args, data=None):
    r = subprocess.run(['curl', '-sSf', '-m', '25', '--retry', '2', *args], input=data, capture_output=True)
    if r.returncode:
        raise RuntimeError(r.stderr.decode()[:300])
    return r.stdout


def fetch():
    q, ads, skip = json.loads((HERE / 'query.json').read_text()), {}, 0
    q['variables']['includeBody'] = True
    inp = q['variables']['input']
    inp['filters'].append({'filterId': 9441, 'features': [
        {'featureId': 2, 'range': {'min': 1, 'max': MAX_EUR}, 'unit': 'UNIT_EUR'}]})
    while True:
        inp['pagination'] = {'limit': PAGE, 'skip': skip}
        res = json.loads(curl('https://999.md/graphql', '-H', 'content-type: application/json', '-H', 'lang: ru',
                              '--data-binary', '@-', data=json.dumps(q).encode()))
        res = res['data']['searchAds']
        ads.update((a['id'], a) for a in res['ads'])
        skip += PAGE
        if skip >= res['count'] or not res['ads']:
            return list(ads.values())
        time.sleep(1)


def rates():
    day = datetime.date.today().strftime('%d.%m.%Y')
    x = curl(f'https://www.bnm.md/ru/official_exchange_rates?get_xml=1&date={day}').decode()
    r = {c: float(re.search(rf'<CharCode>{c}</CharCode>.*?<Value>([\d.]+)', x, re.S)[1]) for c in ('EUR', 'USD')}
    return {'UNIT_EUR': 1, 'UNIT_MDL': 1 / r['EUR'], 'UNIT_USD': r['USD'] / r['EUR']}


def val(a, k):
    v = (a.get(k) or {}).get('value')
    return v.get('translated') if isinstance(v, dict) and 'translated' in v else v


ROOM = re.compile(r'(сда[юеё]\w*|зда)\s+(\d\s+|одну\s+)?комнат[уа]\b|комнат[уа] в (2|3|4|дв|тр|чет|общ)|койко|с человека|подсел'
                  r'|на квартиру|общежити|хозяйк|la gazd|gazd[aă] |(o|1|una) (camer[aă]|odaie) (din|[iî]n(tr-un)? apart)'
                  r'|[iî]nchiriez o camer|pe camer[aă]|coleg[aă]? de (camer|apart)'
                  r'|соседк|отдельную комнату|комнаты? .{0,20}из (2|3|4|двух|тр[её]х)|1 persoan|[iî]ncuiat[aă]', re.I)
DAILY = re.compile(r'посуточн|почасов|в сутки|/сутки|pe zi\b|pe or[eă]\b|pe noapte|pe 24', re.I)
MONEY = {'UNIT_EUR': '€', 'UNIT_MDL': 'лей', 'UNIT_USD': '$'}


def tidy(ads):
    rate, out = rates(), []
    for a in ads:
        p, text = a['price']['value'], re.sub(r'\s+', ' ', val(a, 'body') or '').strip()
        eur = round(p['value'] * rate[p['unit']])
        who, city, kind = val(a, 'author') or '', val(a, 'city') or '', val(a, 'estateRooms') or ''
        area = (val(a, 'estateArea') or {}).get('value')
        why = []
        if DAILY.search(text): why.append('в тексте есть посуточная аренда')
        if who != 'Частное лицо' and int(a['id']) < 100_000_000: why.append('старое объявление, которое поднимают заново')
        if eur < (130 if city == 'Кишинёв' else 40): why.append('слишком низкая цена')
        day = re.match(r'(\d+) (\S+) (\d+)', a['reseted'])
        out.append(dict(id=a['id'], eur=eur, orig='' if p['unit'] == 'UNIT_EUR' else f"{p['value']:,} {MONEY[p['unit']]}".replace(',', ' '),
                        city=city, dist=val(a, 'district') or '', street=val(a, 'street') or '',
                        rooms=int(kind[0]) if kind[:1].isdigit() else 0, area=area, floor=val(a, 'estateFloor') or '',
                        who=who, date=f'{day[1]} {day[2]}', text=text[:260] + ('…' if len(text) > 260 else ''),
                        room=int(kind == 'Комната' or bool(ROOM.search(text))), why=why, imgs=val(a, 'images') or []))
    seen, uniq = set(), []                  # одинаковые фото = одно и то же жильё, оставляем самое свежее
    for a in out:
        if a['imgs'] and seen & set(a['imgs']):
            continue
        seen |= set(a['imgs'])
        uniq.append(a)
    return uniq


def photos(ads, out):
    def one(a):
        if not a['imgs']: return None
        try:
            raw = curl(f"https://i.simpalsmedia.com/999.md/BoardImages/320x240/{a['imgs'][0]}")
            return ImageOps.fit(Image.open(io.BytesIO(raw)).convert('RGB'), (W, H))
        except Exception:
            return None
    with cf.ThreadPoolExecutor(8) as ex:
        pics = list(ex.map(one, ads))
    have = [(a, p) for a, p in zip(ads, pics) if p]
    for s in range(0, len(have), PER):
        sheet = Image.new('RGB', (W * COLS, H * PER // COLS), '#ddd')
        for i, (a, p) in enumerate(have[s:s + PER]):
            sheet.paste(p, (i % COLS * W, i // COLS * H))
            a['pic'] = [s // PER, i % COLS, i // COLS]
        sheet.save(out / f'p{s // PER}.jpg', quality=62, optimize=True)
    return len(have)


if __name__ == '__main__':
    out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    raw = fetch(); ads = tidy(raw)
    ads.sort(key=lambda a: bool(a['room'] or a['why']))   # хорошие фото — в первых листах
    n = photos(ads, out)
    for a in ads: a.pop('imgs')
    (out / 'ads.json').write_text('[\n' + ',\n'.join(json.dumps(a, ensure_ascii=False) for a in ads) + '\n]')
    now = subprocess.run(['date', '+%d.%m.%Y, %H:%M'], env={'TZ': 'Europe/Chisinau'}, capture_output=True, text=True).stdout.strip()
    (out / 'meta.json').write_text(json.dumps([{'updated': now, 'raw': len(raw)}]))
    shutil.copy(HERE / 'page/index.html', out)
    c = collections.Counter('комната' if a['room'] else 'сомнительно' if a['why'] else 'ок' for a in ads)
    print('на сайте', len(raw), '| без повторов', len(ads), '|', dict(c), '| фото', n)
