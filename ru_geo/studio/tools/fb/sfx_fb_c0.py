"""SFX cue sheet for the fb cold open (synthesized, soft, low-passed; level vs voice set in tools/fb/mix_audio.py, ≥ 18 dB under it).
Usage: sfx_fb_c0.py <dur_s> <out.wav>. Episode sounds: `thread` = a soft rising glass tone when a friendship thread forms,
`snap` = a muted low pluck when a thread breaks, quiet ticks for counters, hushes of air under real footage. No loud whooshes; the
only hit is under the flash into the chapter card."""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("fb_c0"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def thread(f=880, dur=0.5):                                   # a thread forms: soft sine glide up + octave shimmer
    n = int(SR * dur); t = np.arange(n) / SR; g = f * (1 + 0.25 * np.minimum(1, t / 0.12))
    y = np.sin(2 * np.pi * np.cumsum(g) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(g) / SR)
    return y * env(n, 0.02, dur * 0.5, 3.0)
def snap(f=180, dur=0.4):                                     # a thread breaks: muted pluck
    n = int(SR * dur); t = np.arange(n) / SR
    return lp(np.sin(2 * np.pi * f * t) * np.exp(-t / 0.07) + 0.4 * rng.standard_normal(n) * np.exp(-t / 0.01), 1500)
p = st("pair"); add(p, bed(6.2, 500, 0.5), 0.45)                                   # campus air
add(p + 100 / 30, thread(660, 0.6), 0.16)                                          # ghost thread «ДРУЖАТ?»
for k in range(3): add(p + (146 + 8 * k) / 30, tick(1200, 0.02), 0.06)              # flicker
c = st("crowdNet"); add(c, bed(5.7, 300, 0.6), 0.45)                                # crowd hush
for k in range(3): add(c + (46 + 5 * k) / 30, thread(740 + 60 * k, 0.4), 0.10)
for k in range(3): add(c + (80 + 6 * k) / 30, thread(990 + 80 * k, 0.5), 0.15)      # ghosts come true
add(c + 110 / 30, pop(700, 0.12), 0.2)                                              # × 2,8
q = st("pairs")
for k in range(7): add(q + (28 + 6 * k) / 30, thread(1050 + 40 * k, 0.35), 0.12)    # seven pairs light
w = st("window"); add(w, bed(3.7, 700, 0.4), 0.35)
add(w + 60 / 30, thread(880, 0.5), 0.12); add(w + 74 / 30, thread(990, 0.5), 0.12)
r = st("rain"); add(r, bed(5.5, 2200, 0.7), 0.35)                                   # rain hiss (low-passed later)
add(r + 50 / 30, pop(520, 0.12), 0.15)
s = st("study"); add(s, bed(5.9, 800, 0.5), 0.4)                                    # leaves in the wind
add(s + 60 / 30, whoosh(0.5, 300, 900, 0.5), 0.08)                                  # paper card slides in
n = st("network"); add(n, bed(8.5, 220, 0.4), 0.3)
for k in range(26): add(n + 0.2 + k * 0.14, tick(1500 + 37 * (k % 7), 0.02), 0.05)  # counter / nodes appearing
for k in range(10): add(n + (168 + 6 * k) / 30, snap(160 + 12 * (k % 4), 0.35), 0.16) # threads snap
h = st("harder"); add(h, bed(5.9, 300, 0.6), 0.45)
for k in range(4): add(h + (70 + 9 * k) / 30, thread(900 + 50 * k, 0.4), 0.10)
k0 = st("checklist"); add(k0, bed(10.2, 400, 0.4), 0.3)
for k in range(6): add(k0 + 0.3 + k * 0.33, tick(3000, 0.015), 0.04)                 # pencil scratches
add(k0 + 48 / 30, whoosh(0.5, 300, 900, 0.5), 0.10)                                 # card lands
for k in range(4): add(k0 + (84 + 6 * k) / 30, tick(1300, 0.02), 0.10)
add(k0 + 142 / 30, whoosh(0.25, 500, 1500), 0.08); add(k0 + 170 / 30, whoosh(0.25, 500, 1500), 0.08)   # marker strikes
t = st("title"); add(t - 0.8, riser(1.6), 0.12); add(t + 62 / 30 - 0.03, hit(0.9), 0.22)          # flash into the card
write(sys.argv[2])
