"""SFX for nh_c6 «ЯПОНСКИЙ ОТВЕТ» (Builder B). Usage: sfx_nh_c6.py <dur_s> <out.wav>."""
import sys
from sfx_nh_b_common import *  # noqa
S = shots("nh_c6"); s = lambda n: st_of(S, n); d = lambda n: dur_of(S, n)
for fr in [83, 166]: add(s("shukatsu") + fr / 30, paper(0.35), 0.08)
add(s("shukatsu") + 260 / 30, chip(700), 0.07)
add(s("catarm"), bed(d("catarm"), 400, 0.4), 0.2); add(s("catarm") + 36 / 30, paper(0.25), 0.06)
add(s("letter"), bed(d("letter"), 500, 0.3), 0.2)
add(s("archive"), bed(d("archive"), 300, 0.4), 0.22); add(s("archive") + 4 / 30, paper(0.6), 0.08); add(s("archive") + 81 / 30, chip(620), 0.07)
for i in range(10): add(s("count") + (53 + 10 * i) / 30, tick(1500, 0.02), 0.04)
add(s("yokosuka") + 12 / 30, chip(820), 0.07); add(s("yokosuka") + 111 / 30, chip(640), 0.07); add(s("yokosuka") + 148 / 30, chip(560), 0.07)
add(s("yokohama"), bed(d("yokohama"), 260, 0.6), 0.32)
add(s("choice") - 0.0, chip(700), 0.07); add(s("choice") + 65 / 30, chip(600), 0.07)
add(s("diet"), bed(d("diet"), 260, 0.5), 0.28); add(s("diet") + 49 / 30, chip(820), 0.06)
add(s("hands"), bed(d("hands"), 380, 0.4), 0.2)
for fr in [37, 80, 151, 190]: add(s("help") + fr / 30, tick(1300, 0.03), 0.08)
add(s("by2028"), bed(d("by2028"), 240, 0.6), 0.32); add(s("by2028") + 141 / 30, thump(90, 0.3), 0.10)
flash_hit(S, "by2028")
write(sys.argv[2])
