#!/usr/bin/env bash
# Editor pass (people_now, Dec 1 2026; copy of tools/nd/patch_all_nd.sh): build the low-disk bundle, then re-render and splice the fixed
# shots of every chapter (tools/pn/patch_pn.py; ranges listed at the end of that file). pn_c6 is unchanged. Run detached:
#   setsid nohup nice -n 10 tools/pn/patch_all_pn.sh > out/pn_patch.log 2>&1 &
set -e
cd "$(dirname "$0")/../.."
export BUNDLE=$(pwd)/out/.bundle_pn_patch
[ -f "$BUNDLE/index.html" ] || node tools/pn/bundle_pn_lowdisk.mjs "$BUNDLE"
export CONC=${CONC:-2}
python3 tools/pn/patch_pn.py pn_c3 180-448 2132-2246 2334-2502
python3 tools/pn/patch_pn.py pn_c4 1331-1750
python3 tools/pn/patch_pn.py pn_c7 1397-1539
python3 tools/pn/patch_pn.py pn_c5 500-1072
python3 tools/pn/patch_pn.py pn_c1 427-613 719-998 2737-2860
python3 tools/pn/patch_pn.py pn_c2 54-311 1169-1335
rm -rf "$BUNDLE"
echo ALLDONE $(date)
