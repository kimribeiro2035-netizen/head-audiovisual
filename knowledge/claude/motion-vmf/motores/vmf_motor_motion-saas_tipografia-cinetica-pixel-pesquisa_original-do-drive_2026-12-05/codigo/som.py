#!/usr/bin/env python3
"""Som do filme SaaS: trilha na batida do plano + um efeito por evento visual + silêncio antes da virada. Master -14 LUFS.

uso: python3 som.py out/eventos.json [--trilha musica.mp3 --trilha-ini 0] [--filme out/filme.mp4] --saida out/mix.wav
Sem --trilha, sintetiza uma batida no BPM do plano (bumbo 4x4, palma no 2 e 4, chimbal em semicolcheia, baixo no contratempo,
pad em lá menor), do jeito medido nas referências (Framer ~135 BPM, Lovable ~143 BPM, ataques a cada 0,22 s):
  - antes da 1ª virada: só pad, chimbal fraco e um riser subindo;
  - 0,40 s de SILÊNCIO TOTAL antes de cada cena marcada "silencioAntes" (medido: 4,06-4,48 s no Framer), e a virada bate junto com a cena;
  - depois: batida inteira até o fim.
Efeitos (timbre audível em celular, 1-8 kHz): whoosh, clique, tecla, pop, impacto, virada.
Com --trilha, usa a música dada e só abre o silêncio antes das viradas. Precisa de: numpy, ffmpeg.
"""
import json, os, subprocess, sys, tempfile
import numpy as np
SR = 48000
a = sys.argv[1:]; opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
EV = json.load(open(a[0])); L = float(EV['total']); N = int(L * SR) + SR // 2; BPM = float(EV.get('bpm', 128)); B = 60 / BPM
rng = np.random.default_rng(5); T = lambda d: np.arange(int(d * SR)) / SR
def bp(x, lo, hi): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def put(buf, x, at, g=1.0):
    i = int(round(at * SR));
    if i >= len(buf) or i + len(x) <= 0: return
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), len(buf) - i); buf[i:i + n] += g * x[:n]
viradas = sorted(c['ini'] for c in EV['cenas'] if c.get('silencioAntes'))
primeira = viradas[0] if viradas else 0.0

# ---------- instrumentos ----------
def bumbo(): t = T(0.35); f = 45 + 95 * np.exp(-t / 0.03); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.12) + 0.3 * bp(rng.standard_normal(len(t)), 2000, 6000) * np.exp(-t / 0.004)
def palma(): t = T(0.22); return 0.8 * bp(rng.standard_normal(len(t)), 900, 6000) * (np.exp(-t / 0.045) + 0.5 * np.exp(-np.maximum(0, t - 0.012) / 0.03)) + 0.3 * np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.04)
def chimbal(aberto=False): t = T(0.18 if aberto else 0.05); return bp(rng.standard_normal(len(t)), 7000, 15000) * np.exp(-t / (0.06 if aberto else 0.012))
def baixo(f, d): t = T(d); x = sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 6)); return bp(x, 30, 400) * np.minimum(1, t / 0.005) * np.exp(-t / (d * 0.7))
def pad(d, freqs=(220, 261.6, 329.6, 392, 493.9)):
    t = T(d); x = sum(np.sin(2 * np.pi * f * t + i) * (1 + 0.3 * np.sin(2 * np.pi * 0.2 * t + i)) for i, f in enumerate(freqs)); return x * np.minimum(1, t / 0.6)
def riser(d): t = T(d); f = 300 + 3700 * (t / d) ** 2; return (bp(rng.standard_normal(len(t)), 1500, 9000) * 0.6 + 0.4 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * (t / d) ** 2
# ---------- efeitos de interface ----------
def whoosh(d=0.34): t = T(d); n = rng.standard_normal(len(t)); env = np.sin(np.pi * t / d) ** 2; return bp(n, 1200, 7500) * env
def clique(): t = T(0.06); return np.sin(2 * np.pi * 2800 * t) * np.exp(-t / 0.006) + 0.6 * np.sin(2 * np.pi * 160 * t) * np.exp(-t / 0.02) + 0.4 * bp(rng.standard_normal(len(t)), 2000, 8000) * np.exp(-t / 0.003)
def tecla(): t = T(0.04); return bp(rng.standard_normal(len(t)), 1800, 7000) * np.exp(-t / 0.006) + 0.3 * np.sin(2 * np.pi * 1200 * t) * np.exp(-t / 0.01)
def pop(): t = T(0.12); f = 520 + 600 * np.minimum(1, t / 0.03); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.04)
def impacto(): t = T(1.0); f = 40 + 60 * np.exp(-t / 0.05); return 0.9 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.35) + 0.5 * bp(rng.standard_normal(len(t)), 1500, 9000) * np.exp(-t / 0.15)
def dado():                  # chilreio digital (letras decodificando)
    t = T(0.05); f = np.where((t * 160).astype(int) % 2 == 0, 2400, 3600) + rng.integers(0, 3) * 400; return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-t / 0.02) * 0.5
def bipe():                  # monitor cardíaco: tum + bipe
    t = T(0.3); return 0.8 * np.sin(2 * np.pi * (50 + 40 * np.exp(-t / 0.03)) * t) * np.exp(-t / 0.09) + 0.35 * np.sin(2 * np.pi * 1000 * t) * (t < 0.12) * np.exp(-t / 0.08)
