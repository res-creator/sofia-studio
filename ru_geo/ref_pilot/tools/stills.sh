#!/usr/bin/env bash
# Render single stills of compositions for look-dev: tools/stills.sh <outdir> <comp>:<frame> [...]
set -e
out=$1; shift; mkdir -p "$out"
for a in "$@"; do c=${a%%:*}; fr=${a##*:}; npx remotion still src/index.ts "$c" "$out/${c}_${fr}.jpg" --frame="$fr" --image-format=jpeg --log=error; done
