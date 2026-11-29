"""SFX cue sheet for «ОКНО» (c4_window, builder b2). Usage: sfx_c4_window.py <dur_s> <out.wav>"""
import sys, numpy as np
from sfx_c_common import *  # noqa
S = shots("c4_window"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
en = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][1]
F = lambda n, f: st(n) + f / 30.0
r = np.random.default_rng(5)
# card → race leader
add(0.0, hit(1.0), 0.45); add(0.0, bed(3.0, 1400, 0.25), 1.0)
for k in range(8): add(0.2 + k * 0.36, thump(95, 0.12), 0.32, pan=0.2 - 0.1 * (k % 2))
add(F("leader", 40), pop(1000), 0.4); add(F("leader", 60), pop(330, 0.16), 0.5); add(F("leader", 64), pop(260, 0.18), 0.45)
# stopwatch lands on time
for k in range(12): add(F("onTime", 32 * (1 - (1 - k / 12) ** 0.5)), tick(2600, 0.025), 0.35)
add(F("onTime", 32), tick(3000, 0.04), 0.7); add(F("onTime", 33), pop(1500, 0.3), 0.4)
# dial morph, egg arc
add(st("dialEgg"), bed(en("dialEgg") - st("dialEgg"), 600, 0.1), 1.0)
add(F("dialEgg", 4), whoosh(1.0, 400, 2200, 0.5), 0.35); add(F("dialEgg", 84), pop(800), 0.45)
for k in range(5): add(F("dialEgg", k * 30), tick(2600, 0.025), 0.25)
# waiting hall: room tone + flap counter
add(st("waiting"), hum(en("waiting") - st("waiting"), 60) * 0.5 + bed(en("waiting") - st("waiting"), 500, 0.5), 0.5)
for k in range(5): add(F("waiting", 20 + k * 18), tick(1800, 0.03), 0.5); add(F("waiting", 21 + k * 18), tick(1400, 0.03), 0.35)
# window
add(st("window"), bed(en("goshaDay") - st("window"), 600, 0.1), 1.0)
add(F("window", 14), riser(1.2), 0.3); add(F("window", 30), whoosh(1.2, 300, 3000, 0.7), 0.3)
for k in range(6): add(F("window", 32 + k * 4), pop(1400 + 120 * k, 0.07), 0.25)
add(F("window", 116), pop(800), 0.45); add(F("window", 150), hum(1.6, 220) * np.linspace(0, 1, int(SR * 1.6)) ** 2, 0.2)
add(F("goshaDay", 24), whoosh(0.5, 2000, 400, 0.3), 0.35); add(F("goshaDay", 38), thump(80, 0.25), 0.55); add(F("goshaDay", 39), pop(900), 0.3)
# tube: underwater bed, time-lapse ticks
add(st("tubeWait"), bed(en("eggArrives") - st("tubeWait"), 230, 0.6), 1.0)
for k in range(int((en("patience") - st("tubeWait")) / 0.25)): add(st("tubeWait") + k * 0.25, tick(2200, 0.02), 0.12)
add(F("patience", 34), whoosh(0.35, 800, 3000), 0.35); add(F("patience", 74), pop(700, 0.15), 0.45)
add(st("eggArrives"), hum(3.5, 110) * np.linspace(0, 1, int(SR * 3.5)) + hum(3.5, 165) * np.linspace(0, 0.6, int(SR * 3.5)), 0.35)
add(F("eggArrives", 66), pop(950), 0.55); add(F("eggArrives", 70), pop(1300, 0.1), 0.3)
# chances: glass
add(st("chanceRise"), bed(en("ceiling") - st("chanceRise"), 600, 0.1), 1.0)
for k in range(6): add(F("chanceRise", 6 + k * 8), tick(1800 + 260 * k, 0.05), 0.35); add(F("chanceRise", 8 + k * 8), pop(1600 + 200 * k, 0.1), 0.2)
add(F("chanceLabels", 62), pop(900), 0.45); add(F("chanceLabels", 154), pop(1000), 0.45)
add(F("ceiling", 14), clank(1.0), 0.45)
# coin: a spinning coin rattles, faster and faster, settles
t0 = st("coin"); acc = 0.0; k = 0
while acc < 3.7:
    gap = 0.16 * (1 - acc / 4.2) + 0.018; add(t0 + acc, tick(3800 + r.uniform(-200, 200), 0.03), 0.25 + 0.15 * acc / 3.7); acc += gap
add(t0 + 3.75, clank(0.5), 0.2)
add(F("coin", 30), pop(800, 0.1), 0.3); add(F("coin", 54), pop(1000, 0.1), 0.3)
# paper world
add(st("unknownDay"), bed(en("drift") - st("unknownDay"), 900, 0.1), 1.0)
for k in range(7): add(F("unknownDay", 20 + k * 20), hp(crackle(0.22, 700), 3000), 0.35)
for k in range(3): add(F("drift", 8 + k * 22), whoosh(0.5, 300, 1200, 0.5), 0.3)
# couple: warm pad only
add(st("couple"), hum(en("couple") - st("couple"), 110) * 0.35 + hum(en("couple") - st("couple"), 165) * 0.2, 0.55)
for k in range(6): add(F("couple", 40 + k * 16), pop(900 + 60 * k, 0.08), 0.18)
# together: prints drop, silence, flash
for k in range(7): add(F("together", 6 + k * 9 + 10), thump(140, 0.12), 0.35); add(F("together", 6 + k * 9 + 10), hp(crackle(0.12, 500), 2500), 0.25)
add(en("together") - 1.8, riser(1.8), 0.4); add(en("together") - 0.05, hit(0.6), 0.3)
write(sys.argv[2])
