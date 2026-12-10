#!/bin/bash
# Uso: ./gerar.sh planos/<plano>.json saida.mp4   (vídeo com borrão e som, -14 LUFS)
set -e
PL="$1"; OUT="$2"; BASE="${OUT%.*}"
python3 render.py "$PL" video "${BASE}_mudo.mp4" 3
python3 som.py "${BASE}_mudo_cues.json" "${BASE}.wav"
ffmpeg -v error -y -i "${BASE}_mudo.mp4" -i "${BASE}.wav" -c:v copy -c:a aac -b:a 192k -shortest "$OUT"
echo "pronto: $OUT"
