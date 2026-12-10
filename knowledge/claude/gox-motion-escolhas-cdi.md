# GoX Franquias · motion "escolhas" (CDI × GoX)

Criado em 16/10/2026. Os arquivos estão na pasta do Mac `GoX-Franquias-Export/GoX-Escolhas-Motion/`. O motion fica **acima do personagem**; o Eduardo monta no editor.

**Decisão final (16/10, 14:56):** o Eduardo escolheu **a primeira versão (plana, 2D)**. Ele recebeu o motion em **fundo verde** para fazer o recorte (chroma key):
- `GoX-Escolhas-1-CDI-motion-fundo-verde.mov`
- `GoX-Escolhas-2-GoX-motion-fundo-verde.mov`

A versão 3D, pedida às 14:08, foi feita e entregue, mas ele não a escolheu.

## As duas partes (vídeos dele, 2160×3840, 25 qps)

| Parte | Arquivo de origem | Duração | Fala (tempos por palavra) |
|---|---|---|---|
| 1 | `escolhas.mp4` | 3,92 s, 98 quadros | "Mas R$ 100 mil (0,74) no CDI (1,50) te rende (2,42) R$ 1.100 (2,86) por mês (3,58)." |
| 2 | `escolhas_1.mp4` | 5,12 s, 128 quadros | "Você recebe (0,56) 1,9 (1,12) até 2,5 (2,38 a 3,10) sobre seu valor investido (3,88 a 4,58) na GoX (4,90)." |

- Parte 1: o último quadro (98) já é da tomada seguinte.
- Parte 2: a legenda gravada no vídeo dele diz "19" e "na UCS". Ela precisa ser corrigida no editor.

## Versão plana (2D, escolhida)

Um cartão branco no estilo do motion da lista, com fonte Hanken Grotesk.
- Cores: texto #1d1d1f, cinza #86868b, azul-marinho GoX #193452 → #2b6cb0.
- Entrada: o cartão entra com mola e desfoque, e cada elemento entra na palavra falada.
- Posição do cartão (num quadro de 1920): parte 1 de y 300 a 860; parte 2 de y 230 a 820.

**Parte 1:**
- chip "No CDI";
- "Aplicando R$ 100 mil", com contador;
- linha;
- "Te rende R$ 1.100 por mês", em cinza.

**Parte 2:**
- "Você recebe";
- "1,9%" e depois "até 2,5%";
- "ao mês, sobre o seu valor investido", palavra a palavra;
- barra GoX (cheia até 1,9, listrada até 2,5) contra a barra "CDI · 1,1% ao mês";
- logo GoX em "na GoX", com brilho na barra.

**Versão em fundo verde:**
- O cartão é **opaco** (#fafafb, parâmetro `&solid=1`), e não 80% transparente, para o verde não vazar no recorte.
- Fundo #00FF00, ProRes 422 HQ, 2160×3840, mesma duração da parte.
- A sombra suave do cartão vai sumir ou deixar uma borda esverdeada no recorte. A recomendação foi recriá-la no editor.

### A confirmar

- **"ao mês":** não foi falado na parte 2. Entrou por coerência com a parte 1 e com a faixa mensal da GoX.
- **CDI 1,1%:** é a conta R$ 1.100 ÷ R$ 100 mil.

## Versão 3D (feita, não escolhida)

Cena em three.js (r160) com o mesmo conteúdo e os mesmos tempos da versão plana.
- Cartão 3D com verniz; textos e números em relevo, com sombra no cartão.
- Câmera em perspectiva lateral, girando devagar.
- Arquivos: `*-3D-alpha.mov` (ProRes 4444 com alfa).
- **Cuidado:** em three r160, a profundidade do TextGeometry é `height`.

## Arquivos na pasta (alinhar no quadro 0 de cada parte)

| Arquivo | O que é |
|---|---|
| `GoX-Escolhas-1-CDI-motion-fundo-verde.mov` (33 MB) | **Entrega final**: ProRes 422 HQ em fundo verde |
| `GoX-Escolhas-2-GoX-motion-fundo-verde.mov` (54 MB) | **Entrega final**: ProRes 422 HQ em fundo verde |
| `GoX-Escolhas-1-CDI-motion-alpha.mov` / `-2-GoX-motion-alpha.mov` | Versão plana com transparência (cartão a 80%) |
| `GoX-Escolhas-motion-previa.mp4` | Prévia da versão plana |
| `*-3D-alpha.mov` e `GoX-Escolhas-motion-3D-previa.mp4` | Versão 3D |

## Código (sessão)

- `sb3d/esc.html?p=a|b[&solid=1]`: versão plana.
- `sb3d/esc3d.html?p=a|b&dpr=4`: versão 3D, servida por http.
- Scripts em `esc/`:
  - `render.py` gera os quadros da versão transparente (`fr_*`).
  - `renderg.py` gera os quadros com cartão opaco (`frg_*`). O verde é aplicado depois no ffmpeg, com `color=0x00FF00` + overlay.
  - `render3d.py`, `shots.py` e `shots3d.py` completam o conjunto.

## Lição de transferência

O envio para o Mac **altera o começo de arquivos .mov**: a primeira parte chega maior e o md5 não bate.
- **Solução:** pôr 16 bytes na frente do arquivo antes de dividir: `{ printf 'RAWPARTHDR000000'; cat f.mov; } | split ...`.
- **No Mac:** juntar com `cat partes | tail -c +17`.
- Conferir sempre o md5 depois de juntar as partes.
