"""Synthesized SFX for chapter 6 «Предел и итог» (agent D; numpy only, no samples). Same synth kit and loudness rules as
tools/sfx_c0_cold_open.py (owner: quiet, soft, ×0.4, low-passed). Cue times are chapter-local frames from
src/chapters/c6_limit/timeline.ts + the event frames inside each scene.
Usage: python3 tools/sfx_c6_limit.py [total_seconds] [out.wav]"""
import numpy as np, sys, os, wave
SR = 48000; T = float(sys.argv[1]) if len(sys.argv) > 1 else 133.1
rng = np.random.default_rng(6)
L = np.zeros(int(SR * T)); R = np.zeros(int(SR * T))

def env(n, a=0.005, d=0.2, curve=4.0):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-curve * np.maximum(0, t - a) / max(d, 1e-4)); return e
def lp(x, fc):  # one-pole low-pass
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a) * x[i] + a * s; y[i] = s
    return y
def hp(x, fc): return x - lp(x, fc)
def add(t, sig, gain=1.0, pan=0.0):
    i = int(t * SR); n = min(len(sig), len(L) - i)
    if n <= 0: return
    L[i:i + n] += sig[:n] * gain * np.sqrt(0.5 * (1 - pan)); R[i:i + n] += sig[:n] * gain * np.sqrt(0.5 * (1 + pan))

def whoosh(dur=0.5, f0=300, f1=2500, peak=0.6):
    n = int(SR * dur); noise = rng.standard_normal(n)
    # sweep a band by mixing two low-passes
    t = np.linspace(0, 1, n); fc = f0 + (f1 - f0) * np.sin(np.pi * np.minimum(t / peak, 1) / 2)
    y = np.zeros(n); s1 = 0.0; s2 = 0.0
    for i in range(n):
        a = np.exp(-2 * np.pi * fc[i] / SR); s1 = (1 - a) * noise[i] + a * s1; s2 = (1 - a) * s1 + a * s2; y[i] = s1 - s2 * 0.6
    shape = np.sin(np.pi * t) ** 1.5
    return y * shape / (np.abs(y).max() + 1e-9)
def pop(f=900, dur=0.09):
    n = int(SR * dur); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * (f * t + 300 * t * np.exp(-t * 60))) * env(n, 0.002, dur * 0.35)
    return s
def tick(f=2600, dur=0.03):
    n = int(SR * dur); return (np.sin(2 * np.pi * f * np.arange(n) / SR) + 0.3 * rng.standard_normal(n)) * env(n, 0.001, 0.008)
def thump(f=70, dur=0.35):
    n = int(SR * dur); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (f * t + 40 * t * np.exp(-t * 25))) * env(n, 0.003, 0.12) + 0.15 * lp(rng.standard_normal(n), 400) * env(n, 0.001, 0.05)
def clank(dur=0.9):  # metallic hit: inharmonic partials
    n = int(SR * dur); t = np.arange(n) / SR; y = np.zeros(n)
    for f, a, d in [(420, 1, .5), (1133, .6, .35), (1870, .4, .25), (2650, .25, .18), (3790, .15, .12)]: y += a * np.sin(2 * np.pi * f * t) * np.exp(-t / d)
    return lp(y * env(n, 0.001, 0.6, 2.0), 5000) * 0.6 + thump(90, 0.3)[:n].copy().resize(n, refcheck=False) if False else lp(y * env(n, 0.001, 0.6, 2.0), 5000) * 0.6
def twang(f=1500, dur=0.45):  # snapping steel wire: bright ping + noise crack
    n = int(SR * dur); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t * (1 - 0.15 * t)) * np.exp(-t / 0.12) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.05)
    crack = hp(rng.standard_normal(n), 2000) * env(n, 0.0005, 0.02)
    return 0.6 * s + 0.8 * crack
