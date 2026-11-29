#!/usr/bin/env bash
# Chapter 6 (agent D) render: same resumable chunked scheme as tools/render_chapter.sh, but bundles the isolated
# entry src/chapters/c6_limit/entry.tsx and mixes audio with tools/mix_c6_limit.py (music bed extended past 537 s).
# Run detached:  setsid nohup tools/render_c6_limit.sh > out/c6.log 2>&1 &
set -e
cd "$(dirname "$0")/.."
slug=c6_limit; CH=${1:-150}
tl=src/chapters/$slug/timeline.ts
TOTAL=$(grep -oP 'export const TOTAL = \K\d+' $tl); FROM=$(grep -oP 'export const FILM_FROM = \K\d+' $tl)
D=out/$slug; mkdir -p $D/chunks out/chapters
start=0; i=0
while [ $start -lt $TOTAL ]; do
  end=$((start+CH-1)); [ $end -ge $TOTAL ] && end=$((TOTAL-1))
  f=$(printf "$D/chunks/c%02d_%04d_%04d.mp4" $i $start $end)
  if [ ! -s "$f" ]; then
    t0=$(date +%s)
    CONC=${CONC:-1} npx remotion render src/chapters/$slug/entry.tsx C6-Limit "$f.part.mp4" --frames=$start-$end --codec=h264 --crf=13 --muted --log=error
    mv "$f.part.mp4" "$f"; echo "chunk $i frames $start-$end $(( $(date +%s)-t0 ))s" >> $D/times.log
  fi
  start=$((end+1)); i=$((i+1))
done
ls $D/chunks/c*.mp4 | sort | sed "s#^$D/chunks/#file #" > $D/chunks/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $D/chunks/list.txt -c copy $D/${slug}_silent.mp4
DUR=$(python3 -c "print($TOTAL/30)")
python3 tools/sfx_$slug.py $DUR $D/sfx.wav
python3 tools/mix_c6_limit.py $D/sfx.wav $(python3 -c "print($FROM/30)") $DUR $D/mix.wav
ffmpeg -v error -y -i $D/${slug}_silent.mp4 -i $D/mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 11M -bufsize 22M \
  -pix_fmt yuv420p -profile:v high -af apad -c:a aac -b:a 192k -movflags +faststart -t $DUR $D/$slug.mp4
cp $D/$slug.mp4 out/chapters/$slug.mp4
echo "DONE $(date)" >> $D/times.log
