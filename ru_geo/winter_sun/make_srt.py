"""Build video/winter_sun_ru.srt (winter_sun copy of becoming_dad/make_srt.py) from film.json captions (script text) aligned to the real voice.
Word times: faster-whisper (small, word_timestamps) on vo_clone/vo.mp3, saved as JSON [[start, end, word], ...].
Usage: python3 make_srt.py words.json"""
import json, re, sys, difflib, os
HERE = os.path.dirname(os.path.abspath(__file__))
film = json.load(open(os.path.join(HERE, 'film.json')))
caps = [c for s in film['segs'] if s['kind'] == 'voice' for c in s['captions']]
W = json.load(open(sys.argv[1]))
norm = lambda w: re.sub(r'[^0-9a-zа-я]', '', w.lower().replace('ё', 'е'))
# whisper tokens ('-то' comes as its own token: glue to the previous word)
wt = []
for s, e, w in W:
    if w.startswith('-') and wt: wt[-1] = [wt[-1][0], e, wt[-1][2] + w]
    else: wt.append([s, e, w.strip()])
wn = [norm(w[2]) for w in wt]
sw = []  # (caption index, normalised word)
for i, (_, _, txt) in enumerate(caps):
    for w in txt.split(): sw.append((i, norm(w)))
sm = difflib.SequenceMatcher(None, [w for _, w in sw], wn, autojunk=False)
m = {}
for a, b, n in sm.get_matching_blocks():
    for k in range(n): m[a + k] = b + k
print('matched', len(m), 'of', len(sw))
def word_time(k, edge):
    if k in m: return wt[m[k]][0] if edge == 0 else wt[m[k]][1]
    return None
# per caption: whisper token span [first, last]; unmatched edge words (numbers spoken as words vs digits in whisper,
# misheard words) take the neighbouring unmatched whisper tokens between the captions
span = []
for i in range(len(caps)):
    idx = [m[k] for k, (ci, _) in enumerate(sw) if ci == i and k in m]
    span.append([min(idx), max(idx)] if idx else None)
cues = []
for i, (t0, t1, txt) in enumerate(caps):
    if span[i] is None:
        cues.append([t0, t1, txt]); continue
    a, b = span[i]
    ks = [k for k, (ci, _) in enumerate(sw) if ci == i]
    if ks[0] not in m:  # leading words unmatched: start right after the previous caption's last token
        prev = next((span[j][1] for j in range(i - 1, -1, -1) if span[j]), -1)
        a = min(a, prev + 1)
    if ks[-1] not in m:
        nxt = next((span[j][0] for j in range(i + 1, len(caps)) if span[j]), len(wt))
        b = max(b, nxt - 1)
    cues.append([wt[a][0], wt[b][1], txt])
# keep order, no overlaps, min 0.8 s on screen, small hold after the last word
for i, c in enumerate(cues):
    nxt = cues[i + 1][0] if i + 1 < len(cues) else 545.2
    c[1] = min(max(c[1] + 0.25, c[0] + 0.8), nxt - 0.04)
# winter_sun: a cue shorter than 1.0 s is merged with the next one (or the previous) when the text still fits in 2 lines × 42
def fits(t): return len(t) <= 42 or len(t) <= 85 and all(len(x) <= 42 for x in (t[:min([i for i, ch in enumerate(t) if ch == ' '], key=lambda i: abs(i - len(t) / 2))], t[min([i for i, ch in enumerate(t) if ch == ' '], key=lambda i: abs(i - len(t) / 2)) + 1:]))
i = 0
while i < len(cues):
    a, b, t = cues[i]
    if b - a < 1.0:
        if i + 1 < len(cues) and fits(t + ' ' + cues[i + 1][2]) and cues[i + 1][0] - b < 0.5:
            cues[i] = [a, cues[i + 1][1], t + ' ' + cues[i + 1][2]]; del cues[i + 1]; continue
        if i > 0 and fits(cues[i - 1][2] + ' ' + t) and a - cues[i - 1][1] < 0.5:
            cues[i - 1] = [cues[i - 1][0], b, cues[i - 1][2] + ' ' + t]; del cues[i]; i -= 1; continue
    i += 1
print('short cues left', sum(1 for c in cues if c[1] - c[0] < 1.0))
def wrap(t, n=42):
    if len(t) <= n: return t
    sp = [i for i, ch in enumerate(t) if ch == ' ']
    i = min(sp, key=lambda i: abs(i - len(t) / 2))
    a, b = t[:i], t[i + 1:]
    assert len(a) <= n and len(b) <= n, t
    return a + '\n' + b
ts = lambda x: '%02d:%02d:%02d,%03d' % (int(x // 3600), int(x % 3600 // 60), int(x % 60), round((x - int(x)) * 1000) % 1000)
out = os.path.join(HERE, 'video', 'winter_sun_ru.srt')
with open(out, 'w', encoding='utf-8') as f:
    for i, (a, b, t) in enumerate(cues, 1):
        f.write(f'{i}\n{ts(a)} --> {ts(b)}\n{wrap(t)}\n\n')
print('srt', out, len(cues), 'cues; max shift vs film.json', max(abs(c[0] - k[0]) for c, k in zip(cues, caps)))
