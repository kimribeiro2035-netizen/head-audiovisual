import numpy as np, subprocess, sys
sys.path.insert(0,'/home/claude/lut')
from look4 import *
A,B,Cc=0.17883277,0.28466892,0.55991073
def hlg_inv(e):
    e=np.clip(e,0,1)
    return np.where(e<=0.5, e*e/3, (np.exp((e-Cc)/A)+B)/12)
GREY=0.18/0.0481   # BT.2408: cinza 18% fica em ~38% de sinal HLG
def hlg_to_scene(e, gain=1.0):
    return np.maximum(hlg_inv(e) @ M2020_709.T, -0.02) * GREY * gain
def read_frame(path_or_video, t=None, w=720):
    if t is None:
        cmd=['ffmpeg','-v','error','-i',path_or_video,'-f','rawvideo','-pix_fmt','rgb48le','-']
    else:
        cmd=['ffmpeg','-v','error','-ss',str(t),'-i',path_or_video,'-frames:v','1','-vf',f'scale=w={w}:h=-2:in_color_matrix=bt2020:in_range=tv:flags=bicubic','-f','rawvideo','-pix_fmt','rgb48le','-']
    raw=subprocess.run(cmd,capture_output=True,check=True).stdout
    a=np.frombuffer(raw,np.uint16).astype(np.float32)/65535
    h=a.size//(3*w); return a.reshape(h,w,3)
NEUTRO={**BASE, 'sat':1.0,'skin_pull':0.0,'eye_lift':0.0,'eye_c':0,'shine':0.0,'hi_neutral':0.0,
        'ts':dict(con=1.4, toe=0.003, off=0.005, Lg=10.0)}
"""Color da cena IMG_0279 (HLG do iPhone) -> Rec.709 SDR. VMF.
Base: motor v4 (luz de cena -> Oklab -> tonescale OpenDRT). Máscaras medidas nesta cena:
pele com matiz ~31-35 em Oklab de cena (mais avermelhada que o outro clipe) e listras vermelhas na mesma faixa,
separadas pelo croma.
Regras do usuário: branco neutro, pele rica sem laranja, olheira aberta, look de filme.
"""
import numpy as np, sys
sys.path.insert(0, '/home/claude/cena')


P = dict(
    expo=-0.6, skin_expo=-0.6, zone_lift=0.55,
    skin_h=35, skin_c=0.076,
    eye_lift=0.0,
    red_h=22, red_c=0.97, red_dense=0.10,
    green_dh=8, green_c=0.82,
    sat=1.0,
    ts=dict(con=1.68, toe=0.006, off=0.008, Lg=10.0, sh=-0.30), white=1.0,
    sh_tint=(-0.016, 0.003, 0.013), hi_tint=(-0.004, 0.0, 0.005),
)

def grade_natal(sc, P=P):
    lab = to_lab(sc)
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    C = np.hypot(a, b); h = np.degrees(np.arctan2(b, a)) % 360

    # máscaras largas e suaves: o HEVC varia o croma de bloco em bloco, máscara estreita vira bloco na pele
    skin = np.exp(-(hd(h, 36) / 18) ** 2) * ss(0.012, 0.045, C) * (1 - ss(0.085, 0.13, C)) \
           * ss(0.10, 0.30, L) * (1 - ss(0.95, 1.2, L))
    eye = np.exp(-(hd(h, 34) / 26) ** 2) * ss(0.004, 0.035, C) * (1 - ss(0.07, 0.11, C)) * bell(L, 0.33, 0.14)
    red = np.exp(-(hd(h, 26) / 16) ** 2) * ss(0.10, 0.16, C)
    green = bell(h, 140, 35) * ss(0.02, 0.05, C)
    keep = np.maximum(skin, eye)

    # zone grade só por luz (não depende de cor: não cria bloco no HEVC): abre sombra e meio-tom,
    # onde ficam olho, olheira e sombra do boné
    L = L * 2 ** (P['zone_lift'] * bell(L, 0.36, 0.12) / 3)

    # exposição: a cena está clara; a pele desce menos
    L = L * 2 ** ((P['expo'] + (P['skin_expo'] - P['expo']) * keep) / 3)

    # olheira: zone grade, matiz e croma de pele
    L = L * 2 ** (P['eye_lift'] * eye / 3)
    h = h - eye * hd(h, P['skin_h']) * 0.5
    C = C + eye * np.clip(0.05 - C, 0, None) * 0.7

    # sombras da pele abertas (o contraste de filme não pode fechar o olho)

    # pele: rica, sem laranja
    h = h - skin * hd(h, P['skin_h']) * 0.3
    C = C + skin * (P['skin_c'] - C) * 0.4
    shine = skin * ss(0.80, 1.0, L)
    C = C * (1 - 0.25 * shine); L = L - 0.04 * shine

    # vermelhos do Natal: carmim (não laranja), densos, sem estourar
    h = h - red * hd(h, P['red_h']) * 0.5
    C = C * (1 - (1 - P['red_c']) * red)
    L = L * (1 - P['red_dense'] * red)

    # verde da árvore e da guirlanda: esmeralda mais fundo
    h = h + green * P['green_dh'] * (1 - keep)
    C = C * (1 - (1 - P['green_c']) * green)
    L = L * (1 - 0.04 * green)

    # saturação geral; pele e olheira poupadas
    C0 = C.copy()
    C = C * (P['sat'] + (1 - P['sat']) * keep)

    # branco neutro: quase-neutros claros (teto, regata, piso creme) perdem o creme
    near_neutral = (1 - ss(0.035, 0.07, C0)) * (1 - skin)
    C = C * (1 - 0.85 * near_neutral * ss(0.75, 1.05, L))
    C = C * (1 - 0.6 * ss(1.25, 1.6, L))

    hr = np.radians(h)
    return from_lab(np.stack([L, C * np.cos(hr), C * np.sin(hr)], -1))

def tint_natal(out, P=P):
    lab = to_lab(np.clip(out, 0, 1) ** 2.4)
    C = np.hypot(lab[..., 1], lab[..., 2]); h = np.degrees(np.arctan2(lab[..., 2], lab[..., 1])) % 360
    prot = 1 - np.exp(-(hd(h, 38) / 40) ** 2) * ss(0.004, 0.03, C)
    y = out @ LW
    return out + (prot * (1 - ss(0.05, 0.35, y)))[..., None] * np.array(P['sh_tint']) \
               + (prot * ss(0.7, 1.0, y))[..., None] * np.array(P['hi_tint'])

def color(e_hlg, P=P):
    sc = hlg_to_scene(e_hlg)
    g = grade_natal(sc, P)
    ts = Tonescale(**P['ts'])
    lin = render(gamut_soft_scene(g, ts), ts)
    # ombro de filme: o branco do teto para em ~0.93 (cópia de cinema), sem degrau
    y = np.maximum(lin @ LW, 1e-6)
    w = P['white'] ** 2.4; k = 0.62
    yc = np.where(y < k, y, k + (w - k) * np.tanh((y - k) / (w - k)))
    lin = lin * (yc / y)[..., None]
    out = np.clip(lin, 0, 1) ** (1 / 2.4)
    return np.clip(tint_natal(out, P), 0, 1)
