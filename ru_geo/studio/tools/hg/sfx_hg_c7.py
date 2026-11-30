"""SFX cue sheet for hg chapter 7 «ЧЕРЕЗ ТРИДЦАТЬ ЛЕТ» (synth, soft, low-passed). Usage: sfx_hg_c7.py <dur_s> <out.wav>"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfx_c_common import *  # noqa
F0 = 16269 / 30
S = shots("hg_c7"); st = lambda n: [v[0] for v in S.values() if v[2] == n][0]
ft = lambda s: s - F0
add(0.0, hit(0.9), 0.35)
r = st("role"); add(r, hum(4.4, 82) * 0.2, 0.4)
for k in range(8): add(ft(545.3) + 0.2 + k * 0.07, tick(2200, 0.02), 0.25)
add(st("hands"), bed(1.8, 300, 0.5), 0.6)
add(st("stroll"), bed(2.5, 500, 0.5), 0.6); add(st("crowd"), bed(3.6, 900, 0.5), 0.7); add(ft(553.2), pop(900), 0.35)
add(st("taichi"), bed(4.1, 600, 0.4), 0.6); add(ft(556.3), pop(800), 0.35)
c = st("china"); add(c, hum(7.4, 96) * 0.12, 0.4); add(ft(561.5), pop(900), 0.35)
for k in range(8): add(ft(563.2) + 0.2 + k * 0.07, tick(2200, 0.02), 0.22)
for k in range(3): add(ft(563.2) + (8 + k * 7) / 30, whoosh(0.5, 300, 1200), 0.16)
add(ft(563.2) + 1.0, clank(0.7), 0.12); add(ft(566.0), pop(1100), 0.4)
add(ft(568.3), riser(0.6), 0.2); add(ft(568.75), pop(700, 0.14), 0.5)
add(st("russia"), hum(4.6, 96) * 0.12, 0.4); add(ft(571.8), whoosh(0.5, 300, 1200), 0.16); add(ft(572.7), pop(1100), 0.35)
add(st("measure"), bed(2.6, 500, 0.4), 0.6); add(ft(574.9), pop(1000), 0.3); add(ft(575.8), pop(1000), 0.3)
add(st("notAll"), bed(2.2, 600, 0.4), 0.6); add(ft(577.0), pop(1100), 0.35)
for s in (580.5, 582.2, 583.3): add(ft(s) + 8 / 30, thump(90, 0.25), 0.6)
add(st("honest"), bed(6.3, 300, 0.5), 0.6); add(ft(586.8), pop(700, 0.12), 0.35)
add(st("notBad"), bed(4.8, 600, 0.4), 0.6); add(ft(591.3), pop(1000), 0.3)
for n in ("far", "work", "few"): add(st(n), thump(100, 0.2), 0.45)
add(st("zhao"), bed(1.6, 300, 0.4), 0.5); add(st("bus"), bed(3.6, 250, 0.6), 0.6); add(st("ticket"), bed(2.4, 300, 0.4), 0.5); add(ft(605.2), pop(1300, 0.07), 0.35)
for s in (608.3, 611.5, 612.3, 613.0, 614.2): add(ft(s), pop(900, 0.1), 0.3)
write(sys.argv[2])
