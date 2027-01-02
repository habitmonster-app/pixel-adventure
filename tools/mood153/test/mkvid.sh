#!/bin/bash
# 사용: mkvid.sh 폴더 초 "위 글" "아래 글"  (폴더/a=예전, 폴더/b=새것, a.log·b.log 에 FIGHTSTART, b/ev.json 이면 소리 넣음)
O=$1;S=$2
for k in a b; do st=$(grep FIGHTSTART $O/$k.log|awk '{print $2}'); t=$(python3 -c "print(max(0,$st/1000+0.6))"); echo $t > $O/$k.start; lab=$3; [ $k = b ] && lab=$4
 ffmpeg -loglevel error -y -ss $t -i $(ls -S $O/$k/*.webm|head -1) -t $S -vf "drawtext=font='WenQuanYi Zen Hei':text='$lab':x=12:y=h-40:fontsize=24:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=8,fps=30" -an -c:v libx264 -pix_fmt yuv420p $O/$k.mp4; done
if [ -f $O/b/ev.json ]; then python3 -c "
import json;e=json.load(open('$O/b/ev.json'));t=float(open('$O/b.start').read())*1000;json.dump([[x[0]-t,x[1],x[2]] for x in e],open('$O/ev2.json','w'))"
 NODE_PATH=$(npm root -g) node sound.js $O/ev2.json $O/b.wav $S
 ffmpeg -loglevel error -y -i $O/a.mp4 -i $O/b.mp4 -i $O/b.wav -filter_complex "[0][1]vstack[v]" -map "[v]" -map 2:a -c:v libx264 -pix_fmt yuv420p -crf 22 -c:a aac -b:a 128k -shortest $O/out.mp4
else ffmpeg -loglevel error -y -i $O/a.mp4 -i $O/b.mp4 -filter_complex "[0][1]vstack" -c:v libx264 -pix_fmt yuv420p -crf 22 $O/out.mp4; fi
ls -la $O/out.mp4
