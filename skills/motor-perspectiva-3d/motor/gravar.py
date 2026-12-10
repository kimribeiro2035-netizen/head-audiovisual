"""Grava um plano do Motor Perspectiva 3D em MP4 (1080×1920, 30 qps).

uso:
  python3 gravar.py plano.json saida.mp4 [--quadros 1.2,3.4] [--de 0] [--ate 9] [--sem-som] [--previa]
  python3 gravar.py plano.json saida.mp4 --transcricao palavras.json   (legenda a partir do transcrever.py)

Para cada cena: o trecho do vídeo vira quadros, a pessoa é recortada (recorte.py) e a câmera é rastreada
(rastreio.py, inclusive as regiões pedidas pelos elementos "painel" ou com "rastreio": [x0,y0,x1,y1]).
Depois cada quadro é desenhado no Chrome sem janela (motor3d.html, three.js) e vai direto para o ffmpeg.
"""
import argparse, base64, json, os, subprocess, sys, time, pathlib, hashlib

AQUI = pathlib.Path(__file__).resolve().parent

def extrair(video, pasta, inicio, dur, fps, recorte):
    pasta.mkdir(parents=True, exist_ok=True)
    marca = pasta / ".pronto"; chave = f"{video}|{inicio}|{dur}|{fps}|{recorte}"
    if marca.exists() and marca.read_text() == chave:
        return len(list(pasta.glob("f_*.jpg")))
    for f in pasta.glob("*"):
        if f.is_file(): f.unlink()
    vf = f"fps={fps},scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920"
    if recorte:  # recorte manual do quadro original: [x0,y0,x1,y1] em fração
        x0, y0, x1, y1 = recorte
        vf = f"crop=iw*{x1 - x0}:ih*{y1 - y0}:iw*{x0}:ih*{y0}," + vf
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{inicio:.3f}", "-i", str(video), "-t", f"{dur + 0.2:.3f}",
                    "-vf", vf, "-q:v", "3", str(pasta / "f_%05d.jpg")], check=True)
    marca.write_text(chave)
    return len(list(pasta.glob("f_*.jpg")))

