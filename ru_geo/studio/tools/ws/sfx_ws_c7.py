"""SFX cue sheet for ws ch.7 СВЕТЛОЕ УТРО ИЛИ СВЕТЛЫЙ ВЕЧЕР (finale: quiet; level vs voice in tools/ws/mix_audio.py). No flash at the end."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("ws_c7"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
add(st("card"), hit(0.9), 0.18)
add(st("varyaDark"), bed(4.2, 380, 0.35), 0.8)                                    # night wind
for k in range(10): add(st("varyaDark") + 0.1 + k * 0.42, thump(140, 0.08), 0.10, pan=0.15 * (-1) ** k)   # snow footsteps
add(st("rinkDay"), bed(3.4, 900, 0.6), 0.3)                                       # rink skate hiss
add(st("windowNight"), bed(5.5, 300, 0.6), 0.35)
for k in range(3): add(st("windowNight") + (78 + k * 4) / 30, tick(1500, 0.02), 0.14)
add(st("rinkEvening"), bed(2.5, 900, 0.6), 0.3)
add(st("shortDay"), bed(2.3, 260, 0.7), 0.35)
add(st("dayBar6") + 80 / 30, pop(600, 0.12), 0.22)
add(st("giveWho") + 100 / 30, whoosh(0.8, 400, 900), 0.1); add(st("giveWho") + 156 / 30, whoosh(0.9, 400, 900), 0.1)
add(st("darkStreet"), bed(2.7, 400, 0.6), 0.35)
add(st("map30") + 44 / 30, thump(100, 0.25), 0.2); add(st("map30") + 212 / 30, pop(560, 0.16), 0.26)
add(st("nowMillion") + 60 / 30, whoosh(0.6, 400, 900), 0.08)
add(st("commute"), bed(6.1, 500, 0.7), 0.4)
add(st("fogSun"), bed(4.5, 260, 0.4), 0.25)
add(st("varyaOut"), bed(4.3, 300, 0.3), 0.6)
for k in range(10): add(st("varyaOut") + 0.1 + k * 0.42, thump(140, 0.08), 0.09, pan=0.15 * (-1) ** k)
add(st("question"), whoosh(0.5, 400, 1400), 0.1)
write(sys.argv[2])
