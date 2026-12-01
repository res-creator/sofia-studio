"""Listen-check + timings for the io narration (faster-whisper small, CPU).
  python3 tools/io/vo_check.py            -> ../internet_off/words.json ([start, end, word], film s) + a per-paragraph report
Decodes vo_clone/vo.mp3 to 16 kHz wav with ffmpeg first, transcribes with word timestamps, then compares each paragraph of
vo_clone/segments.json with the words recognised inside its window (similarity of normalised letters; numbers are spelled in
the script, digits in the transcript, so digits are skipped). Flags: similarity < 0.85, speech rate outside 9–19 chars/s,
internal silence > 1.2 s. Report: ../internet_off/vo_clone/check.txt"""
import difflib, json, os, re, subprocess, sys
from faster_whisper import WhisperModel
EP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'internet_off'))
tmp = os.path.join(EP, 'vo_clone', '_vo16k.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(EP, 'vo_clone', 'vo.mp3'), '-ac', '1', '-ar', '16000', tmp], check=True)
m = WhisperModel(os.environ.get("WMODEL", "medium"), device='cpu', compute_type='int8', cpu_threads=os.cpu_count())
import soundfile as sf
audio, _sr = sf.read(tmp, dtype='float32')
segs, _ = m.transcribe(audio, language='ru', word_timestamps=True, beam_size=5, vad_filter=False)
W = [[round(w.start, 2), round(w.end, 2), w.word.strip()] for s in segs for w in s.words]
os.remove(tmp)
json.dump(W, open(os.path.join(EP, 'words.json'), 'w'), ensure_ascii=False)
norm = lambda t: re.sub(r'[^а-яa-z ]', '', t.lower().replace('ё', 'е'))
P = json.load(open(os.path.join(EP, 'vo_clone', 'segments.json')))
out = []
for p in P:
    if p['kind'] != 'voice': continue
    a, b = p['t'] - 0.3, p['t'] + p['dur'] + 0.3
    ws = [w for w in W if w[0] >= a and w[1] <= b]
    got = norm(' '.join(w[2] for w in ws)); ref = norm(p['text'])
    gw = [x for x in got.split()]; rw = [x for x in ref.split()]
    sim = difflib.SequenceMatcher(None, rw, gw).ratio()
    gaps = [ws[i + 1][0] - ws[i][1] for i in range(len(ws) - 1)]; mg = max(gaps) if gaps else 0
    rate = len(p['text']) / p['dur']
    flag = 'CHECK' if sim < 0.85 or not 9 <= rate <= 19 or mg > 1.2 else 'ok'
    out.append(f"{flag} t={p['t']:.2f} dur={p['dur']:.2f} sim={sim:.2f} rate={rate:.1f} maxgap={mg:.2f}\n  REF: {p['text']}\n  ASR: {' '.join(w[2] for w in ws)}")
open(os.path.join(EP, 'vo_clone', 'check.txt'), 'w').write('\n'.join(out))
print('\n'.join(l.split('\n')[0] for l in out)); print('words', len(W))
