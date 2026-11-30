"""SFX cue sheet for hg chapter 6 «КАК У ДРУГИХ» (synth, soft, low-passed). Usage: sfx_hg_c6.py <dur_s> <out.wav>"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfx_c_common import *  # noqa
F0 = 14186 / 30
S = shots("hg_c6"); st = lambda n: [v[0] for v in S.values() if v[2] == n][0]
ft = lambda s: s - F0
add(0.0, hit(0.9), 0.35)
add(st("seoulRiver"), bed(2.8, 300, 0.6), 0.7); add(st("seoulRiver") + 0.05, pop(900), 0.3)
add(st("seoulBus"), bed(2.6, 700, 0.5), 0.7); add(ft(476.8), pop(1100), 0.35)
add(st("seoulTag"), bed(3.8, 600, 0.5), 0.7); add(ft(480.4), whoosh(0.4, 300, 900), 0.25)
for k in range(12): add(ft(485.5) + k * 0.11, tick(1800, 0.02), 0.2)
add(ft(487.6), whoosh(0.5, 250, 1000), 0.22)
for k in range(6): add(ft(489.6) + k * 0.067, pop(700 + 60 * k, 0.06), 0.25)
add(st("tokyoCross"), bed(5.0, 900, 0.5), 0.7); add(ft(496.4), pop(900), 0.35)
add(st("tokyoTower"), bed(4.9, 500, 0.4), 0.6); add(ft(498.9), pop(1100), 0.35)
m = st("minato")
for k in range(24): add(m + k * 0.075, tick(1400 + 200 * (k % 2), 0.025), 0.2)
add(ft(505.0), pop(700, 0.12), 0.4)
add(st("moscow"), bed(5.0, 400, 0.5), 0.7); add(ft(510.3), pop(1000), 0.35)
add(st("ward"), hum(4.9, 110) * 0.15, 0.4); add(ft(512.1), pop(420, 0.14), 0.4); add(ft(514.2), pop(1100), 0.35)
c = st("cases"); add(c, hum(5.4, 82) * 0.2, 0.4)
for k in range(10): add(c + 0.2 + k * 0.45, thump(140, 0.12), 0.2)
add(ft(517.1), pop(1100), 0.3); add(ft(518.4), pop(1100), 0.3); add(ft(521.2), pop(700, 0.12), 0.4)
add(st("help"), bed(7.1, 700, 0.4), 0.6)
for s in (524.8, 527.9, 528.6): add(ft(s), pop(1000), 0.3)
add(ft(531.9), thump(75, 0.4), 0.9)
add(st("office"), bed(4.0, 600, 0.4), 0.7); add(ft(535.4), pop(1500, 0.07), 0.45)
add(ft(538.4), whoosh(0.8, 250, 900), 0.22); add(ft(540.6), riser(1.7), 0.3)
write(sys.argv[2])
