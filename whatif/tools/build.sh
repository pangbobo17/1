#!/bin/bash
# tools/build.sh NN  : data -> cues -> mix -> render 1080p30 -> burn bilingual subs -> motion report + contact sheet
set -e
n=$1; d=ch$n
python3 tools/vo_env.py $n || echo 'vo_env failed: you will use the fallback mouth flap'
python3 tools/gen_data.py $n
node tools/cues.js $d
python3 tools/mixch.py $d
DUR=$(python3 -c "import json;print(json.load(open('$d/cues.json'))['dur'])")
tools/prender.sh $d 30 1 $DUR $d/video_1080.mp4 ${WORKERS:-4}
ffmpeg -y -loglevel error -i $d/video_1080.mp4 -i $d/mix.wav -vf "ass=$d/bi.ass:fontsdir=lib" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k -shortest $d/${d}_preview_1080p.mp4
python3 tools/motion.py $d/video_1080.mp4 | tee $d/motion.txt
ffmpeg -loglevel error -y -i $d/${d}_preview_1080p.mp4 -vf "fps=1,scale=320:-1,tile=8x8" -frames:v 1 $d/contact.png
python3 tools/cutcheck.py $d
