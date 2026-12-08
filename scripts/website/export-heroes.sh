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
# THIS SCRIPT HAS NEVER SUCCESSFULLY RUN, and nothing in the site came from it.
# No Figma token was ever available to the session. The images now in
# public/website/heroes were made instead by crop-heroes.mjs beside this file,
# which cuts them out of a full-page PNG export of the design and needs no API
# access. That is the route to use unless a token turns up.
#
# IF A TOKEN DOES TURN UP, this script is still the tidier source: it asks for
# the hero nodes themselves rather than cutting them out of a page. Two things
# would then need changing to match what the site now expects. It writes PNG,
# and the site is on WebP (a 1280-wide hero is ~420K as PNG against ~96K as
# WebP, indistinguishable at 1:1), so its output would have to be encoded —
# crop-heroes.mjs shows how, using Playwright's Chromium, since this container
# has no working Pillow and no PNG tool. And the `visual.src` values in
# src/website/content end in .webp, so either the encode keeps those names or
# those references change.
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
