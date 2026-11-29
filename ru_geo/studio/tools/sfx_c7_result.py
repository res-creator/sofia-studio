"""SFX cue sheet for «7 ИТОГ» (synthesized, quiet: ×0.4 via SFX_GAIN, low-passed). Usage: sfx_c7_result.py <dur_s> <out.wav>
Dials tick like a watch; locks click; the failed month is a soft low thump (no drama); end card: one soft hit."""
import sys, numpy as np
from sfx_c_common import *  # noqa
S = shots("c7_result"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def flaps(t0, n, gap=0.04, g=0.3):
    for k in range(n): add(t0 + k * gap + 0.008 * np.sin(k * 1.7), tick(1700 + 250 * (k % 3), 0.02), g * (1 - k / (n * 1.3)), pan=0.4 * np.sin(k))
add(0.0, hit(1.0), 0.5); add(0.05, whoosh(0.6, 400, 2400), 0.4)
add(st("question"), bed(1.9, 1400, 0.25), 1.0)
add(st("oneRunner"), bed(3.1, 220, 0.55), 1.0); add(st("oneRunner") + 2.6, whoosh(0.7, 2200, 200, 0.2), 0.6)
add(st("oneMonth"), whoosh(1.0, 1500, 200, 0.2), 0.4)
for k in range(int((st("doctor") - st("oneMonth")) / 0.5)): add(st("oneMonth") + 0.3 + k * 0.5, tick(3200 if k % 2 else 2700, 0.02), 0.25)   # watch ticking
add(st("oneMonth") + 1.6, pop(1300, 0.2), 0.3)
for i in range(12): add(st("oneYear") + (44 + i * 6) / 30, pop(1000 + 60 * i, 0.08), 0.28)
for i in range(10): add(st("oneYear") + (166 + i * 3) / 30, pop(1500, 0.06), 0.22)
add(st("doctor"), hum(5.7, 110) * 0.3 + hum(5.7, 165) * 0.18, 0.5)
add(st("almost") + 0.3, whoosh(1.3, 300, 1400, 0.5), 0.45); add(st("almost") + 3.9, whoosh(0.4, 600, 3000), 0.35)
for t in [0.47, 2.53, 3.97]: add(st("triptych") + t, whoosh(0.5, 250, 2600), 0.5)
add(st("triptych"), bed(5.8, 300, 0.3), 1.0)
for i, L in enumerate([150, 162, 174, 186, 198, 222]):
    for k in range(12): add(st("sixDials") + (L - 40 + k * 3.3 * (1 + k / 10)) / 30, tick(2400, 0.015), 0.15)
    if i < 5: add(st("sixDials") + L / 30, pop(900, 0.1), 0.45); add(st("sixDials") + L / 30, tick(3000, 0.03), 0.5)
add(st("sixDials") + 236 / 30, thump(48, 0.9), 0.4)
add(st("patience"), hum(4.1, 98) * 0.3 + hum(4.1, 147) * 0.2, 0.5)
add(st("queue"), bed(6.0, 450, 0.4), 1.0)
for k in range(10): add(st("queue") + (134 + k * 3.8) / 30, pop(1200 + 90 * k, 0.07), 0.2)
add(st("goshaLost"), bed(2.0, 220, 0.5), 1.0); add(st("goshaLost") + 1.2, whoosh(0.9, 400, 3200), 0.6)
add(st("goshaLost") + 2.3, pop(950), 0.45); add(st("goshaLost") + 2.3, thump(80, 0.3), 0.3)   # editor r2: ВЫ plate lands (youWon merged)
flaps(st("mainNumber") + 40 / 30, 10, 0.05, 0.25); flaps(st("mainNumber") + 52 / 30, 12, 0.05, 0.25); add(st("mainNumber") + 2.2, clank(0.9) * 0.6, 0.3)
add(st("family") + 0.1, bed(4.0, 500, 0.2), 1.0)
add(st("endCard"), hit(1.6), 0.35)
write(sys.argv[2])
