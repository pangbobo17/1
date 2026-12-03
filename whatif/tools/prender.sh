#!/bin/bash
# tools/prender.sh <dir> <fps> <scale> <duration_s> <out.mp4> [workers]
D=$1; FPS=$2; SC=$3; DUR=$4; OUT=$5; W=${6:-4}
N=$(python3 -c "import math;print(math.ceil($DUR*$FPS))"); per=$(( (N+W-1)/W ))
rm -f $D/part_*.mp4 $D/parts.txt
for i in $(seq 0 $((W-1))); do a=$((i*per)); b=$(( a+per<N ? a+per : N )); node tools/render.js $D $FPS $SC $a $b $D/part_$i.mp4 & echo "file 'part_$i.mp4'" >> $D/parts.txt; done; wait
ffmpeg -y -loglevel error -f concat -safe 0 -i $D/parts.txt -c copy $OUT && rm -f $D/part_*.mp4
