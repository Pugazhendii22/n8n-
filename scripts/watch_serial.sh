#!/usr/bin/env bash
# Sequential reel watcher — one at a time, spaced out.
#
# Instagram rate-limits this IP hard: 4-way parallel bursts produced 20
# consecutive HTTP 429s that survived 12s spacing and a UA change.
# Sequential + 20s gaps: 31 of 33 succeeded first try.
#
# usage: watch_serial.sh <slug> [<slug> ...]
set -uo pipefail
export PATH="$HOME/.local/bin:$PATH"
FF=$(python3 -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())")
OUT="${OUT:-$HOME/reel-watch}"
GAP="${GAP:-20}"

ok=0; blocked=0
for S in "$@"; do
  D="$OUT/$S"; mkdir -p "$D"
  [ -f "$D/contact-sheet.png" ] && { echo "have  $S"; continue; }

  if yt-dlp --no-warnings -f "best[ext=mp4]/best" -o "$D/v.%(ext)s" \
       "https://www.instagram.com/reel/$S/" >/dev/null 2>&1; then
    # 1 frame / 2s, 6 across, 4 down — same sheet geometry as before
    if "$FF" -hide_banner -loglevel error -i "$D"/v.mp4 \
        -vf "fps=1/2,scale=420:-1,tile=6x4" -frames:v 1 "$D/contact-sheet.png" -y 2>/dev/null; then
      rm -f "$D"/v.mp4
      ok=$((ok+1)); echo "ok    $S"
    else
      echo "FFFAIL $S"; rm -f "$D"/v.mp4
    fi
  else
    blocked=$((blocked+1)); echo "429   $S"
  fi
  sleep "$GAP"
done

echo "---- ok=$ok blocked=$blocked ----"
