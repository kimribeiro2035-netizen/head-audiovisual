"""Rastreio de câmera por homografia (2.5D): o que é colado no cenário acompanha a câmera.

uso: python3 rastreio.py pasta_de_quadros saida.json [--regiao x0,y0,x1,y1 ...] [--sem-pessoa]

- Lê f_00001.jpg… (1080×1920) e, se existir, m_00001.png (máscara da pessoa, do recorte.py).
- Pontos do fundo (fora da pessoa) seguidos por fluxo óptico (Lucas-Kanade) quadro a quadro.
- Homografia por RANSAC entre quadros seguidos, encadeada: H[t] leva um ponto do quadro 0 ao quadro t.
- Pontos novos entram quando sobram poucos; a curva é suavizada (janela de 5) contra tremida.
- --regiao: rastreia só os pontos dentro do retângulo (em fração da tela, no quadro 0), para colar algo
  num plano específico (fachada, parede, mesa). Cada região vira uma lista própria no JSON.
Saída: {"fundo": [[9 números]...], "regioes": {"x0,y0,x1,y1": [[9]...]}, "n": quadros}
Matrizes em pixels de 1080×1920, linha por linha.
"""
import sys, json, argparse, pathlib
import numpy as np, cv2

W, H, ESC = 1080, 1920, 2  # trabalha em 540×960

def carregar(pasta):
    fs = sorted(pathlib.Path(pasta).glob("f_*.jpg"))
    return fs

def mascara_fundo(pasta, f, regiao):
    m = np.full((H // ESC, W // ESC), 255, np.uint8)
    mp = pathlib.Path(pasta) / f.name.replace("f_", "m_").replace(".jpg", ".png")
    if mp.exists():
        a = cv2.imread(str(mp), cv2.IMREAD_UNCHANGED)
        a = a[..., 3] if a.ndim == 3 and a.shape[2] == 4 else a
        a = cv2.resize(a, (W // ESC, H // ESC))
        a = cv2.dilate((a > 60).astype(np.uint8) * 255, np.ones((25, 25), np.uint8))
        m[a > 0] = 0
    if regiao is not None:
        r = np.zeros_like(m)
        x0, y0, x1, y1 = regiao
        r[int(y0 * H / ESC):int(y1 * H / ESC), int(x0 * W / ESC):int(x1 * W / ESC)] = 255
        m = cv2.bitwise_and(m, r)
    return m

def rastrear(pasta, regiao=None):
    fs = carregar(pasta)
    Hs = [np.eye(3)]
    prev = cv2.cvtColor(cv2.resize(cv2.imread(str(fs[0])), (W // ESC, H // ESC)), cv2.COLOR_BGR2GRAY)
    # na região, os pontos são escolhidos no quadro 0 e levados pela homografia acumulada
    reg_atual = regiao
    pts = cv2.goodFeaturesToTrack(prev, 700, 0.01, 7, mask=mascara_fundo(pasta, fs[0], reg_atual))
    lk = dict(winSize=(21, 21), maxLevel=3, criteria=(cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 30, 0.01))
    for i in range(1, len(fs)):
        cur = cv2.cvtColor(cv2.resize(cv2.imread(str(fs[i])), (W // ESC, H // ESC)), cv2.COLOR_BGR2GRAY)
        Hstep = np.eye(3)
        if pts is not None and len(pts) >= 8:
            nxt, st, _ = cv2.calcOpticalFlowPyrLK(prev, cur, pts, None, **lk)
            back, st2, _ = cv2.calcOpticalFlowPyrLK(cur, prev, nxt, None, **lk)
            ok = (st.ravel() == 1) & (st2.ravel() == 1) & (np.linalg.norm((back - pts).reshape(-1, 2), axis=1) < 1.0)
            a, b = pts[ok].reshape(-1, 2), nxt[ok].reshape(-1, 2)
            if len(a) >= 8:
                Hm, inl = cv2.findHomography(a, b, cv2.RANSAC, 2.0)
                if Hm is not None and np.isfinite(Hm).all():
                    Hstep = Hm
                    b = b[inl.ravel() == 1]
            pts = b.reshape(-1, 1, 2).astype(np.float32)
        S = np.diag([ESC, ESC, 1.0]); Si = np.diag([1 / ESC, 1 / ESC, 1.0])
        Hfull = S @ Hstep @ Si
        Ht = Hfull @ Hs[-1]; Ht /= Ht[2, 2]
        Hs.append(Ht)
        # repõe pontos quando sobram poucos (na região: dentro da região levada até o quadro atual)
        if pts is None or len(pts) < 250:
            if regiao is not None:
                x0, y0, x1, y1 = regiao
                cant = np.float32([[x0 * W, y0 * H], [x1 * W, y0 * H], [x1 * W, y1 * H], [x0 * W, y1 * H]]).reshape(-1, 1, 2)
                c = cv2.perspectiveTransform(cant, Ht).reshape(-1, 2) / ESC
                m = np.zeros((H // ESC, W // ESC), np.uint8)
                cv2.fillConvexPoly(m, c.astype(np.int32), 255)
                m = cv2.bitwise_and(m, mascara_fundo(pasta, fs[i], None))
            else:
                m = mascara_fundo(pasta, fs[i], None)
            novos = cv2.goodFeaturesToTrack(cur, 700, 0.01, 7, mask=m)
            if novos is not None:
                pts = novos if pts is None or len(pts) == 0 else np.vstack([pts, novos])
        prev = cur
    # suaviza (média móvel nos 8 coeficientes)
    A = np.array([h.ravel() / h[2, 2] for h in Hs])
    k = 5
    P = np.pad(A, ((k // 2, k // 2), (0, 0)), mode="edge")
    A2 = np.array([P[i:i + k].mean(0) for i in range(len(A))])
    A2[0] = np.eye(3).ravel()
    return [[float(x) for x in r] for r in A2]

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pasta"); ap.add_argument("saida")
    ap.add_argument("--regiao", action="append", default=[])
    a = ap.parse_args()
    out = {"fundo": rastrear(a.pasta), "regioes": {}}
    for r in a.regiao:
        out["regioes"][r] = rastrear(a.pasta, [float(v) for v in r.split(",")])
    out["n"] = len(out["fundo"])
    pathlib.Path(a.saida).write_text(json.dumps(out))
    print(f"rastreio: {out['n']} quadros, {len(out['regioes'])} regiões")

if __name__ == "__main__":
    main()
