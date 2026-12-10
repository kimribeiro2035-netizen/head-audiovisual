"""LUT pele negra v3 (VMF): look acinzentado, brancos neutros, pele com cor, olheira aberta.

Método (estudo de jedypod/open-display-transform e EaryChow/AgX):
1. Rec.709 do iPhone -> linear de display -> linear de CENA, pela inversa da tonescale
   hiperbólica do OpenDRT (norma = hypot(rgb)/sqrt3, razões RGB preservadas).
2. Ajustes feitos em cena (como LinearGrade/ZoneGrade):
   - zone grade só na zona escura da pele (olheira), mais croma e matiz de volta para a pele;
   - purity: croma geral baixo (acinzentado), pele protegida;
   - path to white: o que é quase neutro nos altos vai para o neutro (fim do branco amarelo).
3. Nova tonescale OpenDRT (cinza médio fixo, offset positivo e toe) -> Rec.709 2.4.
"""
import numpy as np

M1 = np.array([[0.4122214708, 0.5363325363, 0.0514459929],
               [0.2119034982, 0.6806995451, 0.1073969566],
               [0.0883024619, 0.2817188376, 0.6299787005]])
M2 = np.array([[0.2104542553, 0.7936177850, -0.0040720468],
               [1.9779984951, -2.4285922050, 0.4505937099],
               [0.0259040371, 0.7827717662, -0.8086757660]])
M1i, M2i = np.linalg.inv(M1), np.linalg.inv(M2)
LW = np.array([0.2126, 0.7152, 0.0722])

