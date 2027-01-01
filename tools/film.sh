#!/bin/bash
# Turns numbered pictures into the one-hair film. usage: film.sh <folder with %03d.webp> <fps> [filter]
E="-c:v libx264 -preset slow -pix_fmt yuv420p -movflags +faststart -g 24 -an -loglevel error -y"
ffmpeg -framerate "$2" -i "$1/%03d.webp" -vf "${3:-null}" -crf 23 $E public/art/one-l.mp4
ffmpeg -framerate "$2" -i "$1/%03d.webp" -vf "${3:+$3,}crop=900:900:270:0,scale=760:760" -crf 25 $E public/art/one-s.mp4
ls -la public/art/one-*.mp4
