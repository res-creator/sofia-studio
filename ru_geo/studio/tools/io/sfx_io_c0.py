"""SFX cue sheet for the io cold open (synthesized, soft, low-passed; level vs voice set in tools/io/mix_audio.py, ≥ 18 dB under it).
Usage: sfx_io_c0.py <dur_s> <out.wav>. Episode sounds (calm «the net went quiet» film, nothing loud): `chip` = soft tick when a chip/tag lands,
`snap` = a soft twang when a NET line breaks / a ✕ is drawn, `ok` = a higher pop on a green ✓, `num` = low thump under a big number,
`hum` = server-room hum, `bed` = night/city ambience. Template for sfx_io_cN.py. The only riser/hit is under the chapter flash."""
import sys
from sfx_common import *  # noqa
S = shots("io_c0"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def chip(f=700): return pop(f, 0.08)
def num(): return thump(85, 0.3)
def snap(): return twang(1100, 0.35)
s = st("sleeper"); add(s, bed(5.2, 260, 0.6), 0.3); add(s + 20 / 30, chip(620), 0.06); add(s + 116 / 30, chip(760), 0.06)
b = st("bed"); add(b, hum(8.4, 90), 0.12)
for i in range(8): add(b + (4 + 30 * i) / 30, tick(2400, 0.015), 0.025)
add(b + 109 / 30, chip(540), 0.08); add(b + 185 / 30, chip(500), 0.08)
v = st("servers"); add(v, hum(4.0, 70), 0.3); add(v, bed(4.0, 500, 0.4), 0.2); add(v + 12 / 30, snap(), 0.07); add(v + 52 / 30, chip(480), 0.06)
c = st("country"); add(c, bed(7.6, 300, 0.6), 0.3); add(c + 46 / 30, whoosh(0.4, 2200, 300, 0.5), 0.07)
for fr in (159, 183, 206): add(c + fr / 30, chip(520), 0.07)
d = st("day24"); add(d + 32 / 30, snap(), 0.06); add(d + 48 / 30, num(), 0.12)
for fr in (59, 101, 122): add(d + fr / 30, chip(760), 0.07); add(d + (fr + 8) / 30, pop(1300, 0.06), 0.05)
l = st("silent"); add(l, hum(3.0, 110), 0.25); add(l + 62 / 30, snap(), 0.08); add(l + 62 / 30, thump(55, 0.4), 0.08)
w = st("wallet"); add(w + 38 / 30, num(), 0.12); add(w + 56 / 30, chip(820), 0.06); add(w + 134 / 30, whoosh(0.5, 500, 2000, 0.5), 0.06); add(w + 154 / 30, chip(900), 0.06)
a = st("airport"); add(a, bed(6.4, 700, 0.5), 0.3); add(a + 72 / 30, chip(700), 0.07); add(a + 80 / 30, chip(860), 0.06)
q = st("question")
for i in range(6): add(q + (2 + 5 * i) / 30, tick(3000, 0.01), 0.02)
add(q + 34 / 30, snap(), 0.08); add(q + 72 / 30, chip(640), 0.06)
t = st("title"); add(t - 0.8, riser(1.6), 0.10); add(t + 64 / 30 - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
