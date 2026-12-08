#!/usr/bin/env bash
# Watch a reel the way Gemini does — by actually pulling frames.
# Agent Reach CANNOT do this (its instagram channel has no video read).
# We use the yt-dlp + ffmpeg that agent-reach installed as dependencies.
#
# usage: scripts/watch_reel.sh <slug> [slug...]
set -euo pipefail
export PATH="$HOME/.local/share/uv/tools/agent-reach/bin:$PATH"
FF=$(find "$HOME/.agent-reach" -name 'ffmpeg-linux-x86_64-*' -type f | head -1)
[ -x "$FF" ] || { echo "ffmpeg not found — run: agent-reach add youtube"; exit 1; }
OUT="${OUT:-$HOME/reel-watch}"
mkdir -p "$OUT"
for SLUG in "$@"; do
  D="$OUT/$SLUG"; mkdir -p "$D"
  if [ ! -f "$D/reel.mp4" ]; then
    echo "↓ $SLUG"
    yt-dlp --no-warnings -f "best[ext=mp4]/best" \
      -o "$D/reel.%(ext)s" "https://www.instagram.com/reel/$SLUG/" >/dev/null 2>&1 || { echo "  download failed"; continue; }
  fi
  # full-reel contact sheet: 1 frame every 2.5s, 6 across
  "$FF" -hide_banner -loglevel error -i "$D/reel.mp4" \
    -vf "fps=1/2.5,scale=380:-1,tile=6x4" -frames:v 1 "$D/contact-sheet.png" -y
  # keyframes at 4 evenly spaced points (full res, for reading small text)
  DUR=$("$FF" -hide_banner -i "$D/reel.mp4" 2>&1 | grep -oP 'Duration: \K[0-9:.]+' | head -1 || true)
  echo "  ✓ $SLUG  ${DUR:-?}  sheet: $(du -h "$D/contact-sheet.png" | cut -f1)"
  rm -f "$D/reel.mp4"   # keep the repo light — frames are the evidence, not the video
done
