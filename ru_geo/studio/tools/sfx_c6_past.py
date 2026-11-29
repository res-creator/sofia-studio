"""SFX cue sheet for «6 ВЗГЛЯД В ПРОШЛОЕ» (synthesized, quiet: ×0.4 via SFX_GAIN, low-passed). Usage: sfx_c6_past.py <dur_s> <out.wav>
History world = paper, brass, dust (soft); relay = wind over the road; board = flap clatter + stamps; micro = underwater bed."""
import sys, numpy as np
from sfx_c_common import *  # noqa
S = shots("c6_past"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def rustle(dur=0.5):
    n = int(SR * dur); return hp(lp(rng.standard_normal(n), 5000), 900) * env(n, 0.03, dur * 0.5, 2.5) * (0.6 + 0.4 * np.abs(np.sin(np.arange(n) / SR * 40)))

def flaps(t0, n, gap=0.04, g=0.3):
    for k in range(n): add(t0 + k * gap + 0.008 * np.sin(k * 1.7), tick(1700 + 250 * (k % 3), 0.02), g * (1 - k / (n * 1.3)), pan=0.4 * np.sin(k))
add(0.0, hit(1.0), 0.5); add(0.05, whoosh(0.6, 400, 2400), 0.4)                          # card flash
add(st("delft"), bed(st("portrait") - st("delft") + 0.3, 600, 0.25), 1.0)                 # room tone
for k in range(14): add(st("delft") + k * 0.06, tick(2200 - 40 * k, 0.025), 0.45)        # odometer rolling back
add(st("delft") + 0.9, pop(700, 0.1), 0.4)
add(st("portrait") + 0.1, pop(950), 0.45); add(st("portrait") + 2.4, pop(1150), 0.4)
add(st("drawing"), whoosh(1.2, 900, 150, 0.6), 0.5); add(st("drawing") + 0.6, rustle(0.6), 0.5)
add(st("letter") + 0.1, rustle(0.9), 0.7); add(st("letter") + 2.2, rustle(0.5), 0.35)
add(st("microscope"), clank(1.2) * 0.5, 0.5); add(st("microscope"), bed(8.3, 300, 0.25), 1.0)
for t in [2.75, 4.15]: add(st("microscope") + t, tick(2600), 0.5)
add(st("microscope") + 6.2, riser(2.0), 0.35)
add(st("lensMap"), bed(8.2, 160, 0.5), 0.8)                                                # glass bead rolling on paper
add(st("lensMap") + 4.75, pop(1800, 0.25), 0.45); add(st("lensMap") + 6.6, thump(55, 0.5), 0.35)
add(st("homunculus") + 0.2, hit(1.0), 0.45); add(st("homunculus") + 1.7, rustle(0.8), 0.6)
add(st("homunculus") + 4.4, pop(800), 0.4); add(st("homunculus") + 6.6, pop(1000), 0.4)
add(st("matryoshka"), whoosh(4.2, 200, 1800, 0.9), 0.35)
for k in range(5): add(st("matryoshka") + 3.2 + k * 0.07, thump(240 + 60 * k, 0.12), 0.35)  # wooden dolls
add(st("notSeen") + 1.95, thump(65, 0.45), 0.7); add(st("notSeen") + 1.95, rustle(0.25), 0.5) # stamp
add(st("meeting"), bed(8.8, 220, 0.55), 1.0); add(st("meeting") + 4.1, thump(50, 0.8), 0.45)
add(st("meeting") + 4.1, hum(4.0, 110) * 0.35 + hum(4.0, 165) * 0.2, 0.5)
add(st("tale") + 4.7, whoosh(0.8, 300, 2600), 0.5)
add(st("lookBack"), bed(2.2, 1400, 0.25), 1.0); add(st("lookBack") + 1.3, whoosh(0.5, 300, 4000, 0.4), 0.8)
add(st("relay"), bed(15.5, 450, 0.4), 1.0)                                                 # wind over the road of ages
for k in range(8): add(st("relay") + 3.4 + k * 0.6, pop(1500 + 120 * k, 0.12), 0.18)       # baton passing hands
add(st("relayFar"), riser(4.0), 0.3); add(st("relayFar") + 4.2, hit(1.2), 0.4)
flaps(st("board400"), 8, 0.05, 0.25); flaps(st("board400") + 1.0, 10, 0.05, 0.25); add(st("board400") + 5.35, thump(70, 0.45), 0.5)   # editor r2: short flips
flaps(st("boardJump") + 56 / 30, 10, 0.05, 0.22); add(st("boardJump") + 5.0, thump(65, 0.5), 0.5)
add(st("batonDrop") + 0.6, whoosh(2.4, 900, 200, 0.7), 0.4); add(st("batonDrop") + 3.1, pop(600, 0.15), 0.55)
add(st("answer"), bed(4.0, 1400, 0.25), 1.0); add(st("answer") + 1.4, riser(2.6), 0.4)
add(T - 0.08, hit(0.6), 0.45)
write(sys.argv[2])
