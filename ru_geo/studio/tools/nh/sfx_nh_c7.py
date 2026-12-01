"""SFX for nh_c7 «А КАК В РОССИИ» (Builder B). Usage: sfx_nh_c7.py <dur_s> <out.wav>. Winter street beds, paper ticks for the law list."""
import sys
from sfx_nh_b_common import *  # noqa
S = shots("nh_c7"); s = lambda n: st_of(S, n); d = lambda n: dur_of(S, n)
for n in ["blocks", "advice", "street"]: add(s(n), bed(d(n), 260, 0.7), 0.34)
add(s("advice") + 48 / 30, paper(0.35), 0.07)
for fr in [18, 62, 120]: add(s("escheat") + fr / 30, tick(1300, 0.03), 0.08)
add(s("escheat") + 194 / 30, thump(90, 0.25), 0.10)
add(s("fork") + 84 / 30, paper(0.4), 0.06); add(s("fork") + 174 / 30, chip(560), 0.07)
add(s("photos"), bed(d("photos"), 400, 0.3), 0.2); add(s("album"), bed(d("album"), 400, 0.3), 0.2)
add(s("ladder") + 5 / 30, chip(600), 0.06); add(s("ladder") + 104 / 30, chip(700), 0.07)
add(s("ladders") + 4 / 30, chip(500), 0.06); add(s("ladders") + 33 / 30, chip(760), 0.08)
add(s("ladders") + 157 / 30, breath(0.6), 0.08); add(s("ladders") + 190 / 30, paper(0.4), 0.07)
add(s("catwin"), bed(d("catwin"), 380, 0.4), 0.22); add(s("catwin") + 102 / 30, paper(0.35), 0.07)
flash_hit(S, "catwin")
write(sys.argv[2])
