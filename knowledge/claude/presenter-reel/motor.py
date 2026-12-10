"""Presenter-reel: edita sozinho um clipe cru de pessoa falando para a câmera.

Efeitos: palavras atrás da cabeça (com letras piscando), faixa de ícones em vidro,
contador em cartão de vidro, zoom in/out, assinatura e efeitos sonoros.

uso:
  python3 motor.py bruto.mp4 plano.json saida.mp4 [--marca marcas/vmf.json]
  python3 motor.py bruto.mp4 --auto palavras.json saida.mp4   (plano automático simples)
"""
import argparse, json, math, os, subprocess, sys, hashlib
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.environ.get("REEL_ASSETS", os.path.join(AQUI, "assets"))
W, H, FPS, SR = 1080, 1920, 30, 48000


# ---------------------------------------------------------------- utilidades
def hexrgb(h):
    h = h.lstrip("#"); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

def ease_out(x): x = min(max(x, 0), 1); return 1 - (1 - x) ** 3
def ease_io(x): x = min(max(x, 0), 1); return x * x * (3 - 2 * x)
def back_out(x, s=1.9):
    x = min(max(x, 0), 1); x -= 1; return x * x * ((s + 1) * x + s) + 1

def fonte(arq, tam, eixos):
    p = arq if os.path.isabs(arq) else os.path.join(RAIZ, "fonts", arq)
    f = ImageFont.truetype(p, tam)
    try:
        nomes = [a["name"].decode() if isinstance(a["name"], bytes) else a["name"]
                 for a in f.get_variation_axes()]
        f.set_variation_by_axes([eixos.get(n, a["default"]) for n, a in
                                 zip(nomes, f.get_variation_axes())])
    except Exception:
        pass
    return f

def sobre(base, rgba, x, y, alpha_extra=1.0):
    """compõe rgba (h,w,4 float 0..1) sobre base (H,W,3 float) em x,y (pode sair da tela)."""
    h, w = rgba.shape[:2]
    x0, y0, x1, y1 = max(x, 0), max(y, 0), min(x + w, base.shape[1]), min(y + h, base.shape[0])
    if x1 <= x0 or y1 <= y0: return
    s = rgba[y0 - y:y1 - y, x0 - x:x1 - x]
    a = s[..., 3:4] * alpha_extra
    base[y0:y1, x0:x1] = base[y0:y1, x0:x1] * (1 - a) + s[..., :3] * a

def pil_rgba(im):
    return np.asarray(im.convert("RGBA"), np.float32) / 255.0

_mask_cache = {}
def ret_arredondado(w, h, r):
    k = (w, h, r)
    if k not in _mask_cache:
        m = Image.new("L", (w * 4, h * 4), 0)
        ImageDraw.Draw(m).rounded_rectangle([0, 0, w * 4 - 1, h * 4 - 1], r * 4, fill=255)
        _mask_cache[k] = np.asarray(m.resize((w, h), Image.LANCZOS), np.float32)[..., None] / 255
    return _mask_cache[k]

def vidro(base, x, y, w, h, r, alpha=1.0, claro=0.10, borda=0.42):
    """vidro fosco: desfoca o que está atrás, clareia e põe borda clara."""
    x0, y0 = max(x, 0), max(y, 0); x1, y1 = min(x + w, W), min(y + h, H)
    if x1 <= x0 or y1 <= y0 or alpha <= 0: return
    pad = 40
    X0, Y0, X1, Y1 = max(x0 - pad, 0), max(y0 - pad, 0), min(x1 + pad, W), min(y1 + pad, H)
    reg = cv2.GaussianBlur(base[Y0:Y1, X0:X1], (0, 0), 20)[y0 - Y0:y1 - Y0, x0 - X0:x1 - X0]
    reg = reg * 0.78 + claro
    # brilho de cima para baixo
    gy = np.linspace(0.10, 0.0, h, dtype=np.float32)[y0 - y:y1 - y, None, None]
    reg = np.clip(reg + gy, 0, 1)
    m = ret_arredondado(w, h, r)[y0 - y:y1 - y, x0 - x:x1 - x]
    a = m * alpha
    base[y0:y1, x0:x1] = base[y0:y1, x0:x1] * (1 - a) + reg * a
    # borda
    bm = Image.new("L", (w * 4, h * 4), 0)
    ImageDraw.Draw(bm).rounded_rectangle([2, 2, w * 4 - 3, h * 4 - 3], r * 4, outline=255, width=6)
    bm = np.asarray(bm.resize((w, h), Image.LANCZOS), np.float32)[y0 - y:y1 - y, x0 - x:x1 - x, None] / 255
    ab = bm * borda * alpha
    base[y0:y1, x0:x1] = base[y0:y1, x0:x1] * (1 - ab) + ab


