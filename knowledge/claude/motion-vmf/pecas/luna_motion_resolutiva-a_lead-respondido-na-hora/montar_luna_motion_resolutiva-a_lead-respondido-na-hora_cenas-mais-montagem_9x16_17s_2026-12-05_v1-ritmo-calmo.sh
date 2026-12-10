#!/bin/bash
set -e
O=/tmp/ra_out; mkdir -p $O; C=/tmp/cenas; M=/tmp/mcv; PL=luna_resolutiva-a_lead-respondido-na-hora
cd $C
python3 render.py planos/${PL}_abertura.json video $O/s1.mp4 2 > $O/log1.txt 2>&1
python3 render.py planos/${PL}_fechamento.json video $O/s3.mp4 2 > $O/log3.txt 2>&1
python3 render.py planos/${PL}_moldura.json frames $O/mold 1.9 > /dev/null 2>&1
python3 som.py $O/s1_cues.json $O/s1.wav; python3 som.py $O/s3_cues.json $O/s3.wav
cd $M
INI=4.0 FIM=9.6 python3 render.py planos/luna_automacao_resposta-na-hora_camera-viva_ritmo-calmo.json video $O/s2_45.mp4 2 > $O/log2.txt 2>&1
(cd $M && python3 automacao_som.py >/dev/null && cp som.wav $O/auto_full.wav)
# s2: vídeo 4:5 dentro da moldura 9:16, com leve zoom de entrada
ffmpeg -v error -y -loop 1 -i $O/mold/q_01.90.png -i $O/s2_45.mp4 -filter_complex "[1:v]scale=960:1200[v];[0:v][v]overlay=60:470:shortest=1,format=yuv420p[o]" -map "[o]" -r 30 -c:v libx264 -crf 16 $O/s2.mp4
ffmpeg -v error -y -ss 4.0 -t 5.6 -i $O/auto_full.wav -af "volume=-3dB" $O/s2.wav
D1=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/s1.mp4); D2=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/s2.mp4)
X=0.4; OF1=$(python3 -c "print($D1-$X)"); OF2=$(python3 -c "print($D1+$D2-2*$X)")
ffmpeg -v error -y -i $O/s1.mp4 -i $O/s2.mp4 -i $O/s3.mp4 -i $O/s1.wav -i $O/s2.wav -i $O/s3.wav -filter_complex \
"[0:v][1:v]xfade=transition=smoothup:duration=$X:offset=$OF1[a];[a][2:v]xfade=transition=smoothup:duration=$X:offset=$OF2,format=yuv420p[v];\
[3:a][4:a]acrossfade=d=$X[x];[x][5:a]acrossfade=d=$X,loudnorm=I=-14:TP=-1.5:LRA=11[au]" -map "[v]" -map "[au]" -c:v libx264 -crf 17 -c:a aac -b:a 192k -ar 48000 $O/final.mp4
echo FEITO
