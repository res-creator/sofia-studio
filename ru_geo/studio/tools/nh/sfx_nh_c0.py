"""SFX cue sheet for the nh cold open (synthesized, soft, low-passed; level vs voice set in tools/nh/mix_audio.py, ≥ 18 dB under it).
Usage: sfx_nh_c0.py <dur_s> <out.wav>. Episode sounds (calm film, nothing loud): `chip` = a soft wooden tick when an icon chip lands,
`keys` = a faint metallic jingle, `fade` = a short airy breath when a relative leaves the tree, `coin` = small tap when the row drops into
КАЗНА, `paper` = paper swish for the address label / strikes, typewriter-ish soft ticks for «КАЗНА», room / street / forest beds.
The only low hit is under the flash into the chapter card."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("nh_c0"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def chip(f=700): return pop(f, 0.08)
def jingle(dur=0.5):
    n = int(SR * dur); t = np.arange(n) / SR; y = np.zeros(n)
    for k in range(6):
        i = int(rng.uniform(0, 0.25) * SR); f0 = rng.uniform(2600, 4200); m = n - i
        y[i:] += np.sin(2 * np.pi * f0 * t[:m]) * np.exp(-t[:m] / 0.06) * rng.uniform(.4, 1)
    return y * 0.5
def coin(f=2200, dur=0.25):
    n = int(SR * dur); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.48 * t)) * np.exp(-t / 0.05)
def paper(dur=0.35): return whoosh(dur, 1200, 3000, 0.4)
def breath(dur=0.6): return whoosh(dur, 200, 700, 0.5)
k = st("keys"); add(k, bed(4.4, 500, 0.5), 0.3); add(k + 51 / 30, jingle(0.5), 0.08); add(k + 51 / 30, chip(800), 0.10); add(k + 98 / 30, chip(650), 0.10)
c = st("cat"); add(c, bed(1.3, 400, 0.4), 0.25); add(c + 6 / 30, chip(560), 0.10)
g = st("grave"); add(g, bed(1.2, 300, 0.6), 0.35); add(g + 11 / 30, chip(480), 0.10)
r = st("remove"); add(r, hum(5.8, 72), 0.10)
for fr in [74, 104, 128, 154]: add(r + fr / 30, breath(0.6), 0.10)
w = st("who"); add(w, bed(2.1, 260, 0.6), 0.35)
t = st("tokyo"); add(t, bed(5.3, 240, 0.6), 0.4)
y = st("treasury"); add(y + 17 / 30, chip(900), 0.07); add(y + 50 / 30, thump(80, 0.3), 0.12)
for i in range(4): add(y + (95 + 4 * i) / 30, coin(1800 + 120 * i, 0.22), 0.07)
add(y + 181 / 30, thump(90, 0.3), 0.14)
u = st("rub"); add(u, bed(7.9, 280, 0.6), 0.35); add(u + 158 / 30, paper(0.4), 0.08)
for i in range(6): add(u + (160 + 3 * i) / 30, tick(1700, 0.02), 0.05)
a = st("address"); add(a + 20 / 30, paper(0.3), 0.09); add(a + 44 / 30, paper(0.3), 0.09); add(a + 115 / 30, paper(0.3), 0.07); add(a + 147 / 30, paper(0.3), 0.07)
for i in range(5): add(a + (197 + 2.5 * i) / 30, tick(1300, 0.02), 0.08)
o = st("road"); add(o, bed(2.3, 260, 0.6), 0.35)
q = st("trees"); add(q + 100 / 30, paper(0.4), 0.08)
for i, fr in enumerate([131, 141, 151, 161, 171, 181, 203]): add(q + fr / 30, chip(500 + 40 * i), 0.07)
cl = st("catlook"); add(cl, bed(3.1, 400, 0.4), 0.25)
ti = st("title"); add(ti - 0.8, riser(1.6), 0.10); add(ti + 68 / 30 - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