# ---------------------------------------------------------------- recorte da pessoa
class Recorte:
    """máscara da pessoa e caixa da cabeça para cada quadro (pré-passada)."""
    def __init__(self, frames_lr):
        import mediapipe as mp
        from mediapipe.tasks.python import vision, BaseOptions
        mod = os.path.join(RAIZ, "models", "selfie_multiclass_256x256.tflite")
        seg = vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(
            base_options=BaseOptions(model_asset_path=mod),
            running_mode=vision.RunningMode.VIDEO, output_confidence_masks=True))
        self.pessoa, self.cabeca = [], []
        prev = None
        for i, fr in enumerate(frames_lr):
            r = seg.segment_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=fr),
                                      int(i * 1000 / FPS))
            cm = [m.numpy_view().squeeze() for m in r.confidence_masks]
            p = 1 - cm[0]
            p = p if prev is None else 0.65 * p + 0.35 * prev
            prev = p
            self.pessoa.append((p * 255).astype(np.uint8))
            hd = (cm[1] + cm[3]) > 0.5
            ys, xs = np.nonzero(hd)
            if len(ys) > 50:
                sx, sy = W / fr.shape[1], H / fr.shape[0]
                self.cabeca.append((xs.min() * sx, ys.min() * sy, xs.max() * sx, ys.max() * sy))
            else:
                self.cabeca.append(None)
        seg.close()
        # preenche e suaviza a caixa da cabeça
        ok = [c for c in self.cabeca if c]
        med = tuple(np.median(np.array(ok), 0)) if ok else (W * .3, H * .1, W * .7, H * .35)
        self.cabeca = [c or med for c in self.cabeca]
        arr = np.array(self.cabeca)
        k = 9
        pad = np.pad(arr, ((k // 2, k // 2), (0, 0)), mode="edge")
        self.cabeca = [tuple(np.median(pad[i:i + k], 0)) for i in range(len(arr))]
        self.cabeca_media = tuple(np.median(arr, 0))

    def mascara(self, i, guia):
        """máscara refinada em resolução cheia, guiada pelos pixels do quadro."""
        m = self.pessoa[min(i, len(self.pessoa) - 1)].astype(np.float32) / 255
        hw, hh = W // 2, H // 2
        m = cv2.resize(m, (hw, hh), interpolation=cv2.INTER_LINEAR)
        g = cv2.resize(guia, (hw, hh), interpolation=cv2.INTER_AREA)
        try:
            m = cv2.ximgproc.guidedFilter(g, m, 6, 1e-3)
        except Exception:
            pass
        m = np.clip((m - 0.30) / 0.40, 0, 1)
        m = cv2.resize(m, (W, H), interpolation=cv2.INTER_LINEAR)
        return m[..., None]


# ---------------------------------------------------------------- zoom
class Zoom:
    def __init__(self, lista, ancora):
        self.l = lista; self.ax, self.ay = ancora
    def escala(self, t):
        s = 1.0
        for z in self.l:
            de, ate, e = z["de"], z["ate"], z.get("escala", 1.12)
            rampa = z.get("rampa", 0.35)
            if de - 0.01 <= t <= ate + rampa:
                k = ease_io((t - de) / rampa) * (1 - ease_io((t - ate) / rampa))
                s = max(s, 1 + (e - 1) * k)
        return s
    def matriz(self, t):
        s = self.escala(t)
        return np.float32([[s, 0, self.ax * (1 - s)], [0, s, self.ay * (1 - s)]]), s
    def ponto(self, t, x, y):
        M, _ = self.matriz(t)
        return M[0, 0] * x + M[0, 2], M[1, 1] * y + M[1, 2]


# ---------------------------------------------------------------- palavra grande
class Palavra:
    def __init__(self, ev, marca, rec, zoom):
        self.ev = ev
        self.de, self.ate = ev["de"], ev["ate"]
        self.texto = ev["palavra"]
        self.linha = ev.get("linha", "")
        self.pos = ev.get("pos", "atras")
        seed = int(hashlib.md5(self.texto.encode()).hexdigest()[:8], 16)
        rng = np.random.default_rng(seed)
        tam = ev.get("tamanho", 270)
        largura_max = W * 0.92
        while True:
            f = fonte(marca["fonte_titulo"], tam, marca["eixos_titulo"])
            if f.getlength(self.texto) <= largura_max or tam < 90: break
            tam -= 8
        self.f = f
        asc, desc = f.getmetrics()
        tw = int(f.getlength(self.texto)) + 40
        th = asc + desc + 40
        # máscara de cada letra (para piscar uma a uma)
        self.letras = []
        for i, ch in enumerate(self.texto):
            if ch == " ": continue
            m = Image.new("L", (tw, th), 0)
            x = f.getlength(self.texto[:i])
            ImageDraw.Draw(m).text((20 + x, 20), ch, font=f, fill=255)
            self.letras.append(np.asarray(m, np.float32) / 255)
        # cada letra começa a piscar num momento
        n = len(self.letras)
        self.t0 = rng.uniform(0, 0.32, n)
        self.pisca = rng.uniform(0, 1, (n, 64))
        # degradê vertical
        cores = [np.array(hexrgb(c), np.float32) / 255 for c in marca["degrade_titulo"]]
        ys = np.linspace(0, 1, th)
        grad = np.zeros((th, 3), np.float32)
        seg = len(cores) - 1
        for j, y in enumerate(ys):
            k = min(int(y * seg), seg - 1); u = y * seg - k
            grad[j] = cores[k] * (1 - u) + cores[k + 1] * u
        self.grad = np.broadcast_to(grad[:, None, :], (th, tw, 3)).copy()
        self.tw, self.th = tw, th
        # linha pequena em cima
        self.fl = fonte(marca["fonte_texto"], ev.get("tamanho_linha", 60), {"Weight": 500})
        # posição
        cab = rec.cabeca[min(int(self.de * FPS), len(rec.cabeca) - 1)]
        x0, y0, x1, y1 = cab
        hx0, hy0 = zoom.ponto(self.de, x0, y0); hx1, hy1 = zoom.ponto(self.de, x1, y1)
        if "y" in ev:
            cy = ev["y"] * H
        elif self.pos == "atras":
            cy = hy0 + 0.30 * (hy1 - hy0)
        elif self.pos == "baixo":
            cy = H * 0.66
        else:
            cy = H * 0.40
        cy = max(cy, H * 0.12 + th / 2)
        self.x = int(W / 2 - tw / 2)
        self.atras = self.pos == "atras"
        if self.atras and "y" not in ev:
            cy = self._melhor_altura(rec, zoom, cy, hy0, hy1)
        self.y = int(cy - th / 2)

    def _melhor_altura(self, rec, zoom, cy_padrao, hy0, hy1):
        """procura a altura em que a cabeça cobre só um pedaço da palavra (~22%)."""
        i = min(int((self.de + 0.3) * FPS), len(rec.pessoa) - 1)
        m = cv2.resize(rec.pessoa[i].astype(np.float32) / 255, (W // 4, H // 4))
        M, _ = zoom.matriz(self.de + 0.3)
        M4 = M.copy(); M4[:, 2] /= 4
        m = cv2.warpAffine(m, M4, (W // 4, H // 4))
        letras = cv2.resize(np.maximum.reduce(self.letras), (self.tw // 4, self.th // 4))
        tot = letras.sum() + 1e-6
        x4 = self.x // 4
        melhor, nota_m, occ_m = cy_padrao, 9e9, 1.0
        for cy in np.arange(H * 0.12 + self.th / 2, H * 0.60, 12):
            y4 = int((cy - self.th / 2) / 4)
            jan = m[y4:y4 + letras.shape[0], x4:x4 + letras.shape[1]]
            if jan.shape != letras.shape: continue
            occ = float((jan * letras).sum() / tot)
            nota = abs(occ - 0.22) * 4 + abs(cy - (hy0 + 0.25 * (hy1 - hy0))) / H
            if nota < nota_m: melhor, nota_m, occ_m = cy, nota, occ
        self.oclusao = occ_m
        if occ_m > 0.45:  # a pessoa tapa demais: vai para a frente, embaixo
            self.atras = False
            return H * 0.64
        return melhor

    def ativo(self, t): return self.de - 0.15 <= t <= self.ate + 0.05

    def envelope(self, t):
        return ease_io((t - self.de + 0.15) / 0.3) * (1 - ease_io((t - self.ate + 0.25) / 0.3))

    def medir_fundo(self, quadro):
        y0, y1 = max(self.y, 0), min(self.y + self.th, H)
        reg = quadro[y0:y1, max(self.x, 0):min(self.x + self.tw, W)]
        lum = float((reg[..., 0] * .3 + reg[..., 1] * .59 + reg[..., 2] * .11).mean()) / 255
        self.escurecer = float(np.clip((lum - 0.45) * 0.9, 0, 0.38))

    def desenhar(self, base, t):
        if not self.ativo(t): return
        dt = t - self.de
        alfa = np.zeros((self.th, self.tw), np.float32)
        for i, lm in enumerate(self.letras):
            u = dt - self.t0[i]
            if u < 0: continue
            if u < 0.20:  # pisca: liga e desliga com chance crescente
                q = self.pisca[i, int(u * FPS) % 64]
                if q > u / 0.20 * 0.9 + 0.1: continue
                a = 0.55 if q > 0.5 else 1.0
            else:
                a = 1.0
            np.maximum(alfa, lm * a, out=alfa)
        sai = (t - (self.ate - 0.22)) / 0.22
        s_alfa, borrar, escala = 1.0, 0, 1.0
        if sai > 0:
            s_alfa = 1 - ease_io(sai); borrar = 1 + 14 * sai; escala = 1 + 0.06 * sai
        sobe = (1 - ease_out(dt / 0.35)) * 18
        rgba = np.dstack([self.grad, alfa])
        # sombra macia para separar do fundo
        sh = np.clip(cv2.GaussianBlur(alfa, (0, 0), 10) * 0.6 + cv2.GaussianBlur(alfa, (0, 0), 34) * 0.45, 0, 0.85)
        sombra = np.dstack([np.zeros_like(self.grad), sh])
        if borrar:
            k = borrar
            rgba = cv2.GaussianBlur(rgba, (0, 0), k); sombra = cv2.GaussianBlur(sombra, (0, 0), k)
        if escala != 1.0:
            rgba = cv2.resize(rgba, None, fx=escala, fy=escala)
            sombra = cv2.resize(sombra, None, fx=escala, fy=escala)
        ox = self.x - (rgba.shape[1] - self.tw) // 2
        oy = int(self.y + sobe) - (rgba.shape[0] - self.th) // 2
        sobre(base, sombra, ox, oy + 10, s_alfa)
        sobre(base, rgba, ox, oy, s_alfa)
        # linha pequena
        if self.linha:
            la = ease_out((dt + 0.12) / 0.25) * s_alfa
            if la > 0:
                lw = int(self.fl.getlength(self.linha)) + 30
                im = Image.new("RGBA", (lw, 110), (0, 0, 0, 0))
                d = ImageDraw.Draw(im)
                d.text((15, 14), self.linha, font=self.fl, fill=(0, 0, 0, 200), stroke_width=4, stroke_fill=(0, 0, 0, 200))
                im = im.filter(ImageFilter.GaussianBlur(7))
                ImageDraw.Draw(im).text((15, 12), self.linha, font=self.fl, fill=(255, 255, 255, 255))
                lx = self.x + 20 + int(self.tw * 0.04)
                ly = self.y - 62 + int((1 - ease_out((dt + 0.12) / 0.3)) * 14)
                sobre(base, pil_rgba(im), lx, ly, la)


# ---------------------------------------------------------------- faixa de ícones
class Icones:
    def __init__(self, ev, marca):
        self.de, self.ate = ev["de"], ev["ate"]
        self.itens = ev["itens"]
        self.y = int(ev.get("y", 0.79) * H)
        self.acento = np.array(hexrgb(marca["acento"]), np.float32) / 255
        self.img = []
        for it in self.itens:
            p = it["icone"] if os.path.isabs(it["icone"]) else os.path.join(RAIZ, "emoji", it["icone"])
            im = Image.open(p).convert("RGBA")
            self.img.append(im)
        self.cel = 176; self.gap = 26
        self.w = len(self.itens) * self.cel + (len(self.itens) + 1) * self.gap
        self.h = self.cel + 2 * self.gap

    def desenhar(self, base, t):
        if not (self.de <= t <= self.ate + 0.3): return
        ent = ease_out((t - self.de) / 0.3); sai = 1 - ease_io((t - self.ate) / 0.3)
        a = ent * sai
        x = (W - self.w) // 2; y = self.y - self.h // 2 + int((1 - ent) * 60)
        vidro(base, x, y, self.w, self.h, self.h // 2, a, claro=0.06)
        ativos = [i for i, it in enumerate(self.itens) if t >= it["em"]]
        atual = ativos[-1] if ativos else -1
        for i, (it, im) in enumerate(zip(self.itens, self.img)):
            cx = x + self.gap + i * (self.cel + self.gap) + self.cel // 2
            cy = y + self.h // 2
            foco = 1.0 if i == atual else 0.0
            c = int(self.cel * (0.86 + 0.14 * foco))
            vidro(base, cx - c // 2, cy - c // 2, c, c, c // 2, a * (0.9 if foco else 0.55),
                  claro=0.14 if foco else 0.05, borda=0.75 if foco else 0.30)
            u = t - it["em"]
            if u < 0: continue
            s = back_out(u / 0.32) * (1.08 if foco else 0.82)
            tam = max(int(124 * s), 2)
            r = pil_rgba(im.resize((tam, tam), Image.LANCZOS))
            sobre(base, r, cx - tam // 2, cy - tam // 2, a * (1 if foco else 0.75))


# ---------------------------------------------------------------- contador
def fmt_valor(v, formato, unidade=""):
    if formato == "tempo":
        v = int(round(v))
        if v >= 60:
            h, m = divmod(v, 60)
            return f"{h} h" if m == 0 else f"{h} h {m:02d}"
        return f"{int(round(v))} min"
    if formato == "moeda":
        return "R$ " + f"{int(round(v)):,}".replace(",", ".")
    if formato == "porcentagem":
        return f"{v:.0f}%"
    return f"{int(round(v)):,}".replace(",", ".") + (f" {unidade}" if unidade else "")

class Contador:
    def __init__(self, ev, marca):
        self.ev = ev; self.de, self.ate = ev["de"], ev["ate"]
        self.ft = fonte(marca["fonte_texto"], 44, {"Weight": 700})
        self.fr = fonte(marca["fonte_texto"], 34, {"Weight": 500})
        self.fv = fonte(marca["fonte_titulo"], 46, marca["eixos_titulo"])
        self.acento = hexrgb(marca["acento"]); self.neutra = hexrgb(marca["barra_neutra"])
        self.barras = ev["barras"]
        self.max = max(b["valor"] for b in self.barras)
        self.w = 900; self.h = 120 + 118 * len(self.barras)
        self.y = int(ev.get("y", 0.76) * H)

    def desenhar(self, base, t):
        if not (self.de <= t <= self.ate + 0.3): return
        ent = ease_out((t - self.de) / 0.35); sai = 1 - ease_io((t - self.ate) / 0.3)
        a = ent * sai
        x = (W - self.w) // 2; y = self.y - self.h // 2 + int((1 - ent) * 70)
        vidro(base, x, y, self.w, self.h, 44, a, claro=0.02, borda=0.35)
        im = Image.new("RGBA", (self.w, self.h), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        d.text((44, 34), self.ev.get("titulo", ""), font=self.ft, fill=(255, 255, 255, 255))
        for i, b in enumerate(self.barras):
            t0 = b.get("em", self.de + 0.25 + 0.35 * i)
            u = ease_out((t - t0) / 0.9)
            v = b["valor"] * u
            by = 112 + 118 * i
            d.text((44, by), b["rotulo"], font=self.fr, fill=(255, 255, 255, 215))
            txt = fmt_valor(v, b.get("formato", "numero"), b.get("unidade", ""))
            cor = self.acento if b.get("cor", "marca") == "marca" else self.neutra
            d.text((self.w - 44 - self.fv.getlength(txt), by - 8), txt, font=self.fv, fill=cor + (255,))
            ty = by + 52; tw = self.w - 88
            d.rounded_rectangle([44, ty, 44 + tw, ty + 20], 10, fill=(255, 255, 255, 40))
            bw = max(int(tw * (b["valor"] / self.max) * u), 0)
            if bw > 4:
                d.rounded_rectangle([44, ty, 44 + max(bw, 20), ty + 20], 10, fill=cor + (255,))
        sobre(base, pil_rgba(im), x, y, a)


# ---------------------------------------------------------------- assinatura
class Assinatura:
    def __init__(self, ev, marca):
        self.de = ev["de"]; self.ate = ev.get("ate", 999)
        self.texto = ev.get("texto", marca["assinatura"]["texto"])
        self.sub = ev.get("sub", marca["assinatura"]["sub"])
        self.f1 = fonte(marca["fonte_titulo"], 64, marca["eixos_titulo"])
        self.f2 = fonte(marca["fonte_texto"], 38, {"Weight": 500})
        self.acento = hexrgb(marca["acento"])
        self.w = int(self.f1.getlength(self.texto) + self.f2.getlength(self.sub) + 140)
        self.h = 116; self.y = int(ev.get("y", 0.84) * H)

    def desenhar(self, base, t):
        if not (self.de <= t <= self.ate): return
        ent = back_out((t - self.de) / 0.45, 1.3)
        a = min(ent, 1)
        x = (W - self.w) // 2; y = self.y + int((1 - ent) * 50)
        vidro(base, x, y, self.w, self.h, self.h // 2, a, claro=0.04, borda=0.4)
        im = Image.new("RGBA", (self.w, self.h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        d.text((48, 18), self.texto, font=self.f1, fill=self.acento + (255,))
        d.text((48 + self.f1.getlength(self.texto) + 30, 36), self.sub, font=self.f2, fill=(255, 255, 255, 230))
        sobre(base, pil_rgba(im), x, y, a)


# ---------------------------------------------------------------- som
def sfx_whoosh(d=0.5, rng=None):
    rng = rng or np.random.default_rng(1)
    n = int(SR * d); x = rng.standard_normal(n).astype(np.float32)
    t = np.arange(n) / SR
    env = np.minimum(t / (d * 0.55), 1) ** 2 * np.exp(-np.maximum(t - d * 0.55, 0) * 14)
    cut = 300 + 5000 * np.sin(np.pi * t / d) ** 2   # filtro que abre e fecha
    y = np.zeros(n, np.float32); s = 0.0
    for i in range(n):
        a = 1 - math.exp(-2 * math.pi * cut[i] / SR); s += a * (x[i] - s); y[i] = s
    y *= env; return y / (np.abs(y).max() + 1e-9)

def sfx_pop(f0=1100, f1=380, d=0.12):
    n = int(SR * d); t = np.arange(n) / SR
    f = f1 + (f0 - f1) * np.exp(-t * 40)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 32)
    return (y / np.abs(y).max()).astype(np.float32)

def sfx_tick():
    n = int(SR * 0.025); t = np.arange(n) / SR
    y = np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 260)
    return y.astype(np.float32)

def sfx_brilho(d=1.0):
    n = int(SR * d); t = np.arange(n) / SR; y = np.zeros(n)
    for k, f in enumerate([1318.5, 1760, 2637, 3520]):
        y += np.sin(2 * np.pi * f * t) * np.exp(-t * (4 + k * 1.5)) * np.minimum(t / (0.02 + 0.03 * k), 1)
    return (y / np.abs(y).max()).astype(np.float32)

def mixar_sons(plano, dur):
    trilha = np.zeros(int(SR * (dur + 2)), np.float32)
    def pos(arr, t, g):
        i = int(max(t, 0) * SR); j = min(i + len(arr), len(trilha))
        if j > i: trilha[i:j] += arr[:j - i] * g
    rng = np.random.default_rng(7)
    for ev in plano.get("palavras", []):
        pos(sfx_whoosh(0.45, rng), ev["de"] - 0.30, 0.22)
    for ev in plano.get("icones", []):
        pos(sfx_whoosh(0.35, rng), ev["de"] - 0.15, 0.12)
        for k, it in enumerate(ev["itens"]):
            pos(sfx_pop(1000 + 120 * k), it["em"], 0.28)
    for ev in plano.get("contadores", []):
        pos(sfx_whoosh(0.35, rng), ev["de"] - 0.15, 0.12)
        for i in range(len(ev["barras"])):
            t0 = ev["barras"][i].get("em", ev["de"] + 0.25 + 0.35 * i)
            for k in range(14):
                u = k / 14; tt = t0 + 0.9 * (1 - (1 - u) ** (1 / 3))
                pos(sfx_tick(), tt, 0.10)
    for z in plano.get("zoom", []):
        if z.get("som", True): pos(sfx_whoosh(0.3, rng), z["de"] - 0.12, 0.08)
    if plano.get("assinatura"):
        pos(sfx_brilho(), plano["assinatura"]["de"], 0.16)
    return trilha[:int(SR * dur)]


# ---------------------------------------------------------------- plano automático
PARADAS = set("""a o as os um uma de da do das dos e em no na nos nas para pra por com que
se sem mais muito muita é ser foi vai você voce eu ele ela isso esse essa este esta aqui ali
ao aos à às como quando onde porque mas então entao também tambem já ja só so seu sua meu minha
nosso nossa vocês voces gente tudo nada coisa vez agora""".split())

def plano_auto(palavras, dur):
    cand, ult = [], -9
    limpas = [dict(w, q=w["p"].strip(".,!?;:\"'").lower()) for w in palavras]
    for i, w in enumerate(limpas):
        if len(w["q"]) >= 6 and w["q"] not in PARADAS and w["de"] - ult >= 2.4 and w["de"] < dur - 2:
            antes = [x["p"].strip(".,!?;:") for x in limpas[max(0, i - 2):i]]
            cand.append({"de": round(w["de"] - 0.05, 2), "ate": round(min(w["de"] + 1.9, dur - 1.6), 2),
                         "palavra": w["p"].strip(".,!?;:").capitalize(),
                         "linha": " ".join(antes).lower(), "pos": "atras"})
            ult = w["de"]
    zoom = [{"de": c["de"], "ate": c["ate"] - 0.3, "escala": 1.10 if k % 2 else 1.16}
            for k, c in enumerate(cand)]
    return {"palavras": cand, "zoom": zoom, "assinatura": {"de": max(dur - 1.8, 0)}}


# ---------------------------------------------------------------- render
def ler_video(path):
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or FPS
    frames = []
    while True:
        ok, f = cap.read()
        if not ok: break
        frames.append(f)
    cap.release()
    return frames, fps

def enquadrar(f):
    h, w = f.shape[:2]
    if abs(w / h - W / H) > 0.01:  # corta no centro para 9:16
        if w / h > W / H:
            nw = int(h * W / H); x = (w - nw) // 2; f = f[:, x:x + nw]
        else:
            nh = int(w * H / W); y = (h - nh) // 2; f = f[y:y + nh]
    return cv2.resize(f, (W, H), interpolation=cv2.INTER_AREA if f.shape[1] > W else cv2.INTER_CUBIC)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("plano"); ap.add_argument("saida")
    ap.add_argument("--marca", default=os.path.join(AQUI, "marcas", "vmf.json"))
    ap.add_argument("--auto", action="store_true", help="plano é palavras.json; monta sozinho")
    ap.add_argument("--ate", type=float, default=None, help="renderiza só até este segundo (prévia)")
    a = ap.parse_args()
    marca = json.load(open(a.marca))

    brutos, fps_in = ler_video(a.video)
    dur = len(brutos) / fps_in
    n = int(dur * FPS) if a.ate is None else int(min(a.ate, dur) * FPS)
    idx = [min(int(i * fps_in / FPS), len(brutos) - 1) for i in range(n)]

    if a.auto:
        plano = plano_auto(json.load(open(a.plano))["palavras"], dur)
        json.dump(plano, open(os.path.splitext(a.saida)[0] + "_plano.json", "w"), ensure_ascii=False, indent=1)
    else:
        plano = json.load(open(a.plano))

    print(f"[1/4] {len(brutos)} quadros a {fps_in:.2f} fps, {dur:.1f} s -> {n} quadros a {FPS}", flush=True)
    quadros = [cv2.cvtColor(enquadrar(brutos[i]), cv2.COLOR_BGR2RGB) for i in idx]
    del brutos
    print("[2/4] recortando a pessoa", flush=True)
    rec = Recorte([cv2.resize(q, (W // 2, H // 2), interpolation=cv2.INTER_AREA) for q in quadros])
    x0, y0, x1, y1 = rec.cabeca_media
    zoom = Zoom(plano.get("zoom", []), ((x0 + x1) / 2, (y0 + y1) / 2 + (y1 - y0) * 0.3))

    palavras = [Palavra(ev, marca, rec, zoom) for ev in plano.get("palavras", [])]
    frente = [Icones(ev, marca) for ev in plano.get("icones", [])] + \
             [Contador(ev, marca) for ev in plano.get("contadores", [])]
    if plano.get("assinatura"): frente.append(Assinatura(plano["assinatura"], marca))
    for p in palavras:
        p.medir_fundo(quadros[min(int(p.de * FPS), len(quadros) - 1)])
        print(f"   palavra {p.texto!r}: {'atrás' if p.atras else 'frente'}, y={p.y}, "
              f"cobre {getattr(p, 'oclusao', 0):.0%}, escurece {p.escurecer:.0%}", flush=True)

    print("[3/4] desenhando", flush=True)
    tmp_v = a.saida + ".video.mp4"
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24",
                            "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264",
                            "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p", tmp_v],
                           stdin=subprocess.PIPE)
    for i, q in enumerate(quadros):
        t = i / FPS
        M, s = zoom.matriz(t)
        qf = q.astype(np.float32) / 255
        if s != 1.0:
            qf = cv2.warpAffine(qf, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        base = qf.copy()
        atras = [p for p in palavras if p.atras and p.ativo(t)]
        if atras:
            esc = max(p.escurecer * p.envelope(t) for p in atras)
            if esc > 0: base *= (1 - esc)
            for p in atras: p.desenhar(base, t)
            m = rec.mascara(i, q.astype(np.float32) / 255)
            if s != 1.0:
                m = cv2.warpAffine(m, M, (W, H), flags=cv2.INTER_LINEAR)[..., None]
            base = base * (1 - m) + qf * m
        for p in palavras:
            if not p.atras: p.desenhar(base, t)
        for o in frente: o.desenhar(base, t)
        enc.stdin.write((np.clip(base, 0, 1) * 255).astype(np.uint8).tobytes())
        if i % 60 == 0: print(f"   {i}/{n}", flush=True)
    enc.stdin.close(); enc.wait()

    print("[4/4] som e mixagem", flush=True)
    durf = n / FPS
    sons = mixar_sons(plano, durf)
    tmp_s = a.saida + ".sfx.wav"
    import wave
    with wave.open(tmp_s, "wb") as wv:
        wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(SR)
        wv.writeframes((np.clip(sons, -1, 1) * 32767).astype(np.int16).tobytes())
    filtro = ("[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,volume=1.0[v];"
              "[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0[s];"
              "[v][s]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]")
    trilha = plano.get("trilha")
    entradas = ["-i", a.video, "-i", tmp_s]
    if trilha:
        entradas += ["-i", trilha["arquivo"]]
        g = trilha.get("volume_db", -24)
        filtro = ("[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0[v0];[v0]asplit[v][vk];"
                  "[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0[s];"
                  f"[2:a]aresample=48000,volume={g}dB[m0];"
                  "[m0][vk]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[m];"
                  "[v][s][m]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", *entradas, "-i", tmp_v,
                    "-filter_complex", filtro, "-map", f"{len(entradas)//2}:v", "-map", "[a]",
                    "-t", f"{durf:.3f}", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                    "-movflags", "+faststart", a.saida], check=True)
    os.remove(tmp_v); os.remove(tmp_s)
    print("pronto:", a.saida)

if __name__ == "__main__":
    main()
