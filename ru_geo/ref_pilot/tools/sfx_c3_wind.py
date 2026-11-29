"""SFX cue sheet for chapter 3 «Ветер» (agent C). Usage: python3 tools/sfx_c3_wind.py <total_s> <out.wav>. Quiet (×0.4)."""
import sys, os
sys.argv += [] if len(sys.argv) > 1 else ['90.2']
from sfx_c_common import *
S = shots('c3_wind'); st = lambda k: S[k][0]; F = 1 / 30
# card: hit on the flash, number + icon pop, letters
add(0.0, hit(1.2), 0.45); add(3 * F, pop(700, 0.12), 0.25)
for k in range(5): add((7 + k * 2.2) * F, tick(2200, 0.03), 0.08)
# 3.01 / 3.02 wind beds
add(st('3.01'), bed(2.6, 650, 1.0), 0.16); add(st('3.02'), bed(1.7, 400, 1.0), 0.12)
# 3.03 shedding: a soft whoosh each half-period (13 f), alternating pan
for k in range(10): add(st('3.03') + (k * 13 - 6) * F, whoosh(0.35, 400, 1600, .4), 0.10, pan=(-0.4 if k % 2 else 0.4))
add(st('3.03'), bed(4.4, 300, 1.0), 0.10)
# 3.04 vortex hits in rhythm + creak
for k, t0 in enumerate([6, 20, 34, 48, 62, 76]): add(st('3.04') + t0 * F, thump(90, 0.25), 0.28, pan=(-0.5 if k % 2 == 0 else 0.5)); add(st('3.04') + t0 * F, tick(1700, 0.03), 0.1)
# 3.05 archive: low rumble
add(st('3.05'), bed(2.0, 160, 1.0), 0.2)
# 3.06 word drop, 3.07 pushes + П1
add(st('3.06') + 4 * F, thump(65, 0.4), 0.4)
for t0 in [4, 56]: add(st('3.07') + t0 * F, whoosh(0.3, 500, 2500, .3), 0.18)
add(S['3.07'][1] - 0.18, whoosh(0.4, 600, 5000, 0.5), 0.4)
# 3.09 «Y» glyph pop, 3.10 tiers light (ticks), 3.11 page slide + marker
add(st('3.09') + 12 * F, pop(800, 0.12), 0.25)
for k in range(8): add(st('3.10') + (4 + k * 5.5) * F, tick(2600 + 80 * k, 0.025), 0.1)
add(st('3.11'), whoosh(0.4, 300, 2000, .3), 0.15); add(st('3.11') + 20 * F, whoosh(0.5, 2500, 4000, .5), 0.06)
# 3.12 / 3.13 wind, pills
add(st('3.12'), bed(2.1, 500, 1.0), 0.1); add(st('3.13') + 6 * F, pop(1000), 0.15); add(st('3.13') + 14 * F, pop(1150), 0.15)
# 3.14–3.16 tunnel roar, shake rattle, П1
add(st('3.14'), bed(5.5, 700, 1.0), 0.16); add(st('3.16'), crackle(1.6, 90), 0.12); add(st('3.16') + 4 * F, pop(700), 0.15)
add(S['3.16'][1] - 0.18, whoosh(0.4, 600, 5000, 0.5), 0.4)
# 3.18 map pin, 3.20 callout typing
add(st('3.18'), whoosh(1.4, 200, 1200, .5), 0.15); add(st('3.18') + 14 * F, pop(1200), 0.18)
for k in range(5): add(st('3.20') + (29 + k * 2.4) * F, tick(2800, 0.025), 0.1)
# 3.21 tower creak + ball swing; 3.22 arcs, «до 40%» glyph pops
add(st('3.21'), hum(3.8, 70), 0.1); add(st('3.21') + 8 * F, pop(900), 0.14); add(st('3.21') + 24 * F, pop(1000), 0.14)
for k in range(6): add(st('3.22') + (44 + k * 2.7) * F, tick(2400, 0.03), 0.1)
add(st('3.22') + 4 * F, pop(1000), 0.12)
# 3.25–3.28 coffee, splash, sea
add(st('3.26'), whoosh(0.5, 2000, 400, .2), 0.15); add(st('3.27'), bed(3.4, 300, 1.0), 0.15)
# 3.29 check, 3.32 wall slide, 3.34 checks
add(st('3.29') + 26 * F, pop(1300), 0.2)
add(st('3.32') + 16 * F, whoosh(1.0, 200, 900, .6), 0.25); add(st('3.32') + 16 * F, hum(1.0, 60), 0.1)
add(st('3.34') + 14 * F, pop(1300), 0.2); add(st('3.34') + 24 * F, pop(1450), 0.2)
# 3.35 drone up, 3.36 hard stop, 3.37 scales clank (same cues as 0.12)
add(st('3.35'), whoosh(1.6, 300, 2500, .7), 0.2)
add(st('3.36') + 9 * F, clank(0.8), 0.45); add(st('3.36') + 9 * F, thump(55, 0.4), 0.45)
for j, t0 in enumerate([14, 38]): add(st('3.37') + t0 * F, thump(150, 0.2), 0.3)
add(st('3.37') + 62 * F, clank(1.0), 0.4); add(st('3.37') + 62 * F, thump(60, 0.45), 0.4)
# 3.38 wind high up; 3.39 towers pop, ghosts; riser + hit into the flash
add(st('3.38'), bed(1.6, 600, 1.0), 0.14)
for t0 in [4, 16, 30]: add(st('3.39') + t0 * F, thump(100, 0.25), 0.3)
end = S['3.39'][1]
add(end - 1.5, riser(1.45), 0.35); add(end - 1 * F, hit(0.6), 0.35)
write(sys.argv[2] if len(sys.argv) > 2 else 'out/c3_wind/sfx.wav')
