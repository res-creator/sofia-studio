#!/usr/bin/env bash
# Editor pass, «Наследников нет. Кому достанутся квартира и кот?» (nh, Dec 1 2026; copy of tools/as/assemble_as.sh): the 9 chapter
# videos -> one film with ONE continuous sound mix (the per-chapter mixes are dropped).
#   tools/nh/assemble_nh.sh <workdir>     (run detached, nice, one encode at a time)
# Audio (AUDIO=1 to rebuild): SFX cue sheets tools/nh/sfx_nh_cN.py -> tools/nh/sfx_bus_nh.py (one bus, 24 dB under the voice, ducked
# 6 dB under speech, 0.4 s peaks ≥ 14 dB under) -> tools/nh/mix_full_nh.py (vo.mp3 unchanged + music_full.wav ducked under speech,
# thin bed at 464–469 s lifted + SFX bus low-passed 4 kHz; −14 LUFS, TP ≤ −1.5 dBTP) = <workdir>/full_mix.wav.
# Video: chapter mp4s concatenated by stream copy (18186 frames = 606.2 s) + new audio (AAC 320k) = <workdir>/full.mp4 (a temporary
# master, deleted at the end to save disk; the chapter files stay in out/episodes/no_heirs).
# Outputs in out/episodes/no_heirs: no_heirs_1080p_yt.mp4 (2-pass 4.9 Mb/s: 606 s is longer than as, 5 Mb/s would land at ~376 MiB; < 380 MiB), no_heirs_share.mp4 (720p, 2-pass 520 kb/s, ≤ 49 MB; AAC 96k overshoots, so its audio gets an extra −3 dB limiter: −14.2 LUFS, TP −1.7).
set -e
S=$(realpath "$1"); mkdir -p "$S/sfx"
ST=$(cd "$(dirname "$0")/../.." && pwd); EP=$ST/../no_heirs; O=$ST/out/episodes/no_heirs
cd "$ST/tools/nh"
for p in "nh_c0 1766" "nh_c1 1507" "nh_c2 2178" "nh_c3 1824" "nh_c4 2942" "nh_c5 2107" "nh_c6 2164" "nh_c7 1973" "nh_c8 1725"; do set -- $p
  [ -s "$S/sfx/$1.wav" ] || python3 sfx_$1.py $(python3 -c "print($2/30)") "$S/sfx/$1.wav" >&2
  echo "file '$O/$1.mp4'"; done > "$S/concat.txt"
if [ "${AUDIO:-0}" = 1 ] || [ ! -s "$S/full_mix.wav" ]; then
  python3 sfx_bus_nh.py "$S/sfx" $EP/vo_clone/vo.mp3 "$S/sfx_full.wav" 24 6
  python3 mix_full_nh.py "$S" -4.5 6
fi
[ "${AUDIO_ONLY:-0}" = 1 ] && exit 0
cd "$S"; D=606.2
echo master $(date)
ffmpeg -v error -y -f concat -safe 0 -i concat.txt -i full_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -ar 48000 -t $D -movflags +faststart full.mp4
echo yt $(date)
ffmpeg -v error -y -i full.mp4 -map 0:v -c:v libx264 -preset slow -b:v 4900k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile yt2p -an -f mp4 /dev/null
ffmpeg -v error -y -i full.mp4 -i full_mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -b:v 4900k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile yt2p -c:a aac -b:a 192k -ar 48000 -t $D -movflags +faststart $O/no_heirs_1080p_yt.part.mp4
mv $O/no_heirs_1080p_yt.part.mp4 $O/no_heirs_1080p_yt.mp4
echo share $(date)
ffmpeg -v error -y -i full.mp4 -map 0:v -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile sh2p -an -f mp4 /dev/null
ffmpeg -v error -y -i full.mp4 -i full_mix.wav -map 0:v -map 1:a -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile sh2p -af "aresample=192000,alimiter=limit=0.7:attack=2:release=60:level=false,aresample=48000" -c:a aac -b:a 96k -ar 48000 -t $D -movflags +faststart $O/no_heirs_share.part.mp4
mv $O/no_heirs_share.part.mp4 $O/no_heirs_share.mp4
rm -f yt2p* sh2p* full.mp4
echo ENCDONE $(date)
