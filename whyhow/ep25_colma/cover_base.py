# EP25 thumbnail bases (owner's Hong Kong look). Run from whyhow/: python3 ep25_colma/cover_base.py
import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from covers_v4 import crop, grade, overlay
os.makedirs('covers_v5_base', exist_ok=True)
overlay(grade(crop('ep25_colma/footage/cm_colma_cemetery_city_aerial.jpg', zoom=1.0, ax=0.5, ay=0.5), sat=1.35), 'left', None, 0.45).save('covers_v5_base/colma_aerial.jpg', quality=95)
overlay(grade(crop('ep25_colma/footage/cm_town_of_colma_3.jpg', zoom=1.0, ax=0.6, ay=0.5), sat=1.2), 'left', None, 0.45).save('covers_v5_base/colma_hall.jpg', quality=95)
