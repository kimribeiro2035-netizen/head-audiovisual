#!/bin/bash
# uso: final.sh voz15.mp3 video.mp4 saida.mp4   (voz já alinhada em 15 s)
set -e
ffmpeg -v error -y -i "$2" -i "$1" -filter_complex \
"[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=2[sc][vm];[0:a]aresample=48000[bg];[bg][sc]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=280[duck];[duck][vm]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[out]" \
-map 0:v -map "[out]" -c:v copy -c:a aac -b:a 256k -ar 48000 -t 15 "$3"
