"""SFX for pn ch.1 «КТО СПИТ» (builder A; soft, sparse, low-passed; mix_audio.py keeps the bus ≥ 18 dB under the voice).
Usage: sfx_pn_c1.py <dur_s> <out.wav>. Cue times = chapter-local frames / 30 (word frames from people_now/words.json − 1617)."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("pn_c1"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]; ln = lambda n: (lambda v: v[1] - v[0])(S[[k for k, v in S.items() if v[2] == n][0]])
F = lambda c: c / 30
def chip(f=700): return pop(f, 0.08)
def num(): return thump(85, 0.3)
add(0, hit(0.9), 0.12)                                                   # card (after the c0 flash)
for c, fq in [(34, 760), (73, 700), (127, 520), (185, 480), (240, 820)]: add(F(c), chip(fq), 0.08)   # SP1 clocks
z = st("zones"); add(z + 1.0, whoosh(1.6, 300, 1400, 0.4), 0.05)
for c, fq in [(339, 620), (383, 760), (417, 520)]: add(F(c), chip(fq), 0.08)
add(st("window"), bed(ln("window"), 260, 0.6), 0.3)
for i in range(5): add(F(440 + 7 * i), tick(1600, 0.02), 0.04)
add(F(476), chip(560), 0.08); add(F(536), chip(700), 0.06); add(F(571), chip(820), 0.06)
add(st("model"), bed(ln("model"), 300, 0.6), 0.3); add(F(652), chip(600), 0.07); add(F(690), chip(760), 0.07)
add(F(675), whoosh(0.25, 2000, 800, 0.4), 0.05); add(F(712), whoosh(0.25, 2000, 800, 0.4), 0.05)
b = st("billion")
for i in range(12): add(b + i * 0.06, tick(2800 + 60 * i, 0.01), 0.02)
add(F(757), whoosh(0.5, 300, 900, 0.5), 0.05); add(F(777), num(), 0.12); add(F(867), chip(700), 0.07)
for i in range(12): add(F(945 + i), tick(2200, 0.012), 0.03)
add(F(1030), whoosh(0.9, 500, 1800, 0.5), 0.06); add(F(1080), num(), 0.12); add(F(1097), chip(620), 0.06); add(F(1119), chip(700), 0.06)
add(st("crowd"), bed(ln("crowd"), 500, 0.6), 0.32); add(F(1214), chip(640), 0.06)
add(F(1289), whoosh(0.35, 400, 1600, 0.5), 0.05); add(F(1326), num(), 0.11); add(F(1467), num(), 0.11); add(F(1367), chip(600), 0.05); add(F(1560), chip(820), 0.06)
add(st("russia"), bed(ln("russia"), 240, 0.6), 0.3); add(F(1668), chip(760), 0.08); add(F(1729), chip(520), 0.08)
for i in range(16): add(F(1815) + i * 0.13, tick(1500 + 30 * i, 0.02), 0.04)                   # SP5 the hands spin
add(F(1880), thump(70, 0.4), 0.09); add(F(2007), num(), 0.11)
for i in range(7): add(F(2009 + 2 * i), tick(2200, 0.012), 0.03)
add(F(2089), chip(600), 0.06); add(F(2105), chip(700), 0.06)
add(st("afternoon"), bed(ln("afternoon"), 600, 0.6), 0.32)
for i in range(10): add(F(2190) + i * 0.1, tick(1700, 0.02), 0.035)
add(F(2276), num(), 0.11); add(F(2278), chip(880), 0.06)
add(st("timelapse"), bed(ln("timelapse"), 300, 0.6), 0.3); add(F(2405), chip(600), 0.06)
add(F(2477), chip(640), 0.06); add(F(2655), whoosh(2.8, 200, 900, 0.6), 0.07)                   # SP6 the night runs
for i in range(24): add(F(2655) + i * 0.115, tick(1400 + 20 * i, 0.015), 0.025)
add(st("citynight"), bed(ln("citynight"), 260, 0.6), 0.3); add(F(2795), num(), 0.12)
add(F(2906), chip(900), 0.09); add(F(2952), chip(640), 0.06); add(F(2990), pop(1200, 0.06), 0.09)
e = st("subscribe") + ln("subscribe"); add(e - 1.6, riser(1.6), 0.10); add(e - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
