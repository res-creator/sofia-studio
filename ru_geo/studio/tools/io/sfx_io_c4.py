"""SFX cue sheet for io ch.4 «11:00 · АЭРОПОРТ И БОЛЬНИЦА» (builder A; soft synth, ≥ 18 dB under the voice in mix_audio.py).
Usage: sfx_io_c4.py <dur_s> <out.wav>. ft(F) = chapter-local seconds of a FILM frame (words.json). MUSIC PAUSE (film 10263–10482): beds only."""
import sys
from sfx_common import *  # noqa
FROM = 7927; ft = lambda F: (F - FROM) / 30.0
S = shots("io_c4"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def chip(f=700): return pop(f, 0.08)
def ok(): return pop(1300, 0.07)
def num(): return thump(85, 0.3)
def snap(): return twang(1100, 0.35)
add(0, hit(0.8), 0.12)
add(st("airport"), bed(5.2, 600, 0.6), 0.28); add(ft(8066), chip(700), 0.05)
add(st("office"), bed(2.6, 700, 0.5), 0.22); add(ft(8166), ok(), 0.05)
add(st("update"), hum(9.4, 90), 0.07); add(ft(8192), chip(700), 0.05); add(ft(8305), chip(760), 0.05); add(ft(8323), snap(), 0.06)
for i in range(10): add(ft(8360) + i * 0.2, tick(1600 + 60 * i, 0.02), 0.03)
add(ft(8398), num(), 0.12)
add(st("queue"), bed(2.5, 600, 0.6), 0.25)
add(st("handwrite"), bed(4.5, 900, 0.4), 0.15)
for i in range(8): add(ft(8545) + 0.5 + i * 0.35, crackle(0.25, 120), 0.02)          # pencil on paper
for i in range(7): add(st("pass") + (6 + i * 10) / 30, crackle(0.3, 120), 0.02)
add(ft(8713), chip(700), 0.05); add(ft(8780), chip(820), 0.05)
add(st("planes"), bed(3.5, 400, 0.7), 0.28)
for i in range(7): add(ft(8969) + i * 5 / 30, tick(1500, 0.03), 0.03)
add(ft(8979), num(), 0.12); add(ft(9089), num(), 0.12)
add(st("takeoff"), bed(3.9, 300, 0.8), 0.3); add(ft(9158), ok(), 0.05)
add(st("crew"), bed(4.8, 500, 0.5), 0.22); add(ft(9265), chip(480), 0.05)
add(st("clinic"), hum(5.9, 60), 0.08); add(st("clinic"), bed(5.9, 400, 0.4), 0.18); add(ft(9407), chip(700), 0.05); add(ft(9492), chip(480), 0.05)
add(ft(9571), num(), 0.12); add(ft(9619), chip(800), 0.05); add(ft(9691), ok(), 0.05)
add(st("records"), bed(5.2, 700, 0.4), 0.15)
for F in (9725, 9770, 9808): add(ft(F), chip(760), 0.05)
for F in (9825, 9829, 9833): add(ft(F), snap(), 0.04)
add(st("doctor"), bed(5.9, 600, 0.4), 0.15); add(ft(10026), ok(), 0.05)
add(st("phone"), bed(3.7, 600, 0.4), 0.15); add(ft(10109), pop(900, 0.1), 0.04); add(ft(10128), ok(), 0.05)
add(st("towers"), bed(3.6, 700, 0.6), 0.25)
add(st("glass"), bed(2.3, 800, 0.5), 0.25); add(st("clouds"), bed(2.3, 800, 0.5), 0.25); add(st("roofs"), bed(2.4, 700, 0.5), 0.25)   # music pause: beds only
add(st("roofs") + 72 / 30 - 0.9, riser(1.6), 0.08)
write(sys.argv[2])
