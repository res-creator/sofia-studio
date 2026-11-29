# CREDITS — pilot «Как высоко можно построить?» (cold open)

Every real clip / photo / dataset used, with source, author, licence and URL. Generated from `footage.json` by `tools/make_credits.py`.
No AI-generated images, no news footage. 3D models, diagrams, the floor-indicator display and all type are drawn in code.

## Video clips

| File | Shot | Source | Author | Licence | URL | Use |
|---|---|---|---|---|---|---|
| footage/c02_concrete.mp4 | 0.02 | Pixabay | Joko_Narimo | Pixabay Content License | https://pixabay.com/videos/id-148541/ | trim 0.8–2.4 s, re-graded (+contrast/+saturation), no audio |
| footage/c03_crowd.mp4 | 0.03 | Pixabay | LaDoncella | Pixabay Content License | https://pixabay.com/videos/id-273582/ | trim 0.6–2.4 s, re-graded (+contrast/+saturation), no audio |
| footage/c05_shaft.mp4 | 0.05 | Wikimedia Commons | Sebastian Wallroth | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:View_upwards_the_Fernsehturm_Berlin_elevator_shaft.webm | trim 0.5–2.5 s, re-graded (+contrast/+saturation), no audio |
| footage/c06_burj_up.mp4 | 0.06 | Pixabay | maksoy | Pixabay Content License | https://pixabay.com/videos/id-203952/ | trim 0.0–2.0 s, re-graded (+contrast/+saturation), no audio |
| footage/c08_doors.mp4 | 0.08 | Pixabay | AliceTrinh22 | Pixabay Content License | https://pixabay.com/videos/id-171138/ | trim 4.1–6.5 s, re-graded (+contrast/+saturation), no audio; played in reverse, green screen keyed and replaced by the blurred sky-lobby photo below |
| footage/c10_atrium.mp4 | 0.10 | Pixabay | Skylent | Pixabay Content License | https://pixabay.com/videos/id-3735/ | trim 0.6–3.4 s, re-graded (+contrast/+saturation), no audio |
| footage/c14_clouds.mp4 | 0.14 | Pixabay | conghuynh8 | Pixabay Content License | https://pixabay.com/videos/id-265261/ | trim 0.5–3.5 s, re-graded (+contrast/+saturation), no audio |
| footage/c15_sunset.mp4 | 0.15 | Pixabay | engrahmad2653 | Pixabay Content License | https://pixabay.com/videos/id-296958/ | trim 0.0–2.0 s, re-graded (+contrast/+saturation), no audio |
| footage/c19_crane.mp4 | 0.19 | Pixabay | fokus_media | Pixabay Content License | https://pixabay.com/videos/id-206315/ | trim 2.0–4.0 s, re-graded (+contrast/+saturation), no audio |

## Photos, imagery, data

| File | Shot | Source | Author | Licence | URL |
|---|---|---|---|---|---|
| img/hoist_ropes.jpg | 0.04 | Wikimedia Commons | Harrihealey02 | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Elevator_hoist_ropes_on_top_of_Lift_car.jpg |
| img/arabia_s2.jpg | 0.16 | Sentinel-2 cloudless 2016 (s2maps.eu) | EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 & 2017) | CC BY 4.0 | https://s2maps.eu |
| data/arabia_map.json | 0.16 | Natural Earth 1:50m admin-0 countries | Natural Earth | Public domain | https://www.naturalearthdata.com/ |
| img/flag_sa.png | 0.16 | Flagpedia (flagcdn.com) | national flag of Saudi Arabia | Public domain (national flag) | https://flagpedia.net/saudi-arabia |
| img/flag_ae.png | 0.16 | Flagpedia (flagcdn.com) | national flag of the UAE | Public domain (national flag) | https://flagpedia.net/united-arab-emirates |
| (background of c08_doors) | 0.08 | Wikimedia Commons | Baycrest | CC BY-SA 2.5 | https://commons.wikimedia.org/wiki/File:One_Island_East_37F_Sky_Lobby.jpg |

On-screen credit lines (bottom-right, rule 9 of VISUAL_STANDARD): «Видео: Sebastian Wallroth, CC BY 3.0»; «Фото: Harrihealey02, CC BY-SA 3.0»; «Снимок: Sentinel-2 cloudless 2016, EOX, CC BY 4.0».
CC BY-SA 2.5 background of shot 0.08 is blurred behind the doors; add its credit to the YouTube description together with the lines below.

## YouTube description block

Видео: Pixabay (AliceTrinh22, Joko_Narimo, LaDoncella, Skylent, conghuynh8, engrahmad2653, fokus_media, maksoy), Wikimedia Commons (Sebastian Wallroth, CC BY 3.0; Harrihealey02, CC BY-SA 3.0; Baycrest, CC BY-SA 2.5).
Спутниковые снимки: Sentinel-2 cloudless 2016 – https://s2maps.eu, EOX IT Services GmbH (содержит изменённые данные Copernicus Sentinel 2016 и 2017 гг.), CC BY 4.0. Границы: Natural Earth (public domain).

## Sound

- Narration: `ru_geo/building_height/vo_clone/vo.mp3` (channel voice, film 0–31.5 s).
- Music: `ru_geo/building_height/music.wav` (the episode track, same licence as the episode), ducked under the voice.
- SFX: synthesized in code (numpy, `tools/sfx_c0_cold_open.py`), no samples.

## Fonts and code

- Montserrat (variable, Cyrillic+Latin) — Julieta Ulanovsky et al., SIL OFL 1.1 (`public/fonts/OFL-Montserrat.txt`), via Google Fonts.
- Golos Text — Paratype, SIL OFL 1.1, via Google Fonts.
- Remotion 4.0.547 (Remotion licence: free for individuals / companies up to 3 people), three.js r179 (MIT), @react-three/fiber (MIT), @react-three/drei (MIT).
