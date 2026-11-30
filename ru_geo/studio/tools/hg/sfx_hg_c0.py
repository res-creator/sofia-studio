"""SFX cue sheet for hg cold open (synth, soft, low-passed via ../sfx_c_common). Usage: sfx_hg_c0.py <dur_s> <out.wav>
Owner rule: whooshes/scrapes quiet; the whole SFX bus sits ≥ 18 dB below the voice (checked in mix_hg.py)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import numpy as np
from sfx_c_common import *  # noqa
S = shots("hg_c0"); st = lambda n: [v[0] for v in S.values() if v[2] == n][0]
add(0.0, bed(12.3, 700, 0.35), 0.8)                                  # morning city air under the first real shots
add(1.67, pop(1200), 0.5); add(2.27, thump(85, 0.25), 0.7)            # status found · stamp ОПЛАЧЕНО
for k in range(3): add(4.97 + k, tick(1800, 0.03), 0.45)              # timer seconds
add(st("feetTimer") + 80 / 30, whoosh(0.5, 250, 1500), 0.45)
for k in range(6): add(st("hospitalAerial") + 0.2 + k * 0.08, tick(2200, 0.02), 0.3)   # 07:28 → 07:30 roll
add(st("hospitalAerial") + 34 / 30, pop(900), 0.45); add(st("eldersPark") + 2 / 30, pop(1000), 0.45)
add(st("idCards") + 0.02, whoosh(0.35, 200, 900), 0.35); add(st("idCards") + 18 / 30, thump(80, 0.3), 0.8)
add(st("idCards") + 78 / 30, pop(700, 0.12), 0.5)
add(st("shanghaiWord"), bed(3.6, 900, 0.4), 0.7); add(st("shanghaiWord") + 56 / 30, whoosh(0.6, 200, 1400), 0.45)
d = st("standardDoc"); add(d, hum(8.4, 82) * 0.25, 0.5)               # room tone under the desk
add(d + 0.7, whoosh(0.45, 300, 900), 0.3); add(d + 34 / 30, thump(70, 0.4), 1.0); add(d + 34 / 30 + 0.01, tick(1200, 0.04), 0.4)
add(d + 160 / 30, pop(1100), 0.45); add(d + 200 / 30, pop(420, 0.14), 0.5)
add(st("hallTop"), bed(2.9, 800, 0.4), 0.7); add(st("hallTop") + 30 / 30, pop(950), 0.4)
g = st("glyphs")
for k in range(3): add(g + k * 0.2, thump(110 - 10 * k, 0.18), 0.5)
add(g + 62 / 30, pop(650, 0.12), 0.55)
add(st("office"), bed(3.8, 600, 0.4), 0.7); add(st("office") + 4 / 30, pop(1500, 0.07), 0.45)
t = st("talon")
for k in range(18): add(t + k * 0.08, tick(1400 + 200 * (k % 2), 0.025), 0.22)   # thermal printer
add(t + 1.0, pop(600, 0.12), 0.4)
r = st("roles"); add(r + 68 / 30, whoosh(0.4, 250, 1100), 0.35); add(r + 118 / 30, whoosh(0.4, 250, 1100), 0.35)
add(st("nightTrain"), bed(3.2, 250, 0.7), 0.8); add(st("nightTrain") + 10 / 30, whoosh(0.4, 200, 900), 0.3)
add(st("unTeaser") + 80 / 30, pop(800), 0.4)
w = st("wheelchair")
for k in range(8): add(w + 44 / 30 + 0.2 + k * 0.07, tick(2200, 0.02), 0.25)
add(st("title"), riser(2.1), 0.35); add(65.92, hit(0.9), 0.5)
write(sys.argv[2])