def crackle(dur=0.6, density=180):
    n = int(SR * dur); y = np.zeros(n)
    for k in rng.integers(0, n - 200, int(density * dur)): y[k:k + 120] += rng.standard_normal(120) * np.exp(-np.arange(120) / 20) * rng.uniform(.2, 1)
    return hp(y, 2500) * np.linspace(1, 0.2, n)
def riser(dur=1.4):
    n = int(SR * dur); t = np.linspace(0, 1, n)
    tone = np.sin(2 * np.pi * np.cumsum(180 + 900 * t ** 2) / SR) * 0.4
    return (whoosh(dur, 200, 6000, 0.98) * 0.7 + tone) * t ** 2
def hit(dur=1.2):
    n = int(SR * dur); t = np.arange(n) / SR
    return thump(48, dur) * 1.2 + lp(rng.standard_normal(n), 3000) * np.exp(-t / 0.08) * 0.5
def bed(dur, fc=300, amp=1.0):  # wind / hum ambience
    n = int(SR * dur); y = lp(lp(rng.standard_normal(n), fc), fc)
    y /= np.abs(y).max() + 1e-9; fade = np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (0.25 * SR))
    return y * fade * amp
def hum(dur, f=96):
    n = int(SR * dur); t = np.arange(n) / SR
    y = 0.6 * np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t) + 0.3 * bed(dur, 180)
    fade = np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (0.2 * SR)); return y * fade

fps = 30.0
import re
TL = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "chapters", "c6_limit", "timeline.ts")).read()
S = {m.group(1): int(m.group(2)) / fps for m in re.finditer(r'id: "([0-9.b]+)", from: (\d+)', TL)}
def at(shot, fr): return S[shot] + fr / fps
def typing(t0, n, step=2.4, g=0.08):
    for k in range(n): add(t0 + k * step / fps, tick(2600, 0.025), g)

