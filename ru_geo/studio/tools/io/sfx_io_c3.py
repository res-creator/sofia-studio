"""SFX cue sheet for io ch.3 «09:00 · КАРТА НЕ ПРОХОДИТ» (builder A; soft synth, ≥ 18 dB under the voice in mix_audio.py).
Usage: sfx_io_c3.py <dur_s> <out.wav>. ft(F) = chapter-local seconds of a FILM frame (words.json)."""
import sys
from sfx_common import *  # noqa
FROM = 5061; ft = lambda F: (F - FROM) / 30.0
S = shots("io_c3"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def chip(f=700): return pop(f, 0.08)
def ok(): return pop(1300, 0.07)
def num(): return thump(85, 0.3)
def snap(): return twang(1100, 0.35)
add(0, hit(0.8), 0.12)
add(st("madrid"), bed(3.0, 600, 0.6), 0.28); add(ft(5107), num(), 0.12)
add(st("street"), bed(4.5, 500, 0.6), 0.25); add(ft(5215), chip(480), 0.05); add(ft(5298), chip(440), 0.05)
add(st("taxi"), bed(3.9, 500, 0.6), 0.25); add(st("taxinight"), bed(4.3, 400, 0.6), 0.25); add(ft(5445), snap(), 0.05); add(ft(5479), chip(800), 0.05)
add(st("cardtap"), bed(2.9, 700, 0.5), 0.22); add(ft(5594), pop(1400, 0.05), 0.05)
for i in range(8): add(ft(5651) + i * 0.2, tick(2400, 0.01), 0.015)
add(ft(5702), snap(), 0.08); add(ft(5737), chip(700), 0.05); add(ft(5767), whoosh(0.4, 500, 2000, 0.5), 0.04)
add(st("supermarket"), bed(3.3, 700, 0.5), 0.22); add(ft(5833), ok(), 0.05)
add(st("smallshop"), bed(2.8, 700, 0.5), 0.22); add(ft(5931), chip(500), 0.05)
for i in range(5): add(ft(6070) + i, tick(2000, 0.02), 0.03)            # one tick per second of the grid
add(ft(6113), num(), 0.12)
add(st("shoppers"), bed(4.5, 600, 0.6), 0.25); add(ft(6217), num(), 0.12)
add(ft(6368), chip(700), 0.05); add(ft(6410), chip(760), 0.05); add(ft(6466), snap(), 0.06); add(ft(6470), snap(), 0.05)
add(st("tap2"), bed(2.3, 700, 0.5), 0.2)
add(ft(6641), chip(700), 0.05); add(ft(6681), chip(760), 0.05); add(ft(6758), snap(), 0.09); add(ft(6758), thump(55, 0.4), 0.06)
add(ft(6783), chip(900), 0.05); add(ft(6844), ok(), 0.05); add(ft(6883), chip(600), 0.05)
add(st("bigstore"), bed(4.4, 600, 0.6), 0.25)
add(ft(7112), num(), 0.12)
add(st("closed"), bed(4.8, 250, 0.6), 0.25); add(ft(7198), chip(440), 0.05); add(ft(7253), chip(420), 0.05)
add(ft(7367), ok(), 0.05); add(ft(7411), chip(600), 0.05); add(ft(7438), snap(), 0.09)
add(st("cash"), bed(4.3, 600, 0.5), 0.2)
for i in range(6): add(ft(7639) + i * 0.2, tick(2400, 0.01), 0.015)
add(ft(7666), snap(), 0.08)
add(st("pavement"), bed(6.8, 600, 0.6), 0.25); add(ft(7752), num(), 0.06); add(ft(7752), pop(1500, 0.12), 0.05)
add(st("pavement") + 203 / 30 - 0.9, riser(1.6), 0.08)
write(sys.argv[2])
