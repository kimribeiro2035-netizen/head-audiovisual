"""Som do Motor de Retenção: lê o mesmo plano do vídeo e põe cada efeito no tempo do evento visual.

uso: python3 som.py plano.json saida.wav [--de 0] [--ate 7.43]

Mapa evento -> som (baseado no perfil medido da referência: sopros na abertura, subida até o "slam",
impacto no slam, silêncio de ambiente no meio, clique + vidro + impacto grave na troca, sopro na passagem
de cena, brilho no "show", impacto no "pay"):
  cometa / saída smear / cruz voando / queda   -> whoosh
  slam                                          -> riser antes + impact no pouso
  escrever / anel                               -> scratch
  carregando                                    -> pops subindo de tom
  glitch                                        -> cliques rápidos
  celular entra / morph                         -> whoosh + blip de vidro
  selo                                          -> chime
  cursor clique                                 -> riser curto + click
  pop / zoom de palavra grande                  -> whoosh + impact leve
  troca de fundo (corte de cena)                -> whoosh entrando + impact
  bolhas                                        -> pops agudos
Plano: "som": {"cama": 0.03, "tom": "D", "extra": [{"tipo": "impact", "t": 3.4, "ganho": 0.3}], "sem": ["cruz"]}
"""
import argparse, json, pathlib, random, sys

AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
from sfx.synth import whoosh, riser, impact, scratch, pop, blip, click, chime, pad, envelope, SR  # noqa: E402
from sfx.mix import Mix  # noqa: E402

TONS = {"C": 261.63, "D": 293.66, "E": 329.63, "F": 349.23, "G": 392.0, "A": 220.0}

