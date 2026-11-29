"""SFX cue sheet for «ВСТРЕЧА» (c3_meeting, builder b2). Usage: sfx_c3_meeting.py <dur_s> <out.wav>
Synthesized, quiet (×0.4 via SFX_GAIN in sfx_c_common.write). Micro = underwater bed + soft pops; warm table = paper/glass;
race = crowd + steps; the stopwatch ticks into the flash."""
import sys, numpy as np
from sfx_c_common import *  # noqa
S = shots("c3_meeting"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
en = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][1]
F = lambda n, f: st(n) + f / 30.0
# card + egg
add(0.0, hit(1.0), 0.45); add(0.02, whoosh(0.6, 2500, 300, 0.2), 0.35)
add(0.3, bed(en("eggWaits") - 0.3, 220, 0.55), 1.0)
add(0.5, hum(en("eggWaits") - 0.5, 82) * 0.3, 0.5)
# calendar: paper, marker, bead
add(st("calendarOne"), bed(en("calendarOne") - st("calendarOne"), 900, 0.12), 1.0)
for k in range(10): add(F("calendarOne", 38 + k * 2.2), hp(crackle(0.08, 900), 3000), 0.35)
add(F("calendarOne", 62), pop(700, 0.12), 0.5)
# jar: beads clink in, pull-back, the heap
r = np.random.default_rng(3)
for k in range(46):
    t = F("jarHeap", 92 * (k / 46) ** 1.3); add(t, tick(3200 + r.uniform(-500, 900), 0.035), 0.22 + 0.2 * r.random(), pan=r.uniform(-.4, .4))
add(F("jarHeap", 58), pop(900), 0.35)
add(F("jarHeap", 98), whoosh(2.4, 200, 1400, 0.6), 0.5); add(F("jarHeap", 176), thump(55, 0.6), 0.5); add(F("jarHeap", 178), pop(500, 0.2), 0.35)
add(st("jarHeap"), hum(en("jarHeap") - st("jarHeap"), 110) * 0.25 + hum(en("jarHeap") - st("jarHeap"), 165) * 0.15, 0.6)
# micro: gathering → tape → shell
add(st("gathering"), bed(en("shellCloses") - st("gathering"), 240, 0.6), 1.0)
for k in range(18): add(F("gathering", 12 + k * 6 + r.uniform(0, 4)), pop(1100 + r.uniform(-300, 400), 0.07), 0.18, pan=r.uniform(-.6, .6))
add(F("gathering", 104), pop(950), 0.55); add(F("gathering", 106), tick(2400), 0.3)
add(F("tape", 0), whoosh(1.3, 300, 1800, 0.8), 0.45)
add(F("tape", 41), twang(1300, 0.5), 0.5); add(F("tape", 42), hit(1.2), 0.55)
add(F("shellCloses", 0), whoosh(2.2, 120, 900, 0.3), 0.45); add(F("shellCloses", 4), hum(1.6, 70) * np.linspace(1, 0, int(SR * 1.6)), 0.4)
for k in range(9): add(F("shellCloses", 42 + k * 4.4 + r.uniform(0, 3)), pop(420, 0.12), 0.3, pan=r.uniform(-.5, .5))
add(F("shellCloses", 16), pop(600, 0.15), 0.4)
# photo-finish, race steps
add(F("photoFinish", 0), tick(5000, 0.02), 0.6); add(F("photoFinish", 0.5), thump(120, 0.1), 0.4); add(F("photoFinish", 10), pop(800), 0.45)
add(st("steps"), bed(en("steps") - st("steps"), 1400, 0.25), 1.0)
for k in range(7): add(F("steps", 3 + k * 9), thump(95, 0.12), 0.4, pan=-0.2 + 0.1 * (k % 2))
add(F("steps", 2), pop(1000), 0.35); add(F("steps", 34), pop(380, 0.16), 0.4)
# subscribe: soft micro bed, bug, press
add(st("subscribe"), bed(en("subscribe") - st("subscribe"), 220, 0.45), 1.0)
add(F("subscribe", 6), pop(1000), 0.4); add(F("subscribe", 44), tick(1800, 0.04), 0.5); add(F("subscribe", 46), pop(1400, 0.08), 0.35)
# the stopwatch: ticks, «скорость» struck, silence → riser → flash
t0 = st("notSpeed")
add(t0, bed(en("notSpeed") - t0, 600, 0.12), 1.0)
for k in range(6): add(t0 + k * 1.0 + 0.01, tick(2600, 0.03), 0.55 + 0.1 * (k >= 4)); add(t0 + k * 1.0 + 0.5, tick(2100, 0.025), 0.3)
add(F("notSpeed", 76), whoosh(0.35, 800, 3000), 0.35)
add(en("notSpeed") - 1.6, riser(1.6), 0.4); add(en("notSpeed") - 0.05, hit(0.6), 0.3)
write(sys.argv[2])
