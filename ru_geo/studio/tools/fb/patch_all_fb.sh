#!/usr/bin/env bash
# Editor pass (friend_breakup, Dec 1 2026): rebuild the low-disk bundle, then re-render and splice the fixed shots of every chapter
# (tools/fb/patch_fb.py; ranges listed at the end of that file). Run detached:  setsid nohup nice -n 10 tools/fb/patch_all_fb.sh > out/fb_patch.log 2>&1 &
set -e
cd "$(dirname "$0")/../.."
export BUNDLE=$(pwd)/out/.bundle_fb_patch
[ -f "$BUNDLE/index.html" ] || node tools/fb/bundle_fb_lowdisk.mjs "$BUNDLE"
python3 tools/fb/patch_fb.py fb_c0 0-185 474-583
python3 tools/fb/patch_fb.py fb_c3 299-610
python3 tools/fb/patch_fb.py fb_c5 30-196 2157-2452
python3 tools/fb/patch_fb.py fb_c6 233-462 826-1066
rm -rf "$BUNDLE"
echo ALLDONE $(date)
