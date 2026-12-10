---
name: "decupar-referencia-para-prompt"
description: "Medir câmera, tipo de take e construção de um vídeo de referência (fluxo óptico + frames) e traduzir em prompt Seedance assertivo. Usar ao analisar reels de referência antes de gerar."
---

# Decupar referência para prompt

## Trigger

Um vídeo de referência chegou (reel salvo, comercial, corte de concorrente) e a pergunta é "como faço isso no Seedance?". Vale também para calibrar um modelo de conteúdo a partir de vários reels, e para comparar uma geração com a referência.

## A regra

**Olho erra câmera lenta. Número não.** Na biblioteca GoX (81 reels, 783 planos), dos 295 planos que a leitura visual chamou de "estática", só 24 estavam parados de verdade. 128 eram push in lento e 63 eram pull out. No Seedance, "locked" e "slow push-in" dão vídeos diferentes. Por isso a câmera se **mede**, e o olho fica para o que o número não sabe: o tamanho do plano, o lado do carro, a luz e se o carro anda.

Ordem de trabalho: **cortes → medida → frames → leitura → construção → prompt → verificação.**

## 1. Cortes

`ffmpeg ... select='gt(scene,0.10)'`. Com 0,30 o ffmpeg perde os cortes entre planos de cor parecida (estúdio cinza para estúdio cinza). Junte cortes a menos de 0,25 s. Use a duração do **stream de vídeo**, porque o áudio às vezes passa do fim.

## 2. Medida de câmera por plano (fluxo óptico)

O script abaixo usa só ffmpeg, numpy e OpenCV. Ele lê cada plano a 15 fps em 360 px de largura e rastreia pontos (Lucas-Kanade). Entre quadros vizinhos, ajusta uma similaridade (translação, escala, giro) e mede o **centro** (onde está o carro) separado da **borda** (o fundo).

