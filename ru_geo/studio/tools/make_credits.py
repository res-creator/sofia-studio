"""Generate CREDITS.md from footage.json (+ fixed entries for fonts, code, narration, music)."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
m = json.load(open(os.path.join(ROOT, 'footage.json')))
L = ['# CREDITS — pilot «Как высоко можно построить?» (cold open)', '',
     'Every real clip / photo / dataset used, with source, author, licence and URL. Generated from `footage.json` by `tools/make_credits.py`.',
     'No AI-generated images, no news footage. 3D models, diagrams, the floor-indicator display and all type are drawn in code.', '',
     '## Video clips', '', '| File | Shot | Source | Author | Licence | URL | Use |', '|---|---|---|---|---|---|---|']
for c in m['clips']:
    use = f"trim {c['ss']}–{c['ss'] + c['dur']:.1f} s, re-graded (+contrast/+saturation), no audio"
    if c.get('special'): use += '; played in reverse, green screen keyed and replaced by the blurred sky-lobby photo below'
    L.append(f"| footage/{c['name']}.mp4 | {c['shot']} | {c['source']} | {c['author']} | {c['licence']} | {c['page']} | {use} |")
L += ['', '## Photos, imagery, data', '', '| File | Shot | Source | Author | Licence | URL |', '|---|---|---|---|---|---|']
for s in m['stills']:
    L.append(f"| {s['name']} | {s['shot']} | {s['source']} | {s['author']} | {s['licence']} | {s['page']} |")
L.append("| (background of c08_doors) | 0.08 | Wikimedia Commons | Baycrest | CC BY-SA 2.5 | https://commons.wikimedia.org/wiki/File:One_Island_East_37F_Sky_Lobby.jpg |")
L += ['', 'On-screen credit lines (bottom-right, rule 9 of VISUAL_STANDARD): ' + '; '.join(f"«{x['onscreen']}»" for x in m['clips'] + m['stills'] if x.get('onscreen')) + '.',
      'CC BY-SA 2.5 background of shot 0.08 is blurred behind the doors; add its credit to the YouTube description together with the lines below.', '',
      '## YouTube description block', '',
      'Видео: Pixabay (AlexKopeykin? нет — см. таблицу), Wikimedia Commons (Sebastian Wallroth, CC BY 3.0; Harrihealey02, CC BY-SA 3.0; Baycrest, CC BY-SA 2.5).'.replace('AlexKopeykin? нет — см. таблицу', ', '.join(sorted({c['author'] for c in m['clips'] if c['source'] == 'Pixabay'}))),
      'Спутниковые снимки: Sentinel-2 cloudless 2016 – https://s2maps.eu, EOX IT Services GmbH (содержит изменённые данные Copernicus Sentinel 2016 и 2017 гг.), CC BY 4.0. Границы: Natural Earth (public domain).', '',
      '## Sound', '', '- Narration: `ru_geo/building_height/vo_clone/vo.mp3` (channel voice, film 0–31.5 s).',
      '- Music: `ru_geo/building_height/music.wav` (the episode track, same licence as the episode), ducked under the voice.',
      '- SFX: synthesized in code (numpy, `tools/sfx_c0_cold_open.py`), no samples.', '',
      '## Fonts and code', '', '- Montserrat (variable, Cyrillic+Latin) — Julieta Ulanovsky et al., SIL OFL 1.1 (`public/fonts/OFL-Montserrat.txt`), via Google Fonts.',
      '- Golos Text — Paratype, SIL OFL 1.1, via Google Fonts.',
      '- Remotion 4.0.547 (Remotion licence: free for individuals / companies up to 3 people), three.js r179 (MIT), @react-three/fiber (MIT), @react-three/drei (MIT).']
open(os.path.join(ROOT, 'CREDITS.md'), 'w').write('\n'.join(L) + '\n')
print('ok')
