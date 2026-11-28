"""Round-2 assets: python3 -I tools/prep2.py <dir>
 assets/earth.jpg  NASA Blue Marble «Whole world - land and oceans» (public domain, Wikimedia Commons 3840 px thumb), equirect
 assets/land.png   Natural Earth 50m land mask, equirect 4096x2048 (for the lamp-projection shadows and the painted glass)
 assets/wood.jpg   procedural dark table (own code)"""
import sys, os, json, math, shutil
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
D = sys.argv[1]; A = os.path.join(D, 'assets'); R = os.path.join(D, 'raw')
Image.open(os.path.join(R, 'wwlo.jpg')).convert('RGB').save(os.path.join(A, 'earth.jpg'), quality=92)
t = json.load(open(os.path.join(R, 'land-50m.json'))); sx, sy = t['transform']['scale']; tx, ty = t['transform']['translate']
arcs = []
for a in t['arcs']:
    x = y = 0; pts = []
    for dx, dy in a: x += dx; y += dy; pts.append((x * sx + tx, y * sy + ty))
    arcs.append(pts)
def ring(idx):
    out = []
    for i in idx:
        p = arcs[i] if i >= 0 else arcs[~i][::-1]; out.extend(p if not out else p[1:])
    return out
W, H = 4096, 2048; S = 2
img = Image.new('L', (W * S, H * S), 0); dr = ImageDraw.Draw(img)
for g in t['objects']['land']['geometries']:
    polys = g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]
    for poly in polys:
        for k, rr in enumerate(poly):
            r = ring(rr); u = [list(r[0])]
            for l, p in r[1:]:   # unwrap longitudes across the antimeridian
                while l - u[-1][0] > 180: l -= 360
                while l - u[-1][0] < -180: l += 360
                u.append([l, p])
            span = u[-1][0] - u[0][0]
            if abs(span) > 300:   # a ring round the pole (Antarctica): close it through the pole
                pole = -90 if np.mean([p for _, p in u]) < 0 else 90
                u += [[u[-1][0], pole], [u[0][0], pole]]
            for off in (-360, 0, 360):
                pts = [((l + off + 180) / 360 * W * S, (90 - p) / 180 * H * S) for l, p in u]
                dr.polygon(pts, fill=255 if k == 0 else 0)
img = img.resize((W, H), Image.LANCZOS)
img.save(os.path.join(A, 'land.png'))
rng = np.random.default_rng(11); h, w = 1024, 2048
y = np.arange(h)[:, None] / h; x = np.arange(w)[None, :] / w
warp = ndimage.gaussian_filter(rng.standard_normal((h, w)), 40, mode='wrap') * 40
grain = np.sin((y * 90 + warp * .6 + ndimage.gaussian_filter(rng.standard_normal((h, w)), 4, mode='wrap') * 1.5) * 2 * np.pi * .5)
fib = ndimage.gaussian_filter(rng.standard_normal((h, w)), (0.6, 30), mode='wrap')
v = .5 + .18 * grain + .9 * fib / fib.std() * .12 + ndimage.gaussian_filter(rng.standard_normal((h, w)), 90, mode='wrap') * 8
v = np.clip(v, 0, 1)
col = np.stack([.09 + .10 * v, .065 + .07 * v, .045 + .045 * v], -1)
Image.fromarray((col * 255).astype(np.uint8)).save(os.path.join(A, 'wood.jpg'), quality=92)
print('prep2 ok')
