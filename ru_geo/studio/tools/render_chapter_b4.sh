#!/usr/bin/env bash
# (b4 copy of render_chapter.sh: mixes with tools/mix_audio_b4.py = music_ext.wav, see music_extend_b4.py)
# Resumable chunked render of one chapter + audio mix + final encode.
#   tools/render_chapter.sh <slug> [chunk=150]      e.g. tools/render_chapter.sh c0_cold_open
# Chunks: out/<slug>/chunks/cNN_a_b.mp4 (finished ones are skipped -> safe to re-run after a crash/restart).
# Result: out/<slug>/<slug>_silent.mp4 and out/<slug>/<slug>.mp4 (H.264 + AAC, −14 LUFS via tools/mix_audio.py).
# Run long renders detached:  setsid nohup tools/render_chapter.sh c0_cold_open > out/c0.log 2>&1 &
# Renders from ONE prebuilt bundle per chapter (tools/bundle.mjs, public/ hard-linked) — a plain `remotion render <entry>`
# re-bundles and copies all of public/ (~0.9 GB) into /tmp for every chunk and fills the disk. Rebuild: delete $BUNDLE dir.
set -e
cd "$(dirname "$0")/.."
slug=$1; CH=${2:-150}
tl=src/chapters/$slug/timeline.ts
TOTAL=$(grep -oP 'export const TOTAL = \K\d+' $tl); FROM=$(grep -oP 'export const FILM_FROM = \K\d+' $tl)
COMP=$(grep -oP 'id: "\K[^"]+' src/chapters/$slug/index.tsx | head -1)
D=out/$slug; mkdir -p $D/chunks out/chapters
B=${BUNDLE:-$(pwd)/out/.bundle_$slug}
[ -f "$B/index.html" ] || node tools/bundle.mjs "$B"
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
(cd tools && python3 sfx_$slug.py $(python3 -c "print($TOTAL/30)") ../$D/sfx.wav) ## $(python3 -c "print($TOTAL/30)") $D/sfx.wav
python3 tools/mix_audio_b4.py $D/sfx.wav $(python3 -c "print($FROM/30)") $(python3 -c "print($TOTAL/30)") $D/mix.wav
# final encode: H.264 high, ~9 Mb/s (pilot stays < 45 MB), AAC 192k
ffmpeg -v error -y -i $D/${slug}_silent.mp4 -i $D/mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -maxrate 11M -bufsize 22M \
  -pix_fmt yuv420p -profile:v high -af apad -c:a aac -b:a 192k -movflags +faststart -t $(python3 -c "print($TOTAL/30)") $D/$slug.mp4
cp $D/$slug.mp4 out/chapters/$slug.mp4
mkdir -p out/episodes/becoming_dad && cp $D/$slug.mp4 out/episodes/becoming_dad/$slug.mp4
rm -rf "$B"   # bundle is rebuilt on the next run (code may have changed)
echo "DONE $(date)" >> $D/times.log
