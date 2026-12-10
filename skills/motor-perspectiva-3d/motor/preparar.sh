#!/usr/bin/env bash
# Prepara o Motor Perspectiva 3D numa máquina nova (no Mac: rode dentro de um venv e tenha o ffmpeg).
set -e
R="$(cd "$(dirname "$0")" && pwd)"
pip install -q --break-system-packages playwright numpy pillow opencv-contrib-python-headless mediapipe 2>/dev/null \
  || pip install -q playwright numpy pillow opencv-contrib-python-headless mediapipe
python3 -m playwright install chromium
mkdir -p "$R/assets/fonts" "$R/assets/models"
G=https://raw.githubusercontent.com/google/fonts/main/ofl
[ -s "$R/assets/fonts/InterTight-wght.ttf" ] || curl -sL -o "$R/assets/fonts/InterTight-wght.ttf" "$G/intertight/InterTight%5Bwght%5D.ttf"
[ -s "$R/assets/fonts/InterTight-Italic-wght.ttf" ] || curl -sL -o "$R/assets/fonts/InterTight-Italic-wght.ttf" "$G/intertight/InterTight-Italic%5Bwght%5D.ttf"
[ -s "$R/assets/fonts/OpenSans.ttf" ] || curl -sL -o "$R/assets/fonts/OpenSans.ttf" "$G/opensans/OpenSans%5Bwdth,wght%5D.ttf"
[ -s "$R/assets/fonts/Figtree.ttf" ] || curl -sL -o "$R/assets/fonts/Figtree.ttf" "$G/figtree/Figtree%5Bwght%5D.ttf"
M=https://storage.googleapis.com/mediapipe-models/image_segmenter
[ -s "$R/assets/models/selfie_multiclass_256x256.tflite" ] || curl -sL -o "$R/assets/models/selfie_multiclass_256x256.tflite" "$M/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite"
echo "pronto em $R"
