"""Som do kit CRM com a pilha do Motor Córtex (sfx do claude-motion, MIT). -14 LUFS."""
import sys, random
sys.path.insert(0, '.')
from sfx.synth import whoosh, riser, impact, pop, blip, click, chime, pad
from sfx.mix import Mix
random.seed(7)
DUR = 13.0 + 9.9 * 0.45; f0 = 293.66
m = Mix(DUR + 0.5); P = m.put
_put = m.put; R = lambda t: t * 1.45 if t < 9.9 else t + 9.9 * 0.45
P = lambda t, *a, **kw: _put(R(t), *a, **kw)
_ty = m.typing; m.typing = lambda a, b, *x, **kw: _ty(R(a), R(b), *x, **kw)
P(0.08, whoosh(0.35, 700, 3600, 0.55), 0.12, -0.3); m.typing(0.3, 0.9, 24, gain=(0.06, 0.1))
P(0.88, whoosh(1.1, 220, 2600, 0.5), 0.22, 0.2); P(2.08, click(1600, 0.04), 0.14)
P(1.72, whoosh(0.7, 160, 1800, 0.45), 0.2)
for i in range(5): P(2.12 + i * 0.05, pop(700 + i * 90, 260, 0.1), 0.09, -0.5 + i * 0.25)
m.typing(2.7, 3.65, 18, gain=(0.08, 0.13))
for i in range(4): P(2.5 + i * 0.22, pop(520 + i * 60, 200, 0.12), 0.16, -0.45 + i * 0.3)       # colunas
for i in range(5): P(3.2 + i * 0.16, whoosh(0.3, 500, 3000, 0.5), 0.1, -0.4 + i * 0.2)          # leque de leads
P(3.3, pop(420, 140, 0.16), 0.24)                                                               # automação
P(3.75, whoosh(0.35, 900, 5200, 0.6), 0.1, -0.2)                                                # cometa
P(3.86, riser(0.55, 300, 4800), 0.18); P(4.42, click(1500, 0.05), 0.3); P(4.46, impact(1.0), 0.45)
P(4.47, chime([f0 * 2, f0 * 3, f0 * 4], 0.9, 0.35), 0.1)                                        # interruptor + raios
P(4.7, whoosh(0.5, 1200, 4200, 0.5), 0.08, 0.3)
for i in range(3): P(5.0 + i * 0.06, blip(f0 * (4 + i), 0.25, 0.08), 0.08, 0.4)
P(5.3, whoosh(0.5, 2600, 300, 0.4), 0.2); P(5.86, impact(0.8), 0.26); P(5.88, chime([f0 * 2, f0 * 3, f0 * 4], 1.2, 0.5), 0.12)
P(5.95, riser(0.5), 0.08)                                            # roda o teste
P(5.75, blip(f0 * 3, 0.3, 0.1), 0.14); P(5.8, blip(f0 * 4, 0.25, 0.08), 0.1)
for i in range(5): P(7.05 + i * 0.07, pop(260, 90, 0.15), 0.16, -0.4 + i * 0.2)   # entram na grade                     # resposta enviada
for i, t in enumerate([6.1, 6.35, 6.6, 6.85]): P(t, whoosh(0.4, 500, 2800, 0.5), 0.16, -0.3 + i * 0.3); P(t + 0.42, click(1800, 0.04), 0.18)
P(8.4, chime([f0 * 2, f0 * 2.5, f0 * 3], 1.0, 0.45), 0.1)                                         # virou cliente
P(7.75, whoosh(0.45, 600, 3200, 0.5), 0.12, 0.3)
P(8.42, click(2200, 0.04), 0.3); P(8.48, chime([f0 * 2, f0 * 2.5, f0 * 3, f0 * 4], 1.4, 0.6), 0.16)
P(8.95, whoosh(0.6, 3000, 400, 0.5), 0.2); P(9.3, whoosh(0.6, 300, 3800, 0.5), 0.24, -0.2)
P(9.6, riser(0.1, 800, 2000), 0.05); P(9.8, pop(300, 90, 0.22), 0.4); P(9.82, chime([f0 * 2, f0 * 3], 1.4, 0.6), 0.12)
P(10.3, whoosh(0.5, 1200, 4800, 0.55), 0.1)
for i in range(3): P(10.55 + i * 0.07, blip(f0 * (5 + i), 0.25, 0.08), 0.07, -0.3 + i * 0.3)
P(10.92, whoosh(0.7, 300, 3200, 0.5), 0.22); P(11.55, blip(f0 * 3, 0.3, 0.12), 0.12)
P(12.3, click(2000, 0.04), 0.3); P(12.34, chime([f0 * 3, f0 * 4], 0.9, 0.4), 0.1)
for k,t in enumerate([0.85, 2.55, 3.2, 4.08, 5.2, 5.95, 6.95, 7.75, 8.45, 8.95]):  # camera viva: whip em cada troca de plano
    P(t-0.06, whoosh(0.7, 1800 if k%2 else 500, 500 if k%2 else 2600, 0.5), 0.1, -0.4 if k%2 else 0.4)
    pass
ac = [[f0, f0 * 1.189, f0 * 1.498], [f0 * 0.891, f0 * 1.122, f0 * 1.335], [f0 * 0.749, f0 * 0.944, f0 * 1.122], [f0 * 0.841, f0 * 1.0, f0 * 1.26]]
L, R = pad(DUR + 0.4, [(i * 3.25, [f / 2 for f in ac[i % 4]]) for i in range(5)]); m.put_stereo(0, L, R, 0.06)
m.master(target_lufs=-14.0); m.write('som.wav'); print('ok')
