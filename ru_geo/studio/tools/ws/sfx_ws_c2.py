"""SFX cue sheet for ws chapter 2 «ТРИ ЗИМЫ БЕЗ ПЕРЕВОДА» (soft; level vs voice enforced by tools/ws/mix_audio.py).
Paper tears and pads, clock ticks, night wind + snow steps for the pram walk, a soft whip into 2013."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("ws_c2"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
en = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][1]
add(0.0, bed(1.0, 300, 0.4), 0.5)
add(st("lastPage") + 128 / 30, crackle(0.5, 160), 0.25); add(st("lastPage") + 132 / 30, whoosh(0.5, 700, 1800), 0.1)   # page torn
for k in range(4): add(st("lastPage") + (150 + k * 4) / 30, tick(1500, 0.02), 0.16)
add(st("notBack"), tick(1200, 0.03), 0.2); add(st("notBack") + 1.0, tick(1200, 0.03), 0.2)
for k in range(5): add(st("argument") + 0.2 + k * 0.45, tick(2100, 0.03), 0.2)                                          # alarm clock
add(st("earth2012"), whoosh(1.4, 450, 160, 0.3), 0.15)
for a in [110, 166]: add(st("earth2012") + a / 30, pop(700, 0.12), 0.22)
add(st("arkhangelsk"), bed(en("arkhangelsk") - st("arkhangelsk"), 380, 0.6), 0.5); add(st("arkhangelsk") + 82 / 30, pop(650, 0.12), 0.22)
add(st("pram"), bed(en("nightKids") - st("pram"), 320, 0.6), 0.6)                                                          # night wind
for k in range(14): add(st("pram") + 0.2 + k * 0.48, thump(140, 0.08), 0.09, pan=0.15 * (-1) ** k)                          # snow steps
for i in range(8): add(st("pram") + (163 + i * 3) / 30, tick(2000 + 40 * i, 0.025), 0.12)                                   # lamps pulse
add(st("startLater"), bed(4.9, 420, 0.5), 0.45)
for k in range(8): add(st("manual") + 0.1 + k * 0.3, tick(1800, 0.02), 0.16)                                               # hands back
add(st("manual") + 64 / 30, thump(70, 0.35), 0.28)
add(st("poll"), bed(en("poll") - st("poll"), 300, 0.5), 0.4)
for j in range(9): add(st("poll") + (196 + j * 3) / 30, tick(1300 + 60 * j, 0.03), 0.14)                                   # windows on
add(st("poll") + 262 / 30, whoosh(0.4, 500, 1500), 0.12)                                                                    # whip to 2013
add(st("poll") + 296 / 30, pop(600, 0.14), 0.22)
add(st("page2014") + 6 / 30, whoosh(0.5, 1500, 500), 0.1); add(st("page2014") + 20 / 30, thump(110, 0.2), 0.25)
for k in range(4): add(st("page2014") + (128 + k * 5) / 30, tick(1400, 0.02), 0.16)
add(st("autumn"), bed(2.5, 600, 0.5), 0.4)
add(st("regions") + 34 / 30, pop(540, 0.12), 0.18)
add(st("brightEvening"), bed(3.3, 400, 0.5), 0.4)
add(st("novosib"), bed(5.1, 360, 0.5), 0.45)
add(st("window"), bed(en("window") - st("window"), 300, 0.5), 0.5)
add(en("window") - 1.8, riser(2.0), 0.18); add(en("window") - 0.06, hit(1.0), 0.22)
write(sys.argv[2])
