"""Editor pass (internet_off, Dec 1 2026; pn copy of tools/nd/mix_full_nd.py): ONE continuous final mix for the whole film (replaces the
8 per-chapter mixes; the chapters' own audio has fades at every boundary and is not used).
  python3 tools/io/mix_full_io.py <workdir> [music_gain_db=-4] [duck_db=6]      needs <workdir>/sfx_full.wav (tools/io/sfx_bus_io.py)
Voice: ../internet_off/vo_clone/vo.mp3 unchanged at 0. Music: ../internet_off/music_full.wav (one bed, tools/io/music_bed.py; 5 s crossfades
151.2–156.2, 300.85–305.85 and 484.47–489.47; ONE music pause 547.14–559.87 with no voice: the duck releases there, the bed is not ducked and
has its own +3 dB swell 547.8–559.8). Ducked `duck_db` under speech by a smooth voice envelope (80 ms attack, 0.25 s hold, 0.7 s release).
Dead/thin spots of the bed: fill_hole() 256.4–259.3 («A Voice from The Past» stops dead for ~2 s at film 257.2–259.2, under speech) gets a
crossfaded copy of the same track from 4 s earlier; lift_hole() for the thin end of «Red Lights Adhafera» (143–153, −35 dBFS), the thin bars
before the pause (541–547.4, down to −45) and the piano's decay under the last sentence (577–584.6).
SFX: the bus, low-passed 4 kHz. Stems summed, one master gain sets −14.0 LUFS integrated, then an oversampled limiter (TP ≤ −1.5 dBTP);
0.6 s fade at the very end (the voice ends at 584.5, the film at 585.14). Writes <workdir>/full_mix.wav (48 kHz 24-bit) + loudness report."""
import os, subprocess, sys, numpy as np, soundfile as sf, pyloudnorm as pyln
W = sys.argv[1]; MG_DB = float(sys.argv[2]) if len(sys.argv) > 2 else -4.0; DUCK = float(sys.argv[3]) if len(sys.argv) > 3 else 6.0
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'internet_off'))
SR = 48000; D = 17554 / 30; N = int(round(D * SR))
def ff(args, out):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *args, '-c:a', 'pcm_f32le', '-ar', str(SR), '-ac', '2', out], check=True); x, _ = sf.read(out); os.remove(out)
    y = np.zeros((N, 2)); y[:min(N, len(x))] = x[:N]; return y
vo = os.path.join(EP, 'vo_clone', 'vo.mp3'); mu = os.path.join(EP, 'music_full.wav')
V = ff(['-i', vo, '-af', 'aresample=48000,aformat=channel_layouts=stereo'], f'{W}/_v.wav')
M0 = ff(['-i', mu, '-af', 'aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.3'], f'{W}/_m.wav') * 10 ** (MG_DB / 20)
def duck_gain(v, db, att=0.08, hold=0.25, rel=0.7):
    hop = int(0.02 * SR); m = len(v) // hop; e = v[:m * hop, 0].reshape(m, hop)
    act = (20 * np.log10(np.sqrt(np.mean(e ** 2, 1)) + 1e-12) > -40).astype(float)
    h = int(hold / 0.02); act = np.convolve(act, np.ones(2 * h + 1), 'same') > 0          # hold: bridge short gaps between words
    sm = np.zeros(m); au, ad = np.exp(-0.02 / att), np.exp(-0.02 / rel)
    for i in range(1, m): sm[i] = act[i] + (sm[i - 1] - act[i]) * (au if act[i] > sm[i - 1] else ad)
    return np.interp(np.arange(len(v)) / hop, np.arange(m), 1 - (1 - 10 ** (-db / 20)) * sm)[:, None]
def lift_hole(m, a, b, floor_db=-29.0, max_db=9.0):
    """Lift a thin stretch of the bed toward `floor_db` (1 s RMS, smoothed over ~1.2 s, at most `max_db`), only inside [a, b]."""
    hop = int(0.1 * SR); i0, i1 = int(a * SR), min(len(m), int(b * SR)); seg = m[i0:i1, 0] ** 2 + m[i0:i1, 1] ** 2
    nb = len(seg) // hop; e = np.sqrt(np.convolve(seg[:nb * hop].reshape(nb, hop).mean(1) / 2, np.ones(10) / 10, 'same'))
    g_db = np.clip(floor_db - 20 * np.log10(e + 1e-9), 0, max_db); g_db = np.convolve(g_db, np.hanning(13) / np.hanning(13).sum(), 'same')
    g_db[:6] *= np.linspace(0, 1, 6); g_db[-6:] *= np.linspace(1, 0, 6)
    g = 10 ** (np.interp(np.arange(i1 - i0) / hop, np.arange(nb), g_db) / 20); out = m.copy(); out[i0:i1] *= g[:, None]
    print('music hole %.1f–%.1f s: lift up to %.1f dB' % (a, b, g_db.max())); return out
