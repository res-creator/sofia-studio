#!/usr/bin/env bash
# Editor v2 (winter_sun): video-only shot patches -> rebuild the three mp4s, KEEPING the continuous final audio of the current
# winter_sun_full.mp4 (AAC 320k stream copied bit-exact, no re-mix).   tools/ws/rebuild_video_winter_sun.sh <workdir>
# Encodes exactly as tools/ws/assemble_winter_sun.sh (master CRF 18; yt 2-pass 5 Mb/s; share 720p 2-pass 520 kb/s).
set -e
S=$(realpath "$1"); mkdir -p "$S"
ST=$(cd "$(dirname "$0")/../.." && pwd); O=$ST/out/episodes/winter_sun
cd "$S"
for c in 0 1 2 3 4 5 6 7; do echo "file '$O/ws_c$c.mp4'"; done > concat.txt
D=545.266667
ffmpeg -v error -y -i $O/winter_sun_full.mp4 -map 0:a -c:a copy final_audio.m4a
rm -f $O/winter_sun_1080p_yt.mp4 $O/winter_sun_share.mp4
echo master $(date)
ffmpeg -v error -y -f concat -safe 0 -i concat.txt -i final_audio.m4a -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -profile:v high -pix_fmt yuv420p -r 30 -g 60 -c:a copy -t $D -movflags +faststart $O/winter_sun_full.part.mp4
mv $O/winter_sun_full.part.mp4 $O/winter_sun_full.mp4
echo yt $(date)
ffmpeg -v error -y -i $O/winter_sun_full.mp4 -map 0:v -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile yt2p -an -f mp4 /dev/null
ffmpeg -v error -y -i $O/winter_sun_full.mp4 -map 0:v -map 0:a -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile yt2p -c:a aac -b:a 192k -movflags +faststart $O/winter_sun_1080p_yt.part.mp4
mv $O/winter_sun_1080p_yt.part.mp4 $O/winter_sun_1080p_yt.mp4
echo share $(date)
ffmpeg -v error -y -i $O/winter_sun_full.mp4 -map 0:v -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile sh2p -an -f mp4 /dev/null
ffmpeg -v error -y -i $O/winter_sun_full.mp4 -map 0:v -map 0:a -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile sh2p -c:a aac -b:a 96k -movflags +faststart $O/winter_sun_share.part.mp4
mv $O/winter_sun_share.part.mp4 $O/winter_sun_share.mp4
rm -f yt2p* sh2p* final_audio.m4a
echo ENCDONE $(date)
