"""SFX cue sheet for ws chapter 1 «ЧАС, КОТОРОГО НЕТ» (synthesized, soft; level vs voice enforced in tools/ws/mix_audio.py).
Usage: sfx_ws_c1.py <dur_s> <out.wav>. Clock ticks under the 3D clock, soft paper/stamp for 1930, wind under the night shots."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("ws_c1"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
en = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][1]
add(0.0, bed(1.1, 300, 0.4), 0.5)                                                      # card hush
for k in range(12): add(st("clockSun") + 0.15 + k * 0.5, tick(1700 if k % 2 else 1500, 0.03), 0.22)   # clock ticks
add(st("clockSun") + 66 / 30, pop(620, 0.12), 0.2)                                     # 12:00
add(st("noonShadow"), bed(2.9, 380, 0.5), 0.5, pan=-0.2)                               # cold air at noon
add(st("earthTurn"), whoosh(1.6, 500, 160, 0.3), 0.18)                                  # soft turn
add(st("earthTurn") + 72 / 30, pop(700, 0.12), 0.25)                                    # 1° = 4 мин
for i in range(11): add(st("zones") + (4 + i * 4) / 30, tick(1900 + 30 * i, 0.025), 0.14)   # strips wipe in
add(st("zones") + 62 / 30, pop(540, 0.12), 0.2)
add(st("earthNoon") + 8 / 30, pop(760, 0.1), 0.2); add(st("earthNoon") + 128 / 30, pop(760, 0.1), 0.2)
add(st("siberia"), bed(2.9, 420, 0.5), 0.45); add(st("siberia") + 36 / 30, pop(600, 0.14), 0.25)
add(st("decree"), thump(120, 0.2), 0.25)                                               # paper on desk
add(st("decree") + 112 / 30, thump(80, 0.3), 0.4)                                       # stamp
for k in range(4): add(st("decree") + (114 + k * 4) / 30, tick(1500, 0.02), 0.14)
add(st("decreeLife"), bed(4.8, 350, 0.6), 0.55); add(st("decreeLife") + 88 / 30, thump(70, 0.35), 0.28)
for a in [0, 4, 8]: add(st("padsPreview") + a / 30, thump(110, 0.18), 0.18)
add(st("frostWindow") + 58 / 30, whoosh(0.4, 500, 1500), 0.1)
add(st("canal"), bed(en("canal") - st("canal"), 300, 0.6), 0.6, pan=0.1)              # evening wind by the water
add(st("canal") + 104 / 30, tick(900, 0.05), 0.2)                                      # lamps click on
add(en("canal") - 1.8, riser(2.0), 0.18); add(en("canal") - 0.06, hit(1.0), 0.22)
write(sys.argv[2])
