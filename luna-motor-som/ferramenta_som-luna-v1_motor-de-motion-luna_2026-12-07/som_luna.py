"""Som do motor de motion da Luna (motor-luna-v1): cama musical + um efeito para cada evento da tela.

uso:
  python3 som_luna.py L saida.wav                       só o som (WAV 48 kHz, -14 LUFS)
  python3 som_luna.py L saida.wav --video peca.mp4 --mp4 peca_com-som.mp4   já junta no vídeo
  python3 som_luna.py L --cues                          lista os eventos (tempo, som), sem gerar

Como funciona
  1. Lê a peça em pecas.json (as mesmas partes e tempos do motor.js).
  2. Para cada cena, calcula os tempos dos eventos com as MESMAS contas do motor.js
     (letra por letra do pedido, clique no enviar, palavra que entra, caixa lima que risca,
     bloco que cai e pousa, destaque, cartão de vidro, CTA, "Link na bio").
  3. Põe um som em cada evento e uma cama musical por baixo (pad + pulso a 100 BPM que
     entra no 1º corte e sai no CTA), com a cama abaixando nos impactos.
  4. Master em -14 LUFS, pico até -2 dBTP (o padrão do Instagram/Reels).

Mapa evento -> som
  a14v   letra digitada -> tecla · cursor chega -> sopro curto · clique no enviar -> clique + subida
         caixa sobe para a luz -> sopro para cima
  corte  troca de cena -> sopro entrando + batida grave (a 1ª batida liga o pulso)
  t2     palavra pequena -> tique suave · caixa lima riscando -> marca-texto + pop no tom
         brilho na caixa -> cintilar · grupo sai -> sopro para cima
  l16    bloco cai -> sopro descendo · bloco pousa -> baque de vidro no tom (sobe a cada bloco)
         cartão de vidro aparece -> blip · destaque (Tarefa 3) -> sino
  cta    palavra -> tique · "especialista" pousa -> impacto leve + sino · "Link na bio" -> pop de vidro
         brilho atravessa -> cintilar · fim -> acorde de resolução
"""
import argparse, json, math, pathlib, random, subprocess, sys

AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
from sfx.synth import whoosh, riser, impact, pop, blip, click, chime, key, pad, envelope, bandnoise, SR  # noqa: E402
from sfx.mix import Mix  # noqa: E402

