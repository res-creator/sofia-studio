#!/usr/bin/env bash
# Resumable chunked render of the Pilot composition (silent video), then concat.
# Usage: tools/render_chunks.sh [chunk_size=160] ; chunks land in out/chunks/, finished ones are skipped.
set -e
cd "$(dirname "$0")/.."
CH=${1:-160}; TOTAL=$(node -e "const s=require('fs').readFileSync('src/timeline.ts','utf8');console.log(s.match(/TOTAL = (\d+)/)[1])")
mkdir -p out/chunks
start=0; i=0
while [ $start -lt $TOTAL ]; do
  end=$((start+CH-1)); [ $end -ge $TOTAL ] && end=$((TOTAL-1))
  f=$(printf "out/chunks/c%02d_%04d_%04d.mp4" $i $start $end)
  if [ ! -s "$f" ]; then
    t0=$(date +%s)
    npx remotion render src/index.ts Pilot "$f.part.mp4" --frames=$start-$end --codec=h264 --crf=14 --muted --log=error
    mv "$f.part.mp4" "$f"; echo "chunk $i frames $start-$end $(( $(date +%s)-t0 ))s" >> out/chunks/times.log
  fi
  start=$((end+1)); i=$((i+1))
done
ls out/chunks/c*.mp4 | sed 's/^/file /;s/file out\/chunks\//file /' > out/chunks/list.txt
ffmpeg -v error -y -f concat -safe 0 -i out/chunks/list.txt -c copy out/pilot_silent.mp4
echo DONE >> out/chunks/times.log
