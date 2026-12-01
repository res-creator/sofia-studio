#!/usr/bin/env bash
# Editor pass, «Что если бы вместо стипендии вам платили нейросетью?» (as, Dec 1 2026; copy of tools/fb/assemble_fb.sh): the 8 chapter
# videos -> one film with ONE continuous sound mix (the per-chapter mixes are dropped).
#   tools/as/assemble_as.sh <workdir>     (run detached, nice, one encode at a time)
# Audio (AUDIO=1 to rebuild): SFX cue sheets tools/as/sfx_as_cN.py -> tools/as/sfx_bus_as.py (one bus, 24 dB under the voice, ducked
# 6 dB under speech, 0.4 s peaks ≥ 14 dB under) -> tools/as/mix_full_as.py (vo.mp3 unchanged + music_full.wav ducked under speech,
# thin bed at 516–520 s lifted + SFX bus low-passed 4 kHz; −14 LUFS, TP ≤ −1.5 dBTP) = <workdir>/full_mix.wav.
# Video: chapter mp4s concatenated by stream copy (17751 frames = 591.7 s) + new audio (AAC 320k) = <workdir>/full.mp4 (a temporary
# master, deleted at the end to save disk; the chapter files stay in out/episodes/ai_stipend).
# Outputs in out/episodes/ai_stipend: ai_stipend_1080p_yt.mp4 (2-pass 5 Mb/s, < 380 MiB), ai_stipend_share.mp4 (720p, 2-pass 520 kb/s, ≤ 49 MB; AAC 96k overshoots, so its audio gets an extra −3 dB limiter: −14.2 LUFS, TP −1.7).
set -e
S=$(realpath "$1"); mkdir -p "$S/sfx"
ST=$(cd "$(dirname "$0")/../.." && pwd); EP=$ST/../ai_stipend; O=$ST/out/episodes/ai_stipend
cd "$ST/tools/as"
for p in "as_c0 1601" "as_c1 2431" "as_c2 1719" "as_c3 2631" "as_c4 2415" "as_c5 3169" "as_c6 1921" "as_c7 1864"; do set -- $p
  [ -s "$S/sfx/$1.wav" ] || python3 sfx_$1.py $(python3 -c "print($2/30)") "$S/sfx/$1.wav" >&2
  echo "file '$O/$1.mp4'"; done > "$S/concat.txt"
if [ "${AUDIO:-0}" = 1 ] || [ ! -s "$S/full_mix.wav" ]; then
  python3 sfx_bus_as.py "$S/sfx" $EP/vo_clone/vo.mp3 "$S/sfx_full.wav" 24 6
  python3 mix_full_as.py "$S" -4.5 6
fi
[ "${AUDIO_ONLY:-0}" = 1 ] && exit 0
cd "$S"; D=591.7
echo master $(date)
ffmpeg -v error -y -f concat -safe 0 -i concat.txt -i full_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -ar 48000 -t $D -movflags +faststart full.mp4
echo yt $(date)
ffmpeg -v error -y -i full.mp4 -map 0:v -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile yt2p -an -f mp4 /dev/null
ffmpeg -v error -y -i full.mp4 -i full_mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile yt2p -c:a aac -b:a 192k -ar 48000 -t $D -movflags +faststart $O/ai_stipend_1080p_yt.part.mp4
mv $O/ai_stipend_1080p_yt.part.mp4 $O/ai_stipend_1080p_yt.mp4
echo share $(date)
ffmpeg -v error -y -i full.mp4 -map 0:v -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile sh2p -an -f mp4 /dev/null
ffmpeg -v error -y -i full.mp4 -i full_mix.wav -map 0:v -map 1:a -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile sh2p -af "aresample=192000,alimiter=limit=0.7:attack=2:release=60:level=false,aresample=48000" -c:a aac -b:a 96k -ar 48000 -t $D -movflags +faststart $O/ai_stipend_share.part.mp4
mv $O/ai_stipend_share.part.mp4 $O/ai_stipend_share.mp4
rm -f yt2p* sh2p* full.mp4
echo ENCDONE $(date)