def notas(tom):
    f = TONS.get(tom, 293.66)
    menor = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15]
    return [f * 2 ** (s / 12) for s in menor]

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("plano"); ap.add_argument("saida")
    ap.add_argument("--de", type=float, default=0); ap.add_argument("--ate", type=float, default=None)
    a = ap.parse_args()
    P = json.loads(pathlib.Path(a.plano).read_text())
    S = P.get("som", {})
    dur_total = P["duracao"]
    t0, t1 = a.de, a.ate if a.ate is not None else dur_total
    sem = set(S.get("sem", []))
    esc = notas(S.get("tom", "D"))
    random.seed(7)
    eventos = []  # (t, amostras, ganho, pan)
    def put(t, s, g, pan=0.0): eventos.append((t, s, g, pan))
    X = lambda x: max(-1, min(1, (x - 0.5) * 1.6))  # posição na tela -> pan

    els = P.get("elementos", [])
    textos = []
    for el in els:
        if el["tipo"] == "trio":
            for k in ("linha", "script", "comp", "grande"):
                if el.get(k):
                    textos.append({"k": k, "x": el.get("x", 0.5), "entrada": (el.get("entradas") or {}).get(k),
                                   "saida": (el.get("saidas") or {}).get(k), "de": el["de"]})
        elif el["tipo"] == "texto":
            textos.append({"k": el.get("fonte"), "x": el.get("x", 0.5), "entrada": el.get("entrada"), "saida": el.get("saida"),
                           "de": el["de"], "ate": el.get("ate")})
    ja_impacto = []
    for tx in textos:
        en, sa = tx["entrada"] or {}, tx["saida"] or {}
        te = en.get("t", tx["de"]); d = en.get("dur", 0.25)
        tipo = en.get("tipo")
        if tipo == "cometa" and "cometa" not in sem:
            put(te, whoosh(d + 0.2, 5200, 900, peak=0.45), 0.22, X(tx["x"]))
        elif tipo == "slam":
            put(te - 0.42, riser(0.42, 300, 6000), 0.20)
            put(te - 0.06, whoosh(0.22, 700, 3800, peak=0.7), 0.18, -0.5)
            put(te + d * 0.6, impact(0.4), 0.34); ja_impacto.append(te)
        elif tipo == "escrever":
            put(te, scratch(d + 0.05), 0.10, X(tx["x"]))
        elif tipo in ("pop", "zoom") and tx["k"] == "grande":
            put(te - 0.1, whoosh(0.2, 900, 4200, peak=0.75), 0.16)
            if tipo == "pop" and not any(abs(te - j) < 0.3 for j in ja_impacto):
                put(te + d * 0.5, impact(0.8), 0.26); ja_impacto.append(te)
        elif tipo == "glitch":
            for i in range(4): put(te + i * 0.03, click(2600 - i * 300, 0.03), 0.10, random.uniform(-0.5, 0.5))
        elif tipo == "blur" and tx["k"] != "grande":
            put(te - 0.04, whoosh(0.22, 2600, 900, peak=0.4), 0.06)
        st = sa.get("t", tx.get("ate"))
        if sa.get("tipo") == "smear" and st is not None:
            put(st, whoosh(sa.get("dur", 0.3) + 0.1, 900, 5200, peak=0.55), 0.14, 0.6)
        elif sa.get("tipo") in ("blur", "encolhe") and tx["k"] == "grande" and st is not None:
            put(st - 0.05, whoosh(0.25, 3000, 600, peak=0.35), 0.10)

    for el in els:
        tp = el["tipo"]
        if tp in sem: continue
        if tp == "cometa":
            put(el["de"], whoosh(el.get("dur", 0.3) + 0.15, 5200, 900, peak=0.4), 0.18, -0.6)
        elif tp == "carregando":
            for i in range(el.get("n", 5)):
                put(el["de"] + i * el.get("passo", 0.07), pop(esc[2 + i] * 2, esc[2 + i], 0.12), 0.10, -0.4 + i * 0.2)
        elif tp == "cruz":
            put(el["de"], whoosh(0.28, 1200, 4800, peak=0.6), 0.07, X(el["x"]))
            put(el["ate"], pop(1800, 900, 0.1), 0.05, X(el["x"]))
        elif tp == "celular":
            en = el.get("entrada", {}); te = en.get("t", el["de"])
            put(te, whoosh(0.35, 4200, 700, peak=0.3), 0.14)
            put(te + 0.12, blip(esc[4] * 2, 0.5, 0.15), 0.06)
            if el.get("morph"):
                m = el["morph"]
                put(m["t"] - 0.02, whoosh(m.get("dur", 0.2) + 0.3, 600, 4500, peak=0.4), 0.36)
                put(m["t"] + m.get("dur", 0.2), pop(esc[7] * 2, esc[4], 0.14), 0.12)
            if el.get("selo"):
                put(el["selo"]["t"], chime([esc[0] * 4, esc[4] * 4, esc[7] * 4], 1.2, 0.35), 0.10, 0.2)
            put(el["ate"], whoosh(0.3, 3000, 600, peak=0.4), 0.08)
        elif tp == "cursor":
            put(el["de"], whoosh(0.25, 2000, 5000, peak=0.6), 0.05, 0.7)
            for c in el.get("cliques", []):
                put(c - 0.6, riser(0.6, 400, 6000), 0.26)
                put(c, click(1700, 0.05), 0.30, 0.2)
        elif tp == "anel":
            put(el["de"], scratch(el.get("desenho", 0.2) + 0.08), 0.14)
            put(el["de"] + 0.25, impact(1.0), 0.20)
        elif tp == "arcos":
            put(el["de"], chime([esc[4] * 4, esc[7] * 4, esc[9] * 4], 1.4, 0.5), 0.06)
        elif tp == "queda":
            for o in el.get("itens", []):
                put(o.get("t", el["de"]), whoosh(o.get("dur", 0.4), 3500, 600, peak=0.6), 0.05, X(o.get("x0", 0.5)))
        elif tp == "bolhas":
            for i, b in enumerate(el.get("itens", [])):
                put(b.get("t", el["de"]), pop(esc[6] * 4 + i * 150, esc[6] * 2, 0.09), 0.07, X(b.get("x", 0.5)))

    # cortes de cena (troca de fundo)
    for f in P.get("fundo", [])[1:]:
        put(f["de"] - 0.28, whoosh(0.32, 700, 6000, peak=0.85), 0.22)
        if f.get("impacto", True): put(f["de"], impact(0.4), 0.16)
        if f.get("brilho_som"): put(f["de"], chime([esc[4] * 4, esc[7] * 4, esc[9] * 8], 1.0, 0.25), 0.05)
    for e in S.get("extra", []):
        g = {"impact": lambda: impact(e.get("dur", 1.0)), "whoosh": lambda: whoosh(e.get("dur", 0.3), 800, 4000),
             "riser": lambda: riser(e.get("dur", 0.5)), "click": lambda: click(), "chime": lambda: chime([esc[0] * 4, esc[4] * 4])}[e["tipo"]]()
        put(e["t"], g, e.get("ganho", 0.2), e.get("pan", 0))

    dur = t1 - t0
    mix = Mix(dur)
    # cama: acorde menor grave, abaixando nos impactos
    cama = S.get("cama", 0.012)
    if cama:
        pts = [(0, 1.0), (dur_total + 1, 1.0)]
        for t in sorted(ja_impacto):
            pts += [(max(0, t - 0.05), 1.0), (t, 0.35), (t + 0.6, 1.0)]
        envf = envelope(sorted(set(pts)))
        l, r = pad(dur_total + 1, [(0, [esc[0] / 2, esc[2] / 2, esc[4] / 2]), (dur_total * 0.55, [esc[5] / 2, esc[0], esc[2]])], volume=envf)
        i0 = int(t0 * SR)
        mix.put_stereo(0, l[i0:i0 + mix.n], r[i0:i0 + mix.n], cama)
    for t, s, g, pan in eventos:
        tt = t - t0
        if tt + len(s) / SR < 0 or tt > dur: continue
        if tt < 0:
            s = s[int(-tt * SR):]; tt = 0
        mix.put(tt, s, g, pan)
    info = mix.master(S.get("lufs", -14.0))
    mix.write(a.saida)
    print(f"som: {len(eventos)} efeitos, {info['lufs']:.1f} LUFS, pico {info['peak_db']:.1f} dB")

if __name__ == "__main__":
    main()
