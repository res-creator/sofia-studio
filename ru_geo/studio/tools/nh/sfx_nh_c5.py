"""SFX for nh_c5 «КОТ И МОГИЛА» (Builder B). Usage: sfx_nh_c5.py <dur_s> <out.wav>. Soft, sparse; temple shots get a quiet forest/air bed."""
import sys
from sfx_nh_b_common import *  # noqa
S = shots("nh_c5"); s = lambda n: st_of(S, n); d = lambda n: dur_of(S, n)
add(s("row") + 56 / 30, paper(0.3), 0.07); add(s("row") + 66 / 30, chip(560), 0.08); add(s("row") + 70 / 30, chip(480), 0.08)
add(s("catsleep"), bed(d("catsleep"), 400, 0.4), 0.22); add(s("catsleep") + 41 / 30, thump(90, 0.25), 0.10)
for i in range(7): add(s("seven") + (48 + 3 * i) / 30, chip(600 + 30 * i), 0.06)
add(s("seven") + 22 / 30, chip(820), 0.07)
add(s("reason"), bed(d("reason"), 380, 0.4), 0.2); add(s("stroke"), bed(d("stroke"), 380, 0.4), 0.2)
for fr in [56, 72, 88, 152]: add(s("will") + fr / 30, paper(0.3), 0.07)
for n in ["grave", "incense", "koyasan", "templea", "templeb", "monk", "flowers"]: add(s(n), bed(d(n), 300, 0.6), 0.3)
add(s("grave") + 96 / 30, chip(480), 0.08)
add(s("count") + 50 / 30, chip(900), 0.06)
for i in range(10): add(s("count") + (117 + 7 * i) / 30, tick(1500, 0.02), 0.04)
add(s("count") + 203 / 30, thump(90, 0.3), 0.10)
add(s("templeb") + 6 / 30, paper(0.35), 0.07)
add(s("morning"), bed(d("morning"), 260, 0.6), 0.3); add(s("notebook"), bed(d("notebook"), 400, 0.3), 0.2)
flash_hit(S, "notebook")
write(sys.argv[2])
