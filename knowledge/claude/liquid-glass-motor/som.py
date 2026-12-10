#!/usr/bin/env python3
"""VMF · motor Liquid Glass — som.

Monta a trilha de efeitos de um plano, sem arquivo de áudio: cada efeito é sintetizado (numpy).
Os tempos saem do próprio plano, então o som cai no mesmo quadro da imagem.

  python3 som.py planos/vmf-demo.json saida.wav

Efeitos ("tipo"): sopro, pop, tique, vidro, impacto, brilho, sobe.  Campos: em (segundos), volume (0–1), tom (1 = normal), dur.
No plano: "som": {"cama": true, "auto": true, "efeitos": [...], "trilha": {"arquivo": "musica.mp3", "volume_db": -18}}
"""
import json
import math
import os
import subprocess
import sys
import wave

import numpy as np

SR = 48000
ALVO_LUFS = -14.0
TETO_DBTP = -1.5
FOLGA_LIMITADOR = 4.0


def _tempo(dur):
    return np.arange(int(dur * SR)) / SR


def _estereo(mono, pan=0.0):
    """pan: -1 esquerda, 0 centro, 1 direita (potência constante). Aceita um valor ou uma curva."""
    a = (np.asarray(pan) + 1) * math.pi / 4
    return np.stack([mono * np.cos(a), mono * np.sin(a)], axis=1)


def _ruido_banda(n, centro, largura_oitavas, rng):
    """Ruído branco filtrado numa banda (gaussiana em oitavas), pela FFT."""
    x = np.fft.rfft(rng.standard_normal(n))
    f = np.maximum(np.fft.rfftfreq(n, 1 / SR), 1.0)
    m = np.exp(-0.5 * (np.log2(f / centro) / largura_oitavas) ** 2)
    y = np.fft.irfft(x * m, n)
    return y / (np.max(np.abs(y)) + 1e-9)


def sopro(dur=0.6, tom=1.0, rng=None, **_):
    """Whoosh: o ruído sobe de grave a agudo e volta, passando da esquerda para a direita."""
    rng = rng or np.random.default_rng(1)
    dur = max(0.25, dur)
    n = int(dur * SR)
    x = np.linspace(0, 1, n)
    centros = [260, 620, 1500, 3400, 6500]
    bandas = [_ruido_banda(n, c * tom, 0.55, rng) for c in centros]
    pos = np.sin(np.pi * x ** 0.8) * (len(centros) - 1) * 0.85      # onde está o filtro em cada instante
    y = sum(b * np.exp(-0.5 * ((pos - i) / 0.7) ** 2) for i, b in enumerate(bandas))
    env = np.sin(np.pi * x) ** 2 * (0.6 + 0.4 * x)
    return _estereo(y * env * 0.5, np.linspace(-0.55, 0.55, n))


def pop(tom=1.0, **_):
    """Estalo macio: seno que cai de tom em 70 ms."""
    t = _tempo(0.14)
    f = 190 * tom + 360 * tom * np.exp(-t / 0.018)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.03)
    y[: int(0.002 * SR)] *= np.linspace(0, 1, int(0.002 * SR))
    return _estereo(y * 0.8)


def tique(tom=1.0, **_):
    t = _tempo(0.05)
    y = np.sin(2 * np.pi * 2600 * tom * t) * np.exp(-t / 0.006) * 0.5
    y[: int(0.0005 * SR)] += 0.5
    return _estereo(y * 0.45)


def vidro(tom=1.0, **_):
    """Toque de vidro: parciais inarmônicos com queda rápida e um corpo grave curto."""
    t = _tempo(1.4)
    f0 = 1180 * tom
    y = np.zeros_like(t)
    for razao, amp, queda in [(1, 1.0, 0.55), (2.32, 0.55, 0.38), (4.25, 0.3, 0.26), (6.63, 0.16, 0.18), (9.38, 0.08, 0.12)]:
        y += amp * np.sin(2 * np.pi * f0 * razao * t) * np.exp(-t / queda)
    y *= np.minimum(1, t / 0.002)
    corpo = np.sin(2 * np.pi * np.cumsum(70 + 60 * np.exp(-t / 0.03)) / SR) * np.exp(-t / 0.07)
    return _estereo(y * 0.3 + corpo * 0.55)


