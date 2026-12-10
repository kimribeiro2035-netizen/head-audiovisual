#!/usr/bin/env python3
"""Gera álbum HTML autônomo: index.html + originais/ (sem compressão) + previas/ (leves, só p/ tela).
Uso: python3 gera_album.py <pasta_fotos> <pasta_saida> "<titulo>" "<subtitulo>"
"""
import sys, os, shutil, html, zipfile
from PIL import Image, ImageOps
src, out, titulo, sub = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
exts = ('.jpg','.jpeg','.png','.webp','.tif','.tiff','.heic')
fotos = sorted(f for f in os.listdir(src) if f.lower().endswith(exts))
os.makedirs(f"{out}/originais", exist_ok=True); os.makedirs(f"{out}/previas", exist_ok=True)
cards = []
for i, f in enumerate(fotos, 1):
    shutil.copy2(os.path.join(src, f), f"{out}/originais/{f}")   # cópia byte a byte
    im = ImageOps.exif_transpose(Image.open(os.path.join(src, f))); w, h = im.size
    pv = f"previas/{os.path.splitext(f)[0]}.jpg"
    im.convert('RGB').thumbnail((1400, 1400)) if False else None
    p = im.convert('RGB'); p.thumbnail((1400, 1400)); p.save(f"{out}/{pv}", quality=85)
    mb = os.path.getsize(os.path.join(src, f)) / 1e6
    fe = html.escape(f)
    cards.append(f'''<figure><a href="originais/{fe}" target="_blank"><img src="{pv}" loading="lazy" alt="Foto {i}"></a>
<figcaption><span>Foto {i:02d} · {w}×{h} · {mb:.1f} MB</span>
<a class="btn" href="originais/{fe}" download="{fe}">⬇ Baixar original</a></figcaption></figure>''')
zipname = "todas-as-fotos.zip"
with zipfile.ZipFile(f"{out}/{zipname}", 'w', zipfile.ZIP_STORED) as z:
    for f in fotos: z.write(f"{out}/originais/{f}", f)
page = f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(titulo)}</title><style>
*{{box-sizing:border-box}}body{{margin:0;background:#0e0f12;color:#f2f2f2;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif}}
header{{padding:48px 24px 24px;text-align:center}}h1{{margin:0;font-size:clamp(26px,4vw,40px);font-weight:700}}
p.sub{{color:#a9adb7;margin:8px 0 20px}}.all{{display:inline-block;background:#f2f2f2;color:#0e0f12;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:600}}
main{{columns:3 320px;column-gap:16px;padding:16px 24px 64px;max-width:1500px;margin:auto}}
figure{{break-inside:avoid;margin:0 0 16px;background:#17191e;border-radius:14px;overflow:hidden}}figure img{{width:100%;display:block}}
figcaption{{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;font-size:13px;color:#a9adb7}}
.btn{{background:#2a2d35;color:#fff;text-decoration:none;padding:8px 12px;border-radius:999px;font-weight:600;white-space:nowrap}}.btn:hover{{background:#3a3e48}}
footer{{text-align:center;color:#666b75;font-size:12px;padding-bottom:32px}}</style></head><body>
<header><h1>{html.escape(titulo)}</h1><p class="sub">{html.escape(sub)} · {len(fotos)} fotos em qualidade máxima</p>
<a class="all" href="{zipname}" download>⬇ Baixar todas (.zip)</a></header>
<main>{"".join(cards)}</main><footer>Cada botão baixa o arquivo original, sem compressão.</footer></body></html>'''
open(f"{out}/index.html", "w").write(page)
print(len(fotos), "fotos")