```python
#!/usr/bin/env python3
# medir_camera.py VIDEO [inícios dos planos separados por vírgula + fim]   -> JSON por plano
import json, math, subprocess, sys
import numpy as np, cv2
FPS, W = 15, 360

def probe(p):
    j = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
        'stream=width,height,nb_frames,r_frame_rate:format=duration', '-of', 'json', p], capture_output=True, text=True).stdout)
    s = j['streams'][0]; dur = float(j['format']['duration'])
    try:
        a, b = s['r_frame_rate'].split('/'); dur = min(dur, int(s['nb_frames']) / (int(a) / int(b)))  # áudio passa do vídeo
    except Exception:
        pass
    return int(s['width']), int(s['height']), dur

def cortes(p):  # 0.10 pega corte entre planos de cor parecida; 0.30 perde
    err = subprocess.run(['ffmpeg', '-i', p, '-vf', "select='gt(scene,0.10)',showinfo", '-an', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    ts = []
    for ln in err.splitlines():
        if 'pts_time:' in ln:
            t = float(ln.split('pts_time:')[1].split()[0])
            if not ts or t - ts[-1] > 0.25: ts.append(t)
    return ts

def quadros(p, t0, t1, w, h):
    H = int(round(W * h / w / 2) * 2)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t0:.3f}', '-i', p, '-t', f'{t1 - t0:.3f}', '-vf',
                          f'fps={FPS},scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    n = len(raw) // (W * H)
    return np.frombuffer(raw[:n * W * H], np.uint8).reshape(n, H, W), H

def sim(p0, p1):
    M, inl = cv2.estimateAffinePartial2D(p0, p1, method=cv2.RANSAC, ransacReprojThreshold=1.0)
    return (M, inl) if M is not None else (None, None)

def par(a, b, H):
    p0 = cv2.goodFeaturesToTrack(a, 500, 0.005, 6, blockSize=7)
    if p0 is None or len(p0) < 12: return None
    p1, st, _ = cv2.calcOpticalFlowPyrLK(a, b, p0, None, winSize=(21, 21), maxLevel=3)
    k = st.ravel() == 1; p0, p1 = p0[k].reshape(-1, 2), p1[k].reshape(-1, 2)
    if len(p0) < 12: return None
    M, inl = sim(p0, p1)
    if M is None: return None
    cx, cy = M @ np.array([W / 2, H / 2, 1.0])
    x, y = p0[:, 0], p0[:, 1]; d = p1 - p0
    cen = (abs(x - W / 2) < W * .22) & (abs(y - H / 2) < H * .22)          # miolo = carro
    bor = (abs(x - W / 2) > W * .34) | (abs(y - H / 2) > H * .36)          # faixa externa = fundo
    def esc(m):
        if m.sum() < 8: return np.nan
        Mm, _ = sim(p0[m], p1[m]); return math.hypot(Mm[0, 0], Mm[1, 0]) if Mm is not None else np.nan
    return dict(dx=cx - W / 2, dy=cy - H / 2, esc=math.hypot(M[0, 0], M[1, 0]), giro=math.degrees(math.atan2(M[1, 0], M[0, 0])),
                inl=float(inl.mean()), n=len(p0), ec=esc(cen), eb=esc(bor),
                mc=np.median(d[cen, 0]) if cen.sum() >= 5 else np.nan, mb=np.median(d[bor, 0]) if bor.sum() >= 5 else np.nan)

def por_s(v):  # razão de escala por quadro -> % por segundo
    v = np.array(v, float); v = v[~np.isnan(v)]
    return round((math.exp(np.median(np.log(v)) * FPS) - 1) * 100, 2) if len(v) >= 3 else None

def plano(Q, H, t0, t1):
    rs = [r for r in (par(Q[i], Q[i + 1], H) for i in range(1, len(Q) - 2)) if r]   # tira 1 quadro de cada ponta
    if len(rs) < 3:
        return dict(inicio=t0, fim=t1, rotulo='sem textura ou curto: ler na folha de contato')
    g = lambda k: np.array([r[k] for r in rs], float)
    m = dict(lateral_pct_s=round(np.median(g('dx')) * FPS / W * 100, 2),     # + = conteúdo vai p/ direita = câmera vai p/ esquerda
             vertical_pct_s=round(np.median(g('dy')) * FPS / H * 100, 2),    # + = conteúdo desce = câmera sobe
             escala_quadro_pct_s=por_s(g('esc')), escala_centro_pct_s=por_s(g('ec')), escala_borda_pct_s=por_s(g('eb')),
             giro_graus_s=round(np.median(g('giro')) * FPS, 2))
    m['escala_pct_s'] = m['escala_centro_pct_s'] if m['escala_centro_pct_s'] is not None else m['escala_quadro_pct_s']
    mc, mb = g('mc'), g('mb'); ok = ~np.isnan(mc) & ~np.isnan(mb); rel = None; pcb = 0
    if ok.sum() >= 3 and abs(np.median(mb[ok])) > .25:
        c, b = np.median(mc[ok]), np.median(mb[ok])
        rel = 'centro parado' if abs(c) < .25 * abs(b) else 'oposto' if np.sign(c) != np.sign(b) else 'mesmo'
        pcb = abs(c - b) / (abs(c) + abs(b) + 1e-6)
    m['centro_vs_borda'] = rel; m['paralaxe'] = round(max(1 - float(np.median(g('inl'))), pcb), 2)
    s = lambda v: float(np.sqrt(np.mean((v - np.convolve(v, np.ones(5) / 5, 'same'))[2:-2] ** 2))) if len(v) > 5 else 0
    m['tremor_pct'] = round(max(s(g('dx')), s(g('dy'))) / W * 100, 3)
    mag = np.hypot(g('dx'), g('dy')) + abs(np.log(g('esc'))) * W; a, _, c3 = (float(np.mean(t)) for t in np.array_split(mag, 3))
    m['perfil'] = 'para no meio' if c3 < .35 * a else 'acelera' if c3 > 1.5 * a else 'desacelera' if c3 < .67 * a else 'constante'
    m['pontos'] = int(np.median(g('n')))
    return dict(inicio=round(t0, 2), fim=round(t1, 2), duracao=round(t1 - t0, 2), **m)

if __name__ == '__main__':
    v = sys.argv[1]; w, h, dur = probe(v)
    ts = [float(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else [0.0] + cortes(v)
    ts = [t for t in ts if t < dur] + [dur]
    out = []
    for t0, t1 in zip(ts[:-1], ts[1:]):
        if t1 - t0 >= 0.3:
            Q, H = quadros(v, t0, t1, w, h); out.append(plano(Q, H, t0, t1))
    print(json.dumps(out, ensure_ascii=False, indent=1))
```

