"""SFX cue sheet for ws ch.5 КАК ЖИВУТ ДРУГИЕ (soft synth; level vs voice set in tools/ws/mix_audio.py)."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("ws_c5"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
add(st("card"), hit(0.9), 0.18)
add(st("spainEarth"), whoosh(1.2, 800, 200, 0.3), 0.18)
add(st("spainEarth") + 128 / 30, pop(560, 0.12), 0.2); add(st("spainEarth") + 204 / 30, tick(1500, 0.03), 0.22)
add(st("madrid"), bed(7.4, 500, 0.6), 0.32)                                       # street air
add(st("madrid") + 92 / 30, pop(650, 0.12), 0.24); add(st("madrid") + 166 / 30, pop(600, 0.14), 0.26)
add(st("dinner"), bed(10.6, 600, 0.6), 0.3)                                       # restaurant murmur (filtered noise)
for k in range(6): add(st("dinner") + (60 + k * 2.5) / 30, tick(1500, 0.02), 0.14)  # 19:00 → 22:00
add(st("chinaEarth"), whoosh(1.3, 800, 200, 0.3), 0.18)
add(st("chinaEarth") + 70 / 30, pop(540, 0.12), 0.2); add(st("chinaEarth") + 138 / 30, tick(1500, 0.03), 0.22)
add(st("kashgar"), bed(6.1, 260, 0.6), 0.3)                                       # desert wind
add(st("kashgar") + 8 / 30, pop(640, 0.12), 0.25); add(st("kashgar") + 146 / 30, thump(90, 0.25), 0.22)
add(st("ourMap") + 4 / 30, thump(110, 0.2), 0.2)
add(st("calc"), bed(3.5, 700, 0.4), 0.2)
for k in range(6): add(st("calc") + 0.3 + k * 0.33, tick(1300, 0.02), 0.12)       # calculator keys
add(st("calc") + 1.5, riser(1.6), 0.12)
write(sys.argv[2])
