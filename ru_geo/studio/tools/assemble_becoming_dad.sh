#!/usr/bin/env bash
# Editor pass, «Почему почти невозможно стать папой?»: assemble the 8 chapter videos into one film with ONE continuous sound mix.
#   tools/assemble_becoming_dad.sh <workdir>       (run detached: setsid nohup ... &; ~1 h on 4 CPUs)
# Audio: vo.mp3 unchanged at 0 + music_ext.wav (whole film, ducked under the voice by sidechain) + the chapters' synthesized SFX
# (tools/sfx_<slug>.py, ×0.4 inside) placed at the chapter frame offsets; +2.55 dB and a limiter → −14.0 LUFS, TP ≤ −1.5 dBTP.
# Video: chapter mp4s concatenated (17677 frames = 589.233 s); c3 gets a mild inverse vignette (dark corners), ramped in/out.
# Outputs in out/episodes/becoming_dad: becoming_dad_full.mp4 (CRF 16), becoming_dad_1080p_yt.mp4 (2-pass 5 Mb/s, < 380 MiB),
# becoming_dad_share.mp4 (720p, 2-pass 520 kb/s, < 49 MB).
set -e
S=$(realpath "$1"); mkdir -p "$S/sfx"
ST=$(cd "$(dirname "$0")/.." && pwd); EP=$ST/../becoming_dad; O=$ST/out/episodes/becoming_dad
cd "$ST/tools"
for p in "c0_cold_open 1519" "c1_start 2129" "c2_route 2135" "c3_meeting 1139" "c4_window 2146" "c5_month 3256" "c6_past 3253" "c7_result 2100"; do set -- $p
  [ -s "$S/sfx/$1.wav" ] || python3 sfx_$1.py $(python3 -c "print($2/30)") "$S/sfx/$1.wav"
  echo "file '$O/$1.mp4'"; done > "$S/concat.txt"
cd "$S"
python3 - <<'PY'
import wave, numpy as np
C=[("c0_cold_open",0),("c1_start",1519),("c2_route",3648),("c3_meeting",5783),("c4_window",6922),("c5_month",9068),("c6_past",12324),("c7_result",15577)]
SR=48000; N=int(17677/30*SR); out=np.zeros((N+SR,2),np.float32)
for c,f in C:
    w=wave.open(f"sfx/{c}.wav"); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float32)/32767
    i=round(f/30*SR); n=min(len(a),len(out)-i); out[i:i+n]+=a[:n]
w=wave.open("sfx_full.wav","wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out[:N],-1,1)*32767).astype(np.int16).tobytes())
PY
D=589.233333
ffmpeg -v error -y -i $EP/vo_clone/vo.mp3 -i $EP/music_ext.wav -i sfx_full.wav -filter_complex "[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,asplit=2[v][vs];[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.85,afade=t=in:d=0.3[m];[m][vs]sidechaincompress=threshold=0.025:ratio=7:attack=15:release=450:makeup=1[md];[2:a]aresample=48000,aformat=channel_layouts=stereo,apad[s];[v][md][s]amix=inputs=3:duration=longest:normalize=0,atrim=0:$D,afade=t=out:st=$(python3 -c "print($D-1.5)"):d=1.5,volume=2.55dB,alimiter=limit=0.79:attack=3:release=60:level=false,aresample=192000,aresample=48000[o]" -map "[o]" -c:a pcm_s24le -ar 48000 full_mix.wav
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
