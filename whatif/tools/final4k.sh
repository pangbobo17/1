#!/bin/bash
# 4K60 final, 30 Mbps, no subtitles
set -e
cd "$(dirname "$0")/.."
export VB=30M
mkdir -p final
python3 -c "import json;[print('%02d %s'%(n,d)) for n,o,d in json.load(open('offs.json'))]" > final/durs.txt
while read -u 3 n d; do
  if [ ! -f final/v$n.mp4 ]; then
    echo "$(date +%T) ch$n render"
    tools/prender.sh ch$n 60 2 $d final/r$n.mp4 4
    mv final/r$n.mp4 final/v$n.mp4
  fi
  vd=$(ffprobe -v error -show_entries format=duration -of csv=p=0 final/v$n.mp4)
    ffmpeg -y -loglevel error -i ch$n/mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,apad,atrim=0:$vd" -ac 2 final/a$n.wav
  echo "$n $vd" >> final/vdur.txt
done 3< final/durs.txt
rm -f final/vl.txt final/al.txt
for n in $(cut -d' ' -f1 final/durs.txt); do echo "file 'v$n.mp4'" >> final/vl.txt; echo "file 'a$n.wav'" >> final/al.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i final/vl.txt -f concat -safe 0 -i final/al.txt -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -ar 48000 -movflags +faststart HARD-TRUTH_FINAL_4K60.mp4
echo "$(date +%T) done"
