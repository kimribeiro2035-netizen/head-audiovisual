import sys, subprocess, os, numpy as np
from PIL import Image
src, out, S = sys.argv[1], sys.argv[2], int(sys.argv[3])
os.makedirs(out, exist_ok=True); tmp = out + '/_raw'; os.makedirs(tmp, exist_ok=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-vf',f'scale={S}:{S}:flags=lanczos','-pix_fmt','rgb48le',f'{tmp}/%03d.png'],check=True)
for f in sorted(os.listdir(tmp)):
    a = np.array(Image.open(f'{tmp}/{f}'), float)
    if a.max() > 255: a = a / 257.0
    a = a[..., :3]; r, g, b = a[...,0], a[...,1], a[...,2]
    dom = b - np.maximum(r, g)
    al = 1 - np.clip((dom - 40) / 70, 0, 1)
    mag = (r > 140) & (b > 140) & (g < 110) & (r - g > 90)
    al[mag] = 0
    lim = np.maximum(r, g) + 6
    b2 = np.where(b > lim, lim + (b - lim) * 0.1, b)
    # despill magenta nas bordas
    img = np.dstack([r, g, b2, al * 255]).clip(0, 255).astype('uint8')
    Image.fromarray(img, 'RGBA').save(f'{out}/g_{f}')
    os.remove(f'{tmp}/{f}')
os.rmdir(tmp); print('ok', len(os.listdir(out)))
