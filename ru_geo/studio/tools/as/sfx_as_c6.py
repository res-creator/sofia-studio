"""SFX cue sheet for as_c6 «РЕПЕТИТОР». Usage: sfx_as_c6.py <dur_s> <out.wav>."""
import sys
from sfx_b_common import *  # noqa
S = shots("as_c6"); st = lambda n: [v for v in S.values() if v[2] == n][0][0]
F0 = 13966 / 30; ft = lambda t: t - F0
add(st("library"), bed(1.6, 500, 0.4), 0.25)
add(st("harvard"), bed(6.4, 600, 0.4), 0.25); add(ft(468.4), whoosh(0.4, 300, 900, 0.5), 0.06)
for k, t in enumerate([0.07, 0.8, 1.53]): add(st("steps") + t, pop(800 + 120 * k, 0.08), 0.07)
add(ft(475.9), thump(90, 0.3), 0.12)
add(ft(479.0), fill(0.9, 400, 1100), 0.08); add(ft(485.5), chime(1320, 0.5), 0.05)
add(st("caveat"), bed(4.7, 500, 0.4), 0.25)
add(st("nigeria"), bed(6.9, 800, 0.4), 0.25)
for k in range(6): add(st("calendar") + 0.07 + k * 0.17, tick(1600 + 60 * k, 0.02), 0.05)
add(ft(503.3), fill(1.2, 500, 1300), 0.08)
for t in [506.5, 507.3, 508.7]: add(ft(t), pop(900, 0.08), 0.07)
add(st("report"), bed(3.0, 500, 0.4), 0.25); add(ft(511.5), thump(90, 0.3), 0.12)
add(ft(514.8), pop(1000, 0.08), 0.06); add(ft(515.6), chime(990, 0.5), 0.06); add(ft(516.6), whoosh(0.4, 300, 900, 0.5), 0.06)
add(st("calc"), bed(5.2, 600, 0.4), 0.25)
for k in range(9): add(st("calc") + 0.4 + k * 0.45, tick(2400, 0.015), 0.04)       # calculator keys
add(st("blank"), bed(4.6, 400, 0.4), 0.25)
add(st("blank") + 0.3, pop(800, 0.1), 0.08); add(st("blank") + 1.35, pop(1000, 0.1), 0.08)   # editor pass: our chat «реши за меня» → answer
end = S["6.13"][1]; add(end - 0.8, riser(1.6), 0.10); add(end - 0.03, hit(0.9), 0.20)
write(sys.argv[2])
