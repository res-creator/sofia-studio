# Обложка «Наёмный внук»: кадр фильма (холодный старт, 2.8 с: руки девушки без лица + наше приложение «Заказ № 0731»,
# статус «Исполнитель найден», штамп «ОПЛАЧЕНО»; собственная графика) + «ВНУЧКА НАПРОКАТ» / «188 ¥ ЗА 2 ЧАСА».
#   python3 make_cover.py [cover.jpg]
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
import numpy as np, sys, subprocess, os, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'studio', 'out', 'episodes', 'hired_grandchild', 'hg_c0.mp4')
W, H = 1280, 720; F = '/usr/share/fonts/opentype/inter/'
tmp = os.path.join(tempfile.gettempdir(), 'hg_cover_frame.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '2.9', '-i', SRC, '-frames:v', '1', tmp], check=True)
im = Image.open(tmp).convert('RGB')
c = im.crop((380, 0, 1920, 866)).resize((W, H), Image.LANCZOS)          # card on the right, hands in the middle
c = ImageEnhance.Contrast(ImageEnhance.Color(c).enhance(1.1)).enhance(1.08)
a = np.asarray(c).astype(np.float32); yy, xx = np.mgrid[0:H, 0:W]
a *= np.clip(1 - 0.72 * np.clip((820 - xx) / 820, 0, 1) ** 0.9, 0.25, 1)[..., None]   # dark left for the type
c = Image.fromarray(a.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(c)
def st(xy, t, f, col, sw=10): d.text(xy, t, font=f, fill=col, stroke_width=sw, stroke_fill=(0, 0, 0))
big = ImageFont.truetype(F + 'Inter-Black.otf', 108)
st((44, 50), 'ВНУЧКА', big, (255, 255, 255), 11)
st((44, 178), 'НАПРОКАТ', big, (215, 224, 18), 11)
f2 = ImageFont.truetype(F + 'Inter-Black.otf', 70); t = '188 ¥ ЗА 2 ЧАСА'
bb = d.textbbox((0, 0), t, font=f2)
d.rounded_rectangle((48, 380, 48 + bb[2] + 50, 380 + bb[3] + 36), 14, fill=(228, 32, 32)); d.text((73, 392), t, font=f2, fill=(255, 255, 255))
f3 = ImageFont.truetype(F + 'Inter-Black.otf', 40)
st((52, 520), 'К ВРАЧУ С ЧУЖОЙ', f3, (255, 255, 255), 6); st((52, 570), 'ВНУЧКОЙ. ЭТО НОРМА?', f3, (255, 255, 255), 6)
c.save(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'cover.jpg'), quality=93)
os.remove(tmp)
