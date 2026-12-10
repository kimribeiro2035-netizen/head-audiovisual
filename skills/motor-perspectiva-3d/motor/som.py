"""Som do Motor Perspectiva 3D: cada elemento que entra no cenário ganha o seu som, no tempo do plano.

uso: python3 som.py plano.json saida.wav [--de 0] [--ate 9.6] [--base pasta_do_plano]

  notificacao   -> blip de vidro + sopro curto
  empilhado     -> pop grave por palavra
  arco          -> sopro que acompanha a palavra enrolando
  plano         -> teclado (uma tecla por letra) quando "digitar"
  cartao        -> sopro + blip de vidro
  painel        -> sopro longo
  corte de cena -> sopro
A voz vem do próprio vídeo de cada cena (ou de "som": {"voz": "arquivo"}); efeitos ficam por baixo da voz
e o total sai em -14 LUFS. Plano: "som": {"efeitos": 1.0, "sem": ["plano"], "voz": null}
"""
import argparse, json, pathlib, random, subprocess, sys, tempfile, os

AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
from sfx.synth import whoosh, pop, blip, SR  # noqa: E402
from sfx.mix import Mix  # noqa: E402

def tem_audio(arq):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", str(arq)],
                       capture_output=True, text=True)
    return bool(r.stdout.strip())

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("plano"); ap.add_argument("saida")
    ap.add_argument("--de", type=float, default=0); ap.add_argument("--ate", type=float, default=None)
    ap.add_argument("--base", default=".")
    a = ap.parse_args()
    P = json.loads(pathlib.Path(a.plano).read_text()); S = P.get("som", {}) or {}
    t0 = a.de; t1 = a.ate if a.ate is not None else P["duracao"]; dur = t1 - t0
    base = pathlib.Path(a.base)
    g = S.get("efeitos", 1.0); sem = set(S.get("sem", []))
    random.seed(5)
    mix = Mix(dur + 0.5)
    def put(t, smp, gain, pan=0.0):
        if t0 - 1 <= t < t1: mix.put(max(0, t - t0), smp, gain * g, pan)
    X = lambda el: max(-0.8, min(0.8, ((el.get("x", 0.5)) - 0.5) * 1.6))
    for el in P.get("elementos", []):
        tp = el.get("tipo")
        if tp in sem: continue
        ent = el.get("entrada") or {}; te = ent.get("t", el["de"]); d = ent.get("dur", 0.4)
        if tp == "notificacao":
            put(te - 0.05, whoosh(0.3, 900, 3200, 0.5), 0.10, X(el)); put(te + d * 0.6, blip(1650, 0.25, 0.07), 0.10, X(el))
        elif tp == "empilhado":
            for i, _ in enumerate(el.get("linhas", [])):
                put(te + i * ent.get("passo", 0.09), pop(420 - i * 30, 140, 0.16), 0.30, X(el))
        elif tp == "arco":
            put(te - 0.05, whoosh(max(0.35, d + 0.15), 500, 4200, 0.55), 0.26, X(el))
        elif tp == "plano" and ent.get("tipo", "digitar") == "digitar":
            txt = el.get("texto") or " ".join(l["texto"] for l in el.get("linhas", []))
            n = len(txt.replace("\n", ""))
            fim = te + (n / ent["cps"] if ent.get("cps") else ent.get("dur", 0.9))
            if t0 <= te < t1:
                mix.typing(te - t0, fim - t0, n, gain=(0.10 * g, 0.16 * g))
        elif tp == "cartao":
            put(te - 0.08, whoosh(0.45, 400, 2600, 0.6), 0.24, X(el)); put(te + d * 0.8, blip(1250, 0.3, 0.09), 0.09, X(el))
        elif tp == "painel":
            put(te - 0.1, whoosh(0.7, 300, 1800, 0.5), 0.18)
    for C in P.get("cenas", [])[1:]:
        put(C["de"] - 0.18, whoosh(0.4, 600, 3500, 0.65), 0.18)
    tmp = tempfile.mkdtemp()
    fx = os.path.join(tmp, "fx.wav"); mix.master(target_lufs=-20.0); mix.write(fx)
    # voz: trechos de áudio das cenas (ou arquivo único)
    voz = None
    if S.get("voz"):
        voz = os.path.join(tmp, "voz.wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t0), "-t", str(dur), "-i", str(base / S["voz"]), "-ac", "2", "-ar", str(SR), voz], check=True)
    else:
        partes = []
        for k, C in enumerate(P.get("cenas", [])):
            a0, a1 = max(t0, C["de"]), min(t1, C["ate"])
            if a1 <= a0: continue
            arq = base / C["arquivo"]; out = os.path.join(tmp, f"v{k}.wav")
            ss = C.get("inicio", 0) + (a0 - C["de"])
            if tem_audio(arq):
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{ss:.3f}", "-t", f"{a1 - a0:.3f}", "-i", str(arq), "-ac", "2", "-ar", str(SR), out], check=True)
            else:
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=stereo", "-t", f"{a1 - a0:.3f}", out], check=True)
            partes.append(out)
        if partes and any(tem_audio(base / C["arquivo"]) for C in P.get("cenas", [])):
            lst = os.path.join(tmp, "l.txt"); pathlib.Path(lst).write_text("".join(f"file '{p}'\n" for p in partes))
            voz = os.path.join(tmp, "voz.wav")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", voz], check=True)
    if voz:
        filtro = "[0:a]volume=1.0[v];[1:a]volume=0.8[f];[v][f]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", voz, "-i", fx, "-filter_complex", filtro, "-map", "[a]", "-t", f"{dur:.3f}",
                        "-ar", str(SR), a.saida], check=True)
    else:  # só efeitos: sobe para -14
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", fx, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-t", f"{dur:.3f}", "-ar", str(SR), a.saida], check=True)
    print("som:", a.saida)

if __name__ == "__main__":
    main()
