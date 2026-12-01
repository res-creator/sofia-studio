"""SFX cue sheet for the pn cold open (synthesized, soft, low-passed; level vs voice set in tools/io/mix_audio.py, ≥ 18 dB under it).
Usage: sfx_pn_c0.py <dur_s> <out.wav>. Episode sounds (calm «stopped planet» film, nothing loud): `air` = cabin hum / wind bed,
`chip` = soft tick when a chip/tag/pin lands, `freeze` = a soft reverse-whoosh + low thump when time stops, `clock` = clock ticks that STOP,
`dots` = a faint shimmer when a dot grid fills, `num` = low thump under a big number, city/metro beds. The only riser/hit is under the flash."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("io_c0"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def chip(f=700): return pop(f, 0.08)
def num(): return thump(85, 0.3)
w = st("wing"); add(w, bed(4.6, 500, 0.6), 0.35); add(w + 76 / 30, chip(760), 0.07)
a = st("air"); add(a, hum(6.0, 110), 0.25); add(a, bed(6.0, 400, 0.4), 0.25); add(a + 14 / 30, num(), 0.12); add(a + 136 / 30, chip(820), 0.07)
e = st("estonia"); add(e, whoosh(0.4, 400, 1800, 0.5), 0.06); add(e + 58 / 30, num(), 0.11)
f = st("freeze"); add(f, bed(1.2, 600, 0.6), 0.35)
add(f + 30 / 30, whoosh(0.35, 2500, 300, 0.5), 0.10); add(f + 34 / 30, thump(60, 0.5), 0.14)
for i in range(4): add(f + (95 + 8 * i) / 30, tick(1800, 0.02), 0.05)
add(f + 127 / 30, tick(1200, 0.04), 0.08); add(f + 129 / 30, chip(500), 0.09)
g = st("earth"); add(g, bed(4.0, 220, 0.7), 0.3); add(g + 2 / 30, num(), 0.12); add(g + 68 / 30, chip(600), 0.07)
h = st("who")
for fr, fq in [(90, 520), (115, 700), (142, 880)]: add(h + fr / 30, chip(fq), 0.09)
t = st("third"); add(t, bed(3.4, 300, 0.6), 0.35); add(t + 54 / 30, chip(640), 0.06)
d = st("where")
for i in range(10): add(d + i * 0.05, tick(3000 + 80 * i, 0.01), 0.02)
add(d + 56 / 30, whoosh(0.4, 400, 1600, 0.5), 0.06); add(d + 128 / 30, num(), 0.11); add(d + 130 / 30, chip(760), 0.07)
k = st("skyunder"); add(k, bed(3.7, 700, 0.5), 0.3); add(k + 56 / 30, chip(900), 0.07); add(k + 78 / 30, chip(450), 0.08)
ag = st("ages"); add(ag + 70 / 30, chip(620), 0.08); add(ag + 78 / 30, chip(880), 0.08); add(ag + 162 / 30, chip(700), 0.07); add(ag + 230 / 30, chip(760), 0.07)
ti = st("title"); add(ti - 0.8, riser(1.6), 0.10); add(ti + 64 / 30 - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
