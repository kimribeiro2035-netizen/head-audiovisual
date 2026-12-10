#!/usr/bin/env python3
"""VMF · motor Liquid Glass — gravador.

Abre o motor num Chrome sem janela, pede cada quadro no seu tempo exato (quadro / fps) e monta o MP4 com som.
O mesmo plano dá sempre o mesmo filme.

  python3 gravar.py planos/vmf-demo.json                      # filme completo, todos os formatos do plano
  python3 gravar.py planos/vmf-demo.json --quadros 1,3.6,6.2  # só imagens paradas nesses segundos (conferir antes)
  python3 gravar.py planos/vmf-demo.json --ate 4              # prévia até o segundo 4
  python3 gravar.py planos/vmf-demo.json --formato 1920x1080  # outro formato, mesmos números
  python3 gravar.py planos/vmf-demo.json --previa             # abre a prévia ao vivo no navegador

Opções: --saida pasta, --qualidade alta|media|rapida, --processos N, --gpu auto|sim|nao, --ss 1.5 (superamostragem),
        --borrao N (borrão de movimento, N subquadros), --sem-som, --folha (folha de contato no fim).
Precisa de: Python 3.9+, playwright (pip install playwright), Google Chrome ou Chromium, ffmpeg, numpy.
"""
import argparse
import base64
import http.server
import json
import multiprocessing as mp
import os
import subprocess
import sys
import tempfile
import threading
import time
import urllib.parse

AQUI = os.path.dirname(os.path.abspath(__file__))
QUALIDADES = {
    # q = amostras do vidro 2D; aa e amostras valem só para o corpo 3D (16 amostras de cor: com 8 a franja sai granulada)
    "alta": {"q": 3, "aa": 2, "amostras": 16, "rebotes": 4},      # placa de vídeo
    "media": {"q": 2, "aa": 2, "amostras": 16, "rebotes": 4},     # sem placa de vídeo (nuvem)
    "rapida": {"q": 1, "aa": 1, "amostras": 6, "rebotes": 3},     # só para conferir tempo e posição
}
CODIFICAR = ["-vf", "scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p",
             "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-maxrate", "20M", "-bufsize", "40M", "-colorspace", "bt709", "-color_primaries", "bt709",
             "-color_trc", "bt709", "-color_range", "tv", "-movflags", "+faststart"]


# ---------------------------------------------------------------- servidor local
def servidor(raiz_plano):
    """Serve a pasta do motor em / e a pasta do plano em /_p/. Responde a pedidos de trecho (vídeo de fundo)."""
    class Pedido(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

        def translate_path(self, path):
            p = urllib.parse.unquote(urllib.parse.urlsplit(path).path)
            raiz, rel = (raiz_plano, p[4:]) if p.startswith("/_p/") else (AQUI, p.lstrip("/"))
            cheio = os.path.normpath(os.path.join(raiz, rel))
            return cheio if cheio == raiz or cheio.startswith(raiz + os.sep) else os.path.join(raiz, "__fora__")

        def end_headers(self):
            self.send_header("Cache-Control", "no-store")
            self.send_header("Accept-Ranges", "bytes")
            super().end_headers()

        def do_GET(self):
            faixa = self.headers.get("Range")
            caminho = self.translate_path(self.path)
            if not faixa or not os.path.isfile(caminho) or not faixa.startswith("bytes="):
                return super().do_GET()
            tam = os.path.getsize(caminho)
            a, _, b = faixa[6:].partition("-")
            ini = int(a) if a else max(0, tam - int(b or 0))
            fim = min(int(b), tam - 1) if a and b else tam - 1
            if ini > fim or ini >= tam:
                self.send_error(416)
                return
            self.send_response(206)
            self.send_header("Content-Type", self.guess_type(caminho))
            self.send_header("Content-Range", f"bytes {ini}-{fim}/{tam}")
            self.send_header("Content-Length", str(fim - ini + 1))
            self.end_headers()
            with open(caminho, "rb") as f:
                f.seek(ini)
                self.wfile.write(f.read(fim - ini + 1))

    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Pedido)
    srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


# ---------------------------------------------------------------- navegador
def tem_placa():
    if sys.platform in ("darwin", "win32"):
        return True
    return os.path.exists("/dev/dri") or os.path.exists("/proc/driver/nvidia")


