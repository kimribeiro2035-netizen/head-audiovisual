---
tags: [premiere, plugin, legendas, referencia, estudo, animacao]
criado: 2026-11-27
atualizado: 2026-11-27
fonte: claude-project-vmf
---
# 🔎 VMF Legendas — estudo da referência "Mía" (27/11/2026): estilo e animações

> Pedido do VMF (27/11, 04:01): "Estilo de legenda e animotions", com um anúncio vertical em espanhol (1080×1920, 30 fps, 26,9 s; produto "Mía", atendimento automático no WhatsApp; créditos "acomplyapp e holcdenis"). Medido quadro a quadro com OpenCV (máscaras de cor por faixa, contagem de pixels por quadro) e conferido nos recortes ampliados. Virou o modelo **"Relevo"** e as animações da **0.3.2** (`claude/vmf-legendas-plugin-premiere.md`). Boards: `board_composicoes.jpg` e `board_animacoes.jpg` (entregues no chat).

## Composições vistas (26,9 s, 14 cartões)

| t (s) | Texto | Como é |
|---|---|---|
| 0,2–1,0 | con **MÍA** | contexto pequeno branco à esquerda, palavra-chave laranja com relevo; 0,62 da largura |
| 1,0–2,7 | el **WhatsApp** / de tu negocio | palavra-chave azul-periwinkle com relevo, ocupa 0,85 W; cauda pequena branca à direita |
| 2,75–4,5 | puede pasar de / **ESTO** | contexto 70 px, ESTO vermelho 227 px (cap 159 px), 587 px de largura |
| 4,5–6,5 | a **ESTO** | mesma composição, laranja; contexto "a" minúsculo à esquerda |
| 6,5–8,5 | y si **TÚ** / también | TÚ azul-céu com textura de céu dentro das letras |
| 7,0–10,5 | quieres hacer / **lo mismo** (topo, y ≈ 0,22) | frase em Medium branca, "lo mismo" em Bold; acumula palavra por palavra com cortes secos |
| 9,2–11 | que *Mía* puede / hacer por ti (topo) | frase branca com "Mía" em laranja (acento inline) |
| 11–20 | (cartões de interface) | fora do escopo de legenda |
| 22,5–24 | así tú puedes **concentrarte** | linha única, "concentrarte" em bold |
| 24–26,5 | en atender *tu negocio* / sin estar *respondiendo* mensajes | acentos em laranja e vermelho dentro da frase |
| 25,3–26,9 | escribe a / **MÍA** / a WhatsApp | contexto à esquerda, MÍA laranja, cauda à direita |

Posições livres por cartão (peito y ≈ 0,62–0,80; pilhas de frase no topo y ≈ 0,22–0,28). Bloco centrado em x.

## Tipografia e cor (medidas)

- **Fonte:** Poppins (geométrica; "a" de um andar, "e" horizontal, "t" reto). Contexto em **Poppins Medium**, ênfase inline em **Bold**, palavra-chave em **Black** (ou ExtraBold) **caixa alta**.
- **Tamanhos (1080 de largura):** contexto ≈ 70 px (0,065 W; "puede pasar de" = 558 px = 8,0 em); palavra-chave ≈ 227 px (ESTO: 587 px = 2,585 em; cap 713/1000 → 162 px, medido 159). Razão ≈ 3,25. Palavras curtas crescem (MÍA ≈ 270 px); longas encolhem até a largura do quadro (WhatsApp ≈ 0,85 W).
- **Cores (medianas no vídeo):** vermelho #E13828 (uso #EE3B2B), laranja #F8852A com degradê para #985A3D embaixo (uso chapado #F7882E), azul-céu #8EAED6, branco. "TÚ" tem textura de céu dentro das letras.
- **Relevo 3D:** sombra dura (sem desfoque) da **mesma cor escurecida** (#742920 sob #E13828 → ≈ 52 % da cor), deslocada ≈ 11 px para a **esquerda e para baixo** (≈ 0,055 em) — no Premiere: sombra do texto com suavidade 0, deslocamento 0,055 × corpo, ângulo 225°.
- **Contexto branco:** sombra preta suave (halo escuro visível), ≈ 0,7 de força.
- **Alinhamento:** contexto alinhado à esquerda com a palavra-chave (x 267 vs 254); cauda alinhada à direita; "y si" à esquerda e "también" à direita do TÚ.

## Animações (30 fps)

| Fase | Medido | No plugin (0.3.2) |
|---|---|---|
| **Entrada** | a palavra chega **da esquerda** com rastro de movimento horizontal: quadros 2,90 / 2,93 / 2,97 s mostram o borrão resolvendo (pixels saturados 19k → 58k → 66k → 67k = ≈ 30 % → 85 % → 100 %); nítida no 4º quadro; deslocamento pequeno (≤ 30 px) | preset **Deslize com rastro**: dx −0,35 em → 0 em 3 quadros (easeOutCubic), opacidade 35 → 85 → 100, Desfoque direcional 90° com comprimento 1,1 × o passo do quadro; 1 quadro entre palavras |
| **Espera** | zoom lento contínuo (ESTO cresce ≈ 3 % entre 3,10 e 4,47 s ≈ 2 %/s) e leve deriva para cima; às vezes o contexto sai antes da palavra-chave; um brilho ("glint") varre a palavra ocasionalmente | `animation.hold` zoom 2 %/s até 8 %, em torno do centro do bloco (Escala + Posição com quadros-chave). Brilho e saída antecipada do contexto: não |
| **Saída** | fade de **3 quadros** ("a ESTO": 6,40 → 6,50 s, 68k → 60k → 27k → 0 pixels) e o cartão seguinte entra em seguida; palavras acumuladas saem por corte | `animation.out` fade 0,1 s (opacidade 100 → 0 nos 3 últimos quadros do clipe) |
| Palavras pequenas da cauda | surgem em 2–3 quadros com fade, sem deslize | entram com o mesmo preset (o rastro é curto no corpo pequeno) |

## O que não dá em texto nativo do Premiere
- Degradê e textura dentro das letras (laranja degradê, "TÚ" de céu) → cor chapada.
- O brilho que varre a palavra-chave.
- Saída do contexto antes da palavra-chave (no plugin o cartão sai junto); dá para fazer na mão aparando o clipe da palavra pequena.

## Ferramentas do estudo
`/home/claude/work/ref4/`: `sheet.jpg` (folha de contato a 2 fps), `strip.py` (`strip(t0, n, cols, y0, y1, out, scale, stride)` tiras quadro a quadro), tiras `st_*.jpg`, recortes `zoom_esto_E.jpg` / `zoom_mia.jpg`, medições por máscara HSV (vermelho H<10|>170 S>150; laranja H 8–25; azul H 95–125; branco S<40 V>225).
