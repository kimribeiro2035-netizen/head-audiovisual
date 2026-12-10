"""Coleção pele negra v4 (VMF), pesquisa de DPs e coloristas.
Motor da v3: Rec.709 -> linear de cena (inversa OpenDRT) -> ajustes em Oklab -> tonescale OpenDRT -> Rec.709.
Regras fixas do usuário em todos: branco neutro (nunca amarelo), pele sem laranja, olheira aberta.
"""
import numpy as np, sys
sys.path.insert(0, '/home/claude/lut')
from look3 import (to_lab, from_lab, ss, hd, bell, Tonescale, to_scene, render, LW,
                   applelog_to_lin, M2020_709, write_cube)

BASE = dict(
    ts=dict(con=1.35, toe=0.006, off=0.012, Lg=10.5),
    expo=0.0, skin_keep=0.0,             # exposição geral; quanto da pele é poupada
    sat=0.8, skin_sat=1.0, skin_c=0.07, skin_h=44, skin_pull=0.35,
    eye_lift=0.75, eye_c=0.05,
    shine=-0.3,                          # <0 tira brilho da pele; >0 mantém/realça o reflexo
    peach=0.0,                           # corretor pêssego nas sombras da pele (contra o cinza)
    green_dh=0, green_c=1.0, blue_dh=0, blue_c=1.0, cyan_c=1.0,
    hi_neutral=1.0, hi_tint=(0, 0, 0), sh_tint=(0, 0, 0), mid_tint=(0, 0, 0),
)

LOOKS = {
    # Moonlight (James Laxton / Alex Bickel): pele rica tirada da sombra, brilho de sol, contraste ousado,
    # altos ciano "crisp" (Agfa), cenário ciano/teal.
    "Lua": dict(ts=dict(con=1.8, toe=0.004, off=0.010, Lg=9.5), expo=-0.4, skin_keep=0.75,
                sat=1.0, skin_c=0.112, skin_h=43, skin_pull=0.55, eye_lift=0.85, shine=0.3,
                green_dh=45, green_c=0.75, blue_dh=-30, cyan_c=1.6,
                hi_tint=(-0.030, 0.006, 0.022), mid_tint=(-0.032, 0.006, 0.022), sh_tint=(-0.050, 0.012, 0.036)),
    # Bradford Young: subexposição, preto leitoso (Low Con), pele rica no escuro, ciano como cor-chave.
    "Penumbra": dict(ts=dict(con=1.10, toe=0.012, off=0.042, Lg=9.0), expo=-0.85, skin_keep=0.6,
                     sat=0.5, skin_c=0.118, skin_h=44, skin_pull=0.6, eye_lift=1.0,
                     shine=-0.2, green_dh=30, green_c=0.55, blue_dh=-20, cyan_c=1.2,
                     hi_tint=(-0.008, 0.0, 0.008), sh_tint=(-0.022, 0.008, 0.020)),
    # Insecure (Ava Berkofsky): pele refletiva (o brilho é a luz), cor saturada e pastel no cenário,
    # sem jogar a pele em 70 IRE.
    "Reflexo": dict(ts=dict(con=1.5, toe=0.005, off=0.012, Lg=10.0), sat=1.6, skin_c=0.115, skin_h=45,
                    skin_pull=0.5, eye_lift=0.75, shine=0.6, green_dh=10, green_c=1.0, blue_dh=-8, blue_c=0.8, cyan_c=1.15,
                    mid_tint=(0.010, -0.006, 0.006), hi_tint=(-0.004, 0.0, 0.006)),
    # Corretor pêssego (maquiagem para pele escura): o pêssego corta o cinza das sombras e da olheira.
    # Imagem clara e macia, pele com brilho pêssego, branco neutro.
    "Pessego": dict(ts=dict(con=1.12, toe=0.008, off=0.022, Lg=12.5), expo=0.35, sat=0.7, skin_c=0.125,
                    skin_h=48, skin_pull=0.6, eye_lift=1.0, eye_c=0.062, peach=1.0, shine=-0.4,
                    green_c=0.75, blue_c=0.8, hi_tint=(-0.003, 0.0, 0.004)),
    # Híbrido pedido: base do Cinza v3 com a pele mais rica (~original ou um pouco acima).
    "Cinza_Rico": dict(ts=dict(con=1.32, toe=0.006, off=0.012, Lg=10.5), sat=0.5, skin_sat=1.0,
                       skin_c=0.112, skin_h=44, skin_pull=0.6, eye_lift=0.85, shine=-0.3,
                       hi_tint=(-0.006, 0.0, 0.006), sh_tint=(-0.004, 0.0, 0.004)),
}
for k in LOOKS: LOOKS[k] = {**BASE, **LOOKS[k]}

