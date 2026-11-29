"""Chapter 6 audio mix (agent D). Same chain as tools/mix_audio.py (music ducked under VO by sidechain, SFX, −14 LUFS),
but ../building_height/music.wav ends at 537.05 s while chapter 6 runs to 612.62 s: the music bed for this window is the
original track from the chapter start to 534 s, then a 3 s crossfade into the same track from 380 s (same mood), so the
music never drops out under the finale. Ends with the narration file (vo.mp3) plus a 0.6 s fade.
Usage: python3 tools/mix_c6_limit.py <sfx.wav> <film_from_s> <dur_s> <out.wav>"""
import subprocess, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = os.path.join(ROOT, '..', 'building_height')
sfx, t0, dur, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
music = os.path.join(EP, 'music.wav'); vo = os.path.join(EP, 'vo_clone', 'vo.mp3')
A_END, B_FROM, XF = 534.0, 380.0, 3.0
fade = 0.6
fc = ('[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,asplit=2[v][vs];'
      f'[1:a]aresample=48000,aformat=channel_layouts=stereo[ma];[2:a]aresample=48000,aformat=channel_layouts=stereo[mb];'
      f'[ma][mb]acrossfade=d={XF}:c1=tri:c2=tri,volume=0.85[m];'
      '[m][vs]sidechaincompress=threshold=0.025:ratio=7:attack=15:release=450:makeup=1[md];'
      '[3:a]aresample=48000,aformat=channel_layouts=stereo[s];'
      f'[v][md][s]amix=inputs=3:duration=first:normalize=0,atrim=0:{dur},afade=t=out:st={dur - fade}:d={fade},'
      f'loudnorm=I=-14:TP=-1.5:LRA=9,apad=whole_dur={dur}')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t0), '-t', str(dur + 0.5), '-i', vo,
                '-ss', str(t0), '-t', str(A_END - t0), '-i', music,
                '-ss', str(B_FROM), '-t', str(dur - (A_END - t0) + XF + 1), '-i', music, '-i', sfx,
                '-filter_complex', fc, '-ar', '48000', '-ac', '2', '-t', str(dur), out], check=True)
print('mix ->', out)