def impacto(tom=1.0, rng=None, **_):
    rng = rng or np.random.default_rng(2)
    t = _tempo(0.5)
    f = 42 * tom + 55 * tom * np.exp(-t / 0.04)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.11)
    y += _ruido_banda(len(t), 180, 0.9, rng) * np.exp(-t / 0.03) * 0.35
    return _estereo(y * 0.9)


def brilho(tom=1.0, **_):
    """Brilho: notas agudas que entram em escada e ficam no ar."""
    t = _tempo(2.0)
    y = np.zeros_like(t)
    for i, f in enumerate([1568, 1976, 2349, 2637, 3136, 3951]):
        ini = i * 0.055
        tt = np.maximum(0, t - ini)
        y += np.sin(2 * np.pi * f * tom * tt) * np.minimum(1, tt / 0.06) * np.exp(-tt / 0.75) * (t >= ini) / (1 + i * 0.25)
    return _estereo(y * 0.13, np.sin(t * 5) * 0.4)


def sobe(dur=1.2, tom=1.0, rng=None, **_):
    rng = rng or np.random.default_rng(3)
    n = int(max(0.3, dur) * SR)
    x = np.linspace(0, 1, n)
    y = _ruido_banda(n, 2500 * tom, 1.2, rng) * x ** 2 * 0.4
    y += np.sin(2 * np.pi * np.cumsum(220 * tom * (1 + 2 * x ** 2)) / SR) * x ** 3 * 0.25
    y[-int(0.01 * SR):] *= np.linspace(1, 0, int(0.01 * SR))
    return _estereo(y)


EFEITOS = {"sopro": sopro, "pop": pop, "tique": tique, "vidro": vidro, "impacto": impacto, "brilho": brilho, "sobe": sobe}


def cama(dur, tom=1.0):
    """Cama de fundo: acorde aberto bem baixo, respirando devagar. Entra e sai em 1,2 s."""
    t = _tempo(dur)
    esq = np.zeros_like(t)
    dire = np.zeros_like(t)
    for i, f in enumerate([110.0, 164.81, 220.0, 246.94, 329.63]):
        lfo = 0.6 + 0.4 * np.sin(2 * np.pi * (0.07 + 0.017 * i) * t + i)
        amp = lfo / (1 + i * 0.35)
        esq += amp * np.sin(2 * np.pi * f * tom * 0.9985 * t)
        dire += amp * np.sin(2 * np.pi * f * tom * 1.0015 * t + 0.5)
    rampa = min(1.2, dur / 4)
    env = np.minimum(1, t / rampa) * np.minimum(1, (dur - t) / rampa)
    return np.stack([esq, dire], axis=1) * env[:, None] * 0.016


def eventos(plano):
    """Efeitos do plano + os automáticos (entradas de vidro e de legenda)."""
    s = plano.get("som") or {}
    ev = [dict(e) for e in s.get("efeitos", [])]
    if s.get("auto", True):
        for v in plano.get("vidros", []):
            e = v.get("entra")
            if e:
                desliza = e.get("tipo", "escala") not in ("escala", "some")
                ev.append({"em": e["em"], "tipo": "sopro" if desliza else "pop", "volume": 0.55, "dur": e.get("dur", 0.7)})
            x = v.get("sai")
            if x and x.get("tipo", "escala") not in ("escala", "some"):
                ev.append({"em": x["em"], "tipo": "sopro", "volume": 0.35, "dur": x.get("dur", 0.5)})
        for f in plano.get("frente", []):
            if f.get("tipo") in ("legenda", "assinatura") and "de" in f:
                ev.append({"em": f["de"], "tipo": "sopro", "volume": 0.22, "dur": 0.45, "tom": 1.5})
    return sorted(ev, key=lambda e: e["em"])


