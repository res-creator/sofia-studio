"""SFX cue sheet for the ws cold open (synthesized, soft, low-passed; level vs voice set in tools/ws/mix_audio.py).
Usage: sfx_ws_c0.py <dur_s> <out.wav>. Night world: cold wind bed, soft lamp ticks, a car passing; data world: paper thumps, quiet pops."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("ws_c0"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
add(0.0, bed(st("sunrise"), 380, 0.35), 1.0)                                    # cold wind / city hush under the night block
add(st("earthSpb"), whoosh(1.4, 900, 200, 0.3), 0.25)                           # dive toward Petersburg (soft, falling)
for k in range(9): add(st("varyaWalk") + 0.1 + k * 0.42, thump(140, 0.08), 0.10, pan=0.15 * (-1) ** k)   # snow footsteps
for k in range(11): add(st("reflector") + 0.05 + k * 0.42, thump(140, 0.08), 0.10, pan=0.15 * (-1) ** k)
add(st("reflector") + 1.6, bed(2.6, 260, 0.9) * np.sin(np.linspace(0, np.pi, int(2.6 * SR))) ** 2, 0.35, pan=-0.3)   # car passing (tyres on snow)
for a in [4, 18, 31, 44, 58, 71]: add(st("lampsReal") + a / 30, tick(1800, 0.03), 0.30)          # lamp counter
for i in range(17): add(st("lamps23") + (i / 16) * 11 / 30, tick(2000 + 40 * i, 0.025), 0.16)     # ripple 7…23
add(st("lamps23") + 92 / 30, whoosh(0.8, 1200, 300, 0.4), 0.12)                                   # wireframe dissolve
add(st("sunrise") + 50 / 30, pop(700, 0.12), 0.25)                                                 # ≈ 10:00
add(st("spbWord") + 52 / 30, thump(90, 0.25), 0.25); add(st("spbWord") + 70 / 30, whoosh(0.35, 600, 1800), 0.12)
for k in range(6): add(st("counter11") + (56 + k * 2.5) / 30, tick(1500, 0.02), 0.14)             # plate digits roll
for a in [10, 17, 24]: add(st("threeWinters") + (a + 7) / 30, thump(110, 0.2), 0.32)               # pads land (paper/cardboard)
add(st("threeWinters") + 118 / 30, pop(520, 0.14), 0.22); add(st("threeWinters") + 129 / 30, thump(150, 0.12), 0.28)   # sun settles, «2»
add(st("usSuburb"), bed(5.6, 300, 0.6), 0.6)
add(st("usSuburb") + 140 / 30, thump(70, 0.35), 0.3)                                               # НАВСЕГДА
add(st("billion") + 1.3, bed(3.8, 500, 0.5), 0.4)
add(st("billion") + 156 / 30, pop(600, 0.14), 0.3)
add(st("split") + 0.0, whoosh(0.5, 400, 1400), 0.12)
add(st("title") - 1.6, riser(2.0), 0.18); add(st("title") + 2.05, hit(1.0), 0.22)
write(sys.argv[2])
