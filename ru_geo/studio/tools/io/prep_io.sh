#!/usr/bin/env bash
# Footage prep: trim, crop/scale to 1920x1080, 30 fps, optional speed, light grade (+contrast/+saturation ~10%,
# VISUAL_STANDARD §2), H.264 short-GOP so Remotion's <OffthreadVideo> seeks fast. Output (CRF 23, low disk): public/footage/<name>.mp4
# Usage: prep_footage.sh <name> <source> <start_s> <dur_s> [speed=1] [extra_vf]
set -e
name=$1; src=$2; ss=$3; dur=$4; speed=${5:-1}; extra=${6:-}
out="$(dirname "$0")/../../public/footage/$name.mp4"
vf="setpts=PTS/${speed},scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,fps=30,eq=contrast=1.07:saturation=1.12:gamma=0.98"
[ -n "$extra" ] && vf="$vf,$extra"
srcdur=$(python3 -c "print($dur*$speed+0.2)")
ffmpeg -v error -y -ss "$ss" -t "$srcdur" -i "$src" -an -vf "$vf" -t "$dur" -c:v libx264 -preset medium -crf 23 -g 10 -pix_fmt yuv420p "$out"
echo "$name $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out")s"
