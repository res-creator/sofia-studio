"""SFX for nh_c8 «ФИНАЛ» (Builder B). Usage: sfx_nh_c8.py <dur_s> <out.wav>. The music pause gets only a distant evening-city bed; the keys
jingle faintly on «Ключи»; no flash hit at the very end (the film ends on the music)."""
import sys
from sfx_nh_b_common import *  # noqa
S = shots("nh_c8"); s = lambda n: st_of(S, n); d = lambda n: dur_of(S, n)
add(s("windows"), bed(d("windows") + 0.5, 240, 0.5), 0.28)
k = s("keys"); add(k, bed(d("keys"), 450, 0.4), 0.22); add(k + 70 / 30, jingle(0.5), 0.06)
for fr, f0 in [(70, 800), (116, 650), (143, 560), (158, 480)]: add(k + fr / 30, chip(f0), 0.09)
t = s("three"); add(t + 138 / 30, chip(700), 0.06); add(t + 175 / 30, chip(600), 0.07); add(t + 256 / 30, chip(520), 0.07); add(t + 262 / 30, thump(90, 0.25), 0.08)
add(s("nobody"), bed(d("nobody"), 240, 0.5), 0.3)
add(s("address") + 96 / 30, paper(0.3), 0.06)
add(s("decide"), bed(d("decide"), 400, 0.3), 0.2)
for fr in [56, 91, 149]: add(s("list") + fr / 30, tick(1300, 0.03), 0.08)
add(s("phone"), bed(d("phone"), 400, 0.3), 0.2)
for i in range(3): add(s("phone") + (54 + 14 * i) / 30, pop(880, 0.12), 0.05)
add(s("whom"), bed(d("whom"), 380, 0.4), 0.2); add(s("question"), bed(d("question"), 240, 0.6), 0.3)
for fr in [2, 24, 45, 68]: add(s("question") + fr / 30, chip(640), 0.06)
write(sys.argv[2])
