"""Timing data for the io narration (run after make_clone_vo.py; then vo_check.py for words.json):
  python3 tools/io/film_data.py   -> ../internet_off/film.json (segments + caption ESTIMATES, flat2d/tools/build_film.py),
                                     ../internet_off/env.json (voice loudness per frame, 30 fps, flat2d/tools/make_env.py),
                                     ../internet_off/pauses.txt (silencedetect −38 dB / 0.18 s on vo.mp3: «start-end» per line, film s)."""
import os, re, subprocess, sys
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'internet_off'))
FT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'flat2d', 'tools'))
subprocess.run([sys.executable, os.path.join(FT, 'build_film.py'), EP], check=True)
subprocess.run([sys.executable, os.path.join(FT, 'make_env.py'), EP], check=True)
r = subprocess.run(['ffmpeg', '-i', os.path.join(EP, 'vo_clone', 'vo.mp3'), '-af', 'silencedetect=noise=-38dB:d=0.18', '-f', 'null', '-'], capture_output=True, text=True).stderr
S = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r)]; E = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r)]
open(os.path.join(EP, 'pauses.txt'), 'w').write('\n'.join(f'{a:.2f}-{b:.2f}' for a, b in zip(S, E)) + '\n')
print('pauses', len(S))
