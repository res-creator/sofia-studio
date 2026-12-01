"""Editor pass (no_heirs, Dec 1 2026): soften legible Latin text in two 2.5D stills by blurring regions of ALL their depth layers
(public/img/nh/<name>_L0.jpg, _L1.png, _L2.png; the layers move together, so the blur tracks the parallax for free).
  python3 tools/nh/soften_nh.py        idempotent: a <name>.softened marker next to the layers stops a second pass.
  c3_phone (3.07): laptop key labels («ctrl», «cmd», «alt»).  c4_bills (4.06): receipt lines («… WANILIAD 1,29D»), calculator ON/OFF.
Regions are ellipses in layer pixels (cx, cy, rx, ry, blur radius); feathered edge so it reads as lens softness, alpha kept."""
import os
from PIL import Image, ImageDraw, ImageFilter
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'img', 'nh')
R = {'c3_phone': [(1800, 700, 230, 330, 9)],
     'c4_bills': [(820, 800, 230, 330, 10), (1640, 600, 200, 260, 6)]}
for name, regs in R.items():
    mk = os.path.join(D, name + '.softened')
    if os.path.exists(mk): print('skip', name); continue
    for k in range(3):
        p = os.path.join(D, f'{name}_L{k}.' + ('jpg' if k == 0 else 'png')); im = Image.open(p); mode = im.mode
        rgba = im.convert('RGBA'); a = rgba.getchannel('A'); out = rgba.convert('RGB')
        for cx, cy, rx, ry, b in regs:
            m = Image.new('L', im.size, 0); ImageDraw.Draw(m).ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=255)
            m = m.filter(ImageFilter.GaussianBlur(min(rx, ry) * 0.25))
            out = Image.composite(out.filter(ImageFilter.GaussianBlur(b)), out, m)
        if mode == 'RGB' or k == 0: out.save(p, quality=95)
        else: out.putalpha(a); out.save(p)
    open(mk, 'w').write('done\n'); print('softened', name)
