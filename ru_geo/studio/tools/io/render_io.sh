#!/usr/bin/env bash
# pn copy (from tools/fb/render_fb.sh) of of tools/ws/render_chapter.sh: resumable chunked render of one pn chapter + SFX + audio mix + final encode (low-disk bundle).
#   tools/io/render_io.sh <slug> [chunk=150]      e.g. tools/io/render_io.sh io_c0
# Run detached, ONE worker, low priority:  setsid nohup nice -n 10 tools/io/render_io.sh io_c0 > out/io_c0.log 2>&1 &
# Bundle: tools/io/bundle_io_lowdisk.mjs (src/as entry, public/ hard-linked: ~no extra disk). Set BUNDLE=<dir> to reuse one.
# Chunks: out/<slug>/chunks/cNN_a_b.mp4 (finished ones are skipped). SFX: tools/io/sfx_<slug>.py. Mix: tools/io/mix_audio.py (−14 LUFS,
# SFX ≥ 18 dB under the voice). Result: out/episodes/internet_off/<slug>.mp4. Chunks, silent mp4 and the bundle are deleted at the end.
set -e
cd "$(dirname "$0")/../.."
slug=$1; CH=${2:-150}
tl=src/chapters/$slug/timeline.ts
TOTAL=$(grep -oP 'export const TOTAL = \K\d+' $tl); FROM=$(grep -oP 'export const FILM_FROM = \K\d+' $tl)
COMP=$(grep -oP 'id: "\K[^"]+' src/chapters/$slug/index.tsx | head -1)
D=out/$slug; mkdir -p $D/chunks out/episodes/internet_off
B=${BUNDLE:-$(pwd)/out/.bundle_$slug}
[ -f "$B/index.html" ] || node tools/io/bundle_io_lowdisk.mjs "$B"
start=0; i=0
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
ls $D/chunks/c*.mp4 | sort | sed "s#^$D/chunks/#file #" > $D/chunks/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $D/chunks/list.txt -c copy $D/${slug}_silent.mp4
DUR=$(python3 -c "print($TOTAL/30)")
(cd tools/io && python3 sfx_$slug.py $DUR ../../$D/sfx.wav)
python3 tools/io/mix_audio.py $D/sfx.wav $(python3 -c "print($FROM/30)") $DUR $D/mix.wav
ffmpeg -v error -y -i $D/${slug}_silent.mp4 -i $D/mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 11M -bufsize 22M \
  -pix_fmt yuv420p -profile:v high -af apad -c:a aac -b:a 192k -movflags +faststart -t $DUR out/episodes/internet_off/$slug.mp4
rm -rf $D/chunks $D/${slug}_silent.mp4
[ -z "$KEEP_BUNDLE" ] && rm -rf "$B"
echo "DONE $(date)" >> $D/times.log