def abrir_navegador(p, gpu):
    args = ["--force-color-profile=srgb", "--mute-audio", "--ignore-gpu-blocklist",
            "--disable-background-timer-throttling", "--disable-renderer-backgrounding"]
    if gpu:
        args += ["--enable-gpu"] + (["--use-angle=metal"] if sys.platform == "darwin" else [])
    else:
        args += ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
    tentativas = []
    if os.environ.get("CHROME"):
        tentativas.append({"executable_path": os.environ["CHROME"]})
    tentativas += [{"channel": "chrome"}, {}]
    for exe in ("/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
                "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"):
        if os.path.exists(exe):
            tentativas.append({"executable_path": exe})
    erro = None
    for kw in tentativas:
        try:
            return p.chromium.launch(headless=True, args=args, **kw)
        except Exception as e:      # tenta o próximo navegador
            erro = e
    sys.exit(f"Não achei um Chrome para abrir. Instale o Google Chrome ou rode: playwright install chromium\n{erro}")


def abrir_pagina(p, cfg):
    nav = abrir_navegador(p, cfg["gpu"])
    pg = nav.new_page(viewport={"width": cfg["w"], "height": cfg["h"]}, device_scale_factor=1)
    pg.set_default_timeout(0)
    erros = []
    pg.on("pageerror", lambda e: erros.append(str(e)))
    pg.goto(cfg["url"], wait_until="domcontentloaded")
    pg.wait_for_function("window.ready === true || !!window.__error", timeout=240000)
    falha = pg.evaluate("window.__error || null")
    if falha or erros:
        nav.close()
        raise RuntimeError(falha or erros[0])
    return nav, pg


def gravar_trecho(cfg, i0, i1, destino, fila):
    """Um processo: grava os quadros i0..i1-1 num MP4 próprio."""
    from playwright.sync_api import sync_playwright
    try:
        with sync_playwright() as p:
            nav, pg = abrir_pagina(p, cfg)
            parte = destino[:-4] + ".part.mp4"
            ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(cfg["fps"]), "-i", "-",
                                   *CODIFICAR, parte], stdin=subprocess.PIPE)
            for i in range(i0, i1):
                url = pg.evaluate("([t, q]) => window.motor.quadro(t, q)", [i / cfg["fps"], cfg["jpeg"]])
                ff.stdin.write(base64.b64decode(url.split(",", 1)[1]))
                fila.put(1)
            ff.stdin.close()
            ok = ff.wait() == 0
            nav.close()
            if not ok:
                raise RuntimeError("o ffmpeg falhou ao codificar o trecho")
            os.replace(parte, destino)       # só ganha o nome final se terminou inteiro
    except Exception as e:
        fila.put(("erro", str(e)))
        raise


