"""Round-2 textures from data/geo.json:
 data/globe_col.png   equirectangular 4096×2048: clay-teal ocean (coastal shelf, 15° graticule), bone land
 data/globe_reg.png   R = Greenland mask, G = Africa mask (the page tints them terracotta / ochre)
 data/globe_disp.png  land relief for the globe (soft plateau, coast bevel)
 data/merc_print.png  the Mercator sheet (same extent as data/ocean_col.png): the board ocean + bone land + region colours,
                      i.e. exactly what the clay board looks like from above
usage: python3 -I tools/tex2.py <s3_3d_v2 folder>"""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
D = sys.argv[1]
G = json.load(open(os.path.join(D, 'data/geo.json')))
def raster(W, H, proj, groups, ss=2):
    m = Image.new('L', (W * ss, H * ss), 0); dr = ImageDraw.Draw(m)
    for grp in groups:
        for poly in G[grp]:
            for i, ring in enumerate(poly):
                dr.polygon([tuple(v * ss for v in proj(*p)) for p in ring], fill=255 if i == 0 else 0)
    return np.asarray(m.resize((W, H), Image.LANCZOS), np.float32) / 255
hexc = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
BONE, TERRA, OCHRE = hexc('#ece4d3'), hexc('#b8553b'), hexc('#d7a14e')
DEEP, SHELF = hexc('#3d5f6a'), hexc('#5a8088')
# ---------- globe (equirectangular) ----------
W, H = 4096, 2048
eq = lambda lon, lat: ((lon + 180) / 360 * W, (90 - lat) / 180 * H)
land = raster(W, H, eq, ('rest', 'africa', 'greenland'))
gr = raster(W, H, eq, ('greenland',)); af = raster(W, H, eq, ('africa',))
# Antarctica is not in the data: give the globe a simple pale cap south of the real coast line's typical latitude
lat = 90 - (np.arange(H) + .5) / H * 180
ant = np.clip((-lat - 68) / 2, 0, 1)[:, None] * np.ones((1, W), np.float32)
land = np.maximum(land, ant)
dpx = ndimage.distance_transform_edt(land < .5)
dist = dpx * (360 / W) * np.cos(np.radians(lat))[:, None] / 360 * 36      # ≈ map units at true scale
k = np.exp(-dist / .45)[..., None]
col = DEEP * (1 - k) + SHELF * k
lon = (np.arange(W) + .5) / W * 360 - 180
gx = np.zeros((H, W), np.float32)
for L in range(-180, 181, 15): gx += np.exp(-(((lon - L) * np.cos(np.radians(lat))[:, None]) / .18) ** 2)
for L in range(-75, 76, 15): gx += np.exp(-((lat[:, None] - L) / .18) ** 2) * (1.5 if L == 0 else 1)
col *= (1 - .12 * np.clip(gx, 0, 1.3))[..., None]
col *= (1 - .3 * np.exp(-dist / .05))[..., None]
lm = land[..., None]; col = col * (1 - lm) + BONE * lm
Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)).save(os.path.join(D, 'data/globe_col.png'), optimize=True)
Image.fromarray(np.stack([gr * 255, af * 255, np.zeros_like(gr)], -1).astype(np.uint8)).save(os.path.join(D, 'data/globe_reg.png'), optimize=True)
disp = ndimage.gaussian_filter(land, 1.6)
Image.fromarray((np.clip(disp, 0, 1) * 255).astype(np.uint8)).save(os.path.join(D, 'data/globe_disp.png'), optimize=True)
# ---------- Mercator print (matches tools/ocean.py extent) ----------
X0, X1, Y0, Y1 = -18.6, 18.6, -7.9, 17.6
MW = 4096; PX = MW / (X1 - X0); MH = int(round((Y1 - Y0) * PX)); K = 36 / (2 * math.pi)
mp = lambda lon, la: ((math.radians(lon) * K - X0) * PX, (Y1 - math.log(math.tan(math.pi / 4 + math.radians(max(-85, min(85, la))) / 2)) * K) * PX)
mland = raster(MW, MH, mp, ('rest', 'africa', 'greenland'))
mgr = raster(MW, MH, mp, ('greenland',)); maf = raster(MW, MH, mp, ('africa',))
base = np.asarray(Image.open(os.path.join(D, 'data/ocean_col.png')).convert('RGB'), np.float32)
lc = BONE * (1 - mgr - maf)[..., None] + TERRA * mgr[..., None] + OCHRE * maf[..., None]
pr = base * (1 - mland[..., None]) + lc * mland[..., None]
Image.fromarray(np.clip(pr, 0, 255).astype(np.uint8)).save(os.path.join(D, 'data/merc_print.png'), optimize=True)
print('tex2 ok')
