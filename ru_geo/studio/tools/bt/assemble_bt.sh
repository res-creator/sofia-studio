#!/usr/bin/env bash
# Editor pass, «Что если бы вы платили налог за то, что дышите?» (bt, Nov 30 2026): the 7 chapter videos -> one film with ONE continuous
# sound mix (the per-chapter mixes are dropped).   tools/bt/assemble_bt.sh <workdir>     (run detached, nice, one encode at a time)
# Audio (AUDIO=1 to rebuild): SFX cue sheets tools/bt/sfx_bt_cN.py -> tools/bt/sfx_bus_bt.py (one bus, 24 dB under the voice, ducked
# 6 dB under speech, 0.4 s peaks ≥ 14 dB under) -> tools/bt/mix_full_bt.py (vo.mp3 unchanged + music_full.wav ducked 6 dB under speech
# + SFX bus low-passed 4 kHz; −14 LUFS, TP ≤ −1.5 dBTP) = <workdir>/full_mix.wav.
# Video: chapter mp4s concatenated by stream copy (17052 frames = 568.4 s), new audio muxed (AAC 320k).
# Outputs in out/episodes/breath_tax: breath_tax_full.mp4, breath_tax_1080p_yt.mp4 (2-pass 5 Mb/s, < 380 MiB), breath_tax_share.mp4
# (720p, 2-pass 520 kb/s, ≤ 49 MB).
set -e
S=$(realpath "$1"); mkdir -p "$S/sfx"
ST=$(cd "$(dirname "$0")/../.." && pwd); EP=$ST/../breath_tax; O=$ST/out/episodes/breath_tax
cd "$ST/tools/bt"
for p in "bt_c0 1711" "bt_c1 2423" "bt_c2 2804" "bt_c3 2231" "bt_c4 2673" "bt_c5 2727" "bt_c6 2483"; do set -- $p
  [ -s "$S/sfx/$1.wav" ] || python3 sfx_$1.py $(python3 -c "print($2/30)") "$S/sfx/$1.wav" >&2
  echo "file '$O/$1.mp4'"; done > "$S/concat.txt"
if [ "${AUDIO:-0}" = 1 ] || [ ! -s "$S/full_mix.wav" ]; then
  python3 sfx_bus_bt.py "$S/sfx" $EP/vo_clone/vo.mp3 "$S/sfx_full.wav" 24 6
  python3 mix_full_bt.py "$S" -4.5 6
fi
[ "${AUDIO_ONLY:-0}" = 1 ] && exit 0
cd "$S"; D=568.4
echo master $(date)
ffmpeg -v error -y -f concat -safe 0 -i concat.txt -i full_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -ar 48000 -t $D -movflags +faststart $O/breath_tax_full.part.mp4
mv $O/breath_tax_full.part.mp4 $O/breath_tax_full.mp4
echo yt $(date)
ffmpeg -v error -y -i $O/breath_tax_full.mp4 -map 0:v -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile yt2p -an -f mp4 /dev/null
ffmpeg -v error -y -i $O/breath_tax_full.mp4 -map 0:v -map 0:a -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile yt2p -c:a aac -b:a 192k -movflags +faststart $O/breath_tax_1080p_yt.part.mp4
mv $O/breath_tax_1080p_yt.part.mp4 $O/breath_tax_1080p_yt.mp4
echo share $(date)
ffmpeg -v error -y -i $O/breath_tax_full.mp4 -map 0:v -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile sh2p -an -f mp4 /dev/null
ffmpeg -v error -y -i $O/breath_tax_full.mp4 -map 0:v -map 0:a -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile sh2p -c:a aac -b:a 96k -movflags +faststart $O/breath_tax_share.part.mp4
mv $O/breath_tax_share.part.mp4 $O/breath_tax_share.mp4
rm -f yt2p* sh2p*
echo ENCDONE $(date)