# ---------- tom: Ré menor com 9ª (calmo, tecnológico, combina com o vidro escuro + lima)
RE = 293.66
def nota(semitons): return RE * 2 ** (semitons / 12)
ESCALA = [0, 2, 3, 5, 7, 9, 10, 12, 14, 15, 17, 19]  # dórico: menor que não fica triste
def grau(i, oit=0): return nota(ESCALA[i % len(ESCALA)] + 12 * (oit + i // len(ESCALA)))

BPM = 100
BATIDA = 60 / BPM

# ---------- sons extras (no mesmo formato do sfx: lista mono a 48 kHz)
def kick(dur=0.32):
    n = int(dur * SR); out = []; ph = 0.0
    for k in range(n):
        tt = k / SR; f = 46 + 90 * math.exp(-tt / 0.035); ph += 2 * math.pi * f / SR
        out.append(math.tanh(1.4 * math.sin(ph) * math.exp(-tt / 0.11)))
    return out

def hat(dur=0.06):
    n = int(dur * SR); ns = bandnoise(n, lambda k: 8500, q=0.4)
    return [ns[k] * math.exp(-k / (0.012 * SR)) * 1.6 for k in range(n)]

def pluck(freq, dur=0.5):
    """nota de arpejo, macia (onda quase senoidal com ataque curto)"""
    n = int(dur * SR); out = []; ph = 0.0
    for k in range(n):
        tt = k / SR; ph += 2 * math.pi * freq / SR
        a = min(1, tt / 0.004) * math.exp(-tt / 0.16)
        out.append(a * (math.sin(ph) + 0.3 * math.sin(2 * ph) * math.exp(-tt / 0.05)))
    return out

def marcador(dur):
    """caneta marca-texto riscando: ruído médio, um traço só"""
    n = int(dur * SR); ns = bandnoise(n, lambda k: 2200 + 1600 * k / n, q=0.4)
    return [ns[k] * math.sin(math.pi * k / n) ** 0.6 * 1.2 for k in range(n)]

def cintilar(dur=0.6):
    """brilho que atravessa o vidro: três notas agudas bem baixas, em sequência"""
    out = [0.0] * int(dur * SR)
    for j, f in enumerate([grau(4, 2), grau(6, 2), grau(9, 2)]):
        s = blip(f, 0.3, 0.07); i0 = int(j * 0.07 * SR)
        for k, v in enumerate(s):
            if i0 + k < len(out): out[i0 + k] += v * (0.8 - 0.2 * j)
    return out

def tique():
    """palavra pequena entrando: clique macio, quase um toque de dedo no vidro"""
    return click(random.uniform(2300, 2700), 0.035)

# ---------- eventos de cada cena, com as mesmas contas do motor.js
def ev_a14v(P, s, e):
    """pedido sendo digitado no vidro (cenas.a14v)"""
    texto, D = P["p"], e - s
    st, acc, ts = 7, 0.0, []
    for ch in texto:
        st = (st * 9301 + 49297) % 233280
        acc += .028 + .03 * (st / 233280) + (.02 if ch == ' ' else 0) + (.08 if ch == ',' else 0)
        ts.append(acc)
    k = min(D - 1.0, .3 + len(texto) * .016) / acc
    ts = [.26 + x * k for x in ts]
    tc = D - .44
    out = [("abre", 0.0)]
    out += [("tecla", s + t) for t, ch in zip(ts, texto) if ch != ' ']
    out += [("cursor", s + tc - .66), ("clique", s + tc), ("sobe", s + tc + .14)]
    return out

def ev_t2(blocos, s, e):
    """palavras + caixa lima (cenas.t2 / t2b)"""
    out = []
    for i, d in enumerate(blocos):
        ds, de = d.get("s", .03), d.get("e", 99)
        n = len(d.get("peq", []))
        for j in range(n): out.append(("palavra", s + ds + j * .085))
        tb = ds + n * .085 + .04
        out.append(("caixa", s + tb, i))
        out.append(("brilho", s + tb + .42))
        if de < 90 and s + de < e: out.append(("sai", s + de - .2))
    return out

def ev_l16(cfg, s, e, v):
    """blocos de tarefa caindo na mesa (cenas.l16); tempo local = (t - s) * v"""
    g = lambda tl: s + tl / v
    out = []
    for i in range(cfg.get("blocos", 3)):
        t0 = .15 + i * .28
        out += [("cai", g(t0), i), ("pousa", g(t0 + .5), i), ("cartao", g(t0 + .52), i)]
    th = g(cfg.get("destaque", 2.3))
    if th < e: out.append(("destaque", th))
    return out

def ev_cta(s, e):
    """fecho (cenas.cta): Fale com um / especialista / Link na bio"""
    out = [("palavra", s + .06 + i * .15) for i in range(3)]
    out += [("pousa_cta", s + .8), ("pilula", s + .9), ("brilho", s + .98), ("resolve", s + .95)]
    return out

def eventos(P):
    out, cortes = [], []
    for i, parte in enumerate(P["partes"]):
        nome, s, e = parte[0], parte[1], parte[2]
        v = parte[3] if len(parte) > 3 else 1
        if i > 0: cortes.append(s)
        if nome == "a14v": out += ev_a14v(P, s, e)
        elif nome == "t2": out += ev_t2(P.get("t2", []), s, e)
        elif nome == "t2b": out += ev_t2(P.get("t2b", []), s, e)
        elif nome == "l16": out += ev_l16(P.get("l16", {}), s, e, v)
        elif nome == "cta": out += ev_cta(s, e)
    out += [("corte", t) for t in cortes]
    return sorted(out, key=lambda x: x[1]), cortes

# ---------- mixagem
def gerar(P, saida, lufs=-14.0, cama=1.0, efeitos=1.0):
    random.seed(7)
    dur = P["duracao"]
    evs, cortes = eventos(P)
    mix = Mix(dur)
    impactos = []
    fx = lambda t, smp, g, pan=0.0: mix.put(t, smp, g * efeitos, pan)
    n_caixa = 0

    for ev in evs:
        tipo, t = ev[0], ev[1]
        if tipo == "tecla": fx(t + random.uniform(-.004, .004), key(), random.uniform(.10, .16), random.uniform(-.25, .25))
        elif tipo == "cursor": fx(t, whoosh(.3, 1800, 4800, peak=.6), .05, .6)
        elif tipo == "clique":
            fx(t - .5, riser(.5, 400, 5200), .10)
            fx(t, click(1700, .05), .30, .2)
            fx(t + .02, blip(grau(7, 1), .4, .1), .07, .2)
        elif tipo == "sobe": fx(t, whoosh(.4, 700, 5200, peak=.7), .16)
        elif tipo == "corte":
            fx(t - .26, whoosh(.3, 700, 6000, peak=.85), .16)
            fx(t, impact(.6), .22); impactos.append(t)
        elif tipo == "palavra": fx(t, tique(), .13, random.uniform(-.3, .3))
        elif tipo == "caixa":
            fx(t, marcador(.24), .10, -.2)
            fx(t + .2, pop(grau(4 + 2 * (n_caixa % 3), 1), grau(4 + 2 * (n_caixa % 3)), .16), .16)
            n_caixa += 1
        elif tipo == "brilho": fx(t, cintilar(), .045, .3)
        elif tipo == "sai": fx(t, whoosh(.28, 900, 4800, peak=.5), .09)
        elif tipo == "cai": fx(t, whoosh(.45, 4200, 700, peak=.75), .08, (ev[2] - 1) * .6)
        elif tipo == "pousa":
            i = ev[2]
            fx(t, kick(.22), .18)
            fx(t, blip(grau(2 + 2 * i), .5, .14), .14, (i - 1) * .6)
            fx(t, click(900, .04), .10, (i - 1) * .6)
        elif tipo == "cartao":
            i = ev[2]
            fx(t + .05, blip(grau(7 + i, 1), .3, .08), .05, (i - 1) * .6)
        elif tipo == "destaque":
            fx(t, chime([grau(0, 1), grau(4, 1), grau(7, 1)], 1.6, .55), .12, .5)
        elif tipo == "pousa_cta":
            fx(t - .3, whoosh(.32, 800, 4200, peak=.75), .12)
            fx(t, impact(.9), .26); impactos.append(t)
        elif tipo == "pilula": fx(t + .1, pop(grau(9, 1), grau(4, 1), .16), .13, 0)
        elif tipo == "resolve":
            fx(t, chime([grau(0, 1), grau(4, 1), grau(7, 1), grau(9, 1)], 2.4, .9), .12)

    # ---------- cama musical
    ini = cortes[0] if cortes else 0           # o pulso entra no 1º corte
    fim_pulso = next((p[1] for p in P["partes"] if p[0] == "cta"), dur)
    duck = [(0, 1.0), (dur + 1, 1.0)]
    for t in impactos: duck += [(max(0, t - .04), 1.0), (t, .45), (t + .5, 1.0)]
    env = envelope(sorted(set(duck)))
    # acordes: i (Rém9) -> VII (Dó) -> IV (Sol) -> i, trocando nos cortes; o CTA fecha em Fá maior (luz)
    acordes = [nota(-12), nota(-5), nota(3), nota(14)], [nota(-14), nota(-7), nota(2), nota(9)], \
              [nota(-7), nota(-3), nota(2), nota(9)], [nota(-9), nota(-5), nota(0), nota(7)]
    marcos = [0] + cortes
    ch = [(m, acordes[min(i, len(acordes) - 1)] if (i < len(marcos) - 1 or fim_pulso == dur) else acordes[3])
          for i, m in enumerate(marcos)]
    l, r = pad(dur + .5, ch, volume=lambda t: env(t) * (0.55 + 0.45 * min(1, t / 1.2)))
    mix.put_stereo(0, l[:mix.n], r[:mix.n], 0.045 * cama)
    # pulso: bumbo macio nos tempos, chimbal no contratempo, arpejo em colcheias
    arpejo = [0, 4, 7, 9, 7, 4, 2, 4]
    b = 0
    while True:
        t = ini + b * BATIDA
        if t >= fim_pulso - .05: break
        g = env(t) * cama
        mix.put(t, kick(), .20 * g)
        mix.put(t + BATIDA / 2, hat(), .04 * g, .35 if b % 2 else -.35)
        for h in range(2):
            tn = t + h * BATIDA / 2
            if tn < fim_pulso - .05:
                mix.put(tn, pluck(grau(arpejo[(2 * b + h) % 8], 1)), .045 * g, -.4 + .8 * ((2 * b + h) % 8) / 7)
        b += 1

    info = mix.master(lufs)
    mix.write(saida)
    return evs, info

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("peca", help="chave em pecas.json (ex.: L, 1, 2, 3)")
    ap.add_argument("saida", nargs="?")
    ap.add_argument("--pecas", default=str(AQUI / "pecas.json"))
    ap.add_argument("--lufs", type=float, default=-14.0)
    ap.add_argument("--cama", type=float, default=1.0, help="volume da cama musical (0 desliga)")
    ap.add_argument("--video"); ap.add_argument("--mp4")
    ap.add_argument("--cues", action="store_true")
    a = ap.parse_args()
    P = json.loads(pathlib.Path(a.pecas).read_text())[a.peca]
    if a.cues:
        evs, _ = eventos(P)
        for ev in evs: print(f"{ev[1]:6.2f} s  {ev[0]}")
        return
    evs, info = gerar(P, a.saida, a.lufs, a.cama)
    print(f"som: {len(evs)} eventos, {info['lufs']:.1f} LUFS, pico {info['peak_db']:.1f} dBTP")
    if a.video and a.mp4:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.video, "-i", a.saida, "-map", "0:v", "-map", "1:a",
                        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", a.mp4], check=True)
        print("pronto:", a.mp4)

if __name__ == "__main__":
    main()