def eletrico():              # varredura elétrica (linha se desenhando)
    t = T(0.4); f = 300 + 2600 * (t / 0.4) ** 1.5; x = 2 * ((np.cumsum(f) / SR) % 1) - 1; return bp(x, 500, 7000) * np.sin(np.pi * t / 0.4) ** 2 * 0.7
def blip(): t = T(0.035); return np.sin(2 * np.pi * 1850 * t) * np.exp(-t / 0.012)
FX = {'decode': (dado, -22), 'pulso': (bipe, -10), 'linha': (eletrico, -18), 'ponto': (blip, -20),
      'whoosh': (whoosh, -14), 'clique': (clique, -12), 'tecla': (tecla, -20), 'pop': (pop, -17), 'impacto': (impacto, -9), 'virada': (impacto, -6)}
def norm(x, db): return x / (np.abs(x).max() + 1e-9) * 10 ** (db / 20)

# ---------- trilha ----------
mus = np.zeros(N)
if opt('--trilha'):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-ss', opt('--trilha-ini', '0'), '-i', opt('--trilha'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    m = np.frombuffer(raw, np.float32).astype(float); mus[:min(N, len(m))] = m[:N]
elif EV.get('estilo') == 'futuro':           # cinematográfico: batimento na batida, drone grave, tique agudo, sem bumbo 4x4
    nb = int(L / B) + 2; LUB = norm(bipe(), -6)
    t = np.arange(N) / SR; dr = sum(w * np.sin(2 * np.pi * f * t + k) for k, (f, w) in enumerate([(73.4, 1), (110, .6), (146.8, .45), (174.6, .3), (220, .2)])) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.11 * t))
    mus += norm(dr, -20) * np.minimum(1, t / 1.5)
    for k in range(nb * 2):
        tk = k * B / 2
        if k % 2 == 0 and tk >= primeira * 0.5: put(mus, LUB, tk); put(mus, LUB * 0.55, tk + 0.16)       # lub-dub
        put(mus, norm(chimbal(), -27), tk + B / 4)
        if hash_ := (np.sin(k * 12.9898) * 43758.5453) % 1 < 0.18: put(mus, norm(dado(), -24), tk + B * 0.37)
    if primeira > 1.0: put(mus, norm(riser(min(primeira - 0.4, 3.0)), -18), max(0, primeira - 0.4 - min(primeira - 0.4, 3.0)))
else:
    K, CL, HH, BS = norm(bumbo(), -3), norm(palma(), -9), norm(chimbal(), -19), None
    nb = int(L / B) + 2; root = [55.0, 55.0, 43.65, 49.0]                       # lá, lá, fá, sol (compassos)
    put(mus, norm(pad(min(L, primeira + 0.01) if primeira > 0 else L), -21), 0)
    if primeira > 1.0: put(mus, norm(riser(min(primeira - 0.4, 3.0)), -16), max(0, primeira - 0.4 - min(primeira - 0.4, 3.0)))
    for k in range(nb * 4):                                                      # semicolcheias
        t = k * B / 4; cheio = t >= primeira
        if not cheio:
            if k % 2 == 0: put(mus, HH, t, 0.5)
            continue
        if k % 4 == 0: put(mus, K, t)
        if k % 8 == 4: put(mus, CL, t)
        put(mus, HH, t, 1.0 if k % 4 == 2 else 0.55)
        if k % 4 == 2: put(mus, norm(baixo(root[(k // 16) % 4], B * 0.45), -9), t)
    if primeira < L: put(mus, norm(pad(L - primeira, (220, 261.6, 329.6, 440)), -24), primeira)
for v in viradas:                                                                # silêncio total antes da virada
    i0, i1 = int((v - 0.40) * SR), int(v * SR); mus[max(0, i0):i1] = 0
fx = np.zeros(N)
for e in EV['eventos']:
    f, db = FX.get(e['tipo'], (pop, -18)); put(fx, norm(f(), db + 6 * np.log2(max(0.25, e.get('forca', 1)))), e['t'] - (0.12 if e['tipo'] == 'whoosh' else 0.0))
for v in viradas: i0, i1 = int((v - 0.40) * SR), int(v * SR) - 1; fx[max(0, i0):i1] = 0
mix = (mus + fx)[:int(L * SR)]
mix[-int(0.25 * SR):] *= np.linspace(1, 0, int(0.25 * SR))
# ---------- master ----------
tmp = tempfile.mkdtemp(); raw = os.path.join(tmp, 'm.wav'); out = opt('--saida', 'out/mix.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', raw], input=np.stack([mix, mix], 1).astype(np.float32).tobytes(), check=True)
meas = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', raw, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float([l for l in meas.splitlines() if l.strip().startswith('I:')][-1].split()[1])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', f'volume={-14 - I:.2f}dB,alimiter=limit=0.84:attack=1:release=60:level=false', '-c:a', 'pcm_s24le', out], check=True)
chk = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', out, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
print(f"som -> {out}  {len(EV['eventos'])} efeitos, {len(viradas)} viradas, {BPM:.0f} BPM, {[l for l in chk.splitlines() if l.strip().startswith('I:')][-1].split()[1]} LUFS")
if opt('--filme'):
    fo = os.path.splitext(opt('--filme'))[0] + '_com_som.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', opt('--filme'), '-i', out, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', fo], check=True); print('filme com som ->', fo)
