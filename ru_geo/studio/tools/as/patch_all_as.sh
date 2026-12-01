#!/usr/bin/env bash
# Editor pass (ai_stipend, Dec 1 2026; copy of tools/fb/patch_all_fb.sh): rebuild the low-disk bundle, then re-render and splice the fixed
# shots of every chapter (tools/as/patch_as.py; ranges listed at the end of that file). Run detached:
#   setsid nohup nice -n 10 tools/as/patch_all_as.sh > out/as_patch.log 2>&1 &
set -e
cd "$(dirname "$0")/../.."
export BUNDLE=$(pwd)/out/.bundle_as_patch
[ -f "$BUNDLE/index.html" ] || node tools/as/bundle_as_lowdisk.mjs "$BUNDLE"
python3 tools/as/patch_as.py as_c6 1625-1920
python3 tools/as/patch_as.py as_c5 1809-2042
python3 tools/as/patch_as.py as_c7 463-621 724-900
python3 tools/as/patch_as.py as_c1 0-135 427-594 819-899
python3 tools/as/patch_as.py as_c0 633-830
python3 tools/as/patch_as.py as_c3 2395-2479
rm -rf "$BUNDLE"
echo ALLDONE $(date)
