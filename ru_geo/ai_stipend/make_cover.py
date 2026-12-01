# Обложка «Что если бы вместо стипендии вам платили нейросетью?» (as copy of ru_geo/friend_breakup/make_cover.py, Dec 1 2026):
# настоящий кадр фильма (0.02, счётчик токенов заполнен: «до 100 000 000 токенов нейросети») + «ДЕНЬГИ ИЛИ ТОКЕНЫ?» (вопрос финала)
# и плашка «КАЖДОМУ СТУДЕНТУ В НЕДЕЛЮ» (SUFE: до 100 млн токенов в неделю каждому студенту и преподавателю). Честно: не пишем
# «вместо денег дали нейросеть» (токены дали сверху стипендии). Без ИИ-картинок, логотипов и брендов.   python3 make_cover.py [cover.jpg]
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
import numpy as np, sys, subprocess, os, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'studio', 'out', 'episodes', 'ai_stipend', 'as_c0.mp4')
FRAME = 295                                   # chapter-local frame of 0.02: meter full, number + «токенов нейросети» on screen
W, H = 1280, 720; F = '/usr/share/fonts/opentype/inter/'
tmp = os.path.join(tempfile.gettempdir(), 'as_cover_frame.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vf', f'select=eq(n\\,{FRAME})', '-frames:v', '1', tmp], check=True)
im = Image.open(tmp).convert('RGB')
bg = im.crop((1100, 640, 1920, 1080)).resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(30))  # the film's own dark token-world background (an empty corner of the frame)
band = im.crop((110, 300, 1930, 610))                                                # «до 100 000 000 токенов нейросети» + the full meter
bw = 1240; band = band.resize((bw, round(band.height * bw / band.width)), Image.LANCZOS)
c = Image.new('RGB', (W, H)); c.paste(bg, (0, 0))
mask = Image.new('L', band.size, 0); ImageDraw.Draw(mask).rounded_rectangle((18, 18, band.width - 18, band.height - 18), 30, fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(14)); c.paste(band, (40, 318), mask)
d = ImageDraw.Draw(c)
def st(xy, t, f, col, sw=8): d.text(xy, t, font=f, fill=col, stroke_width=sw, stroke_fill=(0, 0, 0))
big = ImageFont.truetype(F + 'Inter-Black.otf', 132)
st((44, 18), 'ДЕНЬГИ', big, (255, 196, 64), 9)
st((44, 158), 'ИЛИ ТОКЕНЫ?', big, (63, 224, 208), 9)
f2 = ImageFont.truetype(F + 'Inter-Black.otf', 58); t = 'КАЖДОМУ СТУДЕНТУ В НЕДЕЛЮ'
bb = d.textbbox((0, 0), t, font=f2)
d.rounded_rectangle((44, 590, 44 + bb[2] + 44, 590 + bb[3] + 30), 14, fill=(228, 52, 52)); d.text((66, 598), t, font=f2, fill=(255, 255, 255))
c.save(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'cover.jpg'), quality=93)
os.remove(tmp)
