"""SFX cue sheet for hg chapter 1 ГОРОД-БОЛЬНИЦА (builder A). Usage: sfx_hg_c1.py <dur_s> <out.wav>. Soft, low-passed (sfx_c_common)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfx_c_common import *  # noqa
S = shots("hg_c1"); st = lambda n: [v[0] for v in S.values() if v[2] == n][0]
add(0.0, hit(0.9), 0.45); add(0.0, whoosh(0.5, 200, 1200), 0.3)                       # card flash
z = st("zhaoCard"); add(z, hum(5.9, 82) * 0.2, 0.4); add(z + 76 / 30, pop(1000), 0.4)
for k in range(3): add(z + (112 + 5 * k) / 30, whoosh(0.3, 300, 900), 0.22)            # clippings slide
add(z + 120 / 30, pop(650, 0.12), 0.5)
a = st("accountant")
for k in range(10): add(a + 0.3 + k * 0.22, tick(2400, 0.02), 0.2)                      # calculator keys
c = st("coins")
for k in range(9): add(c + 0.1 + k * 0.25, tick(3200 + 300 * (k % 3), 0.03), 0.2)       # coins
add(c + 50 / 30, pop(900), 0.45)
cl = st("clutter")
for k in range(12): add(cl + k * 0.06, tick(1800, 0.02), 0.12)
add(cl + 48 / 30, thump(75, 0.35), 0.8)
d = st("twoDoctors"); add(d, bed(3.1, 600, 0.35), 0.6); add(d + 44 / 30, pop(1000), 0.4); add(d + 56 / 30, pop(1200), 0.4)
add(st("smallCity"), bed(5.7, 800, 0.45), 0.7); add(st("smallCity") + 136 / 30, whoosh(0.6, 200, 1400), 0.4)
t = st("tenBillion"); add(t, bed(7.2, 700, 0.45), 0.7)
for k in range(5): add(t + 0.4 + k * 0.08, tick(2200, 0.02), 0.25)
for k in range(14): add(t + 146 / 30 + k * 0.09, tick(2600, 0.02), 0.2)               # counter roll
add(t + 186 / 30, pop(700, 0.12), 0.45)
p = st("phoneApp")
for f0 in (108, 133, 158): add(p + f0 / 30, pop(1100 + f0, 0.08), 0.4)
add(st("elderPhone"), bed(2.3, 500, 0.3), 0.5)
h = st("halfOnline")
for k in range(5): add(h + (26 + 3 * k) / 30, pop(900 + 60 * k, 0.06), 0.25)
w = st("liveWindow"); add(w, bed(5.6, 800, 0.45), 0.7); add(w + 20 / 30, whoosh(0.5, 200, 900), 0.3); add(w + 34 / 30, clank(0.6), 0.12)
q = st("queue"); add(q, bed(2.9, 700, 0.45), 0.7); add(q + 38 / 30, whoosh(0.4, 300, 1200), 0.3)
y = st("youNow"); add(y, bed(2.8, 600, 0.35), 0.6); add(y + 60 / 30, pop(800), 0.4)
cp = st("campus"); add(cp, bed(6.0, 900, 0.4), 0.6)
for f0 in (6, 58, 92): add(cp + f0 / 30, thump(110, 0.2), 0.45); add(cp + (f0 + 4) / 30, pop(1000, 0.07), 0.3)
for k in range(10): add(cp + (120 + 4 * k) / 30, tick(2000, 0.02), 0.22)
s = st("smsGlasses"); add(s, hum(4.2, 90) * 0.2, 0.3); add(s + 84 / 30, pop(650, 0.12), 0.5)
n = st("noTime"); add(n, bed(3.1, 900, 0.5), 0.75)
for k in range(12): add(n + k * 0.25, tick(1600, 0.03), 0.25)
ws = st("whereSon"); add(ws, hum(3.2, 70) * 0.3, 0.5); add(ws + 6 / 30, whoosh(0.5, 150, 900), 0.35)
add(ws + 2.6, riser(0.6), 0.25)
write(sys.argv[2])
