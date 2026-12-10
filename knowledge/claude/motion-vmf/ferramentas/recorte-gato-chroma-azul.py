# recorte do gato: chroma azul (#0047FF) -> PNGs com alfa, limpa o vazamento azul
# uso: python3 recorte.py video.mp4 saida_dir [fps]
import sys, subprocess, os, numpy as np
from PIL import Image
src, out = sys.argv[1], sys.argv[2]; fps = sys.argv[3] if len(sys.argv) > 3 else '30'
os.makedirs(out, exist_ok=True); tmp = out + '/_raw'; os.makedirs(tmp, exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', f'fps={fps}', f'{tmp}/%04d.png'], check=True)
key = np.array([0, 71, 255], float)
for f in sorted(os.listdir(tmp)):
    a = np.array(Image.open(f'{tmp}/{f}').convert('RGB'), float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    # distância ao azul no espaço "b dominante"
    dom = b - np.maximum(r, g)               # quanto o azul domina
    alfa = 1 - np.clip((dom - 60) / 90, 0, 1)  # 60..150 de dominância -> some
    # spill: puxa o azul para o máximo de r,g nas bordas
    lim = np.maximum(r, g) + 10
    b2 = np.where(b > lim, lim + (b - lim) * 0.15, b)
    rgb = np.dstack([r, g, b2])
    Image.fromarray(np.dstack([rgb, alfa * 255]).clip(0, 255).astype('uint8'), 'RGBA').save(f'{out}/{f}')
print('quadros', len(os.listdir(tmp)))
