"""Som do Motor Córtex: efeito no tempo de cada bloco + cama musical leve, total em -14 LUFS.

uso: python3 som.py plano.json saida.wav [--de 0] [--ate 26]

  baralho  -> sopro por cartão + sopro grande na explosão
  raios    -> subida antes + impacto no estouro
  peca     -> pop grave + brilho de vidro
  texto    -> sopro curto (blur/sobe), teclas (digitar), estalos (letras), "esticar" sobe de tom
  objeto   -> pop; chuva -> tilintar de moedas
  leque    -> sopro por card
  toro     -> sopro grave
  toggle   -> clique + blip; botao -> blip; cursor -> clique em cada clique
  corte    -> sopro
Plano: "som": {"cama": 0.05, "tom": "D", "sem": ["texto"], "musica": "trilha.mp3", "volume_musica_db": -18}
"""
import argparse, json, pathlib, random, sys, subprocess, tempfile, os

AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
from sfx.synth import whoosh, riser, impact, pop, blip, click, chime, pad, SR  # noqa: E402
from sfx.mix import Mix  # noqa: E402

TONS = {"C": 261.63, "D": 293.66, "E": 329.63, "F": 349.23, "G": 392.0, "A": 220.0}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("plano"); ap.add_argument("saida")
    ap.add_argument("--de", type=float, default=0); ap.add_argument("--ate", type=float, default=None)
    a = ap.parse_args()
    P = json.loads(pathlib.Path(a.plano).read_text()); S = P.get("som", {}) or {}
    t0 = a.de; t1 = a.ate if a.ate is not None else P["duracao"]; dur = t1 - t0
    sem = set(S.get("sem", [])); random.seed(9)
    f0 = TONS.get(S.get("tom", "D"), 293.66)
    mix = Mix(dur + 0.6)
    def put(t, smp, g, pan=0.0):
        if t0 - 1.5 <= t < t1: mix.put(max(0.0, t - t0), smp, g, pan)
    X = lambda el: max(-0.7, min(0.7, (el.get("x", 0.5) - 0.5) * 1.4))
    for el in P["elementos"]:
        tp = el["tipo"]
        if tp in sem: continue
        en = el.get("entrada") or {}; te = en.get("t", el["de"]); d = en.get("dur", 0.45)
        if tp == "baralho":
            for i, _ in enumerate(el["itens"]): put(el["de"] + i * el.get("passo", 0.55) - 0.05, whoosh(0.5, 300, 2400, 0.5), 0.16, 0.2)
            if el.get("explode") is not None: put(el["explode"] - 0.1, whoosh(0.7, 200, 5200, 0.35), 0.34)
        elif tp == "raios":
            put(te - 0.6, riser(0.6, 300, 4800), 0.22); put(te, impact(1.0), 0.5)
        elif tp == "peca":
            put(te, pop(260, 90, 0.2), 0.42, X(el)); put(te + 0.08, blip(f0 * 4, 0.4, 0.12), 0.08, X(el))
        elif tp == "texto":
            tipo = en.get("tipo", "pop")
            if tipo == "digitar":
                n = len(str(el.get("texto", ""))); mix.typing(max(0, te - t0), max(0, te - t0) + d, n, gain=(0.08, 0.13))
            elif tipo == "letras":
                for i, _ in enumerate(str(el.get("texto", ""))[:14]): put(te + i * en.get("passo", 0.04), click(2600, 0.03), 0.05, X(el))
            else: put(te - 0.04, whoosh(0.32, 700, 3600, 0.55), 0.12, X(el))
            if el.get("esticar"):
                ex = el["esticar"]; put(ex.get("t", te), riser(ex.get("dur", 0.8), 400, 3000), 0.12)
            if el.get("caixa"): put(el["caixa"].get("t", te + 0.3), click(1800, 0.04), 0.12)
        elif tp == "objeto":
            put(te, pop(520, 160, 0.18), 0.3, X(el))
        elif tp == "chuva":
            for i in range(el.get("n", 12)):
                put(el["de"] + 0.35 + i * 0.13 + random.uniform(0, 0.08), blip(random.choice([2100, 2500, 2800, 3300]), 0.18, 0.05), 0.07, random.uniform(-0.6, 0.6))
        elif tp == "leque":
            for i, _ in enumerate(el["itens"]): put(el["de"] + i * el.get("passo", 1.6) - 0.05, whoosh(0.5, 350, 2600, 0.55), 0.2, 0.3)
        elif tp == "toro":
            put(te - 0.05, whoosh(0.6, 120, 900, 0.5), 0.3, X(el))
        elif tp == "toggle":
            tl = el.get("liga", el["de"] + 0.5); put(tl, click(1500, 0.05), 0.3); put(tl + 0.05, chime([f0 * 2, f0 * 3, f0 * 4], 0.9, 0.35), 0.1)
        elif tp == "botao":
            put(te, blip(f0 * 3, 0.3, 0.1), 0.12, X(el))
        elif tp == "cursor":
            for tc in el.get("cliques", []): put(tc, click(2000, 0.04), 0.28)
    for C in P["cenas"][1:]:
        put(C["de"] - 0.2, whoosh(0.4, 600, 3800, 0.6), 0.16)
    if S.get("cama", 0.05) > 0 and not S.get("musica"):  # cama: acordes suaves em tom menor
        acordes = [[f0, f0 * 1.189, f0 * 1.498], [f0 * 0.891, f0 * 1.122, f0 * 1.335], [f0 * 0.749, f0 * 0.944, f0 * 1.122], [f0 * 0.841, f0 * 1.0, f0 * 1.26]]
        seq = [(i * 4.0, [f / 2 for f in acordes[i % 4]]) for i in range(int(dur // 4) + 1)]
        L, R = pad(dur + 0.5, seq); mix.put_stereo(0, L, R, S.get("cama", 0.05))
    tmp = tempfile.mkdtemp(); fx = os.path.join(tmp, "fx.wav")
    mix.master(target_lufs=-14.0); mix.write(fx)
    if S.get("musica"):
        base = pathlib.Path(a.plano).parent
        filtro = f"[1:a]volume={S.get('volume_musica_db', -18)}dB[m];[0:a][m]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[o]"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", fx, "-ss", str(t0), "-i", str(base / S["musica"]), "-filter_complex", filtro,
                        "-map", "[o]", "-t", f"{dur:.3f}", "-ar", str(SR), a.saida], check=True)
    else:
        os.replace(fx, a.saida)
    print("som:", a.saida)

if __name__ == "__main__":
    main()
