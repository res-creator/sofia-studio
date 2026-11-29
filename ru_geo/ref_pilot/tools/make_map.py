"""Map plate for shot 0.16 (Г9 + Г12): Sentinel-2 cloudless 2016 (EOX, CC BY 4.0) mosaic of Arabia, already
downloaded and graded for the episode in ru_geo/lemo/bh_map/assets/wide_albedo.jpg (Web Mercator, zoom 9).
Writes public/img/arabia_s2.jpg (3840x2160) and src/data/arabia_map.json (country outlines for UAE and Saudi Arabia
from Natural Earth 1:50m (public domain) projected into plate pixels, plus Dubai / Jeddah pins).
Usage: python3 tools/make_map.py <ne_50m_admin_0_countries.geojson>"""
import json, math, sys, os
from PIL import Image, ImageEnhance
Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, '..', 'lemo', 'bh_map', 'assets')
meta = json.load(open(os.path.join(SRC, 'wide_meta.json')))
mx0, my0, mx1, my1 = meta['merc']; z = meta['z']; IW, IH = meta['IW'], meta['IH']
def merc(lon, lat):
    n = 256 * 2 ** z
    x = (lon + 180) / 360 * n
    y = (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n
    return x - mx0, y - my0
# 16:9 crop of the full-width mosaic
cw = IW; ch = round(cw * 9 / 16); cy0 = (IH - ch) // 2 + 40
OUT_W, OUT_H = 3840, 2160; s = OUT_W / cw
im = Image.open(os.path.join(SRC, 'wide_albedo.jpg')).convert('RGB').crop((0, cy0, cw, cy0 + ch)).resize((OUT_W, OUT_H), Image.LANCZOS)
im = ImageEnhance.Brightness(im).enhance(0.8); im = ImageEnhance.Contrast(im).enhance(1.08)
im.save(os.path.join(ROOT, 'public', 'img', 'arabia_s2.jpg'), quality=88)
def P(lon, lat):
    x, y = merc(lon, lat); return round(x * s, 1), round((y - cy0) * s, 1)
gj = json.load(open(sys.argv[1]))
out = {'w': OUT_W, 'h': OUT_H, 'countries': {}, 'pins': {}}
for f in gj['features']:
    a3 = f['properties']['ADM0_A3']
    if a3 not in ('ARE', 'SAU'): continue
    g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    d = []
    for poly in polys:
        ring = poly[0]
        if len(ring) < 8: continue  # skip tiny islets
        pts = [P(lon, lat) for lon, lat in ring]
        d.append('M' + 'L'.join(f'{x} {y}' for x, y in pts) + 'Z')
    xs = [P(lon, lat)[0] for poly in polys for lon, lat in poly[0]]; ys = [P(lon, lat)[1] for poly in polys for lon, lat in poly[0]]
    out['countries'][a3] = {'d': ''.join(d), 'bbox': [min(xs), min(ys), max(xs), max(ys)]}
out['pins'] = {'dubai': P(55.2744, 25.1972), 'jeddah': P(39.0858, 21.7347)}
json.dump(out, open(os.path.join(ROOT, 'src', 'data', 'arabia_map.json'), 'w'))
print(out['pins'], {k: v['bbox'] for k, v in out['countries'].items()})
