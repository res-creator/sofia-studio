#!/usr/bin/env bash
# Footage prep for chapters c1_start / c2_route (builder b1). Sources recorded in footage.json.
cd "$(dirname "$0")/../.."
P=tools/prep_footage.sh
$P b1_corral raw/px15741.mp4 8.0 5.2
$P b1_wide raw/px120683.mp4 36.0 5.2
$P b1_bibs raw/px120683.mp4 21.8 5.4
$P b1_corral2 raw/px15741.mp4 14.0 5.4
$P b1_norway raw/cv_norway.mp4 2.0 5.3
$P b1_behind raw/px120679.mp4 20.0 4.2
$P b2_sift raw/cv_sift.mp4 9.0 2.0
$P b2_hairpin raw/px205589.mp4 4.0 3.4
$P b2_tent raw/px31569.mp4 4.0 2.1 0.6
$P b2_finish raw/px138443.mp4 4.4 6.3
ffmpeg -v error -y -ss 28.0 -i raw/px120683.mp4 -frames:v 1 -vf scale=1920:1080 -q:v 2 public/img/b1/still20.jpg
