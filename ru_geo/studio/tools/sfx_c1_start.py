"""SFX cue sheet for chapter 1 «СТАРТ» (synthesized, ×0.4 via SFX_GAIN, low-passed). Usage: sfx_c1_start.py <dur_s> <out.wav>
Race world: crowd bed, footsteps, HUD pops/ticks, board flip, paint swish; data world: paper/pencil ticks; road: wind + can drop;
micro world: underwater bed, soft pops, whooshes on camera moves. Times are chapter-local seconds (shot starts from timeline.ts)."""
import sys, numpy as np
from sfx_c_common import *  # noqa
S = shots("c1_start"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
en = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][1]
F0 = 1519 / 30
ft = lambda t: t - F0  # film s -> chapter s
# card
add(0.0, hit(1.0), 0.5); add(0.05, whoosh(0.5, 2500, 300, 0.2), 0.4)
# race bed across race shots 1.02-1.06, 1.08
add(st("corralBoard"), bed(en("oneIn20") - st("corralBoard"), 1400, 0.22), 1.0)
add(st("whyMany"), bed(en("whyMany") - st("whyMany"), 1400, 0.2), 1.0)
for k in range(12): add(st("corralBoard") + 0.2 + k * 0.36, thump(95, 0.12), 0.25, pan=-0.3 + 0.2 * (k % 2))
for k in range(6): add(ft(53.4) + k * 0.03, tick(1800 + 200 * k, 0.02), 0.5)     # board flip
add(ft(54.3), pop(1100), 0.45); add(ft(56.15), whoosh(0.4, 400, 2600), 0.4); add(ft(56.4), pop(1300), 0.4)
add(ft(57.85), whoosh(0.6, 200, 1800, 0.6), 0.5)                                   # paint stretch
add(ft(59.35), pop(900), 0.4); add(ft(60.65), pop(1150), 0.4)
for k in range(22): add(ft(62.6) + k * 0.06, tick(2400 + 300 * (k % 4), 0.018), 0.25 * (1 - k / 30))   # bibs rolling
for k in range(18): add(ft(65.4) + k * 0.05, tick(2200 + 300 * (k % 3), 0.018), 0.3 * (1 - k / 24))
add(ft(68.3), whoosh(0.8, 300, 1500, 0.5), 0.45); add(ft(69.5), thump(70, 0.4), 0.5)   # line + 39
add(ft(72.5), pop(900), 0.35)
for k in range(20): add(ft(75.5) + k * 0.093, tick(2800, 0.02), 0.35)              # counting 20
add(ft(77.5), pop(1300), 0.5); add(ft(77.9), whoosh(0.5, 1500, 300, 0.3), 0.35)
add(st("craneGraph"), whoosh(2.2, 150, 900, 0.5), 0.45)
for k in range(40): add(ft(83.8) + k * 0.025, tick(3200, 0.012), 0.18)              # dots on paper
add(ft(87.0), whoosh(0.4, 400, 2000), 0.35); add(ft(88.9), pop(800), 0.45); add(ft(90.25), whoosh(0.5, 1600, 300, 0.3), 0.3)
add(st("roadSpare"), bed(en("roadSpare") - st("roadSpare"), 600, 0.25), 1.0)        # wind on the road
for k in range(3): add(ft(94.4) + k * 0.13, pop(1000 + 150 * k), 0.35)
add(ft(95.6) + 0.33, clank(0.7), 0.55); add(ft(95.6) + 0.33, thump(80, 0.3), 0.6)   # jerrycan lands
add(st("gauge"), hum(en("gauge") - st("gauge"), 70), 0.25)
for k in range(10): add(ft(97.0) + k * 0.12, tick(1500, 0.02), 0.35)
add(ft(98.0), pop(700, 0.14), 0.45)
add(st("debate"), bed(en("debate") - st("debate"), 500, 0.25), 1.0); add(ft(99.8), pop(1000), 0.35); add(ft(100.1), pop(1250), 0.35)
# micro
add(st("teardown"), bed(en("noAsk") - st("teardown"), 220, 0.6), 1.0)
add(st("teardown"), whoosh(1.2, 200, 1000, 0.5), 0.45)
add(ft(105.5), whoosh(0.35, 600, 2500), 0.4); add(ft(105.6), pop(700), 0.5); add(ft(106.6), pop(950), 0.45)
add(st("tail"), whoosh(0.4, 2500, 500), 0.35); add(st("tail") + 0.3, thump(60, 0.3), 0.4)
add(ft(109.4), riser(1.0), 0.25); add(ft(110.45), pop(1200), 0.45)
add(ft(114.5), pop(950), 0.5); add(ft(116.5), pop(600, 0.14), 0.4)
# back to race, then flash
add(st("easyPart") - 0.1, whoosh(0.4, 3000, 600, 0.2), 0.45)
add(st("easyPart"), bed(en("easyPart") - st("easyPart"), 1400, 0.22), 1.0)
for k in range(3): add(st("easyPart") + 0.4 + k * 0.2, pop(900 + 200 * k), 0.35)
add(en("easyPart") - 1.6, riser(1.5), 0.4)
write(sys.argv[2])
