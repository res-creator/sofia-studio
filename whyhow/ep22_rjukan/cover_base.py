# EP22 thumbnail bases (owner's Hong Kong look). Run from whyhow/: python3 ep22_rjukan/cover_base.py
import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from covers_v4 import crop, grade, overlay
os.makedirs('covers_v5_base', exist_ok=True)
overlay(grade(crop('ep22_rjukan/footage/cm_rjukan_from_gausta_winter.jpg', zoom=1.0, ax=0.5, ay=0.5), sat=1.25), 'left', None, 0.45).save('covers_v5_base/rjukan_shade.jpg', quality=95)
overlay(grade(crop('ep22_rjukan/footage/cm_square.jpg', zoom=1.05, ax=0.5, ay=0.6), sat=1.25), 'left', None, 0.45).save('covers_v5_base/rjukan_square.jpg', quality=95)