# 6.00 chapter card: hit on the flash, digit whoosh, icon pop, letters
add(0.0, hit(1.2), 0.5); add(0.0, whoosh(0.5, 3000, 400, 0.1), 0.25)
add(at("6.00", 5), pop(700, 0.12), 0.22); typing(at("6.00", 8), 6, 3, 0.07)
# 6.01–6.08 space: low bed under all space shots
add(at("6.01", 0), bed(13.5, 160, 1.0), 0.10)
add(at("6.02", 18), whoosh(2.2, 120, 1500, 0.5), 0.22)                 # tether grows / pull-back
add(at("6.02", 66), tick(1500, 0.04), 0.14); typing(at("6.02", 74), 8, 2.4, 0.08)
add(at("6.02", 112), pop(1150, 0.1), 0.22)                             # satellite
for k in range(3): add(at("6.02", 130 + 28 * k), pop(1800, 0.07), 0.06)  # pulse pings
add(at("6.02", 142), pop(1000), 0.2)
add(at("6.02", 198), whoosh(0.9, 300, 2200, 0.5), 0.16); add(at("6.02", 206), hum(2.0, 70), 0.07)
add(at("6.05", 0), whoosh(0.35, 800, 3000, 0.4), 0.12); typing(at("6.05", 6), 8, 1.1, 0.06); add(at("6.05", 30), pop(800, 0.12), 0.18)
add(at("6.06", 0), whoosh(1.2, 200, 3500, 0.7), 0.25)
typing(at("6.07", 0), 9, 1.3, 0.07); add(at("6.07", 10), pop(900), 0.18)
add(at("6.08", 6), whoosh(1.8, 2200, 300, 0.3), 0.18)
# 6.09–6.11 steel ruler → orbit
add(at("6.09", 8), whoosh(1.6, 200, 900, 0.5), 0.12)
add(at("6.09", 78), tick(1400, 0.05), 0.15); typing(at("6.09", 86), 5, 2.4, 0.08)
add(at("6.09", 106), tick(1400, 0.05), 0.15); typing(at("6.09", 114), 5, 2.4, 0.08)
add(at("6.09", 150), whoosh(1.4, 2500, 150, 0.2), 0.4); add(at("6.09", 168), bed(2.6, 160, 1.0), 0.1)
for k in range(5): add(at("6.09", 210 + 2.7 * k), pop(1300 + 60 * k, 0.06), 0.1)
# 6.12 sheet, 6.13 bars, 6.14 snap
add(at("6.12", 0), whoosh(0.4, 1500, 4000, 0.4), 0.1); add(at("6.12", 8), pop(1000), 0.18); add(at("6.12", 22), bed(0.5, 2500, 1.0), 0.06)
for k in range(3): add(at("6.13", 7 + 5 * k), thump(120, 0.25), 0.3)
for k in range(3): add(at("6.13", 46 + 12 * k), pop(500, 0.12), 0.22)
add(at("6.14", 0), bed(2.4, 160, 1.0), 0.08)
add(at("6.14", 18), twang(1200), 0.3); add(at("6.14", 18), crackle(0.6), 0.16); add(at("6.14", 26), pop(500, 0.12), 0.18)
add(S["6.15"] - 0.18, whoosh(0.4, 600, 5000, 0.5), 0.4)                  # П1
# 6.15 nanotube, 6.17 pill, 6.18 review, 6.19 pieces
add(at("6.15", 12), whoosh(1.6, 400, 2500, 0.6), 0.1); add(at("6.15", 40), pop(1100), 0.16)
add(at("6.17", 6), pop(1100), 0.16)
add(at("6.18", 0), whoosh(0.4, 1500, 4000, 0.4), 0.1); add(at("6.18", 6), pop(1000), 0.16); add(at("6.18", 16), bed(0.5, 2500, 1.0), 0.06)
add(at("6.19", 2), whoosh(1.9, 300, 1200, 0.9), 0.1); add(at("6.19", 62), crackle(0.7, 120), 0.2)
for k in range(5): add(at("6.19", 64 + 3 * k), tick(3000 + 300 * k, 0.03), 0.07)
add(at("6.19", 72), pop(1000), 0.16)
# 6.21 podium, 6.24 counterweight, 6.26 debris hit
for k in range(3): add(at("6.21", 3 * k), thump(100 + 20 * k, 0.2), 0.22)
add(at("6.21", 10), pop(700, 0.12), 0.2)
add(at("6.24", 0), bed(3.5, 160, 1.0), 0.09); add(at("6.24", 4), whoosh(1.8, 200, 1200, 0.5), 0.15)
add(at("6.24", 16), thump(70, 0.4), 0.3); add(at("6.24", 30), pop(1000), 0.16); add(at("6.24", 58), whoosh(0.4, 800, 3000, 0.5), 0.1)
add(at("6.26", 0), bed(4.3, 160, 1.0), 0.09)
add(at("6.26", 8), whoosh(0.5, 400, 5000, 0.8), 0.3); add(at("6.26", 22), clank(0.8), 0.3); add(at("6.26", 22), crackle(0.4), 0.18)
add(at("6.26", 6), pop(1000), 0.14); add(at("6.26", 50), whoosh(1.4, 1500, 300, 0.3), 0.12)
# 6.29 glow + riser into the flash, hit on 6.30
add(at("6.29", 4), whoosh(1.0, 300, 3000, 0.7), 0.12)
add(S["6.30"] - 1.45, riser(1.45), 0.3); add(S["6.30"] - 1 / fps, hit(1.2), 0.5)
# 6.30–6.36 the circle
for k in range(3): add(at("6.30", 6 + 8 * k), pop(900 + 120 * k), 0.2)
add(at("6.30", 26), whoosh(0.4, 600, 3000, 0.4), 0.1)
add(at("6.32", 8), pop(1400, 0.1), 0.22); add(at("6.34", 8), pop(1500, 0.1), 0.22)
add(at("6.36", 2), thump(60, 0.45), 0.35); add(at("6.36", 30), pop(800, 0.12), 0.2); add(at("6.36", 36), pop(1200, 0.08), 0.12)
add(S["6.37"] - 1.45, riser(1.45), 0.28); add(S["6.37"] - 1 / fps, hit(1.2), 0.45)
# 6.37 rope macro + pull-back (as 0.01), 6.38 floor ticks, 6.39 word, 6.40 damper, 6.42 scales clank
add(at("6.37", 0), bed(1.8, 120, 1.0), 0.16); add(at("6.37", 12), whoosh(0.9, 150, 1800, 0.35), 0.45)
for k in range(5): add(at("6.38", 7 * k), tick(3200, 0.025), 0.1)
add(at("6.38", 0), hum(1.2, 98), 0.07)
add(at("6.39", 10), thump(65, 0.4), 0.45); add(at("6.39", 10), whoosh(0.35, 500, 3000, .3), 0.2)
add(at("6.40", 0), hum(1.5, 55), 0.1); add(at("6.40", 6), whoosh(1.2, 200, 600, 0.5), 0.12)
add(at("6.42", 2), thump(150, 0.2), 0.25); add(at("6.42", 32), clank(1.0), 0.4); add(at("6.42", 32), thump(60, 0.45), 0.4)
add(at("6.43", 12), pop(1300), 0.2); add(at("6.43", 56), pop(700, 0.12), 0.2)
# 6.44–6.46 ruler → space
add(at("6.44", 36), tick(1500, 0.04), 0.14); typing(at("6.44", 44), 5, 2.4, 0.08)
for k in range(5): add(at("6.44", 100 + 10 * k), thump(110 + 10 * k, 0.15), 0.18)
add(at("6.44", 108), pop(1200), 0.2)
add(at("6.44", 156), whoosh(2.0, 200, 4000, 0.8), 0.32); add(at("6.44", 188), pop(1000), 0.2)
# 6.47 doors to the sky, 6.48 stop, 6.49–6.52
add(at("6.47", 10), whoosh(0.8, 300, 1500, 0.4), 0.15); add(at("6.47", 20), bed(1.8, 700, 1.0), 0.12)
add(at("6.48", 0), hum(1.4, 70), 0.1); add(at("6.48", 30), thump(80, 0.3), 0.18)
add(at("6.49", 6), whoosh(2.8, 200, 800, 0.6), 0.08); add(at("6.49", 30), pop(600, 0.12), 0.18)
add(at("6.50", 6), whoosh(0.8, 800, 3000, 0.6), 0.1); add(at("6.50", 34), pop(1200), 0.2)
add(at("6.51", 4), tick(1500, 0.04), 0.14); typing(at("6.51", 12), 4, 2.4, 0.08); add(at("6.51", 16), pop(900), 0.2)
for k in range(9): add(at("6.51", 26 + 6 * k), tick(4200, 0.02), 0.07)
add(at("6.52", 0), bed(2.8, 160, 1.0), 0.09); add(at("6.52", 26), pop(1000), 0.18)
# 6.53b «?», 6.55 floor ticks, 6.56 final card
add(at("6.53b", 18), pop(800, 0.12), 0.16)
add(at("6.54", 0), bed(2.8, 600, 1.0), 0.08)
for k in range(6): add(at("6.55", 7 * k), tick(3200, 0.025), 0.1)
add(at("6.55", 0), hum(1.4, 98), 0.07)
add(at("6.56", 0), whoosh(0.4, 600, 3000, 0.4), 0.12); add(at("6.56", 6), pop(900), 0.18); add(at("6.56", 60), tick(1800, 0.04), 0.18)

SFX_GAIN = float(os.environ.get("SFX_GAIN", "0.4"))
mix = np.stack([L, R], 1)
mix = np.stack([lp(mix[:, 0], 9000), lp(mix[:, 1], 9000)], 1) * SFX_GAIN  # soften highs: owner hates harsh SFX
mix = np.clip(mix, -1, 1)
OUT = sys.argv[2] if len(sys.argv) > 2 else "out/c6_limit/sfx.wav"
os.makedirs(os.path.dirname(OUT) or ".", exist_ok=True)
with wave.open(OUT, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("sfx peak", float(np.abs(mix).max()))
