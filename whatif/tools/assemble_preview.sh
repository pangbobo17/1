#!/bin/bash
# concat all chapter previews -> HARD-TRUTH_preview_1080p.mp4 ; combined SRTs with offsets
set -e
rm -f prev_list.txt
for n in 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15; do echo "file 'ch$n/ch${n}_preview_1080p.mp4'" >> prev_list.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i prev_list.txt -c copy HARD-TRUTH_preview_1080p.mp4
python3 tools/join_srt.py
ffprobe -v error -show_entries format=duration -of csv=p=0 HARD-TRUTH_preview_1080p.mp4
