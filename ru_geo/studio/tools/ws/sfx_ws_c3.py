"""SFX cue sheet for ws chapter 3 «ЧАСЫ ВНУТРИ» (soft; level vs voice enforced by tools/ws/mix_audio.py).
Room tone and ticking for the inner clock, a muffled alarm, cabin hum for the night flight, soft pops for the bars."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("ws_c3"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
en = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][1]
add(0.0, bed(1.0, 300, 0.4), 0.5)
add(st("morningLight"), bed(2.4, 500, 0.4), 0.35)
for k in range(13): add(st("headClock") + 0.1 + k * 0.5, tick(1600 if k % 2 else 1450, 0.03), 0.2)
add(st("headClock") + 82 / 30, whoosh(0.8, 300, 900), 0.1, pan=-0.5); add(st("headClock") + 146 / 30, whoosh(0.8, 300, 900), 0.1, pan=0.5)
add(st("darkMorning"), bed(1.95, 320, 0.6), 0.55)
add(st("laterClock"), bed(4.8, 420, 0.4), 0.35)
for k in range(7): add(st("alarm") + 46 / 30 + k * 0.14, tick(2200, 0.05), 0.25)                                           # alarm rings (soft)
add(st("deepNight"), bed(4.1, 260, 0.6), 0.55)
add(st("jetlag"), hum(3.1, 110), 0.35); add(st("jetlag") + 34 / 30, thump(70, 0.35), 0.28)
add(st("monday"), hum(4.0, 110), 0.3)
add(st("gap") + 56 / 30, pop(600, 0.14), 0.22)
add(st("komi"), bed(5.2, 380, 0.6), 0.5)
add(st("bars") + 40 / 30, whoosh(0.8, 200, 700), 0.1); add(st("bars") + 96 / 30, whoosh(1.0, 200, 800), 0.12); add(st("bars") + 140 / 30, pop(620, 0.14), 0.22)
add(st("students"), bed(2.6, 500, 0.4), 0.35)
add(st("darkLaw"), bed(4.0, 320, 0.6), 0.5); add(st("darkLaw") + 40 / 30, thump(80, 0.3), 0.2)
add(st("earthUsa"), whoosh(1.6, 500, 150, 0.3), 0.15)
add(en("earthUsa") - 1.8, riser(2.0), 0.18); add(en("earthUsa") - 0.06, hit(1.0), 0.22)
write(sys.argv[2])
