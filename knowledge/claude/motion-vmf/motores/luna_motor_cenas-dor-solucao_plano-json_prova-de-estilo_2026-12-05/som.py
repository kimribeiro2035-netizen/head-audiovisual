"""Som do Motor Dor e Solução em Cenas: lê os CUES que o render grava e monta a trilha. -14 LUFS.
Uso: python3 som.py <video>_cues.json saida.wav"""
import sys, json, random
sys.path.insert(0, '.')
from sfx.synth import whoosh, riser, impact, pop, blip, click, chime, pad
from sfx.mix import Mix
random.seed(3)
d = json.load(open(sys.argv[1])); DUR = d['dur']; f0 = 293.66
m = Mix(DUR + 0.6); P = m.put
for i, c in enumerate(d['cues']):
    t, k = c['t'], c['tipo']; lado = -0.3 if i % 2 else 0.3
    if k == 'troca':
        P(t - 0.05, whoosh(0.38, 400 if c.get('tema') == 'claro' else 2600, 3800 if c.get('tema') == 'claro' else 500, 0.6), 0.2, lado); P(t + 0.16, impact(0.3), 0.06)
    elif k == 'whoosh': P(t, whoosh(0.45, 500, 3200, 0.5), 0.14, lado)
    elif k == 'whoosh-curto': P(t, whoosh(0.28, 900, 4200, 0.55), 0.08, -0.6 + (i % 5) * 0.3)
    elif k == 'pop': P(t, pop(620 + (i % 4) * 80, 220, 0.1), 0.1, lado)
    elif k == 'teclas': m.typing(t, c['fim'], int((c['fim'] - t) * 18) + 2, gain=(0.07, 0.12))
    elif k == 'clique': P(t, click(2100, 0.04), 0.28); P(t + 0.02, pop(420, 150, 0.12), 0.18)
    elif k == 'blip': P(t, blip(f0 * (3 + c.get('n', 0) * 0.5), 0.25, 0.08), 0.08, lado)
    elif k == 'sino': P(t, chime([f0 * 2, f0 * 3, f0 * 4], 1.1, 0.45), 0.12)
    elif k == 'impacto': P(t, impact(0.9), 0.35)
    elif k == 'sino-final': P(t, chime([f0 * 2, f0 * 2.5, f0 * 3, f0 * 4], 1.8, 0.8), 0.18); P(t - 0.4, riser(0.4, 600, 3000), 0.06)
ac = [[f0, f0 * 1.189, f0 * 1.498], [f0 * 0.891, f0 * 1.122, f0 * 1.335], [f0 * 0.749, f0 * 0.944, f0 * 1.122], [f0 * 0.841, f0 * 1.0, f0 * 1.26]]
n = int(DUR / 3.2) + 1
L, R = pad(DUR + 0.5, [(i * 3.2, [f / 2 for f in ac[i % 4]]) for i in range(n)]); m.put_stereo(0, L, R, 0.06)
m.master(target_lufs=-14.0); m.write(sys.argv[2]); print('ok')
