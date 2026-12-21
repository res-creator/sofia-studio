#!/usr/bin/env python3
"""Voice every line of lines.json with ElevenLabs (key injected by the proxy or ELEVEN_API_KEYS env var).
Narrator: eleven_multilingual_v2 (audio tags stripped); characters: eleven_v3 (tags kept). Max 2 requests at once, ~3 s apart.
python3 tts.py [ids...]  -> audio/<id>.mp3"""
import json, os, re, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
D = os.path.dirname(os.path.abspath(__file__)); cfg = json.load(open(os.path.join(D, 'lines.json'), encoding='utf-8'))
KEY = (os.environ.get('ELEVEN_API_KEYS') or 'proxy').split(',')[0].strip()
ids = sys.argv[1:]
def tts(row):
    lid, who, text = row; out = os.path.join(D, 'audio', lid + '.mp3')
    if os.path.exists(out) and not ids: return lid, 'skip'
    nar = who == 'nar'
    body = {'text': re.sub(r'\[[^\]]*\]\s*', '', text).strip() if nar else text,
            'model_id': 'eleven_multilingual_v2' if nar else 'eleven_v3',
            'voice_settings': {'stability': 0.5 if nar else 0.4, 'similarity_boost': 0.8}}
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{cfg['voices'][who]}?output_format=mp3_44100_128",
        data=json.dumps(body).encode(), headers={'xi-api-key': KEY, 'Content-Type': 'application/json'})
    for a in range(3):
        try:
            open(out, 'wb').write(urllib.request.urlopen(req, timeout=120).read()); return lid, 'ok'
        except Exception as e: err = e; time.sleep(5)
    return lid, 'FAIL %s' % err
rows = [r for r in cfg['lines'] if not ids or r[0] in ids]
with ThreadPoolExecutor(2) as ex:
    futs = []
    for r in rows: futs.append(ex.submit(tts, r)); time.sleep(3)
    for f in futs: print(*f.result(), flush=True)
