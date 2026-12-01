"""Editor pass (no_heirs, Dec 1 2026): ONE continuous SFX bus for the whole film from the 9 chapter cue sheets (nh copy of tools/as/sfx_bus_as.py).
   python3 tools/nh/sfx_bus_nh.py <sfx_dir> <vo.mp3> <out.wav> [target_db_under_voice=24] [duck_db=6]
<sfx_dir>/nh_cN.wav come from tools/nh/sfx_nh_cN.py <dur> (same cue sheets as the chapter renders). Each chapter is first matched
like tools/nh/mix_audio.py did (SFX integrated = voice − 18 dB in that window), placed at its frame offset and ducked `duck_db` under
speech (20 ms RMS envelope, 40 ms attack / 300 ms release). Then ONE global gain sets the whole bus to `target` dB under the voice
(owner: accents just audible, 22–26 dB under; the chapter mixes had it ~28 dB under = barely audible), and a slow peak guard keeps
every 0.4 s window of the bus ≥ 14 dB under the voice's integrated level (soft flash hits, no spikes). The bus is low-passed 4 kHz
in the final mix (tools/nh/mix_full_nh.py, run by tools/nh/assemble_nh.sh). Prints voice vs SFX: integrated and short-term under speech."""
import subprocess, sys, wave, numpy as np, pyloudnorm as pyln
C = [("nh_c0", 0, 1766), ("nh_c1", 1766, 1507), ("nh_c2", 3273, 2178), ("nh_c3", 5451, 1824), ("nh_c4", 7275, 2942),
     ("nh_c5", 10217, 2107), ("nh_c6", 12324, 2164), ("nh_c7", 14488, 1973), ("nh_c8", 16461, 1725)]
SR = 48000; D = 18186 / 30; N = int(D * SR)
meter = pyln.Meter(SR)
def load_vo(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.float32).astype(np.float64); out = np.zeros(N); out[:min(N, len(v))] = v[:N]; return out
def build(sfx_dir, vo):
    out = np.zeros((N + SR, 2))
    for c, f0, n in C:
        w = wave.open(f"{sfx_dir}/{c}.wav"); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2).astype(np.float64) / 32767
        i = round(f0 / 30 * SR); L = round(n / 30 * SR); a = a[:L]
        lv = meter.integrated_loudness(vo[i:i + L, None]); ls = meter.integrated_loudness(a)
        g = (lv - 18.0) - ls if ls > -69 else 0.0
        print(f"{c}: voice {lv:.1f} LUFS, sfx {ls:.1f} -> gain {g:+.1f} dB", flush=True)
        a = a * 10 ** (g / 20); k = min(len(a), len(out) - i); out[i:i + k] += a[:k]
    return out[:N]
def duck(sfx, vo, db):
    hop = int(0.02 * SR); m = len(vo) // hop
    lev = 20 * np.log10(np.sqrt(np.mean(vo[:m * hop].reshape(m, hop) ** 2, 1) + 1e-12)); act = (lev > -42).astype(float)
    sm = np.zeros(m); a_up, a_dn = np.exp(-0.02 / 0.04), np.exp(-0.02 / 0.30)
    for i in range(1, m): sm[i] = act[i] + (sm[i - 1] - act[i]) * (a_up if act[i] > sm[i - 1] else a_dn)
    g = 1 - (1 - 10 ** (-db / 20)) * sm
    return sfx * np.interp(np.arange(len(sfx)) / hop, np.arange(m), g)[:, None]
def win_loud(x, win=0.4, step=0.1):
    m = pyln.Meter(SR, block_size=win); L = int(win * SR); xx = x if x.ndim == 2 else x[:, None]; st = int(step * SR)
    return np.array([m.integrated_loudness(xx[i:i + L]) if np.abs(xx[i:i + L]).max() > 1e-5 else -120.0 for i in range(0, len(xx) - L, st)]), st, L
def guard(s, ceiling):
    lw, st, L = win_loud(s); over = np.maximum(0, lw - ceiling)           # dB over the ceiling per 0.4 s window
    if over.max() <= 0: return s, 0.0
    red = np.zeros(len(lw))
    for i in np.nonzero(over)[0]: red[max(0, i - 2): i + 5] = np.maximum(red[max(0, i - 2): i + 5], over[i])   # cover the window
    k = np.hanning(7); k /= k.sum(); red = np.maximum(red, np.convolve(red, k, "same"))
    t = np.arange(len(lw)) * st + L / 2
    g = 10 ** (-np.interp(np.arange(len(s)), t, red) / 20)
    return s * g[:, None], float(over.max())
def st_loud(x, win=3.0, step=0.5):
    m = pyln.Meter(SR, block_size=0.4); L = int(win * SR); xx = x if x.ndim == 2 else x[:, None]
    return np.array([m.integrated_loudness(xx[i:i + L]) if np.abs(xx[i:i + L]).max() > 1e-5 else -120.0 for i in range(0, len(xx) - L, int(step * SR))])
if __name__ == "__main__":
    sfx_dir, vo_p, out = sys.argv[1:4]
    target = float(sys.argv[4]) if len(sys.argv) > 4 else 24.0; db = float(sys.argv[5]) if len(sys.argv) > 5 else 6.0
    vo = load_vo(vo_p); s = duck(build(sfx_dir, vo), vo, db)
    vi = meter.integrated_loudness(vo[:, None])
    for _ in range(3):                                                     # global gain ↔ peak guard converge in 2–3 rounds
        si = meter.integrated_loudness(s); s = s * 10 ** (((vi - target) - si) / 20)
        s, mx = guard(s, vi - 14.0); print(f"round: bus {meter.integrated_loudness(s):.1f} LUFS, guard cut up to {mx:.1f} dB", flush=True)
    si = meter.integrated_loudness(s)
    vs, ss = st_loud(vo), st_loud(s); act = vs > -50; d = vs[act] - ss[act]
    lw, _, _ = win_loud(s)
    print(f"voice {vi:.1f} LUFS | SFX bus {si:.1f} LUFS (-{vi - si:.1f} dB) | SFX 0.4 s max {lw.max():.1f} (voice-{vi - lw.max():.1f}) | "
          f"under speech voice-SFX short-term min {d.min():.1f} dB, 5th pct {np.percentile(d, 5):.1f}, median {np.median(d):.1f}", flush=True)
    w = wave.open(out, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(s, -1, 1) * 32767).astype(np.int16).tobytes())
