# Обложка «Налог на дыхание» (bt copy of ru_geo/hired_grandchild/make_cover.py): кадр фильма (холодный старт, 0.02: наша
# выдуманная квитанция «налог на дыхание» с итогом 2 100 ₽ и пометкой «ВЫДУМАНО» на столе; собственная 3D-графика)
# + «НАЛОГ НА ДЫХАНИЕ» / «2 100 ₽ В ГОД?». Без ИИ-картинок, людей и брендов.
#   python3 make_cover.py [cover.jpg]
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
import numpy as np, sys, subprocess, os, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'studio', 'out', 'episodes', 'breath_tax', 'bt_c0.mp4')
T, CROP = 8.8, (0, 300, 1160, 953)       # frame time (s) and crop box (x0, y0, x1, y1) of the 1920×1080 frame, 16:9
W, H = 1280, 720; F = '/usr/share/fonts/opentype/inter/'
tmp = os.path.join(tempfile.gettempdir(), 'bt_cover_frame.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(T), '-i', SRC, '-frames:v', '1', tmp], check=True)
im = Image.open(tmp).convert('RGB')
c = im.crop(CROP).resize((W, H), Image.LANCZOS)
c = ImageEnhance.Contrast(ImageEnhance.Color(c).enhance(1.1)).enhance(1.08)
a = np.asarray(c).astype(np.float32); yy, xx = np.mgrid[0:H, 0:W]
a *= np.clip(1 - 0.75 * np.clip((700 - xx) / 700, 0, 1) ** 0.9, 0.22, 1)[..., None]   # dark left for the type
c = Image.fromarray(a.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(c)
def st(xy, t, f, col, sw=10): d.text(xy, t, font=f, fill=col, stroke_width=sw, stroke_fill=(0, 0, 0))
big = ImageFont.truetype(F + 'Inter-Black.otf', 112)
st((44, 60), 'НАЛОГ', big, (255, 255, 255), 11)
st((44, 190), 'НА ДЫХАНИЕ', big, (215, 224, 18), 11)
f2 = ImageFont.truetype(F + 'Inter-Black.otf', 78); t = '2 100 ₽ В ГОД?'
bb = d.textbbox((0, 0), t, font=f2)
d.rounded_rectangle((48, 575, 48 + bb[2] + 50, 575 + bb[3] + 36), 14, fill=(228, 32, 32)); d.text((73, 587), t, font=f2, fill=(255, 255, 255))
c.save(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'cover.jpg'), quality=93)
os.remove(tmp)
