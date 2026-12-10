"""Folha REF × RÉPLICA: para cada tempo, quadro da referência e da réplica lado a lado.
uso: python3 comparar.py ref.mov pasta_quadros saida.jpg t1,t2,...   (os quadros vêm de gravar.py --quadros)"""
import sys, subprocess, pathlib
from PIL import Image, ImageDraw
ref, pasta, saida, ts = sys.argv[1], pathlib.Path(sys.argv[2]), sys.argv[3], [float(x) for x in sys.argv[4].split(",")]
w = 270; tiles = []
for t in ts:
    tmp = f"/tmp/_ref_{t:.3f}.jpg"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t}", "-i", ref, "-frames:v", "1", tmp], check=True)
    a = Image.open(tmp).convert("RGB").resize((w, 480)); b = Image.open(pasta / f"q_{t:06.3f}.jpg").convert("RGB").resize((w, 480))
    c = Image.new("RGB", (2 * w + 6, 500), (40, 40, 40)); c.paste(a, (0, 20)); c.paste(b, (w + 6, 20))
    d = ImageDraw.Draw(c); d.text((4, 3), f"{t:.2f}s  REF | RÉPLICA", fill=(255, 255, 0)); tiles.append(c)
cols = 4; rows = (len(tiles) + cols - 1) // cols
S = Image.new("RGB", (cols * tiles[0].width, rows * 500), (0, 0, 0))
for i, c in enumerate(tiles): S.paste(c, ((i % cols) * c.width, (i // cols) * 500))
S.save(saida, quality=88); print(saida)
