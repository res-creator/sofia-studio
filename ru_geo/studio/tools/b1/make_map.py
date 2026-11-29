"""Course-map terrain texture for c2_route (race-course map style, not anatomy): dark terrain with topo contour lines,
hill-shade, zone tints (acid haze, mucus fibres, the hall, two mountain passes), paper/print grain.
Output public/img/b1/course_map.jpg (3600x3000). Geometry must match src/lib/b1/course.ts."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter
W, H = 3600, 3000
rng = np.random.default_rng(7)
def noise(scale, seed):
    r = np.random.default_rng(seed).standard_normal((H // 8, W // 8)).astype(np.float32)
    r = gaussian_filter(r, scale / 8); r = (r - r.min()) / (r.max() - r.min())
    return np.asarray(Image.fromarray((r * 65535).astype(np.uint16)).resize((W, H), Image.BICUBIC), np.float32) / 65535
h = 0.6 * noise(260, 1) + 0.3 * noise(110, 2) + 0.1 * noise(40, 3)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
# valley along the route (route is lower ground): carve
def carve(cx, cy, rx, ry, depth):
    return depth * np.exp(-(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2))
h -= carve(1800, 1500, 650, 560, 0.55) + carve(1800, 2400, 260, 700, 0.35)
for sx in (1, -1):
    for t in np.linspace(0, 1, 14):
        x = 1800 + sx * (500 + 1300 * t); y = 1060 - 520 * t ** 1.4
        h -= carve(x, y, 200, 200, 0.22)
# hill shade
gy, gx = np.gradient(h * 900)
shade = np.clip(0.55 + (-gx * 0.6 - gy * 0.8) * 0.9, 0, 1)
base = np.array([16, 25, 30], np.float32); hi = np.array([44, 66, 72], np.float32)
img = base[None, None] + (hi - base)[None, None] * (0.35 * shade[..., None] + 0.65 * h[..., None])
# contours
lv = (h * 34) % 1.0
cont = np.exp(-((np.minimum(lv, 1 - lv)) / 0.035) ** 2)
major = ((np.floor(h * 34) % 5) == 0) & (lv < 0.06)
img += cont[..., None] * np.array([70, 120, 120], np.float32) * 0.28
img += major[..., None] * np.array([90, 150, 150], np.float32) * 0.25
# zones
def glow(cx, cy, r, col, a):
    g = np.exp(-(((xx - cx) ** 2 + (yy - cy) ** 2) / (r * r)))
    return g[..., None] * np.array(col, np.float32) * a
img += glow(1800, 2560, 330, [255, 120, 40], 0.42)      # acid zone: amber-red haze
img += glow(1800, 1500, 600, [40, 160, 170], 0.22)      # the hall: open teal
img += glow(2960, 700, 260, [255, 181, 71], 0.55)       # where the egg waits: warm amber
im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
d = ImageDraw.Draw(im, "RGBA")
# mucus fibres around the neck gate (1800, 2150)
for i in range(420):
    a = rng.uniform(0, np.pi); cx, cy = 1800 + rng.normal(0, 150), 2160 + rng.normal(0, 90); L = rng.uniform(60, 220)
    pts = [(cx + np.cos(a) * L * (k / 6 - 0.5) + rng.normal(0, 6), cy + np.sin(a) * L * (k / 6 - 0.5) * 0.4 + rng.normal(0, 6)) for k in range(7)]
    d.line(pts, fill=(170, 220, 215, 34), width=2)
# the hall as a plaza: soft rim
d.ellipse((1800 - 540, 1500 - 490, 1800 + 540, 1500 + 490), outline=(150, 220, 220, 70), width=6)
d.ellipse((1800 - 520, 1500 - 470, 1800 + 520, 1500 + 470), fill=(30, 70, 76, 60))
# grid (map sheet)
for x in range(0, W, 300): d.line([(x, 0), (x, H)], fill=(120, 180, 190, 16), width=2)
for y in range(0, H, 300): d.line([(0, y), (W, y)], fill=(120, 180, 190, 16), width=2)
im = im.filter(ImageFilter.GaussianBlur(0.6))
gr = (rng.normal(0, 5, (H, W, 1))).astype(np.float32)
im = Image.fromarray(np.clip(np.asarray(im, np.float32) + gr, 0, 255).astype(np.uint8))
im.save("public/img/b1/course_map.jpg", quality=88); print("ok")
