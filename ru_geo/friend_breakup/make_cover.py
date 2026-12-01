# Обложка «Что если вы видите чужую дружбу лучше, чем свою?» (fb copy of ru_geo/breath_tax/make_cover.py, Dec 1 2026): кадр фильма
# (5.09, первый кадр шота до надписей: трое друзей со спины на закате, лиц нет, принт на поясе за кадром) + «ДРУГ УЖЕ УХОДИТ?» и
# плашка «ТРЕТЬ ДРУЖБ ЗА ПОЛГОДА» (название главы 1: почти треть дружб первокурсников распалась с декабря по май, Xia et al. 2026).
# Без ИИ-картинок, логотипов и брендов.   python3 make_cover.py [cover.jpg]
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
import numpy as np, sys, subprocess, os, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'studio', 'out', 'episodes', 'friend_breakup', 'fb_c5.mp4')
FRAME, CROP = 1326, (0, 0, 1920, 1080)   # chapter-local frame (5.09 starts at 1325, its stamp appears at 1329) and 16:9 crop
W, H = 1280, 720; F = '/usr/share/fonts/opentype/inter/'
tmp = os.path.join(tempfile.gettempdir(), 'fb_cover_frame.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vf', f'select=eq(n\\,{FRAME})', '-frames:v', '1', tmp], check=True)
im = Image.open(tmp).convert('RGB')
c = im.crop(CROP).resize((W, H), Image.LANCZOS)
c = ImageEnhance.Contrast(ImageEnhance.Color(c).enhance(1.12)).enhance(1.1)
a = np.asarray(c).astype(np.float32); yy, xx = np.mgrid[0:H, 0:W]
a *= np.clip(0.42 + 0.58 * np.clip((yy - 40) / 330, 0, 1), 0.42, 1)[..., None]       # dark sky at the top for the type
a *= np.clip(1 - 0.35 * np.clip((yy - 560) / 160, 0, 1), 0, 1)[..., None]             # a little darker at the bottom for the tag
c = Image.fromarray(a.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(c)
def st(xy, t, f, col, sw=10): d.text(xy, t, font=f, fill=col, stroke_width=sw, stroke_fill=(0, 0, 0))
big = ImageFont.truetype(F + 'Inter-Black.otf', 124)
st((48, 26), 'ДРУГ УЖЕ', big, (255, 255, 255), 11)
st((48, 166), 'УХОДИТ?', big, (255, 196, 64), 11)
f2 = ImageFont.truetype(F + 'Inter-Black.otf', 60); t = 'ТРЕТЬ ДРУЖБ ЗА ПОЛГОДА'
bb = d.textbbox((0, 0), t, font=f2)
d.rounded_rectangle((48, 600, 48 + bb[2] + 44, 600 + bb[3] + 32), 14, fill=(228, 52, 52)); d.text((70, 609), t, font=f2, fill=(255, 255, 255))
c.save(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'cover.jpg'), quality=93)
os.remove(tmp)