# ---------------------------------------------------------------- principal
def main():
    ap = argparse.ArgumentParser(description="Grava um plano do motor Liquid Glass em MP4.")
    ap.add_argument("plano")
    ap.add_argument("--saida", default=os.path.join(AQUI, "filmes"))
    ap.add_argument("--formato", help="LARGURAxALTURA; sem isso, grava todos os formatos do plano")
    ap.add_argument("--quadros", help="segundos separados por vírgula: grava só imagens paradas")
    ap.add_argument("--de", type=float, default=0.0)
    ap.add_argument("--ate", type=float)
    ap.add_argument("--qualidade", choices=list(QUALIDADES))
    ap.add_argument("--processos", type=int)
    ap.add_argument("--gpu", choices=["auto", "sim", "nao"], default="auto")
    ap.add_argument("--ss", type=float, default=1.0)
    ap.add_argument("--borrao", type=int)
    ap.add_argument("--sem-som", action="store_true")
    ap.add_argument("--folha", action="store_true")
    ap.add_argument("--previa", action="store_true")
    a = ap.parse_args()

    caminho = os.path.abspath(a.plano)
    plano = json.load(open(caminho, encoding="utf-8"))
    pasta = os.path.dirname(caminho)
    nome = plano.get("nome") or os.path.splitext(os.path.basename(caminho))[0]
    fps, dur = plano.get("fps", 30), plano.get("duracao", 8)
    gpu = tem_placa() if a.gpu == "auto" else a.gpu == "sim"
    qual = QUALIDADES[a.qualidade or ("alta" if gpu else "media")]
    os.makedirs(a.saida, exist_ok=True)
    srv = servidor(pasta)
    base = f"http://127.0.0.1:{srv.server_address[1]}/motor.html?plano=/_p/{urllib.parse.quote(os.path.basename(caminho))}"

    if a.previa:
        print(f"Prévia ao vivo: {base}\nCtrl+C para fechar.")
        try:
            import webbrowser
            webbrowser.open(base)
            while True:
                time.sleep(3600)
        except KeyboardInterrupt:
            return

    formatos = [tuple(int(x) for x in a.formato.lower().split("x"))] if a.formato else [tuple(f) for f in plano.get("formatos", [[1080, 1920]])]
    for w, h in formatos:
        extra = "".join(f"&{k}={v}" for k, v in qual.items()) + f"&ss={a.ss}" + (f"&borrao={a.borrao}" if a.borrao else "")
        cfg = {"url": f"{base}&w={w}&h={h}&render=1{extra}", "w": w, "h": h, "fps": fps, "gpu": gpu, "jpeg": 0.95}

        if a.quadros:
            from playwright.sync_api import sync_playwright
            with sync_playwright() as p:
                nav, pg = abrir_pagina(p, cfg)
                info = pg.evaluate("window.motor.info")
                print(f"{nome} · {w}×{h} · placa: {info['placa'] or '?'}")
                for av in pg.evaluate("window.motor.avisos"):
                    print("  aviso:", av)
                for t in [float(x) for x in a.quadros.split(",")]:
                    t0 = time.time()
                    url = pg.evaluate("([t, q]) => window.motor.quadro(t, q)", [t, 0.95])
                    arq = os.path.join(a.saida, f"{nome}-{w}x{h}-t{t:g}.jpg")
                    open(arq, "wb").write(base64.b64decode(url.split(",", 1)[1]))
                    print(f"  {arq}  ({time.time() - t0:.1f} s)")
                nav.close()
            continue

        i0, i1 = round(a.de * fps), round((a.ate if a.ate is not None else dur) * fps)
        total = i1 - i0
        n = max(1, min(a.processos or (1 if gpu else (os.cpu_count() or 2)), total))
        tmp = tempfile.mkdtemp(prefix="vmf-vidro-")
        cortes = [i0 + round(total * k / n) for k in range(n + 1)]
        partes = [os.path.join(tmp, f"trecho{k:02d}.mp4") for k in range(n)]
        fila = mp.get_context("spawn").Queue()
        procs = [mp.get_context("spawn").Process(target=gravar_trecho, args=(cfg, cortes[k], cortes[k + 1], partes[k], fila)) for k in range(n)]
        print(f"{nome} · {w}×{h} · {total} quadros a {fps} fps · {n} processo(s) · {'placa de vídeo' if gpu else 'sem placa (lento)'} · qualidade {a.qualidade or ('alta' if gpu else 'media')}")
        t0 = time.time()
        for pr in procs:
            pr.start()
        feitos, falha = 0, None
        while feitos < total and falha is None:
            try:
                x = fila.get(timeout=5)
            except Exception:
                if not any(pr.is_alive() for pr in procs) and fila.empty():
                    break
                continue
            if isinstance(x, tuple):
                falha = x[1]
            else:
                feitos += 1
                if feitos % 10 == 0 or feitos == total:
                    dec = time.time() - t0
                    falta = dec / feitos * (total - feitos)
                    print(f"\r  {feitos}/{total} · {dec / feitos:.2f} s por quadro · faltam {falta / 60:.1f} min   ", end="", flush=True)
        for pr in procs:
            if falha:
                pr.terminate()
            pr.join()
        print()
        if falha or any(pr.exitcode != 0 for pr in procs) or not all(os.path.exists(x) for x in partes):
            sys.exit(f"A gravação parou: {falha or 'um processo terminou com erro'}")

        mudo = os.path.join(tmp, "video.mp4")
        if n == 1:
            os.replace(partes[0], mudo)
        else:
            lista = os.path.join(tmp, "lista.txt")
            open(lista, "w").write("".join(f"file '{x}'\n" for x in partes))
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lista, "-c", "copy", "-movflags", "+faststart", mudo], check=True)

        sufixo = "" if (a.de == 0 and a.ate is None) else f"-{a.de:g}a{(a.ate if a.ate is not None else dur):g}s"
        final = os.path.join(a.saida, f"{nome}-{w}x{h}{sufixo}.mp4")
        parte = final[:-4] + ".part.mp4"
        wav = None
        if not a.sem_som and plano.get("som"):
            sys.path.insert(0, AQUI)
            import som
            wav = som.montar(plano, dur, pasta, os.path.join(tmp, "som.wav"))
        if wav:
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mudo, "-ss", f"{a.de}", "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                            "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", parte], check=True)
        else:
            os.replace(mudo, parte)
        os.replace(parte, final)
        print(f"  pronto em {(time.time() - t0) / 60:.1f} min → {final}")
        if a.folha:
            folha = final[:-4] + "-folha.jpg"
            seg = (i1 - i0) / fps
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", final, "-vf", f"fps={12 / seg:.5f},scale=-2:480,tile=6x2", "-frames:v", "1", "-q:v", "3", folha], check=True)
            print(f"  folha de contato → {folha}")


if __name__ == "__main__":
    main()
