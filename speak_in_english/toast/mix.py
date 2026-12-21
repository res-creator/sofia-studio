#!/usr/bin/env python3
"""Mix voices + sfx + ducked music from sounds.json -> out/mix.wav (-14 LUFS).
Usage: node episode.js sounds > sounds.json && python3 mix.py"""
import json, subprocess, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open('sounds.json'))
T = d['total']
voices = [s for s in d['sounds'] if s['file'].startswith('audio/')]
sfx = [s for s in d['sounds'] if not s['file'].startswith('audio/')]

def bus(items, label):
    ins, parts = [], []
    for i, s in enumerate(items):
        ins += ['-i', s['file']]
        ms = int(round(s['t'] * 1000))
        parts.append((i, ms, s['vol']))
    return ins, parts

args = ['ffmpeg', '-y', '-loglevel', 'error']
fil = []
idx = 0
def add_bus(items, name):
    global idx
    labels = []
    for s in items:
        args.extend(['-i', s['file']])
        ms = int(round(s['t'] * 1000))
        fil.append(f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,volume={s['vol']},adelay={ms}|{ms}[{name}{idx}]")
        labels.append(f"[{name}{idx}]"); idx += 1
    fil.append(f"{''.join(labels)}amix=inputs={len(labels)}:normalize=0:duration=longest,apad,atrim=0:{T:.3f}[{name}]")

add_bus(voices, 'v')
add_bus(sfx, 'x')
args.extend(['-i', 'sfx/music.mp3']); mi = idx; idx += 1
fil.append(f"[v]asplit=2[vk][vo]")
fil.append(f"[{mi}:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.32,apad,atrim=0:{T:.3f},"
           f"afade=t=in:d=0.4,afade=t=out:st={T-2.5:.3f}:d=2.5[m]")
fil.append("[m][vk]sidechaincompress=threshold=0.03:ratio=6:attack=40:release=450[md]")
fil.append("[vo][x][md]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
os.makedirs('out', exist_ok=True)
args += ['-filter_complex', ';'.join(fil), '-map', '[out]', '-ar', '48000', 'out/mix.wav']
subprocess.run(args, check=True)
print('ok out/mix.wav')
