#!/usr/bin/env bash
# Prepara o editor presenter-reel numa máquina nova: dependências, fontes, modelo de recorte e ícones.
# uso: bash preparar.sh [pasta_do_reel]
set -e
R="${1:-$(cd "$(dirname "$0")" && pwd)}"
mkdir -p "$R/assets/fonts" "$R/assets/models" "$R/assets/emoji" "$R/marcas"
pip install -q --break-system-packages mediapipe opencv-contrib-python-headless faster-whisper pillow numpy 2>/dev/null \
  || pip install -q mediapipe opencv-contrib-python-headless faster-whisper pillow numpy
G=https://raw.githubusercontent.com/google/fonts/main/ofl
[ -s "$R/assets/fonts/Archivo.ttf" ] || curl -sL -o "$R/assets/fonts/Archivo.ttf" "$G/archivo/Archivo%5Bwdth,wght%5D.ttf"
[ -s "$R/assets/fonts/PlusJakartaSans.ttf" ] || curl -sL -o "$R/assets/fonts/PlusJakartaSans.ttf" "$G/plusjakartasans/PlusJakartaSans%5Bwght%5D.ttf"
M=https://storage.googleapis.com/mediapipe-models/image_segmenter
[ -s "$R/assets/models/selfie_multiclass_256x256.tflite" ] || curl -sL -o "$R/assets/models/selfie_multiclass_256x256.tflite" "$M/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite"
# ícones 3D da Microsoft (Fluent Emoji, licença MIT). Para outro ícone: pasta do emoji em
# https://github.com/microsoft/fluentui-emoji/tree/main/assets  ->  "<Nome>/3D/<nome>_3d.png"
E=https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets
for p in "Stethoscope/3D/stethoscope_3d.png" "Scissors/3D/scissors_3d.png" "Clapper%20board/3D/clapper_board_3d.png" \
         "Rocket/3D/rocket_3d.png" "Stopwatch/3D/stopwatch_3d.png" "Mobile%20phone/3D/mobile_phone_3d.png" \
         "Sparkles/3D/sparkles_3d.png" "Calendar/3D/calendar_3d.png" "Wrapped%20gift/3D/wrapped_gift_3d.png" \
         "Alarm%20clock/3D/alarm_clock_3d.png" "Money%20bag/3D/money_bag_3d.png" "Chart%20increasing/3D/chart_increasing_3d.png" \
         "Automobile/3D/automobile_3d.png" "House/3D/house_3d.png" "Tooth/3D/tooth_3d.png" "Light%20bulb/3D/light_bulb_3d.png"; do
  n=$(basename "$p"); [ -s "$R/assets/emoji/$n" ] || curl -sfL -o "$R/assets/emoji/$n" "$E/$p" || echo "ícone não achado: $p"
done
echo "pronto em $R"
