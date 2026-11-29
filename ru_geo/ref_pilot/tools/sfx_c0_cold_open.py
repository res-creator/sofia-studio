"""Synthesized SFX for the pilot (numpy only; no samples). Owner: quiet, soft, ~40% of "natural" (SFX_GAIN).
Cue list mirrors the visual events in src/scenes (times are film seconds). Writes public/audio/sfx.wav (48 kHz stereo).
Usage: python3 tools/sfx_c0_cold_open.py [total_seconds] [out.wav]"""
import numpy as np, sys, os, wave
SR = 48000; T = float(sys.argv[1]) if len(sys.argv) > 1 else 31.0
rng = np.random.default_rng(7)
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
# shot starts (film s) from src/chapters/c0_cold_open/timeline.ts
S = {k: v / fps for k, v in {"0.01": 0, "0.02": 75, "0.03": 102, "0.04": 138, "0.05": 170, "0.06": 216, "0.07": 262, "0.08": 298,
     "0.09": 360, "0.10": 414, "0.11": 438, "0.12": 480, "0.13": 579, "0.14": 625, "0.15": 675, "0.16": 735, "0.19": 819, "0.17": 870}.items()}
# 0.01 macro + pull-back into the shaft
add(0.0, bed(2.6, 120, 1.0), 0.18)
add(0.18, whoosh(0.9, 150, 1800, 0.35), 0.55)
add(0.9, hum(1.6, 55), 0.12)
# 0.05 word «ВЕРЁВКА»
add(S["0.05"] + 3 / fps, thump(65, 0.4), 0.5); add(S["0.05"] + 3 / fps, whoosh(0.35, 500, 3000, .3), 0.2)
# 0.06 wind at the tower
add(S["0.06"], bed(1.5, 500, 1.0), 0.12)
# 0.07 tower grows in jerks (mechanical clunks)
for i in range(6): add(S["0.07"] + (3 + i * 5.5) / fps, thump(110 + 12 * i, 0.18), 0.32); add(S["0.07"] + (3 + i * 5.5) / fps, tick(1800, 0.03), 0.12)
# П1 pixel transition
add(S["0.08"] - 0.18, whoosh(0.4, 600, 5000, 0.5), 0.45)
# 0.08 doors + pill
add(S["0.08"] + 0.4, bed(1.2, 900, 1.0), 0.08); add(S["0.08"] + 9 / fps, pop(1000), 0.22)
# 0.09 floor indicator: a soft tick on every floor
for k in range(8): add(S["0.09"] + (k * 7) / fps, tick(3200, 0.025), 0.10)
add(S["0.09"], hum(4.0, 98), 0.07)
# 0.11 pill «Тимур», rope lights up
add(S["0.11"] + 4 / fps, pop(1100), 0.22); add(S["0.11"] + 8 / fps, whoosh(0.5, 1500, 5000, .6), 0.12)
# 0.12 scales: coil jumps + final clank
for j, t0 in enumerate([14, 38]): add(S["0.12"] + t0 / fps, thump(150, 0.2), 0.3); add(S["0.12"] + t0 / fps, pop(600 + 150 * j, 0.08), 0.15)
add(S["0.12"] + 62 / fps, clank(1.0), 0.45); add(S["0.12"] + 62 / fps, thump(60, 0.45), 0.45)
# 0.13 wires snap one by one, sparks; riser into the flash, hit on the flash
for i, t0 in enumerate([5, 10, 15]): add(S["0.13"] + t0 / fps, twang(1300 + 260 * i), 0.32, pan=(-0.3 + 0.3 * i)); add(S["0.13"] + t0 / fps, crackle(0.5), 0.18)
add(S["0.14"] - 1.5, riser(1.45), 0.35)
add(S["0.14"] - 1 / fps, hit(1.3), 0.6); add(S["0.14"] - 1 / fps, whoosh(0.6, 3000, 400, 0.1), 0.3)
# 0.14 title letters
for k in range(4): add(S["0.14"] + (4 + k * 5) / fps, tick(2000, 0.03), 0.08)
add(S["0.14"], bed(3.6, 450, 1.0), 0.14)
# 0.15 pin
add(S["0.15"] + 26 / fps, pop(1200), 0.2)
# 0.16 map: countries push out, pins, route
add(S["0.16"] + 1 / fps, thump(85, 0.3), 0.4); add(S["0.16"] + 15 / fps, thump(75, 0.3), 0.45)
add(S["0.16"] + 5 / fps, pop(1150), 0.18); add(S["0.16"] + 24 / fps, pop(1250), 0.18)
add(S["0.16"] + 32 / fps, whoosh(1.0, 800, 2500, .5), 0.12)
# 0.19 wind on the crane top
add(S["0.19"], bed(1.7, 600, 1.0), 0.13)
# 0.17/0.18 ghost tower, bracket, «1 км» typing, tilt-up whoosh, «?» pop
add(S["0.17"], whoosh(0.8, 200, 1500, .6), 0.18)
add(S["0.17"] + 8 / fps, tick(1500, 0.04), 0.15)
for k in range(4): add(S["0.17"] + (18 + 2.4 * k) / fps, tick(2800, 0.025), 0.12)
add(S["0.17"] + 40 / fps, whoosh(0.6, 300, 3500, .6), 0.35)
add(S["0.17"] + 48 / fps, pop(800, 0.12), 0.25)
# ---- second half (agent A): shots 0.20–0.30, frames from timeline.ts
S2 = {k: v / fps for k, v in {"0.20": 945, "0.21": 1000, "0.22": 1080, "0.23": 1117, "0.24": 1184, "0.25": 1238, "0.26": 1300,
      "0.27": 1372, "0.28": 1450, "0.30": 1530}.items()}
