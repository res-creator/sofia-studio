"""SFX cue sheet for fb chapter 1 «ТРЕТЬ ДРУЖБ ЗА ПОЛГОДА» (Builder A; same palette as sfx_fb_c0.py: soft glass `thread`, muted `snap`,
quiet ticks, low beds; level vs voice set in mix_audio.py, ≥ 18 dB under it). Usage: sfx_fb_c1.py <dur_s> <out.wav>"""
import sys, numpy as np
from sfx_common import *  # noqa
S = shots("fb_c1"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def thread(f=880, dur=0.5):
    n = int(SR * dur); t = np.arange(n) / SR; g = f * (1 + 0.25 * np.minimum(1, t / 0.12))
    y = np.sin(2 * np.pi * np.cumsum(g) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(g) / SR)
    return y * env(n, 0.02, dur * 0.5, 3.0)
def snap(f=180, dur=0.4):
    n = int(SR * dur); t = np.arange(n) / SR
    return lp(np.sin(2 * np.pi * f * t) * np.exp(-t / 0.07) + 0.4 * rng.standard_normal(n) * np.exp(-t / 0.01), 1500)
add(0.0, hit(0.9), 0.18)                                                        # card flash
b = st("boxes"); add(b, bed(2.5, 400, 0.5), 0.35); add(b + 0.6, thump(90, 0.3), 0.12)   # a box set down
h = st("hallway"); add(h, hum(4.2, 60), 0.25)
for k in range(2): add(h + (30 + 6 * k) / 30, thread(700 + 80 * k, 0.4), 0.10)
d = st("dorm"); add(d, bed(4.7, 300, 0.4), 0.3)
for k in range(24): add(d + 0.07 + k * 0.08, tick(1600 + 30 * (k % 5), 0.02), 0.05)        # windows light / counter
add(d + 80 / 30, whoosh(1.4, 300, 900, 0.5), 0.10)                               # nodes lift off
y = st("young")
for k in range(8): add(y + 2.0 + k * 0.35, thread(820 + 50 * (k % 4), 0.35), 0.07)
add(y + 36 / 30, pop(700, 0.12), 0.18)                                           # 18 лет
f = st("fast"); add(f, bed(7.1, 600, 0.5), 0.35)
for k in range(17): add(f + (14 + 12 * k) / 30, thread(950 + 60 * (k % 3), 0.25) if k % 2 == 0 else snap(170 + 15 * (k % 3), 0.3), 0.09)
s = st("survey"); add(s, bed(5.3, 500, 0.4), 0.25)
for k in range(6): add(s + (40 + 9 * k) / 30, tick(1300, 0.025), 0.10)
fr = st("friends"); add(fr, bed(4.2, 700, 0.5), 0.35)
for k in range(3): add(fr + (16 + 6 * k) / 30, thread(880 + 60 * k, 0.45), 0.10)
for n_ in ("lunch", "cinema", "evening"): add(st(n_), pop(600, 0.08), 0.12)
o = st("oneway"); add(o, bed(8.2, 250, 0.4), 0.25)
add(o + 108 / 30, thread(520, 0.8), 0.12)                                         # one-way arrow
add(o + 196 / 30, thump(70, 0.35), 0.15)                                          # НЕ ЗАСЧИТАНО
n = st("network"); add(n, bed(11.5, 220, 0.4), 0.3)
for k in range(30): add(n + 1.3 + k * 0.035, tick(1500 + 37 * (k % 7), 0.02), 0.04)          # counter 591
for k in range(12): add(n + (136 + 3.4 * k) / 30, snap(160 + 12 * (k % 4), 0.35), 0.14)      # −181 snaps
for k in range(10): add(n + (200 + 6 * k) / 30, thread(980 + 50 * (k % 4), 0.35), 0.08)      # +151 forms
g = st("string"); add(g, bed(3.0, 800, 0.5), 0.3); add(g + 20 / 30, snap(200, 0.3), 0.10); add(g + 52 / 30, thread(660, 0.6), 0.10)
w = st("window"); add(w, bed(3.4, 500, 0.4), 0.3); add(w + 22 / 30, thread(900, 0.6), 0.10)
u = st("subscribe"); add(u, bed(10.9, 250, 0.3), 0.25)
add(u + 92 / 30, thread(600, 0.7), 0.12)                                           # arrow КАНАЛ → ВЫ
add(u + 228 / 30, pop(900, 0.1), 0.20); add(u + 230 / 30, thread(1100, 0.8), 0.14)   # click → взаимно
end = S["1.16"][1]; add(end - 0.8, riser(1.6), 0.10)
write(sys.argv[2])
