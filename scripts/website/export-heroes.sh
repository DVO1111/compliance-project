#!/usr/bin/env bash
#
# Export the website's hero images from Figma into public/website/heroes/.
#
# WHY THIS EXISTS RATHER THAN THE FIGMA MCP TOOLS. The hero visuals are 36
# placeholder rectangles on the "Website — UI" canvas, each carrying the
# image of an app screen (BR03, MF02, DV16 …). Exporting them through the
# Figma MCP server costs one tool call each, and that account is on a Starter
# plan whose call budget runs out well before 36. The REST API has its own
# quota, takes all 36 ids in one request, and is what this script uses.
#
# CREDENTIALS. The script sends no token of its own. Either
#   - the session's HTTPS proxy injects X-Figma-Token for api.figma.com, or
#   - you export FIGMA_TOKEN=... yourself before running it.
# Nothing is written to disk, logged, or committed either way. Do not add a
# token to this file.
#
# The manifest (which node backs which page) is beside this script. It was
# generated from the design's own metadata; regenerate it rather than editing
# it by hand if the frames move.
#
# ONE EXISTING FILE TO CONSOLIDATE. The batch records hero was exported in an
# earlier pass and lives at public/website/products/batch-records-hero.png,
# which predates this script's naming. When the other 35 land here, move that
# one alongside them as products-batch-records-hero.png and update the `visual`
# in src/website/content/products/batch-records.ts, so there is one convention
# rather than two.
#
# WB-L09 is deliberately absent from the manifest: its hero is a real diagram,
# not a placeholder for a screenshot, and is built in markup at
# src/website/visuals/TenantIsolationVisual.tsx.
#
# HOW THE IMAGES CURRENTLY IN public/website/heroes/ ACTUALLY GOT THERE, which
# was NOT this script. The Figma token never came good, so the 28 PNGs in that
# directory were cut out of a full-page PNG export of the design that was
# supplied separately. Every desktop frame is exactly 1440 wide, 1:1 with the
# design, and in all 37 of them the hero occupies the identical box
# {x: 680, y: 131, w: 640, h: 460} — 1440 minus the 120 gutter minus 640 across,
# and the 75 header plus 56 of padding down — so the crop is exact, not judged
# by eye.
#
# THEY ARE 1x. The page export renders at 1x, so a 640x460 crop fills a 640 CSS
# pixel slot with no pixels to spare and is soft on a retina screen. Running
# this script against a working token replaces them with the 2x renders below
# and is worth doing; the filenames and the manifest already match, so nothing
# but the files themselves needs to change. The eight slots this script's
# output would NOT improve are already on better sources and are deliberately
# not in the 28: six are the kit SVGs in public/website/screens/ (vector, so
# resolution-independent) and two are the 1400x973 batch records export.
#
# Usage:  scripts/website/export-heroes.sh [output-dir]
set -euo pipefail

FILE_KEY="wSj81KWfoy7rS8u9CDcqtY"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MANIFEST="$HERE/hero-manifest.json"
OUT="${1:-$(cd "$HERE/../.." && pwd)/public/website/heroes}"

command -v jq >/dev/null || { echo "jq is required"; exit 1; }
[ -f "$MANIFEST" ] || { echo "missing manifest: $MANIFEST"; exit 1; }

mkdir -p "$OUT"

auth=()
if [ -n "${FIGMA_TOKEN:-}" ]; then
  auth=(-H "X-Figma-Token: $FIGMA_TOKEN")
fi

ids="$(jq -r '[.[].node] | join(",")' "$MANIFEST")"
count="$(jq 'length' "$MANIFEST")"
echo "requesting $count hero renders from Figma…"

#  scale=2 because the hero box is 640 CSS pixels wide and these are shown on
#  retina screens; 2x is the smallest scale that is not visibly soft there.
resp="$(curl -fsS "${auth[@]}" \
  "https://api.figma.com/v1/images/$FILE_KEY?ids=$ids&format=png&scale=2")"

if [ "$(printf '%s' "$resp" | jq -r '.err // "null"')" != "null" ]; then
  echo "Figma refused the request: $(printf '%s' "$resp" | jq -r '.err')"
  exit 1
fi

ok=0
fail=0
while IFS=$'\t' read -r node file; do
  url="$(printf '%s' "$resp" | jq -r --arg n "$node" '.images[$n] // empty')"
  if [ -z "$url" ] || [ "$url" = "null" ]; then
    echo "  no render for $file ($node)"
    fail=$((fail + 1))
    continue
  fi
  if curl -fsS -o "$OUT/$file-hero.png" "$url"; then
    printf '  %-46s %s bytes\n' "$file-hero.png" "$(wc -c < "$OUT/$file-hero.png")"
    ok=$((ok + 1))
  else
    echo "  download failed: $file"
    fail=$((fail + 1))
  fi
done < <(jq -r '.[] | [.node, .file] | @tsv' "$MANIFEST")

echo "exported $ok, failed $fail, into $OUT"
[ "$fail" -eq 0 ]
