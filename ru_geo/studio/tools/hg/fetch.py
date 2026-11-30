"""Download + prep + register footage for hired_grandchild (hg).
  python3 tools/hg/fetch.py px <pixabay_id> <name> <ss> <dur> [speed] [chapter]
  python3 tools/hg/fetch.py cv <coverr_id> <name> <ss> <dur> [speed] [chapter]
Raw file -> raw/hg/, prepared clip -> public/footage/hg/<name>.mp4 (tools/prep_footage.sh), record appended to footage.json
"clips" (re-read right before writing; JSON stays valid). Pixabay: key from env PIXABAY_API_KEY (never printed), picks the smallest
rendition >= 1920 px wide. Coverr: API key is injected by the proxy. Delete raw/hg/* after the episode is rendered."""
import json, os, subprocess, sys, urllib.parse, urllib.request
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src, vid, name, ss, dur = sys.argv[1:6]; speed = sys.argv[6] if len(sys.argv) > 6 else '1'; chapter = sys.argv[7] if len(sys.argv) > 7 else 'hg_c0'
os.makedirs(f'{R}/raw/hg', exist_ok=True); os.makedirs(f'{R}/public/footage/hg', exist_ok=True)
UA = {"User-Agent": "studio-footage-fetch/1.0"}
if src == 'px':
    u = "https://pixabay.com/api/videos/?" + urllib.parse.urlencode({"key": os.environ["PIXABAY_API_KEY"], "id": vid})
    h = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30))["hits"][0]
    if 'ai generated' in h['tags'].lower(): sys.exit('AI-generated clip refused')
    vs = [v for v in h["videos"].values() if v.get("url")]; ok = sorted([v for v in vs if v["width"] >= 1920], key=lambda v: v["width"]) or sorted(vs, key=lambda v: -v["width"])
    url = ok[0]["url"]; raw = f'{R}/raw/hg/px{vid}.mp4'
    rec = dict(name=f'hg/{name}', chapter=chapter, local=f'raw/hg/px{vid}.mp4', download=url, ss=float(ss), dur=float(dur), source="Pixabay",
               page=h["pageURL"], author=h.get("user"), license="Pixabay Content License (free, no attribution required)", credit=f'Pixabay / {h.get("user")}')
else:
    h = json.loads(subprocess.run(['curl', '-sS', '-L', '--max-time', '60', f'https://api.coverr.co/videos/{vid}?urls=true'], capture_output=True, text=True).stdout)
    if h.get('is_ai_generated'): sys.exit('AI-generated clip refused')
    u = h.get('urls') or {}; url = u.get('mp4_download') or u.get('mp4'); raw = f'{R}/raw/hg/cv{vid}.mp4'
    rec = dict(name=f'hg/{name}', chapter=chapter, local=f'raw/hg/cv{vid}.mp4', download=url, ss=float(ss), dur=float(dur), source="Coverr",
               page=f"https://coverr.co/videos/{h.get('slug')}", author=(h.get('author') or {}).get('name') if isinstance(h.get('author'), dict) else h.get('author'),
               license="Coverr License (free for commercial use, no attribution required)", credit="Coverr")
if not os.path.exists(raw) or os.path.getsize(raw) < 1000:
    subprocess.run(['curl', '-sS', '-L', '-A', UA["User-Agent"], '--max-time', '100', '-o', raw, url], check=True)
info = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=width,height', '-of', 'csv=p=0', raw], capture_output=True, text=True).stdout.split()
print('raw', raw, info)
if float(dur) > 0:
    subprocess.run(['bash', f'{R}/tools/prep_footage.sh', f'hg/{name}', raw, ss, dur, speed], check=True, stdin=subprocess.DEVNULL)
F = f'{R}/footage.json'; d = json.load(open(F))
d['clips'] = [c for c in d['clips'] if c.get('name') != rec['name']] + [rec]
tmp = F + '.tmp'; json.dump(d, open(tmp, 'w'), ensure_ascii=False, indent=1); json.load(open(tmp)); os.replace(tmp, F)
print('registered', rec['name'], rec['page'])