def fill_hole(m, a, b, src, ramp=0.5):
    """Replace [a, b] of the bed by a copy of [src, src + b - a] with equal-power ramps (for a dead stop inside a track)."""
    i0, i1, j0 = int(a * SR), int(b * SR), int(src * SR); L = i1 - i0; r = int(ramp * SR)
    w = np.ones(L); w[:r] = np.linspace(0, 1, r); w[-r:] = np.linspace(1, 0, r); w = np.sin(w * np.pi / 2)[:, None]; c = np.cos(np.arcsin(np.clip(w, 0, 1)))
    out = m.copy(); out[i0:i1] = m[i0:i1] * c + m[j0:j0 + L] * w
    print('music hole %.1f–%.1f s: filled from %.1f s' % (a, b, src)); return out
# the bed sits ~−27.7 dBFS (1 s RMS median, mono sum) before the music gain
M0 = fill_hole(M0, 256.4, 259.3, 252.4)
M0 = lift_hole(M0, 142.5, 153.5, -31.0 + MG_DB, 5.0)    # «Red Lights Adhafera» thins to −35 for its last 10 s
M0 = lift_hole(M0, 540.5, 547.4, -31.0 + MG_DB, 9.0)    # «Possible Dreams» thins to −45 just before the music pause
M0 = lift_hole(M0, 576.5, 584.6, -32.0 + MG_DB, 9.0)    # the piano decays under the last sentence
M = M0 * duck_gain(V, DUCK)
S = ff(['-i', f'{W}/sfx_full.wav', '-af', 'lowpass=f=4000'], f'{W}/_s.wav')
mix = V + M + S
k = int(0.6 * SR); mix[-k:] *= np.linspace(1, 0, k)[:, None]
meter = pyln.Meter(SR); g = 10 ** ((-14.0 - meter.integrated_loudness(mix) - 0.05) / 20)
sf.write(f'{W}/pre_mix.wav', mix * g, SR, subtype='FLOAT')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W}/pre_mix.wav', '-af', 'aresample=192000,alimiter=limit=0.79:attack=3:release=60:level=false,aresample=48000',
                '-c:a', 'pcm_s24le', '-ar', str(SR), f'{W}/full_mix.wav'], check=True); os.remove(f'{W}/pre_mix.wav')
r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f'{W}/full_mix.wav', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
print('master gain %.2f dB' % (20 * np.log10(g)), '|', ' '.join(l.strip() for l in r.splitlines()[-12:] if 'I:' in l or 'Peak:' in l or 'LRA:' in l))
# report: stems after master gain
Vg, Mg, Sg = V * g, M * g, S * g
blk = int(0.4 * SR); nb = N // blk
def blk_lufs(x): m = pyln.Meter(SR, block_size=0.4); return np.array([m.integrated_loudness(x[i * blk:(i + 1) * blk]) if np.abs(x[i * blk:(i + 1) * blk]).max() > 1e-6 else -120 for i in range(nb)])
lv, lm, ls = blk_lufs(Vg), blk_lufs(Mg), blk_lufs(Sg); sp = lv > -35; gap = lv < -50
print(f'voice {meter.integrated_loudness(Vg):.1f} LUFS | music under speech (median of 0.4 s blocks) {np.median(lm[sp]):.1f}, in gaps {np.median(lm[gap]):.1f} | '
      f'SFX integrated {meter.integrated_loudness(Sg):.1f} (voice − {meter.integrated_loudness(Vg) - meter.integrated_loudness(Sg):.1f} dB), SFX 0.4 s max {ls.max():.1f}')
x, _ = sf.read(f'{W}/full_mix.wav'); print('sample peak %.2f dBFS, clipped samples %d' % (20 * np.log10(np.abs(x).max()), int((np.abs(x) >= 0.999).sum())))
M0g = M0 * g
for a, b in [(140, 160), (250, 262), (296, 310), (480, 494), (538, 562), (574, 585)]:  # un-ducked bed level around the crossfades, 1 s RMS (dBFS): must not jump
    print(f'bed {a}–{b} s:', ' '.join('%.1f' % (20 * np.log10(np.sqrt(np.mean(M0g[int(t * SR):int((t + 1) * SR)] ** 2)) + 1e-9)) for t in range(a, b)))

CH = [0, 53.91, 156.20, 222.42, 305.85, 398.00, 433.76, 489.47, 585.14]
print('music under speech per chapter (median 0.4 s LUFS):', ' '.join('%.1f' % np.median(lm[sp & (np.arange(nb) * 0.4 >= a) & (np.arange(nb) * 0.4 < b)]) for a, b in zip(CH, CH[1:])))
