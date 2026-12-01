# Обложка «Требовать диплом перестали. А без диплома всё равно не берут» (nd copy of ru_geo/no_heirs/make_cover.py, Dec 1 2026):
# настоящий кадр фильма (0.13, старая дверь на навесном замке, до появления подписи), сдвинут вправо; слева «ДИПЛОМ НЕ НУЖЕН?»,
# крупно вывод фильма «СТРОЧКУ СТЁРЛИ. ДВЕРЬ ЗАКРЫТА» + красная плашка «+1 НАЙМ НА 700» (BGI + Гарвардская школа бизнеса, 2023 год:
# лишних наймов без диплома меньше 1 на 700; так и в фильме 0.12 и 4.04). Без ИИ-картинок, логотипов и брендов.   python3 make_cover.py [cover.jpg]
from PIL import Image, ImageDraw, ImageFont
import numpy as np, sys, subprocess, os, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'studio', 'out', 'episodes', 'no_diploma', os.environ.get('COVER_SRC', 'no_diploma_1080p_yt.mp4'))  # c0 frames = film frames
FRAME = int(os.environ.get('COVER_FRAME', 1582))   # chapter-local frame of 0.13: the padlock, before its caption lands
W, H = 1280, 720; F = '/usr/share/fonts/opentype/inter/'; SHIFT = 330
tmp = os.path.join(tempfile.gettempdir(), 'nd_cover_frame.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vf', f'select=eq(n\\,{FRAME})', '-frames:v', '1', tmp], check=True)
im = Image.open(tmp).convert('RGB').resize((W, H), Image.LANCZOS)
from PIL import ImageFilter                                            # soften the faint embossed maker mark on the padlock
m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).ellipse((600, 300, 740, 400), fill=255); m = m.filter(ImageFilter.GaussianBlur(14))
im = Image.composite(im.filter(ImageFilter.GaussianBlur(5)), im, m)
c = Image.new('RGB', (W, H), (8, 7, 6)); c.paste(im, (SHIFT, 0))
a = np.asarray(c).astype(np.float32)                                   # fade the pasted frame's left edge into the dark
ramp = np.clip((np.arange(W) - SHIFT) / 160.0, 0, 1)[None, :, None]; a = a * ramp + np.array([8, 7, 6]) * (1 - ramp)
x = np.arange(W)[None, :, None]; a *= np.clip(0.45 + (x - 150) / 900, 0.45, 1.0)   # darker behind the text, the lock stays bright
c = Image.fromarray(a.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(c)
def st(xy, t, f, col, sw=7): d.text(xy, t, font=f, fill=col, stroke_width=sw, stroke_fill=(0, 0, 0))
st((44, 40), 'ДИПЛОМ НЕ НУЖЕН?', ImageFont.truetype(F + 'Inter-Black.otf', 62), (255, 255, 255), 6)
big = ImageFont.truetype(F + 'Inter-Black.otf', 112)
for i, (t, col) in enumerate([('СТРОЧКУ', (255, 255, 255)), ('СТЁРЛИ.', (255, 255, 255)), ('ДВЕРЬ', (255, 190, 70)), ('ЗАКРЫТА', (255, 190, 70))]):
    st((40, 128 + i * 106), t, big, col, 9)
f2 = ImageFont.truetype(F + 'Inter-Black.otf', 50); t = '+1 НАЙМ НА 700'
bb = d.textbbox((0, 0), t, font=f2)
d.rounded_rectangle((40, 580, 40 + bb[2] + 44, 580 + bb[3] + 30), 14, fill=(228, 52, 52)); d.text((62, 588), t, font=f2, fill=(255, 255, 255))
c.save(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'cover.jpg'), quality=93)
os.remove(tmp)
