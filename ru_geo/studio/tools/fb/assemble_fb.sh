#!/usr/bin/env bash
# Editor pass, «Что если вы видите чужую дружбу лучше, чем свою?» (fb, Dec 1 2026; copy of tools/bt/assemble_bt.sh): the 7 chapter
# videos -> one film with ONE continuous sound mix (the per-chapter mixes are dropped).
#   tools/fb/assemble_fb.sh <workdir>     (run detached, nice, one encode at a time)
# Audio (AUDIO=1 to rebuild): SFX cue sheets tools/fb/sfx_fb_cN.py -> tools/fb/sfx_bus_fb.py (one bus, 24 dB under the voice, ducked
# 6 dB under speech, 0.4 s peaks ≥ 14 dB under) -> tools/fb/mix_full_fb.py (vo.mp3 unchanged + music_full.wav ducked 6 dB under speech,
# near-silent bed at 509–515 s lifted + SFX bus low-passed 4 kHz; −14 LUFS, TP ≤ −1.5 dBTP) = <workdir>/full_mix.wav.
# Video: chapter mp4s concatenated by stream copy (17439 frames = 581.3 s) + new audio (AAC 320k) = <workdir>/full.mp4 (a temporary
# master, deleted at the end to save disk; the chapter files stay in out/episodes/friend_breakup).
# Outputs in out/episodes/friend_breakup: friend_breakup_1080p_yt.mp4 (2-pass 5 Mb/s, < 380 MiB), friend_breakup_share.mp4
# (720p, 2-pass 520 kb/s, ≤ 49 MB).
set -e
S=$(realpath "$1"); mkdir -p "$S/sfx"
ST=$(cd "$(dirname "$0")/../.." && pwd); EP=$ST/../friend_breakup; O=$ST/out/episodes/friend_breakup
cd "$ST/tools/fb"
for p in "fb_c0 1730" "fb_c1 2220" "fb_c2 3422" "fb_c3 2187" "fb_c4 3272" "fb_c5 2872" "fb_c6 1736"; do set -- $p
  [ -s "$S/sfx/$1.wav" ] || python3 sfx_$1.py $(python3 -c "print($2/30)") "$S/sfx/$1.wav" >&2
  echo "file '$O/$1.mp4'"; done > "$S/concat.txt"
if [ "${AUDIO:-0}" = 1 ] || [ ! -s "$S/full_mix.wav" ]; then
  python3 sfx_bus_fb.py "$S/sfx" $EP/vo_clone/vo.mp3 "$S/sfx_full.wav" 24 6
  python3 mix_full_fb.py "$S" -4.5 6
fi
[ "${AUDIO_ONLY:-0}" = 1 ] && exit 0
cd "$S"; D=581.3
echo master $(date)
ffmpeg -v error -y -f concat -safe 0 -i concat.txt -i full_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -ar 48000 -t $D -movflags +faststart full.mp4
echo yt $(date)
ffmpeg -v error -y -i full.mp4 -map 0:v -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile yt2p -an -f mp4 /dev/null
ffmpeg -v error -y -i full.mp4 -i full_mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile yt2p -c:a aac -b:a 192k -ar 48000 -t $D -movflags +faststart $O/friend_breakup_1080p_yt.part.mp4
mv $O/friend_breakup_1080p_yt.part.mp4 $O/friend_breakup_1080p_yt.mp4
echo share $(date)
ffmpeg -v error -y -i full.mp4 -map 0:v -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile sh2p -an -f mp4 /dev/null
ffmpeg -v error -y -i full.mp4 -i full_mix.wav -map 0:v -map 1:a -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile sh2p -c:a aac -b:a 96k -ar 48000 -t $D -movflags +faststart $O/friend_breakup_share.part.mp4
mv $O/friend_breakup_share.part.mp4 $O/friend_breakup_share.mp4
rm -f yt2p* sh2p* full.mp4
echo ENCDONE $(date)
