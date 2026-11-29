# Обложка «Почему почти невозможно стать папой?»: кадр фильма (глава 3, 207.0 с: одинокий Гоша подплывает к огромной
# янтарной яйцеклетке; собственная 3D-графика) + «1 ИЗ 300 000 000». python3 make_cover.py cover.jpg
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
import numpy as np, sys, subprocess, os, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'studio', 'out', 'episodes', 'becoming_dad', 'c3_meeting.mp4')
W, H = 1280, 720; F = '/usr/share/fonts/opentype/inter/'
tmp = os.path.join(tempfile.gettempdir(), 'bd_cover_frame.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(207.0 - 192.7667), '-i', SRC, '-frames:v', '1', tmp], check=True)
im = Image.open(tmp).convert('RGB')
c = im.crop((300, 180, 300 + 1400, 180 + 787)).resize((W, H), Image.LANCZOS)   # punch in; crops away the lab-HUD corners and ×200
c = ImageEnhance.Contrast(ImageEnhance.Color(c).enhance(1.25)).enhance(1.12)
c = ImageEnhance.Brightness(c).enhance(1.12)
a = np.asarray(c).astype(np.float32)
yy, xx = np.mgrid[0:H, 0:W]
dark = np.clip(1 - 0.6 * np.clip((760 - xx) / 760, 0, 1) ** 1.2, 0.35, 1)     # left side darker for the type
a *= dark[..., None]
c = Image.fromarray(a.clip(0, 255).astype(np.uint8))
# glow ring around the hero «Гоша» (head at source px 925,723)
d = ImageDraw.Draw(c)
hx, hy = 573, 498
glow = Image.new('L', (W, H), 0); ImageDraw.Draw(glow).ellipse((hx - 52, hy - 52, hx + 52, hy + 52), outline=255, width=8)
glow = glow.filter(ImageFilter.GaussianBlur(6))
c.paste(Image.new('RGB', (W, H), (215, 224, 18)), (0, 0), glow.point(lambda v: int(v * 0.9)))
d = ImageDraw.Draw(c)
d.ellipse((hx - 46, hy - 46, hx + 46, hy + 46), outline=(215, 224, 18), width=6)
def st(xy, t, f, col, sw=10): d.text(xy, t, font=f, fill=col, stroke_width=sw, stroke_fill=(0, 0, 0))
big = ImageFont.truetype(F + 'Inter-Black.otf', 170)
st((48, 24), '1 ИЗ', big, (215, 224, 18), 12)
num = ImageFont.truetype(F + 'Inter-Black.otf', 124)
st((48, 200), '300 000 000', num, (255, 255, 255), 11)
f2 = ImageFont.truetype(F + 'Inter-Black.otf', 46); t = 'ДОЙДЁТ ТОЛЬКО ОДИН'
bb = d.textbbox((0, 0), t, font=f2)
d.rounded_rectangle((52, 362, 52 + bb[2] + 44, 362 + bb[3] + 30), 12, fill=(228, 32, 32)); d.text((74, 370), t, font=f2, fill=(255, 255, 255))
f3 = ImageFont.truetype(F + 'Inter-Black.otf', 40); lx, ly = hx + 70, hy + 34
d.line((hx + 34, hy + 34, lx, ly + 24), fill=(255, 255, 255), width=3)
tb = d.textbbox((0, 0), 'ГОША', font=f3); d.rectangle((lx, ly, lx + tb[2] + 28, ly + tb[3] + 18), fill=(255, 255, 255))
d.text((lx + 14, ly + 6), 'ГОША', font=f3, fill=(0, 0, 0))
c.save(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'cover.jpg'), quality=93)
os.remove(tmp)
