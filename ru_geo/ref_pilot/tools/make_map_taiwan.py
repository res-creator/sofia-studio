"""Map plate for chapter 3 shot 3.18 (Г12 flight to Taiwan, pin «Тайбэй»): Sentinel-2 cloudless 2016 (EOX, CC BY 4.0,
layer s2cloudless_3857, zoom 9). Writes public/img/c3_taiwan_s2.jpg (3840x2160) and src/data/c3_taiwan_map.json
(plate size + Taipei pin + Taiwan outline from Natural Earth 1:50m if a geojson path is given).
Usage: python3 tools/make_map_taiwan.py [ne_50m_admin_0_countries.geojson]"""
import math, os, sys, io, json, time, urllib.request
from PIL import Image, ImageEnhance
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Z = 9; N = 256 * 2 ** Z
def merc(lon, lat):
    return (lon + 180) / 360 * N, (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * N
cx, cy = merc(121.0, 24.3); W, H = 3840, 2160
x0, y0 = cx - W / 2, cy - H / 2
tx0, ty0, tx1, ty1 = int(x0 // 256), int(y0 // 256), int((x0 + W) // 256), int((y0 + H) // 256)
big = Image.new('RGB', ((tx1 - tx0 + 1) * 256, (ty1 - ty0 + 1) * 256))
cache = os.path.join(ROOT, 'raw', 'c', 'tiles'); os.makedirs(cache, exist_ok=True)
for ty in range(ty0, ty1 + 1):
    for tx in range(tx0, tx1 + 1):
        p = os.path.join(cache, f'{Z}_{tx}_{ty}.jpg')
        if not os.path.exists(p):
            u = f'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{Z}/{ty}/{tx}.jpg'
            open(p, 'wb').write(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'studio-map-client/1.0'}), timeout=60).read())
            time.sleep(0.05)
        big.paste(Image.open(p).convert('RGB'), ((tx - tx0) * 256, (ty - ty0) * 256))
ox, oy = round(x0 - tx0 * 256), round(y0 - ty0 * 256)
im = big.crop((ox, oy, ox + W, oy + H))
im = ImageEnhance.Brightness(im).enhance(0.82); im = ImageEnhance.Contrast(im).enhance(1.1)
im.save(os.path.join(ROOT, 'public', 'img', 'c', 'taiwan_s2.jpg'), quality=88)
def P(lon, lat):
    x, y = merc(lon, lat); return [round(x - x0, 1), round(y - y0, 1)]
out = {'w': W, 'h': H, 'pins': {'taipei': P(121.5645, 25.0340)}, 'countries': {}}
if len(sys.argv) > 1:
    gj = json.load(open(sys.argv[1]))
    for f in gj['features']:
        if f['properties']['ADM0_A3'] != 'TWN': continue
        g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        d = ''.join('M' + 'L'.join(f'{x} {y}' for x, y in (P(*c) for c in poly[0])) + 'Z' for poly in polys if len(poly[0]) > 20)
        xs = [P(*c)[0] for poly in polys for c in poly[0]]; ys = [P(*c)[1] for poly in polys for c in poly[0]]
        out['countries']['TWN'] = {'d': d, 'bbox': [min(xs), min(ys), max(xs), max(ys)]}
json.dump(out, open(os.path.join(ROOT, 'src', 'data', 'c3_taiwan_map.json'), 'w'))
print(out['pins'], list(out['countries']))
# --- flatten the sea: the s2cloudless 2016 ocean has grey tile halos around coasts; replace water by a smooth deep-sea tone
import numpy as np
from PIL import ImageFilter
a = np.asarray(im).astype(np.float32); r, g, b = a[..., 0], a[..., 1], a[..., 2]
water = ((b > r + 6) & (b >= g - 4) & (r < 120))
from scipy import ndimage
lab, nl = ndimage.label(water); sizes = ndimage.sum(water, lab, range(1, nl + 1))
water = np.isin(lab, 1 + np.nonzero(sizes > 200000)[0]).astype(np.float32)
from PIL import ImageDraw
land = Image.new('L', (W, H), 0)  # coarse hand-traced Taiwan outline (plate px) protects the dark mountain forests
ImageDraw.Draw(land).polygon([(x * 4, y * 4) for x, y in [(538, 172), (566, 190), (560, 240), (540, 290), (522, 335), (500, 400), (478, 460), (462, 505), (448, 470), (420, 440), (398, 395), (398, 330), (418, 290), (450, 240), (490, 200)]], fill=255)
water *= 1 - np.asarray(land.filter(ImageFilter.GaussianBlur(6))).astype(np.float32) / 255
m = Image.fromarray((water * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(4))
m = np.asarray(m).astype(np.float32)[..., None] / 255
yy, xx = np.mgrid[0:H, 0:W]; dist = np.hypot((xx - W * 0.55) / W, (yy - H * 0.5) / H)
sea = np.stack([np.full((H, W), 18.), np.full((H, W), 44.), np.full((H, W), 72.)], -1) * (1.05 - 0.5 * dist[..., None])
sea += np.random.default_rng(1).normal(0, 1.5, (H, W, 1))
a = a * (1 - m) + sea * m
Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(os.path.join(ROOT, 'public', 'img', 'c', 'taiwan_s2.jpg'), quality=88)
