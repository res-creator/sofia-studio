"""SFX cue sheet for chapter 4 «Джидда: километр» (agent C). Usage: python3 tools/sfx_c4_jeddah.py <total_s> <out.wav>. Quiet (×0.4)."""
import sys, os
sys.argv += [] if len(sys.argv) > 1 else ['81.8']
from sfx_c_common import *
S = shots('c4_jeddah'); st = lambda k: S[k][0]; F = 1 / 30
add(0.0, hit(1.2), 0.45); add(3 * F, pop(700, 0.12), 0.25)
for k in range(10): add((7 + k * 1.8) * F, tick(2200, 0.03), 0.07)
# plates (Г11): open whoosh + rolling ticks
def plate(t, n=10):
    add(t, whoosh(0.3, 800, 3000, .3), 0.15)
    for k in range(n): add(t + (6 + k * 2.2) * F, tick(3000, 0.02), 0.07)
plate(st('4.02') + 5 * F); plate(st('4.11') + 10 * F); plate(st('4.15') + 5 * F); plate(st('4.17') + 3 * F); plate(st('4.23') + 8 * F)
# 4.04 bracket + typing, Taipei slides in and swings up (clunk)
add(st('4.04') + 6 * F, whoosh(0.3, 400, 2500, .3), 0.15)
for k in range(5): add(st('4.04') + (14 + k * 2.4) * F, tick(2800, 0.025), 0.1)
add(st('4.04') + 62 * F, whoosh(0.5, 200, 1200, .5), 0.25); add(st('4.04') + 96 * F, thump(80, 0.35), 0.4)
# 4.07 podium rises, silhouettes drop, «?», П1
for t0 in [0, 4, 8]: add(st('4.07') + t0 * F, thump(120, 0.2), 0.2)
for t0 in [22, 30]: add(st('4.07') + t0 * F, thump(70, 0.35), 0.35); add(st('4.07') + t0 * F, pop(700), 0.12)
add(S['4.07'][1] - 0.18, whoosh(0.4, 600, 5000, 0.5), 0.4)
# 4.08 map
add(st('4.08') + 2 * F, thump(85, 0.3), 0.35); add(st('4.08') + 12 * F, pop(1150), 0.18); add(st('4.08') + 34 * F, pop(1250), 0.18)
add(st('4.08') + 8 * F, whoosh(1.1, 800, 2500, .5), 0.12)
# 4.09 bracket typing, «?»
for k in range(10): add(st('4.09') + (12 + k * 2.4) * F, tick(2800, 0.025), 0.09)
add(st('4.09') + 40 * F, pop(800, 0.12), 0.25)
# 4.10 «1 КМ» in clouds
add(st('4.10'), bed(2.4, 500, 1.0), 0.14); add(st('4.10') + 6 * F, thump(60, 0.45), 0.4)
# 4.12 hard stop at 63
add(st('4.12') + 18 * F, clank(0.9), 0.4); add(st('4.12') + 22 * F, pop(1000), 0.15)
# 4.13 empty site wind, 4.14 site noise
add(st('4.13'), bed(3.4, 350, 1.0), 0.15); add(st('4.14'), bed(2.3, 1200, 1.0), 0.08)
# 4.16 floors ticking past 100
for k in range(20): add(st('4.16') + (6 + k * 3.4) * F, tick(2000 + 40 * k, 0.02), 0.07)
add(st('4.16') + 10 * F, pop(1000), 0.14)
# 4.19 plate jerk + slide, П1
add(st('4.19') + 2 * F, crackle(0.4, 120), 0.12); add(st('4.19') + 14 * F, whoosh(0.4, 400, 3000, .7), 0.3)
add(S['4.19'][1] - 0.18, whoosh(0.4, 600, 5000, 0.5), 0.4)
# 4.20 lift hum, 4.21 cab shoots up, «10 м/с»
add(st('4.20'), hum(2.7, 96), 0.08)
add(st('4.21') + 6 * F, riser(1.6), 0.25); add(st('4.21') + 30 * F, pop(800, 0.12), 0.2)
for k in range(6): add(st('4.21') + (30 + k * 2.7) * F, tick(2400, 0.03), 0.08)
for k in range(6): add(st('4.22') + (12 + k * 2.4) * F, tick(2800, 0.025), 0.1)
# 4.25 marker, pill
add(st('4.25') + 24 * F, whoosh(0.5, 2500, 4000, .5), 0.06); add(st('4.25') + 40 * F, pop(900), 0.18)
# 4.27 drilling rumble, 4.28 piles extend + plate + brackets
add(st('4.27'), bed(3.3, 200, 1.0), 0.18); add(st('4.28'), whoosh(1.2, 600, 150, .3), 0.2); plate(st('4.28') + 10 * F, 6)
for k in range(6): add(st('4.28') + (50 + k * 2.4) * F, tick(2800, 0.025), 0.09)
# 4.30, 4.31 checks / rope lights up
add(st('4.31') + 10 * F, pop(1300), 0.2); add(st('4.31') + 26 * F, whoosh(1.5, 200, 2500, .9), 0.18)
# 4.32 shaft hum; riser + hit into the flash
add(st('4.32'), hum(2.9, 70), 0.1)
end = S['4.32'][1]
add(end - 1.5, riser(1.45), 0.35); add(end - 1 * F, hit(0.6), 0.35)
write(sys.argv[2] if len(sys.argv) > 2 else 'out/c4_jeddah/sfx.wav')