add(S2["0.20"], hum(1.8, 70), 0.10); add(S2["0.20"] + 1.2, twang(900, 0.4), 0.10)           # tensile machine strain
add(S2["0.21"] + 6 / fps, whoosh(2.0, 150, 900, .5), 0.25)                                  # fall along the rope
for k in range(18): add(S2["0.21"] + (8 + k * 3) / fps, tick(2400, 0.02), 0.06)            # counter clicking
add(S2["0.21"] + 66 / fps, clank(0.6), 0.22)                                                # counter stops on «?»
add(S2["0.22"], bed(1.3, 350, 1.0), 0.10)
add(S2["0.23"] + 8 / fps, pop(900, 0.1), 0.22); add(S2["0.23"] + 14 / fps, pop(1150), 0.15); add(S2["0.23"] + 18 / fps, hum(1.6, 110), 0.07)
add(S2["0.24"], bed(1.8, 700, 1.0), 0.08)
for k in range(6): add(S2["0.25"] + k * 0.33, tick(3200, 0.025), 0.09)
add(S2["0.26"] + 26 / fps, whoosh(0.4, 1500, 4000, .5), 0.12); add(S2["0.26"] + 30 / fps, pop(1100), 0.2)
for k in range(7): add(S2["0.27"] + k * 0.38, tick(2600, 0.025), 0.08)
add(S2["0.28"], bed(2.6, 1800, 0.6), 0.05)
add(S2["0.30"] - 1.5, riser(1.45), 0.35); add(S2["0.30"] - 1 / fps, hit(1.3), 0.6)            # П2 flash into the card
add(S2["0.30"] + 3 / fps, pop(700, 0.12), 0.25)
for k in range(4): add(S2["0.30"] + (7 + k * 2.2) / fps, tick(2200, 0.03), 0.08)

SFX_GAIN = float(os.environ.get("SFX_GAIN", "0.4"))
mix = np.stack([L, R], 1)
mix = np.stack([lp(mix[:, 0], 9000), lp(mix[:, 1], 9000)], 1) * SFX_GAIN  # soften highs: owner hates harsh SFX
mix = np.clip(mix, -1, 1)
OUT = sys.argv[2] if len(sys.argv) > 2 else "public/audio/sfx.wav"
os.makedirs(os.path.dirname(OUT) or ".", exist_ok=True)
with wave.open(OUT, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("sfx peak", float(np.abs(mix).max()))
