#!/usr/bin/env bash
# Editor pass (no_diploma, Dec 1 2026; copy of tools/nh/patch_all_nh.sh): build the low-disk bundle, then re-render and splice the fixed
# shots of every chapter (tools/nd/patch_nd.py; ranges listed at the end of that file). Run detached:
#   setsid nohup nice -n 10 tools/nd/patch_all_nd.sh > out/nd_patch.log 2>&1 &
set -e
cd "$(dirname "$0")/../.."
export BUNDLE=$(pwd)/out/.bundle_nd_patch
[ -f "$BUNDLE/index.html" ] || node tools/nd/bundle_nd_lowdisk.mjs "$BUNDLE"
export CONC=${CONC:-2}
python3 tools/nd/patch_nd.py nd_c7 937-1012
python3 tools/nd/patch_nd.py nd_c5 290-671 1812-1875
python3 tools/nd/patch_nd.py nd_c1 835-923 1674-1701 2133-2199
python3 tools/nd/patch_nd.py nd_c2 831-1336 1760-1785
python3 tools/nd/patch_nd.py nd_c3 97-170 1077-1151
python3 tools/nd/patch_nd.py nd_c4 2235-2275
python3 tools/nd/patch_nd.py nd_c6 1850-1885
rm -rf "$BUNDLE"
echo ALLDONE $(date)
