#!/usr/bin/env bash
# Chapter 6 (agent D) footage prep. Plain clips go through prep_all.py --only <name>; the two special ones are built here:
#   c6_shaft_stop: shaft POV with a speed ramp to a stop;  c6_doors_top: lift doors (forward) keyed over the Dubai view.
# Needs raw/c6_171138.mp4 (Pixabay 171138, AliceTrinh22) for the doors: downloaded if missing.
set -e
cd "$(dirname "$0")/.."
B=../building_height/archive/broll; G="eq=contrast=1.07:saturation=1.12:gamma=0.98"
for n in c6_lab c6_plan c6_tired c6_thread c6_burjbase c6_pour c6_empire c6_suburbs c6_burjnight c6_shaft; do python3 tools/prep_all.py --only $n; done
ffmpeg -v error -y -ss 0.8 -t 1.6 -i $B/shaft_pov_b.mp4 -an -vf "setpts=PTS*(1+0.9*T),scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,tpad=stop_mode=clone:stop_duration=1,$G" \
  -t 1.6 -c:v libx264 -crf 15 -g 10 -pix_fmt yuv420p public/footage/c6_shaft_stop.mp4
mkdir -p raw; [ -s raw/c6_171138.mp4 ] || curl -s -L -o raw/c6_171138.mp4 https://cdn.pixabay.com/video/2023/07/11/171138-844787930_large.mp4
ffmpeg -v error -y -ss 4.0 -t 2.6 -i raw/c6_171138.mp4 -ss 1.2 -t 2.6 -i $B/burj_clouds_timelapse.mp4 -filter_complex \
  "[0:v]crop=2160:1215:0:420,scale=1920:1080,fps=30,chromakey=0x14FF78:0.18:0.06,despill=type=green[d];[1:v]scale=2112:1188,crop=1920:1080:96:40,fps=30,eq=brightness=0.02:saturation=1.1[bg];[bg][d]overlay=0:0:shortest=1,$G" \
  -an -c:v libx264 -crf 15 -g 10 -pix_fmt yuv420p -t 2.5 public/footage/c6_doors_top.mp4
echo done
