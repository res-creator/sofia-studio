"""SFX cue sheet for the as cold open (synthesized, soft, low-passed; level vs voice set in tools/as/mix_audio.py, ≥ 18 dB under it).
Usage: sfx_as_c0.py <dur_s> <out.wav>. Episode sounds: `chime` = soft two-note notification (our own, not any phone's), `fill` = a rising
glassy shimmer while the token meter fills, `burn` = a quiet ember crackle + low hush when tokens burn, `coin` = small metallic tap,
ticks for counters, paper swish for price tags. No loud whooshes; the only hit is under the flash into the chapter card."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("as_c0"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def chime(f=1320, dur=0.7):
    n = int(SR * dur); t = np.arange(n) / SR; h = n // 3
    y = np.sin(2 * np.pi * f * t) * env(n, 0.005, 0.25, 3.0); y[h:] += 0.8 * np.sin(2 * np.pi * f * 1.5 * t[:n - h]) * env(n - h, 0.005, 0.3, 3.0)
    return y
def fill(dur=1.4, f0=500, f1=1400):
    n = int(SR * dur); t = np.linspace(0, 1, n); g = f0 + (f1 - f0) * t ** 1.5
    return (np.sin(2 * np.pi * np.cumsum(g) / SR) + 0.35 * np.sin(4 * np.pi * np.cumsum(g) / SR)) * np.sin(np.pi * np.minimum(t * 1.1, 1)) ** 2
def coin(f=2400, dur=0.25):
    n = int(SR * dur); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.48 * t)) * np.exp(-t / 0.05)
w = st("wake"); add(w, bed(6.8, 500, 0.5), 0.35)                                    # room air
add(w + 162 / 30, chime(1320, 0.7), 0.16)                                          # notification card
m = st("meter"); add(m + 10 / 30, whoosh(0.25, 500, 1500), 0.08)                    # strike on «рубли»
add(m + 22 / 30, fill(1.4, 500, 1400), 0.12)
for k in range(14): add(m + (22 + 3 * k) / 30, tick(1800 + 40 * k, 0.02), 0.05)     # counter rolls
p = st("price"); add(p, bed(6.0, 900, 0.4), 0.3)                                    # soft keyboard room
for k in range(10): add(p + 0.2 + k * 0.31, tick(3200, 0.012), 0.05)                # key taps
add(p + 98 / 30, whoosh(0.4, 300, 900, 0.5), 0.08); add(p + 136 / 30, thump(90, 0.3), 0.18)   # tag swings in, stamp
r = st("read"); add(r, bed(4.7, 300, 0.4), 0.3)
for k in range(8): add(r + (98 + 3 * k) / 30, tick(1500, 0.02), 0.05)
s = st("shanghai"); add(s, bed(6.6, 250, 0.6), 0.4)                                 # distant city
b = st("balance")
for k in range(8): add(b + (76 + 3 * k) / 30, coin(2000 + 90 * k, 0.2), 0.07)       # tokens land on the pan
add(b + 172 / 30, pop(700, 0.1), 0.12); add(b + 211 / 30, pop(900, 0.1), 0.12)
q = st("stipend"); add(q, bed(3.4, 600, 0.5), 0.35); add(q + 26 / 30, whoosh(0.4, 300, 900, 0.5), 0.07)
u = st("burn"); add(u, bed(3.6, 220, 0.5), 0.35); add(u + 36 / 30, crackle(2.2, 160), 0.10)
sc = st("school"); add(sc, bed(3.0, 700, 0.4), 0.3); add(sc + 20 / 30, pop(1100, 0.08), 0.08); add(sc + 44 / 30, chime(990, 0.5), 0.08)
bb = st("bars"); add(bb + 8 / 30, fill(0.8, 400, 900), 0.08)
t = st("test"); add(t + 12 / 30, fill(0.9, 900, 300), 0.08)                          # bar sinks
ti = st("title"); add(ti - 0.8, riser(1.6), 0.12); add(ti + 56 / 30 - 0.03, hit(0.9), 0.22)   # flash into the card
write(sys.argv[2])
