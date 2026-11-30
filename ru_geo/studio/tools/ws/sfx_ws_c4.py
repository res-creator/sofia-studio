"""SFX cue sheet for ws ch.4 МИЛЛИАРД ПОХОДОВ В ШКОЛУ (synthesized, soft, low-passed; level vs voice set in tools/ws/mix_audio.py).
Usage: sfx_ws_c4.py <dur_s> <out.wav>. Data world: paper, pops, soft ticks; night world: wind/traffic beds; coin: low metallic taps."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("ws_c4"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
add(st("card") + 0.0, hit(0.9), 0.18)                                              # flash into the card
add(st("journal") + 0.1, thump(120, 0.18), 0.25)                                  # page settles on the desk
add(st("usEarth"), whoosh(1.4, 900, 200, 0.3), 0.2)                               # Earth swing (soft, falling)
add(st("usEarth") + 92 / 30, pop(620, 0.12), 0.25)                                # 14 штатов
for a in [52, 68, 106]: add(st("schoolAerial") + a / 30, tick(1700, 0.03), 0.25)  # three tags
add(st("schoolAerial") + 190 / 30, pop(700, 0.12), 0.25)                          # ≈ 8:00
add(st("busNight"), bed(3.7, 260, 0.7), 0.4)                                      # night street hush
add(st("walkers"), bed(4.3, 320, 0.6), 0.35)
for k in range(9): add(st("walkers") + 0.2 + k * 0.45, thump(150, 0.07), 0.08, pan=0.15 * (-1) ** k)   # footsteps
add(st("tripField"), bed(8.6, 450, 0.5), 0.3)
add(st("tripField") + 84 / 30, pop(600, 0.14), 0.28); add(st("tripField") + 210 / 30, pop(520, 0.16), 0.3)
add(st("mississippi"), bed(13.0, 300, 0.5), 0.3)                                  # rural dawn air
add(st("mississippi") + 146 / 30, pop(650, 0.12), 0.25); add(st("mississippi") + 292 / 30, pop(560, 0.14), 0.28)
add(st("risk"), bed(13.5, 500, 0.7), 0.4)                                         # rain / traffic hush
add(st("risk") + 246 / 30, thump(90, 0.25), 0.22)
add(st("coinIntro") + 18 / 30, clank(0.6), 0.22); add(st("coinIntro") + 70 / 30, clank(0.5), 0.16)   # coin lands, flips
add(st("britain"), bed(7.2, 280, 0.6), 0.35)
for k in range(4): add(st("britain") + (48 + k * 3) / 30, tick(1500, 0.02), 0.14)  # year digits roll
add(st("coinFaces") + 96 / 30, clank(0.5), 0.16)
add(st("drunk"), bed(4.0, 420, 0.7), 0.4)
for k in range(5): add(st("coinWobble") + k * 0.62, clank(0.25), 0.06 * (1 - k * 0.1))   # wobble chatter, never settles
add(st("capitol"), bed(5.1, 300, 0.4), 0.25)
add(st("toAsia"), whoosh(2.0, 700, 200, 0.35), 0.22)
add(st("toAsia") + 124 / 30, pop(560, 0.12), 0.22)
add(st("toAsia") + 7.0, riser(0.5), 0.1)
write(sys.argv[2])
