#!/usr/bin/env bash
# Agent C copy of tools/render_chapter.sh: same resumable chunks / SFX / mix / encode, but renders from ONE prebuilt bundle
# (tools/bundle_c.mjs, public/ hard-linked) instead of letting every chunk re-bundle ~0.9 GB into /tmp (the disk is tight).
#   setsid nohup tools/render_c.sh c3_wind > out/c3.log 2>&1 &
# Result: out/<slug>/<slug>.mp4 and a copy in out/chapters/<slug>.mp4. Delete out/<slug>/chunks to force a full re-render.
set -e
cd "$(dirname "$0")/.."
slug=$1; CH=${2:-150}
tl=src/chapters/$slug/timeline.ts
TOTAL=$(grep -oP 'export const TOTAL = \K\d+' $tl); FROM=$(grep -oP 'export const FILM_FROM = \K\d+' $tl)
COMP=$(grep -oP 'id: "\K[^"]+' src/chapters/$slug/index.tsx | head -1)
D=out/$slug; mkdir -p $D/chunks out/chapters
B=${BUNDLE:-/tmp/claude-0/-home-user-sofia-studio/24c15af6-1f18-59ef-a680-971b83cb24ee/scratchpad/bundle_render_$slug}
[ -f "$B/index.html" ] || node tools/bundle_c.mjs "$B"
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
python3 tools/sfx_$slug.py $(python3 -c "print($TOTAL/30)") $D/sfx.wav
python3 tools/mix_audio.py $D/sfx.wav $(python3 -c "print($FROM/30)") $(python3 -c "print($TOTAL/30)") $D/mix.wav
ffmpeg -v error -y -i $D/${slug}_silent.mp4 -i $D/mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 11M -bufsize 22M \
  -pix_fmt yuv420p -profile:v high -c:a aac -b:a 192k -movflags +faststart -shortest $D/$slug.mp4
cp $D/$slug.mp4 out/chapters/$slug.mp4
echo "DONE $(date)" >> $D/times.log
