"""SFX cue sheet for io ch.2 «07:00 · КАК ДОБРАТЬСЯ» (builder A; soft synth, ≥ 18 dB under the voice in mix_audio.py).
Usage: sfx_io_c2.py <dur_s> <out.wav>. ft(F) = chapter-local seconds of a FILM frame (words.json)."""
import sys
from sfx_common import *  # noqa
FROM = 3370; ft = lambda F: (F - FROM) / 30.0
S = shots("io_c2"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def chip(f=700): return pop(f, 0.08)
def ok(): return pop(1300, 0.07)
def num(): return thump(85, 0.3)
def snap(): return twang(1100, 0.35)
add(0, hit(0.8), 0.12)
add(st("alarm"), bed(1.6, 400, 0.5), 0.2)
for i in range(3): add(st("alarm") + 0.1 + i * 0.25, tick(2600, 0.03), 0.03)   # the alarm ticks
add(ft(3491), chip(480), 0.05); add(ft(3518), chip(700), 0.05); add(ft(3532), snap(), 0.06); add(ft(3571), snap(), 0.06)
add(st("coffee"), bed(4.3, 500, 0.5), 0.2); add(ft(3632), chip(700), 0.05); add(ft(3703), snap(), 0.06)
add(st("courier"), bed(3.4, 600, 0.6), 0.25); add(st("idlebike"), bed(4.1, 700, 0.5), 0.22); add(ft(3910), chip(620), 0.05)
add(st("highway"), bed(2.3, 300, 0.7), 0.28)
add(ft(4039), chip(800), 0.05); add(ft(4107), snap(), 0.06); add(ft(4139), ok(), 0.05); add(ft(4216), chip(900), 0.06); add(ft(4246), chip(500), 0.05)
add(st("fog"), bed(3.6, 250, 0.7), 0.3)
add(ft(4415), whoosh(0.5, 400, 2000, 0.5), 0.05); add(ft(4460), ok(), 0.06)
add(st("taxis"), bed(3.2, 500, 0.6), 0.28); add(st("cash"), bed(2.6, 500, 0.6), 0.25); add(ft(4645), chip(900), 0.06)
add(st("walk"), bed(4.9, 600, 0.6), 0.25); add(ft(4688), num(), 0.08); add(ft(4754), chip(700), 0.05); add(ft(4777), chip(560), 0.05)
s = st("subscribe")
for i in range(10): add(s + 0.2 + i * 0.5, tick(2400, 0.01), 0.015)            # terminal keeps thinking
add(ft(4943), pop(1000, 0.1), 0.07); add(ft(4947), ok(), 0.05)
add(st("morning"), bed(2.2, 700, 0.5), 0.25); add(st("morning") + 66 / 30 - 0.9, riser(1.6), 0.08)
write(sys.argv[2])
