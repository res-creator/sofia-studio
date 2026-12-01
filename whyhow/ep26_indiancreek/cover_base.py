# EP26 thumbnail bases (owner's Hong Kong look). Run from whyhow/: python3 ep26_indiancreek/cover_base.py
import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from covers_v4 import crop, grade, overlay
os.makedirs('covers_v5_base', exist_ok=True)
overlay(grade(crop('ep26_indiancreek/footage/us_cover.jpg', zoom=1.0, ax=0.5, ay=0.5), sat=1.45), 'left', None, 0.45).save('covers_v5_base/indiancreek.jpg', quality=95)
