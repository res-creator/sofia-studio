#!/usr/bin/env bash
# Resumable chunked render of one hg chapter + audio mix + final encode (hg copy of tools/render_chapter.sh).
#   tools/hg/render_hg.sh <slug> [chunk=150]        e.g. tools/hg/render_hg.sh hg_c0
# Detached:  setsid nohup tools/hg/render_hg.sh hg_c0 > out/hg_c0.log 2>&1 &
# Chunks out/<slug>/chunks/ (finished ones skipped). Needs tools/hg/sfx_<slug>.py. Result: out/episodes/hired_grandchild/<slug>.mp4
set -e
cd "$(dirname "$0")/../.."
slug=$1; CH=${2:-150}
tl=src/chapters/$slug/timeline.ts
TOTAL=$(grep -oP 'export const TOTAL = \K\d+' $tl); FROM=$(grep -oP 'export const FILM_FROM = \K\d+' $tl)
COMP=$(grep -oP 'id: "\K[^"]+' src/chapters/$slug/index.tsx | head -1)
D=out/$slug; mkdir -p $D/chunks out/episodes/hired_grandchild
B=${BUNDLE:-$(pwd)/out/.bundle_hg}
[ -f "$B/index.html" ] || node tools/hg/bundle_hg.mjs "$B"
start=0; i=0
while [ $start -lt $TOTAL ]; do
  end=$((start+CH-1)); [ $end -ge $TOTAL ] && end=$((TOTAL-1))
  f=$(printf "$D/chunks/c%02d_%04d_%04d.mp4" $i $start $end)
  if [ ! -s "$f" ]; then
    t0=$(date +%s)
    npx remotion render "$B" "$COMP" "$f.part.mp4" --frames=$start-$end --codec=h264 --crf=13 --muted --log=error
    mv "$f.part.mp4" "$f"; echo "chunk $i frames $start-$end $(( $(date +%s)-t0 ))s" >> $D/times.log
  fi
  start=$((end+1)); i=$((i+1))
done
ls $D/chunks/c*.mp4 | sort | sed "s#^$D/chunks/#file #" > $D/chunks/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $D/chunks/list.txt -c copy $D/${slug}_silent.mp4
DUR=$(python3 -c "print($TOTAL/30)"); T0=$(python3 -c "print($FROM/30)")
python3 tools/hg/sfx_$slug.py $DUR $D/sfx.wav
python3 tools/hg/mix_hg.py $D/sfx.wav $T0 $DUR $D/mix.wav
ffmpeg -v error -y -i $D/${slug}_silent.mp4 -i $D/mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 11M -bufsize 22M \
  -pix_fmt yuv420p -profile:v high -af apad -c:a aac -b:a 192k -movflags +faststart -t $DUR out/episodes/hired_grandchild/$slug.mp4
echo "DONE $(date)" >> $D/times.log
