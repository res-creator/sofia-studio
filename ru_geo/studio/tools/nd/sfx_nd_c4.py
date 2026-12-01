"""SFX cue sheet for nd_c4 «ОДИН ИЗ СЕМИСОТ» (builder B; same palette as sfx_nd_c0.py: soft, low-passed, ≥ 18 dB under the voice via mix_audio.py).
Usage: sfx_nd_c4.py <dur_s> <out.wav>. Shot starts come from src/chapters/nd_c4/timeline.ts; offsets are shot-local frames / 30."""
import sys, numpy as np
from sfx_common import *  # noqa
def chip(f=700): return pop(f, 0.08)
def keyclick():
    a, b = tick(2400, 0.015), 0.5 * pop(300, 0.05); y = np.zeros(max(len(a), len(b))); y[:len(a)] += a; y[:len(b)] += b; return y
def coin(f=2200, dur=0.25):
    n = int(SR * dur); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.48 * t)) * np.exp(-t / 0.05)
def paper(dur=0.35): return whoosh(dur, 1200, 3000, 0.4)
def shimmer(t0, n=12):
    for i in range(n): add(t0 + i * 0.06, tick(3000 + 100 * i, 0.01), 0.02)
S = shots("nd_c4"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
add(st("room"), bed(1.6, 300, 0.6), 0.3)
p = st("plus1"); shimmer(p); add(p + 124 / 30, chip(900), 0.10); add(p + 188 / 30, thump(90, 0.3), 0.10)
add(st("crowd"), bed(2.8, 300, 0.6), 0.35)
h = st("harvard"); add(h, paper(0.4), 0.08); add(h + 94 / 30, chip(650), 0.07); shimmer(h + 172 / 30); add(h + 294 / 30, chip(900), 0.10); add(h + 317 / 30, thump(80, 0.3), 0.12)
w = st("wall"); add(w + 22 / 30, chip(600), 0.06); add(w + 136 / 30, whoosh(1.4, 300, 1500, 0.5), 0.10)
for i in range(3): add(w + (168 + 6 * i) / 30, chip(700 + 80 * i), 0.07)
add(w + 210 / 30, chip(820), 0.07); add(w + 272 / 30, paper(0.25), 0.06)
add(st("towers"), bed(1.5, 300, 0.5), 0.3)
b = st("blocks"); add(b + 16 / 30, chip(760), 0.09)
t = st("typing"); add(t, bed(3.0, 400, 0.4), 0.25)
for i in range(7): add(t + 0.2 + i * 0.3 + rng.uniform(0, 0.08), keyclick(), 0.05)
add(t + 15 / 30, thump(90, 0.3), 0.10)
r = st("rewrite")
for i in range(8): add(r + (1.5 * i) / 30, tick(1900, 0.012), 0.05)
for i in range(14): add(r + (14 + 1.2 * i) / 30, keyclick(), 0.035)
for i in range(12): add(r + (68 + 1.4 * i) / 30, keyclick(), 0.035)
add(r + 148 / 30, thump(70, 0.35), 0.10); add(r + 222 / 30, paper(0.25), 0.06)
add(st("why"), bed(1.0, 300, 0.5), 0.3)
hd = st("head")
for i in range(10): add(hd + (16 + 1.6 * i) / 30, tick(1900, 0.012), 0.05)
add(hd + 44 / 30, chip(500), 0.08); add(hd + 95 / 30, thump(80, 0.3), 0.08)
add(st("early"), bed(3.8, 300, 0.6), 0.35); add(st("early") + 88 / 30, paper(0.3), 0.05)
add(st("lunch"), bed(4.6, 350, 0.6), 0.35)
s = st("shake"); add(s, bed(3.2, 300, 0.5), 0.3); add(s + 36 / 30, chip(820), 0.07)
q = st("plus25"); add(q, bed(4.9, 350, 0.5), 0.3); add(q + 62 / 30, thump(90, 0.3), 0.12)
for i in range(3): add(q + (64 + 4 * i) / 30, coin(1900 + 150 * i, 0.22), 0.05)
f = st("self"); add(f + 49 / 30, chip(600), 0.07); add(f + 74 / 30, paper(0.25), 0.06); add(f + 80 / 30, chip(700), 0.08); add(f + 100 / 30, chip(900), 0.09)
add(st("finish"), bed(2.8, 300, 0.6), 0.35)
y = st("stayed"); shimmer(y); add(y + 38 / 30, chip(800), 0.08); add(y + 90 / 30, chip(650), 0.08)
end = S["4.18"][1]; add(end - 0.8, riser(1.6), 0.10); add(end - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
