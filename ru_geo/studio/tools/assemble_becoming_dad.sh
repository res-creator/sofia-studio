#!/usr/bin/env bash
# Editor pass, «Почему почти невозможно стать папой?»: assemble the 8 chapter videos into one film with ONE continuous sound mix.
#   tools/assemble_becoming_dad.sh <workdir>       (run detached: setsid nohup ... &; ~1 h on 4 CPUs)
# Audio: vo.mp3 unchanged at 0 + music_ext.wav (whole film, ducked under the voice by sidechain) + the chapters' synthesized SFX
# (tools/sfx_<slug>.py; editor round 2: softened, −9 dB, then ducked 8 dB under speech by tools/sfx_bus_bd.py) placed at the
# chapter frame offsets; gain measured to −14.0 LUFS and an oversampled limiter → TP ≤ −1.5 dBTP.
# Video: chapter mp4s concatenated (17677 frames = 589.233 s); c3 gets a mild inverse vignette (dark corners), ramped in/out.
# Outputs in out/episodes/becoming_dad: becoming_dad_full.mp4 (CRF 16), becoming_dad_1080p_yt.mp4 (2-pass 5 Mb/s, < 380 MiB),
# becoming_dad_share.mp4 (720p, 2-pass 520 kb/s, < 49 MB).
set -e
S=$(realpath "$1"); mkdir -p "$S/sfx"
ST=$(cd "$(dirname "$0")/.." && pwd); EP=$ST/../becoming_dad; O=$ST/out/episodes/becoming_dad
cd "$ST/tools"
for p in "c0_cold_open 1519" "c1_start 2129" "c2_route 2135" "c3_meeting 1139" "c4_window 2146" "c5_month 3256" "c6_past 3253" "c7_result 2100"; do set -- $p
  [ -s "$S/sfx/$1.wav" ] || python3 sfx_$1.py $(python3 -c "print($2/30)") "$S/sfx/$1.wav" >&2
  echo "file '$O/$1.mp4'"; done > "$S/concat.txt"
cd "$S"
# editor round 2: SFX bus = chapters at their offsets, ducked 8 dB under the voice (tools/sfx_bus_bd.py; prints the loudness check)
python3 "$ST/tools/sfx_bus_bd.py" "$S/sfx" $EP/vo_clone/vo.mp3 sfx_full.wav 8 --measure
D=589.233333
MIX="[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,asplit=2[v][vs];[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.85,afade=t=in:d=0.3[m];[m][vs]sidechaincompress=threshold=0.025:ratio=7:attack=15:release=450:makeup=1[md];[2:a]aresample=48000,aformat=channel_layouts=stereo,apad[s];[v][md][s]amix=inputs=3:duration=longest:normalize=0,atrim=0:$D,afade=t=out:st=$(python3 -c "print($D-1.5)"):d=1.5"
ffmpeg -v error -y -i $EP/vo_clone/vo.mp3 -i $EP/music_ext.wav -i sfx_full.wav -filter_complex "$MIX[o]" -map "[o]" -c:a pcm_f32le -ar 48000 pre_mix.wav
# gain to −14 LUFS (measured on the pre-master), then a true-peak-safe limiter (oversampled) → TP ≤ −1.5 dBTP
G=$(python3 -c "
import soundfile as sf, pyloudnorm as pyln; x, sr = sf.read('pre_mix.wav'); print(round(-14.0 - pyln.Meter(sr).integrated_loudness(x) - 0.05, 2))")
echo master gain $G dB
ffmpeg -v error -y -i pre_mix.wav -af "volume=${G}dB,aresample=192000,alimiter=limit=0.79:attack=3:release=60:level=false,aresample=48000" -c:a pcm_s24le -ar 48000 full_mix.wav
ffmpeg -hide_banner -nostats -i full_mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
rm -f pre_mix.wav
V="vignette=angle='if(between(t,192.77,230.73),PI/8*min(1,(t-192.77)/1.5)*min(1,(230.73-t)/0.4),0)':mode=backward:eval=frame"
echo master $(date)
ffmpeg -v error -y -f concat -safe 0 -i concat.txt -i full_mix.wav -map 0:v -map 1:a -vf "$V,format=yuv420p" -c:v libx264 -preset slow -crf 16 -profile:v high -pix_fmt yuv420p -r 30 -g 60 -c:a aac -b:a 320k -ar 48000 -t $D -movflags +faststart $O/becoming_dad_full.part.mp4
mv $O/becoming_dad_full.part.mp4 $O/becoming_dad_full.mp4
echo yt $(date)
ffmpeg -v error -y -i $O/becoming_dad_full.mp4 -map 0:v -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile yt2p -an -f mp4 /dev/null
ffmpeg -v error -y -i $O/becoming_dad_full.mp4 -map 0:v -map 0:a -c:v libx264 -preset slow -b:v 5000k -maxrate 9000k -bufsize 12000k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile yt2p -c:a aac -b:a 192k -movflags +faststart $O/becoming_dad_1080p_yt.part.mp4
mv $O/becoming_dad_1080p_yt.part.mp4 $O/becoming_dad_1080p_yt.mp4
echo share $(date)
ffmpeg -v error -y -i $O/becoming_dad_full.mp4 -map 0:v -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 1 -passlogfile sh2p -an -f mp4 /dev/null
ffmpeg -v error -y -i $O/becoming_dad_full.mp4 -map 0:v -map 0:a -vf scale=1280:720:flags=lanczos -c:v libx264 -preset slow -b:v 520k -maxrate 1100k -bufsize 1600k -profile:v high -pix_fmt yuv420p -g 60 -pass 2 -passlogfile sh2p -c:a aac -b:a 96k -movflags +faststart $O/becoming_dad_share.part.mp4
mv $O/becoming_dad_share.part.mp4 $O/becoming_dad_share.mp4
rm -f yt2p* sh2p*
echo ENCDONE $(date)
