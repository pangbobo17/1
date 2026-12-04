#!/bin/bash
# tools/sheet.sh chNN out.png t1 t2 ... : stills at times -> labelled contact sheet (3 per row)
d=$1; out=$2; shift 2
rm -f $d/still_*.png
node tools/stills.js $d "$@"
args=(); for t in "$@"; do args+=(-i $d/still_$t.png); done
n=$#; rows=$(( (n+2)/3 ))
f=""; for i in $(seq 0 $((n-1))); do tt=${@:$((i+1)):1}; f+="[$i:v]scale=640:360,drawtext=text='$tt':x=8:y=8:fontsize=28:fontcolor=yellow:box=1:boxcolor=black@0.6[v$i];"; done
lay=""; for i in $(seq 0 $((n-1))); do lay+="$(( (i%3)*640 ))_$(( (i/3)*360 ))|"; done
ins=""; for i in $(seq 0 $((n-1))); do ins+="[v$i]"; done
# pad to full rows
ffmpeg -loglevel error -y "${args[@]}" -filter_complex "${f}${ins}xstack=inputs=$n:layout=${lay%|}:fill=black" $out
