"""SFX cue sheet for the cold open (synthesized, quiet: ×0.4 via SFX_GAIN, low-passed). Usage: sfx_c0_cold_open.py <dur_s> <out.wav>
Race world: start pistol, crowd bed, HUD ticks; micro world: underwater bed, soft pops; data world: warm pad, no hits."""
import sys, numpy as np
from sfx_c_common import *  # noqa
S = shots("c0_cold_open"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
# race world
add(0.25, hit(0.5), 0.8); add(0.25, crackle(0.35, 900), 0.6)                            # start pistol
add(0.0, bed(15.0, 1400, 0.22), 1.0)                                     # crowd/street bed under the race shots
for k in range(7): add(0.15 + k * 0.33, thump(95, 0.12), 0.35, pan=-0.3 + 0.1 * (k % 2))   # footsteps
add(st("corralWord") + 0.05, whoosh(0.45, 300, 3000), 0.6)
for t in [4.38, 6.75]: add(t, pop(1100), 0.5); add(t + 0.06, tick(), 0.4)
add(st("finishAerial") + 0.47, pop(800), 0.4)
add(st("medal") + 0.05, whoosh(0.35, 400, 2400), 0.4); add(st("medal") + 0.4, clank(1.0), 0.55)
for t in [10.0, 10.96]: add(t, pop(420, 0.14), 0.6); add(t + 0.12, pop(330, 0.14), 0.5)
add(st("routeRuler") + 0.3, riser(2.6), 0.35)
for t in [12.6, 13.4, 14.4]: add(t, tick(3000), 0.6)
# race → micro
add(st("eyepiece") + 1.1, whoosh(1.4, 150, 1200, 0.5), 0.7)
add(st("eyepiece") + 1.6, bed(16.4, 220, 0.6), 1.0)                     # underwater bed through the micro shots
add(st("goshaRunner") + 0.1, pop(950), 0.55)
add(st("goshaMicro") + 0.1, thump(60, 0.5), 0.5); add(21.2, pop(1300), 0.4)
for t in [22.5, 23.05]: add(t, pop(420, 0.14), 0.55)
add(st("swarm300"), whoosh(1.2, 200, 2200, 0.4), 0.8); add(25.2, hit(1.4), 0.6)
add(27.3, whoosh(1.4, 2000, 200, 0.2), 0.4)
for t in [27.9, 28.0, 28.15, 28.3, 28.4, 28.55]: add(t, pop(1500, 0.06), 0.25)
add(st("goshaAmong"), whoosh(0.9, 300, 1500), 0.5); add(30.6, pop(950), 0.5)
# split-flap clatter
t0 = st("splitFlap")
for k in range(14): add(t0 + 0.03 + k * 0.045 + 0.01 * np.sin(k), tick(1800 + 300 * (k % 3), 0.02), 0.3 * (1 - k / 20), pan=0.4 * np.sin(k))   # editor r2: flips settle in 0.7 s
add(st("roadAhead") + 0.35, pop(900), 0.4); add(st("roadAhead") + 1.3, pop(1200), 0.5)
# warm data world: quiet pad only
add(st("third"), hum(6.9, 110) * 0.35 + hum(6.9, 165) * 0.2, 0.6)
add(st("title"), riser(2.0), 0.45); add(50.55, hit(1.0), 0.6)
write(sys.argv[2])
