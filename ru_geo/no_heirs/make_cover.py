# Обложка «Наследников нет. Кому достанутся квартира и кот?» (nh copy of ru_geo/ai_stipend/make_cover.py, Dec 1 2026):
# настоящий кадр фильма (0.12, белый кот смотрит вверх, «Сложнее всего с котом»), сдвинут вправо; слева «НАСЛЕДНИКОВ НЕТ» и вопрос
# фильма «КОМУ ДОСТАНЕТСЯ КОТ?» + красная плашка «¥129 МЛРД УШЛО В КАЗНУ» (Япония, 2024 ф. г., данные Верховного суда; так и в фильме 0.07).
# Без ИИ-картинок, логотипов и брендов.   python3 make_cover.py [cover.jpg]
from PIL import Image, ImageDraw, ImageFont
import numpy as np, sys, subprocess, os, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'studio', 'out', 'episodes', 'no_heirs', 'nh_c0.mp4')
FRAME = 1610                                  # chapter-local frame of 0.12: the white cat, before its caption lands
W, H = 1280, 720; F = '/usr/share/fonts/opentype/inter/'; SHIFT = 300
tmp = os.path.join(tempfile.gettempdir(), 'nh_cover_frame.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vf', f'select=eq(n\\,{FRAME})', '-frames:v', '1', tmp], check=True)
im = Image.open(tmp).convert('RGB').resize((W, H), Image.LANCZOS)
c = Image.new('RGB', (W, H), (8, 7, 6)); c.paste(im, (SHIFT, 0))
a = np.asarray(c).astype(np.float32)                                   # fade the pasted frame's left edge into the dark
ramp = np.clip((np.arange(W) - SHIFT) / 160.0, 0, 1)[None, :, None]; a = a * ramp + np.array([8, 7, 6]) * (1 - ramp)
x = np.arange(W)[None, :, None]; a *= np.clip(0.45 + (x - 150) / 900, 0.45, 1.0)   # darker behind the text, cat stays bright
c = Image.fromarray(a.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(c)
def st(xy, t, f, col, sw=7): d.text(xy, t, font=f, fill=col, stroke_width=sw, stroke_fill=(0, 0, 0))
st((44, 40), 'НАСЛЕДНИКОВ НЕТ', ImageFont.truetype(F + 'Inter-Black.otf', 62), (255, 255, 255), 6)
big = ImageFont.truetype(F + 'Inter-Black.otf', 118)
for i, t in enumerate(['КОМУ', 'ДОСТАНЕТСЯ', 'КОТ?']):
    st((40, 132 + i * 128), t, big, (255, 190, 70), 9)
f2 = ImageFont.truetype(F + 'Inter-Black.otf', 50); t = '¥129 МЛРД УШЛО В КАЗНУ'
bb = d.textbbox((0, 0), t, font=f2)
d.rounded_rectangle((40, 560, 40 + bb[2] + 44, 560 + bb[3] + 30), 14, fill=(228, 52, 52)); d.text((62, 568), t, font=f2, fill=(255, 255, 255))
c.save(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'cover.jpg'), quality=93)
os.remove(tmp)
