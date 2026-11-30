"""SFX cue sheet for bt chapter 5 «ВОЗДУХ УЖЕ ОБЛАГАЛИ» (Builder B; soft, low-passed; mix_audio.py keeps it ≥ 18 dB under the voice)."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("bt_c5"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
F0 = 11842 / 30
def w(film): return film - F0
add(0.0, bed(1.2, 600, 0.5), 0.4)
e = st("denmark"); add(e, bed(5.5, 220, 0.5), 0.35); add(e + 0.3, whoosh(1.4, 200, 800), 0.07); add(w(397.1), tick(1500, 0.03), 0.1); add(w(397.9), pop(700, 0.1), 0.15)
add(st("dkFarm"), bed(3.3, 700, 0.5), 0.4); add(st("refund"), bed(4.8, 700, 0.5), 0.4); add(w(406.9), whoosh(0.6, 300, 900), 0.07)
c = st("cowEq"); add(c, bed(5.9, 300, 0.4), 0.3)
for k in range(20): add(w(410.3) + k * 0.175, pop(900 + 10 * k, 0.05), 0.06)      # figurines land
add(w(413.85), thump(110, 0.25), 0.2)
add(st("warms"), bed(3.3, 600, 0.5), 0.4); add(w(416.3), riser(1.1), 0.05)
n = st("nz"); add(n, whoosh(1.2, 150, 700), 0.1); add(n, bed(4.5, 220, 0.5), 0.35); add(w(421.0), pop(650, 0.12), 0.18)
add(st("nzSheep"), bed(4.4, 700, 0.5), 0.4); add(w(423.6), whoosh(0.5, 300, 900), 0.06)
add(st("proposed"), bed(4.3, 600, 0.5), 0.4); add(w(430.4), tick(1500, 0.03), 0.1); add(w(431.1), pop(700, 0.1), 0.14)
p = st("newspaper"); add(p, whoosh(0.6, 300, 1200), 0.08); add(p + 0.1, bed(4.6, 400, 0.3), 0.3); add(w(435.0), whoosh(0.25, 600, 1500), 0.08)
add(st("tractor"), hum(3.3, 55), 0.3); add(st("refused"), hum(2.8, 55), 0.22); add(w(441.4), whoosh(0.3, 500, 1500), 0.08)
wt = st("windowTax"); add(wt, bed(6.8, 450, 0.4), 0.3); add(w(443.7), thump(100, 0.2), 0.16)
for k in range(14): add(w(447.0) + k * 0.1, pop(800 + 20 * k, 0.05), 0.06)
add(st("lightAir"), bed(3.1, 500, 0.4), 0.3)
b = st("bricking"); add(b, bed(3.4, 300, 0.4), 0.3)
for k in range(14): add(w(453.0) + k * 0.107, thump(160, 0.08), 0.06)             # bricks set
add(st("smoke"), bed(5.2, 500, 0.6), 0.4); add(w(458.4), pop(600, 0.1), 0.12)
add(st("year1724"), bed(3.8, 500, 0.6), 0.4); add(w(462.6), tick(1400, 0.03), 0.1); add(w(463.6), pop(650, 0.1), 0.14)
add(st("souls"), bed(4.4, 300, 0.4), 0.3); add(w(466.6), whoosh(0.3, 500, 1500), 0.07)
for k in range(12): add(w(467.8) + k * 0.067, tick(1800, 0.02), 0.05)            # tally marks
add(st("luft"), bed(6.3, 800, 0.5), 0.4); add(w(470.9), thump(120, 0.2), 0.14)
add(st("kurtaxe"), bed(4.6, 800, 0.5), 0.4); add(w(478.3), pop(700, 0.12), 0.16)
add(st("forAir"), bed(5.3, 800, 0.5), 0.4)
add(w(485.64) - 0.9, riser(1.6), 0.12); add(w(485.64) - 0.04, hit(0.9), 0.22)
write(sys.argv[2])
