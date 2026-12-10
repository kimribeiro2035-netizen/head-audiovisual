#!/usr/bin/env bash
# Prepara o Motor de Retenção numa máquina nova: Playwright + Chromium, fontes e o motor de som (sfx, MIT).
# uso: bash preparar.sh [pasta_do_motor]
set -e
R="${1:-$(cd "$(dirname "$0")" && pwd)}"
mkdir -p "$R/assets/fonts" "$R/assets/models" "$R/sfx" "$R/planos" "$R/teste"
pip install -q --break-system-packages playwright numpy pillow opencv-contrib-python-headless mediapipe 2>/dev/null || pip install -q playwright numpy pillow opencv-contrib-python-headless mediapipe
python3 -m playwright install chromium >/dev/null 2>&1 || true
G=https://raw.githubusercontent.com/google/fonts/main/ofl
[ -s "$R/assets/fonts/InterTight[wght].ttf" ] || curl -sL -o "$R/assets/fonts/InterTight[wght].ttf" "$G/intertight/InterTight%5Bwght%5D.ttf"
[ -s "$R/assets/fonts/ImperialScript-Regular.ttf" ] || curl -sL -o "$R/assets/fonts/ImperialScript-Regular.ttf" "$G/imperialscript/ImperialScript-Regular.ttf"
# modelo de recorte da pessoa (MediaPipe selfie multiclass): o cartão e os textos "atrás" ficam atrás dela
M=https://storage.googleapis.com/mediapipe-models/image_segmenter
[ -s "$R/assets/models/selfie_multiclass_256x256.tflite" ] || curl -sL -o "$R/assets/models/selfie_multiclass_256x256.tflite" "$M/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite"
# motor de som procedural (github.com/whaleyxbt/claude-motion, MIT)
if [ ! -s "$R/sfx/synth.py" ]; then
  T=$(mktemp -d); git clone -q --depth 1 https://github.com/whaleyxbt/claude-motion.git "$T/cm"
  cp "$T"/cm/sfx/{__init__,dsp,loudness,mix,synth}.py "$R/sfx/"; cp "$T/cm/LICENSE" "$R/sfx/LICENSE-claude-motion"
fi
echo "pronto em $R"
