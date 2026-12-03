#!/bin/bash
# tools/resub.sh NN : redo mix + bilingual burn + contact sheet WITHOUT re-rendering video (after zh.json / sfx tweaks)
set -e; n=$1; d=ch$n
python3 tools/mixch.py $d
ffmpeg -y -loglevel error -i $d/video_1080.mp4 -i $d/mix.wav -vf "ass=$d/bi.ass:fontsdir=lib" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k -shortest $d/${d}_preview_1080p.mp4
ffmpeg -loglevel error -y -i $d/${d}_preview_1080p.mp4 -vf "fps=1,scale=320:-1,tile=8x8" -frames:v 1 $d/contact.png
