#!/usr/bin/env bash
# Convert XFOIL's hardcopy (plot.ps, written by the HARD command) into a tightly
# cropped SVG for the website.
#
#   ./xfoil-plot-to-svg.sh plot.ps public/assets/img/projects/atlas-aero/xfoil-cp.svg
#
# Lines are drawn 2x thicker than on paper so they read well on screen;
# change with LINE_SCALE, e.g.  LINE_SCALE=1.5 ./xfoil-plot-to-svg.sh plot.ps
#
# Needs: ghostscript (ps2pdf, gs) and poppler-utils (pdftocairo):
#   sudo apt install ghostscript poppler-utils
set -euo pipefail
scale="${LINE_SCALE:-2}"
in="${1:-plot.ps}"
out="${2:-${in%.*}.svg}"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT

ps2pdf -dEPSCrop "$in" "$tmp/plot.pdf"
# bounding box of the drawn content (in points), plus a small margin
read -r x0 y0 x1 y1 < <(gs -q -dBATCH -dNOPAUSE -sDEVICE=bbox "$tmp/plot.pdf" 2>&1 \
  | awk '/%%HiResBoundingBox/ {print $2, $3, $4, $5}')
m=6
pdftocairo -svg "$tmp/plot.pdf" "$tmp/full.svg"
# page height as displayed (XFOIL's page is rotated to landscape)
ph=$(grep -o '<svg[^>]*>' "$tmp/full.svg" | head -1 | sed -E 's/.*height="([0-9.]+)".*/\1/')
x=$(awk -v a="$x0" -v m="$m" 'BEGIN{printf "%d", a-m}')
y=$(awk -v t="$y1" -v h="$ph" -v m="$m" 'BEGIN{printf "%d", h-t-m}')   # pdftocairo measures from the top
w=$(awk -v a="$x0" -v b="$x1" -v m="$m" 'BEGIN{printf "%d", b-a+2*m}')
h=$(awk -v a="$y0" -v b="$y1" -v m="$m" 'BEGIN{printf "%d", b-a+2*m}')
# crop by rewriting the SVG's size and viewBox (SVG units = PDF points, origin top-left)
sed -E "0,/<svg /s#width=\"[^\"]*\" height=\"[^\"]*\" viewBox=\"[^\"]*\"#width=\"$w\" height=\"$h\" viewBox=\"$x $y $w $h\"#" \
  "$tmp/full.svg" \
  | perl -pe 's/stroke-width="([\d.]+)"/sprintf("stroke-width=\"%g\"", $1*'"$scale"')/ge' > "$out"
echo "Wrote $out (${w}x${h} pt)"
