"""Build video/people_now_ru.srt (pn copy of ru_geo/no_diploma/make_srt.py, Dec 1 2026) from film.json captions (script text) aligned to the real voice.
Word times: words.json (faster-whisper word timestamps on vo_clone/vo.mp3, tools/pn/vo_check.py), JSON [[start, end, word], ...].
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
    # unmatched edge words take the unmatched whisper tokens between the captions; when BOTH sides of a boundary have unmatched words
    # (numbers: «четыре тысячи шестьсот. Тысяча четыреста» vs whisper «4600. 1400»), the gap tokens are split half / half (nd fix)
    kp = [k for k, (ci, _) in enumerate(sw) if ci == i - 1]; kn = [k for k, (ci, _) in enumerate(sw) if ci == i + 1]
    if ks[0] not in m:  # leading words unmatched
        prev = next((span[j][1] for j in range(i - 1, -1, -1) if span[j]), -1)
        gap = a - prev - 1
        a = min(a, prev + 1 + (gap // 2 if (kp and kp[-1] not in m and gap > 1) else 0))
    if ks[-1] not in m:
        nxt = next((span[j][0] for j in range(i + 1, len(caps)) if span[j]), len(wt))
        gap = nxt - b - 1
        b = max(b, nxt - 1 - ((gap - gap // 2) if (kn and kn[0] not in m and gap > 1) else 0))
    cues.append([wt[a][0], wt[b][1], txt])
# whisper sometimes starts a word inside a voice pause (the first «У» at 0.00 while speech starts at 1.06): start such cues at the pause end
P = [tuple(map(float, l.split('-'))) for l in open(os.path.join(HERE, 'pauses.txt')) if '-' in l]
for c in cues:
    for a, b in P:
        if a <= c[0] < b - 0.05 and b < c[1] - 0.3: c[0] = b
# keep order, no overlaps, min 0.8 s on screen, small hold after the last word
for i, c in enumerate(cues):
    nxt = cues[i + 1][0] if i + 1 < len(cues) else 585.13
    c[1] = min(max(c[1] + 0.25, c[0] + 0.8), nxt - 0.04)
def wrap(t, n=42):
    if len(t) <= n: return t
    sp = [i for i, ch in enumerate(t) if ch == ' ']
    i = min(sp, key=lambda i: abs(i - len(t) / 2))
    a, b = t[:i], t[i + 1:]
    assert len(a) <= n and len(b) <= n, t
    return a + '\n' + b
def ts(x):
    ms = int(round(x * 1000)); return '%02d:%02d:%02d,%03d' % (ms // 3600000, ms // 60000 % 60, ms // 1000 % 60, ms % 1000)
os.makedirs(os.path.join(HERE, 'video'), exist_ok=True)
out = os.path.join(HERE, 'video', 'people_now_ru.srt')
with open(out, 'w', encoding='utf-8') as f:
    for i, (a, b, t) in enumerate(cues, 1):
        f.write(f'{i}\n{ts(a)} --> {ts(b)}\n{wrap(t)}\n\n')
print('srt', out, len(cues), 'cues; max shift vs film.json', max(abs(c[0] - k[0]) for c, k in zip(cues, caps)))
