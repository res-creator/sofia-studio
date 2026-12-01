"""Editor pass (no_heirs, Dec 1 2026; nh copy of tools/as/mix_full_as.py, lift_hole from tools/fb/mix_full_fb.py): ONE continuous final mix
for the whole film (replaces the 9 per-chapter mixes; the chapters' own audio has 0.6 s fades at every boundary and is not used).
  python3 tools/nh/mix_full_nh.py <workdir> [music_gain_db=-4] [duck_db=6]      needs <workdir>/sfx_full.wav (tools/nh/sfx_bus_nh.py)
Voice: ../no_heirs/vo_clone/vo.mp3 unchanged at 0. Music: ../no_heirs/music_full.wav (one bed, tools/nh/music_bed.py; 5 s crossfades
176.7–181.7, 335.6–340.6 and 470–475; MUSIC PAUSES 230.31–236.86 and 549.70–554.70 with no voice, the bed un-ducks there by itself),
ducked `duck_db` under speech by a smooth voice envelope (80 ms attack, 0.25 s hold, 0.7 s release). SFX: the bus, low-passed 4 kHz.
Stems are summed here, one master gain sets −14.0 LUFS integrated, then an oversampled limiter (TP ≤ −1.5 dBTP).
Writes <workdir>/full_mix.wav (48 kHz 24-bit) and prints the loudness report (music under speech / in gaps, SFX vs voice, seams)."""
import os, subprocess, sys, numpy as np, soundfile as sf, pyloudnorm as pyln
W = sys.argv[1]; MG_DB = float(sys.argv[2]) if len(sys.argv) > 2 else -4.0; DUCK = float(sys.argv[3]) if len(sys.argv) > 3 else 6.0
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'no_heirs'))
SR = 48000; D = 18186 / 30; N = int(round(D * SR))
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
def lift_hole(m, a=463.5, b=471.0, floor_db=-30.0, max_db=10.0):
    """«Home» thins out as it ends at film ~464–469 s (bed −31…−41 dBFS while the rest sits ~−28) before «Tapis» fades in at 470:
    lift it toward `floor_db` (1 s RMS, smoothed over ~1.2 s, at most `max_db`), only inside [a, b]."""
    hop = int(0.1 * SR); i0, i1 = int(a * SR), int(b * SR); seg = m[i0:i1, 0] ** 2 + m[i0:i1, 1] ** 2
    nb = len(seg) // hop; e = np.sqrt(np.convolve(seg[:nb * hop].reshape(nb, hop).mean(1) / 2, np.ones(10) / 10, 'same'))
    g_db = np.clip(floor_db - 20 * np.log10(e + 1e-9), 0, max_db); g_db = np.convolve(g_db, np.hanning(13) / np.hanning(13).sum(), 'same')
    g_db[:6] *= np.linspace(0, 1, 6); g_db[-6:] *= np.linspace(1, 0, 6)
    g = 10 ** (np.interp(np.arange(i1 - i0) / hop, np.arange(nb), g_db) / 20); out = m.copy(); out[i0:i1] *= g[:, None]
    print('music hole %.0f–%.0f s: lift up to %.1f dB' % (a, b, g_db.max())); return out
M0 = lift_hole(M0)
M = M0 * duck_gain(V, DUCK)
S = ff(['-i', f'{W}/sfx_full.wav', '-af', 'lowpass=f=4000'], f'{W}/_s.wav')
mix = V + M + S
k = int(1.5 * SR); mix[-k:] *= np.linspace(1, 0, k)[:, None]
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
for a, b in [(174, 184), (333, 343), (462, 478), (228, 239), (547, 557)]:  # un-ducked bed level around the crossfades, 1 s RMS (dBFS): must not jump
    print(f'bed {a}–{b} s:', ' '.join('%.1f' % (20 * np.log10(np.sqrt(np.mean(M0g[int(t * SR):int((t + 1) * SR)] ** 2)) + 1e-9)) for t in range(a, b)))

CH = [0, 58.87, 109.10, 181.69, 242.51, 340.57, 410.81, 482.93, 548.70, 606.19]
print('music under speech per chapter (median 0.4 s LUFS):', ' '.join('%.1f' % np.median(lm[sp & (np.arange(nb) * 0.4 >= a) & (np.arange(nb) * 0.4 < b)]) for a, b in zip(CH, CH[1:])))
