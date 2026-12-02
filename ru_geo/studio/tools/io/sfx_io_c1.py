"""SFX cue sheet for io ch.1 «00:00 · ТИШИНА» (builder A; synthesized, soft; level vs voice in tools/io/mix_audio.py, ≥ 18 dB under it).
Usage: sfx_io_c1.py <dur_s> <out.wav>. Cues sit on the same FILM frames as the scenes (words.json); ft(F) = chapter-local seconds.
Sounds as sfx_io_c0.py: chip / snap / ok / num / tick / hum / bed. MUSIC PAUSE (film 3150–3370): beds only. Riser/hit only under the flash."""
import sys
from sfx_common import *  # noqa
FROM = 1594; ft = lambda F: (F - FROM) / 30.0
S = shots("io_c1"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def chip(f=700): return pop(f, 0.08)
def ok(): return pop(1300, 0.07)
def num(): return thump(85, 0.3)
def snap(): return twang(1100, 0.35)
add(0, hit(0.8), 0.12)                                                   # card lands (under the flash from c0)
add(st("phone"), bed(3.5, 250, 0.4), 0.15)
for i in range(4): add(ft(1652) + i * 0.13, tick(2200, 0.015), 0.02)      # the feed scrolls …
add(ft(1665), chip(520), 0.06); add(ft(1712), snap(), 0.06)              # … freezes; «не отправлено»
add(st("sleepcity"), bed(3.8, 260, 0.6), 0.28)
add(ft(1846), whoosh(0.4, 600, 2200, 0.5), 0.05); add(ft(1894), num(), 0.12)
add(st("phones"), bed(3.4, 300, 0.5), 0.2); add(ft(1961), chip(760), 0.05)
add(st("fixers"), bed(3.5, 400, 0.4), 0.15); add(ft(2064), chip(640), 0.05)
o = st("outage"); add(o, hum(6.6, 90), 0.08); add(ft(2165), chip(700), 0.05)
for i in range(6): add(ft(2280) + i * 7 / 30, tick(1800 - i * 120, 0.02), 0.03)
add(ft(2329), num(), 0.12)
add(st("cableout"), hum(3.7, 110), 0.22); add(ft(2407), snap(), 0.07); add(ft(2407), thump(55, 0.4), 0.06)
add(st("tools"), hum(4.6, 90), 0.08); add(ft(2494), chip(620), 0.05); add(ft(2579), snap(), 0.08)
add(st("drive"), bed(2.4, 220, 0.7), 0.3); add(ft(2618), chip(560), 0.05)
add(st("fence"), bed(2.3, 500, 0.5), 0.2); add(ft(2702), chip(520), 0.05); add(ft(2731), chip(700), 0.05)
add(st("turnstile"), bed(2.0, 400, 0.5), 0.18); add(ft(2755), chip(740), 0.05); add(ft(2782), clank(0.6), 0.03)
l = st("loop"); add(l, hum(8.6, 80), 0.06); add(ft(2919), chip(480), 0.06)
add(ft(2975), chip(700), 0.05); add(ft(3027), chip(820), 0.05); add(ft(3042), snap(), 0.07)
for i in range(6): add(ft(3045) + i * 0.4, tick(2400, 0.012), 0.015)
add(st("cityeve"), bed(3.0, 300, 0.6), 0.28)
add(st("dawn"), bed(2.5, 600, 0.5), 0.25); add(st("blocks"), bed(2.3, 700, 0.5), 0.25); add(st("street"), bed(2.3, 700, 0.5), 0.25)  # music pause: beds only
t = st("street"); add(t + 68 / 30 - 0.9, riser(1.6), 0.08)
write(sys.argv[2])
