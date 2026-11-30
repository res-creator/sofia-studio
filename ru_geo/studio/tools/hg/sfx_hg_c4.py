"""SFX cue sheet for hg chapter 4 «ЦЕНА ЗАБОТЫ» (synth, soft, low-passed via ../sfx_c_common). Usage: sfx_hg_c4.py <dur_s> <out.wav>
Owner rule: whooshes/scrapes quiet; SFX bus ≥ 18 dB below the voice (checked in mix_hg.py)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfx_c_common import *  # noqa
F0 = 8645 / 30
S = shots("hg_c4"); st = lambda n: [v[0] for v in S.values() if v[2] == n][0]
ft = lambda s: s - F0                                                 # film second -> chapter second
add(0.0, hit(0.9), 0.35)                                              # card flash
r = st("receipt")
for k in range(24): add(r + k * 0.075, tick(1400 + 200 * (k % 2), 0.025), 0.2)   # thermal printer
add(ft(292.55), pop(700, 0.12), 0.45)
add(st("cash"), bed(5.3, 500, 0.35), 0.6)
for k in range(5): add(st("cash") + 0.4 + k * 0.55, crackle(0.12, 300), 0.25)  # notes riffled
add(ft(297.8), pop(900), 0.4)
add(st("calc"), hum(5.8, 70) * 0.2, 0.4)
for k in range(8): add(st("calc") + 0.6 + k * 0.42, tick(1800, 0.02), 0.25)   # keys
add(ft(302.35), pop(1000), 0.35)
b = st("balA"); add(b, hum(8.4, 82) * 0.22, 0.5)                      # room tone under the desk
add(b + 12 / 30, thump(80, 0.3), 0.7); add(b + 14 / 30, clank(0.6), 0.18)
add(ft(309.9), pop(900), 0.35)
for k in range(3): add(ft(312.3) + k * 0.1, whoosh(0.3, 400, 1500), 0.18)   # notes fly off
add(ft(312.7), clank(0.6), 0.12)
add(st("office"), bed(2.5, 700, 0.35), 0.6); add(ft(314.5), pop(1200), 0.35)
b2 = st("bal2"); add(b2, hum(4.0, 82) * 0.22, 0.5); add(ft(318.1) + 10 / 30, thump(110, 0.2), 0.45); add(ft(318.1) + 11 / 30, clank(0.6), 0.12)
add(ft(319.0), pop(700, 0.12), 0.35)
add(st("rail"), bed(3.4, 300, 0.6), 0.7); add(st("rail") + 0.2, whoosh(0.5, 200, 900), 0.3)
t = st("tickets"); add(t, hum(2.3, 82) * 0.22, 0.5); add(ft(324.85) + 9 / 30, thump(90, 0.25), 0.6); add(ft(324.85) + 10 / 30, clank(0.7), 0.2)
add(st("street"), bed(9.3, 800, 0.4), 0.7)
e = st("earnings"); add(ft(332.3), pop(800), 0.35); add(ft(332.5), riser(2.2), 0.2); add(ft(334.6), pop(1100), 0.4)
add(st("hustle"), bed(4.6, 600, 0.4), 0.7); add(ft(337.0), pop(1000), 0.35)
add(st("crowd"), bed(7.2, 900, 0.5), 0.7)
add(ft(346.6), pop(800), 0.4)
d = st("dots"); add(d, hum(5.8, 64) * 0.18, 0.5); add(d + 0.3, whoosh(1.2, 300, 900, 0.9), 0.2); add(ft(349.6), pop(1300, 0.07), 0.35)
add(ft(352.5), pop(650, 0.12), 0.45)
add(st("door"), bed(5.4, 250, 0.6), 0.7); add(ft(355.8), whoosh(0.6, 200, 800), 0.25)
u = st("unPlate"); add(ft(361.4), pop(900), 0.35); add(ft(363.0), pop(650, 0.12), 0.45); add(ft(364.3), riser(1.9), 0.3)
write(sys.argv[2])
