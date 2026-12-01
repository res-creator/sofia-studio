"""SFX cue sheet for as_c7 «ДЕНЬГИ ИЛИ НЕЙРОСЕТЬ» (finale). Usage: sfx_as_c7.py <dur_s> <out.wav>. No hit at the end (the film just ends)."""
import sys
from sfx_b_common import *  # noqa
S = shots("as_c7"); st = lambda n: [v for v in S.values() if v[2] == n][0][0]
F0 = 15887 / 30; ft = lambda t: t - F0
add(st("rules"), bed(5.8, 600, 0.4), 0.25); add(ft(533.2), whoosh(0.4, 300, 900, 0.5), 0.06)
add(ft(535.1), pop(500, 0.1), 0.07); add(ft(535.7), pop(450, 0.1), 0.07)             # strikes
add(st("honesty"), bed(3.9, 500, 0.4), 0.25)
for t in [541.1, 543.0, 544.4]: add(ft(t), thump(110, 0.25), 0.10)                   # three ✕
add(st("drafts"), bed(5.3, 700, 0.4), 0.25)
for k in range(14): add(ft(550.5) + k * 0.095, tick(1700 + 30 * k, 0.02), 0.04)        # × 100 rolls
add(ft(555.1), whoosh(0.4, 300, 900, 0.5), 0.07); add(ft(555.1) + 0.8, coin(2000, 0.25), 0.06)
add(ft(562.4), whoosh(0.35, 300, 900, 0.5), 0.06); add(ft(563.7), whoosh(0.4, 250, 800, 0.5), 0.06)
add(ft(568.3) + 0.3, crackle(3.0, 150), 0.08)                                           # token pan burns
add(st("monday"), bed(6.1, 250, 0.6), 0.35); add(ft(578.6), chime(1320, 0.7), 0.12)     # notification again
add(ft(582.7), crackle(1.8, 160), 0.09)
add(st("ask"), bed(6.8, 250, 0.6), 0.35); add(ft(589.5), pop(700, 0.1), 0.07); add(ft(590.4), pop(1000, 0.1), 0.07)
write(sys.argv[2])