def legenda_de_transcricao(arq, L):
    d = json.loads(pathlib.Path(arq).read_text())
    ps = d.get("palavras", d)
    palavras, i = [], 0
    junta = L.get("juntar", 1)  # 1 = uma palavra por vez; 2 junta palavras curtas
    while i < len(ps):
        p = ps[i]; txt = p["p"]; de = p["de"]; ate = p["ate"]
        if junta > 1 and i + 1 < len(ps) and len(txt) <= 4 and ps[i + 1]["de"] - ate < 0.25:
            txt += " " + ps[i + 1]["p"]; ate = ps[i + 1]["ate"]; i += 1
        palavras.append({"p": txt, "de": de, "ate": ate}); i += 1
    for a, b in zip(palavras, palavras[1:]):
        a["ate"] = max(a["ate"], min(b["de"], a["de"] + 0.6))  # sem buraco curto entre palavras
    return palavras

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("plano"); ap.add_argument("saida")
    ap.add_argument("--de", type=float, default=0); ap.add_argument("--ate", type=float, default=None)
    ap.add_argument("--quadros", default=None); ap.add_argument("--sem-som", action="store_true")
    ap.add_argument("--previa", action="store_true", help="sai em 540×960 (o desenho é o mesmo)")
    ap.add_argument("--transcricao", default=None)
    a = ap.parse_args()
    plano_path = pathlib.Path(a.plano).resolve(); base = plano_path.parent
    P = json.loads(plano_path.read_text())
    fps = P.setdefault("fps", 30); dur = P["duracao"]
    if a.transcricao:
        P.setdefault("legenda", {})["palavras"] = legenda_de_transcricao(a.transcricao, P["legenda"])
    # caminhos das imagens dos elementos
    for el in P.get("elementos", []):
        if el.get("imagem") and not el["imagem"].startswith(("file:", "http", "data:")):
            el["imagem"] = (base / el["imagem"]).resolve().as_uri()
    # cenas: quadros, recorte da pessoa e rastreio
    for ci, C in enumerate(P["cenas"]):
        v = (base / C["arquivo"]).resolve()
        h = hashlib.md5(f"{v}|{C.get('inicio', 0)}|{C.get('recorte')}".encode()).hexdigest()[:8]
        pasta = base / ".quadros" / f"{v.stem}_{h}"
        C["n"] = extrair(v, pasta, C.get("inicio", 0), C["ate"] - C["de"], fps, C.get("recorte"))
        C["quadros"] = pasta.as_uri()
        if C.get("pessoa", True):
            subprocess.run([sys.executable, str(AQUI / "recorte.py"), str(pasta)], check=True,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            C["mascaras"] = True
        regs = set()
        for el in P.get("elementos", []):
            if not (C["de"] - 1e-6 <= el["de"] < C["ate"]): continue
            if el.get("tipo") == "painel":
                xs = [c[0] for c in el["cantos"]]; ys = [c[1] for c in el["cantos"]]
                el["rastreio"] = el.get("rastreio") or [round(min(xs), 3), round(min(ys), 3), round(max(xs), 3), round(max(ys), 3)]
            if isinstance(el.get("rastreio"), list): regs.add(",".join(str(x) for x in el["rastreio"]))
        if C.get("rastreio", True):
            rj = pasta / "rastreio.json"
            chave = pasta / ".rastreio"; ck = "|".join(sorted(regs))
            if not (rj.exists() and chave.exists() and chave.read_text() == ck):
                cmd = [sys.executable, str(AQUI / "rastreio.py"), str(pasta), str(rj)]
                for r in sorted(regs): cmd += ["--regiao", r]
                subprocess.run(cmd, check=True); chave.write_text(ck)
            C["rastreio"] = json.loads(rj.read_text())
        print(f"cena {ci + 1}: {C['n']} quadros de {v.name}" + (f", {len(regs)} região(ões) rastreada(s)" if regs else ""))

    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--allow-file-access-from-files", "--disable-web-security", "--force-color-profile=srgb",
                                    "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
        pg = b.new_page(viewport={"width": 540, "height": 960})
        pg.on("console", lambda m: print("[motor]", m.text) if m.type in ("error", "warning") else None)
        pg.on("pageerror", lambda e: print("[motor erro]", e))
        pg.goto((AQUI / "motor3d.html").as_uri())
        pg.wait_for_function("window.motorPronto === true")
        n = pg.evaluate("async (p) => await init(p)", P)
        print(f"plano: {n} elementos, {dur:.2f} s a {fps} qps")
        for r in pg.evaluate("async (l) => await analisar(l)", P.get("legibilidade", {}).get("cobertura_max", 0.3)):
            m = " | ".join(f"{x['t']}s: tela {int(x['tela']*100)}% pessoa {int(x['pessoa']*100)}% rosto {int(x['rosto']*100)}%" for x in r["medidas"])
            print(f"  composição {r['tipo']} '{r['texto']}' ({'atrás' if r['atras'] else 'frente'}): {m}")
            if r.get("ajuste"): print(f"    -> ajuste: {r['ajuste']}")
            if r.get("aviso"): print(f"    !! {r['aviso']}")
        if a.quadros:
            out = pathlib.Path(a.saida); out.mkdir(parents=True, exist_ok=True)
            for t in [float(x) for x in a.quadros.split(",")]:
                url = pg.evaluate("async (t) => await quadro(t, 0.93)", t)
                (out / f"q_{t:06.3f}.jpg").write_bytes(base64.b64decode(url.split(",", 1)[1]))
            print("quadros em", out); b.close(); return
        t0, t1 = a.de, a.ate if a.ate is not None else dur
        n0, n1 = int(round(t0 * fps)), int(round(t1 * fps))
        tmp_v = a.saida + ".video.mp4"
        esc = ["-vf", "scale=540:960"] if a.previa else []
        enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(fps), "-c:v", "mjpeg",
                                "-i", "-", *esc, "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p",
                                "-r", str(fps), tmp_v], stdin=subprocess.PIPE)
        ini = time.time()
        for i in range(n0, n1):
            url = pg.evaluate("async (t) => await quadro(t, 0.92)", i / fps)
            enc.stdin.write(base64.b64decode(url.split(",", 1)[1]))
            if (i - n0) % 30 == 0: print(f"  {i - n0}/{n1 - n0} quadros ({time.time() - ini:.0f} s)", flush=True)
        enc.stdin.close(); enc.wait(); b.close()
    if a.sem_som:
        os.replace(tmp_v, a.saida); print("pronto:", a.saida); return
    tmp_p = pathlib.Path(a.saida + ".plano.json"); tmp_p.write_text(json.dumps(P, ensure_ascii=False))
    wav = a.saida + ".som.wav"
    subprocess.run([sys.executable, str(AQUI / "som.py"), str(tmp_p), wav, "--de", str(t0), "--ate", str(t1),
                    "--base", str(base)], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp_v, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", a.saida], check=True)
    os.remove(tmp_v); os.remove(wav); tmp_p.unlink()
    print("pronto:", a.saida)

if __name__ == "__main__":
    main()