def to_lab(lin): return np.cbrt(lin @ M1.T) @ M2.T
def from_lab(lab): return ((lab @ M2i.T) ** 3) @ M1i.T
def ss(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def hd(h, c): return (h - c + 180) % 360 - 180
def bell(x, c, w): return np.exp(-((x - c) / w) ** 2)

# ---------------- tonescale do OpenDRT (SDR, 100 nits) ----------------
class Tonescale:
    def __init__(self, con, toe, off, Lg=10.0, sh=0.5, Lp=100.0):
        self.con, self.toe, self.off = con, toe, off
        x1 = 2 ** (6 * sh + 4); y1 = Lp / 100
        self.x0 = 0.18 + off
        y0 = Lg / 100
        s0 = self.toe_inv(y0)
        s10 = self.x0 * (s0 ** (-1 / con) - 1)
        m1 = y1 / (x1 / (x1 + s10)) ** con
        self.m2 = self.toe_inv(m1)
        self.s = self.x0 * ((s0 / self.m2) ** (-1 / con) - 1)
    def toe_fwd(self, x):
        return x if self.toe == 0 else x * x / (x + self.toe)
    def toe_inv(self, y):
        return y if self.toe == 0 else (y + np.sqrt(y * (4 * self.toe + y))) / 2
    def fwd(self, x):  # cena (já com offset) -> display linear
        x = np.maximum(x, 0)
        t = (x / (x + self.s)) ** self.con
        return self.toe_fwd(t * self.m2)
    def inv(self, y):  # display linear -> cena
        t = np.clip(self.toe_inv(np.clip(y, 0, 0.9999)) / self.m2, 0, 0.99999)
        u = t ** (1 / self.con)
        return self.s * u / (1 - u)   # cena com offset

TS_IN = Tonescale(con=1.4, toe=0.003, off=0.005)          # como o iPhone entrega
LOOKS = {
    # acinzentado, branco neutro, pele com cor: o pedido
    "Cinza": dict(ts=dict(con=1.32, toe=0.006, off=0.012, Lg=10.5),
                  sat=0.52, skin_sat=1.0, skin_c=0.068, hi_neutral=1.0, hi_cool=0.006,
                  eye_lift=0.8, eye_c=0.058, sh_tint=(-0.004, 0.0, 0.004)),
    # mesma base, um pouco mais de cor e contraste
    "Cinza_Medio": dict(ts=dict(con=1.42, toe=0.005, off=0.010, Lg=10.0),
                        sat=0.66, skin_sat=1.0, skin_c=0.070, hi_neutral=1.0, hi_cool=0.004,
                        eye_lift=0.75, eye_c=0.06, sh_tint=(-0.006, 0.0, 0.006)),
    # bem dessaturado, quase prata, pele ainda com cor
    "Prata": dict(ts=dict(con=1.28, toe=0.008, off=0.014, Lg=10.5),
                  sat=0.32, skin_sat=0.92, skin_c=0.062, hi_neutral=1.0, hi_cool=0.008,
                  eye_lift=0.85, eye_c=0.054, sh_tint=(-0.006, 0.0, 0.008)),
}

def grade_scene(rgb_s, P):
    """Ajustes em linear de cena."""
    lab = to_lab(rgb_s)
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    C = np.hypot(a, b); h = np.degrees(np.arctan2(b, a)) % 360

    hue_skin = np.exp(-(hd(h, 42) / 20) ** 2)
    skin = hue_skin * ss(0.015, 0.035, C) * (1 - ss(0.18, 0.26, C)) * ss(0.10, 0.25, L)
    ns = 1 - skin

    # olheira: zona escura da pele (L de cena ~0.22-0.42), croma baixo, matiz arroxeada
    eye = np.exp(-(hd(h, 38) / 22) ** 2) * ss(0.015, 0.03, C) * (1 - ss(0.07, 0.11, C)) \
          * bell(L, 0.37, 0.10)
    #   ZoneGrade: +exposição só nessa zona (em L de Oklab, ~cubo da luz)
    L = L * 2 ** (P["eye_lift"] * eye / 3)
    #   matiz de volta para a pele e croma de pele (tira o cinza/roxo)
    h = h - eye * hd(h, 44) * 0.7
    C = C + eye * np.clip(P["eye_c"] - C, 0, None) * 0.8

    # pele: matiz estável em ~44, croma normalizado
    h = h - skin * hd(h, 44) * 0.4
    C = C + skin * (P["skin_c"] - C) * 0.35

    # purity: acinzentado fora da pele, pele quase intacta
    warm = 0.85 * np.exp(-(hd(h, 40) / 30) ** 2) * ss(0.008, 0.02, C)   # tons quentes escuros (barba, sobrancelha, borda da pele)
    keep = np.maximum(np.maximum(skin, eye), warm)
    C = C * (P["sat"] + (P["skin_sat"] - P["sat"]) * keep)

    # path to white: quase-neutros nos altos viram neutros (branco sem amarelo)
    near_neutral = 1 - ss(0.035, 0.075, C)
    hi = ss(0.58, 0.92, L)
    C = C * (1 - P["hi_neutral"] * hi * near_neutral * (1 - skin))
    # tudo o que é muito claro perde croma (como a purity compression do OpenDRT)
    C = C * (1 - 0.6 * ss(0.90, 1.10, L))

    hr = np.radians(h)
    return from_lab(np.stack([L, C * np.cos(hr), C * np.sin(hr)], -1))

def render(rgb_s, ts):
    x = np.maximum(rgb_s + ts.off, 0)          # offset no RGB antes da norma (OpenDRT)
    n = np.sqrt((x ** 2).sum(-1)) / np.sqrt(3)
    r = x / np.maximum(n, 1e-8)[..., None]
    d = ts.fwd(n)[..., None] * r
    # ratios podem passar de 1 em cor saturada: compressão suave do máximo
    mx = d.max(-1, keepdims=True)
    d = d / np.maximum(mx, 1.0)
    return np.clip(d, 0, 1)

def to_scene(enc):
    d = np.clip(enc, 0, 1) ** 2.4
    n = np.sqrt((d ** 2).sum(-1)) / np.sqrt(3)
    r = d / np.maximum(n, 1e-8)[..., None]
    return TS_IN.inv(n)[..., None] * r - TS_IN.off

def look(enc, P, strength=1.0):
    src = np.clip(enc, 0, 1)
    sc = to_scene(src)
    sc = grade_scene(sc, P)
    disp = render(sc, Tonescale(**P["ts"]))
    out = disp ** (1 / 2.4)
    # tinta leve: sombras levemente frias, altos neutros-frios
    out = tint(out, P)
    out = np.clip(out, 0, 1)
    return src + (out - src) * strength

def tint(out, P):
    # sombras levemente frias e altos neutros-frios, nunca perto da pele
    lab = to_lab(np.clip(out, 0, 1) ** 2.4)
    C = np.hypot(lab[..., 1], lab[..., 2]); h = np.degrees(np.arctan2(lab[..., 2], lab[..., 1])) % 360
    prot = 1 - np.exp(-(hd(h, 40) / 35) ** 2) * ss(0.006, 0.018, C)
    y = out @ LW
    return out + (prot * (1 - ss(0.05, 0.35, y)))[..., None] * np.array(P["sh_tint"]) \
               + (prot * ss(0.7, 1.0, y))[..., None] * np.array([-P["hi_cool"], 0, P["hi_cool"]])

def identity_check(enc):
    sc = to_scene(enc)
    return render(sc, TS_IN) ** (1 / 2.4)

# Apple Log
R0, Rt, CC, BETA, GAMMA, DELTA = -0.05641088, 0.01, 47.28711236, 0.00964052, 0.08550479, 0.69336945
PT = CC * (Rt - R0) ** 2
def applelog_to_lin(p):
    return np.where(p >= PT, 2 ** ((p - DELTA) / GAMMA) - BETA, np.sqrt(np.maximum(p, 0) / CC) + R0)
M2020_709 = np.array([[1.6605, -0.5876, -0.0728], [-0.1246, 1.1329, -0.0083], [-0.0182, -0.1006, 1.1187]])
def look_applelog(p, P):
    sc = np.maximum(applelog_to_lin(p) @ M2020_709.T, 0)   # Apple Log já é linear de cena
    sc = grade_scene(sc, P)
    disp = render(sc, Tonescale(**P["ts"]))
    out = disp ** (1 / 2.4)
    out = tint(out, P)
    return np.clip(out, 0, 1)

def write_cube(path, fn, n=33, title="LUT"):
    t = np.linspace(0, 1, n)
    b, g, r = np.meshgrid(t, t, t, indexing="ij")
    grid = np.stack([r, g, b], -1).reshape(-1, 3)
    out = np.clip(fn(grid), 0, 1)
    with open(path, "w") as f:
        f.write(f'TITLE "{title}"\nLUT_3D_SIZE {n}\nDOMAIN_MIN 0.0 0.0 0.0\nDOMAIN_MAX 1.0 1.0 1.0\n')
        f.write("\n".join(f"{p[0]:.6f} {p[1]:.6f} {p[2]:.6f}" for p in out) + "\n")
