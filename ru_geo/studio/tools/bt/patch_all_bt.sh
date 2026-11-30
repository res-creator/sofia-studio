#!/usr/bin/env bash
# Editor pass (breath_tax, Nov 30 2026): rebuild the low-disk bundle, then re-render and splice the fixed shots of every chapter
# (tools/bt/patch_bt.py; ranges listed at the end of that file). Run detached:  setsid nohup nice -n 10 tools/bt/patch_all_bt.sh > out/bt_patch.log 2>&1 &
set -e
cd "$(dirname "$0")/../.."
export BUNDLE=$(pwd)/out/.bundle_bt_patch
[ -f "$BUNDLE/index.html" ] || node tools/bt/bundle_bt_lowdisk.mjs "$BUNDLE"
python3 tools/bt/patch_bt.py bt_c0 0-283 495-604 714-992 1275-1412
python3 tools/bt/patch_bt.py bt_c1 268-493 1125-1346 2171-2422
python3 tools/bt/patch_bt.py bt_c2 1032-1190
python3 tools/bt/patch_bt.py bt_c3 694-887 2034-2139
python3 tools/bt/patch_bt.py bt_c5 30-195 716-851 1254-1352
python3 tools/bt/patch_bt.py bt_c6 30-269 768-1022 1769-1848 1964-2049
rm -rf "$BUNDLE"
echo ALLDONE $(date)
