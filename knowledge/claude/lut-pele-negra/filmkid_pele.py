"""Filmkid16 ajustado para pele negra (VMF).
Saída = correção(Filmkid16(x)), com as máscaras lidas na cor ORIGINAL x (onde a pele é fácil de achar)
e as correções aplicadas na cor do Filmkid em Oklab. Fora da pele e dos brancos, o Filmkid fica intacto.
"""
import sys, numpy as np
sys.path.insert(0, '/home/claude/lut'); sys.path.insert(0, '/home/claude/lut/fk')
from cube import load_cube, apply_cube
from look3 import to_lab, from_lab, ss, hd, bell

FK = load_cube('/home/claude/lut/fk/Filmkid16_Rec709.cube')

P = dict(
    skin_c=0.092,      # croma alvo da pele (Filmkid dava ~0.13: laranja). Original ~0.071
    skin_h=47,         # marrom-avermelhado, sem amarelo
    skin_pull=0.8,     # quanto a pele vai para o alvo
    shadow_back=0.6,   # devolve a luz original nas sombras da pele (desfaz o esmagamento)
    eye_lift=0.75,     # stops a mais na olheira
    eye_c=0.042,
    white_neutral=0.9, # quanto do amarelo sai dos brancos
)

def lch(rgb):
    lab = to_lab(np.clip(rgb, 0, 1) ** 2.4)
    return lab[..., 0], np.hypot(lab[..., 1], lab[..., 2]), np.degrees(np.arctan2(lab[..., 2], lab[..., 1])) % 360

def look(x, P=P, strength=1.0):
    x = np.clip(x, 0, 1)
    y = np.clip(apply_cube(x, FK), 0, 1)
    Lx, Cx, hx = lch(x)
    L, C, h = lch(y)

    # máscaras na cor original
    skin = np.exp(-(hd(hx, 42) / 18) ** 2) * ss(0.015, 0.03, Cx) * (1 - ss(0.13, 0.18, Cx)) * ss(0.08, 0.18, Lx)
    eye = np.exp(-(hd(hx, 37) / 20) ** 2) * ss(0.012, 0.025, Cx) * (1 - ss(0.055, 0.085, Cx)) * bell(Lx, 0.29, 0.09)
    near_neutral = (1 - ss(0.035, 0.075, Cx)) * (1 - skin)
    hi = ss(0.40, 0.75, Lx)

    # pele: croma e matiz para o alvo (sem laranja), sombras com a luz original de volta
    C = C + skin * (P['skin_c'] * (1 + 0.06 * (1 - ss(0.3, 0.6, L))) - C) * P['skin_pull']
    h = h - skin * hd(h, P['skin_h']) * 0.6
    sh = skin * (1 - ss(0.35, 0.6, Lx))
    L = L + sh * np.clip(Lx - L, 0, None) * P['shadow_back']

    # olheira: luz, croma e matiz de pele
    L = L * 2 ** (P['eye_lift'] * eye / 3)
    h = h - eye * hd(h, P['skin_h']) * 0.5
    C = C + eye * (P['eye_c'] - C) * 0.8

    # brancos: tira o amarelo (o Filmkid triplica a cor do branco)
    C = C * (1 - P['white_neutral'] * near_neutral * hi)

    hr = np.radians(h)
    out = np.clip(from_lab(np.stack([L, C * np.cos(hr), C * np.sin(hr)], -1)), 0, 1) ** (1 / 2.4)
    return y + (out - y) * strength
