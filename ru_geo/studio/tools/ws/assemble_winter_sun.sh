#!/usr/bin/env bash
# Editor pass, «Что если бы солнце зимой вставало в 10 утра?»: the 8 chapter videos -> one film with ONE continuous sound mix
# (no per-chapter fades at the seams).   tools/ws/assemble_winter_sun.sh <workdir>     (run detached, nice 15, one encode at a time)
# Audio: vo.mp3 unchanged at 0 + music_full.wav (one bed, tools/ws/music_bed.py, ducked under the voice by sidechain; its crossfades
# sit under the chapter cards 198.12 / 474.57) + SFX bus (tools/ws/sfx_bus_ws.py: chapters' synthesized cue sheets at their frame
# offsets, each >= 18 dB under the voice, ducked 6 dB under speech, low-passed 4 kHz). Gain measured to -14.0 LUFS, then an
# oversampled limiter -> TP <= -1.5 dBTP. Video: the chapter mp4s concatenated (16358 frames = 545.267 s).
# Outputs in out/episodes/winter_sun: winter_sun_full.mp4 (CRF 18), winter_sun_1080p_yt.mp4 (2-pass 5 Mb/s, < 380 MiB),
# winter_sun_share.mp4 (720p, 2-pass 520 kb/s, <= 49 MB).
set -e
S=$(realpath "$1"); mkdir -p "$S/sfx"
ST=$(cd "$(dirname "$0")/../.." && pwd); EP=$ST/../winter_sun; O=$ST/out/episodes/winter_sun
cd "$ST/tools/ws"
for p in "ws_c0 1849" "ws_c1 1536" "ws_c2 2559" "ws_c3 1748" "ws_c4 3113" "ws_c5 1461" "ws_c6 1971" "ws_c7 2121"; do set -- $p
  [ -s "$S/sfx/$1.wav" ] || python3 sfx_$1.py $(python3 -c "print($2/30)") "$S/sfx/$1.wav" >&2
  echo "file '$O/$1.mp4'"; done > "$S/concat.txt"
cd "$S"
[ -s sfx_full.wav ] || python3 "$ST/tools/ws/sfx_bus_ws.py" "$S/sfx" $EP/vo_clone/vo.mp3 sfx_full.wav 6
D=545.266667
MIX="[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,asplit=2[v][vs];[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.80,afade=t=in:d=0.3[m];[m][vs]sidechaincompress=threshold=0.025:ratio=6:attack=20:release=500:makeup=1[md];[2:a]aresample=48000,aformat=channel_layouts=stereo,lowpass=f=4000,apad[s];[v][md][s]amix=inputs=3:duration=longest:normalize=0,atrim=0:$D,afade=t=out:st=$(python3 -c "print($D-1.5)"):d=1.5"
ffmpeg -v error -y -i $EP/vo_clone/vo.mp3 -i $EP/music_full.wav -i sfx_full.wav -filter_complex "$MIX[o]" -map "[o]" -c:a pcm_f32le -ar 48000 pre_mix.wav
G=$(python3 -c "
import soundfile as sf, pyloudnorm as pyln; x, sr = sf.read('pre_mix.wav'); print(round(-14.0 - pyln.Meter(sr).integrated_loudness(x) - 0.05, 2))")
echo master gain $G dB
ffmpeg -v error -y -i pre_mix.wav -af "volume=${G}dB,aresample=192000,alimiter=limit=0.79:attack=3:release=60:level=false,aresample=48000" -c:a pcm_s24le -ar 48000 full_mix.wav
ffmpeg -hide_banner -nostats -i full_mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
rm -f pre_mix.wav
[ "${AUDIO_ONLY:-0}" = 1 ] && exit 0
echo master $(date)
ffmpeg -v error -y -f concat -safe 0 -i concat.txt -i full_mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -profile:v high -pix_fmt yuv420p -r 30 -g 60 -c:a aac -b:a 320k -ar 48000 -t $D -movflags +faststart $O/winter_sun_full.part.mp4
mv $O/winter_sun_full.part.mp4 $O/winter_sun_full.mp4
echo yt $(date)
ffmpeg -v error -y -i $O/winter_sun_full.mp4 -map 0:v -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile yt2p -an -f mp4 /dev/null
ffmpeg -v error -y -i $O/winter_sun_full.mp4 -map 0:v -map 0:a -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile yt2p -c:a aac -b:a 192k -movflags +faststart $O/winter_sun_1080p_yt.part.mp4
mv $O/winter_sun_1080p_yt.part.mp4 $O/winter_sun_1080p_yt.mp4
echo share $(date)
ffmpeg -v error -y -i $O/winter_sun_full.mp4 -map 0:v -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile sh2p -an -f mp4 /dev/null
ffmpeg -v error -y -i $O/winter_sun_full.mp4 -map 0:v -map 0:a -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile sh2p -c:a aac -b:a 96k -movflags +faststart $O/winter_sun_share.part.mp4
mv $O/winter_sun_share.part.mp4 $O/winter_sun_share.mp4
rm -f yt2p* sh2p*
echo ENCDONE $(date)