Uso: `python3 medir_camera.py video.mp4` (detecta os cortes) ou `python3 medir_camera.py video.mp4 0,2.3,4.53,...` (usa os cortes da decupagem). Um reel de 15 s leva uns 5 s.

A versão completa, que também dá rótulo, fases e frase para o Seedance, fica em `gerador/camera/camera.py` na pasta da GoX. Para rodar em lote, use `rodar.py`. As medidas dos 81 reels estão em `gerador/camera/medidas/`.

## 3. Como ler os números

Tudo é por segundo e normalizado pelo quadro. Com isso, o valor vira instrução direto.

| Medida | Leitura |
|---|---|
| `escala_pct_s` > 0 | push in: o assunto cresce X% por segundo. Menor que 0 é pull out. Usa a escala do **centro**, porque o chão perto da lente infla a escala do quadro inteiro. |
| `lateral_pct_s` | + = o conteúdo vai para a direita, então a **câmera vai para a esquerda**. |
| `vertical_pct_s` | + = o conteúdo desce, então a **câmera sobe**. |
| `paralaxe` < 0,3 | a câmera só gira (pan ou tilt). Acima de 0,35, ela se desloca (travelling ou pedestal). |
| `centro_vs_borda` | `mesmo` = travelling. `oposto` ou `centro parado` = órbita em volta do carro, **ou** câmera acompanhando um carro que anda. Qual dos dois, só o frame diz (roda girando, chão correndo). |
| `giro_graus_s` | roll de verdade só com paralaxe baixa. Com paralaxe alta, é a perspectiva do chão mudando numa órbita. Abaixo de ~1°/s, ignorar. |
| `tremor_pct` > 0,35 | câmera na mão ou vibração de velocidade. |
| `perfil` | `constante`, `acelera`, `desacelera` ou `para no meio`. "Para no meio" exige `end_image`, porque texto não segura. |
| `pontos` < 50, ou "sem textura" | ciclorama liso ou quadro escuro: o fluxo não separa órbita de travelling. Ler na folha de contato. |

Limiar de "parada": todos os componentes abaixo de ~1%/s (e o giro abaixo de ~1°/s). Quando dois componentes passam de 40% do maior, o movimento é **combinado** (ex.: push in + travelling). Isso acontece em cerca de 20% dos planos.

## 4. Frames: o que só o olho responde

Por plano, tire o primeiro, o do meio e o último quadro (`ffmpeg -ss T -frames:v 1`). Monte uma tira com os números ao lado e responda com número, não adjetivo:

- **Tamanho do plano**: largura do carro em % do quadro. Até ~40% é geral, 60–90% é conjunto, uma parte do carro é médio, uma peça é close, e a textura enchendo o quadro é macro.
- **Posição**: distância, altura (chão, roda, farol, porta, teto, alto) e direção (frente, 3/4 frontal, lateral, 3/4 traseira, traseira, de cima).
- **Lado**: qual ponta do carro aparece. Nunca misture frente e traseira na mesma imagem de referência.
- **O carro anda?** Isso inverte a leitura de `centro parado`.
- **Luz**: fonte, direção, ritmo e sombra.

## 5. Construção do conteúdo

Com todos os planos medidos, descreva o reel em números:

