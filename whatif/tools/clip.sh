#!/bin/bash
# tools/clip.sh chNN start end out.mp4 : render just [start,end) of a chapter at 1080p30 with its mix + burned bilingual subs
d=$1; A=$2; B=$3; OUT=$4
a=$(python3 -c "print(round($A*30))"); b=$(python3 -c "print(round($B*30))"); m=$(( (a+b)/2 ))
node tools/render.js $d 30 1 $a $m /tmp/clip_p0.mp4 & node tools/render.js $d 30 1 $m $b /tmp/clip_p1.mp4 & wait
printf "file '/tmp/clip_p0.mp4'\nfile '/tmp/clip_p1.mp4'\n" > /tmp/clip_parts.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i /tmp/clip_parts.txt -c copy /tmp/clip_v.mp4
ffmpeg -y -loglevel error -i /tmp/clip_v.mp4 -ss $A -to $B -i $d/mix.wav -vf "setpts=PTS+$A/TB,ass=$d/bi.ass:fontsdir=lib,setpts=PTS-STARTPTS" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k -shortest $OUT
