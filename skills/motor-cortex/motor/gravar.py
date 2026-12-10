"""Grava um plano do Motor Córtex em MP4 (1920×1080 ou 1080×1920 com "formato": "9:16").

uso:
  python3 gravar.py plano.json saida.mp4 [--quadros 1.2,5.0] [--de 0] [--ate 20] [--sem-som] [--previa]

Cada quadro é desenhado no Chrome sem janela (motor.html, three.js), com borrão de movimento por
acumulação de subquadros ("borrao": {"amostras": 4, "obturador": 0.5}), e vai direto para o ffmpeg.
O som sai do som.py (efeitos no tempo de cada bloco + cama) em -14 LUFS.
"""
import argparse, base64, json, os, subprocess, sys, time, pathlib

AQUI = pathlib.Path(__file__).resolve().parent

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("plano"); ap.add_argument("saida")
    ap.add_argument("--de", type=float, default=0); ap.add_argument("--ate", type=float, default=None)
    ap.add_argument("--quadros", default=None); ap.add_argument("--sem-som", action="store_true")
    ap.add_argument("--previa", action="store_true", help="sem borrão e em meia resolução")
    ap.add_argument("--textos", default=None, help="json {chave: texto} para trocar {chave} no plano")
    a = ap.parse_args()
    pp = pathlib.Path(a.plano).resolve(); base = pp.parent
    P = json.loads(pp.read_text())
    textos = dict(P.get("textos", {}))
    if a.textos: textos.update(json.loads(pathlib.Path(a.textos).read_text()))
    if textos:
        def troca(o):
            if isinstance(o, str):
                for k, v in textos.items(): o = o.replace("{" + k + "}", v)
                return o
            if isinstance(o, list): return [troca(x) for x in o]
            if isinstance(o, dict): return {k: troca(v) for k, v in o.items()}
            return o
        P = troca(P)
    for el in P["elementos"]:
        for k in ("imagem", "objetoImagem"):
            if el.get(k) and not el[k].startswith(("file:", "http", "data:")): el[k] = (base / el[k]).resolve().as_uri()
        for it in el.get("itens", []):
            for k in ("imagem", "objetoImagem"):
                if it.get(k) and not it[k].startswith(("file:", "http", "data:")): it[k] = (base / it[k]).resolve().as_uri()
    if a.previa: P["borrao"] = {"amostras": 1}
    fps = P.setdefault("fps", 30); dur = P["duracao"]
    vert = P.get("formato") == "9:16"
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--allow-file-access-from-files", "--disable-web-security", "--force-color-profile=srgb",
                                    "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
        pg = b.new_page(viewport={"width": 540 if vert else 960, "height": 960 if vert else 540})
        pg.on("console", lambda m: print("[motor]", m.text) if m.type in ("error", "warning") and "GPU stall" not in m.text else None)
        pg.on("pageerror", lambda e: print("[motor erro]", e))
        pg.goto((AQUI / "motor.html").as_uri()); pg.wait_for_function("window.motorPronto === true")
        n = pg.evaluate("async (p) => await init(p)", P)
        print(f"plano: {n} elementos, {dur:.2f} s a {fps} qps, {'9:16' if vert else '16:9'}")
        if a.quadros:
            out = pathlib.Path(a.saida); out.mkdir(parents=True, exist_ok=True)
            for t in [float(x) for x in a.quadros.split(",")]:
                url = pg.evaluate("async (t) => await quadro(t, 0.93)", t)
                (out / f"q_{t:06.3f}.jpg").write_bytes(base64.b64decode(url.split(",", 1)[1]))
            print("quadros em", out); b.close(); return
        t0, t1 = a.de, a.ate if a.ate is not None else dur
        n0, n1 = int(round(t0 * fps)), int(round(t1 * fps))
        tmp_v = a.saida + ".video.mp4"
        esc = ["-vf", "scale=iw/2:ih/2"] if a.previa else []
        enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(fps), "-c:v", "mjpeg", "-i", "-", *esc,
                                "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p", "-r", str(fps), tmp_v], stdin=subprocess.PIPE)
        ini = time.time()
        for i in range(n0, n1):
            url = pg.evaluate("async (t) => await quadro(t, 0.92)", i / fps)
            enc.stdin.write(base64.b64decode(url.split(",", 1)[1]))
            if (i - n0) % 60 == 0: print(f"  {i - n0}/{n1 - n0} quadros ({time.time() - ini:.0f} s)", flush=True)
        enc.stdin.close(); enc.wait(); b.close()
    if a.sem_som:
        os.replace(tmp_v, a.saida); print("pronto:", a.saida); return
    tp = pathlib.Path(a.saida + ".plano.json"); tp.write_text(json.dumps(P, ensure_ascii=False))
    wav = a.saida + ".som.wav"
    subprocess.run([sys.executable, str(AQUI / "som.py"), str(tp), wav, "--de", str(t0), "--ate", str(t1)], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp_v, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac",
                    "-b:a", "192k", "-shortest", "-movflags", "+faststart", a.saida], check=True)
    os.remove(tmp_v); os.remove(wav); tp.unlink()
    print("pronto:", a.saida)

if __name__ == "__main__":
    main()
