#!/usr/bin/env bash
# cl copy of tools/io/render_io.sh: resumable chunked render of one cl chapter + SFX + audio mix + final encode (low-disk bundle).
#   tools/cl/render_cl.sh <slug> [chunk=150]      e.g. tools/cl/render_cl.sh cl_c0
# Run detached, ONE worker, low priority:  setsid nohup nice -n 10 tools/cl/render_cl.sh cl_c0 > out/cl_c0.log 2>&1 &
# Bundle: tools/cl/bundle_cl_lowdisk.mjs (src/as entry, public/ hard-linked: ~no extra disk). Set BUNDLE=<dir> to reuse one.
# Chunks: out/<slug>/chunks/cNN_a_b.mp4 (finished ones are skipped). SFX: tools/cl/sfx_<slug>.py. Mix: tools/cl/mix_audio.py (−14 LUFS,
# SFX ≥ 18 dB under the voice). Music bed ../cashless/music_full.wav is OPTIONAL: without it the result is out/episodes/cashless/<slug>_nomusic.mp4
# (voice + SFX) and the silent picture out/<slug>/<slug>_silent.mp4 is KEPT (rerun with the bed later: only the mix + encode run again).
# With the bed: out/episodes/cashless/<slug>.mp4, then chunks, the silent mp4 and the bundle are deleted.
set -e
cd "$(dirname "$0")/../.."
slug=$1; CH=${2:-150}
tl=src/chapters/$slug/timeline.ts
TOTAL=$(grep -oP 'export const TOTAL = \K\d+' $tl); FROM=$(grep -oP 'export const FILM_FROM = \K\d+' $tl)
COMP=$(grep -oP 'id: "\K[^"]+' src/chapters/$slug/index.tsx | head -1)
D=out/$slug; mkdir -p $D/chunks out/episodes/cashless
B=${BUNDLE:-$(pwd)/out/.bundle_$slug}
[ -f "$B/index.html" ] || node tools/cl/bundle_cl_lowdisk.mjs "$B"
start=0; i=0
[ -s $D/${slug}_silent.mp4 ] && ! ls $D/chunks/c*.mp4 >/dev/null 2>&1 && start=$TOTAL   # silent picture already assembled: only re-mix
while [ $start -lt $TOTAL ]; do
  end=$((start+CH-1)); [ $end -ge $TOTAL ] && end=$((TOTAL-1))
  f=$(printf "$D/chunks/c%02d_%04d_%04d.mp4" $i $start $end)
  if [ ! -s "$f" ]; then
    t0=$(date +%s)
    CONC=${CONC:-2} npx remotion render "$B" "$COMP" "$f.part.mp4" --frames=$start-$end --codec=h264 --crf=18 --muted --log=error
    mv "$f.part.mp4" "$f"; echo "chunk $i frames $start-$end $(( $(date +%s)-t0 ))s" >> $D/times.log
  fi
  start=$((end+1)); i=$((i+1))
done
if [ -d $D/chunks ] && ls $D/chunks/c*.mp4 >/dev/null 2>&1; then
  ls $D/chunks/c*.mp4 | sort | sed "s#^$D/chunks/#file #" > $D/chunks/list.txt
  ffmpeg -v error -y -f concat -safe 0 -i $D/chunks/list.txt -c copy $D/${slug}_silent.mp4
fi
DUR=$(python3 -c "print($TOTAL/30)")
(cd tools/cl && python3 sfx_$slug.py $DUR ../../$D/sfx.wav)
python3 tools/cl/mix_audio.py $D/sfx.wav $(python3 -c "print($FROM/30)") $DUR $D/mix.wav
SUF=""; [ -f ../cashless/music_full.wav ] || SUF=_nomusic
ffmpeg -v error -y -i $D/${slug}_silent.mp4 -i $D/mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 11M -bufsize 22M \
  -pix_fmt yuv420p -profile:v high -af apad -c:a aac -b:a 192k -movflags +faststart -t $DUR out/episodes/cashless/$slug$SUF.mp4
rm -rf $D/chunks
[ -z "$SUF" ] && rm -f $D/${slug}_silent.mp4
[ -z "$KEEP_BUNDLE" ] && rm -rf "$B"
echo "DONE $(date)" >> $D/times.log
