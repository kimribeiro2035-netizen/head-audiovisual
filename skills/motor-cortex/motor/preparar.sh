#!/usr/bin/env bash
# Prepara o Motor Córtex numa máquina nova (no Mac: rode dentro de um venv e tenha o ffmpeg).
set -e
R="$(cd "$(dirname "$0")" && pwd)"
pip install -q --break-system-packages playwright numpy 2>/dev/null || pip install -q playwright numpy
python3 -m playwright install chromium
mkdir -p "$R/assets/fonts" "$R/assets/emoji"
G=https://raw.githubusercontent.com/google/fonts/main/ofl
[ -s "$R/assets/fonts/InterTight-wght.ttf" ] || curl -sL -o "$R/assets/fonts/InterTight-wght.ttf" "$G/intertight/InterTight%5Bwght%5D.ttf"
[ -s "$R/assets/fonts/InterTight-Italic-wght.ttf" ] || curl -sL -o "$R/assets/fonts/InterTight-Italic-wght.ttf" "$G/intertight/InterTight-Italic%5Bwght%5D.ttf"
[ -s "$R/assets/fonts/Figtree.ttf" ] || curl -sL -o "$R/assets/fonts/Figtree.ttf" "$G/figtree/Figtree%5Bwght%5D.ttf"
[ -s "$R/assets/fonts/OpenSans.ttf" ] || curl -sL -o "$R/assets/fonts/OpenSans.ttf" "$G/opensans/OpenSans%5Bwdth,wght%5D.ttf"
# Objetos 3D (Fluent Emoji, Microsoft, MIT). Outro objeto: pasta em https://github.com/microsoft/fluentui-emoji/tree/main/assets
E=https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets
for p in "Pig%20face/3D/pig_face_3d.png" "Coin/3D/coin_3d.png" "Gear/3D/gear_3d.png" "Locked/3D/locked_3d.png" "Headphone/3D/headphone_3d.png" \
         "Gem%20stone/3D/gem_stone_3d.png" "Star/3D/star_3d.png" "Round%20pushpin/3D/round_pushpin_3d.png" "File%20folder/3D/file_folder_3d.png" \
         "Sparkles/3D/sparkles_3d.png" "Money%20bag/3D/money_bag_3d.png" "Clapper%20board/3D/clapper_board_3d.png" "Rocket/3D/rocket_3d.png" \
         "Light%20bulb/3D/light_bulb_3d.png" "Check%20mark%20button/3D/check_mark_button_3d.png" "Artist%20palette/3D/artist_palette_3d.png" \
         "Hibiscus/3D/hibiscus_3d.png" "Mobile%20phone/3D/mobile_phone_3d.png" "Film%20frames/3D/film_frames_3d.png" "Musical%20note/3D/musical_note_3d.png" \
         "Stopwatch/3D/stopwatch_3d.png" "Laptop/3D/laptop_3d.png"; do
  n=$(basename "$p"); [ -s "$R/assets/emoji/$n" ] || curl -sfL -o "$R/assets/emoji/$n" "$E/$p" || echo "não achei: $p"
done
echo "pronto em $R"
