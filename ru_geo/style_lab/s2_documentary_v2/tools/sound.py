"""Sound design for s2_documentary_v2, synthesised (numpy/scipy): python3 -I tools/sound.py out.wav
room tone + candle; quill scratch; a soft low swell into the match cut; space air; glass ring and lamp hum; paper
unrolling (crackle); pen ticks for the outlines; paper lift / glide / landing thud; one bell on ×14; burn crackle; low
closing chord."""
import sys, wave
import numpy as np
from scipy import signal
SR, DUR = 48000, 32.6
n = int(SR * DUR); t = np.arange(n) / SR; rng = np.random.default_rng(5)
def env(a, b, c, d):
    e = np.zeros(n); e[(t >= b) & (t <= c)] = 1
    r = (t > a) & (t < b); e[r] = .5 - .5 * np.cos(np.pi * (t[r] - a) / (b - a))
    f = (t > c) & (t < d); e[f] = .5 + .5 * np.cos(np.pi * (t[f] - c) / (d - c)); return e
def bp(x, lo, hi, o=2): return signal.sosfilt(signal.butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return signal.sosfilt(signal.butter(o, f, 'low', fs=SR, output='sos'), x)
N = lambda: rng.standard_normal(n)
L = np.zeros(n); R = np.zeros(n)
def put(x, pan=0.):
    global L, R; L += x * (1 - pan) ** .5 * 1.0; R += x * (1 + pan) ** .5 * 1.0
# room (desk) 0-6: warm low room tone, candle flutter
room = lp(N(), 400) * .05 * (1 + .3 * np.sin(2 * np.pi * 3.1 * t) * np.sin(2 * np.pi * .7 * t)) * env(0, 1, 5.6, 6.1)
put(room)
# quill on paper 0.5-2.9: scratchy band noise with stroke rhythm
q = bp(N(), 2200, 7500) * (.6 + .4 * np.abs(np.sin(2 * np.pi * 4.2 * t))) * env(.45, .6, 2.8, 3.0) * .035
put(q, .2)
# swell into the cut + air of space
sw = lp(N(), 600) * env(4.4, 5.95, 5.96, 6.6) * .09; put(sw)
pad = sum(a * np.sin(2 * np.pi * f * t + p) for f, a, p in [(55, .5, 0), (55.25, .4, 1), (82.4, .3, 2), (110.1, .16, .5), (164.8, .06, 1.3)])
pad *= .5 + .5 * np.sin(2 * np.pi * t / 9.0) ** 2
put(pad * .075 * env(5.9, 7.5, 31.0, 32.6))
put(lp(N(), 1200) * .03 * env(5.9, 7, 15.5, 17))
# glass ring as the Earth becomes glass, lamp hum
tg = t - 9.4; m = tg > 0; ring = np.zeros(n)
for f, a, d in [(1244.5, .5, 1.2), (1867, .25, 1.6), (2489, .12, 2.2), (622.3, .2, .9)]: ring[m] += a * np.sin(2 * np.pi * f * tg[m]) * np.exp(-tg[m] * d)
put(ring * .03 * np.minimum(1, np.clip(tg, 0, None) * 80), -.2)
hum = (np.sin(2 * np.pi * 100 * t) * .5 + np.sin(2 * np.pi * 200 * t) * .2) * env(9.8, 11, 15.6, 17.2) * .012
put(hum)
# paper wrapping and unrolling: crackle (sparse clicks through a band filter)
def crackle(a, b, c, d, dens, amp, pan=0):
    x = np.zeros(n); k = rng.random(n) < dens / SR; x[k] = rng.standard_normal(k.sum())
    put(bp(x, 900, 6000) * env(a, b, c, d) * amp + bp(N(), 400, 3000) * env(a, b, c, d) * amp * .08, pan)
crackle(10.9, 11.2, 12.4, 12.8, 220, .5, -.3)
crackle(15.6, 16.0, 17.9, 18.4, 300, .55, .3)
# outlines drawn: pen
put(bp(N(), 2500, 7000) * (1 + .6 * np.sin(2 * np.pi * 13 * t)) * env(17.8, 18.1, 19.4, 19.8) * .016, .1)
# lift, glide, landing
put(bp(N(), 600, 4000) * env(21.5, 21.7, 21.8, 22.3) * .05)
x = N(); g = np.zeros(n)
for k, (lo, hi) in enumerate([(1400, 4200), (900, 2800), (500, 1800), (300, 1100)]):
    g += bp(x, lo, hi) * env(21.9 + k * .75, 22.6 + k * .75, 22.8 + k * .75, 23.8 + k * .75)
put(g * .05)
tt = t - 24.75; m = tt > 0; th = np.zeros(n)
th[m] = np.sin(2 * np.pi * 62 * tt[m] * (1 - .15 * np.minimum(tt[m], .4))) * np.exp(-tt[m] * 7) * .22; put(th)
# ×14 bell
tb = t - 26.6; m = tb > 0; bell = np.zeros(n)
for f, a, d in [(440, .5, 2.2), (659.3, .22, 1.6), (880.7, .12, 1.0), (1318.5, .05, .6)]: bell[m] += a * np.sin(2 * np.pi * f * tb[m]) * np.exp(-tb[m] * d)
put(bell * .045 * np.minimum(1, np.clip(tb, 0, None) * 200))
# burn: soft roar + crackle
put(lp(N(), 700) * env(28.3, 28.9, 30.0, 30.8) * .05)
crackle(28.4, 28.9, 30.1, 30.7, 500, .45, .2)
# closing chord
tc = t - 30.4; m = tc > 0; ch = np.zeros(n)
for f, a in [(110, .4), (164.8, .3), (220, .2), (277.2, .1)]: ch[m] += a * np.sin(2 * np.pi * f * tc[m])
put(ch * .05 * env(30.4, 31.2, 31.9, 32.6))
out = np.stack([L, R], 1); out *= env(0, .05, DUR - .3, DUR)[:, None]; out *= 10 ** (-5 / 20) / np.abs(out).max()
with wave.open(sys.argv[1], 'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((out * 32767).astype('<i2').tobytes())
print('sound ok')
