"""SFX cue sheet for the cl cold open (synthesized, soft, low-passed; level vs voice set in tools/cl/mix_audio.py, ≥ 18 dB under it).
Usage: sfx_cl_c0.py <dur_s> <out.wav>. Episode sounds (calm money film, nothing loud): `chip` = soft tick when a chip/tag lands,
`snap` = a soft twang when something fails (terminal «НЕТ СВЯЗИ», ✕), `beep` = a terminal key/tap beep, `num` = low thump under a big
number, `paper` = receipt/slip print rustle, `sigh` = a soft breathy exhale (the queue), `bed` = store/city ambience, `hum` = fluorescent
store hum. Template for sfx_cl_cN.py. The only riser/hit is under the chapter flash. Slips of the ЧЕК HUD: `paper` at every CHEQUE event."""
import sys
from sfx_common import *  # noqa
S = shots("cl_c0"); st = lambda n: S[[k for k, v in S.items() if v[2] == n][0]][0]
def chip(f=700): return pop(f, 0.08)
def num(): return thump(85, 0.3)
def snap(): return twang(900, 0.35)
def beep(f=1800): return pop(f, 0.12)
def paper(dur=0.5): return crackle(dur, 260)
def sigh(dur=1.1):
    n = int(SR * dur); t = np.linspace(0, 1, n)
    return lp(lp(rng.standard_normal(n), 900), 900) * np.sin(np.pi * t) ** 2 * 3.0
b = st("basket"); add(b, hum(3.3, 120), 0.10); add(b, bed(3.3, 500, 0.6), 0.25); add(b + 30 / 30, chip(620), 0.05)
t = st("till"); add(t + 22 / 30, beep(1700), 0.06); add(t + 26 / 30, beep(2100), 0.04)
for i in range(5): add(t + (34 + 5 * i) / 30, tick(2800, 0.012), 0.02)
add(t + 62 / 30, snap(), 0.08); add(t + 62 / 30, beep(600), 0.05)
q = st("queue"); add(q, bed(2.0, 500, 0.6), 0.3); add(q + 17 / 30, sigh(1.1), 0.12)
p = st("phone"); add(p + 56 / 30, snap(), 0.07); add(p + 93 / 30, chip(820), 0.06); add(p + 123 / 30, snap(), 0.08); add(p + 123 / 30, thump(55, 0.4), 0.08)
add(330 / 30, paper(0.4), 0.05); add(365 / 30, paper(0.6), 0.07)                      # ЧЕК HUD lands, first slip
s = st("spain"); add(s, bed(7.1, 350, 0.6), 0.3); add(s + 23 / 30, num(), 0.12); add(s + 131 / 30, thump(45, 0.6), 0.12)
add(s + 131 / 30, whoosh(0.5, 2000, 300, 0.4), 0.05); add(s + 177 / 30, chip(520), 0.06)
o = st("stopped")
for fr in (50, 73, 134): add(o + fr / 30, snap(), 0.06)
add(o + 48 / 30, chip(600), 0.05)
w = st("sweden"); add(w, bed(6.0, 300, 0.6), 0.3); add(w + 16 / 30, chip(700), 0.06); add(w + 34 / 30, chip(560), 0.06)
r = st("bars"); add(r + 0.05, num(), 0.10); add(r + 96 / 30, num(), 0.10)
e = st("envelope"); add(e + 4 / 30, paper(0.5), 0.06); add(e + 117 / 30, num(), 0.12); add(e + 174 / 30, chip(760), 0.06)
y = st("why"); add(y, bed(5.2, 300, 0.6), 0.3); add(y + 68 / 30, chip(620), 0.06); add(y + 125 / 30, num(), 0.10)
u = st("russia"); add(u, bed(4.7, 600, 0.6), 0.3); add(u + 63 / 30, chip(700), 0.06); add(u + 74 / 30, num(), 0.12)
c = st("calc"); add(c + 24 / 30, paper(0.7), 0.06); add(c + 69 / 30, chip(620), 0.05); add(c + 160 / 30, whoosh(0.6, 400, 1800, 0.5), 0.06)
for fr in (196, 223, 250, 277, 304): add(c + fr / 30, beep(1500 + fr), 0.04)
add(c + 309 / 30, num(), 0.12)
ti = st("title"); add(ti - 0.8, riser(1.6), 0.10); add(ti + 66 / 30 - 0.03, hit(0.9), 0.2)
write(sys.argv[2])
