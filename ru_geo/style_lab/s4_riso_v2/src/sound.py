"""Sound design for the riso clip, made from numpy noise and sines (no samples, no music library).
Printer feed + drum for each ink plate, paper slides for cut-outs, a peel, a long slide whoosh, stamp thunks with a
rising counter tick, a quiet two-note bed and a small chord on «×14». Writes raw/sound.wav (48 kHz stereo)."""
import numpy as np, wave, os
from scipy.signal import butter, sosfilt

SR = 48000; DUR = 32.5; N = int(SR * DUR)
rng = np.random.default_rng(3)
L = np.zeros(N); Rch = np.zeros(N)

def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], btype='band', fs=SR, output='sos'), x)
def lp(x, f, order=2):
    return sosfilt(butter(order, f, btype='low', fs=SR, output='sos'), x)
def add(t, x, g=1.0, pan=0.0):
    i = int(t * SR); x = x[:max(0, N - i)]
    L[i:i + len(x)] += x * g * np.sqrt(0.5 * (1 - pan)); Rch[i:i + len(x)] += x * g * np.sqrt(0.5 * (1 + pan))
def env(n, a, d):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d); return e
def noise(sec): return rng.standard_normal(int(sec * SR))

def feed(t, pan=0):            # paper feed "shhk" + drum "ka-chunk"
    n = noise(.32); e = np.sin(np.linspace(0, np.pi, len(n))) ** 2
    add(t, bp(n, 1800, 7000) * e, .22, pan)
    k = int(.25 * SR); tt = np.arange(k) / SR
    thump = np.sin(2 * np.pi * (95 - 40 * tt / .25) * tt) * env(k, .002, .06)
    click = bp(noise(.03), 2000, 6000) * env(int(.03 * SR), .0005, .006)
    add(t + .2, thump, .55, pan); add(t + .2, click, .35, pan); add(t + .26, thump * .6, .3, -pan)
def slide(t, dur=.45, g=.18, pan=0):   # paper cut-out sliding over paper
    n = noise(dur); e = np.sin(np.linspace(0, np.pi, len(n))) ** 1.5
    add(t, bp(n, 600, 4000) * e, g, pan)
def tick(t, f=2400, g=.18, pan=0):
    k = int(.05 * SR); tt = np.arange(k) / SR
    add(t, np.sin(2 * np.pi * f * tt) * env(k, .0005, .012) + .3 * bp(noise(.05), 3000, 8000) * env(k, .0003, .004), g, pan)
def stamp(t, g=.5, pitch=1.0, pan=0):
    k = int(.35 * SR); tt = np.arange(k) / SR
    body = np.sin(2 * np.pi * (120 * pitch - 50 * tt) * tt) * env(k, .002, .07)
    slap = bp(noise(.35), 300, 2500) * env(k, .001, .02)
    add(t, body + .6 * slap, g, pan)
def tone(t, f, dur, g, a=.01, d=.5, pan=0):
    k = int(dur * SR); tt = np.arange(k) / SR
    x = (np.sin(2 * np.pi * f * tt) + .25 * np.sin(2 * np.pi * 2 * f * tt) + .08 * np.sin(2 * np.pi * 3 * f * tt)) * env(k, a, d)
    add(t, x, g, pan)


tt = np.arange(N) / SR
bed = (np.sin(2*np.pi*110*tt) + .6*np.sin(2*np.pi*164.8*tt+1) + .3*np.sin(2*np.pi*220.4*tt)) * (0.5+0.5*np.sin(2*np.pi*.13*tt)) * np.minimum(1, tt/2) * np.minimum(1, (DUR-tt)/1.5)
hum = lp(rng.standard_normal(N), 300) * .5
L += bed*.022 + hum*.02; Rch += bed*.022 + hum*.02
# shot 1: room tone, paper; page turn
slide(0.2, .8, .05)
n = noise(1.6); e = np.sin(np.linspace(0, np.pi, len(n)))**2
add(3.3, bp(n, 900, 6000) * e * (0.6 + 0.4*np.abs(np.sin(np.linspace(0, 30, len(n))))), .22, -.3)   # page turn rustle
stamp(5.0, .25, .7)
# shot 2: clips drop, rubber stretch (creaky rising tone), jaws
for i in range(10): tick(5.75 + i*.05, 1300 + 90*(i%3), .14, -.6 if i < 5 else .6)
def stretch(t0, t1, f0, f1, g):
    k = int((t1-t0)*SR); x = np.arange(k)/SR; f = f0 + (f1-f0)*(x/(t1-t0))**1.5
    ph = 2*np.pi*np.cumsum(f)/SR; s = np.sin(ph) * (0.6 + .4*np.sin(2*np.pi*7*x)) + .5*bp(noise((t1-t0)), 150, 900)
    add(t0, s * np.sin(np.linspace(0, np.pi, k))**.7, g)
stretch(6.4, 8.2, 70, 140, .10)
stamp(8.5, .5, .6); tick(8.55, 700, .2)
stretch(8.7, 10.9, 60, 180, .12)
# shot 3: camera swoops
for t0, d in [(12.0, 1.4), (14.1, 1.1), (15.3, 1.7)]:
    n = noise(d); add(t0, lp(n, 1200) * np.sin(np.linspace(0, np.pi, len(n)))**2, .14)
tick(15.5, 2100, .12); tick(15.65, 2300, .12); tick(15.95, 1900, .1)
# shot 4: scalpel cut, peel, slide, press
n = noise(1.7); add(17.6, bp(n, 3000, 9000) * (.5+.5*(rng.random(len(n)) > .7)) * np.sin(np.linspace(0, np.pi, len(n))), .16, -.2)
n = noise(.5); add(19.4, bp(n, 2500, 9000) * np.linspace(0, 1, len(n))**2 * (rng.random(len(n)) > .6), .3, -.2)
n = noise(2.8); k = len(n); out = np.zeros(k); sg = SR // 20
for i in range(0, k, sg):
    f = 3200 - 2600*i/k; out[i:i+sg] = bp(n[i:i+sg+400], max(200, f*.5), f)[:len(out[i:i+sg])]
add(19.9, out * np.sin(np.linspace(0, np.pi, k))**1.5, .2)
stamp(23.0, .8, .85); tick(23.02, 900, .15)
slide(23.2, .6, .16, .5)
# shot 5: stamps + counter ticks
ST = [24.5, 25.0, 25.4, 25.75, 26.05, 26.24, 26.43, 26.62, 26.81, 27.0, 27.19, 27.38, 27.57]
for i, t0 in enumerate(ST):
    stamp(t0, .42, 1 + i*.02, pan=(-.4 + .8*(i % 5)/4)); tick(t0 + .02, 1500*2**(i/24), .1)
for f, d in [(523.25, 0), (659.25, .05), (783.99, .1), (1046.5, .16)]: tone(27.65 + d, f, 2.2, .05, .005, .8)
# roller transition + poster
n = noise(1.0); add(28.5, (bp(n, 200, 1500)*.7 + bp(n, 2000, 6000)*.3) * np.sin(np.linspace(0, np.pi, len(n))), .3)
stamp(29.05, .5, .7)
for f, d in [(261.6, 0), (392.0, .08), (523.25, .16), (659.25, .24)]: tone(29.2 + d, f, 3.2, .045, .01, 1.4)
mix = np.stack([L, Rch], 1)
mix = np.tanh(mix * 1.4) / 1.4
mix *= 0.7 / np.max(np.abs(mix))
with wave.open('raw/sound.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('ok')