def grade(rgb_s, P):
    lab = to_lab(rgb_s)
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    C = np.hypot(a, b); h = np.degrees(np.arctan2(b, a)) % 360

    skin = np.exp(-(hd(h, 42) / 20) ** 2) * ss(0.015, 0.035, C) * (1 - ss(0.18, 0.26, C)) * ss(0.10, 0.25, L)
    eye = np.exp(-(hd(h, 38) / 22) ** 2) * ss(0.015, 0.03, C) * (1 - ss(0.07, 0.11, C)) * bell(L, 0.37, 0.10)
    warm = 0.85 * np.exp(-(hd(h, 40) / 30) ** 2) * ss(0.008, 0.02, C)
    keep = np.maximum(np.maximum(skin, eye), warm)
    ns = 1 - keep

    # exposição geral (Penumbra), com a pele poupada
    if P['expo']:
        L = L * 2 ** (P['expo'] * (1 - P['skin_keep'] * keep) / 3)

    # olheira (zone grade) + pêssego nas sombras da pele
    L = L * 2 ** (P['eye_lift'] * eye / 3)
    h = h - eye * hd(h, P['skin_h']) * 0.6
    C = C + eye * np.clip(P['eye_c'] - C, 0, None) * 0.8
    if P['peach']:
        shz = skin * (1 - ss(0.35, 0.6, L))
        h = h - shz * hd(h, 50) * 0.35 * P['peach']          # pêssego ~50°
        L = L + shz * 0.025 * P['peach']

    # pele: matiz e croma alvo
    h = h - skin * hd(h, P['skin_h']) * 0.4
    C = C + skin * (P['skin_c'] - C) * P['skin_pull']

    # brilho da pele: tirar (fosco) ou manter como reflexo (Berkofsky/Laxton)
    sh = skin * ss(0.72, 0.95, L)
    if P['shine'] < 0:
        C = C * (1 + 0.8 * P['shine'] * sh); L = L + 0.10 * P['shine'] * sh
    else:
        C = C * (1 - 0.5 * P['shine'] * sh)                  # reflexo limpo, sem laranja
        L = L + 0.04 * P['shine'] * sh

    # cores do cenário
    g = bell(h, 135, 32) * ns
    h = h + g * P['green_dh']; C = C * (1 - (1 - P['green_c']) * g)
    bl = bell(h, 255, 30) * ns
    h = h + bl * P['blue_dh']; C = C * (1 - (1 - P['blue_c']) * bl)
    cy = bell(h, 205, 25) * ns
    C = C * (1 + (P['cyan_c'] - 1) * cy)

    C0 = C.copy()                      # croma antes da saturação: decide o que é quase neutro
    C = C * (P['sat'] + (P['skin_sat'] - P['sat']) * keep)

    # path to white: quase-neutros claros viram neutros
    near_neutral = 1 - ss(0.035, 0.075, C0)
    hi = ss(0.58, 0.92, L)
    C = C * (1 - P['hi_neutral'] * hi * near_neutral * (1 - skin))
    C = C * (1 - 0.6 * ss(0.90, 1.10, L))

    hr = np.radians(h)
    return from_lab(np.stack([L, C * np.cos(hr), C * np.sin(hr)], -1))

def tint(out, P):
    lab = to_lab(np.clip(out, 0, 1) ** 2.4)
    C = np.hypot(lab[..., 1], lab[..., 2]); h = np.degrees(np.arctan2(lab[..., 2], lab[..., 1])) % 360
    prot = 1 - np.exp(-(hd(h, 40) / 48) ** 2) * ss(0.004, 0.03, C)
    y = out @ LW
    return out + (prot * (1 - ss(0.05, 0.38, y)))[..., None] * np.array(P['sh_tint']) \
               + (prot * bell(y, 0.45, 0.18))[..., None] * np.array(P['mid_tint']) \
               + (prot * ss(0.65, 1.0, y))[..., None] * np.array(P['hi_tint'])

def gamut_soft(lin):
    # cor fora do gamut (canal negativo): desatura em direção à luminância, sem corte seco
    Y = np.maximum(lin @ LW, 1e-6)[..., None]
    mn = lin.min(-1, keepdims=True)
    k = np.where(mn < 0.02 * Y, (Y - 0.02 * Y) / np.maximum(Y - mn, 1e-6), 1.0)
    # transição suave: comprime só a parte que passa do limiar
    return Y + (lin - Y) * np.minimum(k, 1.0)

def gamut_soft_scene(g, ts):
    x = g + ts.off
    return gamut_soft(x) - ts.off

def finish(sc, P):
    g = grade(sc, P)
    ts = Tonescale(**P['ts'])
    out = render(gamut_soft_scene(g, ts), ts) ** (1 / 2.4)
    return np.clip(tint(out, P), 0, 1)

def look(enc, P):
    return finish(to_scene(np.clip(enc, 0, 1)), P)

def look_applelog(p, P):
    return finish(np.maximum(applelog_to_lin(p) @ M2020_709.T, 0), P)