def sintetizar(plano, dur):
    n = int(dur * SR)
    mix = np.zeros((n, 2))
    s = plano.get("som") or {}
    if s.get("cama"):
        mix += cama(dur, tom=s.get("tom_cama", 1.0))
    rng = np.random.default_rng(7)
    for e in eventos(plano):
        f = EFEITOS.get(e.get("tipo"))
        if not f:
            print(f"  som: efeito desconhecido '{e.get('tipo')}'", file=sys.stderr)
            continue
        y = f(dur=e.get("dur", 0.6), tom=e.get("tom", 1.0), rng=rng) * e.get("volume", 1.0)
        i0 = int(e["em"] * SR)
        if i0 >= n:
            continue
        y = y[: n - i0]
        mix[i0:i0 + len(y)] += y
    return np.tanh(mix * 1.2) / 1.2            # limite macio


def _gravar_wav(caminho, amostras):
    with wave.open(caminho, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(amostras, -1, 1) * 32767).astype("<i2").tobytes())


def _medir(caminho):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", caminho, "-af", "loudnorm=print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True)
    txt = r.stderr[r.stderr.rfind("{"):r.stderr.rfind("}") + 1]
    d = json.loads(txt)
    return float(d["input_i"]), float(d["input_tp"])


def montar(plano, dur, pasta_plano, destino):
    """Escreve o WAV final em `destino` (48 kHz, estéreo, até −14 LUFS com pico em −1,5 dBTP). Devolve o caminho, ou None se o plano não tem som."""
    s = plano.get("som")
    if not s:
        return None
    bruto = destino + ".bruto.wav"
    _gravar_wav(bruto, sintetizar(plano, dur))
    fonte = bruto
    trilha = s.get("trilha")
    if trilha and trilha.get("arquivo"):
        arq = os.path.join(pasta_plano, trilha["arquivo"])
        if os.path.exists(arq):
            mist = destino + ".mist.wav"
            fade = max(0.0, dur - 0.8)
            f = (f"[1:a]aformat=sample_rates={SR}:channel_layouts=stereo,atrim=0:{dur},volume={trilha.get('volume_db', -18)}dB,"
                 f"afade=t=in:d=0.4,afade=t=out:st={fade}:d=0.8[m];[0:a][m]amix=inputs=2:normalize=0[a]")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", bruto, "-i", arq, "-filter_complex", f, "-map", "[a]", "-ar", str(SR), mist], check=True)
            fonte = mist
        else:
            print(f"  som: trilha {arq} não encontrada", file=sys.stderr)
    try:
        lufs, pico = _medir(fonte)
        # sobe até o alvo, mas o limitador nunca tira mais que FOLGA_LIMITADOR dB do pico mais alto:
        # filme só de efeitos tem picos curtos e não deve ser esmagado para chegar a −14 LUFS
        ganho = min(ALVO_LUFS - lufs, TETO_DBTP - pico + FOLGA_LIMITADOR) if math.isfinite(lufs) else 0.0
    except Exception:
        ganho = 0.0
    teto = 10 ** (TETO_DBTP / 20)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", fonte, "-af", f"volume={ganho:.2f}dB,alimiter=limit={teto:.3f}:level=false:attack=3:release=60",
                    "-ar", str(SR), destino], check=True)
    for tmp in (bruto, destino + ".mist.wav"):
        if os.path.exists(tmp):
            os.remove(tmp)
    try:
        final, pico_final = _medir(destino)
        print(f"  som: {len(eventos(plano))} efeitos, {final:.1f} LUFS, pico {pico_final:.1f} dBTP")
    except Exception:
        pass
    return destino


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    p = json.load(open(sys.argv[1], encoding="utf-8"))
    montar(p, p.get("duracao", 8), os.path.dirname(os.path.abspath(sys.argv[1])), sys.argv[2])
