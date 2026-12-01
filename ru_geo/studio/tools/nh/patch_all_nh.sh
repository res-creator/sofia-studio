#!/usr/bin/env bash
# Editor pass (no_heirs, Dec 1 2026; copy of tools/as/patch_all_as.sh): rebuild the low-disk bundle, then re-render and splice the fixed
# shots of every chapter (tools/nh/patch_nh.py; ranges listed at the end of that file). Run soften_nh.py first (idempotent). Run detached:
#   setsid nohup nice -n 10 tools/nh/patch_all_nh.sh > out/nh_patch.log 2>&1 &
set -e
cd "$(dirname "$0")/../.."
python3 tools/nh/soften_nh.py
export BUNDLE=$(pwd)/out/.bundle_nh_patch
[ -f "$BUNDLE/index.html" ] || node tools/nh/bundle_nh_lowdisk.mjs "$BUNDLE"
export CONC=${CONC:-2}
python3 tools/nh/patch_nh.py nh_c7 263-612 1245-1463
python3 tools/nh/patch_nh.py nh_c8 1312-1465
python3 tools/nh/patch_nh.py nh_c5 211-408 2033-2106
python3 tools/nh/patch_nh.py nh_c4 733-961 1350-1573
python3 tools/nh/patch_nh.py nh_c1 77-314
python3 tools/nh/patch_nh.py nh_c2 412-476
python3 tools/nh/patch_nh.py nh_c3 770-912
rm -rf "$BUNDLE"
echo ALLDONE $(date)
