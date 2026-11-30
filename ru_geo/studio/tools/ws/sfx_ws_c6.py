"""SFX cue sheet for ws ch.6 НАШ РАСЧЁТ (calm data chapter: soft pops and ticks only; level vs voice in tools/ws/mix_audio.py)."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("ws_c6"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
add(st("card"), hit(0.9), 0.18)
for k in range(14): add(st("citiesPop") + (8 + k * 8) / 30, tick(1200 + 60 * k, 0.02), 0.08)    # dots popping in
add(st("citiesPop") + 60 / 30, pop(620, 0.12), 0.22); add(st("citiesPop") + 188 / 30, pop(560, 0.14), 0.24)
add(st("cityNight"), bed(5.9, 380, 0.6), 0.35)
add(st("polar"), bed(4.8, 240, 0.8), 0.45)                                        # cold wind
for a in [72, 182, 213, 242, 269]: add(st("latest") + a / 30, tick(1600, 0.03), 0.2)
add(st("derbent"), bed(3.4, 300, 0.5), 0.3); add(st("derbent") + 52 / 30, pop(650, 0.12), 0.24)
for k in range(4): add(st("fourOfTen") + (64 + k * 5) / 30, tick(1100, 0.03), 0.16)
add(st("fourOfTen") + 106 / 30, pop(600, 0.12), 0.22)
add(st("plusEarth") + 30 / 30, thump(100, 0.25), 0.22)
for k in range(5): add(st("nineOfTen") + (12 + k * 5) / 30, tick(1100, 0.03), 0.16)
add(st("nineOfTen") + 24 / 30, pop(560, 0.14), 0.22)
add(st("sunsetCity"), bed(1.75, 350, 0.5), 0.3)
add(st("sunsetMap") + 133 / 30, whoosh(0.6, 500, 1200), 0.1)
add(st("evening33"), bed(4.2, 450, 0.5), 0.3); add(st("evening33") + 12 / 30, pop(600, 0.14), 0.24)
add(st("lightMoves") + 74 / 30, whoosh(1.0, 400, 900), 0.1)
add(st("lightMoves") + 5.0, riser(0.55), 0.1)
write(sys.argv[2])
