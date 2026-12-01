"""SFX cue sheet for the nd cold open (synthesized, soft, low-passed; level vs voice set in tools/nd/mix_audio.py, ≥ 18 dB under it).
Usage: sfx_nd_c0.py <dur_s> <out.wav>. Episode sounds (calm data film, nothing loud): `keyclick` = a soft keyboard click (the ⌫ key, typing),
`erase` = a run of tiny backspace ticks while the line disappears, `chip` = soft tick when a chip/tag lands, `paper` = paper swish for ads and
cards, `coin` = small tap for money numbers, `dots` = a faint shimmer when the dot grid fills, room / office / street beds.
The only low hit is under the flash into the chapter card."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("nd_c0"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def chip(f=700): return pop(f, 0.08)
def keyclick():
    a, b = tick(2400, 0.015), 0.5 * pop(300, 0.05); y = np.zeros(max(len(a), len(b))); y[:len(a)] += a; y[:len(b)] += b; return y
def coin(f=2200, dur=0.25):
    n = int(SR * dur); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.48 * t)) * np.exp(-t / 0.05)
def paper(dur=0.35): return whoosh(dur, 1200, 3000, 0.4)
l = st("laptop"); add(l, bed(3.2, 400, 0.5), 0.3)
for i in range(9): add(l + 0.3 + i * 0.27 + rng.uniform(0, 0.08), keyclick(), 0.05)
a = st("ad"); add(a, paper(0.4), 0.08); add(a + 49 / 30, chip(520), 0.08); add(a + 130 / 30, chip(760), 0.09); add(a + 160 / 30, paper(0.25), 0.07)
k = st("key"); add(k, bed(1.3, 400, 0.4), 0.25); add(k + 0.6, keyclick(), 0.10)
e = st("erase")
for fr in [16, 23, 30]: add(e + fr / 30, keyclick(), 0.10)
for i in range(12): add(e + (18 + i * 1.3) / 30, tick(1900, 0.012), 0.05)
h = st("hired"); add(h, bed(3.0, 300, 0.6), 0.35); add(h + 30 / 30, chip(820), 0.07)
c = st("cash"); add(c, bed(5.0, 350, 0.5), 0.3); add(c + 12 / 30, thump(90, 0.3), 0.12)
for i in range(3): add(c + (14 + 4 * i) / 30, coin(1900 + 150 * i, 0.22), 0.06)
t = st("two"); add(t + 97 / 30, chip(600), 0.08)
for i in range(5): add(t + (132 + 11 * i) / 30, chip(500 + 60 * i), 0.07)
p = st("pages"); add(p, paper(0.6), 0.10); add(p + 1.2, paper(0.5), 0.07)
s = st("study"); add(s + 86 / 30, thump(90, 0.3), 0.10)
for i in range(10): add(s + (86 + 3.5 * i) / 30, tick(1600, 0.02), 0.04)
add(s + 156 / 30, chip(700), 0.07)
q = st("catch"); add(q, bed(3.3, 300, 0.6), 0.35)
d = st("door")
for i in range(8): add(d + (14 + 1.6 * i) / 30, tick(1900, 0.012), 0.05)
add(d + 38 / 30, chip(820), 0.08); add(d + 86 / 30, paper(0.3), 0.08)
g = st("dots"); add(g, bed(6.0, 260, 0.6), 0.3)
for i in range(12): add(g + i * 0.06, tick(3000 + 100 * i, 0.01), 0.02)
add(g + 66 / 30, chip(900), 0.10); add(g + 148 / 30, thump(80, 0.3), 0.12)
o = st("locked"); add(o, bed(4.0, 300, 0.6), 0.35)
r = st("price"); add(r, paper(0.4), 0.08); add(r + 56 / 30, coin(1500, 0.3), 0.08)
w = st("hands"); add(w, bed(4.0, 500, 0.5), 0.3)
ti = st("title"); add(ti - 0.8, riser(1.6), 0.10); add(ti + 68 / 30 - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
