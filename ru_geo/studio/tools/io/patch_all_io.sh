#!/usr/bin/env bash
# Editor pass (internet_off, Dec 1 2026; copy of tools/nd/patch_all_nd.sh): build the low-disk bundle, then re-render and splice the fixed
# shots of every chapter (tools/io/patch_io.py; ranges listed at the end of that file). io_c6 is unchanged. Run detached:
#   setsid nohup nice -n 10 tools/io/patch_all_io.sh > out/pn_patch.log 2>&1 &
set -e
cd "$(dirname "$0")/../.."
export BUNDLE=$(pwd)/out/.bundle_io_patch
[ -f "$BUNDLE/index.html" ] || node tools/io/bundle_io_lowdisk.mjs "$BUNDLE"
export CONC=${CONC:-2}
python3 tools/io/patch_io.py io_c3 180-448 2132-2246 2334-2502
python3 tools/io/patch_io.py io_c4 1331-1750
python3 tools/io/patch_io.py io_c7 1397-1539
python3 tools/io/patch_io.py io_c5 500-1072
python3 tools/io/patch_io.py io_c1 427-613 719-998 2737-2860
python3 tools/io/patch_io.py io_c2 54-311 1169-1335
rm -rf "$BUNDLE"
echo ALLDONE $(date)
