"""Grava um plano do Motor de Retenção em MP4 (1080×1920).

uso:
  python3 gravar.py plano.json saida.mp4 [--de 0] [--ate 7.4] [--quadros 0.5,1.2] [--previa] [--sem-som]

- O vídeo de fundo do plano ("video") vira uma sequência de JPG que o motor lê quadro a quadro.
- Cada quadro é desenhado no Chrome sem janela (motor.html) e mandado direto para o ffmpeg.
- O som sai do som.py (efeitos sintetizados nos tempos do plano) e entra no fim.
"""
import argparse, base64, json, os, subprocess, sys, time, pathlib

AQUI = pathlib.Path(__file__).resolve().parent

def extrair_quadros(video, pasta, fps, dur):
    pasta.mkdir(parents=True, exist_ok=True)
    marca = pasta / ".pronto"
    if marca.exists() and marca.read_text() == f"{video}|{fps}|{dur}":
        return len(list(pasta.glob("f_*.jpg")))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-t", f"{dur + 0.5:.3f}",
                    "-vf", f"fps={fps},scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920",
                    "-q:v", "3", str(pasta / "f_%05d.jpg")], check=True)
    marca.write_text(f"{video}|{fps}|{dur}")
    return len(list(pasta.glob("f_*.jpg")))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("plano"); ap.add_argument("saida")
    ap.add_argument("--de", type=float, default=0); ap.add_argument("--ate", type=float, default=None)
    ap.add_argument("--quadros", default=None, help="só imagens paradas nestes tempos, ex.: 0.5,1.2")
    ap.add_argument("--previa", action="store_true", help="metade da resolução, sem borrão de movimento")
    ap.add_argument("--sem-som", action="store_true")
    ap.add_argument("--textos", default=None, help="json com os textos do molde ({chave}: texto)")
    a = ap.parse_args()
    plano_path = pathlib.Path(a.plano).resolve()
    plano = json.loads(plano_path.read_text())
    # textos do molde: "{chave}" vira o texto de plano["textos"] (ou de --textos)
    textos = dict(plano.get("textos", {}))
    if a.textos: textos.update(json.loads(pathlib.Path(a.textos).read_text()))
    if textos:
        def troca(o):
            if isinstance(o, str):
                for k, v in textos.items(): o = o.replace("{" + k + "}", v)
                return o
            if isinstance(o, list): return [troca(x) for x in o]
            if isinstance(o, dict): return {k: troca(v) for k, v in o.items()}
            return o
        plano = troca(plano)
    fps = plano.get("fps", 30); dur = plano["duracao"]
    base = plano_path.parent
    # vídeo de fundo -> quadros
    for f in plano.get("fundo", []):
        if f.get("tipo") == "video":
            v = (base / f["arquivo"]).resolve()
            pasta = base / ".quadros" / v.stem
            f["n"] = extrair_quadros(v, pasta, fps, dur)
            f["quadros"] = pasta.as_uri()
            if plano.get("pessoa_na_frente", True):  # recorte da pessoa (cartão e textos "atrás" ficam atrás dela)
                subprocess.run([sys.executable, str(AQUI / "recorte.py"), str(pasta)], check=True,
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                f["mascaras"] = True
    if a.previa:
        plano["borrao"] = {"amostras": 1}

    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME") or None, args=["--allow-file-access-from-files", "--disable-web-security", "--force-color-profile=srgb"])
        pg = b.new_page(viewport={"width": 540, "height": 960})
        pg.on("console", lambda m: print("[motor]", m.text) if m.type in ("error", "warning") else None)
        pg.on("pageerror", lambda e: print("[motor erro]", e))
        pg.goto((AQUI / "motor.html").as_uri())
        n_el = pg.evaluate("async (p) => await init(p)", plano)
        print(f"plano: {n_el} elementos, {dur:.2f} s a {fps} fps")
        for c in pg.evaluate("() => legibilidade()"):
            print(f"  legibilidade: '{c['texto']}' x '{c['contra']}': {c['cobria']}% da tinta coberta -> afastado {c['desloca_px']} px")

        if a.quadros:
            out = pathlib.Path(a.saida); out.mkdir(parents=True, exist_ok=True)
            for t in [float(x) for x in a.quadros.split(",")]:
                url = pg.evaluate("async (t) => await quadro(t, 0.95)", t)
                (out / f"q_{t:06.3f}.jpg").write_bytes(base64.b64decode(url.split(",", 1)[1]))
            print("quadros em", out); b.close(); return

        t0, t1 = a.de, (a.ate if a.ate is not None else dur)
        n0, n1 = int(round(t0 * fps)), int(round(t1 * fps))
        tmp_v = a.saida + ".video.mp4"
        escala = ["-vf", "scale=540:960"] if a.previa else []
        enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(fps), "-c:v", "mjpeg",
                                "-i", "-", *escala, "-c:v", "libx264", "-preset", "veryfast", "-crf", "17",
                                "-pix_fmt", "yuv420p", "-r", str(fps), tmp_v], stdin=subprocess.PIPE)
        ini = time.time()
        for i in range(n0, n1):
            url = pg.evaluate("async (t) => await quadro(t, 0.93)", i / fps)
            enc.stdin.write(base64.b64decode(url.split(",", 1)[1]))
            if (i - n0) % 30 == 0:
                print(f"  {i - n0}/{n1 - n0} quadros ({time.time() - ini:.0f} s)", flush=True)
        enc.stdin.close(); enc.wait(); b.close()

    if a.sem_som:
        os.replace(tmp_v, a.saida); print("pronto:", a.saida); return
    wav = a.saida + ".som.wav"
    plano_tmp = pathlib.Path(a.saida + ".plano.json"); plano_tmp.write_text(json.dumps(plano, ensure_ascii=False))
    subprocess.run([sys.executable, str(AQUI / "som.py"), str(plano_tmp), wav, "--de", str(t0), "--ate", str(t1)], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp_v, "-i", wav, "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", a.saida], check=True)
    os.remove(tmp_v); os.remove(wav); plano_tmp.unlink()
    print("pronto:", a.saida)

if __name__ == "__main__":
    main()
