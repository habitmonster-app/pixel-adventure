#!/bin/bash
# 사용: mkvid.sh 이름 초 "환경변수(전)" "환경변수(후)" "왼쪽 글" "오른쪽 글"
N=$1;S=$2;O=/tmp/vid/$N;rm -rf $O;mkdir -p $O/a $O/b
(env $3 PORT=8766 VID=$O/a SEC=$S node herd.js > $O/a.log 2>&1)&
(env $4 PORT=8765 VID=$O/b SEC=$S node herd.js > $O/b.log 2>&1)&
wait
F=/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc
for k in a b; do st=$(grep FIGHTSTART $O/$k.log|awk '{print $2}'); t=$(python3 -c "print(max(0,$st/1000+1.3))"); lab=$5; [ $k = b ] && lab=$6
 ffmpeg -loglevel error -y -ss $t -i $O/$k/*.webm -t $S -vf "drawtext=font='WenQuanYi Zen Hei':text='$lab':x=12:y=h-40:fontsize=26:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=8,fps=30" -an -c:v libx264 -pix_fmt yuv420p $O/$k.mp4; done
ffmpeg -loglevel error -y -i $O/a.mp4 -i $O/b.mp4 -filter_complex "[0][1]vstack" -c:v libx264 -pix_fmt yuv420p -crf 22 $O/$N.mp4
grep RESULT $O/a.log | cut -c1-90; grep RESULT $O/b.log | cut -c1-90
