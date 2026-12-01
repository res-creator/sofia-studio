"""SFX cue sheet for as_c5 «КОСТЫЛЬ» (soft, low-passed; ≥ 18 dB under the voice via mix_audio.py). Usage: sfx_as_c5.py <dur_s> <out.wav>."""
import sys
from sfx_b_common import *  # noqa
S = shots("as_c5"); st = lambda n: [v for v in S.values() if v[2] == n][0][0]
F0 = 10797 / 30; ft = lambda t: t - F0                     # film s -> chapter s
add(0.0, hit(0.9), 0.10)                                     # soft tail of the flash into the card
add(st("lecture"), bed(3.4, 400, 0.5), 0.30)
add(st("survey"), bed(6.4, 700, 0.4), 0.28); add(ft(364.7), whoosh(0.4, 300, 900, 0.5), 0.06)
for k in range(9): add(ft(371.1) + k * 0.1, pop(700 + 40 * k, 0.07), 0.06)   # nine people light
add(st("notAll"), bed(3.5, 900, 0.4), 0.25)
add(st("board"), bed(3.4, 500, 0.4), 0.25)
add(st("turkey"), bed(5.8, 500, 0.4), 0.25); add(ft(384.2), whoosh(0.4, 300, 900, 0.5), 0.06)
add(st("twoBots"), bed(8.7, 600, 0.4), 0.25); add(ft(390.6), chime(990, 0.5), 0.07); add(ft(394.3), chime(1180, 0.5), 0.07)
add(ft(400.4), fill(0.8, 400, 900), 0.08)                                       # +48 % bar grows
add(st("testPaper"), bed(2.8, 700, 0.4), 0.25)
add(ft(407.5), fill(0.9, 900, 300), 0.08)                                       # bar sinks
add(st("crutch"), bed(5.1, 300, 0.5), 0.3); add(ft(412.9), thump(90, 0.3), 0.14) # stamp
for k in range(5): add(st("walk") + 0.2 + k * 0.62, thump(60, 0.2), 0.05)       # footsteps
add(ft(416.4) + 0.47, clank(0.7), 0.07)                                          # crutch hits the floor
add(ft(422.0), fill(0.9, 400, 1000), 0.08); add(ft(426.5), fill(0.8, 1000, 450), 0.07)
add(st("noMiracle"), bed(2.6, 600, 0.4), 0.25)
add(st("mit"), bed(4.4, 800, 0.4), 0.25)
for k in range(12): add(st("eeg") + 0.15 + k * 0.4, tick(1800, 0.02), 0.03)
add(st("links"), bed(7.0, 250, 0.5), 0.3); add(ft(442.5), crackle(1.4, 90), 0.05)
add(st("caveat"), bed(4.9, 500, 0.4), 0.25)
for k in range(8): add(ft(449.1) + k * 0.05, tick(1500, 0.02), 0.04)
add(ft(450.6), thump(90, 0.3), 0.12)
add(st("china"), bed(6.1, 350, 0.5), 0.3)
add(st("loop"), bed(7.1, 300, 0.5), 0.3); add(ft(459.0), pop(1100, 0.08), 0.07); add(ft(460.6), pop(900, 0.08), 0.07)
end = S["5.21"][1]; add(end - 0.8, riser(1.6), 0.10); add(end - 0.03, hit(0.9), 0.20)   # into the ch.6 flash
write(sys.argv[2])
