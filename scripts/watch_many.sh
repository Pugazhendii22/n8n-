#!/usr/bin/env bash
# Download + contact-sheet a batch of reels, in parallel, then drop the videos.
set -uo pipefail
export PATH="$HOME/.local/share/uv/tools/agent-reach/bin:$PATH"
FF=$(find "$HOME/.agent-reach" -name 'ffmpeg-linux-x86_64-*' -type f | head -1)
OUT="${OUT:-$HOME/reel-watch}"; mkdir -p "$OUT"
one() {
  SLUG="$1"; D="$OUT/$SLUG"; mkdir -p "$D"
  [ -f "$D/contact-sheet.png" ] && { echo "skip $SLUG"; return; }
  if [ ! -f "$D/reel.mp4" ]; then
    yt-dlp --no-warnings --no-update -f "best[ext=mp4]/best" \
      -o "$D/reel.%(ext)s" "https://www.instagram.com/reel/$SLUG/" >/dev/null 2>&1 || { echo "FAIL $SLUG"; return; }
  fi
  # 1 frame every 2s, 6 across, 4 down (up to 48s of reel)
  "$FF" -hide_banner -loglevel error -i "$D/reel.mp4" \
    -vf "fps=1/2,scale=420:-1,tile=6x4" -frames:v 1 "$D/contact-sheet.png" -y || { echo "FF FAIL $SLUG"; return; }
  rm -f "$D/reel.mp4"
  echo "ok $SLUG"
}
export -f one; export OUT FF
printf '%s\n' "$@" | xargs -P 4 -I{} bash -c 'one "$@"' _ {}
