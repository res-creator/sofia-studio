# Обложка «Что если бы солнце зимой вставало в 10 утра?»: кадр фильма (холодный старт, 9.92 с: Варя со светоотражателем идёт в школу
# под горящими фонарями; собственная 3D-диорама, без текста в кадре), отражён по горизонтали, + «РАССВЕТ В 10:00» и «А В ШКОЛУ В 8:15».
#   python3 make_cover.py [cover.jpg]
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter, ImageOps
import numpy as np, sys, subprocess, os, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'studio', 'out', 'episodes', 'winter_sun', 'ws_c0.mp4')
W, H = 1280, 720; F = '/usr/share/fonts/opentype/inter/'
tmp = os.path.join(tempfile.gettempdir(), 'ws_cover_frame.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '9.92', '-i', SRC, '-frames:v', '1', tmp], check=True)
im = ImageOps.mirror(Image.open(tmp).convert('RGB'))
c = im.crop((0, 40, 1760, 40 + 990)).resize((W, H), Image.LANCZOS)
c = ImageEnhance.Brightness(ImageEnhance.Contrast(ImageEnhance.Color(c).enhance(1.2)).enhance(1.1)).enhance(1.15)
a = np.asarray(c).astype(np.float32)
yy, xx = np.mgrid[0:H, 0:W]
a *= np.clip(1 - 0.62 * np.clip((780 - xx) / 780, 0, 1) ** 1.1, 0.3, 1)[..., None]   # left side darker for the type
c = Image.fromarray(a.clip(0, 255).astype(np.uint8))
# warm glow on the reflector (the hero detail)
gx, gy = 879, 396
glow = Image.new('L', (W, H), 0); ImageDraw.Draw(glow).ellipse((gx - 70, gy - 70, gx + 70, gy + 70), fill=150)
c.paste(Image.new('RGB', (W, H), (255, 214, 150)), (0, 0), glow.filter(ImageFilter.GaussianBlur(40)))
d = ImageDraw.Draw(c)
def st(xy, t, f, col, sw=10): d.text(xy, t, font=f, fill=col, stroke_width=sw, stroke_fill=(0, 0, 0))
st((46, 40), 'РАССВЕТ', ImageFont.truetype(F + 'Inter-Black.otf', 118), (255, 255, 255), 10)
st((40, 172), 'В 10:00', ImageFont.truetype(F + 'Inter-Black.otf', 178), (255, 196, 40), 12)
f2 = ImageFont.truetype(F + 'Inter-Black.otf', 52); t = 'А В ШКОЛУ В 8:15'
bb = d.textbbox((0, 0), t, font=f2)
d.rounded_rectangle((50, 410, 50 + bb[2] + 48, 420 + bb[3] + 34), 14, fill=(228, 32, 32)); d.text((74, 420), t, font=f2, fill=(255, 255, 255))
c.save(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'cover.jpg'), quality=93)
os.remove(tmp)
