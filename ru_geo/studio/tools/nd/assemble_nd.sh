#!/usr/bin/env bash
# Editor pass, «Требовать диплом перестали. А без диплома всё равно не берут» (nd, Dec 1 2026; copy of tools/nh/assemble_nh.sh): the 8 chapter
# videos -> one film with ONE continuous sound mix (the per-chapter mixes are dropped).
#   tools/nd/assemble_nd.sh <workdir>     (run detached, nice, one encode at a time)
# Audio (AUDIO=1 to rebuild): SFX cue sheets tools/nd/sfx_nd_cN.py -> tools/nd/sfx_bus_nd.py (one bus, 24 dB under the voice, ducked
# 6 dB under speech, 0.4 s peaks ≥ 14 dB under) -> tools/nd/mix_full_nd.py (vo.mp3 unchanged + music_full.wav ducked under speech,
# thin bed at 38–42 s and the decaying tail 553–567.7 s lifted + SFX bus low-passed 4 kHz; −14 LUFS, TP ≤ −1.5 dBTP) = <workdir>/full_mix.wav.
# Video: chapter mp4s concatenated by stream copy (17031 frames = 567.7 s) + new audio (AAC 320k) = <workdir>/full.mp4 (a temporary
# master, deleted at the end to save disk).
# Outputs in out/episodes/no_diploma: no_diploma_1080p_yt.mp4 (2-pass 5.0 Mb/s, < 380 MiB), no_diploma_share.mp4 (720p, 2-pass 560 kb/s,
# ≤ 49 MB; AAC 96k overshoots, so its audio gets an extra limiter, TP ≤ −1).
set -e
S=$(realpath "$1"); mkdir -p "$S/sfx"
ST=$(cd "$(dirname "$0")/../.." && pwd); EP=$ST/../no_diploma; O=$ST/out/episodes/no_diploma
cd "$ST/tools/nd"
for p in "nd_c0 1962" "nd_c1 2200" "nd_c2 2536" "nd_c3 1931" "nd_c4 2603" "nd_c5 2440" "nd_c6 2032" "nd_c7 1327"; do set -- $p
  [ -s "$S/sfx/$1.wav" ] || python3 sfx_$1.py $(python3 -c "print($2/30)") "$S/sfx/$1.wav" >&2
  echo "file '$O/$1.mp4'"; done > "$S/concat.txt"
if [ "${AUDIO:-0}" = 1 ] || [ ! -s "$S/full_mix.wav" ]; then
  python3 sfx_bus_nd.py "$S/sfx" $EP/vo_clone/vo.mp3 "$S/sfx_full.wav" 24 6
  python3 mix_full_nd.py "$S" -4.5 6
fi
[ "${AUDIO_ONLY:-0}" = 1 ] && exit 0
cd "$S"; D=567.7
echo master $(date)
ffmpeg -v error -y -f concat -safe 0 -i concat.txt -i full_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -ar 48000 -t $D -movflags +faststart full.mp4
echo yt $(date)
ffmpeg -v error -y -i full.mp4 -map 0:v -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile yt2p -an -f mp4 /dev/null
ffmpeg -v error -y -i full.mp4 -i full_mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile yt2p -c:a aac -b:a 192k -ar 48000 -t $D -movflags +faststart $O/no_diploma_1080p_yt.part.mp4
mv $O/no_diploma_1080p_yt.part.mp4 $O/no_diploma_1080p_yt.mp4
echo share $(date)
ffmpeg -v error -y -i full.mp4 -map 0:v -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 560k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile sh2p -an -f mp4 /dev/null
ffmpeg -v error -y -i full.mp4 -i full_mix.wav -map 0:v -map 1:a -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 560k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile sh2p -af "aresample=192000,alimiter=limit=0.7:attack=2:release=60:level=false,aresample=48000" -c:a aac -b:a 96k -ar 48000 -t $D -movflags +faststart $O/no_diploma_share.part.mp4
mv $O/no_diploma_share.part.mp4 $O/no_diploma_share.mp4
rm -f yt2p* sh2p* full.mp4
echo ENCDONE $(date)
