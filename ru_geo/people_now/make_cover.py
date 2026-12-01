# Обложка «Мы остановили время. Где сейчас все 8 миллиардов людей?» (pn copy of ru_geo/no_diploma/make_cover.py, Dec 1 2026):
# настоящий кадр фильма (0.08, наша карта дня и ночи на 12:00 МСК, без подписей: слева спит Америка, справа день), сдвинут вправо;
# слева «СТОП-КАДР · СРЕДА 12:00», крупно вопрос фильма «ГДЕ СЕЙЧАС 8 МЛРД ЛЮДЕЙ?» + красная плашка «≈ 1 МЛРД СПИТ» (наш расчёт по ООН,
# так и в фильме 1.05 и 1.15). Без ИИ-картинок, логотипов и брендов. Карта: NASA Blue Marble / Black Marble.   python3 make_cover.py [cover.jpg]
from PIL import Image, ImageDraw, ImageFont
import numpy as np, sys, subprocess, os, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'studio', 'out', 'episodes', 'people_now', os.environ.get('COVER_SRC', 'people_now_1080p_yt.mp4'))  # c0 frames = film frames
FRAME = int(os.environ.get('COVER_FRAME', 1100))   # film frame in 0.08: the day/night map zoomed in, no labels yet
W, H = 1280, 720; F = '/usr/share/fonts/opentype/inter/'; SHIFT = 300
tmp = os.path.join(tempfile.gettempdir(), 'pn_cover_frame.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vf', f'select=eq(n\\,{FRAME})', '-frames:v', '1', tmp], check=True)
im = Image.open(tmp).convert('RGB').resize((W, H), Image.LANCZOS)
c = Image.new('RGB', (W, H), (4, 8, 20)); c.paste(im, (SHIFT, 0))
a = np.asarray(c).astype(np.float32)                                   # fade the pasted frame's left edge into the night blue
ramp = np.clip((np.arange(W) - SHIFT) / 200.0, 0, 1)[None, :, None]; a = a * ramp + np.array([4, 8, 20]) * (1 - ramp)
x = np.arange(W)[None, :, None]; a *= np.clip(0.5 + (x - 250) / 900, 0.5, 1.0)     # darker behind the text, the lit day side stays bright
c = Image.fromarray(a.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(c)
def st(xy, t, f, col, sw=7): d.text(xy, t, font=f, fill=col, stroke_width=sw, stroke_fill=(0, 0, 0))
st((44, 36), 'СТОП-КАДР · СРЕДА 12:00', ImageFont.truetype(F + 'Inter-Black.otf', 46), (150, 205, 255), 5)
big = ImageFont.truetype(F + 'Inter-Black.otf', 106)
for i, (t, col) in enumerate([('ГДЕ', (255, 255, 255)), ('СЕЙЧАС', (255, 255, 255)), ('8 МЛРД', (255, 214, 60)), ('ЛЮДЕЙ?', (255, 255, 255))]):
    st((40, 104 + i * 122), t, big, col, 9)
f2 = ImageFont.truetype(F + 'Inter-Black.otf', 52); t = '≈ 1 МЛРД СПИТ'
bb = d.textbbox((0, 0), t, font=f2)
d.rounded_rectangle((40, 610, 40 + bb[2] + 44, 610 + bb[3] + 30), 14, fill=(228, 52, 52)); d.text((62, 618), t, font=f2, fill=(255, 255, 255))
c.save(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'cover.jpg'), quality=93)
os.remove(tmp)