- **Ritmo**: duração mediana do plano (GoX: 1,34 s), cortes por segundo e quantos caem na batida (GoX: 80%).
- **Mistura de movimentos** em %. Na GoX: push in 46%, pull out 21%, travelling ou pan 9%, órbita 4%, **travada só 6%**.
- **Velocidades típicas** (mediana, p25–p75):
  - push in: 4,8%/s (3,1–8,9).
  - pull out: 5,8%/s (3,4–9,1).
  - lateral: 5,2% da largura por segundo (2,3–13,4).
  - vertical: 6,9%/s.
  - Modelos de ação passam de 50%/s.
- **Perfil**: 80% dos movimentos têm velocidade constante. "Acelera" e "desacelera" aparecem pouco.
- **Estrutura**: gancho (o primeiro plano e por que prende), sequência de informação (uma por plano), fechamento (o último quadro e se ele faz loop).

## 6. Tradução para o Seedance

Escreva cada plano seguindo a skill linguagem-de-camera-seedance: primeiro a **posição**, depois o que a câmera vê, e só então o movimento, **com o número medido**.

| Velocidade | push/pull (%/s) | lateral (% da largura/s) |
|---|---|---|
| barely perceptible | < 2 | – |
| slow | 2–6 | < 3 |
| steady | 6–12 | 3–8 |
| fast | 12–25 | 8–20 |
| very fast / whip | > 25 | > 20 |

Modelo de frase: `Camera: one slow push-in toward the car along the lens axis, about 5% per second, the car growing about 15% in size over the whole shot, constant speed from the first frame to the last. One phase only. No other camera movement, no handheld wobble, no floating, no whip pans.` O crescimento total é `(1 + v/100)^duração − 1`.

Mapa para `camera_motion` do Seedance 2.5: push in → pushIn · pull out → pullOut · órbita → orbitLeft/orbitRight · travelling → truckLeft/truckRight · pan → panLeft/panRight · tilt → tiltUp/tiltDown · pedestal → pedestalUp/pedestalDown · acompanha o carro → carChasing · na mão → handheld · travada → static. O `camera_motion` vale para o vídeo inteiro, então num vídeo com vários planos a câmera vai no texto de cada plano.

**Vários planos numa geração (Seedance 2.5 Pro)**: use `multishot`.
- Até **6 planos**, cada um com `prompt` e `duration` inteira de 1 a 12 s.
- A soma das durações precisa ser igual ao `duration` total.
- O `prompt` geral continua obrigatório.
- As `reference_images` valem para todos os planos. Cada plano diz de qual imagem começa (`starts exactly on the framing of @Image3`).
- Gere cada plano com folga (2–3 s) e corte no ritmo medido na edição (~1,3 s).

Estrutura de cada plano: take único e duração → posição e imagem de partida → estado do carro → **Camera** (medida) → **Light** → **Audio** terminando em "No music" → **Last frame** → **Never**.

## 7. Verificação

Rode o mesmo script no vídeo gerado e compare com a referência, plano a plano:

1. O tipo de movimento é o mesmo?
2. A velocidade está entre metade e o dobro da medida?
3. O perfil bate? Se o alvo "para no meio" e a geração é "constante", falta `end_image`.
4. O tremor está abaixo de 0,35 (a não ser que a referência seja na mão)?

Depois, faça a checagem visual da skill auditar-corte-e-geracao. Quando a geração não bate, **corrija a imagem de partida ou o número**, não o adjetivo.

## Armadilhas já vistas

- Chão em primeiro plano faz um travelling para a frente parecer zoom rápido. Use a escala do centro.
- Seguir um carro por trás também cresce o chão, mas o carro fica do mesmo tamanho. A escala da borda é alta e a do centro fica perto de zero.
- Em ciclorama liso, só o carro tem textura: órbita e travelling ficam iguais no fluxo, e é o frame que decide.
- CGI de carro costuma ter roll leve (2–4°/s) junto com push in em vista de cima e em macro. Quando existe, peça "slow clockwise roll of about N degrees".