#!/usr/bin/env bash
# VMF · motor Liquid Glass — preparar
# Copia para lib/ os três arquivos do plugin Agentic Liquid Glass (licença própria: não ficam no repositório)
# e confere o que o gravador precisa.
#   bash preparar.sh [pasta do plugin]      padrão: ~/.claude/skills/agentic-liquid-glass
set -euo pipefail
AQUI="$(cd "$(dirname "$0")" && pwd)"
PLUGIN="${1:-$HOME/.claude/skills/agentic-liquid-glass}"

if [ ! -f "$PLUGIN/web/agentic-liquid-glass.js" ]; then
  echo "Não achei o plugin em: $PLUGIN"
  echo "Passe a pasta 'agentic-liquid-glass' que vem dentro do ZIP comprado:"
  echo "  bash preparar.sh /caminho/Agentic-Liquid-Glass/agentic-liquid-glass"
  exit 1
fi

mkdir -p "$AQUI/lib" "$AQUI/filmes"
cp "$PLUGIN/web/agentic-liquid-glass.js" "$PLUGIN/web/own-presets.js" "$PLUGIN/web3d/vp-glass-3d.js" "$AQUI/lib/"
echo "lib/ pronta (3 arquivos do plugin)."

falta=0
command -v ffmpeg >/dev/null 2>&1 || { echo "Falta o ffmpeg (no Mac: brew install ffmpeg)."; falta=1; }
python3 -c "import numpy" 2>/dev/null || { echo "Falta o numpy: pip install numpy"; falta=1; }
python3 -c "import playwright" 2>/dev/null || { echo "Falta o playwright: pip install playwright"; falta=1; }
if [ "$falta" = 0 ]; then
  echo "Tudo certo. Teste: python3 gravar.py planos/vmf-demo.json --quadros 1,6.4"
fi
