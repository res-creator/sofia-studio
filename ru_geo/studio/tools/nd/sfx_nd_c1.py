"""SFX for nd ch.1 «БУМАЖНЫЙ ПОТОЛОК» (builder A; soft, sparse; level set by mix_audio.py ≥ 18 dB under the voice). Usage: sfx_nd_c1.py <dur_s> <out.wav>
Cue times: shot starts from the chapter timeline + film-second word times (T(t) = film s − chapter start)."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("nd_c1"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]; ln = lambda n: (lambda v: v[1] - v[0])(S[[k for k, v in S.items() if v[2] == n][0]])
T = lambda t: t - 1962 / 30
def chip(f=700): return pop(f, 0.08)
def keyclick():
    a, b = tick(2400, 0.015), 0.5 * pop(300, 0.05); y = np.zeros(max(len(a), len(b))); y[:len(a)] += a; y[:len(b)] += b; return y
def paper(dur=0.35): return whoosh(dur, 1200, 3000, 0.4)
add(st("card"), hit(0.9), 0.12)
add(st("crowd"), bed(ln("crowd"), 400, 0.6), 0.35)
d = st("dots")
for i in range(10): add(d + i * 0.05, tick(3000 + 80 * i, 0.01), 0.02)
add(T(68.82), chip(900), 0.09)
add(st("door"), bed(ln("door"), 260, 0.6), 0.35); add(T(75.4), thump(70, 0.4), 0.10)
add(T(79.06) + 0.33, thump(80, 0.35), 0.13); add(T(79.96), chip(520), 0.07)
add(st("racks"), bed(ln("racks"), 300, 0.6), 0.3)
add(st("plan"), paper(0.4), 0.06)
add(st("forklift"), bed(ln("forklift") + ln("trucks"), 350, 0.6), 0.3); add(st("trucks"), whoosh(0.6, 300, 1400, 0.5), 0.06)
add(T(89.72), chip(520), 0.08); add(T(94.66), chip(620), 0.08)
add(st("aisle"), bed(ln("aisle"), 300, 0.5), 0.25)
a = st("ads"); add(a, paper(0.4), 0.07)
for i in range(3): add(T(101.82) + i * 7 / 30, chip(480 + 40 * i), 0.08)
add(T(102.96), thump(90, 0.3), 0.08)
for i in range(10): add(T(105.2) + i * 1.8 / 30, tick(1900, 0.012), 0.05)
add(st("capitol"), bed(ln("capitol"), 300, 0.6), 0.3); add(T(106.38), chip(700), 0.07)
add(T(109.54), chip(900), 0.10)
for i in range(23): add(T(114.98) + (4 + i * 3.6) / 30, tick(1500 + 40 * i, 0.02), 0.04)
add(T(118.06), thump(85, 0.3), 0.10)
for n in ["lobby", "server", "hall"]: add(st(n), bed(ln(n), 350, 0.5), 0.25); add(st(n) + 2 / 30, chip(650), 0.06)
add(st("window"), bed(ln("window"), 280, 0.6), 0.3)
c = st("channel"); add(c, paper(0.45), 0.08); add(T(131.2), chip(520), 0.07); add(T(133.82), paper(0.25), 0.08)
add(T(134.96), pop(1000, 0.1), 0.09); add(T(135.86), keyclick(), 0.10)
s = st("street"); add(s, bed(ln("street"), 400, 0.6), 0.3); add(s + ln("street") - 0.8, riser(0.9), 0.08)
write(sys.argv[2])
