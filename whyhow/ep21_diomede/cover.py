# EP21 cover base (owner's Hong Kong look): run from whyhow/: python3 ep21_diomede/cover.py && node ep21_diomede/cover.js
import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from covers_v4 import crop, grade, overlay
from PIL import ImageOps
D = os.path.dirname(os.path.abspath(__file__))
for src, out, c, mir in [('footage/cm_little_diomede_drone_2018.jpg', 'cover_base_village.jpg', dict(zoom=1.0, ax=0.5, ay=0.5), True),
                         ('footage/cm_big_diomede_from_little.jpg', 'cover_base_window.jpg', dict(zoom=1.0, ax=0.5, ay=0.5), False)]:
    im = crop(os.path.join(D, src), **c)
    if mir: im = ImageOps.mirror(im)  # landscape only, no text/signs in frame
    overlay(grade(im, sat=1.2, teal=1), 'left', None, 0.45).save(os.path.join(D, out), quality=95)
