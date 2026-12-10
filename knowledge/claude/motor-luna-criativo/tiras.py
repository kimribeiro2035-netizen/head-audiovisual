"""Tiras REF × RÉPLICA quadro a quadro (para medir transições).
uso: python3 tiras.py ref.mp4 replica.mp4 saida.jpg q0:q1[,q0:q1...] [--recorte 0,0,1080,1250] [--largura 150]"""
import sys, cv2, numpy as np, argparse
ap = argparse.ArgumentParser(); ap.add_argument("ref"); ap.add_argument("rep"); ap.add_argument("saida"); ap.add_argument("faixas")
ap.add_argument("--recorte", default="0,0,1080,1250"); ap.add_argument("--largura", type=int, default=150)
a = ap.parse_args(); x, y, w, h = map(int, a.recorte.split(","))
def quadros(path, idx):
    c = cv2.VideoCapture(path); out = {}; i = 0; alvo = set(idx)
    while len(out) < len(alvo):
        ok, f = c.read()
        if not ok: break
        if i in alvo:
            f = cv2.resize(f, (1080, 1920))[y:y + h, x:x + w]
            f = cv2.resize(f, (a.largura, int(h * a.largura / w)))
            cv2.putText(f, str(i), (3, 14), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 255, 255), 1)
            out[i] = f
        i += 1
    return out
linhas = []
for fx in a.faixas.split(","):
    q0, q1 = map(int, fx.split(":")); idx = list(range(q0, q1))
    R, P = quadros(a.ref, idx), quadros(a.rep, idx)
    vazio = np.zeros_like(next(iter(R.values())))
    linhas.append(np.hstack([R.get(i, vazio) for i in idx])); linhas.append(np.hstack([P.get(i, vazio) for i in idx]))
    linhas.append(np.full((6, linhas[-1].shape[1], 3), 60, np.uint8))
L = max(l.shape[1] for l in linhas)
linhas = [np.pad(l, ((0, 0), (0, L - l.shape[1]), (0, 0))) for l in linhas]
cv2.imwrite(a.saida, np.vstack(linhas), [cv2.IMWRITE_JPEG_QUALITY, 85]); print(a.saida)
